(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="186",Ah=0,El=1,Rh=2,Hr=1,Bc=2,qs=3,Ki=0,xn=1,_i=2,Si=0,Ks=1,Ja=2,wl=3,Tl=4,Ch=5,bs=100,Ph=101,Lh=102,Dh=103,Ih=104,Uh=200,Nh=201,Fh=202,zh=203,kc=204,Gc=205,Oh=206,Bh=207,kh=208,Gh=209,Hh=210,Vh=211,Wh=212,Xh=213,$h=214,Qa=0,ja=1,eo=2,tr=3,to=4,no=5,io=6,so=7,qo=0,qh=1,Yh=2,ri=0,Hc=1,Vc=2,Wc=3,Xc=4,$c=5,qc=6,Yo=7,Yc=300,Zi=301,As=302,ua=303,da=304,ia=306,ro=1e3,vi=1001,ao=1002,an=1003,Kh=1004,mr=1005,un=1006,pa=1007,$i=1008,An=1009,Kc=1010,Zc=1011,nr=1012,Ko=1013,oi=1014,qn=1015,li=1016,Zo=1017,Jo=1018,ir=1020,Jc=35902,Qc=35899,jc=1021,eh=1022,Nn=1023,yi=1026,qi=1027,Qo=1028,jo=1029,Ji=1030,el=1031,tl=1033,Vr=33776,Wr=33777,Xr=33778,$r=33779,oo=35840,lo=35841,co=35842,ho=35843,fo=36196,uo=37492,po=37496,mo=37488,go=37489,Zr=37490,xo=37491,_o=37808,vo=37809,Mo=37810,So=37811,bo=37812,yo=37813,Eo=37814,wo=37815,To=37816,Ao=37817,Ro=37818,Co=37819,Po=37820,Lo=37821,Do=36492,Io=36494,Uo=36495,No=36283,Fo=36284,Jr=36285,zo=36286,Zh=3200,sr=0,Jh=1,Ni="",Tn="srgb",Qr="srgb-linear",jr="linear",Dt="srgb",ma=7680,Qh=519,jh=512,ef=513,tf=514,nl=515,nf=516,sf=517,il=518,rf=519,af=35044,Al="300 es",si=2e3,rr=2001;function of(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){const i=ea("canvas");return i.style.display="block",i}const Rl={};function Cl(...i){const e="THREE."+i.shift();console.log(e,...i)}function th(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=th(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=th(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ws(...i){const e=i.join(" ");e in Rl||(Rl[e]=!0,Ke(...i))}function cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const hf={[Qa]:ja,[eo]:io,[to]:so,[tr]:no,[ja]:Qa,[io]:eo,[so]:to,[no]:tr};class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const Zs=Math.PI/180,ar=180/Math.PI;function Cs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sl(i,e){return(i%e+e)%e}function ff(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function uf(i,e,t){return i!==e?(t-i)/(e-i):0}function Js(i,e,t){return(1-t)*i+t*e}function df(i,e,t,n){return Js(i,e,1-Math.exp(-t*n))}function pf(i,e=1){return e-Math.abs(sl(i,e*2)-e)}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _f(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function Mf(i){i!==void 0&&(Pl=i);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sf(i){return i*Zs}function bf(i){return i*ar}function yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),l=r((e+n)/2),p=a((e+n)/2),m=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),v=a((n-e)/2);switch(s){case"XYX":i.set(o*p,h*m,h*f,o*l);break;case"YZY":i.set(h*f,o*p,h*m,o*l);break;case"ZXZ":i.set(h*m,h*f,o*p,o*l);break;case"XZX":i.set(o*p,h*v,h*u,o*l);break;case"YXY":i.set(h*u,o*p,h*v,o*l);break;case"ZYZ":i.set(h*v,h*u,o*p,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ys(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Ll={DEG2RAD:Zs,RAD2DEG:ar,generateUUID:Cs,clamp:ht,euclideanModulo:sl,mapLinear:ff,inverseLerp:uf,lerp:Js,damp:df,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:xf,randFloat:_f,randFloatSpread:vf,seededRandom:Mf,degToRad:Sf,radToDeg:bf,isPowerOfTwo:yf,ceilPowerOfTwo:Ef,floorPowerOfTwo:wf,setQuaternionFromProperEuler:Tf,normalize:pn,denormalize:ys},_l=class _l{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_l.prototype.isVector2=!0;let Ne=_l;class wi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],p=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],v=r[a+2],y=r[a+3];if(m!==y||h!==f||l!==u||p!==v){let _=h*f+l*u+p*v+m*y;_<0&&(f=-f,u=-u,v=-v,y=-y,_=-_);let x=1-o;if(_<.9995){const E=Math.acos(_),D=Math.sin(E);x=Math.sin(x*E)/D,o=Math.sin(o*E)/D,h=h*x+f*o,l=l*x+u*o,p=p*x+v*o,m=m*x+y*o}else{h=h*x+f*o,l=l*x+u*o,p=p*x+v*o,m=m*x+y*o;const E=1/Math.sqrt(h*h+l*l+p*p+m*m);h*=E,l*=E,p*=E,m*=E}}e[t]=h,e[t+1]=l,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],h=n[s+1],l=n[s+2],p=n[s+3],m=r[a],f=r[a+1],u=r[a+2],v=r[a+3];return e[t]=o*v+p*m+h*u-l*f,e[t+1]=h*v+p*f+l*m-o*u,e[t+2]=l*v+p*u+o*f-h*m,e[t+3]=p*v-o*m-h*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),p=o(s/2),m=o(r/2),f=h(n/2),u=h(s/2),v=h(r/2);switch(a){case"XYZ":this._x=f*p*m+l*u*v,this._y=l*u*m-f*p*v,this._z=l*p*v+f*u*m,this._w=l*p*m-f*u*v;break;case"YXZ":this._x=f*p*m+l*u*v,this._y=l*u*m-f*p*v,this._z=l*p*v-f*u*m,this._w=l*p*m+f*u*v;break;case"ZXY":this._x=f*p*m-l*u*v,this._y=l*u*m+f*p*v,this._z=l*p*v+f*u*m,this._w=l*p*m-f*u*v;break;case"ZYX":this._x=f*p*m-l*u*v,this._y=l*u*m+f*p*v,this._z=l*p*v-f*u*m,this._w=l*p*m+f*u*v;break;case"YZX":this._x=f*p*m+l*u*v,this._y=l*u*m+f*p*v,this._z=l*p*v-f*u*m,this._w=l*p*m-f*u*v;break;case"XZY":this._x=f*p*m-l*u*v,this._y=l*u*m-f*p*v,this._z=l*p*v+f*u*m,this._w=l*p*m+f*u*v;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],p=t[6],m=t[10],f=n+o+m;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(p-h)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>m){const u=2*Math.sqrt(1+n-o-m);this._w=(p-h)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>m){const u=2*Math.sqrt(1+o-n-m);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(h+p)/u}else{const u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(h+p)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,p=t._w;return this._x=n*p+a*o+s*l-r*h,this._y=s*p+a*h+r*o-n*l,this._z=r*p+a*l+n*h-s*o,this._w=a*p-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-t;if(o<.9995){const l=Math.acos(o),p=Math.sin(l);h=Math.sin(h*l)/p,t=Math.sin(t*l)/p,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vl=class vl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),p=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+h*l+a*m-o*p,this.y=n+h*p+o*l-r*m,this.z=s+h*m+r*p-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vl.prototype.isVector3=!0;let V=vl;const ga=new V,Dl=new wi,Ml=class Ml{constructor(e,t,n,s,r,a,o,h,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){const p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=h,p[6]=n,p[7]=a,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],p=n[4],m=n[7],f=n[2],u=n[5],v=n[8],y=s[0],_=s[3],x=s[6],E=s[1],D=s[4],w=s[7],C=s[2],R=s[5],N=s[8];return r[0]=a*y+o*E+h*C,r[3]=a*_+o*D+h*R,r[6]=a*x+o*w+h*N,r[1]=l*y+p*E+m*C,r[4]=l*_+p*D+m*R,r[7]=l*x+p*w+m*N,r[2]=f*y+u*E+v*C,r[5]=f*_+u*D+v*R,r[8]=f*x+u*w+v*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],p=e[8];return t*a*p-t*o*l-n*r*p+n*o*h+s*r*l-s*a*h}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],p=e[8],m=p*a-o*l,f=o*h-p*r,u=l*r-a*h,v=t*m+n*f+s*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=m*y,e[1]=(s*l-p*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(p*t-s*h)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(n*h-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xa.makeScale(e,t)),this}rotate(e){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xa.makeRotation(-e)),this}translate(e,t){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;let nt=Ml;const xa=new nt,Il=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){const i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}const gt=Af();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let as;class Rf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=ea("canvas")),as.width=e.width,as.height=e.height;const s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Cf=0;class rl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Pf=0;const va=new V;class _n extends ji{constructor(e=_n.DEFAULT_IMAGE,t=_n.DEFAULT_MAPPING,n=vi,s=vi,r=un,a=$i,o=Nn,h=An,l=_n.DEFAULT_ANISOTROPY,p=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Cs(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(va).x}get height(){return this.source.getSize(va).y}get depth(){return this.source.getSize(va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ro:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ro:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Yc;_n.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const h=e.elements,l=h[0],p=h[4],m=h[8],f=h[1],u=h[5],v=h[9],y=h[2],_=h[6],x=h[10];if(Math.abs(p-f)<.01&&Math.abs(m-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(p+f)<.1&&Math.abs(m+y)<.1&&Math.abs(v+_)<.1&&Math.abs(l+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const D=(l+1)/2,w=(u+1)/2,C=(x+1)/2,R=(p+f)/4,N=(m+y)/4,b=(v+_)/4;return D>w&&D>C?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=R/n,r=N/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=R/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=N/r,s=b/r),this.set(n,s,r,t),this}let E=Math.sqrt((_-v)*(_-v)+(m-y)*(m-y)+(f-p)*(f-p));return Math.abs(E)<.001&&(E=1),this.x=(_-v)/E,this.y=(m-y)/E,this.z=(f-p)/E,this.w=Math.acos((l+u+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let Vt=Sl;class Lf extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new _n(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new rl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Lf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nh extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const na=class na{constructor(e,t,n,s,r,a,o,h,l,p,m,f,u,v,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,p,m,f,u,v,y,_)}set(e,t,n,s,r,a,o,h,l,p,m,f,u,v,y,_){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=h,x[2]=l,x[6]=p,x[10]=m,x[14]=f,x[3]=u,x[7]=v,x[11]=y,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new na().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),p=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){const f=a*p,u=a*m,v=o*p,y=o*m;t[0]=h*p,t[4]=-h*m,t[8]=l,t[1]=u+v*l,t[5]=f-y*l,t[9]=-o*h,t[2]=y-f*l,t[6]=v+u*l,t[10]=a*h}else if(e.order==="YXZ"){const f=h*p,u=h*m,v=l*p,y=l*m;t[0]=f+y*o,t[4]=v*o-u,t[8]=a*l,t[1]=a*m,t[5]=a*p,t[9]=-o,t[2]=u*o-v,t[6]=y+f*o,t[10]=a*h}else if(e.order==="ZXY"){const f=h*p,u=h*m,v=l*p,y=l*m;t[0]=f-y*o,t[4]=-a*m,t[8]=v+u*o,t[1]=u+v*o,t[5]=a*p,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){const f=a*p,u=a*m,v=o*p,y=o*m;t[0]=h*p,t[4]=v*l-u,t[8]=f*l+y,t[1]=h*m,t[5]=y*l+f,t[9]=u*l-v,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){const f=a*h,u=a*l,v=o*h,y=o*l;t[0]=h*p,t[4]=y-f*m,t[8]=v*m+u,t[1]=m,t[5]=a*p,t[9]=-o*p,t[2]=-l*p,t[6]=u*m+v,t[10]=f-y*m}else if(e.order==="XZY"){const f=a*h,u=a*l,v=o*h,y=o*l;t[0]=h*p,t[4]=-m,t[8]=l*p,t[1]=f*m+y,t[5]=a*p,t[9]=u*m-v,t[2]=v*m-u,t[6]=o*p,t[10]=y*m+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,Uf)}lookAt(e,t,n){const s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ri.crossVectors(n,yn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ri.crossVectors(n,yn)),Ri.normalize(),gr.crossVectors(yn,Ri),s[0]=Ri.x,s[4]=gr.x,s[8]=yn.x,s[1]=Ri.y,s[5]=gr.y,s[9]=yn.y,s[2]=Ri.z,s[6]=gr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],p=n[1],m=n[5],f=n[9],u=n[13],v=n[2],y=n[6],_=n[10],x=n[14],E=n[3],D=n[7],w=n[11],C=n[15],R=s[0],N=s[4],b=s[8],P=s[12],k=s[1],X=s[5],F=s[9],H=s[13],T=s[2],L=s[6],B=s[10],G=s[14],I=s[3],$=s[7],O=s[11],te=s[15];return r[0]=a*R+o*k+h*T+l*I,r[4]=a*N+o*X+h*L+l*$,r[8]=a*b+o*F+h*B+l*O,r[12]=a*P+o*H+h*G+l*te,r[1]=p*R+m*k+f*T+u*I,r[5]=p*N+m*X+f*L+u*$,r[9]=p*b+m*F+f*B+u*O,r[13]=p*P+m*H+f*G+u*te,r[2]=v*R+y*k+_*T+x*I,r[6]=v*N+y*X+_*L+x*$,r[10]=v*b+y*F+_*B+x*O,r[14]=v*P+y*H+_*G+x*te,r[3]=E*R+D*k+w*T+C*I,r[7]=E*N+D*X+w*L+C*$,r[11]=E*b+D*F+w*B+C*O,r[15]=E*P+D*H+w*G+C*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],p=e[2],m=e[6],f=e[10],u=e[14],v=e[3],y=e[7],_=e[11],x=e[15],E=h*u-l*f,D=o*u-l*m,w=o*f-h*m,C=a*u-l*p,R=a*f-h*p,N=a*m-o*p;return t*(y*E-_*D+x*w)-n*(v*E-_*C+x*R)+s*(v*D-y*C+x*N)-r*(v*w-y*R+_*N)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],h=e[2],l=e[6],p=e[10];return t*(a*p-o*l)-n*(r*p-o*h)+s*(r*l-a*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],p=e[8],m=e[9],f=e[10],u=e[11],v=e[12],y=e[13],_=e[14],x=e[15],E=t*o-n*a,D=t*h-s*a,w=t*l-r*a,C=n*h-s*o,R=n*l-r*o,N=s*l-r*h,b=p*y-m*v,P=p*_-f*v,k=p*x-u*v,X=m*_-f*y,F=m*x-u*y,H=f*x-u*_,T=E*H-D*F+w*X+C*k-R*P+N*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/T;return e[0]=(o*H-h*F+l*X)*L,e[1]=(s*F-n*H-r*X)*L,e[2]=(y*N-_*R+x*C)*L,e[3]=(f*R-m*N-u*C)*L,e[4]=(h*k-a*H-l*P)*L,e[5]=(t*H-s*k+r*P)*L,e[6]=(_*w-v*N-x*D)*L,e[7]=(p*N-f*w+u*D)*L,e[8]=(a*F-o*k+l*b)*L,e[9]=(n*k-t*F-r*b)*L,e[10]=(v*R-y*w+x*E)*L,e[11]=(m*w-p*R-u*E)*L,e[12]=(o*P-a*X-h*b)*L,e[13]=(t*X-n*P+s*b)*L,e[14]=(y*D-v*C-_*E)*L,e[15]=(p*C-m*D+f*E)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,p=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,p*o+n,p*h-s*a,0,l*h-s*o,p*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,p=a+a,m=o+o,f=r*l,u=r*p,v=r*m,y=a*p,_=a*m,x=o*m,E=h*l,D=h*p,w=h*m,C=n.x,R=n.y,N=n.z;return s[0]=(1-(y+x))*C,s[1]=(u+w)*C,s[2]=(v-D)*C,s[3]=0,s[4]=(u-w)*R,s[5]=(1-(f+x))*R,s[6]=(_+E)*R,s[7]=0,s[8]=(v+D)*N,s[9]=(_-E)*N,s[10]=(1-(f+y))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),h=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);const l=1/a,p=1/o,m=1/h;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=p,kn.elements[5]*=p,kn.elements[6]*=p,kn.elements[8]*=m,kn.elements[9]*=m,kn.elements[10]*=m,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=h,this}makePerspective(e,t,n,s,r,a,o=si,h=!1){const l=this.elements,p=2*r/(t-e),m=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let v,y;if(h)v=r/(a-r),y=a*r/(a-r);else if(o===si)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===rr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=p,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,h=!1){const l=this.elements,p=2/(t-e),m=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s);let v,y;if(h)v=1/(a-r),y=a/(a-r);else if(o===si)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===rr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=p,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=v,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};na.prototype.isMatrix4=!0;let Pt=na;const os=new V,kn=new Pt,If=new V(0,0,0),Uf=new V(1,1,1),Ri=new V,gr=new V,yn=new V,Nl=new Pt,Fl=new wi;class Fn{constructor(e=0,t=0,n=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],p=s[9],m=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-ht(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,u),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nf=0;const zl=new V,ls=new wi,fi=new Pt,xr=new V,zs=new V,Ff=new V,zf=new wi,Ol=new V(1,0,0),Bl=new V(0,1,0),kl=new V(0,0,1),Gl={type:"added"},Of={type:"removed"},cs={type:"childadded",child:null},Ma={type:"childremoved",child:null};class ln extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new V,t=new Fn,n=new wi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new nt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Ol,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ol,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(zs,xr,this.up):fi.lookAt(xr,zs,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(fi),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),cs.child=e,this.dispatchEvent(cs),cs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Of),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const h=o.shapes;if(Array.isArray(h))for(let l=0,p=h.length;l<p;l++){const m=h[l];r(e.shapes,m)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){const o=a(e.geometries),h=a(e.materials),l=a(e.textures),p=a(e.images),m=a(e.shapes),f=a(e.skeletons),u=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const h=[];for(const l in o){const p=o[l];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new V(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rn extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bf={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,n),x=this._getHandJoint(l,y);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const p=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=p.position.distanceTo(m.position),u=.02,v=.005;l.inputState.pinching&&f>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},_r={h:0,s:0,l:0};function ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=sl(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ba(a,r,e+1/3),this.g=ba(a,r,e),this.b=ba(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return gt.workingToColorSpace(fn.copy(this),e),Math.round(ht(fn.r*255,0,255))*65536+Math.round(ht(fn.g*255,0,255))*256+Math.round(ht(fn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(fn.copy(this),t);const n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let h,l;const p=(o+a)/2;if(o===a)h=0,l=0;else{const m=a-o;switch(l=p<=.5?m/(a+o):m/(2-a-o),a){case n:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-n)/m+2;break;case r:h=(n-s)/m+4;break}h/=6}return e.h=h,e.s=l,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Tn){gt.workingToColorSpace(fn.copy(this),e);const t=fn.r,n=fn.g,s=fn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(_r);const n=Js(Ci.h,_r.h,t),s=Js(Ci.s,_r.s,t),r=Js(Ci.l,_r.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new qe;qe.NAMES=ih;class ol{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new ol(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class kf extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gn=new V,ui=new V,ya=new V,di=new V,hs=new V,fs=new V,Hl=new V,Ea=new V,wa=new V,Ta=new V,Aa=new Vt,Ra=new Vt,Ca=new Vt;class $n{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),ui.subVectors(n,t),ya.subVectors(e,t);const a=Gn.dot(Gn),o=Gn.dot(ui),h=Gn.dot(ya),l=ui.dot(ui),p=ui.dot(ya),m=a*l-o*o;if(m===0)return r.set(0,0,0),null;const f=1/m,u=(l*h-o*p)*f,v=(a*p-o*h)*f;return r.set(1-u-v,v,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,di)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,di.x),h.addScaledVector(a,di.y),h.addScaledVector(o,di.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(e,t),Ra.fromBufferAttribute(e,n),Ca.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(Ra,r.y),a.addScaledVector(Ca,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),ui.subVectors(e,t),Gn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Gn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;hs.subVectors(s,n),fs.subVectors(r,n),Ea.subVectors(e,n);const h=hs.dot(Ea),l=fs.dot(Ea);if(h<=0&&l<=0)return t.copy(n);wa.subVectors(e,s);const p=hs.dot(wa),m=fs.dot(wa);if(p>=0&&m<=p)return t.copy(s);const f=h*m-p*l;if(f<=0&&h>=0&&p<=0)return a=h/(h-p),t.copy(n).addScaledVector(hs,a);Ta.subVectors(e,r);const u=hs.dot(Ta),v=fs.dot(Ta);if(v>=0&&u<=v)return t.copy(r);const y=u*l-h*v;if(y<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(fs,o);const _=p*v-u*m;if(_<=0&&m-p>=0&&u-v>=0)return Hl.subVectors(r,s),o=(m-p)/(m-p+(u-v)),t.copy(s).addScaledVector(Hl,o);const x=1/(_+y+f);return a=y*x,o=f*x,t.copy(n).addScaledVector(hs,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(e.matrixWorld),this.union(vr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Mr.subVectors(this.max,Os),us.subVectors(e.a,Os),ds.subVectors(e.b,Os),ps.subVectors(e.c,Os),Pi.subVectors(ds,us),Li.subVectors(ps,ds),Bi.subVectors(us,ps);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Bi.z,Bi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Bi.z,0,-Bi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Bi.y,Bi.x,0];return!Pa(t,us,ds,ps,Mr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,us,ds,ps,Mr))?!1:(Sr.crossVectors(Pi,Li),t=[Sr.x,Sr.y,Sr.z],Pa(t,us,ds,ps,Mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new V,new V,new V,new V,new V,new V,new V,new V],Hn=new V,vr=new es,us=new V,ds=new V,ps=new V,Pi=new V,Li=new V,Bi=new V,Os=new V,Mr=new V,Sr=new V,ki=new V;function Pa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);const o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),h=e.dot(ki),l=t.dot(ki),p=n.dot(ki);if(Math.max(-Math.max(h,l,p),Math.min(h,l,p))>o)return!1}return!0}const Yt=new V,br=new Ne;let Gf=0;class Cn extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ys(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ys(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ys(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ys(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ys(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class sh extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rh extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ut extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Hf=new es,Bs=new V,La=new V;class lr{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(La)),this.expandByPoint(Bs.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vf=0;const Ln=new Pt,Da=new ln,ms=new V,En=new es,ks=new es,sn=new V;class en extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?rh:sh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(En.min,ks.min),En.expandByPoint(sn),sn.addVectors(En.max,ks.max),En.expandByPoint(sn)):(En.expandByPoint(ks.min),En.expandByPoint(ks.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],h=this.morphTargetsRelative;for(let l=0,p=o.count;l<p;l++)sn.fromBufferAttribute(o,l),h&&(ms.fromBufferAttribute(e,l),sn.add(ms)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],h=[];for(let b=0;b<n.count;b++)o[b]=new V,h[b]=new V;const l=new V,p=new V,m=new V,f=new Ne,u=new Ne,v=new Ne,y=new V,_=new V;function x(b,P,k){l.fromBufferAttribute(n,b),p.fromBufferAttribute(n,P),m.fromBufferAttribute(n,k),f.fromBufferAttribute(r,b),u.fromBufferAttribute(r,P),v.fromBufferAttribute(r,k),p.sub(l),m.sub(l),u.sub(f),v.sub(f);const X=1/(u.x*v.y-v.x*u.y);isFinite(X)&&(y.copy(p).multiplyScalar(v.y).addScaledVector(m,-u.y).multiplyScalar(X),_.copy(m).multiplyScalar(u.x).addScaledVector(p,-v.x).multiplyScalar(X),o[b].add(y),o[P].add(y),o[k].add(y),h[b].add(_),h[P].add(_),h[k].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let b=0,P=E.length;b<P;++b){const k=E[b],X=k.start,F=k.count;for(let H=X,T=X+F;H<T;H+=3)x(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const D=new V,w=new V,C=new V,R=new V;function N(b){C.fromBufferAttribute(s,b),R.copy(C);const P=o[b];D.copy(P),D.sub(C.multiplyScalar(C.dot(P))).normalize(),w.crossVectors(R,P);const X=w.dot(h[b])<0?-1:1;a.setXYZW(b,D.x,D.y,D.z,X)}for(let b=0,P=E.length;b<P;++b){const k=E[b],X=k.start,F=k.count;for(let H=X,T=X+F;H<T;H+=3)N(e.getX(H+0)),N(e.getX(H+1)),N(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new V,r=new V,a=new V,o=new V,h=new V,l=new V,p=new V,m=new V;if(e)for(let f=0,u=e.count;f<u;f+=3){const v=e.getX(f+0),y=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,_),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),o.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(p),h.add(p),l.add(p),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),p.subVectors(a,r),m.subVectors(s,r),p.cross(m),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,h){const l=o.array,p=o.itemSize,m=o.normalized,f=new l.constructor(h.length*p);let u=0,v=0;for(let y=0,_=h.length;y<_;y++){o.isInterleavedBufferAttribute?u=h[y]*o.data.stride+o.offset:u=h[y]*p;for(let x=0;x<p;x++)f[v++]=l[u++]}return new Cn(f,p,m)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,s=this.attributes;for(const o in s){const h=s[o],l=e(h,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const h=[],l=r[o];for(let p=0,m=l.length;p<m;p++){const f=l[p],u=e(f,n);h.push(u)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,h=a.length;o<h;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const h in n){const l=n[h];e.data.attributes[h]=l.toJSON(e.data)}const s={};let r=!1;for(const h in this.morphAttributes){const l=this.morphAttributes[h],p=[];for(let m=0,f=l.length;m<f;m++){const u=l[m];p.push(u.toJSON(e.data))}p.length>0&&(s[h]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const p=s[l];this.setAttribute(l,p.clone(t))}const r=e.morphAttributes;for(const l in r){const p=[],m=r[l];for(let f=0,u=m.length;f<u;f++)p.push(m[f].clone(t));this.morphAttributes[l]=p}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,p=a.length;l<p;l++){const m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ia=new V,Wf=new V,Xf=new nt;class Ii{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ia.subVectors(n,t).cross(Wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ia),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xf.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $f=0;class ts extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ks,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Gc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const h=r[o];delete h.metadata,a.push(h)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mi=new V,Ua=new V,yr=new V,Er=new V;class ah{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(Ua);const r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=Er.dot(this.direction),h=-Er.dot(yr),l=Er.lengthSq(),p=Math.abs(1-a*a);let m,f,u,v;if(p>0)if(m=a*h-o,f=a*o-h,v=r*p,m>=0)if(f>=-v)if(f<=v){const y=1/p;m*=y,f*=y,u=m*(m+a*f+2*o)+f*(a*m+f+2*h)+l}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;else f<=-v?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-h),r),u=-m*m+f*(f+2*h)+l):f<=v?(m=0,f=Math.min(Math.max(-r,-h),r),u=f*(f+2*h)+l):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-h),r),u=-m*m+f*(f+2*h)+l);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ua).addScaledVector(yr,f),u}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h;const l=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),p>=0?(r=(e.min.y-f.y)*p,a=(e.max.y-f.y)*p):(r=(e.max.y-f.y)*p,a=(e.min.y-f.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-f.z)*m,h=(e.max.z-f.z)*m):(o=(e.max.z-f.z)*m,h=(e.min.z-f.z)*m),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,h=o.x,l=o.y,p=o.z,m=e.x-a.x,f=e.y-a.y,u=e.z-a.z,v=t.x-a.x,y=t.y-a.y,_=t.z-a.z,x=n.x-a.x,E=n.y-a.y,D=n.z-a.z,w=Math.abs(h),C=Math.abs(l),R=Math.abs(p);let N,b,P,k,X,F,H,T,L,B,G,I;if(w>=C&&w>=R?(P=h,F=m,L=v,I=x,h>=0?(N=l,b=p,k=f,X=u,H=y,T=_,B=E,G=D):(N=p,b=l,k=u,X=f,H=_,T=y,B=D,G=E)):C>=R?(P=l,F=f,L=y,I=E,l>=0?(N=p,b=h,k=u,X=m,H=_,T=v,B=D,G=x):(N=h,b=p,k=m,X=u,H=v,T=_,B=x,G=D)):(P=p,F=u,L=_,I=D,p>=0?(N=h,b=l,k=m,X=f,H=v,T=y,B=x,G=E):(N=l,b=h,k=f,X=m,H=y,T=v,B=E,G=x)),P===0)return null;const $=N/P,O=b/P,te=1/P,me=k-$*F,Ce=X-O*F,at=H-$*L,st=T-O*L,Ze=B-$*I,ie=G-O*I,ce=Ze*st-ie*at,Le=me*ie-Ce*Ze,Ye=at*Ce-st*me;if(s){if(ce<0||Le<0||Ye<0)return null}else if((ce<0||Le<0||Ye<0)&&(ce>0||Le>0||Ye>0))return null;const Pe=ce+Le+Ye;if(Pe===0)return null;const Je=te*(ce*F+Le*L+Ye*I);return(Pe>0?Je<0:Je>0)?null:this.at(Je/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class In extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vl=new Pt,Gi=new ah,wr=new lr,Wl=new V,Tr=new V,Ar=new V,Rr=new V,Na=new V,Cr=new V,Xl=new V,Pr=new V;class vt extends ln{constructor(e=new en,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){const p=o[h],m=r[h];p!==0&&(Na.fromBufferAttribute(m,e),a?Cr.addScaledVector(Na,p):Cr.addScaledVector(Na.sub(t),p))}t.add(Cr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(wr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(wr,Wl)===null||Gi.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Vl.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(Vl),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,p=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const _=f[v],x=a[_.materialIndex],E=Math.max(_.start,u.start),D=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let w=E,C=D;w<C;w+=3){const R=o.getX(w),N=o.getX(w+1),b=o.getX(w+2);s=Lr(this,x,e,n,l,p,m,R,N,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const v=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let _=v,x=y;_<x;_+=3){const E=o.getX(_),D=o.getX(_+1),w=o.getX(_+2);s=Lr(this,a,e,n,l,p,m,E,D,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){const _=f[v],x=a[_.materialIndex],E=Math.max(_.start,u.start),D=Math.min(h.count,Math.min(_.start+_.count,u.start+u.count));for(let w=E,C=D;w<C;w+=3){const R=w,N=w+1,b=w+2;s=Lr(this,x,e,n,l,p,m,R,N,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{const v=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);for(let _=v,x=y;_<x;_+=3){const E=_,D=_+1,w=_+2;s=Lr(this,a,e,n,l,p,m,E,D,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}}function qf(i,e,t,n,s,r,a,o){let h;if(e.side===xn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Ki,o),h===null)return null;Pr.copy(o),Pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Pr);return l<t.near||l>t.far?null:{distance:l,point:Pr.clone(),object:i}}function Lr(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,Tr),i.getVertexPosition(h,Ar),i.getVertexPosition(l,Rr);const p=qf(i,e,t,n,Tr,Ar,Rr,Xl);if(p){const m=new V;$n.getBarycoord(Xl,Tr,Ar,Rr,m),s&&(p.uv=$n.getInterpolatedAttribute(s,o,h,l,m,new Ne)),r&&(p.uv1=$n.getInterpolatedAttribute(r,o,h,l,m,new Ne)),a&&(p.normal=$n.getInterpolatedAttribute(a,o,h,l,m,new V),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const f={a:o,b:h,c:l,normal:new V,materialIndex:0};$n.getNormal(Tr,Ar,Rr,f.normal),p.face=f,p.barycoord=m}return p}class ll extends _n{constructor(e=null,t=1,n=1,s,r,a,o,h,l=an,p=an,m,f){super(null,a,o,h,l,p,s,r,m,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qs extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gs=new Pt,$l=new Pt,Dr=[],ql=new es,Yf=new Pt,Gs=new vt,Hs=new lr;class Ui extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),ql.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(ql)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Hs.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),$l.multiplyMatrices(n,gs),Gs.matrixWorld=$l,Gs.raycast(e,Dr);for(let a=0,o=Dr.length;a<o;a++){const h=Dr[a];h.instanceId=r,h.object=this,t.push(h)}Dr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Qo,qn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hi=new lr,Kf=new Ne(.5,.5),Ir=new V;class cl{constructor(e=new Ii,t=new Ii,n=new Ii,s=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],l=r[3],p=r[4],m=r[5],f=r[6],u=r[7],v=r[8],y=r[9],_=r[10],x=r[11],E=r[12],D=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-a,u-p,x-v,C-E).normalize(),s[1].setComponents(l+a,u+p,x+v,C+E).normalize(),s[2].setComponents(l+o,u+m,x+y,C+D).normalize(),s[3].setComponents(l-o,u-m,x-y,C-D).normalize(),n)s[4].setComponents(h,f,_,w).normalize(),s[5].setComponents(l-h,u-f,x-_,C-w).normalize();else if(s[4].setComponents(l-h,u-f,x-_,C-w).normalize(),t===si)s[5].setComponents(l+h,u+f,x+_,C+w).normalize();else if(t===rr)s[5].setComponents(h,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);const t=Kf.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oh extends _n{constructor(e=[],t=Zi,n,s,r,a,o,h,l,p){super(e,t,n,s,r,a,o,h,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class or extends _n{constructor(e,t,n=oi,s,r,a,o=an,h=an,l,p=yi,m=1){if(p!==yi&&p!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:m};super(f,s,r,a,o,h,p,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Zf extends or{constructor(e,t=oi,n=Zi,s,r,a=an,o=an,h,l=yi){const p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,o,h,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lh extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fi extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const h=[],l=[],p=[],m=[];let f=0,u=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(p,3)),this.setAttribute("uv",new ut(m,2));function v(y,_,x,E,D,w,C,R,N,b,P){const k=w/N,X=C/b,F=w/2,H=C/2,T=R/2,L=N+1,B=b+1;let G=0,I=0;const $=new V;for(let O=0;O<B;O++){const te=O*X-H;for(let me=0;me<L;me++){const Ce=me*k-F;$[y]=Ce*E,$[_]=te*D,$[x]=T,l.push($.x,$.y,$.z),$[y]=0,$[_]=0,$[x]=R>0?1:-1,p.push($.x,$.y,$.z),m.push(me/N),m.push(1-O/b),G+=1}}for(let O=0;O<b;O++)for(let te=0;te<N;te++){const me=f+te+L*O,Ce=f+te+L*(O+1),at=f+(te+1)+L*(O+1),st=f+(te+1)+L*O;h.push(me,Ce,st),h.push(Ce,at,st),I+=6}o.addGroup(u,I,P),u+=I,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hl extends en{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],h=[],l=[],p=t/2,m=Math.PI/2*e,f=t,u=2*m+f,v=n*2+r,y=s+1,_=new V,x=new V;for(let E=0;E<=v;E++){let D=0,w=0,C=0,R=0;if(E<=n){const P=E/n,k=P*Math.PI/2;w=-p-e*Math.cos(k),C=e*Math.sin(k),R=-e*Math.cos(k),D=P*m}else if(E<=n+r){const P=(E-n)/r;w=-p+P*t,C=e,R=0,D=m+P*f}else{const P=(E-n-r)/n,k=P*Math.PI/2;w=p+e*Math.sin(k),C=e*Math.cos(k),R=e*Math.sin(k),D=m+f+P*m}const N=Math.max(0,Math.min(1,D/u));let b=0;E===0?b=.5/s:E===v&&(b=-.5/s);for(let P=0;P<=s;P++){const k=P/s,X=k*Math.PI*2,F=Math.sin(X),H=Math.cos(X);x.x=-C*H,x.y=w,x.z=C*F,o.push(x.x,x.y,x.z),_.set(-C*H,R,C*F),_.normalize(),h.push(_.x,_.y,_.z),l.push(k+b,N)}if(E>0){const P=(E-1)*y;for(let k=0;k<s;k++){const X=P+k,F=P+k+1,H=E*y+k,T=E*y+k+1;a.push(X,F,H),a.push(F,T,H)}}}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Pn extends en{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],h=[],l=new V,p=new Ne;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let m=0,f=3;m<=t;m++,f+=3){const u=n+m/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),p.x=(a[f]/e+1)/2,p.y=(a[f+1]/e+1)/2,h.push(p.x,p.y)}for(let m=1;m<=t;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ei extends en{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};const l=this;s=Math.floor(s),r=Math.floor(r);const p=[],m=[],f=[],u=[];let v=0;const y=[],_=n/2;let x=0;E(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(p),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(u,2));function E(){const w=new V,C=new V;let R=0;const N=(t-e)/n;for(let b=0;b<=r;b++){const P=[],k=b/r,X=k*(t-e)+e;for(let F=0;F<=s;F++){const H=F/s,T=H*h+o,L=Math.sin(T),B=Math.cos(T);C.x=X*L,C.y=-k*n+_,C.z=X*B,m.push(C.x,C.y,C.z),w.set(L,N,B).normalize(),f.push(w.x,w.y,w.z),u.push(H,1-k),P.push(v++)}y.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){const k=y[P][b],X=y[P+1][b],F=y[P+1][b+1],H=y[P][b+1];(e>0||P!==0)&&(p.push(k,X,H),R+=3),(t>0||P!==r-1)&&(p.push(X,F,H),R+=3)}l.addGroup(x,R,0),x+=R}function D(w){const C=v,R=new Ne,N=new V;let b=0;const P=w===!0?e:t,k=w===!0?1:-1;for(let F=1;F<=s;F++)m.push(0,_*k,0),f.push(0,k,0),u.push(.5,.5),v++;const X=v;for(let F=0;F<=s;F++){const T=F/s*h+o,L=Math.cos(T),B=Math.sin(T);N.x=P*B,N.y=_*k,N.z=P*L,m.push(N.x,N.y,N.z),f.push(0,k,0),R.x=L*.5+.5,R.y=B*.5*k+.5,u.push(R.x,R.y),v++}for(let F=0;F<s;F++){const H=C+F,T=X+F;w===!0?p.push(T,T+1,H):p.push(T+1,T,H),b+=3}l.addGroup(x,b,w===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends Ei{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Qi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fl extends en{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),p(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const D=new V,w=new V,C=new V;for(let R=0;R<t.length;R+=3)u(t[R+0],D),u(t[R+1],w),u(t[R+2],C),h(D,w,C,E)}function h(E,D,w,C){const R=C+1,N=[];for(let b=0;b<=R;b++){N[b]=[];const P=E.clone().lerp(w,b/R),k=D.clone().lerp(w,b/R),X=R-b;for(let F=0;F<=X;F++)F===0&&b===R?N[b][F]=P:N[b][F]=P.clone().lerp(k,F/X)}for(let b=0;b<R;b++)for(let P=0;P<2*(R-b)-1;P++){const k=Math.floor(P/2);P%2===0?(f(N[b][k+1]),f(N[b+1][k]),f(N[b][k])):(f(N[b][k+1]),f(N[b+1][k+1]),f(N[b+1][k]))}}function l(E){const D=new V;for(let w=0;w<r.length;w+=3)D.x=r[w+0],D.y=r[w+1],D.z=r[w+2],D.normalize().multiplyScalar(E),r[w+0]=D.x,r[w+1]=D.y,r[w+2]=D.z}function p(){const E=new V;for(let D=0;D<r.length;D+=3){E.x=r[D+0],E.y=r[D+1],E.z=r[D+2];const w=_(E)/2/Math.PI+.5,C=x(E)/Math.PI+.5;a.push(w,1-C)}v(),m()}function m(){for(let E=0;E<a.length;E+=6){const D=a[E+0],w=a[E+2],C=a[E+4],R=Math.max(D,w,C),N=Math.min(D,w,C);R>.9&&N<.1&&(D<.2&&(a[E+0]+=1),w<.2&&(a[E+2]+=1),C<.2&&(a[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function u(E,D){const w=E*3;D.x=e[w+0],D.y=e[w+1],D.z=e[w+2]}function v(){const E=new V,D=new V,w=new V,C=new V,R=new Ne,N=new Ne,b=new Ne;for(let P=0,k=0;P<r.length;P+=9,k+=6){E.set(r[P+0],r[P+1],r[P+2]),D.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),R.set(a[k+0],a[k+1]),N.set(a[k+2],a[k+3]),b.set(a[k+4],a[k+5]),C.copy(E).add(D).add(w).divideScalar(3);const X=_(C);y(R,k+0,E,X),y(N,k+2,D,X),y(b,k+4,w,X)}}function y(E,D,w,C){C<0&&E.x===1&&(a[D]=E.x-1),w.x===0&&w.z===0&&(a[D]=C/2/Math.PI+.5)}function _(E){return Math.atan2(E.z,-E.x)}function x(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.vertices,e.indices,e.radius,e.detail)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);const p=n[s],f=n[s+1]-p,u=(a-p)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new Ne:new V);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new V,s=[],r=[],a=[],o=new V,h=new Pt;for(let u=0;u<=e;u++){const v=u/e;s[u]=this.getTangentAt(v,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE;const p=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=l&&(l=p,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const v=Math.acos(ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(o,v))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let v=1;v<=e;v++)r[v].applyMatrix4(h.makeRotationAxis(s[v],u*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ch extends Ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new Ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=h-this.aX,u=l-this.aY;h=f*p-u*m+this.aX,l=f*m+u*p+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Jf extends ch{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ul(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,p,m){let f=(a-r)/l-(o-r)/(l+p)+(o-a)/p,u=(o-a)/p-(h-a)/(p+m)+(h-o)/m;f*=p,u*=p,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Yl=new V,Kl=new V,Fa=new ul,za=new ul,Oa=new ul;class Qf extends Ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,p;this.closed||o>0?l=s[(o-1)%r]:(Kl.subVectors(s[0],s[1]).add(s[0]),l=Kl);const m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Yl.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(m),u),y=Math.pow(m.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(p),u);y<1e-4&&(y=1),v<1e-4&&(v=y),_<1e-4&&(_=y),Fa.initNonuniformCatmullRom(l.x,m.x,f.x,p.x,v,y,_),za.initNonuniformCatmullRom(l.y,m.y,f.y,p.y,v,y,_),Oa.initNonuniformCatmullRom(l.z,m.z,f.z,p.z,v,y,_)}else this.curveType==="catmullrom"&&(Fa.initCatmullRom(l.x,m.x,f.x,p.x,this.tension),za.initCatmullRom(l.y,m.y,f.y,p.y,this.tension),Oa.initCatmullRom(l.z,m.z,f.z,p.z,this.tension));return n.set(Fa.calc(h),za.calc(h),Oa.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function jf(i,e){const t=1-i;return t*t*e}function eu(i,e){return 2*(1-i)*i*e}function tu(i,e){return i*i*e}function js(i,e,t,n){return jf(i,e)+eu(i,t)+tu(i,n)}function nu(i,e){const t=1-i;return t*t*t*e}function iu(i,e){const t=1-i;return 3*t*t*i*e}function su(i,e){return 3*(1-i)*i*i*e}function ru(i,e){return i*i*i*e}function er(i,e,t,n,s){return nu(i,e)+iu(i,t)+su(i,n)+ru(i,s)}class au extends Ti{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ou extends Ti{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(e,s.x,r.x,a.x,o.x),er(e,s.y,r.y,a.y,o.y),er(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lu extends Ti{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cu extends Ti{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Ti{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sa extends Ti{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y),js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],p=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Zl(o,h.x,l.x,p.x,m.x),Zl(o,h.y,l.y,p.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}}var uu=Object.freeze({__proto__:null,ArcCurve:Jf,CatmullRomCurve3:Qf,CubicBezierCurve:au,CubicBezierCurve3:ou,EllipseCurve:ch,LineCurve:lu,LineCurve3:cu,QuadraticBezierCurve:hu,QuadraticBezierCurve3:sa,SplineCurve:fu});class zi extends fl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zi(e.radius,e.detail)}}class dl extends en{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);const r=[],a=[],o=[],h=[],l=[],p=1/t,m=new V,f=new Ne,u=new V,v=new V,y=new V;let _=0,x=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:_=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,u.x=x*1,u.y=-_,u.z=x*0,y.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:_=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,u.x=x*1,u.y=-_,u.z=x*0,v.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),h.push(u.x,u.y,u.z),y.copy(v)}for(let E=0;E<=t;E++){const D=n+E*p*s,w=Math.sin(D),C=Math.cos(D);for(let R=0;R<=e.length-1;R++){m.x=e[R].x*w,m.y=e[R].y,m.z=e[R].x*C,a.push(m.x,m.y,m.z),f.x=E/t,f.y=R/(e.length-1),o.push(f.x,f.y);const N=h[3*R+0]*w,b=h[3*R+1],P=h[3*R+0]*C;l.push(N,b,P)}}for(let E=0;E<t;E++)for(let D=0;D<e.length-1;D++){const w=D+E*e.length,C=w,R=w+e.length,N=w+e.length+1,b=w+1;r.push(C,R,b),r.push(N,b,R)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.points,e.segments,e.phiStart,e.phiLength)}}class Mn extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,p=h+1,m=e/o,f=t/h,u=[],v=[],y=[],_=[];for(let x=0;x<p;x++){const E=x*f-a;for(let D=0;D<l;D++){const w=D*m-r;v.push(w,-E,0),y.push(0,0,1),_.push(D/o),_.push(1-x/h)}}for(let x=0;x<h;x++)for(let E=0;E<o;E++){const D=E+l*x,w=E+l*(x+1),C=E+1+l*(x+1),R=E+1+l*x;u.push(D,w,R),u.push(w,C,R)}this.setIndex(u),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class pl extends en{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],h=[],l=[],p=[];let m=e;const f=(t-e)/s,u=new V,v=new Ne;for(let y=0;y<=s;y++){for(let _=0;_<=n;_++){const x=r+_/n*a;u.x=m*Math.cos(x),u.y=m*Math.sin(x),h.push(u.x,u.y,u.z),l.push(0,0,1),v.x=(u.x/t+1)/2,v.y=(u.y/t+1)/2,p.push(v.x,v.y)}m+=f}for(let y=0;y<s;y++){const _=y*(n+1);for(let x=0;x<n;x++){const E=x+_,D=E,w=E+n+1,C=E+n+2,R=E+1;o.push(D,w,R),o.push(w,C,R)}}this.setIndex(o),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends en{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const h=Math.min(a+o,Math.PI);let l=0;const p=[],m=new V,f=new V,u=[],v=[],y=[],_=[];for(let x=0;x<=n;x++){const E=[],D=x/n,w=a+D*o,C=e*Math.cos(w),R=Math.sqrt(e*e-C*C);let N=0;x===0&&a===0?N=.5/t:x===n&&h===Math.PI&&(N=-.5/t);for(let b=0;b<=t;b++){const P=b/t,k=s+P*r;m.x=-R*Math.cos(k),m.y=C,m.z=R*Math.sin(k),v.push(m.x,m.y,m.z),f.copy(m).normalize(),y.push(f.x,f.y,f.z),_.push(P+N,1-D),E.push(l++)}p.push(E)}for(let x=0;x<n;x++)for(let E=0;E<t;E++){const D=p[x][E+1],w=p[x][E],C=p[x+1][E],R=p[x+1][E+1];(x!==0||a>0)&&u.push(D,w,R),(x!==n-1||h<Math.PI)&&u.push(w,C,R)}this.setIndex(u),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ps extends en{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const h=[],l=[],p=[],m=[],f=new V,u=new V,v=new V;for(let y=0;y<=n;y++){const _=a+y/n*o;for(let x=0;x<=s;x++){const E=x/s*r;u.x=(e+t*Math.cos(_))*Math.cos(E),u.y=(e+t*Math.cos(_))*Math.sin(E),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),f.x=e*Math.cos(E),f.y=e*Math.sin(E),v.subVectors(u,f).normalize(),p.push(v.x,v.y,v.z),m.push(x/s),m.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){const x=(s+1)*y+_-1,E=(s+1)*(y-1)+_-1,D=(s+1)*(y-1)+_,w=(s+1)*y+_;h.push(x,E,w),h.push(E,D,w)}this.setIndex(h),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(p,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ra extends en{constructor(e=new sa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new V,h=new V,l=new Ne;let p=new V;const m=[],f=[],u=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(u,2));function y(){for(let D=0;D<t;D++)_(D);_(r===!1?t:0),E(),x()}function _(D){p=e.getPointAt(D/t,p);const w=a.normals[D],C=a.binormals[D];for(let R=0;R<=s;R++){const N=R/s*Math.PI*2,b=Math.sin(N),P=-Math.cos(N);h.x=P*w.x+b*C.x,h.y=P*w.y+b*C.y,h.z=P*w.z+b*C.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=p.x+n*h.x,o.y=p.y+n*h.y,o.z=p.z+n*h.z,m.push(o.x,o.y,o.z)}}function x(){for(let D=1;D<=t;D++)for(let w=1;w<=s;w++){const C=(s+1)*(D-1)+(w-1),R=(s+1)*D+(w-1),N=(s+1)*D+w,b=(s+1)*(D-1)+w;v.push(C,R,b),v.push(R,N,b)}}function E(){for(let D=0;D<=t;D++)for(let w=0;w<=s;w++)l.x=D/t,l.y=w/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ra(new uu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Rs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Jl(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){const e={};for(let t=0;t<i.length;t++){const n=Rs(i[t]);for(const s in n)e[s]=n[s]}return e}function Jl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function du(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const pu={clone:Rs,merge:mn};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=du(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class xu extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Oo extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fh extends ts{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ql extends ts{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _u extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vu extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uh extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Mu extends uh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ba=new Pt,jl=new V,ec=new V;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;jl.setFromMatrixPosition(e.matrixWorld),t.position.copy(jl),ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ba,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ur=new V,Nr=new wi,Qn=new V;class dh extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Nr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Nr,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ur,Nr,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Nr,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new V,tc=new Ne,nc=new Ne;class Un extends dh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ml extends dh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=p*this.view.offsetY,h=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bu extends Su{constructor(){super(new ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yu extends uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const xs=-90,_s=1;class Eu extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(xs,_s,e,t);s.layers=this.layers,this.add(s);const r=new Un(xs,_s,e,t);r.layers=this.layers,this.add(r);const a=new Un(xs,_s,e,t);a.layers=this.layers,this.add(a);const o=new Un(xs,_s,e,t);o.layers=this.layers,this.add(o);const h=new Un(xs,_s,e,t);h.layers=this.layers,this.add(h);const l=new Un(xs,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(const l of t)this.remove(l);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,h,l,p]=this.children,m=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(m,f,u),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class wu extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const ic=new Pt;class Tu{constructor(e,t,n=0,s=1/0){this.ray=new ah(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new al,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ic.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(e,t=!0,n=[]){return Bo(e,this,n,t),n.sort(sc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Bo(e[s],this,n,t);return n.sort(sc),n}}function sc(i,e){return i.distance-e.distance}function Bo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Bo(r[a],e,t,!0)}}const bl=class bl{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bl.prototype.isMatrix2=!0;let rc=bl;function ac(i,e,t,n){const s=Au(n);switch(t){case jc:return i*e;case Qo:return i*e/s.components*s.byteLength;case jo:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case eh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(e,8)/4;case oo:case co:return Math.max(i,8)*Math.max(e,8)/2;case fo:case uo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case Zr:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case Io:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Au(i){switch(i){case An:case Kc:return{byteLength:1,components:1};case nr:case Zc:case li:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case oi:case Ko:case qn:return{byteLength:4,components:1};case Jc:case Qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ph(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ru(i){const e=new WeakMap;function t(o,h){const l=o.array,p=o.usage,m=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,p),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,h,l){const p=h.array,m=h.updateRanges;if(i.bindBuffer(l,o),m.length===0)i.bufferSubData(l,0,p);else{m.sort((u,v)=>u.start-v.start);let f=0;for(let u=1;u<m.length;u++){const v=m[f],y=m[u];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,m[f]=y)}m.length=f+1;for(let u=0,v=m.length;u<v;u++){const y=m[u];i.bufferSubData(l,y.start*p.BYTES_PER_ELEMENT,p,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var Cu=`#ifdef USE_ALPHAHASH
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#endif`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,lt={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Lu,alphamap_pars_fragment:Du,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:zu,batching_vertex:Ou,begin_vertex:Bu,beginnormal_vertex:ku,bsdfs:Gu,iridescence_fragment:Hu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:qu,color_fragment:Yu,color_pars_fragment:Ku,color_pars_vertex:Zu,color_vertex:Ju,common:Qu,cube_uv_reflection_fragment:ju,defaultnormal_vertex:ed,displacementmap_pars_vertex:td,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:ld,envmap_pars_fragment:cd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:Sd,envmap_vertex:fd,fog_vertex:ud,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:_d,lights_lambert_pars_fragment:vd,lights_pars_begin:Md,lights_toon_fragment:bd,lights_toon_pars_fragment:yd,lights_phong_fragment:Ed,lights_phong_pars_fragment:wd,lights_physical_fragment:Td,lights_physical_pars_fragment:Ad,lights_fragment_begin:Rd,lights_fragment_maps:Cd,lights_fragment_end:Pd,lightprobes_pars_fragment:Ld,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Ud,logdepthbuf_vertex:Nd,map_fragment:Fd,map_pars_fragment:zd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:kd,metalnessmap_pars_fragment:Gd,morphinstance_vertex:Hd,morphcolor_vertex:Vd,morphnormal_vertex:Wd,morphtarget_pars_vertex:Xd,morphtarget_vertex:$d,normal_fragment_begin:qd,normal_fragment_maps:Yd,normal_pars_fragment:Kd,normal_pars_vertex:Zd,normal_vertex:Jd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:tp,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:xp,skinnormal_vertex:_p,specularmap_fragment:vp,specularmap_pars_fragment:Mp,tonemapping_fragment:Sp,tonemapping_pars_fragment:bp,transmission_fragment:yp,transmission_pars_fragment:Ep,uv_pars_fragment:wp,uv_pars_vertex:Tp,uv_vertex:Ap,worldpos_vertex:Rp,background_vert:Cp,background_frag:Pp,backgroundCube_vert:Lp,backgroundCube_frag:Dp,cube_vert:Ip,cube_frag:Up,depth_vert:Np,depth_frag:Fp,distance_vert:zp,distance_frag:Op,equirect_vert:Bp,equirect_frag:kp,linedashed_vert:Gp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:$p,meshmatcap_vert:qp,meshmatcap_frag:Yp,meshnormal_vert:Kp,meshnormal_frag:Zp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:jp,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ni={basic:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:mn([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:mn([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:mn([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:mn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:mn([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Fr={r:0,b:0,g:0},c0=new Pt,mh=new nt;mh.set(-1,0,0,0,1,0,0,0,1);function h0(i,e,t,n,s,r){const a=new qe(0);let o=s===!0?0:1,h,l,p=null,m=0,f=null;function u(E){let D=E.isScene===!0?E.background:null;if(D&&D.isTexture){const w=E.backgroundBlurriness>0;D=e.get(D,w)}return D}function v(E){let D=!1;const w=u(E);w===null?_(a,o):w&&w.isColor&&(_(w,1),D=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,D){const w=u(D);w&&(w.isCubeTexture||w.mapping===ia)?(l===void 0&&(l=new vt(new Fi(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Rs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(D.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mh),l.material.toneMapped=gt.getTransfer(w.colorSpace)!==Dt,(p!==w||m!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,p=w,m=w.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new vt(new Mn(2,2),new hi({name:"BackgroundMaterial",uniforms:Rs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.toneMapped=gt.getTransfer(w.colorSpace)!==Dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||m!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=w,m=w.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function _(E,D){E.getRGB(Fr,hh(i)),t.buffers.color.setClear(Fr.r,Fr.g,Fr.b,D,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,D=1){a.set(E),o=D,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:v,addToRenderList:y,dispose:x}}function f0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(X,F,H,T,L){let B=!1;const G=m(X,T,H,F);r!==G&&(r=G,l(r.object)),B=u(X,T,H,L),B&&v(X,T,H,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w(X,F,H,T),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function h(){return i.createVertexArray()}function l(X){return i.bindVertexArray(X)}function p(X){return i.deleteVertexArray(X)}function m(X,F,H,T){const L=T.wireframe===!0;let B=n[F.id];B===void 0&&(B={},n[F.id]=B);const G=X.isInstancedMesh===!0?X.id:0;let I=B[G];I===void 0&&(I={},B[G]=I);let $=I[H.id];$===void 0&&($={},I[H.id]=$);let O=$[L];return O===void 0&&(O=f(h()),$[L]=O),O}function f(X){const F=[],H=[],T=[];for(let L=0;L<t;L++)F[L]=0,H[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:T,object:X,attributes:{},index:null}}function u(X,F,H,T){const L=r.attributes,B=F.attributes;let G=0;const I=H.getAttributes();for(const $ in I)if(I[$].location>=0){const te=L[$];let me=B[$];if(me===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(me=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(me=X.instanceColor)),te===void 0||te.attribute!==me||me&&te.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==T}function v(X,F,H,T){const L={},B=F.attributes;let G=0;const I=H.getAttributes();for(const $ in I)if(I[$].location>=0){let te=B[$];te===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(te=X.instanceColor));const me={};me.attribute=te,te&&te.data&&(me.data=te.data),L[$]=me,G++}r.attributes=L,r.attributesNum=G,r.index=T}function y(){const X=r.newAttributes;for(let F=0,H=X.length;F<H;F++)X[F]=0}function _(X){x(X,0)}function x(X,F){const H=r.newAttributes,T=r.enabledAttributes,L=r.attributeDivisors;H[X]=1,T[X]===0&&(i.enableVertexAttribArray(X),T[X]=1),L[X]!==F&&(i.vertexAttribDivisor(X,F),L[X]=F)}function E(){const X=r.newAttributes,F=r.enabledAttributes;for(let H=0,T=F.length;H<T;H++)F[H]!==X[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function D(X,F,H,T,L,B,G){G===!0?i.vertexAttribIPointer(X,F,H,L,B):i.vertexAttribPointer(X,F,H,T,L,B)}function w(X,F,H,T){y();const L=T.attributes,B=H.getAttributes(),G=F.defaultAttributeValues;for(const I in B){const $=B[I];if($.location>=0){let O=L[I];if(O===void 0&&(I==="instanceMatrix"&&X.instanceMatrix&&(O=X.instanceMatrix),I==="instanceColor"&&X.instanceColor&&(O=X.instanceColor)),O!==void 0){const te=O.normalized,me=O.itemSize,Ce=e.get(O);if(Ce===void 0)continue;const at=Ce.buffer,st=Ce.type,Ze=Ce.bytesPerElement,ie=st===i.INT||st===i.UNSIGNED_INT||O.gpuType===Ko;if(O.isInterleavedBufferAttribute){const ce=O.data,Le=ce.stride,Ye=O.offset;if(ce.isInstancedInterleavedBuffer){for(let Pe=0;Pe<$.locationSize;Pe++)x($.location+Pe,ce.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)_($.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Pe=0;Pe<$.locationSize;Pe++)D($.location+Pe,me/$.locationSize,st,te,Le*Ze,(Ye+me/$.locationSize*Pe)*Ze,ie)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)x($.location+ce,O.meshPerAttribute);X.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<$.locationSize;ce++)_($.location+ce);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ce=0;ce<$.locationSize;ce++)D($.location+ce,me/$.locationSize,st,te,me*Ze,me/$.locationSize*ce*Ze,ie)}}else if(G!==void 0){const te=G[I];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv($.location,te);break;case 3:i.vertexAttrib3fv($.location,te);break;case 4:i.vertexAttrib4fv($.location,te);break;default:i.vertexAttrib1fv($.location,te)}}}}E()}function C(){P();for(const X in n){const F=n[X];for(const H in F){const T=F[H];for(const L in T){const B=T[L];for(const G in B)p(B[G].object),delete B[G];delete T[L]}}delete n[X]}}function R(X){if(n[X.id]===void 0)return;const F=n[X.id];for(const H in F){const T=F[H];for(const L in T){const B=T[L];for(const G in B)p(B[G].object),delete B[G];delete T[L]}}delete n[X.id]}function N(X){for(const F in n){const H=n[F];for(const T in H){const L=H[T];if(L[X.id]===void 0)continue;const B=L[X.id];for(const G in B)p(B[G].object),delete B[G];delete L[X.id]}}}function b(X){for(const F in n){const H=n[F],T=X.isInstancedMesh===!0?X.id:0,L=H[T];if(L!==void 0){for(const B in L){const G=L[B];for(const I in G)p(G[I].object),delete G[I];delete L[B]}delete H[T],Object.keys(H).length===0&&delete n[F]}}}function P(){k(),a=!0,r!==s&&(r=s,l(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:_,disableUnusedAttributes:E}}function u0(i,e,t){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),t.update(l,n,1)}function a(h,l,p){p!==0&&(i.drawArraysInstanced(n,h,l,p),t.update(l,n,p))}function o(h,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,p);let f=0;for(let u=0;u<p;u++)f+=l[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(N){return!(N!==Nn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(N){const b=N===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==An&&N!==qn&&!b&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const p=h(l);p!==l&&(Ke("WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);const m=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:w,maxSamples:C,samples:R}}function p0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Ii,o=new nt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){t=p(m,f,0)},this.setState=function(m,f,u){const v=m.clippingPlanes,y=m.clipIntersection,_=m.clipShadows,x=i.get(m);if(!s||v===null||v.length===0||r&&!_)r?p(null):l();else{const E=r?0:n,D=E*4;let w=x.clippingState||null;h.value=w,w=p(v,f,D,u);for(let C=0;C!==D;++C)w[C]=t[C];x.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,f,u,v){const y=m!==null?m.length:0;let _=null;if(y!==0){if(_=h.value,v!==!0||_===null){const x=u+y*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(_===null||_.length<x)&&(_=new Float32Array(x));for(let D=0,w=u;D!==y;++D,w+=4)a.copy(m[D]).applyMatrix4(E,o),a.normal.toArray(_,w),_[w+3]=a.constant}h.value=_,h.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}const Es=4,m0=6,g0=20,x0=256,Vs=new ml,oc=new qe;let ka=null,Ga=0,Ha=0,Va=!1;const _0=new V,Vi=new V;class lc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_0}=r;ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ka,Ga,Ha),this._renderer.xr.enabled=Va,e.scissorTest=!1,vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ka=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:li,format:Nn,colorSpace:Qr,depthBuffer:!1},s=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=v0(r)),this._blurMaterial=S0(r,e,t),this._ggxMaterial=M0(r,e,t)}return s}_compileMaterial(e){const t=new vt(new en,e);this._renderer.compile(t,Vs)}_sceneToCubeUV(e,t,n,s,r){const h=new Un(90,1,t,n),l=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,f=m.autoClear,u=m.toneMapping;m.getClearColor(oc),m.toneMapping=ri,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vt(new Fi,new In({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,_=y.material;let x=!1;const E=e.background;E?E.isColor&&(_.color.copy(E),e.background=null,x=!0):(_.color.copy(oc),x=!0);for(let D=0;D<6;D++){const w=D%3;w===0?(h.up.set(0,l[D],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+p[D],r.y,r.z)):w===1?(h.up.set(0,0,l[D]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+p[D],r.z)):(h.up.set(0,l[D],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+p[D]));const C=this._cubeSize;vs(s,w*C,D>2?C:0,C,C),m.setRenderTarget(s),x&&m.render(y,h),m.render(e,h)}m.toneMapping=u,m.autoClear=f,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Zi||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const h=this._cubeSize;vs(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Vs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const h=a.uniforms,l=n/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),m=Math.sqrt(l*l-p*p),f=l*1.25,u=m*f,{_lodMax:v}=this,y=this._sizeLods[n],_=3*y*(n>v-Es?n-v+Es:0),x=4*(this._cubeSize-y);h.envMap.value=e.texture,h.roughness.value=u,h.mipInt.value=v-t,vs(r,_,x,3*y,2*y),s.setRenderTarget(r),s.render(o,Vs),h.envMap.value=r.texture,h.roughness.value=0,h.mipInt.value=v-n,vs(e,_,x,3*y,2*y),s.setRenderTarget(e),s.render(o,Vs)}_blur(e,t,n,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,a),this._blurPass(r,e,n,n,a)}_blurPass(e,t,n,s,r){const a=this._renderer,o=this._blurMaterial,h=this._lodMeshes[s];h.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;const p=this._sizeLods[s],m=3*p*(s>this._lodMax-Es?s-this._lodMax+Es:0),f=4*(this._cubeSize-p);vs(t,m,f,3*p,2*p),a.setRenderTarget(t),a.render(h,Vs)}}function v0(i){const e=[],t=[];let n=i;const s=i-Es+1+m0;for(let r=0;r<s;r++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),h=-o,l=1+o,p=[h,h,l,h,l,l,h,h,l,l,h,l],m=6,f=6,u=3,v=new Float32Array(u*f*m),y=new Float32Array(u*f*m);for(let x=0;x<m;x++){const E=x%3*2/3-1,D=x>2?0:-1,w=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];v.set(w,u*f*x);for(let C=0;C<f;C++){const R=p[C*2]*2-1,N=p[C*2+1]*2-1;x===0?Vi.set(1,N,R):x===1?Vi.set(-R,1,-N):x===2?Vi.set(-R,N,1):x===3?Vi.set(-1,N,-R):x===4?Vi.set(-R,-1,N):Vi.set(R,N,-1),Vi.toArray(y,(x*f+C)*u)}}const _=new en;_.setAttribute("position",new Cn(v,u)),_.setAttribute("outputDirection",new Cn(y,u)),t.push(new vt(_,null)),n>Es&&n--}return{lodMeshes:t,sizeLods:e}}function cc(i,e,t){const n=new Yn(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M0(i,e,t){return new hi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:aa(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function S0(i,e,t){return new hi({name:"SphericalGaussianBlur",defines:{SAMPLES:g0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:aa(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hc(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:aa(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function fc(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function aa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class gh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Si});r.uniforms.tEquirect.value=t;const a=new vt(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=un),new Eu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function b0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===ua||u===da)if(e.has(f)){const v=e.get(f).texture;return o(v,f.mapping)}else{const v=f.image;if(v&&v.height>0){const y=new gh(v.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){const u=f.mapping,v=u===ua||u===da,y=u===Zi||u===As;if(v||y){let _=t.get(f);const x=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new lc(i)),_=v?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const E=f.image;return v&&E&&E.height>0||y&&E&&h(E)?(n===null&&(n=new lc(i)),_=v?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",p),_.texture):null}}}return f}function o(f,u){return u===ua?f.mapping=Zi:u===da&&(f.mapping=As),f}function h(f){let u=0;const v=6;for(let y=0;y<v;y++)f[y]!==void 0&&u++;return u===v}function l(f){const u=f.target;u.removeEventListener("dispose",l);const v=e.get(u);v!==void 0&&(e.delete(u),v.dispose())}function p(f){const u=f.target;u.removeEventListener("dispose",p);const v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function y0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function E0(i,e,t,n){const s={},r=new WeakMap;function a(m){const f=m.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(m,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(m){const f=m.attributes;for(const u in f)e.update(f[u],i.ARRAY_BUFFER)}function l(m){const f=[],u=m.index,v=m.attributes.position;let y=0;if(v===void 0)return;if(u!==null){const E=u.array;y=u.version;for(let D=0,w=E.length;D<w;D+=3){const C=E[D+0],R=E[D+1],N=E[D+2];f.push(C,R,R,N,N,C)}}else{const E=v.array;y=v.version;for(let D=0,w=E.length/3-1;D<w;D+=3){const C=D+0,R=D+1,N=D+2;f.push(C,R,R,N,N,C)}}const _=new(v.count>=65535?rh:sh)(f,1);_.version=y;const x=r.get(m);x&&e.remove(x),r.set(m,_)}function p(m){const f=r.get(m);if(f){const u=m.index;u!==null&&f.version<u.version&&l(m)}else l(m);return r.get(m)}return{get:o,update:h,getWireframeAttribute:p}}function w0(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function h(m,f){i.drawElements(n,f,r,m*a),t.update(f,n,1)}function l(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),t.update(f,n,u))}function p(m,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let y=0;for(let _=0;_<u;_++)y+=f[_];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=p}function T0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A0(i,e,t){const n=new WeakMap,s=new Vt;function r(a,o,h){const l=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=p!==void 0?p.length:0;let f=n.get(o);if(f===void 0||f.count!==m){let k=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",k)};var u=k;f!==void 0&&f.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],D=o.morphAttributes.color||[];let w=0;v===!0&&(w=1),y===!0&&(w=2),_===!0&&(w=3);let C=o.attributes.position.count*w,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const N=new Float32Array(C*R*4*m),b=new nh(N,C,R,m);b.type=qn,b.needsUpdate=!0;const P=w*4;for(let X=0;X<m;X++){const F=x[X],H=E[X],T=D[X],L=C*R*4*X;for(let B=0;B<F.count;B++){const G=B*P;v===!0&&(s.fromBufferAttribute(F,B),N[L+G+0]=s.x,N[L+G+1]=s.y,N[L+G+2]=s.z,N[L+G+3]=0),y===!0&&(s.fromBufferAttribute(H,B),N[L+G+4]=s.x,N[L+G+5]=s.y,N[L+G+6]=s.z,N[L+G+7]=0),_===!0&&(s.fromBufferAttribute(T,B),N[L+G+8]=s.x,N[L+G+9]=s.y,N[L+G+10]=s.z,N[L+G+11]=T.itemSize===4?s.w:1)}}f={count:m,texture:b,size:new Ne(C,R)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let _=0;_<l.length;_++)v+=l[_];const y=o.morphTargetsRelative?1:1-v;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R0(i,e,t,n,s){let r=new WeakMap;function a(l){const p=s.render.frame,m=l.geometry,f=e.get(l,m);if(r.get(f)!==p&&(e.update(f),r.set(f,p)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==p&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,p))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==p&&(u.update(),r.set(u,p))}return f}function o(){r=new WeakMap}function h(l){const p=l.target;p.removeEventListener("dispose",h),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}const C0={[Hc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yo]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function P0(i,e,t,n,s,r){const a=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,h=null;const l=new en;l.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ut([0,2,0,0,2,0],2));const p=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new vt(l,p),f=new ml(-1,1,1,-1,0,1);let u=null,v=null,y=!1,_,x=null,E=[],D=!1;this.setSize=function(w,C){a.setSize(w,C),o!==null&&o.setSize(w,C),h!==null&&h.setSize(w,C);for(let R=0;R<E.length;R++){const N=E[R];N.setSize&&N.setSize(w,C)}},this.setEffects=function(w){E=w,D=E.length>0&&E[0].isRenderPass===!0;const C=a.width,R=a.height;E.length>0&&o===null&&(o=new Yn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}),h=new Yn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}));for(let N=0;N<E.length;N++){const b=E[N];b.setSize&&b.setSize(C,R)}},this.begin=function(w,C){if(y||w.toneMapping===ri&&E.length===0)return!1;if(x=C,C!==null){const R=C.width,N=C.height;(a.width!==R||a.height!==N)&&this.setSize(R,N)}return D===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return D},this.end=function(w,C){w.toneMapping=_,y=!0;let R=a,N=o;for(let b=0;b<E.length;b++){const P=E[b];P.enabled!==!1&&(P.render(w,N,R,C),P.needsSwap!==!1&&(R=N,N=N===o?h:o))}if(u!==w.outputColorSpace||v!==w.toneMapping){u=w.outputColorSpace,v=w.toneMapping,p.defines={},gt.getTransfer(u)===Dt&&(p.defines.SRGB_TRANSFER="");const b=C0[v];b&&(p.defines[b]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(x),w.render(m,f),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l.dispose(),p.dispose()}}const xh=new _n,ko=new or(1,1),_h=new nh,vh=new Df,Mh=new oh,uc=[],dc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function Ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=uc[s];if(r===void 0&&(r=new Float32Array(s),uc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function N0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),jt(t,n)}}function F0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),jt(t,n)}}function z0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),jt(t,n)}}function O0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function H0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function $0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ko.compareFunction=t.isReversedDepthBuffer()?il:nl,r=ko):r=xh,t.setTexture2D(e||r,s)}function q0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function Y0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mh,s)}function K0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_h,s)}function Z0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return I0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return z0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return V0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return $0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return K0}}function J0(i,e){i.uniform1fv(this.addr,e)}function Q0(i,e){const t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function j0(i,e){const t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function em(i,e){const t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function tm(i,e){const t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nm(i,e){const t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function im(i,e){const t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sm(i,e){i.uniform1iv(this.addr,e)}function rm(i,e){i.uniform2iv(this.addr,e)}function am(i,e){i.uniform3iv(this.addr,e)}function om(i,e){i.uniform4iv(this.addr,e)}function lm(i,e){i.uniform1uiv(this.addr,e)}function cm(i,e){i.uniform2uiv(this.addr,e)}function hm(i,e){i.uniform3uiv(this.addr,e)}function fm(i,e){i.uniform4uiv(this.addr,e)}function um(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko:a=xh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dm(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vh,r[a])}function pm(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Mh,r[a])}function mm(i,e,t){const n=this.cache,s=e.length,r=oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_h,r[a])}function gm(i){switch(i){case 5126:return J0;case 35664:return Q0;case 35665:return j0;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return sm;case 35667:case 35671:return rm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class _m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}}class vm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function xc(i,e){i.seq.push(e),i.map[e.id]=e}function Mm(i,e,t){const n=i.name,s=n.length;for(Wa.lastIndex=0;;){const r=Wa.exec(n),a=Wa.lastIndex;let o=r[1];const h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){xc(t,l===void 0?new xm(o,i,e):new _m(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new vm(o),xc(t,m)),t=m}}}class qr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),h=e.getUniformLocation(t,o.name);Mm(o,h,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function _c(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sm=37297;let bm=0;function ym(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const vc=new nt;function Em(i){gt._getMatrix(vc,gt.workingColorSpace,i);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ym(i.getShaderSource(e),o)}else return r}function wm(i,e){const t=Em(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Tm={[Hc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[Xc]:"ACESFilmic",[qc]:"AgX",[Yo]:"Neutral",[$c]:"Custom"};function Am(i,e){const t=Tm[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new V;function Rm(){gt.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Pm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ys(i){return i!==""}function Sc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace(Dm,Um)}const Im=new Map;function Um(i,e){let t=lt[e];if(t===void 0){const n=Im.get(e);if(n!==void 0)t=lt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Go(t)}const Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(i){return i.replace(Nm,Fm)}function Fm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ec(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const zm={[Hr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Om(i){return zm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bm={[Zi]:"ENVMAP_TYPE_CUBE",[As]:"ENVMAP_TYPE_CUBE",[ia]:"ENVMAP_TYPE_CUBE_UV"};function km(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Bm[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Gm={[As]:"ENVMAP_MODE_REFRACTION"};function Hm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vm={[qo]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function Wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vm[i.combine]||"ENVMAP_BLENDING_NONE"}function Xm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function $m(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const h=Om(t),l=km(t),p=Hm(t),m=Wm(t),f=Xm(t),u=Cm(t),v=Pm(r),y=s.createProgram();let _,x,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ys).join(`
`),x.length>0&&(x+=`
`)):(_=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),x=[Ec(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?lt.tonemapping_pars_fragment:"",t.toneMapping!==ri?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,wm("linearToOutputTexel",t.outputColorSpace),Rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=Go(a),a=Sc(a,t),a=bc(a,t),o=Go(o),o=Sc(o,t),o=bc(o,t),a=yc(a),o=yc(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=E+_+a,w=E+x+o,C=_c(s,s.VERTEX_SHADER,D),R=_c(s,s.FRAGMENT_SHADER,w);s.attachShader(y,C),s.attachShader(y,R),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(X){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(C)||"",T=s.getShaderInfoLog(R)||"",L=F.trim(),B=H.trim(),G=T.trim();let I=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,R);else{const O=Mc(s,C,"vertex"),te=Mc(s,R,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+L+`
`+O+`
`+te)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(B===""||G==="")&&($=!1);$&&(X.diagnostics={runnable:I,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:G,prefix:x}})}s.deleteShader(C),s.deleteShader(R),b=new qr(s,y),P=Lm(s,y)}let b;this.getUniforms=function(){return b===void 0&&N(this),b};let P;this.getAttributes=function(){return P===void 0&&N(this),P};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,Sm)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=R,this}let qm=0;class Ym{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Km(e),t.set(e,n)),n}}class Km{constructor(e){this.id=qm++,this.code=e,this.usedTimes=0}}function Zm(i){return i===Ji||i===Zr||i===Jr}function Jm(i,e,t,n,s,r){const a=new al,o=new Ym,h=new Set,l=[],p=new Map,m=n.logarithmicDepthBuffer;let f=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function y(b,P,k,X,F,H){const T=X.fog,L=F.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,G=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,I=e.get(b.envMap||B,G),$=I&&I.mapping===ia?I.image.height:null,O=u[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,me=te!==void 0?te.length:0;let Ce=0;L.morphAttributes.position!==void 0&&(Ce=1),L.morphAttributes.normal!==void 0&&(Ce=2),L.morphAttributes.color!==void 0&&(Ce=3);let at,st,Ze,ie;if(O){const It=ni[O];at=It.vertexShader,st=It.fragmentShader}else{at=b.vertexShader,st=b.fragmentShader;const It=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,It,bt),Ze=It.id,ie=bt.id}const ce=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),Ye=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Je=!!b.map,Bt=!!b.matcap,Qe=!!I,dt=!!b.aoMap,ft=!!b.lightMap,et=!!b.bumpMap&&b.wireframe===!1,Et=!!b.normalMap,Lt=!!b.displacementMap,Ut=!!b.emissiveMap,zt=!!b.metalnessMap,Nt=!!b.roughnessMap,K=b.anisotropy>0,Kt=b.clearcoat>0,St=b.dispersion>0,z=b.retroreflectivity>0,S=b.iridescence>0,Z=b.sheen>0,ee=b.transmission>0,se=K&&!!b.anisotropyMap,ge=Kt&&!!b.clearcoatMap,_e=Kt&&!!b.clearcoatNormalMap,re=Kt&&!!b.clearcoatRoughnessMap,ae=S&&!!b.iridescenceMap,Se=S&&!!b.iridescenceThicknessMap,ke=Z&&!!b.sheenColorMap,ye=Z&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ue=!!b.specularColorMap,$e=!!b.specularIntensityMap,tt=ee&&!!b.transmissionMap,Y=ee&&!!b.thicknessMap,ve=!!b.gradientMap,le=!!b.alphaMap,be=b.alphaTest>0,Te=!!b.alphaHash,ue=!!b.extensions;let He=ri;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(He=i.toneMapping);const Fe={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:st,defines:b.defines,customVertexShaderID:Ze,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&F.instanceColor!==null,instancingMorph:Ye&&F.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Je,matcap:Bt,envMap:Qe,envMapMode:Qe&&I.mapping,envMapCubeUVHeight:$,aoMap:dt,lightMap:ft,bumpMap:et,normalMap:Et,displacementMap:Lt,emissiveMap:Ut,normalMapObjectSpace:Et&&b.normalMapType===Jh,normalMapTangentSpace:Et&&b.normalMapType===sr,packedNormalMap:Et&&b.normalMapType===sr&&Zm(b.normalMap.format),metalnessMap:zt,roughnessMap:Nt,anisotropy:K,anisotropyMap:se,clearcoat:Kt,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:re,dispersion:St,retroreflection:z,iridescence:S,iridescenceMap:ae,iridescenceThicknessMap:Se,sheen:Z,sheenColorMap:ke,sheenRoughnessMap:ye,specularMap:xe,specularColorMap:Ue,specularIntensityMap:$e,transmission:ee,transmissionMap:tt,thicknessMap:Y,gradientMap:ve,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:be,alphaHash:Te,combine:b.combine,mapUv:Je&&v(b.map.channel),aoMapUv:dt&&v(b.aoMap.channel),lightMapUv:ft&&v(b.lightMap.channel),bumpMapUv:et&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:zt&&v(b.metalnessMap.channel),roughnessMapUv:Nt&&v(b.roughnessMap.channel),anisotropyMapUv:se&&v(b.anisotropyMap.channel),clearcoatMapUv:ge&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(b.sheenRoughnessMap.channel),specularMapUv:xe&&v(b.specularMap.channel),specularColorMapUv:Ue&&v(b.specularColorMap.channel),specularIntensityMapUv:$e&&v(b.specularIntensityMap.channel),transmissionMapUv:tt&&v(b.transmissionMap.channel),thicknessMapUv:Y&&v(b.thicknessMap.channel),alphaMapUv:le&&v(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||K),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!L.attributes.uv&&(Je||le),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Je&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_i,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ue&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&b.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Fe.vertexUv1s=h.has(1),Fe.vertexUv2s=h.has(2),Fe.vertexUv3s=h.has(3),h.clear(),Fe}function _(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)P.push(k),P.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(x(P,b),E(P,b),P.push(i.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function x(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numSunLights),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numSunLightShadows),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function E(b,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function D(b){const P=u[b.type];let k;if(P){const X=ni[P];k=pu.clone(X.uniforms)}else k=b.uniforms;return k}function w(b,P){let k=p.get(P);return k!==void 0?++k.usedTimes:(k=new $m(i,P,b,s),l.push(k),p.set(P,k)),k}function C(b){if(--b.usedTimes===0){const P=l.indexOf(b);l[P]=l[l.length-1],l.pop(),p.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function N(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:D,acquireProgram:w,releaseProgram:C,releaseShaderCache:R,programs:l,dispose:N}}function Qm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,v,y,_,x){let E=i[e];return E===void 0?(E={id:f.id,object:f,geometry:u,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:_,group:x},i[e]=E):(E.id=f.id,E.object=f,E.geometry=u,E.material=v,E.materialVariant=a(f),E.groupOrder=y,E.renderOrder=f.renderOrder,E.z=_,E.group=x),e++,E}function h(f,u,v,y,_,x,E){E.reversedDepth===!0&&(_=-_);const D=o(f,u,v,y,_,x);v.transmission>0?n.push(D):v.transparent===!0?s.push(D):t.push(D)}function l(f,u,v,y,_,x){const E=o(f,u,v,y,_,x);v.transmission>0?n.unshift(E):v.transparent===!0?s.unshift(E):t.unshift(E)}function p(f,u){t.length>1&&t.sort(f||jm),n.length>1&&n.sort(u||wc),s.length>1&&s.sort(u||wc)}function m(){for(let f=e,u=i.length;f<u;f++){const v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:m,sort:p}}function eg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Tc,i.set(n,[a])):s>=r.length?(a=new Tc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ig=0;function sg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rg(i){const e=new tg,t=ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const s=new V,r=new Pt,a=new Pt;function o(l){let p=0,m=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,v=0,y=0,_=0,x=0,E=0,D=0,w=0,C=0,R=0,N=0,b=0,P=0,k=0;l.sort(sg);for(let F=0,H=l.length;F<H;F++){const T=l[F],L=T.color,B=T.intensity,G=T.distance;let I=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ji?I=T.shadow.map.texture:I=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)p+=L.r*B,m+=L.g*B,f+=L.b*B;else if(T.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(T.sh.coefficients[$],B);k++}else if(T.isSunLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[v]=te,n.sunShadowMap[v]=I;const me=O.getViewportCount();for(let Ce=0;Ce<me;Ce++)n.sunShadowMatrix[y+Ce]=O.getMatrix(Ce),n.sunShadowCascade[y+Ce]=O._cascadeData[Ce];y+=me,v++}n.sun[u]=$,u++}else if(T.isDirectionalLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,n.directionalShadow[_]=te,n.directionalShadowMap[_]=I,n.directionalShadowMatrix[_]=T.shadow.matrix,C++}n.directional[_]=$,_++}else if(T.isSpotLight){const $=e.get(T);$.position.setFromMatrixPosition(T.matrixWorld),$.color.copy(L).multiplyScalar(B),$.distance=G,$.coneCos=Math.cos(T.angle),$.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),$.decay=T.decay,n.spot[E]=$;const O=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,O.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[E]=O.matrix,T.castShadow){const te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,n.spotShadow[E]=te,n.spotShadowMap[E]=I,N++}E++}else if(T.isRectAreaLight){const $=e.get(T);$.color.copy(L).multiplyScalar(B),$.halfWidth.set(T.width*.5,0,0),$.halfHeight.set(0,T.height*.5,0),n.rectArea[D]=$,D++}else if(T.isPointLight){const $=e.get(T);if($.color.copy(T.color).multiplyScalar(T.intensity),$.distance=T.distance,$.decay=T.decay,T.castShadow){const O=T.shadow,te=t.get(T);te.shadowIntensity=O.intensity,te.shadowBias=O.bias,te.shadowNormalBias=O.normalBias,te.shadowRadius=O.radius,te.shadowMapSize=O.mapSize,te.shadowCameraNear=O.camera.near,te.shadowCameraFar=O.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=I,n.pointShadowMatrix[x]=T.shadow.matrix,R++}n.point[x]=$,x++}else if(T.isHemisphereLight){const $=e.get(T);$.skyColor.copy(T.color).multiplyScalar(B),$.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[w]=$,w++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=f;const X=n.hash;(X.sunLength!==u||X.directionalLength!==_||X.pointLength!==x||X.spotLength!==E||X.rectAreaLength!==D||X.hemiLength!==w||X.numSunShadows!==v||X.numDirectionalShadows!==C||X.numPointShadows!==R||X.numSpotShadows!==N||X.numSpotMaps!==b||X.numLightProbes!==k)&&(n.sun.length=u,n.directional.length=_,n.spot.length=E,n.rectArea.length=D,n.point.length=x,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=N,n.spotShadowMap.length=N,n.spotLightMatrix.length=N+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=k,X.sunLength=u,X.directionalLength=_,X.pointLength=x,X.spotLength=E,X.rectAreaLength=D,X.hemiLength=w,X.numSunShadows=v,X.numDirectionalShadows=C,X.numPointShadows=R,X.numSpotShadows=N,X.numSpotMaps=b,X.numLightProbes=k,n.version=ig++)}function h(l,p){let m=0,f=0,u=0,v=0,y=0,_=0;const x=p.matrixWorldInverse;for(let E=0,D=l.length;E<D;E++){const w=l[E];if(w.isSunLight){const C=n.sun[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),m++}else if(w.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),f++}else if(w.isSpotLight){const C=n.spot[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),v++}else if(w.isRectAreaLight){const C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){const C=n.point[u];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),u++}else if(w.isHemisphereLight){const C=n.hemi[_];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),_++}}}return{setup:o,setupView:h,state:n}}function Ac(i){const e=new rg(i),t=[],n=[],s=[];function r(f){m.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function h(f){s.push(f)}function l(){e.setup(t)}function p(f){e.setupView(t,f)}const m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:l,setupLightsView:p,pushLight:a,pushShadow:o,pushLightProbeGrid:h}}function ag(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ac(i),e.set(s,[o])):r>=a.length?(o=new Ac(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const og=`void main() {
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
}`,cg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hg=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rc=new Pt,Ws=new V,Xa=new V;function fg(i,e,t){let n=new cl;const s=new Ne,r=new Ne,a=new Vt,o=new _u,h=new vu,l={},p=t.maxTextureSize,m={[Ki]:xn,[xn]:Ki,[_i]:_i},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:og,fragmentShader:lg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const v=new en;v.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new vt(v,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let x=this.type;this.render=function(R,N,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===Bc&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);const P=i.getRenderTarget(),k=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Si),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=x!==this.type;H&&N.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(L=>L.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,L=R.length;T<L;T++){const B=R[T],G=B.shadow;if(G===void 0){Ke("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const I=G.getFrameExtents();s.multiply(I),r.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/I.x),s.x=r.x*I.x,G.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/I.y),s.y=r.y*I.y,G.mapSize.y=r.y));const $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qs){if(B.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Yn(s.x,s.y,{format:Ji,type:li,minFilter:un,magFilter:un,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new or(s.x,s.y,qn),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=yi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an}else B.isPointLight?(G.map=new gh(s.x),G.map.depthTexture=new Zf(s.x,oi)):(G.map=new Yn(s.x,s.y),G.map.depthTexture=new or(s.x,s.y,oi)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=yi,this.type===Hr?(G.map.depthTexture.compareFunction=$?il:nl,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=an,G.map.depthTexture.magFilter=an);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const O=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,b);for(let te=0;te<O;te++){const me=G.getCamera(te);if(B.isPointLight){const Ce=G.camera,at=G.matrix,st=B.distance||Ce.far;st!==Ce.far&&(Ce.far=st,Ce.updateProjectionMatrix()),Ws.setFromMatrixPosition(B.matrixWorld),Ce.position.copy(Ws),Xa.copy(Ce.position),Xa.add(cg[te]),Ce.up.copy(hg[te]),Ce.lookAt(Xa),Ce.updateMatrixWorld(),at.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rc.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Rc,Ce.coordinateSystem,Ce.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,te),i.clear();else{te===0&&(i.setRenderTarget(G.map),i.clear());const Ce=G.getViewport(te);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),F.viewport(a)}n=G.getFrustum(te),w(N,b,me,B,this.type)}G.isPointLightShadow!==!0&&this.type===qs&&E(G,b),G.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(P,k,X)};function E(R,N){const b=e.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null?R.mapPass=new Yn(s.x,s.y,{format:Ji,type:li}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(N,null,b,f,y,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(N,null,b,u,y,null)}function D(R,N,b,P){let k=null;const X=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(X!==void 0)k=X;else if(k=b.isPointLight===!0?h:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const F=k.uuid,H=N.uuid;let T=l[F];T===void 0&&(T={},l[F]=T);let L=T[H];L===void 0&&(L=k.clone(),T[H]=L,N.addEventListener("dispose",C)),k=L}if(k.visible=N.visible,k.wireframe=N.wireframe,P===qs?k.side=N.shadowSide!==null?N.shadowSide:N.side:k.side=N.shadowSide!==null?N.shadowSide:m[N.side],k.alphaMap=N.alphaMap,k.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,k.map=N.map,k.clipShadows=N.clipShadows,k.clippingPlanes=N.clippingPlanes,k.clipIntersection=N.clipIntersection,k.displacementMap=N.displacementMap,k.displacementScale=N.displacementScale,k.displacementBias=N.displacementBias,k.wireframeLinewidth=N.wireframeLinewidth,k.linewidth=N.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const F=i.properties.get(k);F.light=b}return k}function w(R,N,b,P,k){if(R.visible===!1)return;if(R.layers.test(N.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&k===qs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const H=e.update(R),T=R.material;if(Array.isArray(T)){const L=H.groups;for(let B=0,G=L.length;B<G;B++){const I=L[B],$=T[I.materialIndex];if($&&$.visible){const O=D(R,$,P,k);R.onBeforeShadow(i,R,N,b,H,O,I),i.renderBufferDirect(b,null,H,O,R,I),R.onAfterShadow(i,R,N,b,H,O,I)}}}else if(T.visible){const L=D(R,T,P,k);R.onBeforeShadow(i,R,N,b,H,L,null),i.renderBufferDirect(b,null,H,L,R,null),R.onAfterShadow(i,R,N,b,H,L,null)}}const F=R.children;for(let H=0,T=F.length;H<T;H++)w(F[H],N,b,P,k)}function C(R){R.target.removeEventListener("dispose",C);for(const b in l){const P=l[b],k=R.target.uuid;k in P&&(P[k].dispose(),delete P[k])}}}function ug(i,e){function t(){let Y=!1;const ve=new Vt;let le=null;const be=new Vt(0,0,0,0);return{setMask:function(Te){le!==Te&&!Y&&(i.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){Y=Te},setClear:function(Te,ue,He,Fe,It){It===!0&&(Te*=Fe,ue*=Fe,He*=Fe),ve.set(Te,ue,He,Fe),be.equals(ve)===!1&&(i.clearColor(Te,ue,He,Fe),be.copy(ve))},reset:function(){Y=!1,le=null,be.set(-1,0,0,0)}}}function n(){let Y=!1,ve=!1,le=null,be=null,Te=null;return{setReversed:function(ue){if(ve!==ue){const He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ve=ue;const Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return ve},setTest:function(ue){ue?ce(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ue){le!==ue&&!Y&&(i.depthMask(ue),le=ue)},setFunc:function(ue){if(ve&&(ue=hf[ue]),be!==ue){switch(ue){case Qa:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case no:i.depthFunc(i.GEQUAL);break;case io:i.depthFunc(i.GREATER);break;case so:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ue}},setLocked:function(ue){Y=ue},setClear:function(ue){Te!==ue&&(Te=ue,ve&&(ue=1-ue),i.clearDepth(ue))},reset:function(){Y=!1,le=null,be=null,Te=null,ve=!1}}}function s(){let Y=!1,ve=null,le=null,be=null,Te=null,ue=null,He=null,Fe=null,It=null;return{setTest:function(bt){Y||(bt?ce(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(bt){ve!==bt&&!Y&&(i.stencilMask(bt),ve=bt)},setFunc:function(bt,Sn,vn){(le!==bt||be!==Sn||Te!==vn)&&(i.stencilFunc(bt,Sn,vn),le=bt,be=Sn,Te=vn)},setOp:function(bt,Sn,vn){(ue!==bt||He!==Sn||Fe!==vn)&&(i.stencilOp(bt,Sn,vn),ue=bt,He=Sn,Fe=vn)},setLocked:function(bt){Y=bt},setClear:function(bt){It!==bt&&(i.clearStencil(bt),It=bt)},reset:function(){Y=!1,ve=null,le=null,be=null,Te=null,ue=null,He=null,Fe=null,It=null}}}const r=new t,a=new n,o=new s,h=new WeakMap,l=new WeakMap;let p={},m={},f={},u=new WeakMap,v=[],y=null,_=!1,x=null,E=null,D=null,w=null,C=null,R=null,N=null,b=new qe(0,0,0),P=0,k=!1,X=null,F=null,H=null,T=null,L=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,I=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec($)[1]),G=I>=1):$.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=I>=2);let O=null,te={};const me=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),at=new Vt().fromArray(me),st=new Vt().fromArray(Ce);function Ze(Y,ve,le,be){const Te=new Uint8Array(4),ue=i.createTexture();i.bindTexture(Y,ue),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<le;He++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ve+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return ue}const ie={};ie[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(tr),et(!1),Et(El),ce(i.CULL_FACE),dt(Si);function ce(Y){p[Y]!==!0&&(i.enable(Y),p[Y]=!0)}function Le(Y){p[Y]!==!1&&(i.disable(Y),p[Y]=!1)}function Ye(Y,ve){return f[Y]!==ve?(i.bindFramebuffer(Y,ve),f[Y]=ve,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ve),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(Y,ve){let le=v,be=!1;if(Y){le=u.get(ve),le===void 0&&(le=[],u.set(ve,le));const Te=Y.textures;if(le.length!==Te.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,He=Te.length;ue<He;ue++)le[ue]=i.COLOR_ATTACHMENT0+ue;le.length=Te.length,be=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,be=!0);be&&i.drawBuffers(le)}function Je(Y){return y!==Y?(i.useProgram(Y),y=Y,!0):!1}const Bt={[bs]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};Bt[Dh]=i.MIN,Bt[Ih]=i.MAX;const Qe={[Uh]:i.ZERO,[Nh]:i.ONE,[Fh]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[Gc]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(Y,ve,le,be,Te,ue,He,Fe,It,bt){if(Y===Si){_===!0&&(Le(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),Y!==Ch){if(Y!==x||bt!==k){if((E!==bs||C!==bs)&&(i.blendEquation(i.FUNC_ADD),E=bs,C=bs),bt)switch(Y){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.ONE,i.ONE);break;case wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wl:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",Y);break}D=null,w=null,R=null,N=null,b.set(0,0,0),P=0,x=Y,k=bt}return}Te=Te||ve,ue=ue||le,He=He||be,(ve!==E||Te!==C)&&(i.blendEquationSeparate(Bt[ve],Bt[Te]),E=ve,C=Te),(le!==D||be!==w||ue!==R||He!==N)&&(i.blendFuncSeparate(Qe[le],Qe[be],Qe[ue],Qe[He]),D=le,w=be,R=ue,N=He),(Fe.equals(b)===!1||It!==P)&&(i.blendColor(Fe.r,Fe.g,Fe.b,It),b.copy(Fe),P=It),x=Y,k=!1}function ft(Y,ve){Y.side===_i?Le(i.CULL_FACE):ce(i.CULL_FACE);let le=Y.side===xn;ve&&(le=!le),et(le),Y.blending===Ks&&Y.transparent===!1?dt(Si):dt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const be=Y.stencilWrite;o.setTest(be),be&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ut(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(Y){X!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),X=Y)}function Et(Y){Y!==Ah?(ce(i.CULL_FACE),Y!==F&&(Y===El?i.cullFace(i.BACK):Y===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),F=Y}function Lt(Y){Y!==H&&(G&&i.lineWidth(Y),H=Y)}function Ut(Y,ve,le){Y?(ce(i.POLYGON_OFFSET_FILL),(T!==ve||L!==le)&&(T=ve,L=le,a.getReversed()&&(ve=-ve),i.polygonOffset(ve,le))):Le(i.POLYGON_OFFSET_FILL)}function zt(Y){Y?ce(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Nt(Y){Y===void 0&&(Y=i.TEXTURE0+B-1),O!==Y&&(i.activeTexture(Y),O=Y)}function K(Y,ve,le){le===void 0&&(O===null?le=i.TEXTURE0+B-1:le=O);let be=te[le];be===void 0&&(be={type:void 0,texture:void 0},te[le]=be),(be.type!==Y||be.texture!==ve)&&(O!==le&&(i.activeTexture(le),O=le),i.bindTexture(Y,ve||ie[Y]),be.type=Y,be.texture=ve)}function Kt(){const Y=te[O];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function S(){try{i.texSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Z(){try{i.texSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ge(){try{i.texStorage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function _e(){try{i.texStorage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function re(){try{i.texImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function ae(){try{i.texImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Se(Y){return m[Y]!==void 0?m[Y]:i.getParameter(Y)}function ke(Y,ve){m[Y]!==ve&&(i.pixelStorei(Y,ve),m[Y]=ve)}function ye(Y){at.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),at.copy(Y))}function xe(Y){st.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),st.copy(Y))}function Ue(Y,ve){let le=l.get(ve);le===void 0&&(le=new WeakMap,l.set(ve,le));let be=le.get(Y);be===void 0&&(be=i.getUniformBlockIndex(ve,Y.name),le.set(Y,be))}function $e(Y,ve){const be=l.get(ve).get(Y);h.get(ve)!==be&&(i.uniformBlockBinding(ve,be,Y.__bindingPointIndex),h.set(ve,be))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},O=null,te={},f={},u=new WeakMap,v=[],y=null,_=!1,x=null,E=null,D=null,w=null,C=null,R=null,N=null,b=new qe(0,0,0),P=0,k=!1,X=null,F=null,H=null,T=null,L=null,at.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Le,bindFramebuffer:Ye,drawBuffers:Pe,useProgram:Je,setBlending:dt,setMaterial:ft,setFlipSided:et,setCullFace:Et,setLineWidth:Lt,setPolygonOffset:Ut,setScissorTest:zt,activeTexture:Nt,bindTexture:K,unbindTexture:Kt,compressedTexImage2D:St,compressedTexImage3D:z,texImage2D:re,texImage3D:ae,pixelStorei:ke,getParameter:Se,updateUBOMapping:Ue,uniformBlockBinding:$e,texStorage2D:ge,texStorage3D:_e,texSubImage2D:S,texSubImage3D:Z,compressedTexSubImage2D:ee,compressedTexSubImage3D:se,scissor:ye,viewport:xe,reset:tt}}function dg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,p=new WeakMap,m=new Set;let f;const u=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,S){return v?new OffscreenCanvas(z,S):ea("canvas")}function _(z,S,Z){let ee=1;const se=St(z);if((se.width>Z||se.height>Z)&&(ee=Z/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const ge=Math.floor(ee*se.width),_e=Math.floor(ee*se.height);f===void 0&&(f=y(ge,_e));const re=S?y(ge,_e):f;return re.width=ge,re.height=_e,re.getContext("2d").drawImage(z,0,0,ge,_e),Ke("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+_e+")."),re}else return"data"in z&&Ke("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),z;return z}function x(z){return z.generateMipmaps}function E(z){i.generateMipmap(z)}function D(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,S,Z,ee,se,ge=!1){if(z!==null){if(i[z]!==void 0)return i[z];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let _e;ee&&(_e=e.get("EXT_texture_norm16"),_e||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&_e&&(re=_e.R16_EXT),Z===i.SHORT&&_e&&(re=_e.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&_e&&(re=_e.RG16_EXT),Z===i.SHORT&&_e&&(re=_e.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&_e&&(re=_e.RGB16_EXT),Z===i.SHORT&&_e&&(re=_e.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){const ae=ge?jr:gt.getTransfer(se);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=ae===Dt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&_e&&(re=_e.RGBA16_EXT),Z===i.SHORT&&_e&&(re=_e.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function C(z,S){let Z;return z?S===null||S===oi||S===ir?Z=i.DEPTH24_STENCIL8:S===qn?Z=i.DEPTH32F_STENCIL8:S===nr&&(Z=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===ir?Z=i.DEPTH_COMPONENT24:S===qn?Z=i.DEPTH_COMPONENT32F:S===nr&&(Z=i.DEPTH_COMPONENT16),Z}function R(z,S){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==an&&z.minFilter!==un?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function N(z){const S=z.target;S.removeEventListener("dispose",N),P(S),S.isVideoTexture&&p.delete(S),S.isHTMLTexture&&m.delete(S)}function b(z){const S=z.target;S.removeEventListener("dispose",b),X(S)}function P(z){const S=n.get(z);if(S.__webglInit===void 0)return;const Z=z.source,ee=u.get(Z);if(ee){const se=ee[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&k(z),Object.keys(ee).length===0&&u.delete(Z)}n.remove(z)}function k(z){const S=n.get(z);i.deleteTexture(S.__webglTexture);const Z=z.source,ee=u.get(Z);delete ee[S.__cacheKey],a.memory.textures--}function X(z){const S=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let se=0;se<S.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(S.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Z=z.textures;for(let ee=0,se=Z.length;ee<se;ee++){const ge=n.get(Z[ee]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(Z[ee])}n.remove(z)}let F=0;function H(){F=0}function T(){return F}function L(z){F=z}function B(){const z=F;return z>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,z}function G(z){const S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function I(z,S){const Z=n.get(z);if(z.isVideoTexture&&K(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&Z.__version!==z.version){const ee=z.image;if(ee===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(Z,z,S);return}}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function $(z,S){const Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){Le(Z,z,S);return}else z.isExternalTexture&&(Z.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function O(z,S){const Z=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){Le(Z,z,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function te(z,S){const Z=n.get(z);if(z.isCubeDepthTexture!==!0&&z.version>0&&Z.__version!==z.version){Ye(Z,z,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}const me={[ro]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Ce={[an]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},at={[jh]:i.NEVER,[rf]:i.ALWAYS,[ef]:i.LESS,[nl]:i.LEQUAL,[tf]:i.EQUAL,[il]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function st(z,S){if(S.type===qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===un||S.magFilter===pa||S.magFilter===mr||S.magFilter===$i||S.minFilter===un||S.minFilter===pa||S.minFilter===mr||S.minFilter===$i)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,me[S.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,Ce[S.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,Ce[S.minFilter]),S.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===an||S.minFilter!==mr&&S.minFilter!==$i||S.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(z,S){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",N));const ee=S.source;let se=u.get(ee);se===void 0&&(se={},u.set(ee,se));const ge=G(S);if(ge!==z.__cacheKey){se[ge]===void 0&&(se[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),se[ge].usedTimes++;const _e=se[z.__cacheKey];_e!==void 0&&(se[z.__cacheKey].usedTimes--,_e.usedTimes===0&&k(S)),z.__cacheKey=ge,z.__webglTexture=se[ge].texture}return Z}function ie(z,S,Z){return Math.floor(Math.floor(z/Z)/S)}function ce(z,S,Z,ee){const ge=z.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,ee,S.data);else{ge.sort((ke,ye)=>ke.start-ye.start);let _e=0;for(let ke=1;ke<ge.length;ke++){const ye=ge[_e],xe=ge[ke],Ue=ye.start+ye.count,$e=ie(xe.start,S.width,4),tt=ie(ye.start,S.width,4);xe.start<=Ue+1&&$e===tt&&ie(xe.start+xe.count-1,S.width,4)===$e?ye.count=Math.max(ye.count,xe.start+xe.count-ye.start):(++_e,ge[_e]=xe)}ge.length=_e+1;const re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ke=0,ye=ge.length;ke<ye;ke++){const xe=ge[ke],Ue=Math.floor(xe.start/4),$e=Math.ceil(xe.count/4),tt=Ue%S.width,Y=Math.floor(Ue/S.width),ve=$e,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,tt,Y,ve,le,Z,ee,S.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Le(z,S,Z){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);const se=Ze(z,S),ge=S.source;t.bindTexture(ee,z.__webglTexture,i.TEXTURE0+Z);const _e=n.get(ge);if(ge.version!==_e.__version||se===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const le=gt.getPrimaries(gt.workingColorSpace),be=S.colorSpace===Ni?null:gt.getPrimaries(S.colorSpace),Te=S.colorSpace===Ni||le===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=_(S.image,!1,s.maxTextureSize);ae=Kt(S,ae);const Se=r.convert(S.format,S.colorSpace),ke=r.convert(S.type);let ye=w(S.internalFormat,Se,ke,S.normalized,S.colorSpace,S.isVideoTexture);st(ee,S);let xe;const Ue=S.mipmaps,$e=S.isVideoTexture!==!0,tt=_e.__version===void 0||se===!0,Y=ge.dataReady,ve=R(S,ae);if(S.isDepthTexture)ye=C(S.format===qi,S.type),tt&&($e?t.texStorage2D(i.TEXTURE_2D,1,ye,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ye,ae.width,ae.height,0,Se,ke,null));else if(S.isDataTexture)if(Ue.length>0){$e&&tt&&t.texStorage2D(i.TEXTURE_2D,ve,ye,Ue[0].width,Ue[0].height);for(let le=0,be=Ue.length;le<be;le++)xe=Ue[le],$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,ke,xe.data):t.texImage2D(i.TEXTURE_2D,le,ye,xe.width,xe.height,0,Se,ke,xe.data);S.generateMipmaps=!1}else $e?(tt&&t.texStorage2D(i.TEXTURE_2D,ve,ye,ae.width,ae.height),Y&&ce(S,ae,Se,ke)):t.texImage2D(i.TEXTURE_2D,0,ye,ae.width,ae.height,0,Se,ke,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$e&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ye,Ue[0].width,Ue[0].height,ae.depth);for(let le=0,be=Ue.length;le<be;le++)if(xe=Ue[le],S.format!==Nn)if(Se!==null)if($e){if(Y)if(S.layerUpdates.size>0){const Te=ac(xe.width,xe.height,S.format,S.type);for(const ue of S.layerUpdates){const He=xe.data.subarray(ue*Te/xe.data.BYTES_PER_ELEMENT,(ue+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ue,xe.width,xe.height,1,Se,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,Se,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,ye,xe.width,xe.height,ae.depth,0,xe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,ae.depth,Se,ke,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,ye,xe.width,xe.height,ae.depth,0,Se,ke,xe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{$e&&tt&&t.texStorage2D(i.TEXTURE_2D,ve,ye,Ue[0].width,Ue[0].height);for(let le=0,be=Ue.length;le<be;le++)xe=Ue[le],S.format!==Nn?Se!==null?$e?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,le,ye,xe.width,xe.height,0,xe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,xe.width,xe.height,Se,ke,xe.data):t.texImage2D(i.TEXTURE_2D,le,ye,xe.width,xe.height,0,Se,ke,xe.data)}else if(S.isDataArrayTexture)if($e){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,ye,ae.width,ae.height,ae.depth),Y)if(S.layerUpdates.size>0){const le=ac(ae.width,ae.height,S.format,S.type);for(const be of S.layerUpdates){const Te=ae.data.subarray(be*le/ae.data.BYTES_PER_ELEMENT,(be+1)*le/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,be,ae.width,ae.height,1,Se,ke,Te)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,ae.width,ae.height,ae.depth,0,Se,ke,ae.data);else if(S.isData3DTexture)$e?(tt&&t.texStorage3D(i.TEXTURE_3D,ve,ye,ae.width,ae.height,ae.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ye,ae.width,ae.height,ae.depth,0,Se,ke,ae.data);else if(S.isFramebufferTexture){if(tt)if($e)t.texStorage2D(i.TEXTURE_2D,ve,ye,ae.width,ae.height);else{let le=ae.width,be=ae.height;for(let Te=0;Te<ve;Te++)t.texImage2D(i.TEXTURE_2D,Te,ye,le,be,0,Se,ke,null),le>>=1,be>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ae.parentNode!==le){le.appendChild(ae),m.add(S),le.onpaint=be=>{const Te=be.changedElements;for(const ue of m)Te.includes(ue.image)&&(ue.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const Te=i.RGBA,ue=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,ue,He,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if($e&&tt){const le=St(Ue[0]);t.texStorage2D(i.TEXTURE_2D,ve,ye,le.width,le.height)}for(let le=0,be=Ue.length;le<be;le++)xe=Ue[le],$e?Y&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,Se,ke,xe):t.texImage2D(i.TEXTURE_2D,le,ye,Se,ke,xe);S.generateMipmaps=!1}else if($e){if(tt){const le=St(ae);t.texStorage2D(i.TEXTURE_2D,ve,ye,le.width,le.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,ye,Se,ke,ae);x(S)&&E(ee),_e.__version=ge.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Ye(z,S,Z){if(S.image.length!==6)return;const ee=Ze(z,S),se=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+Z);const ge=n.get(se);if(se.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+Z);const _e=gt.getPrimaries(gt.workingColorSpace),re=S.colorSpace===Ni?null:gt.getPrimaries(S.colorSpace),ae=S.colorSpace===Ni||_e===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Se=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let ue=0;ue<6;ue++)!Se&&!ke?ye[ue]=_(S.image[ue],!0,s.maxCubemapSize):ye[ue]=ke?S.image[ue].image:S.image[ue],ye[ue]=Kt(S,ye[ue]);const xe=ye[0],Ue=r.convert(S.format,S.colorSpace),$e=r.convert(S.type),tt=w(S.internalFormat,Ue,$e,S.normalized,S.colorSpace),Y=S.isVideoTexture!==!0,ve=ge.__version===void 0||ee===!0,le=se.dataReady;let be=R(S,xe);st(i.TEXTURE_CUBE_MAP,S);let Te;if(Se){Y&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,tt,xe.width,xe.height);for(let ue=0;ue<6;ue++){Te=ye[ue].mipmaps;for(let He=0;He<Te.length;He++){const Fe=Te[He];S.format!==Nn?Ue!==null?Y?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Fe.width,Fe.height,Ue,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,tt,Fe.width,Fe.height,0,Fe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,0,0,Fe.width,Fe.height,Ue,$e,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He,tt,Fe.width,Fe.height,0,Ue,$e,Fe.data)}}}else{if(Te=S.mipmaps,Y&&ve){Te.length>0&&be++;const ue=St(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,tt,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ke){Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ye[ue].width,ye[ue].height,Ue,$e,ye[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,ye[ue].width,ye[ue].height,0,Ue,$e,ye[ue].data);for(let He=0;He<Te.length;He++){const It=Te[He].image[ue].image;Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,It.width,It.height,Ue,$e,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,tt,It.width,It.height,0,Ue,$e,It.data)}}else{Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ue,$e,ye[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,tt,Ue,$e,ye[ue]);for(let He=0;He<Te.length;He++){const Fe=Te[He];Y?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,0,0,Ue,$e,Fe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,He+1,tt,Ue,$e,Fe.image[ue])}}}x(S)&&E(i.TEXTURE_CUBE_MAP),ge.__version=se.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Pe(z,S,Z,ee,se,ge){const _e=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ae=w(Z.internalFormat,_e,re,Z.normalized,Z.colorSpace),Se=n.get(S),ke=n.get(Z);if(ke.__renderTarget=S,!Se.__hasExternalTextures){const ye=Math.max(1,S.width>>ge),xe=Math.max(1,S.height>>ge);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ae,ye,xe,S.depth,0,_e,re,null):t.texImage2D(se,ge,ae,ye,xe,0,_e,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,ke.__webglTexture,0,zt(S)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,ke.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(z,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,z),S.depthBuffer){const ee=S.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,ge=C(S.stencilBuffer,se),_e=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ge,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,z)}else{const ee=S.textures;for(let se=0;se<ee.length;se++){const ge=ee[se],_e=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),ae=w(ge.internalFormat,_e,re,ge.normalized,ge.colorSpace);Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ae,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(z,S,Z){const ee=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const se=n.get(S.depthTexture);if(se.__renderTarget=S,(!se.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ee){if(se.__webglInit===void 0&&(se.__webglInit=!0,S.depthTexture.addEventListener("dispose",N)),se.__webglTexture===void 0){se.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),st(i.TEXTURE_CUBE_MAP,S.depthTexture);const Se=r.convert(S.depthTexture.format),ke=r.convert(S.depthTexture.type);let ye;S.depthTexture.format===yi?ye=i.DEPTH_COMPONENT24:S.depthTexture.format===qi&&(ye=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ye,S.width,S.height,0,Se,ke,null)}}else I(S.depthTexture,0);const ge=se.__webglTexture,_e=zt(S),re=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ae=S.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,ge,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,ge,0);else if(S.depthTexture.format===qi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,ge,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(z){const S=n.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==z.depthTexture){const ee=z.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ee}if(z.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let ee=0;ee<6;ee++)Bt(S.__webglFramebuffer[ee],z,ee);else{const ee=z.texture.mipmaps;ee&&ee.length>0?Bt(S.__webglFramebuffer[0],z,0):Bt(S.__webglFramebuffer,z,0)}else if(Z){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),Je(S.__webglDepthbuffer[ee],z,!1);else{const se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}else{const ee=z.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Je(S.__webglDepthbuffer,z,!1);else{const se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(z,S,Z){const ee=n.get(z);S!==void 0&&Pe(ee.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Qe(z)}function ft(z){const S=z.texture,Z=n.get(z),ee=n.get(S);z.addEventListener("dispose",b);const se=z.textures,ge=z.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,a.memory.textures++),ge){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<S.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(_e)for(let re=0,ae=se.length;re<ae;re++){const Se=n.get(se[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Nt(z)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<se.length;re++){const ae=se[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);const Se=r.convert(ae.format,ae.colorSpace),ke=r.convert(ae.type),ye=w(ae.internalFormat,Se,ke,ae.normalized,ae.colorSpace,z.isXRRenderTarget===!0),xe=zt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ye,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(Z.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),st(i.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Pe(Z.__webglFramebuffer[re][ae],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else Pe(Z.__webglFramebuffer[re],z,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);x(S)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let re=0,ae=se.length;re<ae;re++){const Se=se[re],ke=n.get(Se);let ye=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ye=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,ke.__webglTexture),st(ye,Se),Pe(Z.__webglFramebuffer,z,Se,i.COLOR_ATTACHMENT0+re,ye,0),x(Se)&&E(ye)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(re=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ee.__webglTexture),st(re,S),S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Pe(Z.__webglFramebuffer[ae],z,S,i.COLOR_ATTACHMENT0,re,ae);else Pe(Z.__webglFramebuffer,z,S,i.COLOR_ATTACHMENT0,re,0);x(S)&&E(re),t.unbindTexture()}z.depthBuffer&&Qe(z)}function et(z){const S=z.textures;for(let Z=0,ee=S.length;Z<ee;Z++){const se=S[Z];if(x(se)){const ge=D(z),_e=n.get(se).__webglTexture;t.bindTexture(ge,_e),E(ge),t.unbindTexture()}}}const Et=[],Lt=[];function Ut(z){if(z.samples>0){if(Nt(z)===!1){const S=z.textures,Z=z.width,ee=z.height;let se=i.COLOR_BUFFER_BIT;const ge=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(z),re=S.length>1;if(re)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const ae=z.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);const ke=n.get(S[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,Z,ee,0,0,Z,ee,se,i.NEAREST),h===!0&&(Et.length=0,Lt.length=0,Et.push(i.COLOR_ATTACHMENT0+Se),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&(Et.push(ge),Lt.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);const ke=n.get(S[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){const S=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(z){return Math.min(s.maxSamples,z.samples)}function Nt(z){const S=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(z){const S=a.render.frame;p.get(z)!==S&&(p.set(z,S),z.update())}function Kt(z,S){const Z=z.colorSpace,ee=z.format,se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||Z!==Qr&&Z!==Ni&&(gt.getTransfer(Z)===Dt?(ee!==Nn||se!==An)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",Z)),S}function St(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.getTextureUnits=T,this.setTextureUnits=L,this.setTexture2D=I,this.setTexture2DArray=$,this.setTexture3D=O,this.setTextureCube=te,this.rebindTextures=dt,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function pg(i,e){function t(n,s=Ni){let r;const a=gt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===eh)return i.RGB;if(n===Nn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Qo)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===$r)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===uo||n===po||n===mo||n===go||n===Zr||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===uo)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===vo||n===Mo||n===So||n===bo||n===yo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Po)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===Io||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Fo||n===Jr||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const mg=`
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

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new hi({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _g extends ji{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",h=1,l=null,p=null,m=null,f=null,u=null,v=null;const y=typeof XRWebGLBinding<"u",_=new xg,x={},E=t.getContextAttributes();let D=null,w=null;const C=[],R=[],N=new Ne;let b=null,P=null;const k=new Un;k.viewport=new Vt;const X=new Un;X.viewport=new Vt;const F=[k,X],H=new wu;let T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=C[ie];return ce===void 0&&(ce=new Sa,C[ie]=ce),ce.getHandSpace()};function B(ie){const ce=R.indexOf(ie.inputSource);if(ce===-1)return;const Le=C[ce];Le!==void 0&&(Le.update(ie.inputSource,ie.frame,l||a),Le.dispatchEvent({type:ie.type,data:ie.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",I);for(let ie=0;ie<C.length;ie++){const ce=R[ie];ce!==null&&(R[ie]=null,C[ie].disconnect(ce))}T=null,L=null,_.reset();for(const ie in x)delete x[ie];if(e.setRenderTarget(D),u=null,f=null,m=null,s=null,w=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(N.width,N.height,!1),P!==null){const ie=P.camera;ie.fov=P.fov,ie.zoom=P.zoom,ie.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",I),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(N),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ye=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=E.stencil?qi:yi,Ye=E.stencil?ir:oi);const Je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Je),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Yn(f.textureWidth,f.textureHeight,{format:Nn,type:An,depthTexture:new or(f.textureWidth,f.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Yn(u.framebufferWidth,u.framebufferHeight,{format:Nn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function I(ie){for(let ce=0;ce<ie.removed.length;ce++){const Le=ie.removed[ce],Ye=R.indexOf(Le);Ye>=0&&(R[Ye]=null,C[Ye].disconnect(Le))}for(let ce=0;ce<ie.added.length;ce++){const Le=ie.added[ce];let Ye=R.indexOf(Le);if(Ye===-1){for(let Je=0;Je<C.length;Je++)if(Je>=R.length){R.push(Le),Ye=Je;break}else if(R[Je]===null){R[Je]=Le,Ye=Je;break}if(Ye===-1)break}const Pe=C[Ye];Pe&&Pe.connect(Le)}}const $=new V,O=new V;function te(ie,ce,Le){$.setFromMatrixPosition(ce.matrixWorld),O.setFromMatrixPosition(Le.matrixWorld);const Ye=$.distanceTo(O),Pe=ce.projectionMatrix.elements,Je=Le.projectionMatrix.elements,Bt=Pe[14]/(Pe[10]-1),Qe=Pe[14]/(Pe[10]+1),dt=(Pe[9]+1)/Pe[5],ft=(Pe[9]-1)/Pe[5],et=(Pe[8]-1)/Pe[0],Et=(Je[8]+1)/Je[0],Lt=Bt*et,Ut=Bt*Et,zt=Ye/(-et+Et),Nt=zt*-et;if(ce.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Nt),ie.translateZ(zt),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Pe[10]===-1)ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const K=Bt+zt,Kt=Qe+zt,St=Lt-Nt,z=Ut+(Ye-Nt),S=dt*Qe/Kt*K,Z=ft*Qe/Kt*K;ie.projectionMatrix.makePerspective(St,z,S,Z,K,Kt),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function me(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ce=ie.near,Le=ie.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(Le=_.depthFar)),H.near=X.near=k.near=ce,H.far=X.far=k.far=Le,(T!==H.near||L!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),T=H.near,L=H.far),H.layers.mask=ie.layers.mask|6,k.layers.mask=H.layers.mask&-5,X.layers.mask=H.layers.mask&-3;const Ye=ie.parent,Pe=H.cameras;me(H,Ye);for(let Je=0;Je<Pe.length;Je++)me(Pe[Je],Ye);Pe.length===2?te(H,k,X):H.projectionMatrix.copy(k.projectionMatrix),P===null&&ie.isPerspectiveCamera&&(P={camera:ie,fov:ie.fov,zoom:ie.zoom}),Ce(ie,H,Ye)};function Ce(ie,ce,Le){Le===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Le.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ar*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&u===null))return h},this.setFoveation=function(ie){h=ie,f!==null&&(f.fixedFoveation=ie),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(ie){return x[ie]};let at=null;function st(ie,ce){if(p=ce.getViewerPose(l||a),v=ce,p!==null){const Le=p.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Ye=!1;Le.length!==H.cameras.length&&(H.cameras.length=0,Ye=!0);for(let Qe=0;Qe<Le.length;Qe++){const dt=Le[Qe];let ft=null;if(u!==null)ft=u.getViewport(dt);else{const Et=m.getViewSubImage(f,dt);ft=Et.viewport,Qe===0&&(e.setRenderTargetTextures(w,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(w))}let et=F[Qe];et===void 0&&(et=new Un,et.layers.enable(Qe),et.viewport=new Vt,F[Qe]=et),et.matrix.fromArray(dt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(dt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ft.x,ft.y,ft.width,ft.height),Qe===0&&(H.matrix.copy(et.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ye===!0&&H.cameras.push(et)}const Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();const Qe=m.getDepthInformation(Le[0]);Qe&&Qe.isValid&&Qe.texture&&_.init(Qe,s.renderState)}if(Pe&&Pe.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Qe=0;Qe<Le.length;Qe++){const dt=Le[Qe].camera;if(dt){let ft=x[dt];ft||(ft=new lh,x[dt]=ft);const et=m.getCameraImage(dt);ft.sourceTexture=et}}}}for(let Le=0;Le<C.length;Le++){const Ye=R[Le],Pe=C[Le];Ye!==null&&Pe!==void 0&&Pe.update(Ye,ce,l||a)}at&&at(ie,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}const Ze=new ph;Ze.setAnimationLoop(st),this.setAnimationLoop=function(ie){at=ie},this.dispose=function(){}}}const vg=new Pt,Sh=new nt;Sh.set(-1,0,0,0,1,0,0,0,1);function Mg(i,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,hh(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function s(_,x,E,D,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(_,x):x.isMeshLambertMaterial?(r(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(_,x),m(_,x)):x.isMeshPhongMaterial?(r(_,x),p(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(_,x),f(_,x),x.isMeshPhysicalMaterial&&u(_,x,w)):x.isMeshMatcapMaterial?(r(_,x),v(_,x)):x.isMeshDepthMaterial?r(_,x):x.isMeshDistanceMaterial?(r(_,x),y(_,x)):x.isMeshNormalMaterial?r(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&o(_,x)):x.isPointsMaterial?h(_,x,E,D):x.isSpriteMaterial?l(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===xn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===xn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const E=e.get(x),D=E.envMap,w=E.envMapRotation;D&&(_.envMap.value=D,_.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(w)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Sh),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function o(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function h(_,x,E,D){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*E,_.scale.value=D*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function l(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function p(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function m(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function f(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function u(_,x,E){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=E.texture,_.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,x){x.matcap&&(_.matcap.value=x.matcap)}function y(_,x){const E=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(E.matrixWorld),_.nearDistance.value=E.shadow.camera.near,_.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(w,C){const R=C.program;n.uniformBlockBinding(w,R)}function l(w,C){let R=s[w.id];R===void 0&&(_(w),R=p(w),s[w.id]=R,w.addEventListener("dispose",E));const N=C.program;n.updateUBOMapping(w,N);const b=e.render.frame;r[w.id]!==b&&(f(w),r[w.id]=b)}function p(w){const C=m();w.__bindingPointIndex=C;const R=i.createBuffer(),N=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,N,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,R),R}function m(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const C=s[w.id],R=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,P=R.length;b<P;b++){const k=R[b];if(Array.isArray(k))for(let X=0,F=k.length;X<F;X++)u(k[X],b,X,N);else u(k,b,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,C,R,N){if(y(w,C,R,N)===!0){const b=w.__offset,P=w.value;if(Array.isArray(P)){let k=0;for(let X=0;X<P.length;X++){const F=P[X],H=x(F);v(F,w.__data,k),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(P,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function v(w,C,R){typeof w=="number"||typeof w=="boolean"?C[0]=w:w.isMatrix3?(C[0]=w.elements[0],C[1]=w.elements[1],C[2]=w.elements[2],C[3]=0,C[4]=w.elements[3],C[5]=w.elements[4],C[6]=w.elements[5],C[7]=0,C[8]=w.elements[6],C[9]=w.elements[7],C[10]=w.elements[8],C[11]=0):ArrayBuffer.isView(w)?C.set(new w.constructor(w.buffer,w.byteOffset,C.length)):w.toArray(C,R)}function y(w,C,R,N){const b=w.value,P=C+"_"+R;if(N[P]===void 0)return typeof b=="number"||typeof b=="boolean"?N[P]=b:ArrayBuffer.isView(b)?N[P]=b.slice():N[P]=b.clone(),!0;{const k=N[P];if(typeof b=="number"||typeof b=="boolean"){if(k!==b)return N[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(k.equals(b)===!1)return k.copy(b),!0}}return!1}function _(w){const C=w.uniforms;let R=0;const N=16;for(let P=0,k=C.length;P<k;P++){const X=Array.isArray(C[P])?C[P]:[C[P]];for(let F=0,H=X.length;F<H;F++){const T=X[F],L=Array.isArray(T.value)?T.value:[T.value];for(let B=0,G=L.length;B<G;B++){const I=L[B],$=x(I),O=R%N,te=O%$.boundary,me=O+te;R+=te,me!==0&&N-me<$.storage&&(R+=N-me),T.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=R,R+=$.storage}}}const b=R%N;return b>0&&(R+=N-b),w.__size=R,w.__cache={},this}function x(w){const C={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(C.boundary=4,C.storage=4):w.isVector2?(C.boundary=8,C.storage=8):w.isVector3||w.isColor?(C.boundary=16,C.storage=12):w.isVector4?(C.boundary=16,C.storage=16):w.isMatrix3?(C.boundary=48,C.storage=48):w.isMatrix4?(C.boundary=64,C.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(C.boundary=16,C.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),C}function E(w){const C=w.target;C.removeEventListener("dispose",E);const R=a.indexOf(C.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function D(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:h,update:l,dispose:D}}const bg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function yg(){return jn===null&&(jn=new ll(bg,16,16,Ji,li),jn.name="DFG_LUT",jn.minFilter=un,jn.magFilter=un,jn.wrapS=vi,jn.wrapT=vi,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class Eg{constructor(e={}){const{canvas:t=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=An}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;const y=u,_=new Set([tl,el,jo]),x=new Set([An,oi,nr,ir,Zo,Jo]),E=new Uint32Array(4),D=new Int32Array(4),w=new V;let C=null,R=null;const N=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let X=!1,F=null,H=null,T=null,L=null;this._outputColorSpace=Tn;let B=0,G=0,I=null,$=-1,O=null;const te=new Vt,me=new Vt;let Ce=null;const at=new qe(0);let st=0,Ze=t.width,ie=t.height,ce=1,Le=null,Ye=null;const Pe=new Vt(0,0,Ze,ie),Je=new Vt(0,0,Ze,ie);let Bt=!1;const Qe=new cl;let dt=!1,ft=!1;const et=new Pt,Et=new V,Lt=new Vt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function Nt(){return I===null?ce:1}let K=n;function Kt(A,q){return t.getContext(A,q)}let St,z,S,Z,ee,se,ge,_e,re,ae,Se,ke,ye,xe,Ue,$e,tt,Y,ve,le,be,Te,ue;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",Sn,!1),K===null){const q="webgl2";if(K=Kt(q,A),K===null)throw Kt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Sn,!1),yt("WebGLRenderer: "+A.message),A}function He(){St=new y0(K),St.init(),be=new pg(K,St),z=new d0(K,St,e,be),S=new ug(K,St),z.reversedDepthBuffer&&f&&S.buffers.depth.setReversed(!0),H=K.createFramebuffer(),T=K.createFramebuffer(),L=K.createFramebuffer(),Z=new T0(K),ee=new Qm,se=new dg(K,St,S,ee,z,be,Z),ge=new b0(k),_e=new Ru(K),Te=new f0(K,_e),re=new E0(K,_e,Z,Te),ae=new R0(K,re,_e,Te,Z),Y=new A0(K,z,se),Ue=new p0(ee),Se=new Jm(k,ge,St,z,Te,Ue),ke=new Mg(k,ee),ye=new eg,xe=new ag(St),tt=new h0(k,ge,S,ae,v,h),$e=new fg(k,ae,z),ue=new Sg(K,Z,z,S),ve=new u0(K,St,Z),le=new w0(K,St,Z),Z.programs=Se.programs,k.capabilities=z,k.extensions=St,k.properties=ee,k.renderLists=ye,k.shadowMap=$e,k.state=S,k.info=Z}y!==An&&(P=new P0(y,t.width,t.height,o,s,r));const Fe=new _g(k,K);this.xr=Fe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(Ze,ie,!1))},this.getSize=function(A){return A.set(Ze,ie)},this.setSize=function(A,q,ne=!0){if(Fe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=A,ie=q,t.width=Math.floor(A*ce),t.height=Math.floor(q*ce),ne===!0&&(t.style.width=A+"px",t.style.height=q+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(Ze*ce,ie*ce).floor()},this.setDrawingBufferSize=function(A,q,ne){Ze=A,ie=q,ce=ne,t.width=Math.floor(A*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(y===An){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,q,ne,J){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,q,ne,J),S.viewport(te.copy(Pe).multiplyScalar(ce).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,q,ne,J){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,q,ne,J),S.scissor(me.copy(Je).multiplyScalar(ce).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){S.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){Ye=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,ne=!0){let J=0;if(A){let Q=!1;if(I!==null){const Ae=I.texture.format;Q=_.has(Ae)}if(Q){const Ae=I.texture.type,Ie=x.has(Ae),we=tt.getClearColor(),Oe=tt.getClearAlpha(),Ge=we.r,rt=we.g,ot=we.b;Ie?(E[0]=Ge,E[1]=rt,E[2]=ot,E[3]=Oe,K.clearBufferuiv(K.COLOR,0,E)):(D[0]=Ge,D[1]=rt,D[2]=ot,D[3]=Oe,K.clearBufferiv(K.COLOR,0,D))}else J|=K.COLOR_BUFFER_BIT}q&&(J|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&K.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Sn,!1),tt.dispose(),ye.dispose(),xe.dispose(),ee.dispose(),ge.dispose(),ae.dispose(),Te.dispose(),ue.dispose(),Se.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Zn),Fe.removeEventListener("sessionend",dr),zn.stop()};function It(A){A.preventDefault(),Cl("WebGLRenderer: Context Lost."),X=!0}function bt(){Cl("WebGLRenderer: Context Restored."),X=!1;const A=Z.autoReset,q=$e.enabled,ne=$e.autoUpdate,J=$e.needsUpdate,Q=$e.type;He(),Z.autoReset=A,$e.enabled=q,$e.autoUpdate=ne,$e.needsUpdate=J,$e.type=Q}function Sn(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vn(A){const q=A.target;q.removeEventListener("dispose",vn),ca(q)}function ca(A){Ds(A),ee.remove(A)}function Ds(A){const q=ee.get(A).programs;q!==void 0&&(q.forEach(function(ne){Se.releaseProgram(ne)}),A.isShaderMaterial&&Se.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,ne,J,Q,Ae){q===null&&(q=Ut);const Ie=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=ha(A,q,ne,J,Q);S.setMaterial(J,Ie);let Oe=ne.index,Ge=1;if(J.wireframe===!0){if(Oe=re.getWireframeAttribute(ne),Oe===void 0)return;Ge=2}const rt=ne.drawRange,ot=ne.attributes.position;let Be=rt.start*Ge,xt=(rt.start+rt.count)*Ge;Ae!==null&&(Be=Math.max(Be,Ae.start*Ge),xt=Math.min(xt,(Ae.start+Ae.count)*Ge)),Oe!==null?(Be=Math.max(Be,0),xt=Math.min(xt,Oe.count)):ot!=null&&(Be=Math.max(Be,0),xt=Math.min(xt,ot.count));const Xt=xt-Be;if(Xt<0||Xt===1/0)return;Te.setup(Q,J,we,ne,Oe);let Ft,Tt=ve;if(Oe!==null&&(Ft=_e.get(Oe),Tt=le,Tt.setIndex(Ft)),Q.isMesh)J.wireframe===!0?(S.setLineWidth(J.wireframeLinewidth*Nt()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(Q.isLine){let tn=J.linewidth;tn===void 0&&(tn=1),S.setLineWidth(tn*Nt()),Q.isLineSegments?Tt.setMode(K.LINES):Q.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else Q.isPoints?Tt.setMode(K.POINTS):Q.isSprite&&Tt.setMode(K.TRIANGLES);if(Q.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const tn=Q._multiDrawStarts,De=Q._multiDrawCounts,nn=Q._multiDrawCount,pt=Oe?_e.get(Oe).bytesPerElement:1,cn=ee.get(J).currentProgram.getUniforms();for(let bn=0;bn<nn;bn++)cn.setValue(K,"_gl_DrawID",bn),Tt.render(tn[bn]/pt,De[bn])}else if(Q.isInstancedMesh)Tt.renderInstances(Be,Xt,Q.count);else if(ne.isInstancedBufferGeometry){const tn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,De=Math.min(ne.instanceCount,tn);Tt.renderInstances(Be,Xt,De)}else Tt.render(Be,Xt)};function $t(A,q,ne,J){F!==null&&A.isNodeMaterial&&F.setObject(J,A),dt===!0&&Ue.setState(A,ne,!1),A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,ss(A,q,J),A.side=Ki,A.needsUpdate=!0,ss(A,q,J),A.side=_i):ss(A,q,J)}this.compile=function(A,q,ne=null){ne===null&&(ne=A),F!==null&&F.renderStart(A,q,ne),R=xe.get(ne),R.init(q),b.push(R),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),A!==ne&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),ft=this.localClippingEnabled,dt=Ue.init(this.clippingPlanes,ft),dt===!0&&Ue.setGlobalState(this.clippingPlanes,q),F!==null&&$e.render(R.state.shadowsArray,ne,q);const J=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let Ie=0;Ie<Ae.length;Ie++){const we=Ae[Ie];$t(we,ne,q,Q),J.add(we)}else $t(Ae,ne,q,Q),J.add(Ae)}),R=b.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(A,q,ne=null){const J=this.compile(A,q,ne);return new Promise(Q=>{function Ae(){if(J.forEach(function(Ie){const Oe=ee.get(Ie).currentProgram;(Oe===void 0||Oe.isReady())&&J.delete(Ie)}),J.size===0){Q(A);return}setTimeout(Ae,10)}St.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Kn=null;function is(A){Kn&&Kn(A)}function Zn(){zn.stop()}function dr(){zn.start()}const zn=new ph;zn.setAnimationLoop(is),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(A){Kn=A,Fe.setAnimationLoop(A),A===null?zn.stop():zn.start()},Fe.addEventListener("sessionstart",Zn),Fe.addEventListener("sessionend",dr),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;F!==null&&F.renderStart(A,q);const ne=Fe.enabled===!0&&Fe.isPresenting===!0,J=P!==null&&(I===null||ne)&&P.begin(k,I);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(q),q=Fe.getCamera()),A.isScene===!0&&A.onBeforeRender(k,A,q,I),R=xe.get(A,b.length),R.init(q),R.state.textureUnits=se.getTextureUnits(),b.push(R),et.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Qe.setFromProjectionMatrix(et,si,q.reversedDepth),ft=this.localClippingEnabled,dt=Ue.init(this.clippingPlanes,ft),C=ye.get(A,N.length),C.init(),N.push(C),Fe.enabled===!0&&Fe.isPresenting===!0){const Ie=k.xr.getDepthSensingMesh();Ie!==null&&Is(Ie,q,-1/0,k.sortObjects)}Is(A,q,0,k.sortObjects),C.finish(),F!==null&&F.updateLights(R.state.lightsArray),k.sortObjects===!0&&C.sort(Le,Ye),zt=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,zt&&tt.addToRenderList(C,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&Ue.beginShadows();const Q=R.state.shadowsArray;if($e.render(Q,A,q),dt===!0&&Ue.endShadows(),(J&&P.hasRenderPass())===!1){const Ie=C.opaque,we=C.transmissive;if(R.setupLights(),q.isArrayCamera){const Oe=q.cameras;if(we.length>0)for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge];Us(Ie,we,A,ot)}zt&&tt.render(A);for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge];pr(C,A,ot,ot.viewport)}}else we.length>0&&Us(Ie,we,A,q),zt&&tt.render(A),pr(C,A,q)}I!==null&&G===0&&(se.updateMultisampleRenderTarget(I),se.updateRenderTargetMipmap(I)),J&&P.end(k),A.isScene===!0&&A.onAfterRender(k,A,q),Te.resetDefaultState(),$=-1,O=null,b.pop(),b.length>0?(R=b[b.length-1],se.setTextureUnits(R.state.textureUnits),dt===!0&&Ue.setGlobalState(k.clippingPlanes,R.state.camera)):R=null,N.pop(),N.length>0?C=N[N.length-1]:C=null,F!==null&&F.renderEnd()};function Is(A,q,ne,J){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)R.pushLightProbeGrid(A);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Qe)){J&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(et);const Ie=ae.update(A),we=A.material;we.visible&&C.push(A,Ie,we,ne,Lt.z,null,q)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Qe))){const Ie=ae.update(A),we=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Lt.copy(Ie.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(et)),Array.isArray(we)){const Oe=Ie.groups;for(let Ge=0,rt=Oe.length;Ge<rt;Ge++){const ot=Oe[Ge],Be=we[ot.materialIndex];Be&&Be.visible&&C.push(A,Ie,Be,ne,Lt.z,ot,q)}}else we.visible&&C.push(A,Ie,we,ne,Lt.z,null,q)}}const Ae=A.children;for(let Ie=0,we=Ae.length;Ie<we;Ie++)Is(Ae[Ie],q,ne,J)}function pr(A,q,ne,J){const{opaque:Q,transmissive:Ae,transparent:Ie}=A;R.setupLightsView(ne),dt===!0&&Ue.setGlobalState(k.clippingPlanes,ne),J&&S.viewport(te.copy(J)),Q.length>0&&Oi(Q,q,ne),Ae.length>0&&Oi(Ae,q,ne),Ie.length>0&&Oi(Ie,q,ne),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Us(A,q,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[J.id]===void 0){const Be=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[J.id]=new Yn(1,1,{generateMipmaps:!0,type:Be?li:An,minFilter:$i,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Ae=R.state.transmissionRenderTarget[J.id],Ie=J.viewport||te;Ae.setSize(Ie.z*k.transmissionResolutionScale,Ie.w*k.transmissionResolutionScale);const we=k.getRenderTarget(),Oe=k.getActiveCubeFace(),Ge=k.getActiveMipmapLevel();k.setRenderTarget(Ae),k.getClearColor(at),st=k.getClearAlpha(),st<1&&k.setClearColor(16777215,.5),k.clear(),zt&&tt.render(ne);const rt=k.toneMapping;k.toneMapping=ri;const ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),R.setupLightsView(J),dt===!0&&Ue.setGlobalState(k.clippingPlanes,J),Oi(A,ne,J),se.updateMultisampleRenderTarget(Ae),se.updateRenderTargetMipmap(Ae),St.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xt=0,Xt=q.length;xt<Xt;xt++){const Ft=q[xt],{object:Tt,geometry:tn,material:De,group:nn}=Ft;if(De.side===_i&&Tt.layers.test(J.layers)){const pt=De.side;De.side=xn,De.needsUpdate=!0,On(Tt,ne,J,tn,De,nn),De.side=pt,De.needsUpdate=!0,Be=!0}}Be===!0&&(se.updateMultisampleRenderTarget(Ae),se.updateRenderTargetMipmap(Ae))}k.setRenderTarget(we,Oe,Ge),k.setClearColor(at,st),ot!==void 0&&(J.viewport=ot),k.toneMapping=rt}function Oi(A,q,ne){const J=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Ae=A.length;Q<Ae;Q++){const Ie=A[Q],{object:we,geometry:Oe,group:Ge}=Ie;let rt=Ie.material;rt.allowOverride===!0&&J!==null&&(rt=J),we.layers.test(ne.layers)&&On(we,q,ne,Oe,rt,Ge)}}function On(A,q,ne,J,Q,Ae){F!==null&&Q.isNodeMaterial&&F.setObject(A,Q),A.onBeforeRender(k,q,ne,J,Q,Ae),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(k,q,ne,J,A,Ae),Q.transparent===!0&&Q.side===_i&&Q.forceSinglePass===!1?(Q.side=xn,Q.needsUpdate=!0,k.renderBufferDirect(ne,q,J,Q,A,Ae),Q.side=Ki,Q.needsUpdate=!0,k.renderBufferDirect(ne,q,J,Q,A,Ae),Q.side=_i):k.renderBufferDirect(ne,q,J,Q,A,Ae),A.onAfterRender(k,q,ne,J,Q,Ae)}function ss(A,q,ne){q.isScene!==!0&&(q=Ut);const J=ee.get(A),Q=R.state.lights,Ae=R.state.shadowsArray,Ie=Q.state.version,we=Se.getParameters(A,Q.state,Ae,q,ne,R.state.lightProbeGridArray),Oe=Se.getProgramCacheKey(we);let Ge=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,J.fog=q.fog;const rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=ge.get(A.envMap||J.environment,rt),J.envMapRotation=J.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",vn),Ge=new Map,J.programs=Ge);let ot=Ge.get(Oe);if(ot!==void 0){if(J.currentProgram===ot&&J.lightsStateVersion===Ie)return Fs(A,we),ot}else we.uniforms=Se.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,ne,we),A.onBeforeCompile(we,k),ot=Se.acquireProgram(we,Oe),Ge.set(Oe,ot),J.uniforms=we.uniforms;const Be=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Ue.uniform),Fs(A,we),J.needsLights=Wt(A),J.lightsStateVersion=Ie,J.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.lightProbe.value=Q.state.probe,Be.sunLights.value=Q.state.sun,Be.sunLightShadows.value=Q.state.sunShadow,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.sunShadowMatrix.value=Q.state.sunShadowMatrix,Be.sunShadowCascade.value=Q.state.sunShadowCascade,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.lightProbeGrid=R.state.lightProbeGridArray.length>0,J.currentProgram=ot,J.uniformsList=null,ot}function Ns(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=qr.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Fs(A,q){const ne=ee.get(A);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function rs(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;w.setFromMatrixPosition(q.matrixWorld);for(let ne=0,J=A.length;ne<J;ne++){const Q=A[ne];if(Q.texture!==null&&Q.boundingBox.containsPoint(w))return Q}return null}function ha(A,q,ne,J,Q){q.isScene!==!0&&(q=Ut),se.resetTextureUnits();const Ae=q.fog,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?q.environment:null,we=I===null?k.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:gt.workingColorSpace,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ge=ge.get(J.envMap||Ie,Oe),rt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!ne.morphAttributes.position,xt=!!ne.morphAttributes.normal,Xt=!!ne.morphAttributes.color;let Ft=ri;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ft=k.toneMapping);const Tt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,tn=Tt!==void 0?Tt.length:0,De=ee.get(J),nn=R.state.lights;if(dt===!0&&(ft===!0||A!==O)){const g=A===O&&J.id===$;Ue.setState(J,A,g)}let pt=!1;J.version===De.__version?(De.needsLights&&De.lightsStateVersion!==nn.state.version||De.outputColorSpace!==we||Q.isBatchedMesh&&De.batching===!1||!Q.isBatchedMesh&&De.batching===!0||Q.isBatchedMesh&&De.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&De.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&De.instancing===!1||!Q.isInstancedMesh&&De.instancing===!0||Q.isSkinnedMesh&&De.skinning===!1||!Q.isSkinnedMesh&&De.skinning===!0||Q.isInstancedMesh&&De.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&De.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&De.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&De.instancingMorph===!1&&Q.morphTexture!==null||De.envMap!==Ge||J.fog===!0&&De.fog!==Ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ue.numPlanes||De.numIntersection!==Ue.numIntersection)||De.vertexAlphas!==rt||De.vertexTangents!==ot||De.morphTargets!==Be||De.morphNormals!==xt||De.morphColors!==Xt||De.toneMapping!==Ft||De.morphTargetsCount!==tn||!!De.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,De.__version=J.version);let cn=De.currentProgram;pt===!0&&(cn=ss(J,q,Q),F&&J.isNodeMaterial&&F.onUpdateProgram(J,cn,De));let bn=!1,Bn=!1,Jn=!1;const At=cn.getUniforms(),c=De.uniforms;if(S.useProgram(cn.program)&&(bn=!0,Bn=!0,Jn=!0),J.id!==$&&($=J.id,Bn=!0),De.needsLights){const g=rs(R.state.lightProbeGridArray,Q);De.lightProbeGrid!==g&&(De.lightProbeGrid=g,Bn=!0)}if(bn||O!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(K,"projectionMatrix",A.projectionMatrix),At.setValue(K,"viewMatrix",A.matrixWorldInverse);const d=At.map.cameraPosition;d!==void 0&&d.setValue(K,Et.setFromMatrixPosition(A.matrixWorld)),z.logarithmicDepthBuffer&&At.setValue(K,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&At.setValue(K,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,Bn=!0,Jn=!0)}if(De.needsLights&&(nn.state.sunShadowMap.length>0&&At.setValue(K,"sunShadowMap",nn.state.sunShadowMap,se),nn.state.directionalShadowMap.length>0&&At.setValue(K,"directionalShadowMap",nn.state.directionalShadowMap,se),nn.state.spotShadowMap.length>0&&At.setValue(K,"spotShadowMap",nn.state.spotShadowMap,se),nn.state.pointShadowMap.length>0&&At.setValue(K,"pointShadowMap",nn.state.pointShadowMap,se)),Q.isSkinnedMesh){At.setOptional(K,Q,"bindMatrix"),At.setOptional(K,Q,"bindMatrixInverse");const g=Q.skeleton;g&&(g.boneTexture===null&&g.computeBoneTexture(),At.setValue(K,"boneTexture",g.boneTexture,se))}Q.isBatchedMesh&&(At.setOptional(K,Q,"batchingTexture"),At.setValue(K,"batchingTexture",Q._matricesTexture,se),At.setOptional(K,Q,"batchingIdTexture"),At.setValue(K,"batchingIdTexture",Q._indirectTexture,se),At.setOptional(K,Q,"batchingColorTexture"),Q._colorsTexture!==null&&At.setValue(K,"batchingColorTexture",Q._colorsTexture,se));const M=ne.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Y.update(Q,ne,cn),(Bn||De.receiveShadow!==Q.receiveShadow)&&(De.receiveShadow=Q.receiveShadow,At.setValue(K,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&q.environment!==null&&(c.envMapIntensity.value=q.environmentIntensity),c.dfgLUT!==void 0&&(c.dfgLUT.value=yg()),Bn){if(At.setValue(K,"toneMappingExposure",k.toneMappingExposure),De.needsLights&&fa(c,Jn),Ae&&J.fog===!0&&ke.refreshFogUniforms(c,Ae),ke.refreshMaterialUniforms(c,J,ce,ie,R.state.transmissionRenderTarget[A.id]),De.needsLights&&De.lightProbeGrid){const g=De.lightProbeGrid;c.probesSH.value=g.texture,c.probesMin.value.copy(g.boundingBox.min),c.probesMax.value.copy(g.boundingBox.max),c.probesResolution.value.copy(g.resolution)}qr.upload(K,Ns(De),c,se)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(qr.upload(K,Ns(De),c,se),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&At.setValue(K,"center",Q.center),At.setValue(K,"modelViewMatrix",Q.modelViewMatrix),At.setValue(K,"normalMatrix",Q.normalMatrix),At.setValue(K,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const g=J.uniformsGroups;for(let d=0,U=g.length;d<U;d++){const j=g[d];ue.update(j,cn),ue.bind(j,cn)}}return cn}function fa(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function Wt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,q,ne){const J=ee.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ee.get(A.texture).__webglTexture=q,ee.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const ne=ee.get(A);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,ne=0){I=A,B=q,G=ne;let J=null,Q=!1,Ae=!1;if(A){const we=ee.get(A);if(we.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(K.FRAMEBUFFER,we.__webglFramebuffer),te.copy(A.viewport),me.copy(A.scissor),Ce=A.scissorTest,S.viewport(te),S.scissor(me),S.setScissorTest(Ce),$=-1;return}else if(we.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(we.__hasExternalTextures)se.rebindTextures(A,ee.get(A.texture).__webglTexture,ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const rt=A.depthTexture;if(we.__boundDepthTexture!==rt){if(rt!==null&&ee.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);const Ge=ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[q])?J=Ge[q][ne]:J=Ge[q],Q=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?J=ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?J=Ge[ne]:J=Ge,te.copy(A.viewport),me.copy(A.scissor),Ce=A.scissorTest}else te.copy(Pe).multiplyScalar(ce).floor(),me.copy(Je).multiplyScalar(ce).floor(),Ce=Bt;if(ne!==0&&(J=H),S.bindFramebuffer(K.FRAMEBUFFER,J)&&S.drawBuffers(A,J),S.viewport(te),S.scissor(me),S.setScissorTest(Ce),Q){const we=ee.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,we.__webglTexture,ne)}else if(Ae){const we=q;for(let Oe=0;Oe<A.textures.length;Oe++){const Ge=ee.get(A.textures[Oe]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,ne,we)}}else if(A!==null&&ne!==0){const we=ee.get(A.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,we.__webglTexture,ne)}$=-1};function Ai(A){const q=ee.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=z.textureFormatReadable(A.format),q.__typeReadable=z.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,ne,J,Q,Ae,Ie,we=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){S.bindFramebuffer(K.FRAMEBUFFER,Oe);try{const Ge=A.textures[we],rt=Ge.format,ot=Ge.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+we);const Be=Ai(Ge);if(Be.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-J&&ne>=0&&ne<=A.height-Q&&K.readPixels(q,ne,J,Q,be.convert(rt),be.convert(ot),Ae)}finally{const Ge=I!==null?ee.get(I).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,q,ne,J,Q,Ae,Ie,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(q>=0&&q<=A.width-J&&ne>=0&&ne<=A.height-Q){S.bindFramebuffer(K.FRAMEBUFFER,Oe);const Ge=A.textures[we],rt=Ge.format,ot=Ge.type;A.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+we);const Be=Ai(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,xt),K.bufferData(K.PIXEL_PACK_BUFFER,Ae.byteLength,K.STREAM_READ),K.readPixels(q,ne,J,Q,be.convert(rt),be.convert(ot),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const Xt=I!==null?ee.get(I).__webglFramebuffer:null;S.bindFramebuffer(K.FRAMEBUFFER,Xt);const Ft=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await cf(K,Ft,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,xt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ae),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(xt),K.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,ne=0){const J=Math.pow(2,-ne),Q=Math.floor(A.image.width*J),Ae=Math.floor(A.image.height*J),Ie=q!==null?q.x:0,we=q!==null?q.y:0;se.setTexture2D(A,0),K.copyTexSubImage2D(K.TEXTURE_2D,ne,0,0,Ie,we,Q,Ae),S.unbindTexture()},this.copyTextureToTexture=function(A,q,ne=null,J=null,Q=0,Ae=0){let Ie,we,Oe,Ge,rt,ot,Be,xt,Xt;const Ft=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ne!==null)Ie=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,rt=ne.min.y,ot=ne.isBox3?ne.min.z:0;else{const c=Math.pow(2,-Q);Ie=Math.floor(Ft.width*c),we=Math.floor(Ft.height*c),A.isDataArrayTexture?Oe=Ft.depth:A.isData3DTexture?Oe=Math.floor(Ft.depth*c):Oe=1,Ge=0,rt=0,ot=0}J!==null?(Be=J.x,xt=J.y,Xt=J.z):(Be=0,xt=0,Xt=0);const Tt=be.convert(q.format),tn=be.convert(q.type);let De;q.isData3DTexture?(se.setTexture3D(q,0),De=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),De=K.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),De=K.TEXTURE_2D),S.activeTexture(K.TEXTURE0),S.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),S.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),S.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);const nn=S.getParameter(K.UNPACK_ROW_LENGTH),pt=S.getParameter(K.UNPACK_IMAGE_HEIGHT),cn=S.getParameter(K.UNPACK_SKIP_PIXELS),bn=S.getParameter(K.UNPACK_SKIP_ROWS),Bn=S.getParameter(K.UNPACK_SKIP_IMAGES);S.pixelStorei(K.UNPACK_ROW_LENGTH,Ft.width),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft.height),S.pixelStorei(K.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(K.UNPACK_SKIP_ROWS,rt),S.pixelStorei(K.UNPACK_SKIP_IMAGES,ot);const Jn=A.isDataArrayTexture||A.isData3DTexture,At=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const c=ee.get(A),M=ee.get(q),g=ee.get(c.__renderTarget),d=ee.get(M.__renderTarget);S.bindFramebuffer(K.READ_FRAMEBUFFER,g.__webglFramebuffer),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let U=0;U<Oe;U++)Jn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(A).__webglTexture,Q,ot+U),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ee.get(q).__webglTexture,Ae,Xt+U)),K.blitFramebuffer(Ge,rt,Ie,we,Be,xt,Ie,we,K.DEPTH_BUFFER_BIT,K.NEAREST);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||ee.has(A)){const c=ee.get(A),M=ee.get(q);S.bindFramebuffer(K.READ_FRAMEBUFFER,T),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,L);for(let g=0;g<Oe;g++)Jn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,c.__webglTexture,Q,ot+g):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,c.__webglTexture,Q),At?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,M.__webglTexture,Ae,Xt+g):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,M.__webglTexture,Ae),Q!==0?K.blitFramebuffer(Ge,rt,Ie,we,Be,xt,Ie,we,K.COLOR_BUFFER_BIT,K.NEAREST):At?K.copyTexSubImage3D(De,Ae,Be,xt,Xt+g,Ge,rt,Ie,we):K.copyTexSubImage2D(De,Ae,Be,xt,Ge,rt,Ie,we);S.bindFramebuffer(K.READ_FRAMEBUFFER,null),S.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else At?A.isDataTexture||A.isData3DTexture?K.texSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,Tt,tn,Ft.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,Tt,Ft.data):K.texSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,Tt,tn,Ft):A.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ae,Be,xt,Ie,we,Tt,tn,Ft.data):A.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ae,Be,xt,Ft.width,Ft.height,Tt,Ft.data):K.texSubImage2D(K.TEXTURE_2D,Ae,Be,xt,Ie,we,Tt,tn,Ft);S.pixelStorei(K.UNPACK_ROW_LENGTH,nn),S.pixelStorei(K.UNPACK_IMAGE_HEIGHT,pt),S.pixelStorei(K.UNPACK_SKIP_PIXELS,cn),S.pixelStorei(K.UNPACK_SKIP_ROWS,bn),S.pixelStorei(K.UNPACK_SKIP_IMAGES,Bn),Ae===0&&q.generateMipmaps&&K.generateMipmap(De),S.unbindTexture()},this.initRenderTarget=function(A){ee.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){B=0,G=0,I=null,S.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}function wg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,h=new en;let l=0;for(let p=0;p<i.length;++p){const m=i[p];let f=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in m.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(m.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in m.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(m.morphAttributes[u])}if(e){let u;if(t)u=m.index.count;else if(m.attributes.position!==void 0)u=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;h.addGroup(l,u,p),l+=u}}if(t){let p=0;const m=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let v=0;v<u.count;++v)m.push(u.getX(v)+p);p+=i[f].attributes.position.count}h.setIndex(m)}for(const p in r){const m=Cc(r[p]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;h.setAttribute(p,m)}for(const p in a){const m=a[p][0].length;if(m!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[p]=[];for(let f=0;f<m;++f){const u=[];for(let y=0;y<a[p].length;++y)u.push(a[p][y][f]);const v=Cc(u);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;h.morphAttributes[p].push(v)}}}return h}function Cc(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const p=i[l];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}const a=new e(r),o=new Cn(a,t,n);let h=0;for(let l=0;l<i.length;++l){const p=i[l];if(p.isInterleavedBufferAttribute){const m=h/t;for(let f=0,u=p.count;f<u;f++)for(let v=0;v<t;v++){const y=p.getComponent(f,v);o.setComponent(f+m,v,y)}}else a.set(p.array,h);h+=p.count*t}return s!==void 0&&(o.gpuType=s),o}function Tg(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),h={},l={},p=[],m=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let E=0,D=o.length;E<D;E++){const w=o[E],C=i.attributes[w];h[w]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);const R=i.morphAttributes[w];R&&(l[w]||(l[w]=[]),R.forEach((N,b)=>{const P=new N.array.constructor(N.count*N.itemSize);l[w][b]=new N.constructor(P,N.itemSize,N.normalized)}))}const u=e*.5,v=Math.log10(1/e),y=Math.pow(10,v),_=u*y;for(let E=0;E<r;E++){const D=n?n.getX(E):E;let w="";for(let C=0,R=o.length;C<R;C++){const N=o[C],b=i.getAttribute(N),P=b.itemSize;for(let k=0;k<P;k++)w+=`${Math.trunc(b[m[k]](D)*y+_)},`}if(w in t)p.push(t[w]);else{for(let C=0,R=o.length;C<R;C++){const N=o[C],b=i.getAttribute(N),P=i.morphAttributes[N],k=b.itemSize,X=h[N],F=l[N];for(let H=0;H<k;H++){const T=m[H],L=f[H];if(X[L](a,b[T](D)),P)for(let B=0,G=P.length;B<G;B++)F[B][L](a,P[B][T](D))}}t[w]=a,p.push(a),a++}}const x=i.clone();for(const E in i.attributes){const D=h[E];if(x.setAttribute(E,new D.constructor(D.array.slice(0,a*D.itemSize),D.itemSize,D.normalized)),E in l)for(let w=0;w<l[E].length;w++){const C=l[E][w];x.morphAttributes[E][w]=new C.constructor(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(p),x}const Xs=new V;function Dn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),h=Math.PI/4;Xs.copy(e),Xs[n]=0,Xs.normalize();const l=.5*a/(a+o),p=1-Xs.angleTo(i)/h;return Math.sign(Xs[t])===1?p*l:o/(a+o)+l+l*(1-p)}class gl extends Fi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const h=new V,l=new V,p=new V(e,t,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=m.length/6,y=new V,_=.5/a;for(let x=0,E=0;x<m.length;x+=3,E+=2)switch(h.fromArray(m,x),l.copy(h),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),m[x+0]=p.x*Math.sign(h.x)+l.x*r,m[x+1]=p.y*Math.sign(h.y)+l.y*r,m[x+2]=p.z*Math.sign(h.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/v)){case 0:y.set(1,0,0),u[E+0]=Dn(y,l,"z","y",r,n),u[E+1]=1-Dn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),u[E+0]=1-Dn(y,l,"z","y",r,n),u[E+1]=1-Dn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),u[E+0]=1-Dn(y,l,"x","z",r,e),u[E+1]=Dn(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),u[E+0]=1-Dn(y,l,"x","z",r,e),u[E+1]=1-Dn(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),u[E+0]=1-Dn(y,l,"x","y",r,e),u[E+1]=1-Dn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),u[E+0]=Dn(y,l,"x","y",r,e),u[E+1]=1-Dn(y,l,"y","x",r,t);break}}static fromJSON(e){return new gl(e.width,e.height,e.depth,e.segments,e.radius)}}const bh=(()=>{const i=new Uint8Array([90,90,90,255,175,175,175,255,255,255,255,255]),e=new ll(i,3,1,Nn);return e.minFilter=e.magFilter=an,e.generateMipmaps=!1,e.needsUpdate=!0,e})(),rn=new fh({vertexColors:!0,gradientMap:bh});function Yr(i={}){return new fh({gradientMap:bh,...i})}const $a=(()=>{const i=new In({color:1840144,side:xn});return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * 0.028;")},i.customProgramCacheKey=()=>"ink",i})();function Wi(i){const e=[];i.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&!t.userData.ink&&!t.userData.noInk&&t.material!==Ho&&t.material!==$a&&e.push(t)});for(const t of e){let n;t.isInstancedMesh?(n=new Ui(t.geometry,$a,t.count),n.instanceMatrix=t.instanceMatrix,n.position.copy(t.position),n.rotation.copy(t.rotation),n.scale.copy(t.scale),t.parent.add(n)):(n=new vt(t.geometry,$a),t.add(n)),n.userData.ink=!0,t.userData.ink=!0,n.castShadow=!1,n.receiveShadow=!1,n.raycast=()=>{}}return i}const Ho=new Oo({vertexColors:!0,roughness:.4,emissive:16777215,emissiveIntensity:.9});function ii(i=1){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const W={skin:15905932,skinD:14260852,robin:4171834,robinD:2850090,pants:6965808,boot:4861468,leather:10115626,blue:3105488,blueD:2246298,gold:16762938,steel:13160668,steelD:8292246,mail:10134448,red:15222842,white:16777215,black:1841698,wood:12089406,woodD:8014374,woodL:14196832,bark:8015408,teal:2792090,fur:10512960,furD:7226408,canvas:15787208,canvasR:14834246,darkSteel:4870240,hair:8014370,stone1:10133674,stone2:8817814,stone3:11843778,flowerY:16767050,flowerR:16734826,flowerW:16777215,flowerB:8031487},Or=new qe;function je(i,e,{grad:t=0,gradColor:n=null}={}){i=(i.index,i);const s=i.attributes.position,r=new Float32Array(s.count*3);Or.set(e);const a=n!=null?new qe(n):null;i.computeBoundingBox();const o=i.boundingBox,h=o.max.y-o.min.y||1;for(let l=0;l<s.count;l++){let p=Or.r,m=Or.g,f=Or.b;if(t){const u=(s.getY(l)-o.min.y)/h,v=1-t+t*u;p*=v,m*=v,f*=v}if(a){const u=(s.getY(l)-o.min.y)/h;p=p+(a.r-p)*u,m=m+(a.g-m)*u,f=f+(a.b-f)*u}r[l*3]=p,r[l*3+1]=m,r[l*3+2]=f}i.setAttribute("color",new Cn(r,3));for(const l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}function it(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){return i.applyMatrix4(new Pt().compose(new V(...e),new wi().setFromEuler(new Fn(...t)),new V(...Array.isArray(n)?n:[n,n,n]))),i}const ze=(i,e,t,n=[1,1,1],s=18)=>it(je(new ci(i,s,Math.ceil(s*.7)),e),t,[0,0,0],n),gn=(i,e,t,n,s=[0,0,0],r=[1,1,1])=>it(je(new hl(i,e,6,14),t),n,s,r),We=(i,e,t,n,s,r=[0,0,0],a=16)=>it(je(new Ei(i,e,t,a),n),s,r),Mt=(i,e,t,n,s=[0,0,0],r=16)=>it(je(new Qi(i,e,r),t),n,s),Xe=(i,e,t,n,s,r=[0,0,0],a=.04)=>it(je(new gl(i,e,t,3,Math.min(a,i/2.2,e/2.2,t/2.2)),n),s,r),ai=(i,e,t,n,s=[0,0,0],r=Math.PI*2)=>it(je(new Ps(i,e,8,24,r),t),n,s);function Ct(i){const e=i.filter(Boolean).map(t=>t.index?t.toNonIndexed():t);return wg(e,!1)}function Gt(i,e=rn){const t=new vt(Ct(i),e);return t.castShadow=!0,t.receiveShadow=!0,t}function ns(i){const e=new Rn,t=new Rn;e.add(t);const n={},s=()=>Gt([gn(.085,.2,i.pants,[0,-.17,0]),Xe(.17,.12,.26,i.boot,[0,-.36,.04],[0,0,0],.05)]);n.legL=s(),n.legL.position.set(-.11,.42,0),n.legR=s(),n.legR.position.set(.11,.42,0),n.body=Gt(i.body()),n.body.position.set(0,.42,0),n.head=Gt(i.head()),n.head.position.set(0,.5,0),n.body.add(n.head);const r=a=>Gt([gn(.07,.22,i.sleeve,[0,-.15,0]),...i.cuff?[We(.085,.085,.09,i.cuff,[0,-.25,0])]:[],ze(.085,i.hand||W.skin,[0,-.36,.01])]);return n.armL=r(),n.armL.position.set(-.27,.44,0),n.armR=r(),n.armR.position.set(.27,.44,0),n.body.add(n.armL,n.armR),t.add(n.legL,n.legR,n.body),i.extra&&i.extra(n,t),e.userData.parts=n,e.userData.rig=t,e}function cr(i=.205,e=.2,t=.075,n=1,s=W.black){return[ze(.055*n,W.white,[-t,e,i],[1,1.25,.6]),ze(.055*n,W.white,[t,e,i],[1,1.25,.6]),ze(.03*n,s,[-t,e-.005,i+.03],[1,1.25,.6]),ze(.03*n,s,[t,e-.005,i+.03],[1,1.25,.6]),ze(.011*n,W.white,[-t+.012,e+.02,i+.045]),ze(.011*n,W.white,[t+.012,e+.02,i+.045])]}function hr(i=W.skin,{nose:e=!0,ears:t=!0}={}){return[ze(.23,i,[0,.21,0],[1,.95,.95],24),...e?[ze(.04,W.skinD,[0,.16,.22])]:[],...t?[ze(.05,i,[-.22,.2,0],[.6,1,1]),ze(.05,i,[.22,.2,0],[.6,1,1])]:[],...cr(.205,.23)]}function fr(i,{belt:e=W.leather,buckle:t=W.gold,flare:n=null,wide:s=1}={}){return[gn(.19*s,.14,i,[0,.27,0],[0,0,0],[1,1,.85]),We(.2*s,(n?.27:.21)*s,.16,n||i,[0,.07,0]),ai(.205*s,.035,e,[0,.15,0],[Math.PI/2,0,0]),Xe(.08,.06,.03,t,[0,.15,.2*s],[0,0,0],.01)]}function Ag(){return ns({pants:W.pants,boot:W.boot,sleeve:W.robin,cuff:W.leather,body:()=>[...fr(W.robin,{flare:W.robinD}),We(.07,.06,.38,W.leather,[.08,.32,-.2],[.35,0,-.25]),We(.012,.012,.16,W.woodL,[.16,.55,-.28],[.35,0,-.25]),Mt(.03,.06,W.red,[.18,.62,-.3],[.35,0,-.25]),We(.012,.012,.16,W.woodL,[.12,.56,-.25],[.35,0,-.25]),Mt(.03,.06,W.white,[.14,.63,-.27],[.35,0,-.25]),Mt(.3,.2,W.robinD,[0,.42,-.02],[0,0,0],20)],head:()=>[...hr(),Mt(.045,.08,W.hair,[0,.05,.19],[Math.PI,0,0]),gn(.018,.08,W.hair,[0,.11,.21],[0,0,Math.PI/2]),it(je(new ci(.255,24,16,0,Math.PI*2,0,Math.PI*.52),W.robin),[0,.24,-.01],[-.15,0,0],[1,1,1.05]),Mt(.16,.36,W.robin,[0,.45,-.17],[-1,0,0],18),ai(.24,.035,W.robinD,[0,.29,.02],[Math.PI/2-.15,0,0]),gn(.018,.3,W.red,[.2,.45,-.05],[.2,0,-.6]),Mt(.035,.12,16743002,[.28,.58,-.07],[.2,0,-.6])],extra:i=>{const e=new sa(new V(0,.5,-.02),new V(0,0,.32),new V(0,-.5,-.02)),t=new vt(Ct([je(new ra(e,20,.022,6),W.woodD),We(.004,.004,1,W.white,[0,0,-.02]),We(.03,.03,.12,W.leather,[0,0,.16])]),rn);t.castShadow=!0,t.position.set(0,-.36,.05),t.rotation.y=0,i.armL.add(t),i.bow=t}})}function xl({tabard:i=W.blue,tabardD:e=W.blueD,helm:t="kettle",sleeve:n=W.mail,beard:s=!0}={}){return{pants:3817046,boot:3024416,sleeve:n,cuff:W.leather,hand:W.leather,body:()=>[...fr(W.mail,{flare:i}),Xe(.26,.3,.06,i,[0,.18,.17],[0,0,0],.03),Xe(.26,.3,.06,i,[0,.18,-.17],[0,0,0],.03),it(je(new Pn(.06,5),W.gold),[0,.24,.205]),ze(.1,W.steelD,[-.22,.36,0],[1.2,.7,1.1]),ze(.1,W.steelD,[.22,.36,0],[1.2,.7,1.1])],head:()=>{const r=[...hr(W.skin)];return s&&r.push(ze(.13,8014378,[0,.08,.1],[1.1,.6,.8]),...cr(.205,.23)),t==="kettle"&&r.push(We(.24,.25,.14,W.steel,[0,.38,0],[0,0,0],20),ze(.24,W.steel,[0,.44,0],[1,.55,1]),We(.37,.37,.025,W.steelD,[0,.32,0],[0,0,0],24)),t==="hood"&&r.push(it(je(new ci(.255,24,16,0,Math.PI*2,0,Math.PI*.55),e),[0,.23,-.02]),We(.2,.22,.08,W.steelD,[0,.42,0]),ai(.24,.03,e,[0,.27,.03],[Math.PI/2-.15,0,0])),t==="great"&&r.push(We(.26,.26,.42,W.steel,[0,.22,0],[0,0,0],20),ze(.26,W.steel,[0,.43,0],[1,.4,1]),Xe(.36,.035,.04,W.black,[0,.24,.24]),Xe(.04,.16,.04,W.steelD,[0,.12,.26]),gn(.05,.22,W.red,[0,.58,-.04],[Math.PI/2-.4,0,0])),r}}}function Rg(){const i=xl({});return i.extra=e=>{const t=Gt([We(.022,.022,1.7,W.wood,[0,.3,0]),Mt(.06,.22,W.steel,[0,1.25,0],[0,0,0],4),ai(.04,.02,W.red,[0,1.1,0],[Math.PI/2,0,0])]);t.position.set(0,-.36,.06),e.armR.add(t),e.weapon=t},ns(i)}function Cg(){const i=xl({tabard:W.teal,tabardD:2059886,helm:"hood",beard:!1});return i.extra=e=>{const t=Gt([Xe(.07,.07,.55,W.woodD,[0,0,.12]),it(je(new Ps(.28,.018,6,16,Math.PI*.8),W.steelD),[0,0,.42],[Math.PI/2,0,Math.PI*.1]),We(.004,.004,.5,W.white,[0,.02,.3],[0,0,Math.PI/2])]);t.position.set(0,-.36,.08),e.armR.add(t),e.weapon=t},ns(i)}function Pg(){const i=xl({helm:"great",sleeve:W.steel,beard:!1}),e=i.body;i.body=()=>[...e(),ze(.22,W.steel,[0,.3,.02],[1,.9,.85])],i.extra=n=>{const s=Gt([it(je(new Ei(.28,.28,.06,24,1,!1),W.blue),[0,0,0],[Math.PI/2,0,0],[1,1.25,1]),it(je(new Ps(.28,.03,6,24),W.steelD),[0,0,.03],[0,0,0],[1,1.25,1]),Xe(.06,.34,.03,W.gold,[0,0,.05]),Xe(.24,.06,.03,W.gold,[0,.06,.05])]);s.position.set(-.05,-.38,.2),n.armL.add(s),n.shield=s;const r=Gt([We(.025,.025,.14,W.leather,[0,0,0]),Xe(.22,.04,.05,W.gold,[0,.08,0]),Xe(.07,.7,.02,W.steel,[0,.45,0])]);r.position.set(0,-.38,.06),r.rotation.x=1.2,n.armR.add(r),n.weapon=r};const t=ns(i);return t.userData.rig.scale.setScalar(1.15),t}function yh(){const i=new Rn,e=new Rn;i.add(e);const t={};t.body=Gt([gn(.17,.4,W.fur,[0,0,0],[Math.PI/2,0,0]),ai(.15,.03,W.red,[0,.03,.27],[0,0,0])]),t.body.position.set(0,.4,0),t.head=Gt([ze(.16,W.fur,[0,.08,.08]),gn(.08,.12,W.furD,[0,.03,.22],[Math.PI/2,0,0]),ze(.035,W.black,[0,.06,.33]),Mt(.06,.14,W.furD,[-.1,.24,.02],[0,0,.3]),Mt(.06,.14,W.furD,[.1,.24,.02],[0,0,-.3]),...cr(.18,.13,.065,.8)]),t.head.position.set(0,.12,.3),t.body.add(t.head),t.tail=Gt([gn(.035,.22,W.furD,[0,.1,0],[.6,0,0])]),t.tail.position.set(0,.06,-.35),t.body.add(t.tail);const n=()=>Gt([gn(.05,.22,W.furD,[0,-.15,0]),ze(.06,W.furD,[0,-.3,.02],[1,.7,1.2])]);return t.legL=n(),t.legL.position.set(-.1,.36,.22),t.legR=n(),t.legR.position.set(.1,.36,.22),t.legL2=n(),t.legL2.position.set(-.1,.36,-.22),t.legR2=n(),t.legR2.position.set(.1,.36,-.22),e.add(t.body,t.legL,t.legR,t.legL2,t.legR2),i.userData.parts=t,i.userData.rig=e,i}function Pc(i=0){const e=[14205080,13131850,5933760,10141802,14721088],t=[8014370,3811866,14725200,10504736],n=e[i%e.length],s=t[i*3%t.length];return ns({pants:6969928,boot:W.boot,sleeve:n,body:()=>[...fr(n,{flare:i%2?15261904:n,belt:W.leather,buckle:W.leather})],head:()=>[...hr(),i%2?it(je(new ci(.25,20,14,0,Math.PI*2,0,Math.PI*.5),s),[0,.24,-.02]):ze(.24,s,[0,.3,-.04],[1,.6,1]),...i%2?[gn(.06,.25,s,[0,.08,-.15],[.3,0,0])]:[]]})}function Lg(i){const e={warden:{cloth:4876842,mantle:8018482,hat:"fur",weapon:"spear",scale:1.55},taxman:{cloth:8010394,mantle:16762938,hat:"tall",weapon:"bag",scale:1.7,fat:!0},gisborne:{cloth:3817034,mantle:6964264,hat:"horse",weapon:"sword",scale:1.65},sheriff:{cloth:2763316,mantle:11016746,hat:"sheriff",weapon:"sword",scale:1.6}}[i],t=ns({pants:2763312,boot:W.black,sleeve:e.cloth,cuff:e.mantle,hand:W.leather,body:()=>[...fr(e.cloth,{flare:e.mantle,wide:e.fat?1.35:1,buckle:W.gold}),Mt(.36,.25,e.mantle,[0,.42,-.04],[0,0,0],20)],head:()=>{const n=[...hr(W.skinD)];return n.push(ze(.03,W.red,[-.075,.27,.2]),ze(.03,W.red,[.075,.27,.2])),i!=="taxman"&&n.push(ze(.14,i==="sheriff"?2759184:6974058,[0,.07,.11],[1.1,.7,.8])),e.hat==="fur"&&n.push(We(.25,.26,.18,6965802,[0,.42,0]),ze(.25,6965802,[0,.5,0],[1,.4,1]),Mt(.05,.16,15261904,[-.18,.62,0],[0,0,.5]),Mt(.05,.16,15261904,[.18,.62,0],[0,0,-.5])),e.hat==="tall"&&n.push(We(.2,.22,.34,4856410,[0,.52,0]),We(.3,.3,.03,4856410,[0,.36,0]),ai(.205,.03,W.gold,[0,.42,0],[Math.PI/2,0,0])),e.hat==="horse"&&n.push(it(je(new ci(.27,20,14,0,Math.PI*2,0,Math.PI*.55),6964264),[0,.22,-.03]),Mt(.05,.14,4860440,[-.15,.5,-.04]),Mt(.05,.14,4860440,[.15,.5,-.04]),gn(.05,.3,3810324,[0,.4,-.22],[1.2,0,0])),e.hat==="sheriff"&&n.push(We(.18,.24,.16,1710624,[0,.48,0]),We(.4,.4,.03,1710624,[0,.4,0],[.15,0,0]),gn(.025,.3,W.red,[.18,.6,-.05],[.3,0,-.7]),ze(.04,W.gold,[0,.48,.18])),n},extra:n=>{let s;e.weapon==="spear"?s=Gt([We(.03,.03,1.8,W.wood,[0,.3,0]),Mt(.08,.3,W.steel,[0,1.35,0],[0,0,0],4)]):e.weapon==="bag"?s=Gt([ze(.2,13148256,[0,-.15,0],[1,1.1,1]),ze(.06,W.gold,[0,.05,0]),We(.06,.08,.06,10517056,[0,.02,0])]):(s=Gt([We(.03,.03,.18,W.black,[0,0,0]),Xe(.3,.05,.06,i==="sheriff"?W.gold:W.red,[0,.1,0]),Xe(.09,.95,.025,14673648,[0,.6,0])]),s.rotation.x=1.2),s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s;const r=Gt([Xe(.5,.75,.04,e.mantle,[0,-.37,0],[0,0,0],.02)]);r.position.set(0,.42,-.2),r.rotation.x=.12,n.body.add(r),n.cape=r}});return t.userData.rig.scale.setScalar(e.scale),t}function qa(i){if(i==="hamster")return Dg();if(i==="wolf"){const n=yh();return n.traverse(s=>{if(s.isMesh){const r=s.geometry.attributes.color;for(let a=0;a<r.count;a++){const o=r.getX(a),h=r.getY(a),l=r.getZ(a),p=(o+h+l)/3;o>h*1.1&&r.setXYZ(a,p*.95,p,p*1.08)}}}),n.userData.rig.scale.setScalar(1.15),n}const e={john:{cloth:9075258,hat:6973994,beard:5913114,scale:1.22},tuck:{cloth:8020552,hat:null,beard:null,scale:1.12,bald:!0,fat:!0},will:{cloth:13777466,hat:10100254,beard:null,scale:1},marian:{cloth:3836600,hat:null,beard:null,scale:1,hair:14184490,crown:!0},alan:{cloth:9063096,hat:5909114,beard:null,scale:1},much:{cloth:14733480,hat:12099696,beard:null,scale:.95}}[i],t=ns({pants:5916210,boot:W.boot,sleeve:e.cloth,body:()=>[...fr(e.cloth,{flare:e.crown?2779800:e.cloth,wide:e.fat?1.3:1}),...i==="much"?[ze(.2,15788240,[0,.3,-.24])]:[]],head:()=>{const n=[...hr()];return e.beard&&n.push(ze(.15,e.beard,[0,.07,.1],[1.1,.75,.8]),...cr(.205,.23)),e.bald&&n.push(ai(.22,.05,9071178,[0,.22,-.02],[Math.PI/2+.3,0,0])),e.hair&&n.push(it(je(new ci(.26,20,14,0,Math.PI*2,0,Math.PI*.55),e.hair),[0,.23,-.02]),gn(.11,.3,e.hair,[0,.05,-.14],[.2,0,0])),e.crown&&n.push(We(.12,.13,.07,W.gold,[0,.47,0]),Mt(.025,.06,W.gold,[0,.53,.11]),Mt(.025,.06,W.gold,[.1,.53,.04]),Mt(.025,.06,W.gold,[-.1,.53,.04]),ze(.02,W.red,[0,.48,.13])),e.hat&&n.push(it(je(new ci(.255,20,14,0,Math.PI*2,0,Math.PI*.5),e.hat),[0,.24,-.02]),Mt(.12,.22,e.hat,[0,.46,-.1],[-.9,0,0])),n},extra:n=>{if(i==="john"){const s=Gt([We(.03,.03,1.8,W.woodD,[0,.25,0])]);s.position.set(0,-.38,.06),n.armR.add(s),n.weapon=s}if(i==="will"){const s=Gt([We(.015,.015,.08,W.leather,[0,0,0]),Mt(.03,.2,W.steel,[0,.14,0],[0,0,0],4)]);s.position.set(0,-.38,.06),s.rotation.x=1.4,n.armR.add(s)}if(i==="tuck"){const s=Gt([We(.07,.06,.14,W.woodL,[0,0,0]),ze(.07,W.white,[0,.07,0],[1,.5,1])]);s.position.set(0,-.4,.08),n.armR.add(s)}if(i==="alan"){const s=Gt([ze(.13,W.woodL,[0,0,0],[1,1.2,.5]),We(.02,.02,.35,W.woodD,[0,.28,0]),ze(.035,W.black,[0,0,.065])]);s.position.set(.05,-.35,.16),s.rotation.z=.8,n.armR.add(s)}if(i==="marian"){const s=Gt([je(new ra(new sa(new V(0,.38,0),new V(0,0,.24),new V(0,-.38,0)),16,.016,5),15786176)]);s.position.set(0,-.36,.05),n.armL.add(s)}}});return t.userData.rig.scale.setScalar(e.scale),t}function Dg(){const i=new Rn,e=new Rn;i.add(e);const t={};t.body=Gt([ze(.26,14719568,[0,.24,0],[1,.95,1.15]),ze(.19,16445148,[0,.18,.12],[1,.9,.9]),it(je(new Pn(.16,3),6993978),[-.26,.36,-.05],[0,-1.2,.4]),it(je(new Pn(.16,3),6993978),[.26,.36,-.05],[0,1.2,-.4]),Mt(.06,.25,6993978,[0,.18,-.36],[-1.9,0,0]),Mt(.04,.08,9099354,[0,.3,-.18],[-.5,0,0]),Mt(.04,.08,9099354,[0,.36,-.06],[-.3,0,0])]),t.head=Gt([ze(.2,14719568,[0,.12,0]),ze(.11,16445148,[0,.06,.12],[1.2,.8,.8]),ze(.03,16747162,[0,.1,.2]),...cr(.15,.15,.08,1.05),ze(.06,15247482,[-.15,.26,0]),ze(.06,15247482,[.15,.26,0]),Mt(.035,.12,16773312,[-.09,.32,-.03],[-.3,0,.3]),Mt(.035,.12,16773312,[.09,.32,-.03],[-.3,0,-.3])]),t.head.position.set(0,.4,.12),t.body.add(t.head);const n=()=>Gt([ze(.06,14190666,[0,-.03,.02],[1,.7,1.3])]);return t.legL=n(),t.legL.position.set(-.12,.05,.1),t.legR=n(),t.legR.position.set(.12,.05,.1),e.add(t.body,t.legL,t.legR),i.userData.parts=t,i.userData.rig=e,i.userData.small=!0,i}function Lc(){return Ct([We(.018,.018,.75,W.woodL,[0,0,0],[Math.PI/2,0,0],6),Mt(.045,.13,W.steel,[0,0,.42],[Math.PI/2,0,0],4),it(je(new Mn(.06,.14),W.red),[0,.03,-.3],[0,Math.PI/2,0]),it(je(new Mn(.06,.14),W.white),[0,-.03,-.3],[0,Math.PI/2,0])])}function Ig(){return Ct([We(.02,.02,.45,W.woodD,[0,0,0],[Math.PI/2,0,0],6),Mt(.04,.1,W.steelD,[0,0,.27],[Math.PI/2,0,0],4),it(je(new Mn(.06,.1),W.teal),[0,.03,-.18],[0,Math.PI/2,0])])}function Ug(){return Ct([it(je(new Ei(.12,.12,.035,18),W.gold),[0,0,0],[Math.PI/2,0,0]),it(je(new Ei(.075,.075,.045,18),16771216),[0,0,0],[Math.PI/2,0,0])])}function Ng(){return Ct([ze(.1,W.red,[-.07,.05,0]),ze(.1,W.red,[.07,.05,0]),Mt(.14,.2,W.red,[0,-.08,0],[Math.PI,0,0],16),ze(.03,16756912,[-.08,.1,.08])])}function ta(i,e,t){i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Tg(i,1e-4);const n=ii(t),s=i.attributes.position,r=new Map;for(let a=0;a<s.count;a++){const o=`${s.getX(a).toFixed(3)},${s.getY(a).toFixed(3)},${s.getZ(a).toFixed(3)}`;let h=r.get(o);h==null&&(h=1+(n()-.5)*e,r.set(o,h)),s.setXYZ(a,s.getX(a)*h,s.getY(a)*h,s.getZ(a)*h)}return i.computeVertexNormals(),i}function Fg(i,e,t=null){const n=ii(e),s=[],r=t==null?void 0:t.snow;if(i==="pine"){const a=(t==null?void 0:t.pine)||[3046994,4102754];s.push(We(.13,.2,1.2,W.bark,[0,.6,0]));for(let o=0;o<4;o++){const h=1+o*.62,l=1.05-o*.22;s.push(it(je(new Qi(l,1,14),a[o%2],{grad:.3}),[0,h+.45,0])),r&&s.push(it(je(new Qi(l*.6,.42,14),16777215),[0,h+.72,0]))}}else{const a=t?t.leaves[i==="autumn"?1:0]:[4892730,7130186,3836464],o=1.3+n()*.5;if(s.push(We(.12,.2,o,W.bark,[0,o/2,0],[0,0,(n()-.5)*.1])),s.push(We(.05,.09,.6,W.bark,[.22,o*.8,0],[0,0,-.8])),r&&i==="autumn"){for(let h=0;h<5;h++){const l=n()*6.28;s.push(We(.03,.06,.8,W.bark,[Math.cos(l)*.25,o+.25,Math.sin(l)*.25],[Math.sin(l)*.7,0,-Math.cos(l)*.7]))}s.push(ze(.25,16777215,[0,o+.05,0],[1.3,.4,1.3]))}else{const h=4+Math.floor(n()*3);for(let l=0;l<h;l++){const p=n()*6.28,m=l===0?0:.35+n()*.35,f=l===0?.85:.5+n()*.3,u=ta(new zi(f,3),.12,e+l);s.push(it(je(u,a[l%3],{gradColor:a[1]}),[Math.cos(p)*m,o+.55+n()*.35+(l===0?.15:0),Math.sin(p)*m],[0,0,0],[1,.88,1]))}r&&s.push(ze(.6,16777215,[0,o+1.05,0],[1.2,.35,1.2]))}}return Ct(s)}function Br(i,e=!0,t=null){const n=ii(i),s=[],r=t?t.leaves[0]:[4892730,7130186,3836464],a=t!=null&&t.snow?16777215:r[1],o=t!=null&&t.snow?3832408:(t==null?void 0:t.id)==="autumn"?10127920:r[0];for(let h=0;h<5;h++){const l=n()*6.28,p=h?.35:0;s.push(it(je(ta(new zi(h?.38:.5,2),.15,i+h),o,{gradColor:a}),[Math.cos(l)*p,.35+n()*.1,Math.sin(l)*p]))}if(e&&!(t!=null&&t.snow))for(let h=0;h<7;h++){const l=n()*6.28;s.push(ze(.05,W.red,[Math.cos(l)*.55,.35+n()*.35,Math.sin(l)*.55],[1,1,1],8))}return Ct(s)}function zg(i,e=!1,t=!1){const n=e?.75:.45,s=it(ta(new zi(n,2),.3,i),[0,n*.45,0],[0,0,0],[1.15,.75,1]),r=[je(s,W.stone1,{gradColor:t?16777215:W.stone3})];return t||r.push(it(je(ta(new zi(n*.5,1),.2,i+3),5941311),[n*.2,n*.9,0],[0,0,0],[1.3,.35,1.1])),Ct(r)}function Og(){return Ct([We(.26,.26,2.4,W.bark,[0,.26,0],[0,0,Math.PI/2],14),it(je(new Pn(.24,14),W.woodL),[1.205,.26,0],[0,Math.PI/2,0]),it(je(new Pn(.24,14),W.woodL),[-1.205,.26,0],[0,-Math.PI/2,0]),ze(.12,5941311,[-.4,.5,0],[1.6,.5,1]),We(.02,.03,.12,W.white,[.4,.55,.05]),ze(.07,W.red,[.4,.62,.05],[1,.6,1])])}function Bg(i,e){const t=ii(e),n=[];if(i==="flowers")for(let s=0;s<5;s++){const r=(t()-.5)*.7,a=(t()-.5)*.7;n.push(We(.012,.012,.2,3836464,[r,.1,a],[0,0,0],4),ze(.05,[W.flowerY,W.flowerR,W.flowerW,W.flowerB][Math.floor(t()*4)],[r,.21,a],[1,.6,1],8))}else if(i==="tuft")for(let s=0;s<6;s++){const r=t()*6.28;n.push(Mt(.035,.28+t()*.15,t()<.5?4892730:7130186,[Math.cos(r)*.1,.14,Math.sin(r)*.1],[Math.sin(r)*.3,0,-Math.cos(r)*.3],4))}else if(i==="mushroom")n.push(We(.04,.05,.14,W.white,[0,.07,0],[0,0,0],8),it(je(new ci(.11,12,8,0,Math.PI*2,0,Math.PI/2),W.red),[0,.13,0]),ze(.02,W.white,[.05,.2,.04]));else if(i==="pebbles")for(let s=0;s<4;s++)n.push(ze(.06+t()*.04,t()<.5?W.stone2:W.stone3,[(t()-.5)*.6,.02,(t()-.5)*.6],[1,.5,1],8));else if(i==="wheat")for(let s=0;s<8;s++){const r=(t()-.5)*.5,a=(t()-.5)*.5;n.push(We(.01,.01,.4,13152330,[r,.2,a],[0,0,0],4),gn(.025,.06,15255642,[r,.42,a]))}else if(i==="leafpile")for(let s=0;s<10;s++)n.push(ze(.07,[14715434,15905850,13127722][s%3],[(t()-.5)*.7,.02,(t()-.5)*.7],[1,.25,.7],8));else if(i==="snowpile")n.push(ze(.35,16777215,[0,0,0],[1.3,.4,1]));else if(i==="icicle")for(let s=0;s<4;s++)n.push(Mt(.05,.25+t()*.2,13627135,[(t()-.5)*.4,.15,(t()-.5)*.4],[0,0,0],6));return Ct(n.length?n:[ze(.01,0,[0,-1,0])])}function Jt(i){if(i==="crate")return Ct([Xe(.75,.75,.75,W.wood,[0,.375,0],[0,0,0],.06),Xe(.8,.1,.8,W.woodD,[0,.7,0]),Xe(.8,.1,.8,W.woodD,[0,.05,0]),Xe(.1,.9,.06,W.woodD,[0,.38,.39],[0,0,.75])]);if(i==="barrel"){const e=[];for(let t=0;t<=10;t++){const n=t/10;e.push(new Ne(.3+Math.sin(n*Math.PI)*.07,n*.9))}return Ct([je(new dl(e,16),W.wood),ai(.35,.025,W.steelD,[0,.2,0],[Math.PI/2,0,0]),ai(.35,.025,W.steelD,[0,.7,0],[Math.PI/2,0,0]),it(je(new Pn(.3,16),W.woodD),[0,.9,0],[-Math.PI/2,0,0])])}if(i==="tent"){const e=new Qi(1.4,1.9,4,1);return Ct([it(je(e,W.canvas,{gradColor:W.canvasR}),[0,.95,0],[0,Math.PI/4,0],[1,1,.8]),it(je(new Pn(.35,3),3811866),[0,.35,.58],[0,0,Math.PI/2-Math.PI/2],[1,1.2,1]),We(.03,.03,.5,W.woodD,[0,2,0]),it(je(new Mn(.35,.22),W.blue),[.18,2.1,0])])}if(i==="wagon"){const e=(t,n)=>ai(.38,.06,W.woodD,[t,.4,n],[0,Math.PI/2,0]);return Ct([Xe(1.4,.15,2.6,W.wood,[0,.55,0]),Xe(.1,.4,2.6,W.woodD,[-.7,.8,0]),Xe(.1,.4,2.6,W.woodD,[.7,.8,0]),e(-.78,-.85),e(.78,-.85),e(-.78,.85),e(.78,.85),Xe(.8,.5,.7,W.woodL,[0,.95,-.6]),Xe(.82,.08,.72,W.gold,[0,1.22,-.6]),ze(.3,14731408,[.1,.9,.5]),We(.05,.05,1.2,W.woodD,[0,.5,1.8],[Math.PI/2,0,0])])}if(i==="campfire"){const e=[];for(let t=0;t<9;t++){const n=t/9*Math.PI*2;e.push(ze(.13,t%2?W.stone1:W.stone2,[Math.cos(n)*.5,.06,Math.sin(n)*.5],[1,.7,1],10))}return e.push(We(.07,.07,.8,W.bark,[0,.12,0],[0,.6,Math.PI/2]),We(.07,.07,.8,W.bark,[0,.15,0],[0,-.6,Math.PI/2])),Ct(e)}if(i==="flame")return Ct([Mt(.25,.6,16742944,[0,.35,0],[0,0,0],10),Mt(.15,.45,16764992,[0,.33,.02],[0,0,0],10)]);if(i==="chest")return Ct([Xe(.9,.5,.6,W.woodD,[0,.25,0]),it(je(new Ei(.3,.3,.9,16,1,!1,0,Math.PI),W.wood),[0,.5,0],[0,0,Math.PI/2]),Xe(.08,.85,.64,W.gold,[-.35,.42,0]),Xe(.08,.85,.64,W.gold,[.35,.42,0]),Xe(.14,.16,.06,W.gold,[0,.45,.31])]);if(i==="fence")return Ct([We(.06,.06,.9,W.woodD,[-.9,.45,0]),We(.06,.06,.9,W.woodD,[.9,.45,0]),Xe(1.9,.1,.06,W.wood,[0,.35,0]),Xe(1.9,.1,.06,W.wood,[0,.7,0])]);if(i==="stump")return Ct([We(.3,.36,.4,W.bark,[0,.2,0]),it(je(new Pn(.3,16),W.woodL),[0,.401,0],[-Math.PI/2,0,0])]);if(i==="torch")return Ct([We(.04,.05,1.3,W.woodD,[0,.65,0]),We(.09,.06,.12,W.steelD,[0,1.32,0])]);if(i==="pillory")return Ct([Xe(.14,1.5,.14,W.woodD,[-.7,.75,0]),Xe(.14,1.5,.14,W.woodD,[.7,.75,0]),Xe(1.7,.25,.18,W.wood,[0,1.3,0])]);if(i==="banner")return Ct([We(.04,.05,2.8,W.woodD,[0,1.4,0]),Xe(.7,1,.04,W.blue,[.38,2.15,0]),ze(.12,W.gold,[.38,2.2,.04],[1,1,.3])]);if(i==="wall"){const e=[];for(let t=0;t<4;t++)for(let n=0;n<3;n++)e.push(Xe(.66,.6,.7,(n+t)%3?W.stone1:W.stone2,[n*.68-.68+t%2*.2,.3+t*.62,0],[0,0,0],.08));for(let t=0;t<3;t++)t%2===0&&e.push(Xe(.5,.4,.7,W.stone3,[t*.68-.68,2.7,0],[0,0,0],.08));return Ct(e)}return Ct(i==="tower"?[We(1,1.1,4.4,W.stone1,[0,2.2,0],[0,0,0],18),We(1.2,1.2,.35,W.stone3,[0,4.5,0],[0,0,0],18),Mt(1.25,1.6,3824296,[0,5.5,0],[0,0,0],18),We(.03,.03,.8,W.woodD,[0,6.6,0]),it(je(new Mn(.5,.3),W.red),[.25,6.85,0])]:[ze(.1,16711935,[0,0,0])])}function kg(){return Ct([Xe(.5,2.3,.6,W.stone1,[-1.05,1.15,0],[0,0,0],.08),Xe(.5,2.3,.6,W.stone1,[1.05,1.15,0],[0,0,0],.08),it(je(new Ps(1.05,.25,8,20,Math.PI),W.stone3),[0,2.25,0]),Xe(.36,.36,.65,W.gold,[0,3.35,0],[0,0,Math.PI/4],.05)])}function Gg(){const i=[];for(let e=-3;e<=3;e++)i.push(We(.04,.04,2.6,W.steelD,[e*.28,1.3,0],[0,0,0],6));return i.push(Xe(2,.08,.08,W.steelD,[0,.8,0]),Xe(2,.08,.08,W.steelD,[0,1.9,0])),Ct(i)}function Hg(i,e){const t=[],n={herb:5941311,smith:6975098,tavern:13127738,market:3832528,chapel:9067208,hall:14196800}[i]||13127738;if(e<=0)return t.push(Xe(1.6,.5,.25,W.stone2,[0,.25,-.7],[0,0,0],.06),Xe(.25,.8,1.2,W.stone1,[-.8,.4,-.1],[0,0,.1],.06),Xe(.7,.3,.25,W.stone2,[.6,.15,-.7],[0,0,0],.06)),t.push(We(.05,.05,1.2,W.woodD,[.6,.6,.4],[0,0,.4]),it(je(new Mn(1.2,.9),W.canvas),[.2,.7,.2],[-.6,.2,.2])),Ct(t);const s=1.5+e*.35,r=1.3+e*.25,a=1+e*.3;if(t.push(Xe(s+.2,.25,r+.2,W.stone2,[0,.12,0],[0,0,0],.08)),t.push(Xe(s,a,r,e>=2?15918276:W.woodL,[0,.25+a/2,0],[0,0,0],.06)),e>=2)for(const h of[-s/2+.06,s/2-.06])t.push(Xe(.12,a,r+.04,W.woodD,[h,.25+a/2,0]));t.push(Xe(.42,.7,.08,W.woodD,[0,.6,r/2+.02],[0,0,0],.04),ze(.035,W.gold,[.12,.6,r/2+.07])),t.push(Xe(.34,.3,.06,16765802,[-s/2+.38,.25+a*.62,r/2+.01]),Xe(.34,.3,.06,16765802,[s/2-.38,.25+a*.62,r/2+.01]));const o=new Ei(0,(r/2+.3)*1.18,s+.45,4,1);if(t.push(it(je(o,n,{gradColor:new qe(n).multiplyScalar(1.3).getHex()}),[0,.25+a+.42,0],[0,0,Math.PI/2],[1,1,1])),e>=2&&t.push(Xe(.28,.7,.28,W.stone1,[s/3,.25+a+.65,-r/5])),i==="smith"&&t.push(Xe(.5,.35,.3,W.darkSteel,[s/2+.45,.35,.3]),Xe(.7,.12,.25,W.darkSteel,[s/2+.45,.58,.3])),i==="tavern"&&t.push(We(.02,.02,.5,W.woodD,[-s/2-.25,.25+a*.8,r/2],[0,0,Math.PI/2]),Xe(.35,.28,.04,W.woodL,[-s/2-.42,.25+a*.65,r/2]),We(.3,.3,.5,W.wood,[s/2+.35,.3,.4],[Math.PI/2,0,0])),i==="herb")for(let h=0;h<6;h++)t.push(ze(.14,h%2?5941311:9099354,[-s/2-.25+h%3*.25,.14,r/2+.25+Math.floor(h/3)*.25],[1,.8,1],10));return i==="market"&&t.push(it(je(new Qi(.9,.5,4),15786176,{gradColor:W.red}),[s/2+.75,1.3,.4],[0,Math.PI/4,0]),We(.04,.04,1.1,W.woodD,[s/2+.75,.55,.4]),Xe(.9,.3,.6,W.wood,[s/2+.75,.4,.4]),ze(.12,W.red,[s/2+.6,.6,.4]),ze(.12,W.gold,[s/2+.85,.6,.45])),i==="chapel"&&t.push(Xe(.6,1.2+e*.3,.6,15918276,[0,.25+a+.4+e*.15,-r/2+.3]),Mt(.48,.8,n,[0,.25+a+1.45+e*.3,-r/2+.3],[0,Math.PI/4,0],4),ze(.1,W.gold,[0,.25+a+.9+e*.2,-r/2+.62])),i==="hall"&&t.push(We(.03,.03,1.2,W.woodD,[0,.25+a+1.2,0]),it(je(new Mn(.6,.38),W.robin),[.3,.25+a+1.6,0])),e>=3&&t.push(Xe(.6,.06,.4,W.gold,[0,.25+a+.02,r/2+.05])),Ct(t)}const Xn=22,wn=28,Dc={fight:{icon:"⚔️",name:"Kampf",color:"#e8e0d0"},elite:{icon:"💀",name:"Elite",color:"#ff7a5a"},treasure:{icon:"🗝️",name:"Schatz",color:"#ffd04a"},camp:{icon:"🔥",name:"Rast",color:"#ffae5a"},merchant:{icon:"🪙",name:"Händler",color:"#7fe0a0"},rescue:{icon:"⛓️",name:"Befreiung",color:"#9fd0ff"},boss:{icon:"👑",name:"Gisborne",color:"#ff4a4a"}};function Vg(i){return i>=7?"castle":i>=4?"road":"forest"}const Ic={};function Vo(i,e){return Ic[i]||(Ic[i]=e())}function Ya(i,e){return Math.sin(i*.37+e*.13)*.5+Math.sin(i*.11-e*.29+1.3)*.5}function Wg(i,e,t,n){const s=n.floor,r=n.path,a=Xn+36,o=wn+44,h=new Mn(a,o,92,112);h.rotateX(-Math.PI/2);const l=h.attributes.position,p=new Float32Array(l.count*3),m=new qe,f=new qe,u=(y,_)=>{let x=9;for(const E of t){const D=E.x1-E.x0,w=E.z1-E.z0,C=D*D+w*w||1;let R=((y-E.x0)*D+(_-E.z0)*w)/C;R=Math.max(0,Math.min(1,R)),x=Math.min(x,Math.hypot(y-(E.x0+R*D),_-(E.z0+R*w))-E.w-Ya(y*2,_*2)*.25)}return x};for(let y=0;y<l.count;y++){const _=l.getX(y),x=l.getZ(y),E=Ya(_,x)*.6+Ya(_*2.7+3,x*2.3)*.4,D=Math.abs(_)<Xn/2-.6&&Math.abs(x)<wn/2-.6;if(i==="castle"&&D){const C=Math.floor(_/1.2+100),R=Math.floor(x/1.2+100);m.set((C+R)%2?11843778:10659506),m.multiplyScalar(.94+(C*7+R*13)%5*.02),n.snow&&E>.2&&m.lerp(f.set(16777215),.6)}else m.set(s[1]).lerp(f.set(s[0]),.5+E*.5),E>.55&&m.lerp(f.set(s[2]),(E-.55)*2),E<-.45&&m.lerp(f.set(s[3]),(-.45-E)*2);const w=u(_,x);w<.5&&m.lerp(f.set(r[1]).lerp(new qe(r[2]),.5+E*.5),Math.min(1,(.5-w)*1.6)),D||l.setY(y,Math.max(0,(Math.abs(_)-Xn/2)*.04+(Math.abs(x)-wn/2)*.03)*(.5+E*.5)),p[y*3]=m.r,p[y*3+1]=m.g,p[y*3+2]=m.b}h.setAttribute("color",new Cn(p,3)),h.deleteAttribute("uv"),h.computeVertexNormals();const v=new vt(h,Yr({vertexColors:!0,color:12897460}));return v.receiveShadow=!0,v}class Xg{constructor(){this.items=new Map}add(e,t,n,s,r,a=0,o=1,h=!0){this.items.has(e)||this.items.set(e,{geo:Vo(e,t),list:[],shadow:h}),this.items.get(e).list.push([n,s,r,a,o])}build(e){const t=new Pt,n=new wi,s=new Fn,r=new V,a=new V;for(const[o,h]of this.items){const l=new Ui(h.geo,rn,h.list.length);h.list.forEach(([p,m,f,u,v],y)=>{s.set(0,u,0),n.setFromEuler(s),r.set(p,m,f),a.set(v,v,v),t.compose(r,n,a),l.setMatrixAt(y,t)}),l.castShadow=h.shadow,l.receiveShadow=!0,l.name=o,e.add(l),/^(decor|flowers|tuft|pebbles|wheat|leafpile|snowpile|icicle|mushroom)/.test(o)||Wi(l)}}}function Uc(i,e,t,n,s={}){const r=ii(t),a=n.id,o=Vg(e),h=new Rn,l=[],p=[],m=[],f=[],u=new Xg,v=Xn,y=wn,_={x:0,z:y/2-2},x=i==="boss"?0:e>=9?1:2+(r()<.35?1:0),E=[];for(let T=0;T<x;T++)E.push({x:(T-(x-1)/2)*7,z:-y/2+.6});const D=E.map(T=>({x0:_.x,z0:y/2+3,x1:T.x,z1:T.z-2,w:o==="road"?1.6:.9}));o==="road"&&D.push({x0:-v/2-3,z0:(r()-.5)*6,x1:v/2+3,z1:(r()-.5)*6,w:1.8}),i==="boss"&&D.push({x0:0,z0:y/2+3,x1:0,z1:-y/2,w:2.5}),h.add(Wg(o,r,D,n));const w=[{x:_.x,z:_.z,r:2.6},...E.map(T=>({x:T.x,z:T.z+1.2,r:2.4}))],C=(T,L,B)=>Math.abs(T)<v/2-B&&Math.abs(L)<y/2-B&&w.every(G=>Math.hypot(G.x-T,G.z-L)>G.r+B),R=(T,L,B)=>w.push({x:T,z:L,r:B}),N=(T,L=-y/2+2,B=y/2-2,G=60)=>{for(let I=0;I<G;I++){const $=(r()-.5)*(v-2*T-1),O=L+r()*(B-L);if(C($,O,T))return{x:$,z:O}}return null},b=o==="forest"?["oak","autumn","pine"]:o==="road"?["autumn","oak","pine"]:["pine","oak"],P=T=>`tree_${T}_${Math.floor(r()*2)}_${a}`,k=T=>()=>{const[,L,B]=T.split("_");return Fg(L,L.length*31+ +B*97|0,n)};if(o==="castle"){for(let T=-v/2-1;T<v/2+1;T+=2)E.some(B=>Math.abs(B.x-T-1)<1.6)||u.add("wall",()=>Jt("wall"),T,0,-y/2-.2,0,1);for(let T=-y/2;T<y/2;T+=2)u.add("wall",()=>Jt("wall"),-v/2-.4,0,T,-Math.PI/2,1),u.add("wall",()=>Jt("wall"),v/2+.4,0,T+2,Math.PI/2,1);for(const[T,L]of[[-v/2,-y/2],[v/2,-y/2],[-v/2,y/2-2],[v/2,y/2-2]])u.add("tower",()=>Jt("tower"),T,0,L,0,1);for(let T=0;T<14;T++){const L=`sbush_${T%3}_${a}`;u.add(L,()=>Br(T%3*13+5,!1,n),(r()-.5)*(v+8),0,y/2+1+r()*3,r()*6,1.2)}}else{const T=[];for(let L=-v/2-1;L<=v/2+1;L+=1.6)T.push([L,-y/2-.8-r()*1.5]),T.push([L,y/2+.8+r()*1.5]),T.push([L+.8,-y/2-3-r()*2]);for(let L=-y/2;L<=y/2;L+=1.6)T.push([-v/2-.8-r()*1.5,L]),T.push([v/2+.8+r()*1.5,L]),T.push([-v/2-3.2-r()*2,L+.8]),T.push([v/2+3.2+r()*2,L+.8]);for(let L=-v/2-10;L<=v/2+10;L+=2.3)for(let B=-y/2-9;B<=y/2+13;B+=2.3)Math.abs(L)<v/2+3.2&&B>-y/2-3.5&&B<y/2+3.2||T.push([L+(r()-.5)*1.4,B+(r()-.5)*1.4]);for(const[L,B]of T){if(E.some(I=>Math.abs(I.x-L)<2.2&&B<0)||Math.abs(L)<2.2&&B>0||o==="road"&&D[D.length-1]&&Math.abs(B-(D[D.length-1].z0+D[D.length-1].z1)/2)<1.8&&Math.abs(L)>v/2)continue;if(B>y/2-1){const I=`sbush_${Math.floor(r()*3)}_${a}`;u.add(I,()=>Br(+I.split("_")[1]*13+5,!1,n),L,0,B,r()*6,1.1+r()*.5);continue}const G=P(b[Math.floor(r()*b.length)]);u.add(G,k(G),L,0,B,r()*6,.9+r()*.4)}}l.push({kind:"box",x0:-v/2-5,z0:-y/2-5,x1:-v/2,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:v/2,z0:-y/2-5,x1:v/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-v/2-5,z0:y/2,x1:v/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-v/2-5,z0:-y/2-5,x1:v/2+5,z1:-y/2,arrows:!0,gateWall:!0});for(const T of E){const L=new vt(Vo("gate",()=>kg()),rn);L.castShadow=!0,L.receiveShadow=!0,Wi(L),L.position.set(T.x,0,T.z-.4),h.add(L);const B=new vt(Vo("bars",()=>Gg()),rn);B.position.set(T.x,0,T.z-.4),h.add(B),T.bars=B,T.mesh=L}const X=i==="boss"?6:9+Math.floor(r()*5);for(let T=0;T<X;T++){const L=r();if(o==="castle"&&L<.35){const B=N(.8);if(!B)continue;R(B.x,B.z,1.2);const G=r()<.5?"crate":"barrel";u.add(G,()=>Jt(G),B.x,0,B.z,r()*6,1),l.push({kind:"circle",x:B.x,z:B.z,r:.5,arrows:!0})}else if(L<.4){const B=N(.9);if(!B)continue;R(B.x,B.z,1.4);const G=P(b[Math.floor(r()*b.length)]);u.add(G,k(G),B.x,0,B.z,r()*6,.85+r()*.3),l.push({kind:"circle",x:B.x,z:B.z,r:.45,arrows:!0})}else if(L<.62){const B=r()<.4,G=N(B?1.1:.7);if(!G)continue;R(G.x,G.z,B?1.6:1.1);const I=Math.floor(r()*2),$=`rock_${B?1:0}_${I}_${a}`;u.add($,()=>zg(B?11+I:7+I*5,B,!!n.snow),G.x,0,G.z,r()*6,1),l.push({kind:"circle",x:G.x,z:G.z,r:B?.85:.5,arrows:!0})}else if(L<.74){const B=N(1.4);if(!B)continue;R(B.x,B.z,1.6);const G=r()<.5?0:Math.PI/2;u.add("log",()=>Og(),B.x,0,B.z,G,1);const I=G?.35:1.25,$=G?1.25:.35;l.push({kind:"box",x0:B.x-I,z0:B.z-$,x1:B.x+I,z1:B.z+$,arrows:!1,low:!0})}else{const B=N(1);if(!B)continue;R(B.x,B.z,1.3),u.add(`bush_${T%2}_${a}`,()=>Br(T%2?21:37,!0,n),B.x,0,B.z,r()*6,1),p.push({x:B.x,z:B.z,r:1})}}for(let T=0;T<3&&i!=="boss";T++){const L=N(1,-2,y/2-4);L&&(R(L.x,L.z,1.3),u.add(`bush_${T%2}_${a}`,()=>Br(T%2?21:37,!0,n),L.x,0,L.z,r()*6,1),p.push({x:L.x,z:L.z,r:1}))}if(o==="road"){for(let L=0;L<2;L++){const B=N(1.6,-y/2+4,4);B&&(R(B.x,B.z,2.2),u.add("tent",()=>Jt("tent"),B.x,0,B.z,(r()-.5)*.6,1),l.push({kind:"box",x0:B.x-1.3,z0:B.z-1,x1:B.x+1.3,z1:B.z+1,arrows:!0}))}const T=N(1.8,-y/2+4,2);T&&(R(T.x,T.z,2.2),u.add("wagon",()=>Jt("wagon"),T.x,0,T.z,Math.PI/2,1),l.push({kind:"box",x0:T.x-1.5,z0:T.z-.85,x1:T.x+1.5,z1:T.z+.85,arrows:!0}))}const F=o==="castle"?n.snow?["snowpile","pebbles"]:["pebbles","tuft"]:n.decor;for(let T=0;T<34;T++){const L=F[Math.floor(r()*F.length)],B=`decor_${L}_${T%3}`;L==="tuft"&&n.snow||u.add(B,()=>Bg(L,T%3+5),(r()-.5)*v,0,(r()-.5)*y,r()*6,1,!1)}if(o==="castle")for(let T=0;T<4;T++){const L=(T%2?1:-1)*(v/2-1.2),B=(T<2?-1:1)*y/4;u.add("banner",()=>Jt("banner"),L,0,B,0,1)}const H=[];if(i==="camp"){R(0,0,3),u.add("campfire",()=>Jt("campfire"),0,0,0,0,1),f.push({kind:"campfire",x:0,z:0});for(const[T,L]of[[-1.6,.8],[1.5,-.9]])u.add("stump",()=>Jt("stump"),T,0,L,0,1)}else if(i==="treasure")R(0,-2,2.5),f.push({kind:"chest",x:0,z:-2});else if(i==="merchant"){R(0,-3,4),u.add("tent",()=>Jt("tent"),0,0,-6,0,1),l.push({kind:"box",x0:-1.3,z0:-7,x1:1.3,z1:-5,arrows:!0});for(let T=0;T<3;T++)f.push({kind:"pedestal",x:(T-1)*2.6,z:-2.5,slot:T})}else if(i==="rescue"){const T={x:(r()-.5)*6,z:-y/2+6};R(T.x,T.z,2.5),u.add("pillory",()=>Jt("pillory"),T.x,0,T.z,0,1),f.push({kind:"prisoner",x:T.x,z:T.z+.5,companion:s.prisoner||null})}if(["fight","elite","rescue","treasure"].includes(i)){const T=e+n.diff*2.5;let L=(i==="treasure"?1.5:3)+T*1.1+(i==="elite"?4+T*.4:0);const G=[{k:"guard",c:1,min:1},{k:"crossbow",c:1.3,min:1},{k:"hound",c:.8,min:2},{k:"knight",c:2.6,min:4}].filter(O=>T>=O.min&&n.roster.includes(O.k)),I=o==="castle"?0:1+(r()<.4?1:0);for(let O=0;O<I;O++){const te=N(2,-y/2+3,-1);if(!te)continue;R(te.x,te.z,2.6),u.add("campfire",()=>Jt("campfire"),te.x,0,te.z,0,1),H.push(te);const me=2+Math.floor(r()*2);for(let Ce=0;Ce<me&&L>0;Ce++){const at=Ce/me*Math.PI*2+r(),st=G[Math.floor(r()*Math.min(G.length,2))];m.push({kind:st.k,x:te.x+Math.cos(at)*1.4,z:te.z+Math.sin(at)*1.4,mode:r()<.45?"sleep":"idle",face:Math.atan2(-Math.cos(at),-Math.sin(at))}),L-=st.c}}i==="elite"&&(m.push({kind:"knight",x:0,z:-y/2+5,mode:"idle",face:0,elite:!0}),L-=3);let $=0;for(;L>0&&$++<30;){const O=G[Math.floor(r()*G.length)],te=N(.6,-y/2+2.5,3);if(!te)break;const me=r()<.45,Ce={kind:O.k,x:te.x,z:te.z,mode:me?"patrol":"idle",face:(r()-.5)*2.4};if(me){const at=N(.6,-y/2+2.5,4);Ce.path=[{x:te.x,z:te.z},at||{x:-te.x,z:te.z}]}O.k==="hound"&&(Ce.mode="patrol",Ce.path=Ce.path||[{x:te.x,z:te.z},{x:te.x+3,z:te.z}]),m.push(Ce),L-=O.c}}return i==="boss"&&m.push({kind:"boss",boss:n.boss,x:0,z:-y/2+6,mode:"boss",face:0}),u.build(h),{type:i,depth:e,biome:o,group:h,colliders:l,bushes:p,spawns:m,special:f,gates:E,entry:_,camps:H}}const Vn=[{id:"spring",name:"Sherwood im Frühling",short:"Frühling",icon:"🌸",diff:0,boss:"warden",roster:["guard","crossbow","hound"],weather:"petals",sky:12576511,fog:14217471,sun:16774368,hemiSky:15267583,hemiGround:6986314,floor:[8376146,7126086,9624674,5941311],path:[12753512,11568212,13675128],leaves:[[5814344,8049242,4168250],[16169168,16767208,15241400]],pine:[3834967,4889188],decor:["flowers","flowers","tuft","tuft","mushroom"]},{id:"summer",name:"Königsstrasse im Sommer",short:"Sommer",icon:"☀️",diff:1,boss:"taxman",roster:["guard","crossbow","hound","knight"],weather:"pollen",sky:10475775,fog:15267032,sun:16773320,hemiSky:15792383,hemiGround:8034874,floor:[9095242,10277974,8042558,12109914],path:[13938810,12753512,14729354],leaves:[[4168250,5419075,3112755],[4890688,6470732,3050038]],pine:[3042890,3834967],decor:["tuft","wheat","wheat","flowers"]},{id:"autumn",name:"Herbstwald von Gisborne",short:"Herbst",icon:"🍂",diff:2,boss:"gisborne",roster:["guard","crossbow","hound","knight"],weather:"leaves",sky:15911056,fog:15782048,sun:16767136,hemiSky:16769208,hemiGround:8018474,floor:[10135626,9083454,12099658,13141578],path:[11568212,10253126,12751968],leaves:[[14715434,15905850,13127722],[14180394,15765552,11024930]],pine:[3042890,3832400],decor:["leafpile","leafpile","mushroom","tuft"]},{id:"winter",name:"Nottingham im Winter",short:"Winter",icon:"❄️",diff:3,boss:"sheriff",roster:["guard","crossbow","hound","knight"],weather:"snow",sky:13162732,fog:14674164,sun:15397631,hemiSky:15791871,hemiGround:9083048,floor:[15922938,15002868,16777215,14213870],path:[12109012,11056324,13161696],leaves:[[16054524,14543090,16777215],[15266040,16777215,13622506]],pine:[3038794,3829336],decor:["snowpile","pebbles","icicle"],snow:!0}],Rt={common:0,rare:1,epic:2,legendary:3},$g=[{name:"Gewöhnlich",color:"#cfd8dc"},{name:"Selten",color:"#4fc3ff"},{name:"Episch",color:"#c58bff"},{name:"Legendär",color:"#ffb52e"}],Yi=[{id:"training",name:"Übungsbogen",r:Rt.common,cost:0,wood:11039807,trail:16769184,desc:"Solide und ehrlich.",mod:()=>{}},{id:"short",name:"Kurzbogen",r:Rt.common,cost:40,wood:13144152,trail:16773312,desc:"Schneller schiessen, etwas weniger Schaden.",mod:i=>{i.fireInterval*=.78,i.dmg*=.85}},{id:"long",name:"Langbogen",r:Rt.common,cost:50,wood:8804654,trail:16769184,desc:"+40% Schaden und Reichweite, langsamer.",mod:i=>{i.dmg*=1.4,i.fireInterval*=1.25,i.range*=1.3}},{id:"yew",name:"Eibenbogen",r:Rt.common,cost:50,wood:8010274,trail:16765088,desc:"+10% kritische Treffer.",mod:i=>{i.crit+=.1}},{id:"hunter",name:"Jagdbogen",r:Rt.common,cost:60,wood:7030320,trail:16773328,desc:"Pfeile durchbohren 1 Gegner.",mod:i=>{i.pierce+=1}},{id:"willow",name:"Weidenbogen",r:Rt.common,cost:60,wood:12099680,trail:14745552,desc:"Schneller laufen und rollen.",mod:i=>{i.moveSpeed*=1.1,i.rollCd*=.85}},{id:"gold",name:"Goldbogen",r:Rt.common,cost:70,wood:15909952,trail:16769120,desc:"+60% Gold.",mod:i=>{i.goldMul+=.6}},{id:"twin",name:"Zwillingsbogen",r:Rt.rare,cost:110,wood:10119738,trail:16771232,desc:"2 Pfeile pro Schuss, je 80% Schaden.",mod:i=>{i.multishot+=1,i.dmg*=.8}},{id:"fan",name:"Fächerbogen",r:Rt.rare,cost:120,wood:11041354,trail:16774344,desc:"3 Pfeile im breiten Fächer, je 70% Schaden.",mod:i=>{i.multishot+=2,i.spread*=1.5,i.dmg*=.7}},{id:"flame",name:"Flammenbogen",r:Rt.rare,cost:120,wood:12073506,trail:16747066,desc:"Treffer entzünden.",mod:i=>{i.fire+=1}},{id:"frost",name:"Frostbogen",r:Rt.rare,cost:120,wood:9095408,trail:11069695,desc:"Treffer verlangsamen.",mod:i=>{i.frost+=1}},{id:"venom",name:"Giftbogen",r:Rt.rare,cost:120,wood:5933626,trail:10157930,desc:"Treffer vergiften.",mod:i=>{i.poison+=1}},{id:"storm",name:"Sturmbogen",r:Rt.rare,cost:140,wood:6978202,trail:13162751,desc:"Pfeile springen zu 1 weiteren Gegner.",mod:i=>{i.ricochet+=1}},{id:"thunder",name:"Donnerbogen",r:Rt.rare,cost:140,wood:5921386,trail:16771178,desc:"Treffer explodieren klein.",mod:i=>{i.blast+=1}},{id:"fairy",name:"Feenbogen",r:Rt.rare,cost:140,wood:15247584,trail:16759032,desc:"Pfeile suchen leicht ihr Ziel.",mod:i=>{i.homing+=1}},{id:"hummingbird",name:"Kolibribogen",r:Rt.rare,cost:150,wood:3848346,trail:9109464,desc:"Doppelt so schnell, 60% Schaden.",mod:i=>{i.fireInterval*=.55,i.dmg*=.62}},{id:"turn",name:"Wendebogen",r:Rt.rare,cost:130,wood:9071178,trail:16769200,desc:"Schiesst auch nach hinten.",mod:i=>{i.backShot+=1}},{id:"shadow",name:"Schattenbogen",r:Rt.epic,cost:220,wood:3813448,trail:10514687,desc:"Hinterhalt x5, Schattenrolle.",mod:i=>{i.sneakMul+=2,i.shadowRoll+=1}},{id:"blood",name:"Blutbogen",r:Rt.epic,cost:220,wood:9050666,trail:16730730,desc:"Alle 10 Kills ein Herz.",mod:i=>{i.killHeal+=1}},{id:"ballista",name:"Riesenbogen",r:Rt.epic,cost:240,wood:5913122,trail:16767136,desc:"Riesige Pfeile: x2.2 Schaden, durchbohren 2, langsam.",mod:i=>{i.dmg*=2.2,i.fireInterval*=1.7,i.pierce+=2,i.arrowScale=1.8}},{id:"moon",name:"Mondbogen",r:Rt.epic,cost:240,wood:13160688,trail:14739711,desc:"+15% Krit, Krits x3.",mod:i=>{i.crit+=.15,i.critMul+=1}},{id:"sun",name:"Sonnenbogen",r:Rt.epic,cost:260,wood:16758842,trail:16764992,desc:"Brennende Explosionen.",mod:i=>{i.fire+=1,i.blast+=1}},{id:"crystal",name:"Eiskristallbogen",r:Rt.epic,cost:260,wood:11067647,trail:14219519,desc:"Starker Frost, durchbohrt 1.",mod:i=>{i.frost+=2,i.pierce+=1}},{id:"thorn",name:"Dornenbogen",r:Rt.epic,cost:240,wood:4876842,trail:12124026,desc:"2 Giftpfeile pro Schuss.",mod:i=>{i.poison+=1,i.multishot+=1}},{id:"lucky",name:"Glücksbogen",r:Rt.epic,cost:220,wood:3844170,trail:9109386,desc:"Seltene Segen häufiger, +5% Krit.",mod:i=>{i.luck+=2,i.crit+=.05}},{id:"lake",name:"Bogen vom See",r:Rt.legendary,cost:420,wood:3836616,trail:8050943,desc:"Pfeile springen 2x und suchen ihr Ziel.",mod:i=>{i.ricochet+=2,i.homing+=1}},{id:"dragon",name:"Drachenbogen",r:Rt.legendary,cost:450,wood:11020826,trail:16738858,desc:"Feuer, Explosion, +20% Schaden.",mod:i=>{i.fire+=2,i.blast+=1,i.dmg*=1.2}},{id:"king",name:"Königsbogen",r:Rt.legendary,cost:450,wood:15909952,trail:16773258,desc:"+30% Schaden, 2 Pfeile, +10% Krit.",mod:i=>{i.dmg*=1.3,i.multishot+=1,i.crit+=.1}},{id:"heart",name:"Herz von Sherwood",r:Rt.legendary,cost:400,wood:3115578,trail:9109402,desc:"+2 Herzen, heilt nach jedem Raum.",mod:i=>{i.maxHp+=2,i.healOnClear+=1}},{id:"master",name:"Robins Meisterbogen",r:Rt.legendary,cost:0,unlock:"winter",wood:3107878,trail:16773280,desc:"Nur für Helden: alles ein bisschen besser.",mod:i=>{i.dmg*=1.5,i.multishot+=1,i.pierce+=1,i.homing+=1}}],xi=[{id:"john",name:"Little John",icon:"🪵",desc:"Schlägt mit dem Stab zu und wirft Gegner zurück.",unlock:"rescue",cost:0},{id:"marian",name:"Prinzessin Marian",icon:"👑",desc:"Schiesst gezielt und markiert Gegner (+30% Schaden).",unlock:"rescue",cost:150},{id:"hamster",name:"Hugo der Hamster",icon:"🐹",desc:"War einmal ein Drache. Speit immer noch Feuer!",unlock:"rescue",cost:180},{id:"tuck",name:"Bruder Tuck",icon:"🍺",desc:"Heilt dich langsam und nach jedem Raum.",unlock:"rescue",cost:140},{id:"wolf",name:"Grauzahn",icon:"🐺",desc:"Treuer Wolf: schnell, beisst und lenkt ab.",unlock:"rescue",cost:160}],Nc={warden:{name:"Wildhüter Grimwald",hp:70,speed:2.8,attacks:["combo","spear","summonHounds","dash"],scale:1.5},taxman:{name:"Steuereintreiber Fettwanst",hp:95,speed:2.1,attacks:["coinbombs","combo","summonGuards","volley"],scale:1.7},gisborne:{name:"Sir Guy von Gisborne",hp:130,speed:2.9,attacks:["combo","dash","volley","summonGuards"],scale:1.7},sheriff:{name:"Der Sheriff von Nottingham",hp:170,speed:2.6,attacks:["volley","coinbombs","dash","summonKnights","combo"],scale:1.6}},Wo={common:{name:"Gewöhnlich",color:"#cfd8dc",weight:70},rare:{name:"Selten",color:"#4fc3ff",weight:25},legendary:{name:"Legendär",color:"#ffb52e",weight:5}},qg=()=>({dmg:1,fireInterval:.32,arrowSpeed:19,range:.62,multishot:0,spread:.16,pierce:0,ricochet:0,fire:0,frost:0,poison:0,blast:0,crit:.05,critMul:2,homing:0,backShot:0,arrowRain:0,arrowScale:1,shadowRoll:0,moveSpeed:5.2,rollCd:.9,maxHp:5,healOnClear:0,killHeal:0,goldMul:1,magnet:1.6,smokeCd:14,smokeDmg:0,sneakMul:3,thorns:0,luck:0,compLevel:1,heartDrop:.07,execute:0,firstShot:0,spark:0,rollNova:0,bushHeal:0,momentum:0,shield:0,detectMul:1,bounty:0,overdraw:0,revive:0,smokeRoll:0,frenzy:0}),ct=(i,e,t,n,s,r,a)=>({id:i,name:e,icon:t,rarity:n,max:s,desc:r,apply:a}),la=[ct("split","Splitterpfeil","🏹","common",4,i=>`+${i} Pfeil${i>1?"e":""} im Fächer`,(i,e)=>{i.multishot+=e}),ct("sharp","Scharfe Spitzen","🗡️","common",5,i=>`+${25*i}% Schaden`,(i,e)=>{i.dmg*=1+.25*e}),ct("quick","Schnellzug","⚡","common",5,i=>`${18*i}% schneller schiessen`,(i,e)=>{i.fireInterval*=Math.pow(.82,e)}),ct("pierce","Durchschuss","➶","common",3,i=>`Pfeile durchbohren ${i} Gegner`,(i,e)=>{i.pierce+=e}),ct("range","Weitschuss","🎯","common",3,i=>`+${20*i}% Reichweite und Pfeiltempo`,(i,e)=>{i.range*=1+.2*e,i.arrowSpeed*=1+.1*e}),ct("luck","Glücksfeder","🍀","common",3,i=>`+${8*i}% kritische Treffer`,(i,e)=>{i.crit+=.08*e}),ct("giant","Riesenpfeile","🪵","common",2,i=>`Grössere Pfeile, +${20*i}% Schaden`,(i,e)=>{i.arrowScale*=1+.35*e,i.dmg*=1+.2*e}),ct("first","Erster Pfeil","1️⃣","common",2,i=>`Erster Schuss im Raum: x${2+i} Schaden`,(i,e)=>{i.firstShot+=e}),ct("fire","Feuerpfeile","🔥","rare",3,i=>`Treffer entzünden (${i+1} Schaden/s)`,(i,e)=>{i.fire+=e}),ct("frost","Eispfeile","❄️","rare",3,i=>`Treffer verlangsamen um ${25+15*i}%`,(i,e)=>{i.frost+=e}),ct("poison","Giftpfeile","☠️","rare",3,i=>`Gift stapelt sich (${i} pro Treffer)`,(i,e)=>{i.poison+=e}),ct("ricochet","Abpraller","↯","rare",3,i=>`Pfeile springen zu ${i} weiteren Gegner${i>1?"n":""}`,(i,e)=>{i.ricochet+=e}),ct("blast","Sprengspitzen","💥","rare",3,i=>`Treffer explodieren (Radius ${(1+.4*i).toFixed(1)} m)`,(i,e)=>{i.blast+=e}),ct("hawk","Falkenauge","🦅","rare",2,i=>i>1?"Pfeile suchen stark ihr Ziel":"Pfeile suchen leicht ihr Ziel",(i,e)=>{i.homing+=e}),ct("back","Rückendeckung","🔙","rare",2,i=>`Schiesst auch ${i} Pfeil${i>1?"e":""} nach hinten`,(i,e)=>{i.backShot+=e}),ct("overdraw","Volle Spannung","🎻","rare",2,i=>`Je weiter der Pfeil fliegt, desto härter (bis +${60*i}%)`,(i,e)=>{i.overdraw+=e}),ct("execute","Gnadenstoss","⚰️","rare",2,i=>`Gegner unter ${12+8*i}% Leben sterben sofort`,(i,e)=>{i.execute=.12+.08*e}),ct("momentum","Jagdfieber","🐗","rare",2,i=>`Jeder Kill: +${4*i}% Feuerrate im Raum (max 10x)`,(i,e)=>{i.momentum+=e}),ct("rain","Pfeilregen","☔","legendary",3,i=>`Alle ${5-i}s regnet es Pfeile auf Gegner`,(i,e)=>{i.arrowRain+=e}),ct("spark","Funkenpfeile","🌩️","legendary",2,i=>`${15*i}% Chance: Blitz springt auf 3 Gegner`,(i,e)=>{i.spark+=e}),ct("feet","Flinke Füsse","👢","common",3,i=>`+${12*i}% Lauftempo`,(i,e)=>{i.moveSpeed*=1+.12*e}),ct("roll","Ausweichmeister","🌀","common",3,i=>`Rolle ${25*i}% schneller bereit`,(i,e)=>{i.rollCd*=Math.pow(.75,e)}),ct("hide","Dicke Haut","❤️","common",4,()=>"+1 Herz (und geheilt)",(i,e)=>{i.maxHp+=e}),ct("herbs","Kräuterkunde","🌿","common",3,i=>`Gegner lassen ${i*6}% öfter Herzen fallen`,(i,e)=>{i.heartDrop+=.06*e}),ct("thorns","Dornenrüstung","🌵","rare",2,i=>`Wer dich trifft, nimmt ${3*i} Schaden`,(i,e)=>{i.thorns+=3*e}),ct("shield","Lederschild","🛡️","rare",2,i=>`Blockt ${i} Treffer pro Raum`,(i,e)=>{i.shield+=e}),ct("rollnova","Rollschuss","✴️","rare",2,i=>`Nach der Rolle: ${4+i*2} Pfeile im Kreis`,(i,e)=>{i.rollNova+=e}),ct("frenzy","Berserker","😤","rare",1,()=>"Mit 2 Herzen oder weniger: +50% Schaden und Tempo",i=>{i.frenzy=1}),ct("vamp","Blutfeder","🩸","legendary",2,i=>`Alle ${14-i*4} Kills ein Herz zurück`,(i,e)=>{i.killHeal+=e}),ct("phoenix","Phönixfeder","🪶","legendary",1,()=>"Einmal im Raubzug mit 3 Herzen wieder aufstehen",i=>{i.revive+=1}),ct("quiet","Leise Sohlen","🤫","common",3,i=>`Wachen bemerken dich ${20*i}% langsamer`,(i,e)=>{i.detectMul*=Math.pow(.8,e)}),ct("shadow","Schattenrolle","🌑","rare",2,i=>`Nach der Rolle ${i}s unsichtbar, nächster Schuss kritisch`,(i,e)=>{i.shadowRoll+=e}),ct("smoke","Rauchmeister","💨","rare",2,i=>`Rauchbombe ${30*i}% schneller, Rauch vergiftet`,(i,e)=>{i.smokeCd*=Math.pow(.7,e),i.smokeDmg+=e}),ct("smokeroll","Rauchrolle","🌫️","rare",1,()=>"Jede Rolle hinterlässt eine kleine Rauchwolke",i=>{i.smokeRoll=1}),ct("bushheal","Waldgeist","🌳","rare",1,()=>"Im Busch versteckt heilst du langsam",i=>{i.bushHeal=1}),ct("ambush","Meuchelmeister","🗝️","rare",2,i=>`Hinterhalt-Schaden +${i*2}x`,(i,e)=>{i.sneakMul+=2*e}),ct("greed","Goldgier","💰","common",3,i=>`+${50*i}% Gold, grösserer Magnet`,(i,e)=>{i.goldMul+=.5*e,i.magnet+=1.2*e}),ct("bounty","Kopfgeld","📜","common",3,i=>`+${2*i} Gold pro besiegter Wache`,(i,e)=>{i.bounty+=2*e}),ct("buddy","Kameradschaft","🤝","common",4,i=>`Dein Begleiter wird stärker (Stufe ${i+1})`,(i,e)=>{i.compLevel+=e})];function Yg(i,e,t){const n=qg();n.maxHp+=(e==null?void 0:e.hearts)||0,n.smokeCd*=Math.pow(.85,(e==null?void 0:e.smoke)||0),n.luck+=(e==null?void 0:e.luck)||0,n.dmg*=1+.1*((e==null?void 0:e.smith)||0),n.compLevel+=(e==null?void 0:e.comrade)||0,(Yi.find(r=>r.id===t)||Yi[0]).mod(n);for(const r of la){const a=i[r.id]||0;a&&r.apply(n,a)}return n}function kr(i,e,t,{minRarity:n="common",luck:s=0}={}){const r=["common","rare","legendary"],a=la.filter(h=>(i[h.id]||0)<h.max&&r.indexOf(h.rarity)>=r.indexOf(n)),o=[];for(;o.length<e&&a.length;){const h=a.map(m=>Wo[m.rarity].weight*(m.rarity==="common"?1:1+s*.45)*(i[m.id]?1.3:1));let l=t()*h.reduce((m,f)=>m+f,0),p=0;for(;p<a.length&&(l-=h[p],!(l<=0));p++);o.push(a.splice(Math.min(p,a.length-1),1)[0])}return o}const Eh=[{id:"herb",name:"Kräuterhütte",icon:"🌿",desc:"Die Kräuterfrau macht dich zäher."},{id:"smith",name:"Schmiede",icon:"⚒️",desc:"Neue Bögen und schärfere Pfeile."},{id:"tavern",name:"Taverne",icon:"🍺",desc:"Gerüchte über gefangene Gefährten – mehr Glück, unterwegs einen Begleiter zu finden."},{id:"market",name:"Marktplatz",icon:"🪙",desc:"Händler und Startgold."},{id:"chapel",name:"Kapelle",icon:"🔔",desc:"Segen und Glück für den Raubzug."}],Xo=[{id:"hearts",b:"herb",name:"Heilkräuter",desc:"+1 Herz zu Beginn",max:4,cost:i=>[40,90,160,260][i]},{id:"phoenix",b:"herb",name:"Lebenselixier",desc:"Einmal pro Raubzug mit 3 Herzen wieder aufstehen",max:1,cost:()=>350},{id:"smithy",b:"smith",name:"Schmiede ausbauen",desc:"Schaltet seltenere Bögen zum Kauf frei (Selten, Episch, Legendär)",max:3,cost:i=>[60,180,400][i]},{id:"smith",b:"smith",name:"Bogenschmied",desc:"+10% Schaden mit jedem Bogen",max:5,cost:i=>[50,100,170,260,380][i]},{id:"smoke",b:"smith",name:"Rauchbomben-Werkstatt",desc:"Rauchbombe 15% schneller bereit",max:2,cost:i=>[50,110][i]},{id:"tavern",b:"tavern",name:"Gerüchteküche",desc:"Befreiungs-Räume mit Begleitern tauchen öfter auf",max:3,cost:i=>[90,180,320][i]},{id:"comrade",b:"tavern",name:"Festmahl",desc:"Begleiter starten eine Stufe höher",max:3,cost:i=>[80,170,300][i]},{id:"gold",b:"market",name:"Kriegskasse",desc:"+30 Gold zu Beginn jedes Raubzugs",max:3,cost:i=>[30,70,120][i]},{id:"discount",b:"market",name:"Freund der Händler",desc:"Händler 15% günstiger",max:2,cost:i=>[60,140][i]},{id:"start",b:"chapel",name:"Segen des Paters",desc:"Beginne mit einem zufälligen Segen",max:3,cost:i=>[60,140,260][i]},{id:"luck",b:"chapel",name:"Glocke des Glücks",desc:"Seltene Segen häufiger",max:3,cost:i=>[70,160,300][i]},{id:"reroll",b:"chapel",name:"Zweite Wahl",desc:"Segen-Auswahl einmal mehr pro Raubzug neu würfeln",max:3,cost:i=>[80,170,290][i]}];function Kg(i,e){const t={move:{x:0,y:0},aim:{x:0,y:0},aiming:!1,firing:!1,roll:!1,smoke:!1,touch:!1,sneak:!1,mouse:{x:0,y:0,down:!1,active:!1}},n=new Set,s={},r=document.getElementById("sticks"),a=56;function o(m,f,u){const v=document.createElement("div");return v.className="stick "+m,v.innerHTML='<div class="knob"></div>',v.style.left=f+"px",v.style.top=u+"px",r.appendChild(v),v}function h(m){var f,u;return(u=(f=m.target)==null?void 0:f.closest)==null?void 0:u.call(f,".btn, .ui-block, button, .blabel, .vchip, #screen")}window.addEventListener("touchstart",m=>{t.touch=!0,document.body.classList.add("touch");const f=e.blocking()||document.getElementById("screen").classList.contains("pass");let u=!1;for(const v of m.changedTouches){if(h(v)){u=!0;continue}if(f)continue;const y=v.clientX<window.innerWidth*.5?"move":"aim";Object.values(s).some(_=>_.kind===y)||(s[v.identifier]={kind:y,ox:v.clientX,oy:v.clientY,x:0,y:0,el:o(y,v.clientX,v.clientY)})}!f&&!u&&m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",m=>{for(const f of m.changedTouches){const u=s[f.identifier];if(!u)continue;let v=f.clientX-u.ox,y=f.clientY-u.oy;const _=Math.hypot(v,y);_>a&&(u.ox+=v/_*(_-a),u.oy+=y/_*(_-a),u.el.style.left=u.ox+"px",u.el.style.top=u.oy+"px",v=f.clientX-u.ox,y=f.clientY-u.oy),u.x=v/a,u.y=y/a,u.el.firstChild.style.transform=`translate(${v}px, ${y}px)`}e.blocking()||m.preventDefault()},{passive:!1});const l=m=>{for(const f of m.changedTouches){const u=s[f.identifier];u&&(u.el.remove(),delete s[f.identifier])}};window.addEventListener("touchend",l),window.addEventListener("touchcancel",l);const p=(m,f)=>{const u=document.getElementById(m);if(!u)return;const v=_=>{_.preventDefault(),_.stopPropagation(),t[f]=!0,u.classList.add("down")},y=()=>u.classList.remove("down");u.addEventListener("touchstart",v,{passive:!1}),u.addEventListener("mousedown",v),u.addEventListener("touchend",y),u.addEventListener("mouseup",y)};return p("btn-roll","roll"),p("btn-smoke","smoke"),window.addEventListener("keydown",m=>{n.add(m.code),(m.code==="Space"||m.code==="ShiftLeft")&&(t.roll=!0),(m.code==="KeyQ"||m.code==="KeyE")&&(t.smoke=!0)}),window.addEventListener("keyup",m=>n.delete(m.code)),i.addEventListener("mousemove",m=>{t.mouse.x=m.clientX,t.mouse.y=m.clientY,t.mouse.active=!0}),i.addEventListener("mousedown",m=>{m.button===0&&(t.mouse.down=!0),t.mouse.active=!0}),window.addEventListener("mouseup",()=>{t.mouse.down=!1}),window.addEventListener("blur",()=>{n.clear(),t.mouse.down=!1}),t.update=m=>{let f=0,u=0;(n.has("KeyA")||n.has("ArrowLeft"))&&(f-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(f+=1),(n.has("KeyW")||n.has("ArrowUp"))&&(u-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(u+=1),t.aiming=!1,t.firing=!1,t.aim.x=0,t.aim.y=0;let v=!1;for(const _ of Object.values(s))if(_.kind==="move"&&(f=_.x,u=_.y,v=!0),_.kind==="aim"){const x=Math.hypot(_.x,_.y);x>.25&&(t.aim.x=_.x/x,t.aim.y=_.y/x,t.aiming=!0,t.firing=!0)}const y=Math.hypot(f,u);if(y>1&&(f/=y,u/=y),v&&y<.18&&(f=0,u=0),t.move.x=f,t.move.y=u,t.sneak=v?y>.18&&y<.62:n.has("KeyC")||n.has("ControlLeft"),!t.touch&&t.mouse.active&&m){const _=t.mouse.x-m.x,x=t.mouse.y-m.y,E=Math.hypot(_,x)||1;t.aim.x=_/E,t.aim.y=x/E,t.aiming=!0,t.firing=t.mouse.down}},t.consume=m=>{const f=t[m];return t[m]=!1,f},t.clearSticks=()=>{for(const[m,f]of Object.entries(s))f.el.remove(),delete s[m]},t}const Ht=i=>document.getElementById(i),qt=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Zg(){const i=Ht("screen"),e=Ht("hud"),t=Ht("labels");let n=!1,s=0,r=0;function a(F,H=!0){i.classList.remove("pass"),i.innerHTML=F,i.classList.toggle("dim",H),n=!!F}function o(){i.classList.remove("pass"),i.innerHTML="",n=!1}const h=[];function l(F,H){const T=h.pop()||document.createElement("div");return T.className="lbl "+F,T.innerHTML=H,T.style.opacity="1",t.appendChild(T),T}function p(F){F.remove(),h.length<60&&h.push(F)}function m(F,H,T=0){const L=Ht("hearts");let B="";for(let G=0;G<H;G++)B+=`<div class="heart${G<F?"":" empty"}"></div>`;for(let G=0;G<T;G++)B+='<div class="heart" style="background:#9fc8ff"></div>';L.dataset.v!==B&&(L.innerHTML=B,L.dataset.v=B)}function f(F){const H=Ht("gold"),T=String(Math.floor(F));H.textContent!==T&&(H.textContent=T)}function u(F,H){Ht("room-name").textContent=F,Ht("room-sub").textContent=H}function v(F){const H=la.filter(L=>F[L.id]).map(L=>`<div class="boon" style="--c:${Wo[L.rarity].color}" title="${qt(L.name)}">${L.icon}${F[L.id]>1?`<b>${F[L.id]}</b>`:""}</div>`).join(""),T=Ht("boons");T.dataset.v!==H&&(T.innerHTML=H,T.dataset.v=H)}function y(F,H){const T=document.querySelector(`#${F} .cd`);T&&(T.style.transform=`scaleY(${Math.max(0,Math.min(1,H))})`)}function _(F,H){const T=Ht("boss-bar");if(H==null){T.classList.add("hidden");return}T.classList.remove("hidden"),T.querySelector(".name").textContent=F,T.querySelector(".fill").style.width=Math.max(0,H*100)+"%"}function x(F,H=1.8){const T=Ht("toast");T.innerHTML=F,T.classList.add("show"),s=H}function E(F,H=3){const T=Ht("hint");T.textContent=F,T.classList.add("show"),r=H}function D(F){s>0&&(s-=F)<=0&&Ht("toast").classList.remove("show"),r>0&&(r-=F)<=0&&Ht("hint").classList.remove("show")}function w(F){e.classList.add("hidden"),a(`<div class="panel">
      <h1 class="logo">SHERWOOD<br/><span style="font-size:.52em;color:#9fe07a">SURVIVAL</span></h1>
      <div class="tag">Bestiehl die Reichen · bring das Gold ins Dorf · bau Sherwood wieder auf</div>
      <div class="btns"><button class="big" id="b-play">Spielen</button></div>
      <div class="howto">Linker Daumen: laufen · Rechter Daumen: zielen und schiessen<br/>🌀 Rolle · 💨 Rauchbombe · Busch = Versteck · Unbemerkt treffen = Hinterhalt<br/>Am PC: WASD, Maus, Leertaste, Q</div>
    </div>`,!1),Ht("b-play").onclick=F}function C(F,H){return H==="map"?`<div class="meta-list">${Vn.map((T,L)=>{var $;const B=F.maps.includes(T.id),G=F.beaten[T.id],I={warden:"Wildhüter Grimwald",taxman:"Steuereintreiber Fettwanst",gisborne:"Sir Guy von Gisborne",sheriff:"Der Sheriff von Nottingham"}[T.boss];return`<div class="meta" style="${F.map===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${qt(T.name)} ${G?"✅":""}</div><div class="d">${B?`Boss: ${qt(I)} · Stufe ${L+1}`:`Besiege den Boss von „${qt(($=Vn[L-1])==null?void 0:$.short)}“`}</div>
          <button data-map="${T.id}" ${B?"":"disabled"}>${F.map===T.id?"Gewählt":B?"Wählen":"🔒"}</button></div>`}).join("")}</div>`:H==="bow"?`<div class="meta-list">${Yi.map(T=>{const L=F.bows.includes(T.id),B=$g[T.r].color,G=(F.meta.smithy||0)>=T.r,I=T.unlock==="winter"?"Sheriff besiegen":G?`${T.cost} 🪙`:`Schmiede ${T.r}`;return`<div class="meta" style="border-color:${F.bow===T.id?"var(--gold)":B+"55"}"><div class="n"><span style="color:${B}">●</span> ${qt(T.name)}</div><div class="d">${qt(T.desc)}</div>
          <button data-bow="${T.id}" ${L||T.unlock!=="winter"&&G&&F.ruhm>=T.cost?"":"disabled"}>${F.bow===T.id?"Gewählt":L?"Wählen":I}</button></div>`}).join("")}</div>`:H==="comp"?`<div class="meta-list">${xi.map(T=>{const L=F.companions.includes(T.id);return`<div class="meta" style="${L?"":"opacity:.6"}"><div class="n">${L?T.icon+" "+qt(T.name):"❔ Unbekannt"}</div><div class="d">${L?qt(T.desc):"Noch nie getroffen. Vielleicht wartet er gefangen in einem Befreiungs-Raum …"}</div></div>`}).join("")}</div>`:`<div class="meta-list">${Xo.filter(T=>T.b===H).map(T=>{const L=F.meta[T.id]||0,B=L>=T.max,G=B?0:T.cost(L);return`<div class="meta"><div class="n">${qt(T.name)} <span class="pips">${"●".repeat(L)}${"○".repeat(T.max-L)}</span></div><div class="d">${qt(T.desc)}</div>
        <button data-up="${T.id}" ${B||F.ruhm<G?"disabled":""}>${B?"Fertig":`${G} 🪙`}</button></div>`}).join("")}</div>`}function R(F,H){e.classList.add("hidden");const T=Yi.find(B=>B.id===F.bow);xi.find(B=>B.id===F.companion);const L=Vn.find(B=>B.id===F.map);n=!1,i.classList.remove("dim"),i.classList.add("pass"),i.innerHTML=`<div class="vtop"><div class="vgold"><span>${F.ruhm}</span> Gold im Dorf</div><div class="vsub">Tippe auf ein Haus, um es auszubauen</div></div>
      <div class="vbottom"><button class="vchip" id="v-map">${L.icon} ${qt(L.short)}</button><button class="vchip" id="v-bow">🏹 ${qt(T.name)}</button>
      <button class="big" id="v-go">Raubzug starten</button></div>`,Ht("v-go").onclick=H.go,Ht("v-map").onclick=()=>H.open("map"),Ht("v-bow").onclick=()=>H.open("smith")}function N(F,H,T){const L=Eh.find(I=>I.id===H),B=H==="map"?"🗺️ Wegweiser":`${L.icon} ${L.name}`;let G="";H==="map"?G='<div class="tag">Wähle die Karte für den nächsten Raubzug</div>'+C(F,"map"):(G=C(F,H),H==="smith"&&(G+='<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">🏹 Bögen</h3>'+C(F,"bow")),H==="tavern"&&(G+=`<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">📖 Begleiter-Buch (${F.companions.length}/${xi.length})</h3><div class="tag" style="text-align:left">Begleiter findest du nur mit Glück unterwegs – befreie sie in einem Befreiungs-Raum. Sie helfen dir dann für den Rest des Raubzugs.</div>`+C(F,"comp"))),i.classList.remove("pass"),n=!0,i.innerHTML=`<div class="sheet ui-block"><div class="sheet-head"><h2 class="title">${B}</h2><div class="vgold small"><span>${F.ruhm}</span> Gold</div><button class="xbtn" id="s-x">✕</button></div>${L?`<div class="tag" style="margin:2px 0 6px">${qt(L.desc||"")}</div>`:""}<div class="sheet-body">${G}</div></div>`,i.classList.add("dim"),Ht("s-x").onclick=T.close,i.querySelectorAll("[data-map]").forEach(I=>I.onclick=()=>T.map(I.dataset.map)),i.querySelectorAll("[data-bow]").forEach(I=>I.onclick=()=>T.bow(I.dataset.bow)),i.querySelectorAll("[data-comp]").forEach(I=>I.onclick=()=>T.comp(I.dataset.comp)),i.querySelectorAll("[data-up]").forEach(I=>I.onclick=()=>T.up(I.dataset.up))}function b(F,H,T,L,B){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${qt(F)}</h2>
      <div class="cards">${H.map((G,I)=>{const $=(T[G.id]||0)+1,O=Wo[G.rarity];return`<div class="card" data-i="${I}" style="--c:${O.color}"><div class="ic">${G.icon}</div><div class="nm">${qt(G.name)}</div><div class="rr">${O.name}</div><div class="ds">${qt(G.desc($))}</div><div class="lv">${$>1?`Stufe ${$}`:"Neu"}</div></div>`}).join("")}</div>
      ${B?`<button class="big ghost" id="b-reroll" style="margin-top:8px">🎲 Neu würfeln (${B.left})</button>`:""}</div>`),i.querySelectorAll(".card").forEach(G=>G.onclick=()=>L(H[+G.dataset.i])),B&&(Ht("b-reroll").onclick=B.fn)}function P(F,H,T){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${qt(F)}</h2><div class="tag">${qt(H)}</div>
      <div class="btns">${T.map((L,B)=>`<button class="big ${L.alt?"alt":""}" data-i="${B}" ${L.disabled?'disabled style="opacity:.5"':""}>${qt(L.label)}</button>`).join("")}</div></div>`),i.querySelectorAll("[data-i]").forEach(L=>L.onclick=()=>T[+L.dataset.i].fn())}function k(F,H,T){e.classList.add("hidden"),a(`<div class="panel"><h1 class="logo" style="font-size:clamp(40px,11vw,72px)">${F?"SIEG!":"GEFANGEN"}</h1>
      <div class="tag">${qt(H.msg)}</div>
      <div class="stat-row"><div><span>${H.rooms}</span>Räume</div><div><span>${H.kills}</span>Wachen</div><div><span>${H.sneak}</span>Hinterhalte</div><div><span>+${H.ruhm}</span>Gold fürs Dorf</div></div>
      ${H.unlocks.length?`<div class="tag" style="color:var(--gold)">${H.unlocks.map(qt).join("<br/>")}</div>`:""}
      <div class="btns"><button class="big" id="b-done">Gold ans Dorf verteilen</button></div></div>`),Ht("b-done").onclick=T}function X(F){a(`<div class="panel"><h2 class="title" style="font-size:34px;margin:0 0 16px">Pause</h2><div class="btns">
      <button class="big" id="b-res">Weiter</button><button class="big ghost" id="b-mute">${F.muted()?"🔇 Ton aus":"🔊 Ton an"}</button>
      <button class="big ghost" id="b-quit">Raubzug aufgeben</button></div>
      <div class="howto">${F.info}</div></div>`),Ht("b-res").onclick=F.resume,Ht("b-mute").onclick=()=>{F.toggleMute(),X(F)},Ht("b-quit").onclick=F.quit}return{show:a,close:o,blocking:()=>n,label:l,freeLabel:p,setHearts:m,setGold:f,setRoom:u,setBoons:v,setCooldown:y,setBoss:_,toast:x,hint:E,tick:D,title:w,village:R,sheet:N,cards:b,choice:P,results:k,pause:X,hud:e}}let Ot=null,Xi=null,Kr=null,Mi=null,ur=!1;try{ur=localStorage.getItem("sherwood2.muted")==="1"}catch{}function Ms(){if(Ot){Ot.state==="suspended"&&Ot.resume();return}const i=window.AudioContext||window.webkitAudioContext;i&&(Ot=new i,Xi=Ot.createGain(),Xi.gain.value=ur?0:.8,Xi.connect(Ot.destination),Mi=Ot.createGain(),Mi.gain.value=.7,Mi.connect(Xi),Kr=Ot.createGain(),Kr.gain.value=.16,Kr.connect(Xi),jg())}function Jg(i){ur=i;try{localStorage.setItem("sherwood2.muted",i?"1":"0")}catch{}Xi&&(Xi.gain.value=i?0:.8)}function Fc(){return ur}let Gr=null;function Qg(){if(!Gr){Gr=Ot.createBuffer(1,Ot.sampleRate*.5,Ot.sampleRate);const e=Gr.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}const i=Ot.createBufferSource();return i.buffer=Gr,i}function wh(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(s,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+n)}function Zt(i,e,t,n,s,r=Mi,a=0){const o=Ot.currentTime+a,h=Ot.createOscillator(),l=Ot.createGain();h.type=i,h.frequency.setValueAtTime(e,o),t&&h.frequency.exponentialRampToValueAtTime(t,o+n),wh(l,o,.005,n,s),h.connect(l),l.connect(r),h.start(o),h.stop(o+n+.05)}function ei(i,e,t=2e3,n=1,s=0){const r=Ot.currentTime+s,a=Qg(),o=Ot.createBiquadFilter();o.type="bandpass",o.frequency.value=t,o.Q.value=n;const h=Ot.createGain();wh(h,r,.005,i,e),a.connect(o),o.connect(h),h.connect(Mi),a.start(r),a.stop(r+i+.05)}let zc=0;function mt(i){if(!(!Ot||ur))switch(i){case"shoot":{if(Ot.currentTime-zc<.05)return;zc=Ot.currentTime,Zt("triangle",420+Math.random()*60,180,.12,.25),ei(.08,.12,3e3,2);break}case"hit":Zt("square",200,80,.08,.15),ei(.06,.2,900,1);break;case"crit":Zt("square",600,1200,.1,.12),Zt("triangle",300,90,.15,.25);break;case"block":Zt("square",1400,900,.06,.12),ei(.05,.15,5e3,3);break;case"death":Zt("sawtooth",240,60,.3,.15),ei(.25,.15,600,.7);break;case"hurt":Zt("sawtooth",160,70,.25,.3),ei(.2,.25,400,.6);break;case"roll":ei(.22,.2,700,.5);break;case"coin":Zt("square",1320,0,.06,.08),Zt("square",1760,0,.1,.08,Mi,.05);break;case"heart":Zt("sine",660,990,.2,.2);break;case"alert":Zt("square",880,0,.08,.12),Zt("square",1175,0,.12,.12,Mi,.08);break;case"suspect":Zt("sine",500,700,.15,.1);break;case"bolt":Zt("square",300,150,.1,.12),ei(.08,.15,1500,2);break;case"smoke":ei(.6,.3,400,.4);break;case"boom":Zt("sawtooth",120,40,.35,.3),ei(.4,.3,300,.5);break;case"gate":Zt("triangle",220,330,.4,.2),Zt("triangle",330,440,.4,.15,Mi,.15);break;case"pick":[523,659,784,1046].forEach((e,t)=>Zt("triangle",e,0,.18,.15,Mi,t*.07));break;case"swing":ei(.15,.2,1200,.8);break;case"sneak":Zt("triangle",1046,523,.25,.18);break}}function Oc(i,e,t,n){const s=Ot.createOscillator(),r=Ot.createGain(),a=Ot.createBiquadFilter();s.type="triangle",s.frequency.value=i,a.type="lowpass",a.frequency.setValueAtTime(3200,e),a.frequency.exponentialRampToValueAtTime(500,e+t),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n,e+.01),r.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(a),a.connect(r),r.connect(Kr),s.start(e),s.stop(e+t+.05)}function jg(){const e=[0,2,3,5,7,9,10,12,14,15,17],t=h=>146.83*Math.pow(2,h/12),n=[[0,7,12],[-2,5,10],[3,10,15],[-5,2,7]],s=[7,9,10,12,10,9,7,5,3,5,7,5,3,2,0,2];let r=0;const a=.36;let o=Ot.currentTime+.2;setInterval(()=>{for(;o<Ot.currentTime+1.2;){const h=n[r%4];for(let l=0;l<8;l++){const p=o+l*a/2;if(Oc(t(h[l%3]-12),p,.5,l%4===0?.35:.18),l%2===0){const m=s[(r*4+l/2)%s.length];(r+l)%3!==2&&Oc(t(e[m%e.length]+12)*(m>10?2:1),p,.35,.12)}}o+=a*4,r++}},300)}const Th="sherwood-survival.save.v1",Ka=()=>({ruhm:0,meta:{},bows:["training"],bow:"training",companions:[],maps:["spring"],map:"spring",beaten:{},stats:{runs:0,wins:0,kills:0,best:0,totalGold:0}});function ex(){try{const i=localStorage.getItem(Th);if(i){const e=JSON.parse(i),t=["john","marian","hamster","tuck","wolf"];return e.companions=(e.companions||[]).filter(n=>t.includes(n)),delete e.companion,{...Ka(),...e,stats:{...Ka().stats,...e.stats||{}},meta:e.meta||{}}}}catch{}return Ka()}function $s(i){try{localStorage.setItem(Th,JSON.stringify(i))}catch{}}const Wn=Math.PI*2,ti=(i,e,t)=>Math.max(e,Math.min(t,i)),Ss=(i,e,t)=>i+(e-i)*t,gi=(i,e)=>{let t=(e-i)%Wn;return t>Math.PI&&(t-=Wn),t<-Math.PI&&(t+=Wn),t},on=(i,e,t,n)=>Math.atan2(t-i,n-e),Za={guard:{hp:3,speed:2.7,r:.38,purse:3,make:Rg,color:3102120},crossbow:{hp:2.2,speed:2.3,r:.38,purse:4,make:Cg,color:3112838},hound:{hp:2,speed:5.3,r:.36,purse:1,make:yh,color:9071178},knight:{hp:7.5,speed:1.9,r:.48,purse:8,make:Pg,color:12830930},boss:{hp:100,speed:2.6,r:.8,purse:60,color:4869720}};function tx(){const i=document.getElementById("c"),e=matchMedia("(pointer: coarse)").matches,t=new Eg({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),t.outputColorSpace=Tn,t.toneMapping=Yo,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=Bc;const n=new kf,s=new Un(36,1,.5,120),r=new Mu(16777215,6982218,1.25);n.add(r);const a=new yu(16773336,2.5);a.castShadow=!0,a.shadow.mapSize.set(e?1536:2048,e?1536:2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),a.shadow.bias=-5e-4,a.shadow.normalBias=.03,n.add(a,a.target),n.fog=new ol(14217471,30,62);const o=Zg(),h=Kg(i,o);let l=ex();const p=Lc(),m=Ig(),f=new Ui(p,rn,320);f.castShadow=!0,f.count=0,f.frustumCulled=!1;const u=new Ui(m,rn,160);u.castShadow=!0,u.count=0,u.frustumCulled=!1;const v=new Fi(1,1,1),y=new Ql({color:16777215}),_=new Ui(v,y,900);_.count=0,_.frustumCulled=!1,_.instanceColor=new Qs(new Float32Array(900*3),3);const x=new In({color:16777215,transparent:!0,opacity:.9,blending:Ja,depthWrite:!1}),E=new Ui(v,x,400);E.count=0,E.frustumCulled=!1,E.instanceColor=new Qs(new Float32Array(400*3),3);const D=new Ql({color:14673130,transparent:!0,opacity:.72,depthWrite:!1}),w=new Ui(v,D,260);w.count=0,w.frustumCulled=!1;const C=new In({color:16777215}),R=new Ui(v,C,180);R.frustumCulled=!1,R.instanceColor=new Qs(new Float32Array(180*3),3),n.add(f,u,_,E,w,R);const N=Ug(),b=Ng(),P=new pl(.85,1,32);P.rotateX(-Math.PI/2);const k=new Pn(1,32);k.rotateX(-Math.PI/2);const X=new Pt,F=new wi,H=new Fn,T=new V,L=new V,B=new qe;let G="menu",I=null,$=null,O=null,te=null,me=[],Ce=[],at=[],st=[],Ze=[],ie=[],ce=[],Le=[],Ye=[],Pe=[],Je=0,Bt=0,Qe=0;const dt=new V(0,15,10),ft=new V;function et(c,M,g){return T.set(c,M,g).project(s),{x:(T.x*.5+.5)*innerWidth,y:(-T.y*.5+.5)*innerHeight,ok:T.z<1}}function Et(c,M,g,d,U="dmg",j=.8){const oe=o.label(U,d);Ye.push({el:oe,x:c,y:M,z:g,t:0,life:j,vy:1.4})}function Lt(c,M,g,d,U=8,j=3,oe=.09,fe=.6,pe=9){for(let de=0;de<U&&st.length<880;de++){const Ve=Math.random()*Wn,he=Math.random();st.push({x:c,y:M,z:g,vx:Math.cos(Ve)*j*he,vy:1.5+Math.random()*j,vz:Math.sin(Ve)*j*he,life:fe,t:0,s:oe*(.6+Math.random()*.8),c:d,g:pe})}}function Ut(c,M,g,d,U=6,j=1.5,oe=.12,fe=.4){for(let pe=0;pe<U&&Ze.length<390;pe++){const de=Math.random()*Wn;Ze.push({x:c,y:M,z:g,vx:Math.cos(de)*j*Math.random(),vy:Math.random()*j,vz:Math.sin(de)*j*Math.random(),life:fe,t:0,s:oe,c:d})}}function zt(c,M,g,d,U=0){ce.push({x:c,z:M,r:g,t:0,dur:d,poison:U,seeds:Array.from({length:Math.round(16+g*12)},()=>[Math.random()*Wn,Math.sqrt(Math.random()),Math.random()])})}function Nt(c){const M=rn.clone();return M.emissive=new qe(0),c.traverse(g=>{g.isMesh&&!g.userData.ink&&(g.material=M,g.castShadow=!0)}),Wi(c),M}function K(c,M,g){for(const d of $.colliders)if(d.kind==="circle"){const U=c-d.x,j=M-d.z,oe=Math.hypot(U,j),fe=g+d.r;oe<fe&&oe>1e-5&&(c=d.x+U/oe*fe,M=d.z+j/oe*fe)}else{const U=ti(c,d.x0,d.x1),j=ti(M,d.z0,d.z1),oe=c-U,fe=M-j,pe=Math.hypot(oe,fe);if(pe<g)if(pe>1e-5)c=U+oe/pe*g,M=j+fe/pe*g;else{const de=c-d.x0,Ve=d.x1-c,he=M-d.z0,Me=d.z1-M,Ee=Math.min(de,Ve,he,Me);Ee===de?c=d.x0-g:Ee===Ve?c=d.x1+g:Ee===he?M=d.z0-g:M=d.z1+g}}return[c,M]}function Kt(c,M,g,d,U){if(U.kind==="circle"){const de=g-c,Ve=d-M,he=de*de+Ve*Ve||1,Me=ti(((U.x-c)*de+(U.z-M)*Ve)/he,0,1);return Math.hypot(c+de*Me-U.x,M+Ve*Me-U.z)<U.r}let j=0,oe=1;const fe=g-c,pe=d-M;for(const[de,Ve,he,Me]of[[c,fe,U.x0,U.x1],[M,pe,U.z0,U.z1]]){if(Math.abs(Ve)<1e-9){if(de<he||de>Me)return!1;continue}let Ee=(he-de)/Ve,_t=(Me-de)/Ve;if(Ee>_t&&([Ee,_t]=[_t,Ee]),j=Math.max(j,Ee),oe=Math.min(oe,_t),j>oe)return!1}return!0}function St(c,M,g,d){for(const U of $.colliders)if(U.arrows&&!U.low&&!U.border&&Kt(c,M,g,d,U))return!1;return!0}function z(c,M){return $.bushes.some(g=>Math.hypot(g.x-c,g.z-M)<g.r*.95)}function S(c,M){return ce.some(g=>g.t<g.dur&&Math.hypot(g.x-c,g.z-M)<g.r)}function Z(){const c=Ag(),M=Nt(c),g=Yi.find(j=>j.id===I.bow),d=c.userData.parts.bow;d&&(d.material=Yr({vertexColors:!0,emissive:new qe(g.wood).multiplyScalar(.25)})),n.add(c);const U=new vt(P,new In({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return U.scale.setScalar(.55),n.add(U),{x:0,z:0,vx:0,vz:0,face:Math.PI,hp:I.hp,model:c,mat:M,parts:c.userData.parts,inv:0,rollT:0,rollCd:0,rollDir:[0,1],smokeCd:0,fireT:0,invis:0,shadowCrit:!1,walk:0,aimFace:Math.PI,ring:U,hold:null,sneaking:!1,inBush:!1,shieldLeft:0,bushHealT:0,tuckT:0,trail:new qe(g.trail)}}function ee(c){if(!c)return null;const M=qa(c);return Nt(M),n.add(M),{id:c,x:O.x-1,z:O.z+1,face:0,model:M,parts:M.userData.parts,t:0,cd:1,target:null,walk:0,swing:0}}function se(c,M={}){const g=Za[c.kind],d=I.map,U=1+(I.depth-1)*.1+d.diff*.45;let j;c.kind==="boss"?j=Lg(c.boss):j=g.make();const oe=Nt(j);j.position.set(c.x,0,c.z),n.add(j);const fe={kind:c.kind,x:c.x,z:c.z,face:c.face??0,baseFace:c.face??0,model:j,mat:oe,parts:j.userData.parts,hp:g.hp*U*(c.elite?1.7:1),speed:g.speed*(c.elite?1.1:1)*(1+d.diff*.06),r:g.r*(c.elite?1.15:1),mode:c.mode,detect:c.mode==="alert"?1:0,alertDelay:0,act:"idle",actT:0,cd:.5+Math.random(),path:c.path,pi:0,wait:0,flash:0,burn:0,burnDps:0,poison:0,poisonT:0,slowT:0,slowF:0,kbx:0,kbz:0,walk:Math.random()*6,elite:!!c.elite,purse:Math.round(g.purse*(1+I.depth*.15)*(c.elite?2.5:1)),robbed:!1,robT:0,icon:null,iconKind:"",mark:0,lastX:0,lastZ:0,searchT:0,lookT:Math.random()*6,hitThisLunge:!1};if(fe.maxHp=fe.hp,c.elite&&j.userData.rig.scale.multiplyScalar(1.15),c.kind==="boss"){const pe=Nc[c.boss];fe.boss=pe,fe.bossId=c.boss,fe.hp=fe.maxHp=pe.hp*(1+d.diff*.15),fe.speed=pe.speed,fe.r=.8,fe.mode="alert",fe.detect=1,fe.phase=1,fe.atkQueue=[],fe.lastAtk="",fe.summons=0,j.userData.rig.scale.setScalar(pe.scale)}if(fe.mode!=="alert"){const pe=new vt(new Pn(1,20,-.62+Math.PI/2,1.24),new In({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}));pe.geometry.rotateX(-Math.PI/2),pe.position.y=.03,pe.renderOrder=2,n.add(pe),fe.cone=pe}return M.alert&&(fe.mode="alert",fe.detect=1),me.push(fe),fe}function ge(c){return c.kind==="hound"?5.2:c.kind==="crossbow"?7.5:6.4}function _e(c,M=!0){if(c.mode==="alert")return;const g=c.mode;if(c.mode="alert",c.detect=1,c.act="chase",c.cd=.4+Math.random()*.4,c.cone&&(n.remove(c.cone),c.cone.geometry.dispose(),c.cone=null),re(c,"alert",1),M){mt("alert");for(const d of me)d!==c&&d.mode!=="alert"&&Math.hypot(d.x-c.x,d.z-c.z)<(g==="sleep"?5:8.5)&&(d.alertDelay=d.alertDelay||.35+Math.random()*.4);I.alarmed||(I.alarmed=!0)}}function re(c,M,g=0){if(c.iconKind===M&&c.icon){c.iconT=g;return}c.icon&&(o.freeLabel(c.icon),c.icon=null),c.iconKind=M,c.iconT=g,M&&(c.icon=o.label("icon-lbl "+(M==="alert"?"alert":M==="sus"?"sus":M==="zz"?"zz":""),M==="alert"?"!":M==="sus"?"?":M==="zz"?"Zz":M==="purse"?"💰":""))}function ae(c,M,g={}){if(c.dead)return;let d=g.crit,U=!1;if(c.mode!=="alert"&&!c.boss&&!g.dot&&(U=!0,M*=I.stats.sneakMul),c.mark>0&&(M*=1.3),I.stats.frenzy&&O.hp<=2&&(M*=1.5),c.kind==="knight"&&g.dir!=null&&!g.dot&&c.act!=="stun"&&!U){const j=Math.atan2(-Math.sin(g.dir),-Math.cos(g.dir));if(Math.abs(gi(c.face,j))<1)return Et(c.x,1.6,c.z,"BLOCK","dmg block",.6),mt("block"),Ut(c.x+Math.sin(c.face)*.4,1,c.z+Math.cos(c.face)*.4,16777215,5,2),c.mode!=="alert"&&_e(c),!1}if(c.hp-=M,c.flash=.1,!g.dot){const j=U?`HINTERHALT ${Math.round(M*10)/10}`:String(Math.round(M*10)/10);if(Et(c.x+(Math.random()-.5)*.4,1.7+(c.boss?1.2:0),c.z,j,U?"dmg sneak":d?"dmg crit":"dmg",.75),Lt(c.x,1,c.z,Za[c.kind].color,d||U?10:5,3,.08,.45),!c.boss&&g.kb!==!1){const oe=g.dir??on(O.x,O.z,c.x,c.z),fe=(g.kbForce??2.6)*(c.kind==="knight"?.4:1);c.kbx+=Math.sin(oe)*fe,c.kbz+=Math.cos(oe)*fe}mt(d||U?"crit":"hit"),(d||U)&&(Bt=Math.max(Bt,.045)),U&&mt("sneak")}return!c.boss&&I.stats.execute&&c.hp>0&&c.hp/c.maxHp<I.stats.execute&&(c.hp=0,Et(c.x,2.1,c.z,"GNADENSTOSS","dmg crit",.7)),c.hp<=0?(Se(c,U),!0):(!g.dot&&c.mode!=="alert"&&_e(c,!0),!0)}function Se(c,M){c.dead=!0,mt("death"),Lt(c.x,.9,c.z,Za[c.kind].color,c.boss?60:18,4.5,c.boss?.16:.1,.9),Lt(c.x,1.2,c.z,15777944,6,3,.08,.7),I.kills++,M&&I.sneak++;const g=(c.robbed?Math.ceil(c.purse*.3):c.purse)+I.stats.bounty;ke(c.x,c.z,g),Math.random()<I.stats.heartDrop*(c.elite?3:1)&&!c.boss&&ie.push(ye("heart",c.x,c.z)),I.stats.killHeal&&(I.killHealCount=(I.killHealCount||0)+1,I.killHealCount>=14-I.stats.killHeal*4&&(I.killHealCount=0,Ue(1))),I.stats.momentum&&(I.momentum=Math.min(10,(I.momentum||0)+1)),n.remove(c.model),c.model.traverse(d=>{var U,j;d.isMesh&&d.material!==rn&&((j=(U=d.material).dispose)==null||j.call(U))}),c.cone&&(n.remove(c.cone),c.cone.geometry.dispose()),c.icon&&o.freeLabel(c.icon),c.boss&&Sn(c)}function ke(c,M,g){g=Math.round(g*I.stats.goldMul);let d=Math.min(12,Math.max(1,Math.ceil(g/3))),U=g;for(let j=0;j<d;j++){const oe=j===d-1?U:Math.round(g/d);U-=oe;const fe=ye("coin",c,M);fe.value=oe,ie.push(fe)}}function ye(c,M,g){const d=new vt(c==="coin"?N:c==="heart"?b:k,c==="orb"?new In({color:16769162}):rn);d.castShadow=!0,c==="orb"&&(d.geometry=new zi(.32,1),d.material=new Oo({color:16765002,emissive:16752672,emissiveIntensity:1.2,flatShading:!0})),n.add(d);const U=Math.random()*Wn,j=c==="coin"?1+Math.random()*2:0;return{kind:c,x:M,z:g,y:.6,vx:Math.cos(U)*j,vz:Math.sin(U)*j,vy:c==="coin"?4+Math.random()*2:0,mesh:d,t:0,value:1}}function xe(c=1,M,g,d){if(!(O.inv>0||O.rollT>0||G!=="play")){if(O.shieldLeft>0){O.shieldLeft--,O.inv=.6,Et(O.x,1.8,O.z,"GEBLOCKT","dmg block"),mt("block");return}if(O.hp-=c,O.inv=1,Qe=.35,Bt=.07,mt("hurt"),Lt(O.x,1,O.z,13777712,10,3,.08,.5),M!=null){const U=on(M,g,O.x,O.z);O.vx+=Math.sin(U)*7,O.vz+=Math.cos(U)*7}if(d&&I.stats.thorns&&ae(d,I.stats.thorns,{kb:!1}),O.hp<=0){if(I.revives>0){I.revives--,O.hp=3,O.inv=2.5,o.toast("Wieder auf den Beinen!<small>Glückspfeil / Phönixfeder</small>"),Ut(O.x,1,O.z,16765002,40,4,.15,.9);for(const U of me){const j=Math.hypot(U.x-O.x,U.z-O.z);j<4&&!U.boss&&(U.kbx+=(U.x-O.x)/j*8,U.kbz+=(U.z-O.z)/j*8)}return}vn(!1)}}}function Ue(c){const M=O.hp;O.hp=Math.min(I.stats.maxHp,O.hp+c),O.hp>M&&(Et(O.x,1.9,O.z,`+${O.hp-M} ❤`,"dmg heal"),mt("heart"))}function $e(c,M,g,d={}){const U=I.stats,j=d.crit??(Math.random()<U.crit||O.shadowCrit);let oe=U.dmg*(j?U.critMul:1)*(d.mul??1);Ce.push({x:c,z:M,y:.95,dir:g,vx:Math.sin(g)*U.arrowSpeed,vz:Math.cos(g)*U.arrowSpeed,life:U.range,dmg:oe,crit:j,pierce:d.pierce??U.pierce,ric:d.ric??U.ricochet,hits:new Set,dist:0,scale:U.arrowScale*(d.scale??1),knife:!!d.knife,comp:!!d.comp,trail:d.trail||O.trail})}function tt(){const c=I.stats;let M=O.aimFace,g=null,d=.28;for(const de of me){if(Math.hypot(de.x-O.x,de.z-O.z)>12)continue;const he=Math.abs(gi(M,on(O.x,O.z,de.x,de.z)));he<d&&(d=he,g=de)}g&&(M=on(O.x,O.z,g.x,g.z)),O.face=M;const U=1+c.multishot;let j=1;I.firstShot&&c.firstShot&&(j=2+c.firstShot,I.firstShot=!1);const oe=Math.random()<c.crit||O.shadowCrit;O.shadowCrit=!1;const fe=O.x+Math.sin(M)*.45,pe=O.z+Math.cos(M)*.45;for(let de=0;de<U;de++)$e(fe,pe,M+(U>1?(de-(U-1)/2)*c.spread*(1+.2/U):0),{crit:oe,mul:j});for(let de=0;de<c.backShot;de++)$e(O.x,O.z,M+Math.PI+(de-(c.backShot-1)/2)*.25,{crit:!1});mt("shoot");for(const de of me)de.mode!=="alert"&&Math.hypot(de.x-O.x,de.z-O.z)<3.2&&(de.detect=Math.max(de.detect,.6),de.mode=de.mode==="sleep"?"idle":de.mode,de.face=on(de.x,de.z,O.x,O.z));O.invis=Math.min(O.invis,.2)}function Y(){Ms(),I={map:Vn.find(g=>g.id===l.map)||Vn[0],depth:1,levels:{},gold:30*(l.meta.gold||0),kills:0,sneak:0,rooms:0,bow:l.bow,companion:null,seed:Math.random()*1e9|0,rerolls:l.meta.reroll||0,revives:l.meta.phoenix||0,killHealCount:0,momentum:0,rescued:[]};const M=ii(I.seed);for(let g=0;g<(l.meta.start||0);g++){const d=kr(I.levels,1,M)[0];d&&(I.levels[d.id]=(I.levels[d.id]||0)+1)}ve(),I.hp=I.stats.maxHp,l.stats.runs++,$s(l),ss(),o.close(),o.hud.classList.remove("hidden"),Te("fight")}function ve(){var M;const c=(M=I.stats)==null?void 0:M.maxHp;I.stats=Yg(I.levels,l.meta,I.bow),I.companion==="tuck"&&(I.stats.healOnClear+=1),I.revives=Math.max(I.revives,0)+(I.stats.revive&&!I.phoenixUsed?I.phoenixUsed=1:0),O&&c&&I.stats.maxHp>c&&(O.hp+=I.stats.maxHp-c),o.setBoons(I.levels)}function le(c,M){if(M>=10)return["boss"];const g=ii(I.seed+M*77),d={fight:46,elite:M>=3?13:0,treasure:10,camp:M>=3?9:0,merchant:M>=2?10:0,rescue:M>=2&&!I.companion?5+4*(l.meta.tavern||0):0},U=[];for(let j=0;j<c;j++){const oe=Object.entries(d).filter(([pe])=>!U.includes(pe)||pe==="fight");let fe=g()*oe.reduce((pe,[,de])=>pe+de,0);for(const[pe,de]of oe)if(fe-=de,fe<=0){U.push(pe);break}U.length<=j&&U.push("fight")}return M===5&&!U.includes("merchant")&&(U[U.length-1]="merchant"),M===8&&!U.includes("camp")&&(U[0]="camp"),U}function be(){for(const c of me)n.remove(c.model),c.cone&&n.remove(c.cone),c.icon&&o.freeLabel(c.icon);for(const c of ie)n.remove(c.mesh);for(const c of Ye)o.freeLabel(c.el);for(const c of($==null?void 0:$.extra)||[])c.isObject3D?n.remove(c):o.freeLabel(c);$&&(n.remove($.group),$.group.traverse(c=>{c.isInstancedMesh&&c.dispose()})),me=[],Ce=[],at=[],ie=[],Ye=[],ce=[],Le=[]}function Te(c){be();const M=I.map,g=c==="rescue"&&!I.companion?xi[Math.floor(Math.random()*xi.length)].id:null;$=Uc(c,I.depth,I.seed+I.depth*1013,M,{prisoner:g}),$.extra=[],$.cleared=!1,$.rewardTaken=!1,$.t=0;for(const U of $.colliders)U.kind==="box"&&(U.x0<-Xn/2-1||U.x1>Xn/2+1||U.z1>wn/2+1||U.z0<-wn/2-1)&&(U.border=!0);n.add($.group),n.background=new qe(M.sky),n.fog.color.set(M.fog),r.color.set(M.hemiSky),r.groundColor.set(M.hemiGround),a.color.set(M.sun),a.intensity=M.snow?2.1:2.5,a.position.set(7,16,9),a.target.position.set(0,0,0),$.gateTypes=le($.gates.length,I.depth+1),$.gates.forEach((U,j)=>{U.type=$.gateTypes[j];const oe=Dc[U.type];U.label=o.label("gate-lbl",`<span class="i">${oe.icon}</span>${oe.name}`),U.label.style.setProperty("--c",oe.color),$.extra.push(U.label)}),O||(O=Z()),O.x=$.entry.x,O.z=$.entry.z,O.vx=O.vz=0,O.face=Math.PI,O.aimFace=Math.PI,O.inv=1,O.shieldLeft=I.stats.shield,O.hold=null,!te&&I.companion&&(te=ee(I.companion)),te&&(te.x=O.x-1,te.z=O.z+.6),I.firstShot=!0,I.momentum=0;for(const U of $.spawns)se(U);for(const U of $.special){if(U.kind==="chest"&&(U.mesh=new vt(Jt("chest"),rn),U.mesh.castShadow=!0,Wi(U.mesh),U.mesh.position.set(U.x,0,U.z),n.add(U.mesh),$.extra.push(U.mesh)),U.kind==="pedestal"){const j=ue();U.item=j[U.slot],U.mesh=new vt(U.item.kind==="heal"?b:U.item.kind==="boon"?new zi(.28,1):Lc(),U.item.kind==="boon"?new Oo({color:U.item.rare?5227519:13621468,emissive:U.item.rare?1731240:5592405,flatShading:!0}):rn),U.mesh.position.set(U.x,1,U.z),n.add(U.mesh),$.extra.push(U.mesh);const oe=new vt(Jt("crate"),rn);Wi(oe),oe.scale.set(.8,.7,.8),oe.position.set(U.x,0,U.z),n.add(oe),$.extra.push(oe),$.colliders.push({kind:"circle",x:U.x,z:U.z,r:.35,arrows:!1,low:!0}),U.label=o.label("price",`${U.item.name}<br/><span class="n">${U.item.cost} Gold</span>`),$.extra.push(U.label)}if(U.kind==="prisoner"){U.mesh=U.companion?qa(U.companion):Pc(),Nt(U.mesh),U.mesh.position.set(U.x,0,U.z),U.mesh.rotation.y=0,n.add(U.mesh),$.extra.push(U.mesh);const j=U.mesh.userData.parts;j!=null&&j.armL&&(j.armL.rotation.z=2.6,j.armR.rotation.z=-2.6)}}const d=Dc[c];o.setRoom(c==="boss"?"👑 Boss":`${d.icon} ${d.name}`,`${I.map.short} · Raum ${I.depth}/10`),o.setBoss(null),c==="boss"?o.toast(`${Nc[I.map.boss].name}<small>Verteidige das Gold von Sherwood!</small>`,2.6):I.depth===1?o.hint(e?"Linker Daumen laufen (halb gedrückt = schleichen) · rechter Daumen zielen":"WASD laufen · Maus zielen + klicken · C schleichen · Leertaste Rolle · Q Rauch",5):c==="rescue"?o.hint(g?`Befreie ${xi.find(U=>U.id===g).name}!`:"Befreie den Dorfbewohner!",3.5):me.some(U=>U.mode!=="alert")&&o.hint("Schleich dich von hinten an Wachen heran, um ihren Geldbeutel zu klauen",3.5),ha(),["camp","merchant"].includes(c)&&He(!0),G="play",bt(!1)}function ue(){const c=ii(I.seed+I.depth*31),M=1-.15*(l.meta.discount||0),g=j=>Math.round(j*M*(1+I.depth*.06)),d=kr(I.levels,1,c)[0],U=kr(I.levels,1,c,{minRarity:"rare"})[0];return[{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},d?{kind:"boon",boon:d,name:`${d.icon} ${d.name}`,cost:g(40)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},U?{kind:"boon",boon:U,rare:!0,name:`${U.icon} ${U.name}`,cost:g(75)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)}]}function He(c){if(!$.cleared){$.cleared=!0;for(const M of $.gates)M.opening=!0;if(c||(mt("gate"),I.rooms++),!c&&I.stats.healOnClear&&O.hp<I.stats.maxHp&&Ue(I.stats.healOnClear),!c&&["fight","elite"].includes($.type)){const M=ye("orb",0,Math.min(O.z-1,3));M.x=ti(O.x,-6,6),M.z=ti(O.z-2,-8,8),M.y=1,M.elite=$.type==="elite",ie.push(M),o.toast("Raum gesäubert!<small>Hol dir den Segen</small>",1.6)}!c&&$.type==="treasure"&&o.hint("Öffne die Truhe",2.5)}}function Fe(c,M){G="cards",h.clearSticks();const g=ii(Math.random()*1e9|0),d=()=>kr(I.levels,3,g,{minRarity:M,luck:I.stats.luck});let U=d();if(!U.length){G="play",ke(O.x,O.z-1,30);return}const j=()=>o.cards(c,U,I.levels,oe=>{I.levels[oe.id]=(I.levels[oe.id]||0)+1,ve(),mt("pick"),o.close(),G="play",o.toast(`${oe.icon} ${oe.name}`,1.4)},I.rerolls>0?{left:I.rerolls,fn:()=>{I.rerolls--,U=d(),j()}}:null);j()}function It(c){G="transition",bt(!0),mt("gate"),setTimeout(()=>{I.depth++,I.hp=O.hp,Te(c.type)},380)}function bt(c){document.getElementById("fade").classList.toggle("on",c)}function Sn(c){o.setBoss(null),ke(c.x,c.z,80+I.map.diff*40),Ut(c.x,1.5,c.z,16765002,60,5,.18,1.2),o.toast("SIEG!<small>Sammle das Gold ein</small>",3);for(const M of me)M.dead||(M.hp=0,Se(M,!1));setTimeout(()=>{G==="play"&&vn(!0)},5e3)}function vn(c){if(G==="results")return;G="results",h.clearSticks();const M=I.map,g=Math.round(c?I.gold*1.5:I.gold*.6),d=[];l.ruhm+=g,l.stats.totalGold=(l.stats.totalGold||0)+g,l.stats.kills+=I.kills,l.stats.best=Math.max(l.stats.best||0,I.depth);for(const j of I.rescued)l.companions.includes(j)||(l.companions.push(j),d.push(`Neu im Begleiter-Buch: ${xi.find(oe=>oe.id===j).name}`));if(c&&(l.stats.wins++,!l.beaten[M.id])){l.beaten[M.id]=!0;const j=Vn.indexOf(M);Vn[j+1]&&!l.maps.includes(Vn[j+1].id)&&(l.maps.push(Vn[j+1].id),d.push(`Neue Karte: ${Vn[j+1].name}`)),M.id==="winter"&&!l.bows.includes("master")&&(l.bows.push("master"),d.push("Robins Meisterbogen freigeschaltet!"))}$s(l);const U=c?`Du bringst ${g} Gold zurück ins Dorf (inkl. Siegesbonus).`:`Der Sheriff hat dich erwischt. ${g} von ${Math.round(I.gold)} Gold konntest du retten.`;setTimeout(()=>{o.results(c,{msg:U,rooms:I.rooms,kills:I.kills,sneak:I.sneak,ruhm:g,unlocks:d},()=>{ca(),Oi()})},c?300:900)}function ca(){be(),O&&(n.remove(O.model,O.ring),O=null),te&&(n.remove(te.model),te=null),$=null,I=null,G="menu";for(const c of Pe)c.x=9999}const Ds=[{id:"smith",x:-4.3,z:-2.2,ry:.35},{id:"tavern",x:4.3,z:-2.2,ry:-.35},{id:"chapel",x:0,z:-5.6,ry:0},{id:"herb",x:-4.6,z:3,ry:.6},{id:"market",x:4.6,z:3,ry:-.6}];let $t=null,Kn=[],is=[],Zn=null;function dr(c){const M=Xo.filter(g=>g.b===c).reduce((g,d)=>g+(l.meta[d.id]||0),0);return M===0?0:M<=2?1:M<=5?2:3}function zn(){$t&&(n.remove($t),$t.traverse(he=>{var Me,Ee;he.geometry&&he.geometry!==rn&&((Ee=(Me=he.geometry).dispose)==null||Ee.call(Me))}));for(const he of Kn)he.el.remove();Kn=[],is=[],$t=new Rn;const c=Vn[0];Uc("camp",1,4242,c,{}).group.children.forEach(he=>{if(he.isInstancedMesh&&(he.name.startsWith("decor")||he.name.startsWith("tree")||he.name.startsWith("bush"))){const Me=he.clone();Me.userData={},$t.add(Me),he.name.startsWith("decor")||Wi(Me)}else(he.isMesh&&he.geometry.type==="PlaneGeometry"||he.isMesh&&!he.isInstancedMesh&&he.geometry.attributes.position.count>5e3)&&$t.add(he)});const g=(he,Me,Ee,_t=0)=>(he.position.set(Me,0,Ee),he.rotation.y=_t,he.traverse(wt=>{wt.isMesh&&!wt.userData.ink&&(wt.castShadow=!0,wt.receiveShadow=!0)}),he.material!==Ho&&Wi(he),$t.add(he),he),d=new vt(new Pn(3.2,40),Yr({color:14200954}));d.rotation.x=-Math.PI/2,d.position.y=.01,d.receiveShadow=!0,$t.add(d);const U=new vt(Jt("barrel"),rn);g(U,0,.2),U.scale.set(1.6,.9,1.6),g(new vt(Jt("campfire"),rn),1.6,1.3);const j=new vt(Jt("flame"),Ho);g(j,1.6,1.3),j.userData.flame=!0;for(const he of Ds){const Me=dr(he.id),Ee=new vt(Hg(he.id,Me),rn);g(Ee,he.x,he.z,he.ry),Ee.userData.bid=he.id;const _t=Eh.find(kt=>kt.id===he.id),wt=document.createElement("div");wt.className="lbl blabel",wt.innerHTML=`${_t.icon} ${_t.name}<span class="lv">${Me?"★".repeat(Me):"Ruine"}</span>`,wt.addEventListener("click",kt=>{kt.stopPropagation(),On(he.id)}),document.getElementById("labels").appendChild(wt),Kn.push({el:wt,x:he.x,y:2.2+Me*.45,z:he.z})}const oe=new Rn;oe.add(new vt(Jt("torch"),rn));const fe=new vt(new Fi(.9,.22,.05),Yr({color:13144152}));fe.position.set(.3,1.05,0),oe.add(fe);const pe=fe.clone();pe.position.set(-.25,.8,0),pe.rotation.y=.5,oe.add(pe),g(oe,0,4.6),oe.userData.bid="map";{const he=document.createElement("div");he.className="lbl blabel",he.innerHTML="🗺️ Wegweiser",he.addEventListener("click",Me=>{Me.stopPropagation(),On("map")}),document.getElementById("labels").appendChild(he),Kn.push({el:he,x:0,y:1.8,z:4.6})}const de=Object.values(l.meta).reduce((he,Me)=>he+Me,0),Ve=Math.min(14,2+de);for(let he=0;he<Ve;he++){const Me=Pc(he);Nt(Me),g(Me,(Math.random()-.5)*6,(Math.random()-.5)*5),is.push({m:Me,tx:0,tz:0,t:0,walk:0})}l.companions.forEach((he,Me)=>{const Ee=qa(he);Nt(Ee),g(Ee,-1.5+Me*.8,1.6),is.push({m:Ee,tx:0,tz:0,t:Math.random()*3,walk:0,slow:!0})}),n.add($t)}function Is(c){for(const M of is){if(M.t-=c,M.t<=0){const oe=Ds[Math.floor(Math.random()*Ds.length)];M.tx=oe.x*.6+(Math.random()-.5)*2,M.tz=oe.z*.6+1+(Math.random()-.5)*2,M.t=3+Math.random()*5}const g=M.tx-M.m.position.x,d=M.tz-M.m.position.z,U=Math.hypot(g,d),j=M.m.userData.parts;if(U>.2){const oe=M.slow?.8:1.2;M.m.position.x+=g/U*oe*c,M.m.position.z+=d/U*oe*c,M.m.rotation.y=Wt(M.m.rotation.y,Math.atan2(g,d),c*6),M.walk+=c*7}if(j!=null&&j.legL){const oe=U>.2?Math.sin(M.walk)*.6:0;j.legL.rotation.x=oe,j.legR.rotation.x=-oe,j.armL&&(j.armL.rotation.x=-oe*.6,j.armR.rotation.x=oe*.6)}}$t.traverse(M=>{M.userData.flame&&M.scale.set(1+Math.sin(Je*13)*.08,1+Math.sin(Je*17)*.15,1)}),Math.random()<c*10&&Ze.push({x:1.6+(Math.random()-.5)*.3,y:.5,z:1.3,vx:0,vy:1.4,vz:0,life:.7,t:0,s:.08,c:16756800});for(const M of Kn){const g=et(M.x,M.y,M.z),d=(M.el.offsetWidth||120)/2+6;g.x=Math.max(d,Math.min(innerWidth-d,g.x)),M.el.style.transform=`translate(${g.x}px, ${g.y}px) translate(-50%,-100%)`,M.el.style.display=Zn?"none":""}}function pr(){const c=innerWidth/innerHeight,g=Math.max(14,12.2/2/(Math.tan(Ll.degToRad(s.fov/2))*c)),d=Math.sin(Je*.15)*.6;s.position.set(d,g*.78,g*.62+.5),s.lookAt(0,0,-.4)}function Us(){n.background=new qe(16766632),n.fog.color.set(16766632),n.fog.near=30,n.fog.far=80,r.color.set(16773340),r.groundColor.set(6982218),r.intensity=1.3,a.color.set(16767136),a.intensity=2.4,a.position.set(-7,12,8),a.target.position.set(0,0,0)}function Oi(){G="menu",Zn=null,zn(),Us(),$t.visible=!0,o.village(l,{go:()=>{Ms(),Y()},open:On})}function On(c){Zn=c,Ms(),mt("pick"),o.sheet(l,c,{close:()=>{Zn=null,o.village(l,{go:()=>{Ms(),Y()},open:On})},map:M=>{l.map=M,$s(l),On(c)},bow:M=>{const g=Yi.find(d=>d.id===M);if(!l.bows.includes(M)){if(l.ruhm<g.cost||(l.meta.smithy||0)<g.r)return;l.ruhm-=g.cost,l.bows.push(M),mt("coin")}l.bow=M,$s(l),On(c)},up:M=>{const g=Xo.find(j=>j.id===M),d=l.meta[M]||0;if(d>=g.max)return;const U=g.cost(d);l.ruhm<U||(l.ruhm-=U,l.meta[M]=d+1,mt("gate"),$s(l),zn(),Ut(0,1,0,16765002,20,3,.15,.8),On(c))}})}function ss(){$t&&($t.visible=!1);for(const c of Kn)c.el.style.display="none";Zn="run"}const Ns=new Tu,Fs=new Ne;let rs=null;i.addEventListener("pointerdown",c=>{rs=[c.clientX,c.clientY]}),i.addEventListener("pointerup",c=>{if(G!=="menu"||!$t||!$t.visible||Zn||!rs||Math.hypot(c.clientX-rs[0],c.clientY-rs[1])>12)return;Fs.set(c.clientX/innerWidth*2-1,-(c.clientY/innerHeight)*2+1),Ns.setFromCamera(Fs,s);const M=Ns.intersectObjects($t.children,!0);for(const g of M){let d=g.object;for(;d&&!d.userData.bid;)d=d.parent;if(d!=null&&d.userData.bid){On(d.userData.bid);return}}});function ha(){Pe=[];const c=I.map.weather,M={petals:[16763100,16777215,16296136],pollen:[16773280,16777215],leaves:[14715434,15905850,13127722],snow:[16777215,15397631]}[c];for(let g=0;g<160;g++)Pe.push({x:(Math.random()-.5)*30,y:Math.random()*10,z:(Math.random()-.5)*34,s:c==="snow"?.07+Math.random()*.05:c==="leaves"?.1:.06,c:M[g%M.length],ph:Math.random()*Wn,kind:c})}function fa(c){const M=I.stats,g=O;g.inv=Math.max(0,g.inv-c),g.rollCd=Math.max(0,g.rollCd-c),g.smokeCd=Math.max(0,g.smokeCd-c),g.invis=Math.max(0,g.invis-c),g.fireT=Math.max(0,g.fireT-c);let d=h.move.x,U=h.move.y;g.sneaking=h.sneak&&(d||U);let j=M.moveSpeed*(g.sneaking?.5:1)*(M.frenzy&&g.hp<=2?1.2:1);if(h.consume("roll")&&g.rollCd<=0&&g.rollT<=0){const he=Math.hypot(d,U);g.rollDir=he>.1?[d/he,U/he]:[Math.sin(g.face),Math.cos(g.face)],g.rollT=.32,g.rollCd=M.rollCd,mt("roll"),M.smokeRoll&&zt(g.x,g.z,1.7,2.5,M.smokeDmg),Lt(g.x,.2,g.z,14207136,6,2,.08,.4)}if(h.consume("smoke")&&g.smokeCd<=0){g.smokeCd=M.smokeCd,zt(g.x,g.z,3.2,5.5,M.smokeDmg),mt("smoke");for(const he of me)he.mode==="alert"&&!he.boss&&Math.hypot(he.x-g.x,he.z-g.z)<3.4&&(he.mode="search",he.searchT=3.5,he.lastX=g.x,he.lastZ=g.z,he.detect=.5)}if(g.rollT>0){if(g.rollT-=c,g.vx=g.rollDir[0]*11,g.vz=g.rollDir[1]*11,g.rollT<=0&&(M.shadowRoll&&(g.invis=M.shadowRoll,g.shadowCrit=!0),M.rollNova)){const he=4+M.rollNova*2;for(let Me=0;Me<he;Me++)$e(g.x,g.z,Me/he*Wn,{mul:.8,crit:!1});mt("shoot")}}else{const he=d*j,Me=U*j;g.vx=Ss(g.vx,he,Math.min(1,c*14)),g.vz=Ss(g.vz,Me,Math.min(1,c*14))}if([g.x,g.z]=K(g.x+g.vx*c,g.z+g.vz*c,.34),$.cleared&&!$.rewardPending()){for(const he of $.gates)if(he.open&&Math.abs(g.x-he.x)<1.2&&g.z<he.z+1){It(he);return}}g.z=Math.max(g.z,-wn/2+.6),h.aiming?g.aimFace=Math.atan2(h.aim.x,h.aim.y):Math.hypot(d,U)>.15&&(g.aimFace=Math.atan2(d,U));const oe=Math.hypot(g.vx,g.vz)>.4;if(h.firing&&g.rollT<=0){g.face=g.aimFace;const he=M.fireInterval*(1-(I.momentum||0)*.04*M.momentum);g.fireT<=0&&(tt(),g.fireT=he)}else oe&&(g.face=g.aimFace);g.inBush=z(g.x,g.z),q(),M.bushHeal&&g.inBush&&g.hp<M.maxHp&&(g.bushHealT+=c,g.bushHealT>6&&(g.bushHealT=0,Ue(1)));const fe=g.model.userData.rig,pe=g.parts;g.model.position.set(g.x,0,g.z),g.model.rotation.y=Wt(g.model.rotation.y,g.face,Math.min(1,c*18)),g.walk+=Math.hypot(g.vx,g.vz)*c*2.2;const de=oe?Math.sin(g.walk)*.7:0;pe.legL.rotation.x=de,pe.legR.rotation.x=-de,pe.armR.rotation.x=h.firing?-1.4:-de*.6,pe.armL.rotation.x=h.firing?-1.5:de*.6,fe.position.y=oe?Math.abs(Math.cos(g.walk))*.05:0,fe.rotation.x=g.rollT>0?(.32-g.rollT)/.32*Wn:0,fe.scale.y=g.sneaking?.85:1,fe.position.y-=g.sneaking?.05:0;const Ve=g.inv>0&&g.rollT<=0&&Math.floor(Je*20)%2?.35:1;g.model.visible=Ve>.5||g.inv<=0,g.mat.transparent=g.invis>0||g.inBush,g.mat.opacity=g.invis>0?.35:g.inBush?.65:1,g.ring.position.set(g.x,.04,g.z),g.ring.material.color.set(g.inBush?8060794:g.sneaking?10473727:16777215)}function Wt(c,M,g){return c+gi(c,M)*g}function Ai(c,M,g,d,U,j,oe,fe){var Ve;const pe=O;return Math.hypot(pe.x-M,pe.z-g)<d&&j?((!pe.hold||pe.hold.key!==c)&&((Ve=pe.hold)!=null&&Ve.el&&o.freeLabel(pe.hold.el),pe.hold={key:c,t:0,el:o.label("ring",""),x:M,z:g}),pe.hold.t+=1/60*(60*A),pe.hold.el.style.setProperty("--p",Math.min(100,pe.hold.t/U*100)),fe&&!pe.hold.shown&&(o.hint(fe,1.2),pe.hold.shown=!0),pe.hold.t>=U&&(o.freeLabel(pe.hold.el),pe.hold=null,oe()),!0):(pe.hold&&pe.hold.key===c&&(o.freeLabel(pe.hold.el),pe.hold=null),!1)}let A=.016;function q(){let c=!1;for(const M of $.special)M.done||(M.kind==="chest"&&(c=Ai("chest",M.x,M.z,1.5,.7,$.cleared,()=>{M.done=!0,M.mesh.rotation.x=-.4,ke(M.x,M.z+.8,25+I.depth*4),Ut(M.x,1,M.z,16765002,30,3),Fe("Schatztruhe!","rare")},"Truhe öffnen…")||c),M.kind==="campfire"&&(c=Ai("fire",M.x,M.z,1.8,.6,!0,()=>{M.done=!0,Q()},"Am Feuer rasten…")||c),M.kind==="pedestal"&&(c=Ai("ped"+M.slot,M.x,M.z+.2,1,.8,I.gold>=M.item.cost,()=>ne(M),I.gold>=M.item.cost?"Kaufen…":"Zu wenig Gold")||c),M.kind==="prisoner"&&(c=Ai("pris",M.x,M.z,1.6,1,$.cleared,()=>J(M),"Befreien…")||c));for(const M of me)if(!(M.robbed||M.mode==="alert"||M.boss||M.kind==="hound"||Math.hypot(O.x-M.x,O.z-M.z)>1.25||!(Math.abs(gi(M.face,on(M.x,M.z,O.x,O.z)))>1.7||M.mode==="sleep"))&&(c=Ai("rob"+me.indexOf(M),M.x,M.z,1.25,.65,!0,()=>{M.robbed=!0;const U=Math.round(M.purse*2*I.stats.goldMul);I.gold+=U,Et(M.x,2,M.z,`GEKLAUT +${U}`,"dmg crit",1),mt("coin"),mt("sneak"),Ut(M.x,1.3,M.z,16765002,14,2),I.stolen=(I.stolen||0)+1},"Geldbeutel klauen…")||c,c))break;!c&&O.hold&&(o.freeLabel(O.hold.el),O.hold=null)}function ne(c){I.gold<c.item.cost||(I.gold-=c.item.cost,mt("coin"),c.done=!0,n.remove(c.mesh),o.freeLabel(c.label),c.item.kind==="heal"?Ue(2):(I.levels[c.item.boon.id]=(I.levels[c.item.boon.id]||0)+1,ve(),mt("pick"),o.toast(`${c.item.boon.icon} ${c.item.boon.name}`,1.4)))}function J(c){c.done=!0,Ut(c.x,1.2,c.z,16777215,30,3);const M=c.mesh.userData.parts;if(M!=null&&M.armL&&(M.armL.rotation.z=0,M.armR.rotation.z=0),c.companion){const g=xi.find(d=>d.id===c.companion);I.rescued.push(c.companion),I.companion=c.companion,n.remove(c.mesh),te=ee(c.companion),te.x=c.x,te.z=c.z,ve(),o.toast(`${g.icon} ${g.name} schliesst sich an!<small>Begleitet dich für den Rest dieses Raubzugs</small>`,2.8)}else o.toast("Dorfbewohner befreit!<small>+40 Gold zum Dank</small>",2),I.gold+=40;setTimeout(()=>Fe("Dank der Befreiten","common"),900)}function Q(){G="cards",h.clearSticks(),o.choice("Rast am Feuer","Wähle eins",[{label:"❤ Heilen (+3 Herzen)",fn:()=>{o.close(),G="play",Ue(3)}},{label:"✨ Segen verbessern",alt:!0,disabled:!Object.keys(I.levels).length,fn:()=>{const c=la.filter(d=>I.levels[d.id]&&I.levels[d.id]<d.max).slice(0,12);if(!c.length){o.close(),G="play",Ue(3);return}const M=ii(Math.random()*1e9|0),g=c.sort(()=>M()-.5).slice(0,3);o.cards("Segen verbessern",g,I.levels,d=>{I.levels[d.id]++,ve(),mt("pick"),o.close(),G="play"})}}])}function Ae(c){const M=O,g=M.invis>0||S(M.x,M.z);for(const d of me){if(d.dead||(d.flash=Math.max(0,d.flash-c),d.cd=Math.max(0,d.cd-c),d.mark=Math.max(0,d.mark-c),d.burn>0&&(d.burn-=c,d.burnTick=(d.burnTick||0)+c,d.burnTick>.5&&(d.burnTick=0,ae(d,d.burnDps*.5,{dot:!0}),Ut(d.x,1.2,d.z,16742954,3,1.2,.1))),d.poisonT>0?(d.poisonT-=c,d.poTick=(d.poTick||0)+c,d.poTick>.6&&(d.poTick=0,ae(d,d.poison*.35,{dot:!0}),Ut(d.x,1.2,d.z,9109338,2,1,.08))):d.poison=0,d.dead))continue;for(const Ee of ce)Ee.poison&&Ee.t<Ee.dur&&Math.hypot(Ee.x-d.x,Ee.z-d.z)<Ee.r&&(d.smokeTick=(d.smokeTick||0)+c,d.smokeTick>.7&&(d.smokeTick=0,ae(d,.5*Ee.poison,{dot:!0})));if(d.dead)continue;d.slowT=Math.max(0,d.slowT-c);let U=d.slowT>0?1-d.slowF:1;(te==null?void 0:te.id)==="alan"&&Math.hypot(te.x-d.x,te.z-d.z)<4&&(U*=.75);const j=d.speed*U,oe=Math.hypot(M.x-d.x,M.z-d.z),fe=on(d.x,d.z,M.x,M.z);let pe=0,de=0;if(d.alertDelay>0&&(d.alertDelay-=c,d.alertDelay<=0&&(d.alertDelay=0,_e(d,!1))),d.mode!=="alert"&&d.mode!=="boss"){let Ee=!1;if(!g){const _t=ge(d)*(d.mode==="sleep"?.3:1)*(I.companion==="marian"?.9:1),wt=Math.abs(gi(d.face,fe))<.62||oe<1.1,kt=M.inBush&&oe>1.4;if(oe<_t&&wt&&!kt&&St(d.x,d.z,M.x,M.z)){Ee=!0;const dn=(1+3.2*(1-oe/_t))*(M.sneaking?.5:1)*I.stats.detectMul*(1+I.map.diff*.12)*(d.mode==="sleep"?.4:1);d.detect+=dn*c}!M.sneaking&&oe<2.4&&Math.hypot(M.vx,M.vz)>3&&(d.detect+=c*.9,d.mode==="sleep"&&(d.mode="idle"))}if(Ee||(d.detect=Math.max(0,d.detect-c*.25)),d.detect>=1)_e(d);else if(d.detect>.3&&d.mode!=="sleep")d.iconKind!=="sus"&&(re(d,"sus"),mt("suspect")),d.face=Wt(d.face,fe,c*3);else if(d.iconKind==="sus"&&re(d,""),d.mode==="sleep")d.iconKind!=="zz"&&re(d,"zz");else if(d.mode==="search"){if(d.searchT-=c,Math.hypot(d.lastX-d.x,d.lastZ-d.z)>.6){const wt=on(d.x,d.z,d.lastX,d.lastZ);pe=Math.sin(wt)*j*.6,de=Math.cos(wt)*j*.6,d.face=Wt(d.face,wt,c*6)}else d.face+=c*2.2;d.searchT<=0&&(d.mode="idle",d.baseFace=d.face)}else if(d.mode==="patrol"&&d.path){const _t=d.path[d.pi],wt=Math.hypot(_t.x-d.x,_t.z-d.z);if(d.wait>0)d.wait-=c,d.face+=Math.sin(Je*1.3+d.walk)*c*.8;else if(wt<.3)d.pi=(d.pi+1)%d.path.length,d.wait=1.4;else{const kt=on(d.x,d.z,_t.x,_t.z);pe=Math.sin(kt)*j*.42,de=Math.cos(kt)*j*.42,d.face=Wt(d.face,kt,c*5)}}else d.lookT+=c,d.face=d.baseFace+Math.sin(d.lookT*.6)*.9}else if(d.boss){const Ee=Oe(d,c,oe,fe,j);pe=Ee[0],de=Ee[1]}else if(d.mode==="alert"){g&&oe>2?(d.lostT=(d.lostT||0)+c,d.lostT>1.5&&(d.mode="search",d.searchT=4,d.lastX=M.x,d.lastZ=M.z,d.lostT=0,d.detect=.6)):d.lostT=0;const Ee=we(d,c,oe,fe,j);pe=Ee[0],de=Ee[1]}for(const Ee of me)if(Ee!==d&&!Ee.dead){const _t=d.x-Ee.x,wt=d.z-Ee.z,kt=Math.hypot(_t,wt),dn=d.r+Ee.r;kt<dn&&kt>1e-4&&(pe+=_t/kt*(dn-kt)*6,de+=wt/kt*(dn-kt)*6)}d.kbx*=Math.pow(.002,c),d.kbz*=Math.pow(.002,c);const Ve=d.x,he=d.z;[d.x,d.z]=K(d.x+(pe+d.kbx)*c,d.z+(de+d.kbz)*c,d.r);const Me=Math.hypot(d.x-Ve,d.z-he)/Math.max(c,1e-4);if(d.model.position.set(d.x,0,d.z),d.model.rotation.y=Wt(d.model.rotation.y,d.face,Math.min(1,c*12)),d.walk+=Me*c*2.6,Ie(d,Me>.3),d.mat.emissive.setRGB(d.flash>0?1:d.burn>0?.25:0,d.flash>0?1:d.poisonT>0?.18:d.burn>0?.08:0,d.flash>0?1:d.slowT>0?.3:0),d.cone){const Ee=ge(d)*(d.mode==="sleep"?.3:1);d.cone.position.set(d.x,.03,d.z),d.cone.rotation.y=d.face,d.cone.scale.setScalar(Ee),d.cone.material.color.setRGB(1,1-d.detect*.8,1-d.detect),d.cone.material.opacity=.1+d.detect*.22,d.cone.visible=d.mode!=="sleep"}if(d.icon){const Ee=et(d.x,d.boss?3.6:2.2,d.z);d.icon.style.transform=`translate(${Ee.x}px, ${Ee.y}px) translate(-50%,-100%)`,d.iconT>0&&(d.iconT-=c)<=0&&d.iconKind==="alert"&&re(d,"")}}me=me.filter(d=>!d.dead),!$.cleared&&me.length===0&&G==="play"&&$.type!=="boss"&&He(!1)}function Ie(c,M,g){const d=c.parts;if(!d)return;const U=M?Math.sin(c.walk)*.7:0;if(d.legL2){d.legL.rotation.x=U,d.legR.rotation.x=-U,d.legL2.rotation.x=-U,d.legR2.rotation.x=U,d.tail&&(d.tail.rotation.y=Math.sin(Je*12)*.5);return}d.legL.rotation.x=U,d.legR.rotation.x=-U;const j=c.act==="windup"||c.act==="aim"||c.act==="bwind";d.armR.rotation.x=j?-2.4:c.act==="lunge"||c.act==="swing"?-1.2:-U*.5,d.armL.rotation.x=c.kind==="knight"?-.9:j?-1.4:U*.5,c.mode==="sleep"?(c.model.userData.rig.rotation.z=1.35,c.model.userData.rig.position.y=.25):(c.model.userData.rig.rotation.z=0,c.model.userData.rig.position.y=M?Math.abs(Math.cos(c.walk))*.05:0)}function we(c,M,g,d,U){let j=0,oe=0;const fe=O,pe=(de=1)=>{j=Math.sin(d)*U*de,oe=Math.cos(d)*U*de,c.face=Wt(c.face,d,M*8)};if(c.actT-=M,c.kind==="guard"||c.kind==="hound"){const de=c.kind==="hound"?1.2:1.7;if(c.act==="windup")c.face=Wt(c.face,d,M*4),c.actT<=0&&(c.act="lunge",c.actT=c.kind==="hound"?.16:.22,c.hitThisLunge=!1,mt("swing"));else if(c.act==="lunge"){const Ve=c.kind==="hound"?10:8;j=Math.sin(c.face)*Ve,oe=Math.cos(c.face)*Ve,!c.hitThisLunge&&g<c.r+.55&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="recover",c.actT=c.kind==="hound"?.5:.6)}else c.act==="recover"?(c.kind==="hound"&&(j=-Math.sin(d)*U*.5,oe=-Math.cos(d)*U*.5),c.actT<=0&&(c.act="chase")):(pe(),g<de&&c.cd<=0&&(c.act="windup",c.actT=c.kind==="hound"?.25:.45,c.cd=1.1))}else if(c.kind==="crossbow")if(c.act==="aim")c.face=Wt(c.face,d,M*(c.actT>.25?8:.5)),c.aimLine||(c.aimLine=new vt(new Mn(.06,1),new In({color:16726570,transparent:!0,opacity:.5,depthWrite:!1})),c.aimLine.geometry.rotateX(-Math.PI/2),c.aimLine.geometry.translate(0,0,.5),n.add(c.aimLine)),c.aimLine.position.set(c.x,.9,c.z),c.aimLine.rotation.y=c.face,c.aimLine.scale.z=14,c.aimLine.material.opacity=c.actT<.25?.9:.35,c.actT<=0&&(n.remove(c.aimLine),c.aimLine=null,at.push({x:c.x+Math.sin(c.face)*.5,z:c.z+Math.cos(c.face)*.5,vx:Math.sin(c.face)*12,vz:Math.cos(c.face)*12,life:1.6,src:c}),mt("bolt"),c.act="reload",c.actT=1.6);else{c.aimLine&&(n.remove(c.aimLine),c.aimLine=null);const de=g<4?-1:g>8?1:0,Ve=Math.sin(Je*.7+c.walk)>0?1:-1;j=Math.sin(d)*U*de+Math.cos(d)*U*.4*Ve,oe=Math.cos(d)*U*de-Math.sin(d)*U*.4*Ve,c.face=Wt(c.face,d,M*6),c.act==="reload"&&c.actT>0||g<11&&St(c.x,c.z,fe.x,fe.z)&&c.cd<=0&&(c.act="aim",c.actT=.85,c.cd=.3)}else c.kind==="knight"&&(c.act==="stun"?c.actT<=0&&(c.act="chase"):c.act==="windup"?(c.face=Wt(c.face,d,M*3),c.actT<=0&&(c.act="swing",c.actT=.2,mt("swing"),g<2.2&&Math.abs(gi(c.face,d))<1.1&&xe(1,c.x,c.z,c))):c.act==="swing"?c.actT<=0&&(c.act="chase",c.cd=1.2):c.act==="cwind"?(c.face=Wt(c.face,d,M*5),c.actT<=0&&(c.act="charge",c.actT=.55,c.hitThisLunge=!1,mt("swing"))):c.act==="charge"?(j=Math.sin(c.face)*10,oe=Math.cos(c.face)*10,!c.hitThisLunge&&g<c.r+.5&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="stun",c.actT=1,Et(c.x,2.2,c.z,"BENOMMEN","dmg block",.8))):(pe(.9),g<2&&c.cd<=0?(c.act="windup",c.actT=.6):g>4&&g<9&&c.cd<=0&&Math.random()<M*.4&&(c.act="cwind",c.actT=.7,c.cd=4)));return[j,oe]}function Oe(c,M,g,d,U){let j=0,oe=0;const fe=c.boss;c.barShown||(c.barShown=!0),o.setBoss(fe.name,c.hp/c.maxHp),c.phase===1&&c.hp<c.maxHp*.5&&(c.phase=2,c.speed*=1.2,o.toast("Er wird wütend!",1.4),Qe=.5),c.actT-=M;const pe=()=>{const Ve=fe.attacks.filter(Me=>Me!==c.lastAtk&&!(Me.startsWith("summon")&&(me.length>3||c.summons>=(c.phase===2?3:1)))),he=Ve[Math.floor(Math.random()*Ve.length)];return c.lastAtk=he,he};if(c.act==="idle"||c.act==="chase")return j=Math.sin(d)*U,oe=Math.cos(d)*U,c.face=Wt(c.face,d,M*6),c.actT<=0&&(c.cur=pe(),c.act="bwind",c.step=0,c.actT=c.cur==="combo"?.1:.75,c.cur==="dash"&&(c.dashDir=d)),[j,oe];const de=()=>{c.act="chase",c.actT=c.phase===2?1:1.6};if(c.cur==="combo")c.act==="bwind"?(j=Math.sin(d)*U*1.3,oe=Math.cos(d)*U*1.3,c.face=Wt(c.face,d,M*8),(g<2.6||c.actT<-2)&&(c.act="swingw",c.actT=.42)):c.act==="swingw"&&(c.face=Wt(c.face,d,M*3),c.actT<=0&&(mt("swing"),Lt(c.x+Math.sin(c.face)*1.6,.8,c.z+Math.cos(c.face)*1.6,16777215,8,3),g<3&&Math.abs(gi(c.face,d))<1.2&&xe(1,c.x,c.z,c),c.step++,c.step<(c.phase===2?3:2)?(c.act="swingw",c.actT=.38):de()));else if(c.cur==="dash")c.tele||(c.tele=new vt(new Mn(1.4,1),new In({color:16726570,transparent:!0,opacity:.35,depthWrite:!1})),c.tele.geometry.rotateX(-Math.PI/2),c.tele.geometry.translate(0,0,.5),n.add(c.tele)),c.act==="bwind"?(c.dashDir=Wt(c.dashDir,d,M*2),c.face=c.dashDir,c.tele.position.set(c.x,.05,c.z),c.tele.rotation.y=c.dashDir,c.tele.scale.z=9,c.actT<=0&&(c.act="dashing",c.actT=.5,c.hitThisLunge=!1,mt("swing"))):c.act==="dashing"?(j=Math.sin(c.dashDir)*16,oe=Math.cos(c.dashDir)*16,!c.hitThisLunge&&g<1.4&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(n.remove(c.tele),c.tele=null,c.act="stun",c.actT=.7)):c.act==="stun"&&c.actT<=0&&de();else if(c.cur==="volley"||c.cur==="spear"){if(c.face=Wt(c.face,d,M*5),c.actT<=0){const Ve=c.cur==="spear"?3:c.phase===2?13:9,he=c.cur==="spear"?.25:1.6;for(let Me=0;Me<Ve;Me++){const Ee=c.face+(Me-(Ve-1)/2)*(he/Math.max(1,Ve-1));at.push({x:c.x+Math.sin(Ee),z:c.z+Math.cos(Ee),vx:Math.sin(Ee)*(c.cur==="spear"?15:9),vz:Math.cos(Ee)*(c.cur==="spear"?15:9),life:2,src:c,big:c.cur==="spear"})}mt("bolt"),c.step++,c.cur==="volley"&&c.step<(c.phase===2?2:1)?c.actT=.6:de()}}else if(c.cur==="coinbombs"){if(c.act==="bwind"&&c.actT<=0){const Ve=c.phase===2?7:5;for(let he=0;he<Ve;he++){const Me=Math.random()*Wn,Ee=he===0?0:1+Math.random()*3.5,_t=ti(O.x+Math.cos(Me)*Ee,-Xn/2+1,Xn/2-1),wt=ti(O.z+Math.sin(Me)*Ee,-wn/2+1,wn/2-1),kt=new vt(k,new In({color:16756768,transparent:!0,opacity:.35,depthWrite:!1}));kt.position.set(_t,.05,wt),kt.scale.setScalar(1.5),n.add(kt),Le.push({x:_t,z:wt,t:0,dur:1.2+he*.08,r:1.5,mesh:kt,sx:c.x,sz:c.z})}de()}}else if(c.cur.startsWith("summon")&&c.actT<=0){c.summons++;const Ve=c.cur==="summonHounds"?"hound":c.cur==="summonKnights"?"knight":"guard",he=Ve==="knight"?1:2;for(let Me=0;Me<he;Me++){const Ee=(Me-.5)*6,_t=-wn/2+2;se({kind:Ve,x:Ee,z:_t,mode:"alert",face:0},{alert:!0}),Ut(Ee,1,_t,16777215,12,2)}o.hint(`${fe.name} ruft Verstärkung!`,1.5),de()}return[j,oe]}function Ge(c){var g;const M=I.stats;for(const d of Ce){if(M.homing&&!d.knife){let fe=null,pe=6;for(const de of me){if(d.hits.has(de))continue;const Ve=Math.hypot(de.x-d.x,de.z-d.z);Ve<pe&&Math.abs(gi(d.dir,on(d.x,d.z,de.x,de.z)))<1.2&&(pe=Ve,fe=de)}if(fe){d.dir=Wt(d.dir,on(d.x,d.z,fe.x,fe.z),Math.min(1,c*3*M.homing));const de=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*de,d.vz=Math.cos(d.dir)*de}}const U=d.x+d.vx*c,j=d.z+d.vz*c;d.dist+=Math.hypot(d.vx,d.vz)*c,d.life-=c;let oe=!1;for(const fe of $.colliders)if(fe.arrows&&!fe.low&&Kt(d.x,d.z,U,j,fe)){oe=!0;break}if(oe){d.life=-1,Lt(U,d.y,j,13144152,3,1.5,.05,.3);continue}for(const fe of me){if(fe.dead||d.hits.has(fe))continue;const pe=fe.r+.12*d.scale,de=U-d.x,Ve=j-d.z,he=de*de+Ve*Ve||1,Me=ti(((fe.x-d.x)*de+(fe.z-d.z)*Ve)/he,0,1);if(Math.hypot(d.x+de*Me-fe.x,d.z+Ve*Me-fe.z)>pe)continue;d.hits.add(fe);let Ee=d.dmg*(M.overdraw&&!d.comp?1+Math.min(1,d.dist/8)*.6*M.overdraw:1);const _t=ae(fe,Ee,{crit:d.crit,dir:d.dir});if(_t!==!1&&!d.knife&&!d.comp&&rt(fe,d),_t===!1){d.life=-1;break}if(d.ric>0){let wt=null,kt=6;for(const dn of me){if(dn===fe||dn.dead||d.hits.has(dn))continue;const yl=Math.hypot(dn.x-fe.x,dn.z-fe.z);yl<kt&&(kt=yl,wt=dn)}if(wt){d.ric--,d.dir=on(fe.x,fe.z,wt.x,wt.z);const dn=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*dn,d.vz=Math.cos(d.dir)*dn,d.life=Math.max(d.life,.5),d.x=fe.x,d.z=fe.z;break}}if(d.pierce>0){d.pierce--;continue}d.life=-1;break}d.life>0&&(d.x=U,d.z=j)}Ce=Ce.filter(d=>d.life>0);for(const d of at){d.x+=d.vx*c,d.z+=d.vz*c,d.life-=c;for(const U of $.colliders)if(U.arrows&&!U.low&&!U.border&&(U.kind==="circle"?Math.hypot(d.x-U.x,d.z-U.z)<U.r:d.x>U.x0&&d.x<U.x1&&d.z>U.z0&&d.z<U.z1)){d.life=-1,Lt(d.x,.9,d.z,9080988,3,1.5,.05,.3);break}d.life>0&&Math.hypot(d.x-O.x,d.z-O.z)<(d.big?.6:.42)&&(d.life=-1,xe(1,d.x-d.vx*.05,d.z-d.vz*.05,(g=d.src)!=null&&g.dead?null:d.src)),(Math.abs(d.x)>Xn/2+1||Math.abs(d.z)>wn/2+1)&&(d.life=-1)}at=at.filter(d=>d.life>0);for(const d of Le){d.t+=c;const U=d.t/d.dur;d.mesh.material.opacity=.25+U*.45,d.mesh.scale.setScalar(d.r*(.4+.6*Math.min(1,U*1.5))),d.t>=d.dur&&(d.done=!0,n.remove(d.mesh),mt("boom"),Lt(d.x,.3,d.z,16765002,14,4,.1,.6),Ut(d.x,.4,d.z,16752672,14,3,.2,.4),Qe=Math.max(Qe,.2),Math.hypot(O.x-d.x,O.z-d.z)<d.r&&xe(1,d.x,d.z))}Le=Le.filter(d=>!d.done)}function rt(c,M){const g=I.stats;if(g.fire&&(c.burn=3,c.burnDps=g.fire+1),g.frost&&(c.slowT=2,c.slowF=.25+.15*g.frost),g.poison&&(c.poison=Math.min(12,c.poison+g.poison),c.poisonT=4),g.blast){const d=1+.4*g.blast;Ut(c.x,.8,c.z,16752704,10,3,.16,.35),Lt(c.x,.6,c.z,16765056,6,3,.08,.4);for(const U of me)U!==c&&!U.dead&&Math.hypot(U.x-c.x,U.z-c.z)<d&&ae(U,M.dmg*.6,{dot:!0})}if(g.spark&&Math.random()<.15*g.spark){let d=c;const U=new Set([c]);for(let j=0;j<3;j++){let oe=null,fe=4.5;for(const pe of me){if(U.has(pe)||pe.dead)continue;const de=Math.hypot(pe.x-d.x,pe.z-d.z);de<fe&&(fe=de,oe=pe)}if(!oe)break;U.add(oe);for(let pe=0;pe<=8;pe++)Ze.push({x:Ss(d.x,oe.x,pe/8),y:1.1+Math.random()*.2,z:Ss(d.z,oe.z,pe/8),vx:0,vy:0,vz:0,life:.25,t:0,s:.1,c:11065599});ae(oe,M.dmg*1.5,{dot:!0}),d=oe}}}function ot(c,M,g){let d=null,U=g;for(const j of me){if(j.dead)continue;const oe=Math.hypot(j.x-c,j.z-M);oe<U&&(U=oe,d=j)}return d}function Be(c){const M=te;if(!M)return;const g=I.stats.compLevel;M.cd-=c;const d=ot(O.x,O.z,7),U=d&&(d.mode==="alert"||["john","wolf"].includes(M.id)&&d.mode==="alert");let j=O.x+Math.cos(O.face)*1.1,oe=O.z-Math.sin(O.face)*1.1+.2;const fe=M.id==="john"||M.id==="wolf";fe&&U&&(j=d.x,oe=d.z);const pe=Math.hypot(j-M.x,oe-M.z),de=(fe?M.id==="wolf"?7:5:5.5)*(pe>4?1.6:1);let Ve=!1;if(pe>(fe&&U?d.r+.6:.6)){const Me=on(M.x,M.z,j,oe);[M.x,M.z]=K(M.x+Math.sin(Me)*de*c,M.z+Math.cos(Me)*de*c,.3),M.face=Wt(M.face,Me,c*8),Ve=!0}Math.hypot(O.x-M.x,O.z-M.z)>12&&(M.x=O.x,M.z=O.z+1);const he=M.parts;if(M.id==="john"||M.id==="wolf")U&&Math.hypot(d.x-M.x,d.z-M.z)<d.r+.9&&M.cd<=0&&(M.cd=M.id==="wolf"?.7:1.1,M.swing=.25,ae(d,(M.id==="wolf"?1.5:2)+g,{dir:M.face,kbForce:M.id==="john"?6:2,dot:!1}),mt("swing"));else if(M.id==="marian"||M.id==="will"){const Me=ot(M.x,M.z,M.id==="marian"?9:7);if(Me&&Me.mode==="alert"&&M.cd<=0&&St(M.x,M.z,Me.x,Me.z)){M.cd=M.id==="marian"?Math.max(.7,1.7-.2*g):Math.max(.5,1.4-.2*g);const Ee=on(M.x,M.z,Me.x,Me.z);M.face=Ee,Ce.push({x:M.x,z:M.z,y:.9,dir:Ee,vx:Math.sin(Ee)*16,vz:Math.cos(Ee)*16,life:.8,dmg:M.id==="marian"?1.4+.5*g:1+.5*g,crit:!1,pierce:0,ric:0,hits:new Set,dist:0,scale:M.id==="will"?.6:.9,knife:M.id==="will",comp:!0,trail:new qe(M.id==="marian"?10475775:16738922)}),M.id==="marian"&&(Me.mark=4),M.swing=.2}}else if(M.id==="hamster"){const Me=ot(M.x,M.z,3.8);if(Me&&Me.mode==="alert"&&M.cd<=0&&(M.cd=Math.max(1.2,3.2-.4*g),M.breath=.6,M.face=on(M.x,M.z,Me.x,Me.z)),M.breath>0){M.breath-=c;for(let Ee=0;Ee<3;Ee++){const _t=M.face+(Math.random()-.5)*.6,wt=4+Math.random()*3;Ze.push({x:M.x+Math.sin(M.face)*.3,y:.45,z:M.z+Math.cos(M.face)*.3,vx:Math.sin(_t)*wt,vy:.5,vz:Math.cos(_t)*wt,life:.4,t:0,s:.14,c:Math.random()<.5?16742954:16765002})}if(M.fireTick=(M.fireTick||0)+c,M.fireTick>.15){M.fireTick=0;for(const Ee of me)Math.hypot(Ee.x-M.x,Ee.z-M.z)<3&&Math.abs(gi(M.face,on(M.x,M.z,Ee.x,Ee.z)))<.5&&(ae(Ee,.35+.25*g,{dot:!0}),Ee.burn=2,Ee.burnDps=1+g*.5)}}}else M.id==="tuck"?(M.t+=c,M.t>Math.max(14,34-5*g)&&O.hp<I.stats.maxHp&&(M.t=0,Ue(1),M.swing=.4)):M.id==="alan"&&Math.random()<c*3&&Ze.push({x:M.x+(Math.random()-.5)*.6,y:1.4,z:M.z,vx:Math.random()-.5,vy:1.2,vz:0,life:.9,t:0,s:.09,c:15251711});if(M.swing=Math.max(0,M.swing-c),M.model.position.set(M.x,0,M.z),M.model.rotation.y=Wt(M.model.rotation.y,M.face,Math.min(1,c*10)),M.walk+=(Ve?de:0)*c*2.4,he){const Me=Ve?Math.sin(M.walk)*.7:0;he.legL2?(he.legL.rotation.x=Me,he.legR.rotation.x=-Me,he.legL2.rotation.x=-Me,he.legR2.rotation.x=Me):(he.legL.rotation.x=Me,he.legR.rotation.x=-Me,he.armR&&(he.armR.rotation.x=M.swing>0?-2:-Me*.5),he.armL&&(he.armL.rotation.x=Me*.5))}M.model.userData.small&&(M.model.userData.rig.position.y=Ve?Math.abs(Math.sin(M.walk*1.5))*.12:0)}let xt=0;function Xt(c){const M=I.stats.arrowRain;if(M&&(xt+=c,xt>5-M)){const g=me.filter(fe=>fe.mode==="alert"&&!fe.dead);if(!g.length)return;xt=0;const d=g[Math.floor(Math.random()*g.length)],U=d.x,j=d.z,oe=new vt(k,new In({color:16777215,transparent:!0,opacity:.25,depthWrite:!1}));oe.position.set(U,.05,j),oe.scale.setScalar(1.4),n.add(oe),setTimeout(()=>{if(n.remove(oe),!!I){for(let fe=0;fe<10;fe++)Ze.push({x:U+(Math.random()-.5)*2,y:3+Math.random(),z:j+(Math.random()-.5)*2,vx:0,vy:-14,vz:0,life:.22,t:0,s:.07,c:16773312});for(const fe of me)Math.hypot(fe.x-U,fe.z-j)<1.5&&ae(fe,I.stats.dmg*2,{dot:!0});mt("hit")}},500)}}function Ft(c){const M=I.stats;for(const g of ie){g.t+=c,g.kind!=="orb"?(g.vy-=18*c,g.y+=g.vy*c,g.y<.25&&(g.y=.25,g.vy=Math.abs(g.vy)*.35,g.vx*=.6,g.vz*=.6),g.x+=g.vx*c,g.z+=g.vz*c,g.vx*=.97,g.vz*=.97):g.y=1+Math.sin(g.t*3)*.15;const d=Math.hypot(O.x-g.x,O.z-g.z),U=g.kind==="coin"?M.magnet:g.kind==="heart"?1.2:0;if(g.t>.45&&d<U){const j=on(g.x,g.z,O.x,O.z),oe=9;g.x+=Math.sin(j)*oe*c,g.z+=Math.cos(j)*oe*c}(te==null?void 0:te.id)==="much"&&g.kind==="coin"&&g.t>.6&&Math.hypot(te.x-g.x,te.z-g.z)<1.2&&(g.x=O.x,g.z=O.z),d<(g.kind==="orb"?.9:.55)&&g.t>.3&&(g.kind==="coin"?(I.gold+=g.value,mt("coin"),g.done=!0):g.kind==="heart"?O.hp<M.maxHp&&(Ue(1),g.done=!0):g.kind==="orb"&&(g.done=!0,Fe(g.elite?"Elite-Segen":"Wähle einen Segen",g.elite?"rare":"common"))),g.mesh.position.set(g.x,g.y,g.z),g.mesh.rotation.y=g.t*3,g.done&&n.remove(g.mesh)}ie=ie.filter(g=>!g.done)}function Tt(c){let M=0;for(const g of Ce)H.set(0,g.dir,0),F.setFromEuler(H),L.setScalar(g.scale*(g.knife?.7:1)),T.set(g.x,g.y,g.z),X.compose(T,F,L),f.setMatrixAt(M++,X),Math.random()<.7&&Ze.length<380&&Ze.push({x:g.x-Math.sin(g.dir)*.4,y:g.y,z:g.z-Math.cos(g.dir)*.4,vx:0,vy:0,vz:0,life:.18,t:0,s:.07*g.scale,c:g.trail.getHex()});f.count=M,f.instanceMatrix.needsUpdate=!0,M=0;for(const g of at)H.set(0,Math.atan2(g.vx,g.vz),0),F.setFromEuler(H),L.setScalar(g.big?2.2:1),T.set(g.x,.9,g.z),X.compose(T,F,L),u.setMatrixAt(M++,X),Math.random()<.5&&Ze.length<380&&Ze.push({x:g.x,y:.9,z:g.z,vx:0,vy:0,vz:0,life:.15,t:0,s:.07,c:16738890});u.count=M,u.instanceMatrix.needsUpdate=!0,M=0;for(const g of st){if(g.t+=c,g.t>g.life)continue;g.vy-=g.g*c,g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c,g.y<g.s/2&&(g.y=g.s/2,g.vy*=-.3,g.vx*=.7,g.vz*=.7);const d=1-Math.max(0,(g.t-g.life*.6)/(g.life*.4));H.set(g.t*5,g.t*3,0),F.setFromEuler(H),L.setScalar(g.s*d),T.set(g.x,g.y,g.z),X.compose(T,F,L),_.setMatrixAt(M,X),B.set(g.c),_.setColorAt(M,B),M++}st=st.filter(g=>g.t<=g.life),_.count=M,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),M=0;for(const g of Ze){if(g.t+=c,g.t>g.life)continue;g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c;const d=1-g.t/g.life;F.identity(),L.setScalar(g.s*(.4+d*.6)),T.set(g.x,g.y,g.z),X.compose(T,F,L),E.setMatrixAt(M,X),B.set(g.c).multiplyScalar(d),E.setColorAt(M,B),M++}Ze=Ze.filter(g=>g.t<=g.life),E.count=M,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),M=0;for(const g of ce){g.t+=c;const d=g.t<.3?g.t/.3:g.t>g.dur-.8?Math.max(0,(g.dur-g.t)/.8):1;for(const[U,j,oe]of g.seeds){if(M>=255)break;const fe=g.x+Math.cos(U+g.t*.3)*j*g.r*.85,pe=g.z+Math.sin(U+g.t*.3)*j*g.r*.85;H.set(g.t+U,U,0),F.setFromEuler(H),L.setScalar((.35+oe*.4)*d*(g.r/3)*1.15+.01),T.set(fe,.4+oe*1.2+Math.sin(g.t*2+U)*.1,pe),X.compose(T,F,L),w.setMatrixAt(M++,X)}D.color.set(g.poison?13166776:14673130)}ce=ce.filter(g=>g.t<g.dur),w.count=M,w.instanceMatrix.needsUpdate=!0,M=0;for(const g of Pe){if(g.x>999)continue;g.ph+=c;const d=g.kind==="snow"?1.2:g.kind==="pollen"?.25:.9;g.y-=d*c,g.x+=Math.sin(g.ph*1.3)*c*(g.kind==="pollen"?.3:.8)+c*.3,g.z+=Math.cos(g.ph)*c*.3,g.y<0&&(g.y=9+Math.random()*2,g.x=ft.x+(Math.random()-.5)*26,g.z=ft.z+(Math.random()-.5)*30),H.set(g.ph*2,g.ph,0),F.setFromEuler(H),L.set(g.s,g.kind==="leaves"||g.kind==="petals"?g.s*.3:g.s,g.s),T.set(g.x,g.y,g.z),X.compose(T,F,L),R.setMatrixAt(M,X),B.set(g.c),R.setColorAt(M,B),M++}R.count=M,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0);for(const g of Ye){g.t+=c,g.y+=g.vy*c,g.vy*=.92;const d=et(g.x,g.y,g.z);g.el.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%,-100%)`,g.el.style.opacity=String(Math.min(1,(g.life-g.t)/.25)),g.t>=g.life&&o.freeLabel(g.el)}Ye=Ye.filter(g=>g.t<g.life)}function tn(c){var M,g;for(const d of $.gates){d.opening&&!d.open&&(d.bars.position.y-=c*3,d.bars.position.y<-2.2&&(d.open=!0,d.bars.visible=!1));const U=et(d.x,3.1,d.z);d.label.style.transform=`translate(${U.x}px, ${U.y}px) translate(-50%,-100%)`,d.label.style.opacity=$.cleared?"1":"0.55"}for(const d of $.special){if(d.label&&!d.done){const U=et(d.x,1.9,d.z);d.label.style.transform=`translate(${U.x}px, ${U.y}px) translate(-50%,-100%)`}d.mesh&&d.kind==="pedestal"&&(d.mesh.rotation.y+=c*1.5),d.kind==="campfire"||(M=$.camps)!=null&&M.length}for(const d of[...$.camps,...$.special.filter(U=>U.kind==="campfire")])Math.random()<c*14&&Ze.push({x:d.x+(Math.random()-.5)*.4,y:.25,z:d.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.5+Math.random(),vz:(Math.random()-.5)*.4,life:.6,t:0,s:.14,c:Math.random()<.5?16742954:16765002});if((g=O.hold)!=null&&g.el){const d=et(O.hold.x,1.2,O.hold.z);O.hold.el.style.transform=`translate(${d.x}px, ${d.y}px)`}}let De=0;function nn(c,M=!1){const g=innerWidth/innerHeight,d=g<1,U=d?11:Math.min(16,9.5+g*3.6),j=De||U/2/(Math.tan(Ll.degToRad(s.fov/2))*g),oe=j*.74,fe=j*.67;n.fog.near=j+6,n.fog.far=j+40;let pe=0,de=0;O&&(pe=ti(O.x,-Xn/2+(d?4:7),Xn/2-(d?4:7)),de=ti(O.z-.8,-wn/2+3,wn/2-4));const Ve=M?1:Math.min(1,c*5);ft.x=Ss(ft.x,pe,Ve),ft.z=Ss(ft.z,de,Ve),dt.set(ft.x,oe,ft.z+fe),s.position.copy(dt),Qe>0&&(s.position.x+=(Math.random()-.5)*Qe,s.position.y+=(Math.random()-.5)*Qe,Qe=Math.max(0,Qe-c*1.5)),s.lookAt(ft.x,0,ft.z)}function pt(c){o.setHearts(O.hp,I.stats.maxHp,O.shieldLeft),o.setGold(I.gold),o.setCooldown("btn-roll",O.rollCd/I.stats.rollCd),o.setCooldown("btn-smoke",O.smokeCd/I.stats.smokeCd),o.tick(c)}let cn=performance.now();function bn(c){requestAnimationFrame(bn);let M=Math.min(.05,(c-cn)/1e3);if(cn=c,A=M,Je+=M,G==="play"&&I){Bt>0&&(Bt-=M,M*=.08);const g=et(O.x,1,O.z);h.update(g),$.rewardPending=()=>ie.some(d=>d.kind==="orb"),fa(M),G==="play"&&(Ae(M),Be(M),Ge(M),Xt(M),Ft(M),tn(M)),nn(M),O&&pt(M),Tt(M)}else G==="menu"?($t&&$t.visible&&(pr(),Is(M),Tt(M)),o.tick(M)):(O&&(nn(M),Tt(M)),o.tick(M));t.render(n,s)}function Bn(){const c=innerWidth,M=innerHeight;t.setSize(c,M,!1),s.aspect=c/M,s.fov=40,s.far=200,s.updateProjectionMatrix()}addEventListener("resize",Bn),Bn(),document.getElementById("btn-pause").addEventListener("click",c=>{c.stopPropagation(),Jn()}),document.addEventListener("visibilitychange",()=>{document.hidden&&G==="play"&&Jn()}),addEventListener("keydown",c=>{(c.code==="Escape"||c.code==="KeyP")&&(G==="play"?Jn():G==="paused"&&At())});function Jn(){G==="play"&&(G="paused",h.clearSticks(),o.pause({resume:At,muted:Fc,toggleMute:()=>Jg(!Fc()),quit:()=>{o.close(),G="play",vn(!1)},info:`${I.map.name} · Bogen: ${Yi.find(c=>c.id===I.bow).name}${I.companion?" · "+xi.find(c=>c.id===I.companion).name:""}<br/>Gold im Beutel: ${Math.round(I.gold)}`}))}function At(){o.close(),G="play",cn=performance.now()}zn(),Us(),Zn="title",o.title(()=>{Ms(),Oi()}),requestAnimationFrame(bn),window.__game={ready:!0,get state(){return G},get run(){return I},get enemies(){return me},get player(){return O},get pickups(){return ie},get room(){return $},startRun:()=>{Ms(),Y()},enterRoom:c=>{I.depth=c==="boss"?10:I.depth,Te(c)},save:()=>l,openCards:Fe,killAll:()=>{for(const c of[...me])ae(c,9999,{dot:!0})},cam:c=>{De=c}}}tx();
