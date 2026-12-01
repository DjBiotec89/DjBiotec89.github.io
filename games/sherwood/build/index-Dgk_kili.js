(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ho="186",bf=0,vl=1,yf=2,Gs=1,Uc=2,qr=3,Ki=0,vn=1,xi=2,Mi=0,Kr=1,Ka=2,Ml=3,Sl=4,Ef=5,br=100,wf=101,Tf=102,Af=103,Rf=104,Cf=200,Pf=201,Lf=202,Df=203,Nc=204,Fc=205,If=206,Uf=207,Nf=208,Ff=209,zf=210,Of=211,Bf=212,kf=213,Gf=214,Za=0,Ja=1,Qa=2,ts=3,ja=4,eo=5,to=6,no=7,Vo=0,Hf=1,Vf=2,si=0,zc=1,Oc=2,Bc=3,Wo=4,kc=5,Gc=6,Hc=7,Vc=300,Zi=301,Ar=302,ua=303,ha=304,na=306,io=1e3,_i=1001,ro=1002,on=1003,Wf=1004,ps=1005,hn=1006,da=1007,$i=1008,An=1009,Wc=1010,Xc=1011,ns=1012,Xo=1013,oi=1014,$n=1015,li=1016,$o=1017,qo=1018,is=1020,$c=35902,qc=35899,Yc=1021,Kc=1022,qn=1023,bi=1026,qi=1027,Yo=1028,Ko=1029,Ji=1030,Zo=1031,Jo=1033,Hs=33776,Vs=33777,Ws=33778,Xs=33779,so=35840,ao=35841,oo=35842,lo=35843,co=36196,fo=37492,uo=37496,ho=37488,po=37489,Ys=37490,mo=37491,go=37808,xo=37809,_o=37810,vo=37811,Mo=37812,So=37813,bo=37814,yo=37815,Eo=37816,wo=37817,To=37818,Ao=37819,Ro=37820,Co=37821,Po=36492,Lo=36494,Do=36495,Io=36283,Uo=36284,Ks=36285,No=36286,Xf=3200,Zs=0,$f=1,Ui="",Tn="srgb",Js="srgb-linear",Qs="linear",Dt="srgb",pa=7680,qf=519,Yf=512,Kf=513,Zf=514,Qo=515,Jf=516,Qf=517,jo=518,jf=519,eu=35044,bl="300 es",ri=2e3,rs=2001;function tu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nu(){const i=js("canvas");return i.style.display="block",i}const yl={};function El(...i){const e="THREE."+i.shift();console.log(e,...i)}function Zc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wr(...i){const e=i.join(" ");e in yl||(yl[e]=!0,Ke(...i))}function iu(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const ru={[Za]:Ja,[Qa]:to,[ja]:no,[ts]:eo,[Ja]:Za,[to]:Qa,[no]:ja,[eo]:ts};class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wl=1234567;const Zr=Math.PI/180,ss=180/Math.PI;function Cr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function el(i,e){return(i%e+e)%e}function su(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function au(i,e,t){return i!==e?(t-i)/(e-i):0}function Jr(i,e,t){return(1-t)*i+t*e}function ou(i,e,t,n){return Jr(i,e,1-Math.exp(-t*n))}function lu(i,e=1){return e-Math.abs(el(i,e*2)-e)}function cu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function uu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hu(i,e){return i+Math.random()*(e-i)}function du(i){return i*(.5-Math.random())}function pu(i){i!==void 0&&(wl=i);let e=wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mu(i){return i*Zr}function gu(i){return i*ss}function xu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mu(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),f=a(t/2),l=s((e+n)/2),p=a((e+n)/2),m=s((e-n)/2),u=a((e-n)/2),h=s((n-e)/2),M=a((n-e)/2);switch(r){case"XYX":i.set(o*p,f*m,f*u,o*l);break;case"YZY":i.set(f*u,o*p,f*m,o*l);break;case"ZXZ":i.set(f*m,f*u,o*p,o*l);break;case"XZX":i.set(o*p,f*M,f*h,o*l);break;case"YXY":i.set(f*h,o*p,f*M,o*l);break;case"ZYZ":i.set(f*M,f*h,o*p,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Tl={DEG2RAD:Zr,RAD2DEG:ss,generateUUID:Cr,clamp:ft,euclideanModulo:el,mapLinear:su,inverseLerp:au,lerp:Jr,damp:ou,pingpong:lu,smoothstep:cu,smootherstep:fu,randInt:uu,randFloat:hu,randFloatSpread:du,seededRandom:pu,degToRad:mu,radToDeg:gu,isPowerOfTwo:xu,ceilPowerOfTwo:_u,floorPowerOfTwo:vu,setQuaternionFromProperEuler:Mu,normalize:pn,denormalize:yr},dl=class dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let ze=dl;class Ei{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let f=n[r+0],l=n[r+1],p=n[r+2],m=n[r+3],u=s[a+0],h=s[a+1],M=s[a+2],y=s[a+3];if(m!==y||f!==u||l!==h||p!==M){let _=f*u+l*h+p*M+m*y;_<0&&(u=-u,h=-h,M=-M,y=-y,_=-_);let x=1-o;if(_<.9995){const E=Math.acos(_),I=Math.sin(E);x=Math.sin(x*E)/I,o=Math.sin(o*E)/I,f=f*x+u*o,l=l*x+h*o,p=p*x+M*o,m=m*x+y*o}else{f=f*x+u*o,l=l*x+h*o,p=p*x+M*o,m=m*x+y*o;const E=1/Math.sqrt(f*f+l*l+p*p+m*m);f*=E,l*=E,p*=E,m*=E}}e[t]=f,e[t+1]=l,e[t+2]=p,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],f=n[r+1],l=n[r+2],p=n[r+3],m=s[a],u=s[a+1],h=s[a+2],M=s[a+3];return e[t]=o*M+p*m+f*h-l*u,e[t+1]=f*M+p*u+l*m-o*h,e[t+2]=l*M+p*h+o*u-f*m,e[t+3]=p*M-o*m-f*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,f=Math.sin,l=o(n/2),p=o(r/2),m=o(s/2),u=f(n/2),h=f(r/2),M=f(s/2);switch(a){case"XYZ":this._x=u*p*m+l*h*M,this._y=l*h*m-u*p*M,this._z=l*p*M+u*h*m,this._w=l*p*m-u*h*M;break;case"YXZ":this._x=u*p*m+l*h*M,this._y=l*h*m-u*p*M,this._z=l*p*M-u*h*m,this._w=l*p*m+u*h*M;break;case"ZXY":this._x=u*p*m-l*h*M,this._y=l*h*m+u*p*M,this._z=l*p*M+u*h*m,this._w=l*p*m-u*h*M;break;case"ZYX":this._x=u*p*m-l*h*M,this._y=l*h*m+u*p*M,this._z=l*p*M-u*h*m,this._w=l*p*m+u*h*M;break;case"YZX":this._x=u*p*m+l*h*M,this._y=l*h*m+u*p*M,this._z=l*p*M-u*h*m,this._w=l*p*m-u*h*M;break;case"XZY":this._x=u*p*m-l*h*M,this._y=l*h*m-u*p*M,this._z=l*p*M+u*h*m,this._w=l*p*m+u*h*M;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],f=t[9],l=t[2],p=t[6],m=t[10],u=n+o+m;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(p-f)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(n>o&&n>m){const h=2*Math.sqrt(1+n-o-m);this._w=(p-f)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>m){const h=2*Math.sqrt(1+o-n-m);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(f+p)/h}else{const h=2*Math.sqrt(1+m-n-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(f+p)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,f=t._y,l=t._z,p=t._w;return this._x=n*p+a*o+r*l-s*f,this._y=r*p+a*f+s*o-n*l,this._z=s*p+a*l+n*f-r*o,this._w=a*p-n*o-r*f-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let f=1-t;if(o<.9995){const l=Math.acos(o),p=Math.sin(l);f=Math.sin(f*l)/p,t=Math.sin(t*l)/p,this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+s*t,this._w=this._w*f+a*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+s*t,this._w=this._w*f+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pl=class pl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,f=e.w,l=2*(a*r-o*n),p=2*(o*t-s*r),m=2*(s*n-a*t);return this.x=t+f*l+a*m-o*p,this.y=n+f*p+o*l-s*m,this.z=r+f*m+s*p-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,f=t.z;return this.x=r*f-s*o,this.y=s*a-n*f,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pl.prototype.isVector3=!0;let H=pl;const ma=new H,Al=new Ei,ml=class ml{constructor(e,t,n,r,s,a,o,f,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l)}set(e,t,n,r,s,a,o,f,l){const p=this.elements;return p[0]=e,p[1]=r,p[2]=o,p[3]=t,p[4]=s,p[5]=f,p[6]=n,p[7]=a,p[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],f=n[6],l=n[1],p=n[4],m=n[7],u=n[2],h=n[5],M=n[8],y=r[0],_=r[3],x=r[6],E=r[1],I=r[4],w=r[7],C=r[2],R=r[5],U=r[8];return s[0]=a*y+o*E+f*C,s[3]=a*_+o*I+f*R,s[6]=a*x+o*w+f*U,s[1]=l*y+p*E+m*C,s[4]=l*_+p*I+m*R,s[7]=l*x+p*w+m*U,s[2]=u*y+h*E+M*C,s[5]=u*_+h*I+M*R,s[8]=u*x+h*w+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],p=e[8];return t*a*p-t*o*l-n*s*p+n*o*f+r*s*l-r*a*f}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],p=e[8],m=p*a-o*l,u=o*f-p*s,h=l*s-a*f,M=t*m+n*u+r*h;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/M;return e[0]=m*y,e[1]=(r*l-p*n)*y,e[2]=(o*n-r*a)*y,e[3]=u*y,e[4]=(p*t-r*f)*y,e[5]=(r*s-o*t)*y,e[6]=h*y,e[7]=(n*f-l*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*a+l*o)+a+e,-r*l,r*f,-r*(-l*a+f*o)+o+t,0,0,1),this}scale(e,t){return wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ga.makeScale(e,t)),this}rotate(e){return wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ml.prototype.isMatrix3=!0;let nt=ml;const ga=new nt,Rl=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Dt&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?Qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return wr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return wr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}const gt=Su();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let sr;class bu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=js("canvas")),sr.width=e.width,sr.height=e.height;const r=sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Si(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let yu=0;class tl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xa(r[a].image)):s.push(xa(r[a]))}else s=xa(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Eu=0;const _a=new H;class xn extends ji{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,n=_i,r=_i,s=hn,a=$i,o=qn,f=An,l=xn.DEFAULT_ANISOTROPY,p=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Cr(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case io:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case io:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Vc;xn.DEFAULT_ANISOTROPY=1;const gl=class gl{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const f=e.elements,l=f[0],p=f[4],m=f[8],u=f[1],h=f[5],M=f[9],y=f[2],_=f[6],x=f[10];if(Math.abs(p-u)<.01&&Math.abs(m-y)<.01&&Math.abs(M-_)<.01){if(Math.abs(p+u)<.1&&Math.abs(m+y)<.1&&Math.abs(M+_)<.1&&Math.abs(l+h+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(l+1)/2,w=(h+1)/2,C=(x+1)/2,R=(p+u)/4,U=(m+y)/4,b=(M+_)/4;return I>w&&I>C?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=R/n,s=U/n):w>C?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=R/r,s=b/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=U/s,r=b/s),this.set(n,r,s,t),this}let E=Math.sqrt((_-M)*(_-M)+(m-y)*(m-y)+(u-p)*(u-p));return Math.abs(E)<.001&&(E=1),this.x=(_-M)/E,this.y=(m-y)/E,this.z=(u-p)/E,this.w=Math.acos((l+h+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gl.prototype.isVector4=!0;let Vt=gl;class wu extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new xn(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new tl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends wu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jc extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tu extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ta=class ta{constructor(e,t,n,r,s,a,o,f,l,p,m,u,h,M,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,f,l,p,m,u,h,M,y,_)}set(e,t,n,r,s,a,o,f,l,p,m,u,h,M,y,_){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=a,x[9]=o,x[13]=f,x[2]=l,x[6]=p,x[10]=m,x[14]=u,x[3]=h,x[7]=M,x[11]=y,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ta().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),s=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),p=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const u=a*p,h=a*m,M=o*p,y=o*m;t[0]=f*p,t[4]=-f*m,t[8]=l,t[1]=h+M*l,t[5]=u-y*l,t[9]=-o*f,t[2]=y-u*l,t[6]=M+h*l,t[10]=a*f}else if(e.order==="YXZ"){const u=f*p,h=f*m,M=l*p,y=l*m;t[0]=u+y*o,t[4]=M*o-h,t[8]=a*l,t[1]=a*m,t[5]=a*p,t[9]=-o,t[2]=h*o-M,t[6]=y+u*o,t[10]=a*f}else if(e.order==="ZXY"){const u=f*p,h=f*m,M=l*p,y=l*m;t[0]=u-y*o,t[4]=-a*m,t[8]=M+h*o,t[1]=h+M*o,t[5]=a*p,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*f}else if(e.order==="ZYX"){const u=a*p,h=a*m,M=o*p,y=o*m;t[0]=f*p,t[4]=M*l-h,t[8]=u*l+y,t[1]=f*m,t[5]=y*l+u,t[9]=h*l-M,t[2]=-l,t[6]=o*f,t[10]=a*f}else if(e.order==="YZX"){const u=a*f,h=a*l,M=o*f,y=o*l;t[0]=f*p,t[4]=y-u*m,t[8]=M*m+h,t[1]=m,t[5]=a*p,t[9]=-o*p,t[2]=-l*p,t[6]=h*m+M,t[10]=u-y*m}else if(e.order==="XZY"){const u=a*f,h=a*l,M=o*f,y=o*l;t[0]=f*p,t[4]=-m,t[8]=l*p,t[1]=u*m+y,t[5]=a*p,t[9]=h*m-M,t[2]=M*m-h,t[6]=o*p,t[10]=y*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Au,e,Ru)}lookAt(e,t,n){const r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(n,yn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(n,yn)),Ai.normalize(),ms.crossVectors(yn,Ai),r[0]=Ai.x,r[4]=ms.x,r[8]=yn.x,r[1]=Ai.y,r[5]=ms.y,r[9]=yn.y,r[2]=Ai.z,r[6]=ms.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],f=n[8],l=n[12],p=n[1],m=n[5],u=n[9],h=n[13],M=n[2],y=n[6],_=n[10],x=n[14],E=n[3],I=n[7],w=n[11],C=n[15],R=r[0],U=r[4],b=r[8],P=r[12],O=r[1],$=r[5],N=r[9],G=r[13],T=r[2],L=r[6],B=r[10],k=r[14],D=r[3],q=r[7],z=r[11],ne=r[15];return s[0]=a*R+o*O+f*T+l*D,s[4]=a*U+o*$+f*L+l*q,s[8]=a*b+o*N+f*B+l*z,s[12]=a*P+o*G+f*k+l*ne,s[1]=p*R+m*O+u*T+h*D,s[5]=p*U+m*$+u*L+h*q,s[9]=p*b+m*N+u*B+h*z,s[13]=p*P+m*G+u*k+h*ne,s[2]=M*R+y*O+_*T+x*D,s[6]=M*U+y*$+_*L+x*q,s[10]=M*b+y*N+_*B+x*z,s[14]=M*P+y*G+_*k+x*ne,s[3]=E*R+I*O+w*T+C*D,s[7]=E*U+I*$+w*L+C*q,s[11]=E*b+I*N+w*B+C*z,s[15]=E*P+I*G+w*k+C*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],f=e[9],l=e[13],p=e[2],m=e[6],u=e[10],h=e[14],M=e[3],y=e[7],_=e[11],x=e[15],E=f*h-l*u,I=o*h-l*m,w=o*u-f*m,C=a*h-l*p,R=a*u-f*p,U=a*m-o*p;return t*(y*E-_*I+x*w)-n*(M*E-_*C+x*R)+r*(M*I-y*C+x*U)-s*(M*w-y*R+_*U)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],f=e[2],l=e[6],p=e[10];return t*(a*p-o*l)-n*(s*p-o*f)+r*(s*l-a*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],f=e[6],l=e[7],p=e[8],m=e[9],u=e[10],h=e[11],M=e[12],y=e[13],_=e[14],x=e[15],E=t*o-n*a,I=t*f-r*a,w=t*l-s*a,C=n*f-r*o,R=n*l-s*o,U=r*l-s*f,b=p*y-m*M,P=p*_-u*M,O=p*x-h*M,$=m*_-u*y,N=m*x-h*y,G=u*x-h*_,T=E*G-I*N+w*$+C*O-R*P+U*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/T;return e[0]=(o*G-f*N+l*$)*L,e[1]=(r*N-n*G-s*$)*L,e[2]=(y*U-_*R+x*C)*L,e[3]=(u*R-m*U-h*C)*L,e[4]=(f*O-a*G-l*P)*L,e[5]=(t*G-r*O+s*P)*L,e[6]=(_*w-M*U-x*I)*L,e[7]=(p*U-u*w+h*I)*L,e[8]=(a*N-o*O+l*b)*L,e[9]=(n*O-t*N-s*b)*L,e[10]=(M*R-y*w+x*E)*L,e[11]=(m*w-p*R-h*E)*L,e[12]=(o*P-a*$-f*b)*L,e[13]=(t*$-n*P+r*b)*L,e[14]=(y*I-M*C-_*E)*L,e[15]=(p*C-m*I+u*E)*L,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,f=e.z,l=s*a,p=s*o;return this.set(l*a+n,l*o-r*f,l*f+r*o,0,l*o+r*f,p*o+n,p*f-r*a,0,l*f-r*o,p*f+r*a,s*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,f=t._w,l=s+s,p=a+a,m=o+o,u=s*l,h=s*p,M=s*m,y=a*p,_=a*m,x=o*m,E=f*l,I=f*p,w=f*m,C=n.x,R=n.y,U=n.z;return r[0]=(1-(y+x))*C,r[1]=(h+w)*C,r[2]=(M-I)*C,r[3]=0,r[4]=(h-w)*R,r[5]=(1-(u+x))*R,r[6]=(_+E)*R,r[7]=0,r[8]=(M+I)*U,r[9]=(_-E)*U,r[10]=(1-(u+y))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length();const o=ar.set(r[4],r[5],r[6]).length(),f=ar.set(r[8],r[9],r[10]).length();s<0&&(a=-a),On.copy(this);const l=1/a,p=1/o,m=1/f;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=p,On.elements[5]*=p,On.elements[6]*=p,On.elements[8]*=m,On.elements[9]*=m,On.elements[10]*=m,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=f,this}makePerspective(e,t,n,r,s,a,o=ri,f=!1){const l=this.elements,p=2*s/(t-e),m=2*s/(n-r),u=(t+e)/(t-e),h=(n+r)/(n-r);let M,y;if(f)M=s/(a-s),y=a*s/(a-s);else if(o===ri)M=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===rs)M=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=p,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=m,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=ri,f=!1){const l=this.elements,p=2/(t-e),m=2/(n-r),u=-(t+e)/(t-e),h=-(n+r)/(n-r);let M,y;if(f)M=1/(a-s),y=a/(a-s);else if(o===ri)M=-2/(a-s),y=-(a+s)/(a-s);else if(o===rs)M=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=p,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=m,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=M,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ta.prototype.isMatrix4=!0;let Pt=ta;const ar=new H,On=new Pt,Au=new H(0,0,0),Ru=new H(1,1,1),Ai=new H,ms=new H,yn=new H,Pl=new Pt,Ll=new Ei;class Fn{constructor(e=0,t=0,n=0,r=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],f=r[1],l=r[5],p=r[9],m=r[2],u=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-ft(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-p,l),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-p,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class nl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cu=0;const Dl=new H,or=new Ei,ui=new Pt,gs=new H,Or=new H,Pu=new H,Lu=new Ei,Il=new H(1,0,0),Ul=new H(0,1,0),Nl=new H(0,0,1),Fl={type:"added"},Du={type:"removed"},lr={type:"childadded",child:null},va={type:"childremoved",child:null};class ln extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new H,t=new Fn,n=new Ei,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new nt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Nl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Nl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gs.copy(e):gs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Or,gs,this.up):ui.lookAt(gs,Or,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),or.setFromRotationMatrix(ui),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),lr.child=e,this.dispatchEvent(lr),lr.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const f=o.shapes;if(Array.isArray(f))for(let l=0,p=f.length;l<p;l++){const m=f[l];s(e.shapes,m)}else s(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(s(e.materials,this.material[f]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const f=this.animations[o];r.animations.push(s(e.animations,f))}}if(t){const o=a(e.geometries),f=a(e.materials),l=a(e.textures),p=a(e.images),m=a(e.shapes),u=a(e.skeletons),h=a(e.animations),M=a(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),M.length>0&&(n.nodes=M)}return n.object=r,n;function a(o){const f=[];for(const l in o){const p=o[l];delete p.metadata,f.push(p)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new H(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Rn extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Iu={type:"move"};class Ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const _=t.getJointPose(y,n),x=this._getHandJoint(l,y);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const p=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],u=p.position.distanceTo(m.position),h=.02,M=.005;l.inputState.pinching&&u>h+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(f.matrix.fromArray(s.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,s.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(s.linearVelocity)):f.hasLinearVelocity=!1,s.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(s.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Sa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=el(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Sa(a,s,e+1/3),this.g=Sa(a,s,e),this.b=Sa(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){const n=Qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return gt.workingToColorSpace(un.copy(this),e),Math.round(ft(un.r*255,0,255))*65536+Math.round(ft(un.g*255,0,255))*256+Math.round(ft(un.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(un.copy(this),t);const n=un.r,r=un.g,s=un.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let f,l;const p=(o+a)/2;if(o===a)f=0,l=0;else{const m=a-o;switch(l=p<=.5?m/(a+o):m/(2-a-o),a){case n:f=(r-s)/m+(r<s?6:0);break;case r:f=(s-n)/m+2;break;case s:f=(n-r)/m+4;break}f/=6}return e.h=f,e.s=l,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Tn){gt.workingToColorSpace(un.copy(this),e);const t=un.r,n=un.g,r=un.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(xs);const n=Jr(Ri.h,xs.h,t),r=Jr(Ri.s,xs.s,t),s=Jr(Ri.l,xs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Ye;Ye.NAMES=Qc;class il{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new il(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uu extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bn=new H,hi=new H,ba=new H,di=new H,cr=new H,fr=new H,zl=new H,ya=new H,Ea=new H,wa=new H,Ta=new Vt,Aa=new Vt,Ra=new Vt;class Xn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Bn.subVectors(r,t),hi.subVectors(n,t),ba.subVectors(e,t);const a=Bn.dot(Bn),o=Bn.dot(hi),f=Bn.dot(ba),l=hi.dot(hi),p=hi.dot(ba),m=a*l-o*o;if(m===0)return s.set(0,0,0),null;const u=1/m,h=(l*f-o*p)*u,M=(a*p-o*f)*u;return s.set(1-h-M,M,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,a,o,f){return this.getBarycoord(e,t,n,r,di)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,di.x),f.addScaledVector(a,di.y),f.addScaledVector(o,di.z),f)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,n),Ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ta,s.x),a.addScaledVector(Aa,s.y),a.addScaledVector(Ra,s.z),a}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),hi.subVectors(e,t),Bn.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Xn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;cr.subVectors(r,n),fr.subVectors(s,n),ya.subVectors(e,n);const f=cr.dot(ya),l=fr.dot(ya);if(f<=0&&l<=0)return t.copy(n);Ea.subVectors(e,r);const p=cr.dot(Ea),m=fr.dot(Ea);if(p>=0&&m<=p)return t.copy(r);const u=f*m-p*l;if(u<=0&&f>=0&&p<=0)return a=f/(f-p),t.copy(n).addScaledVector(cr,a);wa.subVectors(e,s);const h=cr.dot(wa),M=fr.dot(wa);if(M>=0&&h<=M)return t.copy(s);const y=h*l-f*M;if(y<=0&&l>=0&&M<=0)return o=l/(l-M),t.copy(n).addScaledVector(fr,o);const _=p*M-h*m;if(_<=0&&m-p>=0&&h-M>=0)return zl.subVectors(s,r),o=(m-p)/(m-p+(h-M)),t.copy(r).addScaledVector(zl,o);const x=1/(_+y+u);return a=y*x,o=u*x,t.copy(n).addScaledVector(cr,a).addScaledVector(fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class er{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(s,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),vs.subVectors(this.max,Br),ur.subVectors(e.a,Br),hr.subVectors(e.b,Br),dr.subVectors(e.c,Br),Ci.subVectors(hr,ur),Pi.subVectors(dr,hr),Oi.subVectors(ur,dr);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Oi.z,Oi.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Oi.z,0,-Oi.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Oi.y,Oi.x,0];return!Ca(t,ur,hr,dr,vs)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,ur,hr,dr,vs))?!1:(Ms.crossVectors(Ci,Pi),t=[Ms.x,Ms.y,Ms.z],Ca(t,ur,hr,dr,vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pi=[new H,new H,new H,new H,new H,new H,new H,new H],kn=new H,_s=new er,ur=new H,hr=new H,dr=new H,Ci=new H,Pi=new H,Oi=new H,Br=new H,vs=new H,Ms=new H,Bi=new H;function Ca(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Bi.fromArray(i,s);const o=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),f=e.dot(Bi),l=t.dot(Bi),p=n.dot(Bi);if(Math.max(-Math.max(f,l,p),Math.min(f,l,p))>o)return!1}return!0}const Yt=new H,Ss=new ze;let Nu=0;class Cn extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class jc extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ef extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Fu=new er,kr=new H,Pa=new H;class os{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fu.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);const t=kr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(kr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Pa)),this.expandByPoint(kr.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zu=0;const In=new Pt,La=new ln,pr=new H,En=new er,Gr=new er,sn=new H;class tn extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tu(e)?ef:jc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(En.min,Gr.min),En.expandByPoint(sn),sn.addVectors(En.max,Gr.max),En.expandByPoint(sn)):(En.expandByPoint(Gr.min),En.expandByPoint(Gr.max))}En.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],f=this.morphTargetsRelative;for(let l=0,p=o.count;l<p;l++)sn.fromBufferAttribute(o,l),f&&(pr.fromBufferAttribute(e,l),sn.add(pr)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],f=[];for(let b=0;b<n.count;b++)o[b]=new H,f[b]=new H;const l=new H,p=new H,m=new H,u=new ze,h=new ze,M=new ze,y=new H,_=new H;function x(b,P,O){l.fromBufferAttribute(n,b),p.fromBufferAttribute(n,P),m.fromBufferAttribute(n,O),u.fromBufferAttribute(s,b),h.fromBufferAttribute(s,P),M.fromBufferAttribute(s,O),p.sub(l),m.sub(l),h.sub(u),M.sub(u);const $=1/(h.x*M.y-M.x*h.y);isFinite($)&&(y.copy(p).multiplyScalar(M.y).addScaledVector(m,-h.y).multiplyScalar($),_.copy(m).multiplyScalar(h.x).addScaledVector(p,-M.x).multiplyScalar($),o[b].add(y),o[P].add(y),o[O].add(y),f[b].add(_),f[P].add(_),f[O].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let b=0,P=E.length;b<P;++b){const O=E[b],$=O.start,N=O.count;for(let G=$,T=$+N;G<T;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const I=new H,w=new H,C=new H,R=new H;function U(b){C.fromBufferAttribute(r,b),R.copy(C);const P=o[b];I.copy(P),I.sub(C.multiplyScalar(C.dot(P))).normalize(),w.crossVectors(R,P);const $=w.dot(f[b])<0?-1:1;a.setXYZW(b,I.x,I.y,I.z,$)}for(let b=0,P=E.length;b<P;++b){const O=E[b],$=O.start,N=O.count;for(let G=$,T=$+N;G<T;G+=3)U(e.getX(G+0)),U(e.getX(G+1)),U(e.getX(G+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const r=new H,s=new H,a=new H,o=new H,f=new H,l=new H,p=new H,m=new H;if(e)for(let u=0,h=e.count;u<h;u+=3){const M=e.getX(u+0),y=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,_),p.subVectors(a,s),m.subVectors(r,s),p.cross(m),o.fromBufferAttribute(n,M),f.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(p),f.add(p),l.add(p),n.setXYZ(M,o.x,o.y,o.z),n.setXYZ(y,f.x,f.y,f.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),p.subVectors(a,s),m.subVectors(r,s),p.cross(m),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,f){const l=o.array,p=o.itemSize,m=o.normalized,u=new l.constructor(f.length*p);let h=0,M=0;for(let y=0,_=f.length;y<_;y++){o.isInterleavedBufferAttribute?h=f[y]*o.data.stride+o.offset:h=f[y]*p;for(let x=0;x<p;x++)u[M++]=l[h++]}return new Cn(u,p,m)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,r=this.attributes;for(const o in r){const f=r[o],l=e(f,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const f=[],l=s[o];for(let p=0,m=l.length;p<m;p++){const u=l[p],h=e(u,n);f.push(h)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,f=a.length;o<f;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const l=n[f];e.data.attributes[f]=l.toJSON(e.data)}const r={};let s=!1;for(const f in this.morphAttributes){const l=this.morphAttributes[f],p=[];for(let m=0,u=l.length;m<u;m++){const h=l[m];p.push(h.toJSON(e.data))}p.length>0&&(r[f]=p,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const p=r[l];this.setAttribute(l,p.clone(t))}const s=e.morphAttributes;for(const l in s){const p=[],m=s[l];for(let u=0,h=m.length;u<h;u++)p.push(m[u].clone(t));this.morphAttributes[l]=p}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,p=a.length;l<p;l++){const m=a[l];this.addGroup(m.start,m.count,m.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Da=new H,Ou=new H,Bu=new nt;class Di{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Da.subVectors(n,t).cross(Ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Da),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Bu.getNormalMatrix(e),r=this.coplanarPoint(Da).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ku=0;class Pr extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Kr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Fc,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const f=s[o];delete f.metadata,a.push(f)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mi=new H,Ia=new H,bs=new H,ys=new H;class tf{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ia.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(Ia);const s=e.distanceTo(t)*.5,a=-this.direction.dot(bs),o=ys.dot(this.direction),f=-ys.dot(bs),l=ys.lengthSq(),p=Math.abs(1-a*a);let m,u,h,M;if(p>0)if(m=a*f-o,u=a*o-f,M=s*p,m>=0)if(u>=-M)if(u<=M){const y=1/p;m*=y,u*=y,h=m*(m+a*u+2*o)+u*(a*m+u+2*f)+l}else u=s,m=Math.max(0,-(a*u+o)),h=-m*m+u*(u+2*f)+l;else u=-s,m=Math.max(0,-(a*u+o)),h=-m*m+u*(u+2*f)+l;else u<=-M?(m=Math.max(0,-(-a*s+o)),u=m>0?-s:Math.min(Math.max(-s,-f),s),h=-m*m+u*(u+2*f)+l):u<=M?(m=0,u=Math.min(Math.max(-s,-f),s),h=u*(u+2*f)+l):(m=Math.max(0,-(a*s+o)),u=m>0?s:Math.min(Math.max(-s,-f),s),h=-m*m+u*(u+2*f)+l);else u=a>0?-s:s,m=Math.max(0,-(a*u+o)),h=-m*m+u*(u+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Ia).addScaledVector(bs,u),h}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);const n=mi.dot(this.direction),r=mi.dot(mi)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,f;const l=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),p>=0?(s=(e.min.y-u.y)*p,a=(e.max.y-u.y)*p):(s=(e.max.y-u.y)*p,a=(e.min.y-u.y)*p),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),m>=0?(o=(e.min.z-u.z)*m,f=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,f=(e.min.z-u.z)*m),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,f=o.x,l=o.y,p=o.z,m=e.x-a.x,u=e.y-a.y,h=e.z-a.z,M=t.x-a.x,y=t.y-a.y,_=t.z-a.z,x=n.x-a.x,E=n.y-a.y,I=n.z-a.z,w=Math.abs(f),C=Math.abs(l),R=Math.abs(p);let U,b,P,O,$,N,G,T,L,B,k,D;if(w>=C&&w>=R?(P=f,N=m,L=M,D=x,f>=0?(U=l,b=p,O=u,$=h,G=y,T=_,B=E,k=I):(U=p,b=l,O=h,$=u,G=_,T=y,B=I,k=E)):C>=R?(P=l,N=u,L=y,D=E,l>=0?(U=p,b=f,O=h,$=m,G=_,T=M,B=I,k=x):(U=f,b=p,O=m,$=h,G=M,T=_,B=x,k=I)):(P=p,N=h,L=_,D=I,p>=0?(U=f,b=l,O=m,$=u,G=M,T=y,B=x,k=E):(U=l,b=f,O=u,$=m,G=y,T=M,B=E,k=x)),P===0)return null;const q=U/P,z=b/P,ne=1/P,me=O-q*N,Ce=$-z*N,at=G-q*L,rt=T-z*L,Ze=B-q*D,ie=k-z*D,fe=Ze*rt-ie*at,Le=me*ie-Ce*Ze,qe=at*Ce-rt*me;if(r){if(fe<0||Le<0||qe<0)return null}else if((fe<0||Le<0||qe<0)&&(fe>0||Le>0||qe>0))return null;const Pe=fe+Le+qe;if(Pe===0)return null;const Je=ne*(fe*N+Le*L+qe*D);return(Pe>0?Je<0:Je>0)?null:this.at(Je/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gn extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ol=new Pt,ki=new tf,Es=new os,Bl=new H,ws=new H,Ts=new H,As=new H,Ua=new H,Rs=new H,kl=new H,Cs=new H;class bt extends ln{constructor(e=new tn,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Rs.set(0,0,0);for(let f=0,l=s.length;f<l;f++){const p=o[f],m=s[f];p!==0&&(Ua.fromBufferAttribute(m,e),a?Rs.addScaledVector(Ua,p):Rs.addScaledVector(Ua.sub(t),p))}t.add(Rs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(s),ki.copy(e.ray).recast(e.near),!(Es.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Es,Bl)===null||ki.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Ol.copy(s).invert(),ki.copy(e.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,f=s.attributes.position,l=s.attributes.uv,p=s.attributes.uv1,m=s.attributes.normal,u=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,y=u.length;M<y;M++){const _=u[M],x=a[_.materialIndex],E=Math.max(_.start,h.start),I=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let w=E,C=I;w<C;w+=3){const R=o.getX(w),U=o.getX(w+1),b=o.getX(w+2);r=Ps(this,x,e,n,l,p,m,R,U,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const M=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let _=M,x=y;_<x;_+=3){const E=o.getX(_),I=o.getX(_+1),w=o.getX(_+2);r=Ps(this,a,e,n,l,p,m,E,I,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(a))for(let M=0,y=u.length;M<y;M++){const _=u[M],x=a[_.materialIndex],E=Math.max(_.start,h.start),I=Math.min(f.count,Math.min(_.start+_.count,h.start+h.count));for(let w=E,C=I;w<C;w+=3){const R=w,U=w+1,b=w+2;r=Ps(this,x,e,n,l,p,m,R,U,b),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const M=Math.max(0,h.start),y=Math.min(f.count,h.start+h.count);for(let _=M,x=y;_<x;_+=3){const E=_,I=_+1,w=_+2;r=Ps(this,a,e,n,l,p,m,E,I,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function Gu(i,e,t,n,r,s,a,o){let f;if(e.side===vn?f=n.intersectTriangle(a,s,r,!0,o):f=n.intersectTriangle(r,s,a,e.side===Ki,o),f===null)return null;Cs.copy(o),Cs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Cs);return l<t.near||l>t.far?null:{distance:l,point:Cs.clone(),object:i}}function Ps(i,e,t,n,r,s,a,o,f,l){i.getVertexPosition(o,ws),i.getVertexPosition(f,Ts),i.getVertexPosition(l,As);const p=Gu(i,e,t,n,ws,Ts,As,kl);if(p){const m=new H;Xn.getBarycoord(kl,ws,Ts,As,m),r&&(p.uv=Xn.getInterpolatedAttribute(r,o,f,l,m,new ze)),s&&(p.uv1=Xn.getInterpolatedAttribute(s,o,f,l,m,new ze)),a&&(p.normal=Xn.getInterpolatedAttribute(a,o,f,l,m,new H),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const u={a:o,b:f,c:l,normal:new H,materialIndex:0};Xn.getNormal(ws,Ts,As,u.normal),p.face=u,p.barycoord=m}return p}class nf extends xn{constructor(e=null,t=1,n=1,r,s,a,o,f,l=on,p=on,m,u){super(null,a,o,f,l,p,r,s,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qr extends Cn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new Pt,Gl=new Pt,Ls=[],Hl=new er,Hu=new Pt,Hr=new bt,Vr=new os;class Vi extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Hl.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Hl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Vr.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mr),Gl.multiplyMatrices(n,mr),Hr.matrixWorld=Gl,Hr.raycast(e,Ls);for(let a=0,o=Ls.length;a<o;a++){const f=Ls[a];f.instanceId=s,f.object=this,t.push(f)}Ls.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nf(new Float32Array(r*this.count),r,this.count,Yo,$n));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,f=r*e;return s[f]=o,s.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Gi=new os,Vu=new ze(.5,.5),Ds=new H;class rl{constructor(e=new Di,t=new Di,n=new Di,r=new Di,s=new Di,a=new Di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],f=s[2],l=s[3],p=s[4],m=s[5],u=s[6],h=s[7],M=s[8],y=s[9],_=s[10],x=s[11],E=s[12],I=s[13],w=s[14],C=s[15];if(r[0].setComponents(l-a,h-p,x-M,C-E).normalize(),r[1].setComponents(l+a,h+p,x+M,C+E).normalize(),r[2].setComponents(l+o,h+m,x+y,C+I).normalize(),r[3].setComponents(l-o,h-m,x-y,C-I).normalize(),n)r[4].setComponents(f,u,_,w).normalize(),r[5].setComponents(l-f,h-u,x-_,C-w).normalize();else if(r[4].setComponents(l-f,h-u,x-_,C-w).normalize(),t===ri)r[5].setComponents(l+f,h+u,x+_,C+w).normalize();else if(t===rs)r[5].setComponents(f,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);const t=Vu.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ds.x=r.normal.x>0?e.max.x:e.min.x,Ds.y=r.normal.y>0?e.max.y:e.min.y,Ds.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rf extends xn{constructor(e=[],t=Zi,n,r,s,a,o,f,l,p){super(e,t,n,r,s,a,o,f,l,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class as extends xn{constructor(e,t,n=oi,r,s,a,o=on,f=on,l,p=bi,m=1){if(p!==bi&&p!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:m};super(u,r,s,a,o,f,p,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wu extends as{constructor(e,t=oi,n=Zi,r,s,a=on,o=on,f,l=bi){const p={width:e,height:e,depth:1},m=[p,p,p,p,p,p];super(e,e,t,n,r,s,a,o,f,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sf extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ni extends tn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const f=[],l=[],p=[],m=[];let u=0,h=0;M("z","y","x",-1,-1,n,t,e,a,s,0),M("z","y","x",1,-1,n,t,-e,a,s,1),M("x","z","y",1,1,e,n,t,r,a,2),M("x","z","y",1,-1,e,n,-t,r,a,3),M("x","y","z",1,-1,e,t,n,r,s,4),M("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(f),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(m,2));function M(y,_,x,E,I,w,C,R,U,b,P){const O=w/U,$=C/b,N=w/2,G=C/2,T=R/2,L=U+1,B=b+1;let k=0,D=0;const q=new H;for(let z=0;z<B;z++){const ne=z*$-G;for(let me=0;me<L;me++){const Ce=me*O-N;q[y]=Ce*E,q[_]=ne*I,q[x]=T,l.push(q.x,q.y,q.z),q[y]=0,q[_]=0,q[x]=R>0?1:-1,p.push(q.x,q.y,q.z),m.push(me/U),m.push(1-z/b),k+=1}}for(let z=0;z<b;z++)for(let ne=0;ne<U;ne++){const me=u+ne+L*z,Ce=u+ne+L*(z+1),at=u+(ne+1)+L*(z+1),rt=u+(ne+1)+L*z;f.push(me,Ce,rt),f.push(Ce,at,rt),D+=6}o.addGroup(h,D,P),h+=D,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sl extends tn{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],f=[],l=[],p=t/2,m=Math.PI/2*e,u=t,h=2*m+u,M=n*2+s,y=r+1,_=new H,x=new H;for(let E=0;E<=M;E++){let I=0,w=0,C=0,R=0;if(E<=n){const P=E/n,O=P*Math.PI/2;w=-p-e*Math.cos(O),C=e*Math.sin(O),R=-e*Math.cos(O),I=P*m}else if(E<=n+s){const P=(E-n)/s;w=-p+P*t,C=e,R=0,I=m+P*u}else{const P=(E-n-s)/n,O=P*Math.PI/2;w=p+e*Math.sin(O),C=e*Math.cos(O),R=e*Math.sin(O),I=m+u+P*m}const U=Math.max(0,Math.min(1,I/h));let b=0;E===0?b=.5/r:E===M&&(b=-.5/r);for(let P=0;P<=r;P++){const O=P/r,$=O*Math.PI*2,N=Math.sin($),G=Math.cos($);x.x=-C*G,x.y=w,x.z=C*N,o.push(x.x,x.y,x.z),_.set(-C*G,R,C*N),_.normalize(),f.push(_.x,_.y,_.z),l.push(O+b,U)}if(E>0){const P=(E-1)*y;for(let O=0;O<r;O++){const $=P+O,N=P+O+1,G=E*y+O,T=E*y+O+1;a.push($,N,G),a.push(N,T,G)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Pn extends tn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],f=[],l=new H,p=new ze;a.push(0,0,0),o.push(0,0,1),f.push(.5,.5);for(let m=0,u=3;m<=t;m++,u+=3){const h=n+m/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),a.push(l.x,l.y,l.z),o.push(0,0,1),p.x=(a[u]/e+1)/2,p.y=(a[u+1]/e+1)/2,f.push(p.x,p.y)}for(let m=1;m<=t;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class yi extends tn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:f};const l=this;r=Math.floor(r),s=Math.floor(s);const p=[],m=[],u=[],h=[];let M=0;const y=[],_=n/2;let x=0;E(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function E(){const w=new H,C=new H;let R=0;const U=(t-e)/n;for(let b=0;b<=s;b++){const P=[],O=b/s,$=O*(t-e)+e;for(let N=0;N<=r;N++){const G=N/r,T=G*f+o,L=Math.sin(T),B=Math.cos(T);C.x=$*L,C.y=-O*n+_,C.z=$*B,m.push(C.x,C.y,C.z),w.set(L,U,B).normalize(),u.push(w.x,w.y,w.z),h.push(G,1-O),P.push(M++)}y.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){const O=y[P][b],$=y[P+1][b],N=y[P+1][b+1],G=y[P][b+1];(e>0||P!==0)&&(p.push(O,$,G),R+=3),(t>0||P!==s-1)&&(p.push($,N,G),R+=3)}l.addGroup(x,R,0),x+=R}function I(w){const C=M,R=new ze,U=new H;let b=0;const P=w===!0?e:t,O=w===!0?1:-1;for(let N=1;N<=r;N++)m.push(0,_*O,0),u.push(0,O,0),h.push(.5,.5),M++;const $=M;for(let N=0;N<=r;N++){const T=N/r*f+o,L=Math.cos(T),B=Math.sin(T);U.x=P*B,U.y=_*O,U.z=P*L,m.push(U.x,U.y,U.z),u.push(0,O,0),R.x=L*.5+.5,R.y=B*.5*O+.5,h.push(R.x,R.y),M++}for(let N=0;N<r;N++){const G=C+N,T=$+N;w===!0?p.push(T,T+1,G):p.push(T+1,T,G),b+=3}l.addGroup(x,b,w===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qi extends yi{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Qi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class al extends tn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),l(n),p(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const I=new H,w=new H,C=new H;for(let R=0;R<t.length;R+=3)h(t[R+0],I),h(t[R+1],w),h(t[R+2],C),f(I,w,C,E)}function f(E,I,w,C){const R=C+1,U=[];for(let b=0;b<=R;b++){U[b]=[];const P=E.clone().lerp(w,b/R),O=I.clone().lerp(w,b/R),$=R-b;for(let N=0;N<=$;N++)N===0&&b===R?U[b][N]=P:U[b][N]=P.clone().lerp(O,N/$)}for(let b=0;b<R;b++)for(let P=0;P<2*(R-b)-1;P++){const O=Math.floor(P/2);P%2===0?(u(U[b][O+1]),u(U[b+1][O]),u(U[b][O])):(u(U[b][O+1]),u(U[b+1][O+1]),u(U[b+1][O]))}}function l(E){const I=new H;for(let w=0;w<s.length;w+=3)I.x=s[w+0],I.y=s[w+1],I.z=s[w+2],I.normalize().multiplyScalar(E),s[w+0]=I.x,s[w+1]=I.y,s[w+2]=I.z}function p(){const E=new H;for(let I=0;I<s.length;I+=3){E.x=s[I+0],E.y=s[I+1],E.z=s[I+2];const w=_(E)/2/Math.PI+.5,C=x(E)/Math.PI+.5;a.push(w,1-C)}M(),m()}function m(){for(let E=0;E<a.length;E+=6){const I=a[E+0],w=a[E+2],C=a[E+4],R=Math.max(I,w,C),U=Math.min(I,w,C);R>.9&&U<.1&&(I<.2&&(a[E+0]+=1),w<.2&&(a[E+2]+=1),C<.2&&(a[E+4]+=1))}}function u(E){s.push(E.x,E.y,E.z)}function h(E,I){const w=E*3;I.x=e[w+0],I.y=e[w+1],I.z=e[w+2]}function M(){const E=new H,I=new H,w=new H,C=new H,R=new ze,U=new ze,b=new ze;for(let P=0,O=0;P<s.length;P+=9,O+=6){E.set(s[P+0],s[P+1],s[P+2]),I.set(s[P+3],s[P+4],s[P+5]),w.set(s[P+6],s[P+7],s[P+8]),R.set(a[O+0],a[O+1]),U.set(a[O+2],a[O+3]),b.set(a[O+4],a[O+5]),C.copy(E).add(I).add(w).divideScalar(3);const $=_(C);y(R,O+0,E,$),y(U,O+2,I,$),y(b,O+4,w,$)}}function y(E,I,w,C){C<0&&E.x===1&&(a[I]=E.x-1),w.x===0&&w.z===0&&(a[I]=C/2/Math.PI+.5)}function _(E){return Math.atan2(E.z,-E.x)}function x(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.vertices,e.indices,e.radius,e.detail)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let a;t?a=t:a=e*n[s-1];let o=0,f=s-1,l;for(;o<=f;)if(r=Math.floor(o+(f-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)f=r-1;else{f=r;break}if(r=f,n[r]===a)return r/(s-1);const p=n[r],u=n[r+1]-p,h=(a-p)/u;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),f=t||(a.isVector2?new ze:new H);return f.copy(o).sub(a).normalize(),f}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,r=[],s=[],a=[],o=new H,f=new Pt;for(let h=0;h<=e;h++){const M=h/e;r[h]=this.getTangentAt(M,new H)}s[0]=new H,a[0]=new H;let l=Number.MAX_VALUE;const p=Math.abs(r[0].x),m=Math.abs(r[0].y),u=Math.abs(r[0].z);p<=l&&(l=p,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();const M=Math.acos(ft(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(f.makeRotationAxis(o,M))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let M=1;M<=e;M++)s[M].applyMatrix4(f.makeRotationAxis(r[M],h*M)),a[M].crossVectors(r[M],s[M])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class af extends wi{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=f}getPoint(e,t=new ze){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let f=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=f-this.aX,h=l-this.aY;f=u*p-h*m+this.aX,l=u*m+h*p+this.aY}return n.set(f,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Xu extends af{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let i=0,e=0,t=0,n=0;function r(s,a,o,f){i=s,e=o,t=-3*s+3*a-2*o-f,n=2*s-2*a+o+f}return{initCatmullRom:function(s,a,o,f,l){r(a,o,l*(o-s),l*(f-a))},initNonuniformCatmullRom:function(s,a,o,f,l,p,m){let u=(a-s)/l-(o-s)/(l+p)+(o-a)/p,h=(o-a)/p-(f-a)/(p+m)+(f-o)/m;u*=p,h*=p,r(a,o,u,h)},calc:function(s){const a=s*s,o=a*s;return i+e*s+t*a+n*o}}}const Vl=new H,Wl=new H,Na=new ol,Fa=new ol,za=new ol;class $u extends wi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){const n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),f=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:f===0&&o===s-1&&(o=s-2,f=1);let l,p;this.closed||o>0?l=r[(o-1)%s]:(Wl.subVectors(r[0],r[1]).add(r[0]),l=Wl);const m=r[o%s],u=r[(o+1)%s];if(this.closed||o+2<s?p=r[(o+2)%s]:(Vl.subVectors(r[s-1],r[s-2]).add(r[s-1]),p=Vl),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let M=Math.pow(l.distanceToSquared(m),h),y=Math.pow(m.distanceToSquared(u),h),_=Math.pow(u.distanceToSquared(p),h);y<1e-4&&(y=1),M<1e-4&&(M=y),_<1e-4&&(_=y),Na.initNonuniformCatmullRom(l.x,m.x,u.x,p.x,M,y,_),Fa.initNonuniformCatmullRom(l.y,m.y,u.y,p.y,M,y,_),za.initNonuniformCatmullRom(l.z,m.z,u.z,p.z,M,y,_)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(l.x,m.x,u.x,p.x,this.tension),Fa.initCatmullRom(l.y,m.y,u.y,p.y,this.tension),za.initCatmullRom(l.z,m.z,u.z,p.z,this.tension));return n.set(Na.calc(f),Fa.calc(f),za.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xl(i,e,t,n,r){const s=(n-e)*.5,a=(r-t)*.5,o=i*i,f=i*o;return(2*t-2*n+s+a)*f+(-3*t+3*n-2*s-a)*o+s*i+t}function qu(i,e){const t=1-i;return t*t*e}function Yu(i,e){return 2*(1-i)*i*e}function Ku(i,e){return i*i*e}function jr(i,e,t,n){return qu(i,e)+Yu(i,t)+Ku(i,n)}function Zu(i,e){const t=1-i;return t*t*t*e}function Ju(i,e){const t=1-i;return 3*t*t*i*e}function Qu(i,e){return 3*(1-i)*i*i*e}function ju(i,e){return i*i*i*e}function es(i,e,t,n,r){return Zu(i,e)+Ju(i,t)+Qu(i,n)+ju(i,r)}class eh extends wi{constructor(e=new ze,t=new ze,n=new ze,r=new ze){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ze){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(es(e,r.x,s.x,a.x,o.x),es(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class th extends wi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(es(e,r.x,s.x,a.x,o.x),es(e,r.y,s.y,a.y,o.y),es(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nh extends wi{constructor(e=new ze,t=new ze){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ze){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ze){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends wi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rh extends wi{constructor(e=new ze,t=new ze,n=new ze){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ze){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(jr(e,r.x,s.x,a.x),jr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ia extends wi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(jr(e,r.x,s.x,a.x),jr(e,r.y,s.y,a.y),jr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sh extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ze){const n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,f=r[a===0?a:a-1],l=r[a],p=r[a>r.length-2?r.length-1:a+1],m=r[a>r.length-3?r.length-1:a+2];return n.set(Xl(o,f.x,l.x,p.x,m.x),Xl(o,f.y,l.y,p.y,m.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ze().fromArray(r))}return this}}var ah=Object.freeze({__proto__:null,ArcCurve:Xu,CatmullRomCurve3:$u,CubicBezierCurve:eh,CubicBezierCurve3:th,EllipseCurve:af,LineCurve:nh,LineCurve3:ih,QuadraticBezierCurve:rh,QuadraticBezierCurve3:ia,SplineCurve:sh});class Fi extends al{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fi(e.radius,e.detail)}}class ll extends tn{constructor(e=[new ze(0,-.5),new ze(.5,0),new ze(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);const s=[],a=[],o=[],f=[],l=[],p=1/t,m=new H,u=new ze,h=new H,M=new H,y=new H;let _=0,x=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:_=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,h.x=x*1,h.y=-_,h.z=x*0,y.copy(h),h.normalize(),f.push(h.x,h.y,h.z);break;case e.length-1:f.push(y.x,y.y,y.z);break;default:_=e[E+1].x-e[E].x,x=e[E+1].y-e[E].y,h.x=x*1,h.y=-_,h.z=x*0,M.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),f.push(h.x,h.y,h.z),y.copy(M)}for(let E=0;E<=t;E++){const I=n+E*p*r,w=Math.sin(I),C=Math.cos(I);for(let R=0;R<=e.length-1;R++){m.x=e[R].x*w,m.y=e[R].y,m.z=e[R].x*C,a.push(m.x,m.y,m.z),u.x=E/t,u.y=R/(e.length-1),o.push(u.x,u.y);const U=f[3*R+0]*w,b=f[3*R+1],P=f[3*R+0]*C;l.push(U,b,P)}}for(let E=0;E<t;E++)for(let I=0;I<e.length-1;I++){const w=I+E*e.length,C=w,R=w+e.length,U=w+e.length+1,b=w+1;s.push(C,R,b),s.push(U,b,R)}this.setIndex(s),this.setAttribute("position",new dt(a,3)),this.setAttribute("uv",new dt(o,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ll(e.points,e.segments,e.phiStart,e.phiLength)}}class Mn extends tn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,p=f+1,m=e/o,u=t/f,h=[],M=[],y=[],_=[];for(let x=0;x<p;x++){const E=x*u-a;for(let I=0;I<l;I++){const w=I*m-s;M.push(w,-E,0),y.push(0,0,1),_.push(I/o),_.push(1-x/f)}}for(let x=0;x<f;x++)for(let E=0;E<o;E++){const I=E+l*x,w=E+l*(x+1),C=E+1+l*(x+1),R=E+1+l*x;h.push(I,w,R),h.push(w,C,R)}this.setIndex(h),this.setAttribute("position",new dt(M,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class cl extends tn{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],f=[],l=[],p=[];let m=e;const u=(t-e)/r,h=new H,M=new ze;for(let y=0;y<=r;y++){for(let _=0;_<=n;_++){const x=s+_/n*a;h.x=m*Math.cos(x),h.y=m*Math.sin(x),f.push(h.x,h.y,h.z),l.push(0,0,1),M.x=(h.x/t+1)/2,M.y=(h.y/t+1)/2,p.push(M.x,M.y)}m+=u}for(let y=0;y<r;y++){const _=y*(n+1);for(let x=0;x<n;x++){const E=x+_,I=E,w=E+n+1,C=E+n+2,R=E+1;o.push(I,w,R),o.push(w,C,R)}}this.setIndex(o),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends tn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const f=Math.min(a+o,Math.PI);let l=0;const p=[],m=new H,u=new H,h=[],M=[],y=[],_=[];for(let x=0;x<=n;x++){const E=[],I=x/n,w=a+I*o,C=e*Math.cos(w),R=Math.sqrt(e*e-C*C);let U=0;x===0&&a===0?U=.5/t:x===n&&f===Math.PI&&(U=-.5/t);for(let b=0;b<=t;b++){const P=b/t,O=r+P*s;m.x=-R*Math.cos(O),m.y=C,m.z=R*Math.sin(O),M.push(m.x,m.y,m.z),u.copy(m).normalize(),y.push(u.x,u.y,u.z),_.push(P+U,1-I),E.push(l++)}p.push(E)}for(let x=0;x<n;x++)for(let E=0;E<t;E++){const I=p[x][E+1],w=p[x][E],C=p[x+1][E],R=p[x+1][E+1];(x!==0||a>0)&&h.push(I,w,R),(x!==n-1||f<Math.PI)&&h.push(w,C,R)}this.setIndex(h),this.setAttribute("position",new dt(M,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lr extends tn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const f=[],l=[],p=[],m=[],u=new H,h=new H,M=new H;for(let y=0;y<=n;y++){const _=a+y/n*o;for(let x=0;x<=r;x++){const E=x/r*s;h.x=(e+t*Math.cos(_))*Math.cos(E),h.y=(e+t*Math.cos(_))*Math.sin(E),h.z=t*Math.sin(_),l.push(h.x,h.y,h.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),M.subVectors(h,u).normalize(),p.push(M.x,M.y,M.z),m.push(x/r),m.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=r;_++){const x=(r+1)*y+_-1,E=(r+1)*(y-1)+_-1,I=(r+1)*(y-1)+_,w=(r+1)*y+_;f.push(x,E,w),f.push(E,I,w)}this.setIndex(f),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(p,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ra extends tn{constructor(e=new ia(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,f=new H,l=new ze;let p=new H;const m=[],u=[],h=[],M=[];y(),this.setIndex(M),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2));function y(){for(let I=0;I<t;I++)_(I);_(s===!1?t:0),E(),x()}function _(I){p=e.getPointAt(I/t,p);const w=a.normals[I],C=a.binormals[I];for(let R=0;R<=r;R++){const U=R/r*Math.PI*2,b=Math.sin(U),P=-Math.cos(U);f.x=P*w.x+b*C.x,f.y=P*w.y+b*C.y,f.z=P*w.z+b*C.z,f.normalize(),u.push(f.x,f.y,f.z),o.x=p.x+n*f.x,o.y=p.y+n*f.y,o.z=p.z+n*f.z,m.push(o.x,o.y,o.z)}}function x(){for(let I=1;I<=t;I++)for(let w=1;w<=r;w++){const C=(r+1)*(I-1)+(w-1),R=(r+1)*I+(w-1),U=(r+1)*I+w,b=(r+1)*(I-1)+w;M.push(C,R,b),M.push(R,U,b)}}function E(){for(let I=0;I<=t;I++)for(let w=0;w<=r;w++)l.x=I/t,l.y=w/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ra(new ah[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Rr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if($l(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if($l(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function mn(i){const e={};for(let t=0;t<i.length;t++){const n=Rr(i[t]);for(const r in n)e[r]=n[r]}return e}function $l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function oh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function of(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const lh={clone:Rr,merge:mn};var ch=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ch,this.fragmentShader=fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uh extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wi extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ql extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zs,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Vo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hh extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dh extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lf extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ph extends lf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Oa=new Pt,Yl=new H,Kl=new H;class mh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,f=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===rs||e.reversedDepth?t.set(.5*a,0,0,.5*a+f,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+f,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Is=new H,Us=new Ei,Qn=new H;class cf extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Is,Us,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Us,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Is,Us,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Is,Us,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new H,Zl=new ze,Jl=new ze;class Nn extends cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Zl,Jl),t.subVectors(Jl,Zl)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const f=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/f,t-=a.offsetY*n/l,r*=a.width/f,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fl extends cf{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=p*this.view.offsetY,f=o-p*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gh extends mh{constructor(){super(new fl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xh extends lf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const gr=-90,xr=1;class _h extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(gr,xr,e,t);r.layers=this.layers,this.add(r);const s=new Nn(gr,xr,e,t);s.layers=this.layers,this.add(s);const a=new Nn(gr,xr,e,t);a.layers=this.layers,this.add(a);const o=new Nn(gr,xr,e,t);o.layers=this.layers,this.add(o);const f=new Nn(gr,xr,e,t);f.layers=this.layers,this.add(f);const l=new Nn(gr,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,f]=t;for(const l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,f,l,p]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(m,u,h),e.xr.enabled=M,n.texture.needsPMREMUpdate=!0}}class vh extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Ql=new Pt;class Mh{constructor(e,t,n=0,r=1/0){this.ray=new tf(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(e,t=!0,n=[]){return Fo(e,this,n,t),n.sort(jl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Fo(e[r],this,n,t);return n.sort(jl),n}}function jl(i,e){return i.distance-e.distance}function Fo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Fo(s[a],e,t,!0)}}const xl=class xl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};xl.prototype.isMatrix2=!0;let ec=xl;function tc(i,e,t,n){const r=Sh(n);switch(t){case Yc:return i*e;case Yo:return i*e/r.components*r.byteLength;case Ko:return i*e/r.components*r.byteLength;case Ji:return i*e*2/r.components*r.byteLength;case Zo:return i*e*2/r.components*r.byteLength;case Kc:return i*e*3/r.components*r.byteLength;case qn:return i*e*4/r.components*r.byteLength;case Jo:return i*e*4/r.components*r.byteLength;case Hs:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(e,8)/4;case so:case oo:return Math.max(i,8)*Math.max(e,8)/2;case co:case fo:case ho:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case Ys:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Po:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Io:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ks:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sh(i){switch(i){case An:case Wc:return{byteLength:1,components:1};case ns:case Xc:case li:return{byteLength:2,components:1};case $o:case qo:return{byteLength:2,components:4};case oi:case Xo:case $n:return{byteLength:4,components:1};case $c:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ho}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ho);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ff(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function bh(i){const e=new WeakMap;function t(o,f){const l=o.array,p=o.usage,m=l.byteLength,u=i.createBuffer();i.bindBuffer(f,u),i.bufferData(f,l,p),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,f,l){const p=f.array,m=f.updateRanges;if(i.bindBuffer(l,o),m.length===0)i.bufferSubData(l,0,p);else{m.sort((h,M)=>h.start-M.start);let u=0;for(let h=1;h<m.length;h++){const M=m[u],y=m[h];y.start<=M.start+M.count+1?M.count=Math.max(M.count,y.start+y.count-M.start):(++u,m[u]=y)}m.length=u+1;for(let h=0,M=m.length;h<M;h++){const y=m[h];i.bufferSubData(l,y.start*p.BYTES_PER_ELEMENT,p,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:s,update:a}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eh=`#ifdef USE_ALPHAHASH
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
#endif`,wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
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
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ih=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fh=`#ifdef USE_IRIDESCENCE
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
#endif`,zh=`#ifdef USE_BUMPMAP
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$h=`#define PI 3.141592653589793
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
} // validated`,qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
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
#endif`,Sd=`uniform sampler2D dfgLUT;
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
}`,bd=`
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wd=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$d=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:yh,alphahash_pars_fragment:Eh,alphamap_fragment:wh,alphamap_pars_fragment:Th,alphatest_fragment:Ah,alphatest_pars_fragment:Rh,aomap_fragment:Ch,aomap_pars_fragment:Ph,batching_pars_vertex:Lh,batching_vertex:Dh,begin_vertex:Ih,beginnormal_vertex:Uh,bsdfs:Nh,iridescence_fragment:Fh,bumpmap_pars_fragment:zh,clipping_planes_fragment:Oh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:kh,clipping_planes_vertex:Gh,color_fragment:Hh,color_pars_fragment:Vh,color_pars_vertex:Wh,color_vertex:Xh,common:$h,cube_uv_reflection_fragment:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Kh,displacementmap_vertex:Zh,emissivemap_fragment:Jh,emissivemap_pars_fragment:Qh,colorspace_fragment:jh,colorspace_pars_fragment:ed,envmap_fragment:td,envmap_common_pars_fragment:nd,envmap_pars_fragment:id,envmap_pars_vertex:rd,envmap_physical_pars_fragment:md,envmap_vertex:sd,fog_vertex:ad,fog_pars_vertex:od,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:ud,lights_lambert_fragment:hd,lights_lambert_pars_fragment:dd,lights_pars_begin:pd,lights_toon_fragment:gd,lights_toon_pars_fragment:xd,lights_phong_fragment:_d,lights_phong_pars_fragment:vd,lights_physical_fragment:Md,lights_physical_pars_fragment:Sd,lights_fragment_begin:bd,lights_fragment_maps:yd,lights_fragment_end:Ed,lightprobes_pars_fragment:wd,logdepthbuf_fragment:Td,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Id,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Nd,morphinstance_vertex:Fd,morphcolor_vertex:zd,morphnormal_vertex:Od,morphtarget_pars_vertex:Bd,morphtarget_vertex:kd,normal_fragment_begin:Gd,normal_fragment_maps:Hd,normal_pars_fragment:Vd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:$d,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Yd,clearcoat_pars_fragment:Kd,iridescence_pars_fragment:Zd,opaque_fragment:Jd,packing:Qd,premultiplied_alpha_fragment:jd,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:sp,shadowmap_pars_vertex:ap,shadowmap_vertex:op,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:fp,skinning_vertex:up,skinnormal_vertex:hp,specularmap_fragment:dp,specularmap_pars_fragment:pp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:xp,transmission_pars_fragment:_p,uv_pars_fragment:vp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:yp,background_frag:Ep,backgroundCube_vert:wp,backgroundCube_frag:Tp,cube_vert:Ap,cube_frag:Rp,depth_vert:Cp,depth_frag:Pp,distance_vert:Lp,distance_frag:Dp,equirect_vert:Ip,equirect_frag:Up,linedashed_vert:Np,linedashed_frag:Fp,meshbasic_vert:zp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:kp,meshmatcap_vert:Gp,meshmatcap_frag:Hp,meshnormal_vert:Vp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:$p,meshphysical_vert:qp,meshphysical_frag:Yp,meshtoon_vert:Kp,meshtoon_frag:Zp,points_vert:Jp,points_frag:Qp,shadow_vert:jp,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},ni={basic:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:mn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:mn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:mn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:mn([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:mn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:mn([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:mn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:mn([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:mn([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:mn([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const Ns={r:0,b:0,g:0},i0=new Pt,uf=new nt;uf.set(-1,0,0,0,1,0,0,0,1);function r0(i,e,t,n,r,s){const a=new Ye(0);let o=r===!0?0:1,f,l,p=null,m=0,u=null;function h(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){const w=E.backgroundBlurriness>0;I=e.get(I,w)}return I}function M(E){let I=!1;const w=h(E);w===null?_(a,o):w&&w.isColor&&(_(w,1),I=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,I){const w=h(I);w&&(w.isCubeTexture||w.mapping===na)?(l===void 0&&(l=new bt(new Ni(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Rr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(I.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uf),l.material.toneMapped=gt.getTransfer(w.colorSpace)!==Dt,(p!==w||m!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,p=w,m=w.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(f===void 0&&(f=new bt(new Mn(2,2),new fi({name:"BackgroundMaterial",uniforms:Rr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=w,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=gt.getTransfer(w.colorSpace)!==Dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),f.material.uniforms.uvTransform.value.copy(w.matrix),(p!==w||m!==w.version||u!==i.toneMapping)&&(f.material.needsUpdate=!0,p=w,m=w.version,u=i.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function _(E,I){E.getRGB(Ns,of(i)),t.buffers.color.setClear(Ns.r,Ns.g,Ns.b,I,s)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,I=1){a.set(E),o=I,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:M,addToRenderList:y,dispose:x}}function s0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o($,N,G,T,L){let B=!1;const k=m($,T,G,N);s!==k&&(s=k,l(s.object)),B=h($,T,G,L),B&&M($,T,G,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,w($,N,G,T),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function f(){return i.createVertexArray()}function l($){return i.bindVertexArray($)}function p($){return i.deleteVertexArray($)}function m($,N,G,T){const L=T.wireframe===!0;let B=n[N.id];B===void 0&&(B={},n[N.id]=B);const k=$.isInstancedMesh===!0?$.id:0;let D=B[k];D===void 0&&(D={},B[k]=D);let q=D[G.id];q===void 0&&(q={},D[G.id]=q);let z=q[L];return z===void 0&&(z=u(f()),q[L]=z),z}function u($){const N=[],G=[],T=[];for(let L=0;L<t;L++)N[L]=0,G[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:T,object:$,attributes:{},index:null}}function h($,N,G,T){const L=s.attributes,B=N.attributes;let k=0;const D=G.getAttributes();for(const q in D)if(D[q].location>=0){const ne=L[q];let me=B[q];if(me===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(me=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(me=$.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;k++}return s.attributesNum!==k||s.index!==T}function M($,N,G,T){const L={},B=N.attributes;let k=0;const D=G.getAttributes();for(const q in D)if(D[q].location>=0){let ne=B[q];ne===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(ne=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(ne=$.instanceColor));const me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),L[q]=me,k++}s.attributes=L,s.attributesNum=k,s.index=T}function y(){const $=s.newAttributes;for(let N=0,G=$.length;N<G;N++)$[N]=0}function _($){x($,0)}function x($,N){const G=s.newAttributes,T=s.enabledAttributes,L=s.attributeDivisors;G[$]=1,T[$]===0&&(i.enableVertexAttribArray($),T[$]=1),L[$]!==N&&(i.vertexAttribDivisor($,N),L[$]=N)}function E(){const $=s.newAttributes,N=s.enabledAttributes;for(let G=0,T=N.length;G<T;G++)N[G]!==$[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function I($,N,G,T,L,B,k){k===!0?i.vertexAttribIPointer($,N,G,L,B):i.vertexAttribPointer($,N,G,T,L,B)}function w($,N,G,T){y();const L=T.attributes,B=G.getAttributes(),k=N.defaultAttributeValues;for(const D in B){const q=B[D];if(q.location>=0){let z=L[D];if(z===void 0&&(D==="instanceMatrix"&&$.instanceMatrix&&(z=$.instanceMatrix),D==="instanceColor"&&$.instanceColor&&(z=$.instanceColor)),z!==void 0){const ne=z.normalized,me=z.itemSize,Ce=e.get(z);if(Ce===void 0)continue;const at=Ce.buffer,rt=Ce.type,Ze=Ce.bytesPerElement,ie=rt===i.INT||rt===i.UNSIGNED_INT||z.gpuType===Xo;if(z.isInterleavedBufferAttribute){const fe=z.data,Le=fe.stride,qe=z.offset;if(fe.isInstancedInterleavedBuffer){for(let Pe=0;Pe<q.locationSize;Pe++)x(q.location+Pe,fe.meshPerAttribute);$.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<q.locationSize;Pe++)_(q.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Pe=0;Pe<q.locationSize;Pe++)I(q.location+Pe,me/q.locationSize,rt,ne,Le*Ze,(qe+me/q.locationSize*Pe)*Ze,ie)}else{if(z.isInstancedBufferAttribute){for(let fe=0;fe<q.locationSize;fe++)x(q.location+fe,z.meshPerAttribute);$.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let fe=0;fe<q.locationSize;fe++)_(q.location+fe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let fe=0;fe<q.locationSize;fe++)I(q.location+fe,me/q.locationSize,rt,ne,me*Ze,me/q.locationSize*fe*Ze,ie)}}else if(k!==void 0){const ne=k[D];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(q.location,ne);break;case 3:i.vertexAttrib3fv(q.location,ne);break;case 4:i.vertexAttrib4fv(q.location,ne);break;default:i.vertexAttrib1fv(q.location,ne)}}}}E()}function C(){P();for(const $ in n){const N=n[$];for(const G in N){const T=N[G];for(const L in T){const B=T[L];for(const k in B)p(B[k].object),delete B[k];delete T[L]}}delete n[$]}}function R($){if(n[$.id]===void 0)return;const N=n[$.id];for(const G in N){const T=N[G];for(const L in T){const B=T[L];for(const k in B)p(B[k].object),delete B[k];delete T[L]}}delete n[$.id]}function U($){for(const N in n){const G=n[N];for(const T in G){const L=G[T];if(L[$.id]===void 0)continue;const B=L[$.id];for(const k in B)p(B[k].object),delete B[k];delete L[$.id]}}}function b($){for(const N in n){const G=n[N],T=$.isInstancedMesh===!0?$.id:0,L=G[T];if(L!==void 0){for(const B in L){const k=L[B];for(const D in k)p(k[D].object),delete k[D];delete L[B]}delete G[T],Object.keys(G).length===0&&delete n[N]}}}function P(){O(),a=!0,s!==r&&(s=r,l(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:O,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:_,disableUnusedAttributes:E}}function a0(i,e,t){let n;function r(f){n=f}function s(f,l){i.drawArrays(n,f,l),t.update(l,n,1)}function a(f,l,p){p!==0&&(i.drawArraysInstanced(n,f,l,p),t.update(l,n,p))}function o(f,l,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,l,0,p);let u=0;for(let h=0;h<p;h++)u+=l[h];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function o0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(U){return!(U!==qn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const b=U===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==An&&U!==$n&&!b&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const p=f(l);p!==l&&(Ke("WebGLRenderer:",l,"not supported, using",p,"instead."),l=p);const m=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:M,maxTextureSize:y,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:w,maxSamples:C,samples:R}}function l0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Di,o=new nt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){const h=m.length!==0||u||n!==0||r;return r=u,n=m.length,h},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,u){t=p(m,u,0)},this.setState=function(m,u,h){const M=m.clippingPlanes,y=m.clipIntersection,_=m.clipShadows,x=i.get(m);if(!r||M===null||M.length===0||s&&!_)s?p(null):l();else{const E=s?0:n,I=E*4;let w=x.clippingState||null;f.value=w,w=p(M,u,I,h);for(let C=0;C!==I;++C)w[C]=t[C];x.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(m,u,h,M){const y=m!==null?m.length:0;let _=null;if(y!==0){if(_=f.value,M!==!0||_===null){const x=h+y*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(_===null||_.length<x)&&(_=new Float32Array(x));for(let I=0,w=h;I!==y;++I,w+=4)a.copy(m[I]).applyMatrix4(E,o),a.normal.toArray(_,w),_[w+3]=a.constant}f.value=_,f.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}const Er=4,c0=6,f0=20,u0=256,Wr=new fl,nc=new Ye;let Ba=null,ka=0,Ga=0,Ha=!1;const h0=new H,Hi=new H;class ic{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=h0}=s;Ba=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,n,r,f,o),t>0&&this._blur(f,0,0,t),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ba,ka,Ga),this._renderer.xr.enabled=Ha,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ba=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:li,format:qn,colorSpace:Js,depthBuffer:!1},r=rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rc(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=d0(s)),this._blurMaterial=m0(s,e,t),this._ggxMaterial=p0(s,e,t)}return r}_compileMaterial(e){const t=new bt(new tn,e);this._renderer.compile(t,Wr)}_sceneToCubeUV(e,t,n,r,s){const f=new Nn(90,1,t,n),l=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],m=this._renderer,u=m.autoClear,h=m.toneMapping;m.getClearColor(nc),m.toneMapping=si,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new bt(new Ni,new Gn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,_=y.material;let x=!1;const E=e.background;E?E.isColor&&(_.color.copy(E),e.background=null,x=!0):(_.color.copy(nc),x=!0);for(let I=0;I<6;I++){const w=I%3;w===0?(f.up.set(0,l[I],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x+p[I],s.y,s.z)):w===1?(f.up.set(0,0,l[I]),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y+p[I],s.z)):(f.up.set(0,l[I],0),f.position.set(s.x,s.y,s.z),f.lookAt(s.x,s.y,s.z+p[I]));const C=this._cubeSize;_r(r,w*C,I>2?C:0,C,C),m.setRenderTarget(r),x&&m.render(y,f),m.render(e,f)}m.toneMapping=h,m.autoClear=u,e.background=E}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Zi||e.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const f=this._cubeSize;_r(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(a,Wr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const f=a.uniforms,l=n/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),m=Math.sqrt(l*l-p*p),u=l*1.25,h=m*u,{_lodMax:M}=this,y=this._sizeLods[n],_=3*y*(n>M-Er?n-M+Er:0),x=4*(this._cubeSize-y);f.envMap.value=e.texture,f.roughness.value=h,f.mipInt.value=M-t,_r(s,_,x,3*y,2*y),r.setRenderTarget(s),r.render(o,Wr),f.envMap.value=s.texture,f.roughness.value=0,f.mipInt.value=M-n,_r(e,_,x,3*y,2*y),r.setRenderTarget(e),r.render(o,Wr)}_blur(e,t,n,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,n,a),this._blurPass(s,e,n,n,a)}_blurPass(e,t,n,r,s){const a=this._renderer,o=this._blurMaterial,f=this._lodMeshes[r];f.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;const p=this._sizeLods[r],m=3*p*(r>this._lodMax-Er?r-this._lodMax+Er:0),u=4*(this._cubeSize-p);_r(t,m,u,3*p,2*p),a.setRenderTarget(t),a.render(f,Wr)}}function d0(i){const e=[],t=[];let n=i;const r=i-Er+1+c0;for(let s=0;s<r;s++){const a=Math.pow(2,n);e.push(a);const o=1/(a-2),f=-o,l=1+o,p=[f,f,l,f,l,l,f,f,l,l,f,l],m=6,u=6,h=3,M=new Float32Array(h*u*m),y=new Float32Array(h*u*m);for(let x=0;x<m;x++){const E=x%3*2/3-1,I=x>2?0:-1,w=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];M.set(w,h*u*x);for(let C=0;C<u;C++){const R=p[C*2]*2-1,U=p[C*2+1]*2-1;x===0?Hi.set(1,U,R):x===1?Hi.set(-R,1,-U):x===2?Hi.set(-R,U,1):x===3?Hi.set(-1,U,-R):x===4?Hi.set(-R,-1,U):Hi.set(R,U,-1),Hi.toArray(y,(x*u+C)*h)}}const _=new tn;_.setAttribute("position",new Cn(M,h)),_.setAttribute("outputDirection",new Cn(y,h)),t.push(new bt(_,null)),n>Er&&n--}return{lodMeshes:t,sizeLods:e}}function rc(i,e,t){const n=new Yn(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function p0(i,e,t){return new fi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:u0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function m0(i,e,t){return new fi({name:"SphericalGaussianBlur",defines:{SAMPLES:f0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function sc(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ac(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function sa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class hf extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new rf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ni(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Mi});s.uniforms.tEquirect.value=t;const a=new bt(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=hn),new _h(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function g0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,h=!1){return u==null?null:h?a(u):s(u)}function s(u){if(u&&u.isTexture){const h=u.mapping;if(h===ua||h===ha)if(e.has(u)){const M=e.get(u).texture;return o(M,u.mapping)}else{const M=u.image;if(M&&M.height>0){const y=new hf(M.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const h=u.mapping,M=h===ua||h===ha,y=h===Zi||h===Ar;if(M||y){let _=t.get(u);const x=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new ic(i)),_=M?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{const E=u.image;return M&&E&&E.height>0||y&&E&&f(E)?(n===null&&(n=new ic(i)),_=M?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",p),_.texture):null}}}return u}function o(u,h){return h===ua?u.mapping=Zi:h===ha&&(u.mapping=Ar),u}function f(u){let h=0;const M=6;for(let y=0;y<M;y++)u[y]!==void 0&&h++;return h===M}function l(u){const h=u.target;h.removeEventListener("dispose",l);const M=e.get(h);M!==void 0&&(e.delete(h),M.dispose())}function p(u){const h=u.target;h.removeEventListener("dispose",p);const M=t.get(h);M!==void 0&&(t.delete(h),M.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function x0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&wr("WebGLRenderer: "+n+" extension not supported."),r}}}function _0(i,e,t,n){const r={},s=new WeakMap;function a(m){const u=m.target;u.index!==null&&e.remove(u.index);for(const M in u.attributes)e.remove(u.attributes[M]);u.removeEventListener("dispose",a),delete r[u.id];const h=s.get(u);h&&(e.remove(h),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(m,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function f(m){const u=m.attributes;for(const h in u)e.update(u[h],i.ARRAY_BUFFER)}function l(m){const u=[],h=m.index,M=m.attributes.position;let y=0;if(M===void 0)return;if(h!==null){const E=h.array;y=h.version;for(let I=0,w=E.length;I<w;I+=3){const C=E[I+0],R=E[I+1],U=E[I+2];u.push(C,R,R,U,U,C)}}else{const E=M.array;y=M.version;for(let I=0,w=E.length/3-1;I<w;I+=3){const C=I+0,R=I+1,U=I+2;u.push(C,R,R,U,U,C)}}const _=new(M.count>=65535?ef:jc)(u,1);_.version=y;const x=s.get(m);x&&e.remove(x),s.set(m,_)}function p(m){const u=s.get(m);if(u){const h=m.index;h!==null&&u.version<h.version&&l(m)}else l(m);return s.get(m)}return{get:o,update:f,getWireframeAttribute:p}}function v0(i,e,t){let n;function r(m){n=m}let s,a;function o(m){s=m.type,a=m.bytesPerElement}function f(m,u){i.drawElements(n,u,s,m*a),t.update(u,n,1)}function l(m,u,h){h!==0&&(i.drawElementsInstanced(n,u,s,m*a,h),t.update(u,n,h))}function p(m,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,m,0,h);let y=0;for(let _=0;_<h;_++)y+=u[_];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=p}function M0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function S0(i,e,t){const n=new WeakMap,r=new Vt;function s(a,o,f){const l=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=p!==void 0?p.length:0;let u=n.get(o);if(u===void 0||u.count!==m){let O=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",O)};var h=O;u!==void 0&&u.texture.dispose();const M=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],I=o.morphAttributes.color||[];let w=0;M===!0&&(w=1),y===!0&&(w=2),_===!0&&(w=3);let C=o.attributes.position.count*w,R=1;C>e.maxTextureSize&&(R=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const U=new Float32Array(C*R*4*m),b=new Jc(U,C,R,m);b.type=$n,b.needsUpdate=!0;const P=w*4;for(let $=0;$<m;$++){const N=x[$],G=E[$],T=I[$],L=C*R*4*$;for(let B=0;B<N.count;B++){const k=B*P;M===!0&&(r.fromBufferAttribute(N,B),U[L+k+0]=r.x,U[L+k+1]=r.y,U[L+k+2]=r.z,U[L+k+3]=0),y===!0&&(r.fromBufferAttribute(G,B),U[L+k+4]=r.x,U[L+k+5]=r.y,U[L+k+6]=r.z,U[L+k+7]=0),_===!0&&(r.fromBufferAttribute(T,B),U[L+k+8]=r.x,U[L+k+9]=r.y,U[L+k+10]=r.z,U[L+k+11]=T.itemSize===4?r.w:1)}}u={count:m,texture:b,size:new ze(C,R)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let M=0;for(let _=0;_<l.length;_++)M+=l[_];const y=o.morphTargetsRelative?1:1-M;f.getUniforms().setValue(i,"morphTargetBaseInfluence",y),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function b0(i,e,t,n,r){let s=new WeakMap;function a(l){const p=r.render.frame,m=l.geometry,u=e.get(l,m);if(s.get(u)!==p&&(e.update(u),s.set(u,p)),l.isInstancedMesh&&(l.hasEventListener("dispose",f)===!1&&l.addEventListener("dispose",f),s.get(l)!==p&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,p))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==p&&(h.update(),s.set(h,p))}return u}function o(){s=new WeakMap}function f(l){const p=l.target;p.removeEventListener("dispose",f),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}const y0={[zc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Hc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function E0(i,e,t,n,r,s){const a=new Yn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,f=null;const l=new tn;l.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new dt([0,2,0,0,2,0],2));const p=new uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new bt(l,p),u=new fl(-1,1,1,-1,0,1);let h=null,M=null,y=!1,_,x=null,E=[],I=!1;this.setSize=function(w,C){a.setSize(w,C),o!==null&&o.setSize(w,C),f!==null&&f.setSize(w,C);for(let R=0;R<E.length;R++){const U=E[R];U.setSize&&U.setSize(w,C)}},this.setEffects=function(w){E=w,I=E.length>0&&E[0].isRenderPass===!0;const C=a.width,R=a.height;E.length>0&&o===null&&(o=new Yn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}),f=new Yn(C,R,{type:li,depthBuffer:!1,stencilBuffer:!1}));for(let U=0;U<E.length;U++){const b=E[U];b.setSize&&b.setSize(C,R)}},this.begin=function(w,C){if(y||w.toneMapping===si&&E.length===0)return!1;if(x=C,C!==null){const R=C.width,U=C.height;(a.width!==R||a.height!==U)&&this.setSize(R,U)}return I===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=si,!0},this.hasRenderPass=function(){return I},this.end=function(w,C){w.toneMapping=_,y=!0;let R=a,U=o;for(let b=0;b<E.length;b++){const P=E[b];P.enabled!==!1&&(P.render(w,U,R,C),P.needsSwap!==!1&&(R=U,U=U===o?f:o))}if(h!==w.outputColorSpace||M!==w.toneMapping){h=w.outputColorSpace,M=w.toneMapping,p.defines={},gt.getTransfer(h)===Dt&&(p.defines.SRGB_TRANSFER="");const b=y0[M];b&&(p.defines[b]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(x),w.render(m,u),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),l.dispose(),p.dispose()}}const df=new xn,zo=new as(1,1),pf=new Jc,mf=new Tu,gf=new rf,oc=[],lc=[],cc=new Float32Array(16),fc=new Float32Array(9),uc=new Float32Array(4);function Dr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=oc[r];if(s===void 0&&(s=new Float32Array(r),oc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function aa(i,e){let t=lc[e];t===void 0&&(t=new Int32Array(e),lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function A0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function R0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function C0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;uc.set(n),i.uniformMatrix2fv(this.addr,!1,uc),en(t,n)}}function P0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;fc.set(n),i.uniformMatrix3fv(this.addr,!1,fc),en(t,n)}}function L0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;cc.set(n),i.uniformMatrix4fv(this.addr,!1,cc),en(t,n)}}function D0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function N0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function F0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function O0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function B0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function k0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(zo.compareFunction=t.isReversedDepthBuffer()?jo:Qo,s=zo):s=df,t.setTexture2D(e||s,r)}function G0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||mf,r)}function H0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||gf,r)}function V0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||pf,r)}function W0(i){switch(i){case 5126:return w0;case 35664:return T0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return I0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return F0;case 36294:return z0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}function X0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){const t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function q0(i,e){const t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Y0(i,e){const t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function K0(i,e){const t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z0(i,e){const t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function J0(i,e){const t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q0(i,e){i.uniform1iv(this.addr,e)}function j0(i,e){i.uniform2iv(this.addr,e)}function em(i,e){i.uniform3iv(this.addr,e)}function tm(i,e){i.uniform4iv(this.addr,e)}function nm(i,e){i.uniform1uiv(this.addr,e)}function im(i,e){i.uniform2uiv(this.addr,e)}function rm(i,e){i.uniform3uiv(this.addr,e)}function sm(i,e){i.uniform4uiv(this.addr,e)}function am(i,e,t){const n=this.cache,r=e.length,s=aa(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=zo:a=df;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function om(i,e,t){const n=this.cache,r=e.length,s=aa(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||mf,s[a])}function lm(i,e,t){const n=this.cache,r=e.length,s=aa(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||gf,s[a])}function cm(i,e,t){const n=this.cache,r=e.length,s=aa(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||pf,s[a])}function fm(i){switch(i){case 5126:return X0;case 35664:return $0;case 35665:return q0;case 35666:return Y0;case 35674:return K0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return im;case 36295:return rm;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}class um{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}}class hm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fm(t.type)}}class dm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Va=/(\w+)(\])?(\[|\.)?/g;function hc(i,e){i.seq.push(e),i.map[e.id]=e}function pm(i,e,t){const n=i.name,r=n.length;for(Va.lastIndex=0;;){const s=Va.exec(n),a=Va.lastIndex;let o=s[1];const f=s[2]==="]",l=s[3];if(f&&(o=o|0),l===void 0||l==="["&&a+2===r){hc(t,l===void 0?new um(o,i,e):new hm(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new dm(o),hc(t,m)),t=m}}}class $s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),f=e.getUniformLocation(t,o.name);pm(o,f,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function dc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mm=37297;let gm=0;function xm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const pc=new nt;function _m(i){gt._getMatrix(pc,gt.workingColorSpace,i);const e=`mat3( ${pc.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+xm(i.getShaderSource(e),o)}else return s}function vm(i,e){const t=_m(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Mm={[zc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[Wo]:"ACESFilmic",[Gc]:"AgX",[Hc]:"Neutral",[kc]:"Custom"};function Sm(i,e){const t=Mm[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fs=new H;function bm(){gt.getLuminanceCoefficients(Fs);const i=Fs.x.toFixed(4),e=Fs.y.toFixed(4),t=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function Em(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Yr(i){return i!==""}function gc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(i){return i.replace(Tm,Rm)}const Am=new Map;function Rm(i,e){let t=lt[e];if(t===void 0){const n=Am.get(e);if(n!==void 0)t=lt[n],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Oo(t)}const Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(i){return i.replace(Cm,Pm)}function Pm(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Lm={[Gs]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Dm(i){return Lm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Im={[Zi]:"ENVMAP_TYPE_CUBE",[Ar]:"ENVMAP_TYPE_CUBE",[na]:"ENVMAP_TYPE_CUBE_UV"};function Um(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Im[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Nm={[Ar]:"ENVMAP_MODE_REFRACTION"};function Fm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const zm={[Vo]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function Om(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zm[i.combine]||"ENVMAP_BLENDING_NONE"}function Bm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function km(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const f=Dm(t),l=Um(t),p=Fm(t),m=Om(t),u=Bm(t),h=ym(t),M=Em(s),y=r.createProgram();let _,x,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Yr).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Yr).join(`
`),x.length>0&&(x+=`
`)):(_=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),x=[vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",t.envMap?"#define "+m:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?lt.tonemapping_pars_fragment:"",t.toneMapping!==si?Sm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,vm("linearToOutputTexel",t.outputColorSpace),bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Oo(a),a=gc(a,t),a=xc(a,t),o=Oo(o),o=gc(o,t),o=xc(o,t),a=_c(a),o=_c(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const I=E+_+a,w=E+x+o,C=dc(r,r.VERTEX_SHADER,I),R=dc(r,r.FRAGMENT_SHADER,w);r.attachShader(y,C),r.attachShader(y,R),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function U($){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(y)||"",G=r.getShaderInfoLog(C)||"",T=r.getShaderInfoLog(R)||"",L=N.trim(),B=G.trim(),k=T.trim();let D=!0,q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,C,R);else{const z=mc(r,C,"vertex"),ne=mc(r,R,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+L+`
`+z+`
`+ne)}else L!==""?Ke("WebGLProgram: Program Info Log:",L):(B===""||k==="")&&(q=!1);q&&($.diagnostics={runnable:D,programLog:L,vertexShader:{log:B,prefix:_},fragmentShader:{log:k,prefix:x}})}r.deleteShader(C),r.deleteShader(R),b=new $s(r,y),P=wm(r,y)}let b;this.getUniforms=function(){return b===void 0&&U(this),b};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(y,mm)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=R,this}let Gm=0;class Hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vm(e),t.set(e,n)),n}}class Vm{constructor(e){this.id=Gm++,this.code=e,this.usedTimes=0}}function Wm(i){return i===Ji||i===Ys||i===Ks}function Xm(i,e,t,n,r,s){const a=new nl,o=new Hm,f=new Set,l=[],p=new Map,m=n.logarithmicDepthBuffer;let u=n.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return f.add(b),b===0?"uv":`uv${b}`}function y(b,P,O,$,N,G){const T=$.fog,L=N.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?$.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=e.get(b.envMap||B,k),q=D&&D.mapping===na?D.image.height:null,z=h[b.type];b.precision!==null&&(u=n.getMaxPrecision(b.precision),u!==b.precision&&Ke("WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const ne=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,me=ne!==void 0?ne.length:0;let Ce=0;L.morphAttributes.position!==void 0&&(Ce=1),L.morphAttributes.normal!==void 0&&(Ce=2),L.morphAttributes.color!==void 0&&(Ce=3);let at,rt,Ze,ie;if(z){const It=ni[z];at=It.vertexShader,rt=It.fragmentShader}else{at=b.vertexShader,rt=b.fragmentShader;const It=o.getVertexShaderStage(b),St=o.getFragmentShaderStage(b);o.update(b,It,St),Ze=It.id,ie=St.id}const fe=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),qe=N.isInstancedMesh===!0,Pe=N.isBatchedMesh===!0,Je=!!b.map,Bt=!!b.matcap,Qe=!!D,pt=!!b.aoMap,ut=!!b.lightMap,et=!!b.bumpMap&&b.wireframe===!1,Et=!!b.normalMap,Lt=!!b.displacementMap,Ut=!!b.emissiveMap,zt=!!b.metalnessMap,Nt=!!b.roughnessMap,Z=b.anisotropy>0,Kt=b.clearcoat>0,Mt=b.dispersion>0,F=b.retroreflectivity>0,S=b.iridescence>0,J=b.sheen>0,ee=b.transmission>0,re=Z&&!!b.anisotropyMap,ge=Kt&&!!b.clearcoatMap,_e=Kt&&!!b.clearcoatNormalMap,se=Kt&&!!b.clearcoatRoughnessMap,ae=S&&!!b.iridescenceMap,Me=S&&!!b.iridescenceThicknessMap,ke=J&&!!b.sheenColorMap,be=J&&!!b.sheenRoughnessMap,xe=!!b.specularMap,Ue=!!b.specularColorMap,$e=!!b.specularIntensityMap,tt=ee&&!!b.transmissionMap,K=ee&&!!b.thicknessMap,ve=!!b.gradientMap,ce=!!b.alphaMap,Se=b.alphaTest>0,Te=!!b.alphaHash,he=!!b.extensions;let He=si;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(He=i.toneMapping);const Ne={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:rt,defines:b.defines,customVertexShaderID:Ze,customFragmentShaderID:ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Pe,batchingColor:Pe&&N._colorsTexture!==null,instancing:qe,instancingColor:qe&&N.instanceColor!==null,instancingMorph:qe&&N.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Je,matcap:Bt,envMap:Qe,envMapMode:Qe&&D.mapping,envMapCubeUVHeight:q,aoMap:pt,lightMap:ut,bumpMap:et,normalMap:Et,displacementMap:Lt,emissiveMap:Ut,normalMapObjectSpace:Et&&b.normalMapType===$f,normalMapTangentSpace:Et&&b.normalMapType===Zs,packedNormalMap:Et&&b.normalMapType===Zs&&Wm(b.normalMap.format),metalnessMap:zt,roughnessMap:Nt,anisotropy:Z,anisotropyMap:re,clearcoat:Kt,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:se,dispersion:Mt,retroreflection:F,iridescence:S,iridescenceMap:ae,iridescenceThicknessMap:Me,sheen:J,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:xe,specularColorMap:Ue,specularIntensityMap:$e,transmission:ee,transmissionMap:tt,thicknessMap:K,gradientMap:ve,opaque:b.transparent===!1&&b.blending===Kr&&b.alphaToCoverage===!1,alphaMap:ce,alphaTest:Se,alphaHash:Te,combine:b.combine,mapUv:Je&&M(b.map.channel),aoMapUv:pt&&M(b.aoMap.channel),lightMapUv:ut&&M(b.lightMap.channel),bumpMapUv:et&&M(b.bumpMap.channel),normalMapUv:Et&&M(b.normalMap.channel),displacementMapUv:Lt&&M(b.displacementMap.channel),emissiveMapUv:Ut&&M(b.emissiveMap.channel),metalnessMapUv:zt&&M(b.metalnessMap.channel),roughnessMapUv:Nt&&M(b.roughnessMap.channel),anisotropyMapUv:re&&M(b.anisotropyMap.channel),clearcoatMapUv:ge&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:_e&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&M(b.sheenRoughnessMap.channel),specularMapUv:xe&&M(b.specularMap.channel),specularColorMapUv:Ue&&M(b.specularColorMap.channel),specularIntensityMapUv:$e&&M(b.specularIntensityMap.channel),transmissionMapUv:tt&&M(b.transmissionMap.channel),thicknessMapUv:K&&M(b.thicknessMap.channel),alphaMapUv:ce&&M(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Z),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Je||ce),fog:!!T,useFog:b.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Le,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:He,decodeVideoTexture:Je&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xi,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:he&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&b.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ne.vertexUv1s=f.has(1),Ne.vertexUv2s=f.has(2),Ne.vertexUv3s=f.has(3),f.clear(),Ne}function _(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)P.push(O),P.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(x(P,b),E(P,b),P.push(i.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function x(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numSunLights),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numSunLightShadows),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function E(b,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function I(b){const P=h[b.type];let O;if(P){const $=ni[P];O=lh.clone($.uniforms)}else O=b.uniforms;return O}function w(b,P){let O=p.get(P);return O!==void 0?++O.usedTimes:(O=new km(i,P,b,r),l.push(O),p.set(P,O)),O}function C(b){if(--b.usedTimes===0){const P=l.indexOf(b);l[P]=l[l.length-1],l.pop(),p.delete(b.cacheKey),b.destroy()}}function R(b){o.remove(b)}function U(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:I,acquireProgram:w,releaseProgram:C,releaseShaderCache:R,programs:l,dispose:U}}function $m(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,f){i.get(a)[o]=f}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function o(u,h,M,y,_,x){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:h,material:M,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:_,group:x},i[e]=E):(E.id=u.id,E.object=u,E.geometry=h,E.material=M,E.materialVariant=a(u),E.groupOrder=y,E.renderOrder=u.renderOrder,E.z=_,E.group=x),e++,E}function f(u,h,M,y,_,x,E){E.reversedDepth===!0&&(_=-_);const I=o(u,h,M,y,_,x);M.transmission>0?n.push(I):M.transparent===!0?r.push(I):t.push(I)}function l(u,h,M,y,_,x){const E=o(u,h,M,y,_,x);M.transmission>0?n.unshift(E):M.transparent===!0?r.unshift(E):t.unshift(E)}function p(u,h){t.length>1&&t.sort(u||qm),n.length>1&&n.sort(h||Mc),r.length>1&&r.sort(h||Mc)}function m(){for(let u=e,h=i.length;u<h;u++){const M=i[u];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:f,unshift:l,finish:m,sort:p}}function Ym(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Sc,i.set(n,[a])):r>=s.length?(a=new Sc,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Km(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ye};break;case"SpotLight":t={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Zm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jm=0;function Qm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jm(i){const e=new Km,t=Zm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const r=new H,s=new Pt,a=new Pt;function o(l){let p=0,m=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,M=0,y=0,_=0,x=0,E=0,I=0,w=0,C=0,R=0,U=0,b=0,P=0,O=0;l.sort(Qm);for(let N=0,G=l.length;N<G;N++){const T=l[N],L=T.color,B=T.intensity,k=T.distance;let D=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ji?D=T.shadow.map.texture:D=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)p+=L.r*B,m+=L.g*B,u+=L.b*B;else if(T.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(T.sh.coefficients[q],B);O++}else if(T.isSunLight){const q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,ne=t.get(T);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[M]=ne,n.sunShadowMap[M]=D;const me=z.getViewportCount();for(let Ce=0;Ce<me;Ce++)n.sunShadowMatrix[y+Ce]=z.getMatrix(Ce),n.sunShadowCascade[y+Ce]=z._cascadeData[Ce];y+=me,M++}n.sun[h]=q,h++}else if(T.isDirectionalLight){const q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,ne=t.get(T);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,n.directionalShadow[_]=ne,n.directionalShadowMap[_]=D,n.directionalShadowMatrix[_]=T.shadow.matrix,C++}n.directional[_]=q,_++}else if(T.isSpotLight){const q=e.get(T);q.position.setFromMatrixPosition(T.matrixWorld),q.color.copy(L).multiplyScalar(B),q.distance=k,q.coneCos=Math.cos(T.angle),q.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),q.decay=T.decay,n.spot[E]=q;const z=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,z.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[E]=z.matrix,T.castShadow){const ne=t.get(T);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=D,U++}E++}else if(T.isRectAreaLight){const q=e.get(T);q.color.copy(L).multiplyScalar(B),q.halfWidth.set(T.width*.5,0,0),q.halfHeight.set(0,T.height*.5,0),n.rectArea[I]=q,I++}else if(T.isPointLight){const q=e.get(T);if(q.color.copy(T.color).multiplyScalar(T.intensity),q.distance=T.distance,q.decay=T.decay,T.castShadow){const z=T.shadow,ne=t.get(T);ne.shadowIntensity=z.intensity,ne.shadowBias=z.bias,ne.shadowNormalBias=z.normalBias,ne.shadowRadius=z.radius,ne.shadowMapSize=z.mapSize,ne.shadowCameraNear=z.camera.near,ne.shadowCameraFar=z.camera.far,n.pointShadow[x]=ne,n.pointShadowMap[x]=D,n.pointShadowMatrix[x]=T.shadow.matrix,R++}n.point[x]=q,x++}else if(T.isHemisphereLight){const q=e.get(T);q.skyColor.copy(T.color).multiplyScalar(B),q.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[w]=q,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=u;const $=n.hash;($.sunLength!==h||$.directionalLength!==_||$.pointLength!==x||$.spotLength!==E||$.rectAreaLength!==I||$.hemiLength!==w||$.numSunShadows!==M||$.numDirectionalShadows!==C||$.numPointShadows!==R||$.numSpotShadows!==U||$.numSpotMaps!==b||$.numLightProbes!==O)&&(n.sun.length=h,n.directional.length=_,n.spot.length=E,n.rectArea.length=I,n.point.length=x,n.hemi.length=w,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=U,n.spotShadowMap.length=U,n.spotLightMatrix.length=U+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=O,$.sunLength=h,$.directionalLength=_,$.pointLength=x,$.spotLength=E,$.rectAreaLength=I,$.hemiLength=w,$.numSunShadows=M,$.numDirectionalShadows=C,$.numPointShadows=R,$.numSpotShadows=U,$.numSpotMaps=b,$.numLightProbes=O,n.version=Jm++)}function f(l,p){let m=0,u=0,h=0,M=0,y=0,_=0;const x=p.matrixWorldInverse;for(let E=0,I=l.length;E<I;E++){const w=l[E];if(w.isSunLight){const C=n.sun[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),m++}else if(w.isDirectionalLight){const C=n.directional[u];C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),u++}else if(w.isSpotLight){const C=n.spot[M];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),M++}else if(w.isRectAreaLight){const C=n.rectArea[y];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),a.identity(),s.copy(w.matrixWorld),s.premultiply(x),a.extractRotation(s),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){const C=n.point[h];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(x),h++}else if(w.isHemisphereLight){const C=n.hemi[_];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(x),_++}}}return{setup:o,setupView:f,state:n}}function bc(i){const e=new jm(i),t=[],n=[],r=[];function s(u){m.camera=u,t.length=0,n.length=0,r.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function f(u){r.push(u)}function l(){e.setup(t)}function p(u){e.setupView(t,u)}const m={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:m,setupLights:l,setupLightsView:p,pushLight:a,pushShadow:o,pushLightProbeGrid:f}}function eg(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new bc(i),e.set(r,[o])):s>=a.length?(o=new bc(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`,ig=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],rg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],yc=new Pt,Xr=new H,Wa=new H;function sg(i,e,t){let n=new rl;const r=new ze,s=new ze,a=new Vt,o=new hh,f=new dh,l={},p=t.maxTextureSize,m={[Ki]:vn,[vn]:Ki,[xi]:xi},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const M=new tn;M.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new bt(M,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let x=this.type;this.render=function(R,U,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===Uc&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);const P=i.getRenderTarget(),O=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Mi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=x!==this.type;G&&U.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(L=>L.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,L=R.length;T<L;T++){const B=R[T],k=B.shadow;if(k===void 0){Ke("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const D=k.getFrameExtents();r.multiply(D),s.copy(k.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(s.x=Math.floor(p/D.x),r.x=s.x*D.x,k.mapSize.x=s.x),r.y>p&&(s.y=Math.floor(p/D.y),r.y=s.y*D.y,k.mapSize.y=s.y));const q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qr){if(B.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Yn(r.x,r.y,{format:Ji,type:li,minFilter:hn,magFilter:hn,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new as(r.x,r.y,$n),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=bi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on}else B.isPointLight?(k.map=new hf(r.x),k.map.depthTexture=new Wu(r.x,oi)):(k.map=new Yn(r.x,r.y),k.map.depthTexture=new as(r.x,r.y,oi)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=bi,this.type===Gs?(k.map.depthTexture.compareFunction=q?jo:Qo,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,b);for(let ne=0;ne<z;ne++){const me=k.getCamera(ne);if(B.isPointLight){const Ce=k.camera,at=k.matrix,rt=B.distance||Ce.far;rt!==Ce.far&&(Ce.far=rt,Ce.updateProjectionMatrix()),Xr.setFromMatrixPosition(B.matrixWorld),Ce.position.copy(Xr),Wa.copy(Ce.position),Wa.add(ig[ne]),Ce.up.copy(rg[ne]),Ce.lookAt(Wa),Ce.updateMatrixWorld(),at.makeTranslation(-Xr.x,-Xr.y,-Xr.z),yc.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),k._frustum.setFromProjectionMatrix(yc,Ce.coordinateSystem,Ce.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(k.map),i.clear());const Ce=k.getViewport(ne);a.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),N.viewport(a)}n=k.getFrustum(ne),w(U,b,me,B,this.type)}k.isPointLightShadow!==!0&&this.type===qr&&E(k,b),k.needsUpdate=!1}x=this.type,_.needsUpdate=!1,i.setRenderTarget(P,O,$)};function E(R,U){const b=e.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new Yn(r.x,r.y,{format:Ji,type:li}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,b,u,y,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,b,h,y,null)}function I(R,U,b,P){let O=null;const $=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if($!==void 0)O=$;else if(O=b.isPointLight===!0?f:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const N=O.uuid,G=U.uuid;let T=l[N];T===void 0&&(T={},l[N]=T);let L=T[G];L===void 0&&(L=O.clone(),T[G]=L,U.addEventListener("dispose",C)),O=L}if(O.visible=U.visible,O.wireframe=U.wireframe,P===qr?O.side=U.shadowSide!==null?U.shadowSide:U.side:O.side=U.shadowSide!==null?U.shadowSide:m[U.side],O.alphaMap=U.alphaMap,O.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,O.map=U.map,O.clipShadows=U.clipShadows,O.clippingPlanes=U.clippingPlanes,O.clipIntersection=U.clipIntersection,O.displacementMap=U.displacementMap,O.displacementScale=U.displacementScale,O.displacementBias=U.displacementBias,O.wireframeLinewidth=U.wireframeLinewidth,O.linewidth=U.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const N=i.properties.get(O);N.light=b}return O}function w(R,U,b,P,O){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===qr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const G=e.update(R),T=R.material;if(Array.isArray(T)){const L=G.groups;for(let B=0,k=L.length;B<k;B++){const D=L[B],q=T[D.materialIndex];if(q&&q.visible){const z=I(R,q,P,O);R.onBeforeShadow(i,R,U,b,G,z,D),i.renderBufferDirect(b,null,G,z,R,D),R.onAfterShadow(i,R,U,b,G,z,D)}}}else if(T.visible){const L=I(R,T,P,O);R.onBeforeShadow(i,R,U,b,G,L,null),i.renderBufferDirect(b,null,G,L,R,null),R.onAfterShadow(i,R,U,b,G,L,null)}}const N=R.children;for(let G=0,T=N.length;G<T;G++)w(N[G],U,b,P,O)}function C(R){R.target.removeEventListener("dispose",C);for(const b in l){const P=l[b],O=R.target.uuid;O in P&&(P[O].dispose(),delete P[O])}}}function ag(i,e){function t(){let K=!1;const ve=new Vt;let ce=null;const Se=new Vt(0,0,0,0);return{setMask:function(Te){ce!==Te&&!K&&(i.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){K=Te},setClear:function(Te,he,He,Ne,It){It===!0&&(Te*=Ne,he*=Ne,He*=Ne),ve.set(Te,he,He,Ne),Se.equals(ve)===!1&&(i.clearColor(Te,he,He,Ne),Se.copy(ve))},reset:function(){K=!1,ce=null,Se.set(-1,0,0,0)}}}function n(){let K=!1,ve=!1,ce=null,Se=null,Te=null;return{setReversed:function(he){if(ve!==he){const He=e.get("EXT_clip_control");he?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ve=he;const Ne=Te;Te=null,this.setClear(Ne)}},getReversed:function(){return ve},setTest:function(he){he?fe(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(he){ce!==he&&!K&&(i.depthMask(he),ce=he)},setFunc:function(he){if(ve&&(he=ru[he]),Se!==he){switch(he){case Za:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Qa:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case to:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=he}},setLocked:function(he){K=he},setClear:function(he){Te!==he&&(Te=he,ve&&(he=1-he),i.clearDepth(he))},reset:function(){K=!1,ce=null,Se=null,Te=null,ve=!1}}}function r(){let K=!1,ve=null,ce=null,Se=null,Te=null,he=null,He=null,Ne=null,It=null;return{setTest:function(St){K||(St?fe(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(St){ve!==St&&!K&&(i.stencilMask(St),ve=St)},setFunc:function(St,Sn,_n){(ce!==St||Se!==Sn||Te!==_n)&&(i.stencilFunc(St,Sn,_n),ce=St,Se=Sn,Te=_n)},setOp:function(St,Sn,_n){(he!==St||He!==Sn||Ne!==_n)&&(i.stencilOp(St,Sn,_n),he=St,He=Sn,Ne=_n)},setLocked:function(St){K=St},setClear:function(St){It!==St&&(i.clearStencil(St),It=St)},reset:function(){K=!1,ve=null,ce=null,Se=null,Te=null,he=null,He=null,Ne=null,It=null}}}const s=new t,a=new n,o=new r,f=new WeakMap,l=new WeakMap;let p={},m={},u={},h=new WeakMap,M=[],y=null,_=!1,x=null,E=null,I=null,w=null,C=null,R=null,U=null,b=new Ye(0,0,0),P=0,O=!1,$=null,N=null,G=null,T=null,L=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,D=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=D>=1):q.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=D>=2);let z=null,ne={};const me=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),at=new Vt().fromArray(me),rt=new Vt().fromArray(Ce);function Ze(K,ve,ce,Se){const Te=new Uint8Array(4),he=i.createTexture();i.bindTexture(K,he),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ce;He++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ve+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return he}const ie={};ie[i.TEXTURE_2D]=Ze(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=Ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=Ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=Ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ts),et(!1),Et(vl),fe(i.CULL_FACE),pt(Mi);function fe(K){p[K]!==!0&&(i.enable(K),p[K]=!0)}function Le(K){p[K]!==!1&&(i.disable(K),p[K]=!1)}function qe(K,ve){return u[K]!==ve?(i.bindFramebuffer(K,ve),u[K]=ve,K===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),K===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Pe(K,ve){let ce=M,Se=!1;if(K){ce=h.get(ve),ce===void 0&&(ce=[],h.set(ve,ce));const Te=K.textures;if(ce.length!==Te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let he=0,He=Te.length;he<He;he++)ce[he]=i.COLOR_ATTACHMENT0+he;ce.length=Te.length,Se=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ce)}function Je(K){return y!==K?(i.useProgram(K),y=K,!0):!1}const Bt={[br]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Bt[Af]=i.MIN,Bt[Rf]=i.MAX;const Qe={[Cf]:i.ZERO,[Pf]:i.ONE,[Lf]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[If]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Gf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(K,ve,ce,Se,Te,he,He,Ne,It,St){if(K===Mi){_===!0&&(Le(i.BLEND),_=!1);return}if(_===!1&&(fe(i.BLEND),_=!0),K!==Ef){if(K!==x||St!==O){if((E!==br||C!==br)&&(i.blendEquation(i.FUNC_ADD),E=br,C=br),St)switch(K){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",K);break}else switch(K){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",K);break}I=null,w=null,R=null,U=null,b.set(0,0,0),P=0,x=K,O=St}return}Te=Te||ve,he=he||ce,He=He||Se,(ve!==E||Te!==C)&&(i.blendEquationSeparate(Bt[ve],Bt[Te]),E=ve,C=Te),(ce!==I||Se!==w||he!==R||He!==U)&&(i.blendFuncSeparate(Qe[ce],Qe[Se],Qe[he],Qe[He]),I=ce,w=Se,R=he,U=He),(Ne.equals(b)===!1||It!==P)&&(i.blendColor(Ne.r,Ne.g,Ne.b,It),b.copy(Ne),P=It),x=K,O=!1}function ut(K,ve){K.side===xi?Le(i.CULL_FACE):fe(i.CULL_FACE);let ce=K.side===vn;ve&&(ce=!ce),et(ce),K.blending===Kr&&K.transparent===!1?pt(Mi):pt(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),a.setFunc(K.depthFunc),a.setTest(K.depthTest),a.setMask(K.depthWrite),s.setMask(K.colorWrite);const Se=K.stencilWrite;o.setTest(Se),Se&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ut(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(K){$!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),$=K)}function Et(K){K!==bf?(fe(i.CULL_FACE),K!==N&&(K===vl?i.cullFace(i.BACK):K===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),N=K}function Lt(K){K!==G&&(k&&i.lineWidth(K),G=K)}function Ut(K,ve,ce){K?(fe(i.POLYGON_OFFSET_FILL),(T!==ve||L!==ce)&&(T=ve,L=ce,a.getReversed()&&(ve=-ve),i.polygonOffset(ve,ce))):Le(i.POLYGON_OFFSET_FILL)}function zt(K){K?fe(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Nt(K){K===void 0&&(K=i.TEXTURE0+B-1),z!==K&&(i.activeTexture(K),z=K)}function Z(K,ve,ce){ce===void 0&&(z===null?ce=i.TEXTURE0+B-1:ce=z);let Se=ne[ce];Se===void 0&&(Se={type:void 0,texture:void 0},ne[ce]=Se),(Se.type!==K||Se.texture!==ve)&&(z!==ce&&(i.activeTexture(ce),z=ce),i.bindTexture(K,ve||ie[K]),Se.type=K,Se.texture=ve)}function Kt(){const K=ne[z];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(K){yt("WebGLState:",K)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(K){yt("WebGLState:",K)}}function S(){try{i.texSubImage2D(...arguments)}catch(K){yt("WebGLState:",K)}}function J(){try{i.texSubImage3D(...arguments)}catch(K){yt("WebGLState:",K)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(K){yt("WebGLState:",K)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(K){yt("WebGLState:",K)}}function ge(){try{i.texStorage2D(...arguments)}catch(K){yt("WebGLState:",K)}}function _e(){try{i.texStorage3D(...arguments)}catch(K){yt("WebGLState:",K)}}function se(){try{i.texImage2D(...arguments)}catch(K){yt("WebGLState:",K)}}function ae(){try{i.texImage3D(...arguments)}catch(K){yt("WebGLState:",K)}}function Me(K){return m[K]!==void 0?m[K]:i.getParameter(K)}function ke(K,ve){m[K]!==ve&&(i.pixelStorei(K,ve),m[K]=ve)}function be(K){at.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),at.copy(K))}function xe(K){rt.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),rt.copy(K))}function Ue(K,ve){let ce=l.get(ve);ce===void 0&&(ce=new WeakMap,l.set(ve,ce));let Se=ce.get(K);Se===void 0&&(Se=i.getUniformBlockIndex(ve,K.name),ce.set(K,Se))}function $e(K,ve){const Se=l.get(ve).get(K);f.get(ve)!==Se&&(i.uniformBlockBinding(ve,Se,K.__bindingPointIndex),f.set(ve,Se))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},z=null,ne={},u={},h=new WeakMap,M=[],y=null,_=!1,x=null,E=null,I=null,w=null,C=null,R=null,U=null,b=new Ye(0,0,0),P=0,O=!1,$=null,N=null,G=null,T=null,L=null,at.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:qe,drawBuffers:Pe,useProgram:Je,setBlending:pt,setMaterial:ut,setFlipSided:et,setCullFace:Et,setLineWidth:Lt,setPolygonOffset:Ut,setScissorTest:zt,activeTexture:Nt,bindTexture:Z,unbindTexture:Kt,compressedTexImage2D:Mt,compressedTexImage3D:F,texImage2D:se,texImage3D:ae,pixelStorei:ke,getParameter:Me,updateUBOMapping:Ue,uniformBlockBinding:$e,texStorage2D:ge,texStorage3D:_e,texSubImage2D:S,texSubImage3D:J,compressedTexSubImage2D:ee,compressedTexSubImage3D:re,scissor:be,viewport:xe,reset:tt}}function og(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,p=new WeakMap,m=new Set;let u;const h=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(F,S){return M?new OffscreenCanvas(F,S):js("canvas")}function _(F,S,J){let ee=1;const re=Mt(F);if((re.width>J||re.height>J)&&(ee=J/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ge=Math.floor(ee*re.width),_e=Math.floor(ee*re.height);u===void 0&&(u=y(ge,_e));const se=S?y(ge,_e):u;return se.width=ge,se.height=_e,se.getContext("2d").drawImage(F,0,0,ge,_e),Ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+_e+")."),se}else return"data"in F&&Ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),F;return F}function x(F){return F.generateMipmaps}function E(F){i.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,S,J,ee,re,ge=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let _e;ee&&(_e=e.get("EXT_texture_norm16"),_e||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===i.RED&&(J===i.FLOAT&&(se=i.R32F),J===i.HALF_FLOAT&&(se=i.R16F),J===i.UNSIGNED_BYTE&&(se=i.R8),J===i.UNSIGNED_SHORT&&_e&&(se=_e.R16_EXT),J===i.SHORT&&_e&&(se=_e.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.R8UI),J===i.UNSIGNED_SHORT&&(se=i.R16UI),J===i.UNSIGNED_INT&&(se=i.R32UI),J===i.BYTE&&(se=i.R8I),J===i.SHORT&&(se=i.R16I),J===i.INT&&(se=i.R32I)),S===i.RG&&(J===i.FLOAT&&(se=i.RG32F),J===i.HALF_FLOAT&&(se=i.RG16F),J===i.UNSIGNED_BYTE&&(se=i.RG8),J===i.UNSIGNED_SHORT&&_e&&(se=_e.RG16_EXT),J===i.SHORT&&_e&&(se=_e.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RG8UI),J===i.UNSIGNED_SHORT&&(se=i.RG16UI),J===i.UNSIGNED_INT&&(se=i.RG32UI),J===i.BYTE&&(se=i.RG8I),J===i.SHORT&&(se=i.RG16I),J===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGB8UI),J===i.UNSIGNED_SHORT&&(se=i.RGB16UI),J===i.UNSIGNED_INT&&(se=i.RGB32UI),J===i.BYTE&&(se=i.RGB8I),J===i.SHORT&&(se=i.RGB16I),J===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),J===i.UNSIGNED_INT&&(se=i.RGBA32UI),J===i.BYTE&&(se=i.RGBA8I),J===i.SHORT&&(se=i.RGBA16I),J===i.INT&&(se=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&_e&&(se=_e.RGB16_EXT),J===i.SHORT&&_e&&(se=_e.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),S===i.RGBA){const ae=ge?Qs:gt.getTransfer(re);J===i.FLOAT&&(se=i.RGBA32F),J===i.HALF_FLOAT&&(se=i.RGBA16F),J===i.UNSIGNED_BYTE&&(se=ae===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&_e&&(se=_e.RGBA16_EXT),J===i.SHORT&&_e&&(se=_e.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function C(F,S){let J;return F?S===null||S===oi||S===is?J=i.DEPTH24_STENCIL8:S===$n?J=i.DEPTH32F_STENCIL8:S===ns&&(J=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===oi||S===is?J=i.DEPTH_COMPONENT24:S===$n?J=i.DEPTH_COMPONENT32F:S===ns&&(J=i.DEPTH_COMPONENT16),J}function R(F,S){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==on&&F.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function U(F){const S=F.target;S.removeEventListener("dispose",U),P(S),S.isVideoTexture&&p.delete(S),S.isHTMLTexture&&m.delete(S)}function b(F){const S=F.target;S.removeEventListener("dispose",b),$(S)}function P(F){const S=n.get(F);if(S.__webglInit===void 0)return;const J=F.source,ee=h.get(J);if(ee){const re=ee[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(F),Object.keys(ee).length===0&&h.delete(J)}n.remove(F)}function O(F){const S=n.get(F);i.deleteTexture(S.__webglTexture);const J=F.source,ee=h.get(J);delete ee[S.__cacheKey],a.memory.textures--}function $(F){const S=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let re=0;re<S.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const J=F.textures;for(let ee=0,re=J.length;ee<re;ee++){const ge=n.get(J[ee]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(J[ee])}n.remove(F)}let N=0;function G(){N=0}function T(){return N}function L(F){N=F}function B(){const F=N;return F>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,F}function k(F){const S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function D(F,S){const J=n.get(F);if(F.isVideoTexture&&Z(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){const ee=F.image;if(ee===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(J,F,S);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function q(F,S){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Le(J,F,S);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function z(F,S){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Le(J,F,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function ne(F,S){const J=n.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&J.__version!==F.version){qe(J,F,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}const me={[io]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},Ce={[on]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},at={[Yf]:i.NEVER,[jf]:i.ALWAYS,[Kf]:i.LESS,[Qo]:i.LEQUAL,[Zf]:i.EQUAL,[jo]:i.GEQUAL,[Jf]:i.GREATER,[Qf]:i.NOTEQUAL};function rt(F,S){if(S.type===$n&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===da||S.magFilter===ps||S.magFilter===$i||S.minFilter===hn||S.minFilter===da||S.minFilter===ps||S.minFilter===$i)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,me[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,me[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,me[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ce[S.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ce[S.minFilter]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,at[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==ps&&S.minFilter!==$i||S.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(F,S){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",U));const ee=S.source;let re=h.get(ee);re===void 0&&(re={},h.set(ee,re));const ge=k(S);if(ge!==F.__cacheKey){re[ge]===void 0&&(re[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),re[ge].usedTimes++;const _e=re[F.__cacheKey];_e!==void 0&&(re[F.__cacheKey].usedTimes--,_e.usedTimes===0&&O(S)),F.__cacheKey=ge,F.__webglTexture=re[ge].texture}return J}function ie(F,S,J){return Math.floor(Math.floor(F/J)/S)}function fe(F,S,J,ee){const ge=F.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,ee,S.data);else{ge.sort((ke,be)=>ke.start-be.start);let _e=0;for(let ke=1;ke<ge.length;ke++){const be=ge[_e],xe=ge[ke],Ue=be.start+be.count,$e=ie(xe.start,S.width,4),tt=ie(be.start,S.width,4);xe.start<=Ue+1&&$e===tt&&ie(xe.start+xe.count-1,S.width,4)===$e?be.count=Math.max(be.count,xe.start+xe.count-be.start):(++_e,ge[_e]=xe)}ge.length=_e+1;const se=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ke=0,be=ge.length;ke<be;ke++){const xe=ge[ke],Ue=Math.floor(xe.start/4),$e=Math.ceil(xe.count/4),tt=Ue%S.width,K=Math.floor(Ue/S.width),ve=$e,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,tt,K,ve,ce,J,ee,S.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Le(F,S,J){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);const re=Ze(F,S),ge=S.source;t.bindTexture(ee,F.__webglTexture,i.TEXTURE0+J);const _e=n.get(ge);if(ge.version!==_e.__version||re===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ce=gt.getPrimaries(gt.workingColorSpace),Se=S.colorSpace===Ui?null:gt.getPrimaries(S.colorSpace),Te=S.colorSpace===Ui||ce===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=_(S.image,!1,r.maxTextureSize);ae=Kt(S,ae);const Me=s.convert(S.format,S.colorSpace),ke=s.convert(S.type);let be=w(S.internalFormat,Me,ke,S.normalized,S.colorSpace,S.isVideoTexture);rt(ee,S);let xe;const Ue=S.mipmaps,$e=S.isVideoTexture!==!0,tt=_e.__version===void 0||re===!0,K=ge.dataReady,ve=R(S,ae);if(S.isDepthTexture)be=C(S.format===qi,S.type),tt&&($e?t.texStorage2D(i.TEXTURE_2D,1,be,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,be,ae.width,ae.height,0,Me,ke,null));else if(S.isDataTexture)if(Ue.length>0){$e&&tt&&t.texStorage2D(i.TEXTURE_2D,ve,be,Ue[0].width,Ue[0].height);for(let ce=0,Se=Ue.length;ce<Se;ce++)xe=Ue[ce],$e?K&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,ke,xe.data):t.texImage2D(i.TEXTURE_2D,ce,be,xe.width,xe.height,0,Me,ke,xe.data);S.generateMipmaps=!1}else $e?(tt&&t.texStorage2D(i.TEXTURE_2D,ve,be,ae.width,ae.height),K&&fe(S,ae,Me,ke)):t.texImage2D(i.TEXTURE_2D,0,be,ae.width,ae.height,0,Me,ke,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$e&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,be,Ue[0].width,Ue[0].height,ae.depth);for(let ce=0,Se=Ue.length;ce<Se;ce++)if(xe=Ue[ce],S.format!==qn)if(Me!==null)if($e){if(K)if(S.layerUpdates.size>0){const Te=tc(xe.width,xe.height,S.format,S.type);for(const he of S.layerUpdates){const He=xe.data.subarray(he*Te/xe.data.BYTES_PER_ELEMENT,(he+1)*Te/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,he,xe.width,xe.height,1,Me,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,Me,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,be,xe.width,xe.height,ae.depth,0,xe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,xe.width,xe.height,ae.depth,Me,ke,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,be,xe.width,xe.height,ae.depth,0,Me,ke,xe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{$e&&tt&&t.texStorage2D(i.TEXTURE_2D,ve,be,Ue[0].width,Ue[0].height);for(let ce=0,Se=Ue.length;ce<Se;ce++)xe=Ue[ce],S.format!==qn?Me!==null?$e?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,be,xe.width,xe.height,0,xe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?K&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,xe.width,xe.height,Me,ke,xe.data):t.texImage2D(i.TEXTURE_2D,ce,be,xe.width,xe.height,0,Me,ke,xe.data)}else if(S.isDataArrayTexture)if($e){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,be,ae.width,ae.height,ae.depth),K)if(S.layerUpdates.size>0){const ce=tc(ae.width,ae.height,S.format,S.type);for(const Se of S.layerUpdates){const Te=ae.data.subarray(Se*ce/ae.data.BYTES_PER_ELEMENT,(Se+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,ae.width,ae.height,1,Me,ke,Te)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,ke,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ae.width,ae.height,ae.depth,0,Me,ke,ae.data);else if(S.isData3DTexture)$e?(tt&&t.texStorage3D(i.TEXTURE_3D,ve,be,ae.width,ae.height,ae.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,ke,ae.data)):t.texImage3D(i.TEXTURE_3D,0,be,ae.width,ae.height,ae.depth,0,Me,ke,ae.data);else if(S.isFramebufferTexture){if(tt)if($e)t.texStorage2D(i.TEXTURE_2D,ve,be,ae.width,ae.height);else{let ce=ae.width,Se=ae.height;for(let Te=0;Te<ve;Te++)t.texImage2D(i.TEXTURE_2D,Te,be,ce,Se,0,Me,ke,null),ce>>=1,Se>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ae.parentNode!==ce){ce.appendChild(ae),m.add(S),ce.onpaint=Se=>{const Te=Se.changedElements;for(const he of m)Te.includes(he.image)&&(he.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const Te=i.RGBA,he=i.RGBA,He=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Te,he,He,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if($e&&tt){const ce=Mt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,ve,be,ce.width,ce.height)}for(let ce=0,Se=Ue.length;ce<Se;ce++)xe=Ue[ce],$e?K&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me,ke,xe):t.texImage2D(i.TEXTURE_2D,ce,be,Me,ke,xe);S.generateMipmaps=!1}else if($e){if(tt){const ce=Mt(ae);t.texStorage2D(i.TEXTURE_2D,ve,be,ce.width,ce.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,ke,ae)}else t.texImage2D(i.TEXTURE_2D,0,be,Me,ke,ae);x(S)&&E(ee),_e.__version=ge.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function qe(F,S,J){if(S.image.length!==6)return;const ee=Ze(F,S),re=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+J);const ge=n.get(re);if(re.version!==ge.__version||ee===!0){t.activeTexture(i.TEXTURE0+J);const _e=gt.getPrimaries(gt.workingColorSpace),se=S.colorSpace===Ui?null:gt.getPrimaries(S.colorSpace),ae=S.colorSpace===Ui||_e===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Me=S.isCompressedTexture||S.image[0].isCompressedTexture,ke=S.image[0]&&S.image[0].isDataTexture,be=[];for(let he=0;he<6;he++)!Me&&!ke?be[he]=_(S.image[he],!0,r.maxCubemapSize):be[he]=ke?S.image[he].image:S.image[he],be[he]=Kt(S,be[he]);const xe=be[0],Ue=s.convert(S.format,S.colorSpace),$e=s.convert(S.type),tt=w(S.internalFormat,Ue,$e,S.normalized,S.colorSpace),K=S.isVideoTexture!==!0,ve=ge.__version===void 0||ee===!0,ce=re.dataReady;let Se=R(S,xe);rt(i.TEXTURE_CUBE_MAP,S);let Te;if(Me){K&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,tt,xe.width,xe.height);for(let he=0;he<6;he++){Te=be[he].mipmaps;for(let He=0;He<Te.length;He++){const Ne=Te[He];S.format!==qn?Ue!==null?K?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,0,0,Ne.width,Ne.height,Ue,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,tt,Ne.width,Ne.height,0,Ne.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,0,0,Ne.width,Ne.height,Ue,$e,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He,tt,Ne.width,Ne.height,0,Ue,$e,Ne.data)}}}else{if(Te=S.mipmaps,K&&ve){Te.length>0&&Se++;const he=Mt(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,tt,he.width,he.height)}for(let he=0;he<6;he++)if(ke){K?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,be[he].width,be[he].height,Ue,$e,be[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,be[he].width,be[he].height,0,Ue,$e,be[he].data);for(let He=0;He<Te.length;He++){const It=Te[He].image[he].image;K?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,0,0,It.width,It.height,Ue,$e,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,tt,It.width,It.height,0,Ue,$e,It.data)}}else{K?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue,$e,be[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,Ue,$e,be[he]);for(let He=0;He<Te.length;He++){const Ne=Te[He];K?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,0,0,Ue,$e,Ne.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,He+1,tt,Ue,$e,Ne.image[he])}}}x(S)&&E(i.TEXTURE_CUBE_MAP),ge.__version=re.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Pe(F,S,J,ee,re,ge){const _e=s.convert(J.format,J.colorSpace),se=s.convert(J.type),ae=w(J.internalFormat,_e,se,J.normalized,J.colorSpace),Me=n.get(S),ke=n.get(J);if(ke.__renderTarget=S,!Me.__hasExternalTextures){const be=Math.max(1,S.width>>ge),xe=Math.max(1,S.height>>ge);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,ae,be,xe,S.depth,0,_e,se,null):t.texImage2D(re,ge,ae,be,xe,0,_e,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,ke.__webglTexture,0,zt(S)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,ke.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(F,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){const ee=S.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,ge=C(S.stencilBuffer,re),_e=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ge,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,F)}else{const ee=S.textures;for(let re=0;re<ee.length;re++){const ge=ee[re],_e=s.convert(ge.format,ge.colorSpace),se=s.convert(ge.type),ae=w(ge.internalFormat,_e,se,ge.normalized,ge.colorSpace);Nt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ae,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(F,S,J){const ee=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(S.depthTexture);if(re.__renderTarget=S,(!re.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ee){if(re.__webglInit===void 0&&(re.__webglInit=!0,S.depthTexture.addEventListener("dispose",U)),re.__webglTexture===void 0){re.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S.depthTexture);const Me=s.convert(S.depthTexture.format),ke=s.convert(S.depthTexture.type);let be;S.depthTexture.format===bi?be=i.DEPTH_COMPONENT24:S.depthTexture.format===qi&&(be=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,be,S.width,S.height,0,Me,ke,null)}}else D(S.depthTexture,0);const ge=re.__webglTexture,_e=zt(S),se=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ae=S.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===bi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,ge,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,ge,0);else if(S.depthTexture.format===qi)Nt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,se,ge,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,ae,se,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(F){const S=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){const ee=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=ee}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let ee=0;ee<6;ee++)Bt(S.__webglFramebuffer[ee],F,ee);else{const ee=F.texture.mipmaps;ee&&ee.length>0?Bt(S.__webglFramebuffer[0],F,0):Bt(S.__webglFramebuffer,F,0)}else if(J){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),Je(S.__webglDepthbuffer[ee],F,!1);else{const re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}}else{const ee=F.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Je(S.__webglDepthbuffer,F,!1);else{const re=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ge)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(F,S,J){const ee=n.get(F);S!==void 0&&Pe(ee.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Qe(F)}function ut(F){const S=F.texture,J=n.get(F),ee=n.get(S);F.addEventListener("dispose",b);const re=F.textures,ge=F.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,a.memory.textures++),ge){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let ae=0;ae<S.mipmaps.length;ae++)J.__webglFramebuffer[se][ae]=i.createFramebuffer()}else J.__webglFramebuffer[se]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)J.__webglFramebuffer[se]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(_e)for(let se=0,ae=re.length;se<ae;se++){const Me=n.get(re[se]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Nt(F)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<re.length;se++){const ae=re[se];J.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[se]);const Me=s.convert(ae.format,ae.colorSpace),ke=s.convert(ae.type),be=w(ae.internalFormat,Me,ke,ae.normalized,ae.colorSpace,F.isXRRenderTarget===!0),xe=zt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,be,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,J.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(J.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),rt(i.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Pe(J.__webglFramebuffer[se][ae],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else Pe(J.__webglFramebuffer[se],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(S)&&E(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,ae=re.length;se<ae;se++){const Me=re[se],ke=n.get(Me);let be=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(be=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ke.__webglTexture),rt(be,Me),Pe(J.__webglFramebuffer,F,Me,i.COLOR_ATTACHMENT0+se,be,0),x(Me)&&E(be)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(se=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ee.__webglTexture),rt(se,S),S.mipmaps&&S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Pe(J.__webglFramebuffer[ae],F,S,i.COLOR_ATTACHMENT0,se,ae);else Pe(J.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,se,0);x(S)&&E(se),t.unbindTexture()}F.depthBuffer&&Qe(F)}function et(F){const S=F.textures;for(let J=0,ee=S.length;J<ee;J++){const re=S[J];if(x(re)){const ge=I(F),_e=n.get(re).__webglTexture;t.bindTexture(ge,_e),E(ge),t.unbindTexture()}}}const Et=[],Lt=[];function Ut(F){if(F.samples>0){if(Nt(F)===!1){const S=F.textures,J=F.width,ee=F.height;let re=i.COLOR_BUFFER_BIT;const ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(F),se=S.length>1;if(se)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const ae=F.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const ke=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,J,ee,0,0,J,ee,re,i.NEAREST),f===!0&&(Et.length=0,Lt.length=0,Et.push(i.COLOR_ATTACHMENT0+Me),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&(Et.push(ge),Lt.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const ke=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&f){const S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(F){return Math.min(r.maxSamples,F.samples)}function Nt(F){const S=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Z(F){const S=a.render.frame;p.get(F)!==S&&(p.set(F,S),F.update())}function Kt(F,S){const J=F.colorSpace,ee=F.format,re=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Js&&J!==Ui&&(gt.getTransfer(J)===Dt?(ee!==qn||re!==An)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",J)),S}function Mt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=G,this.getTextureUnits=T,this.setTextureUnits=L,this.setTexture2D=D,this.setTexture2DArray=q,this.setTexture3D=z,this.setTextureCube=ne,this.rebindTextures=pt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function lg(i,e){function t(n,r=Ui){let s;const a=gt.getTransfer(r);if(n===An)return i.UNSIGNED_BYTE;if(n===$o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wc)return i.BYTE;if(n===Xc)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Xo)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===qn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Yo)return i.RED;if(n===Ko)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===Hs||n===Vs||n===Ws||n===Xs)if(a===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Hs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Hs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===ao||n===oo||n===lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===so)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===fo||n===uo||n===ho||n===po||n===Ys||n===mo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===co||n===fo)return a===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===uo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return s.COMPRESSED_R11_EAC;if(n===po)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ys)return s.COMPRESSED_RG11_EAC;if(n===mo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===xo||n===_o||n===vo||n===Mo||n===So||n===bo||n===yo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===go)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_o)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Lo||n===Do)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Po)return a===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Uo||n===Ks||n===No)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Io)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new sf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:cg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hg extends ji{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",f=1,l=null,p=null,m=null,u=null,h=null,M=null;const y=typeof XRWebGLBinding<"u",_=new ug,x={},E=t.getContextAttributes();let I=null,w=null;const C=[],R=[],U=new ze;let b=null,P=null;const O=new Nn;O.viewport=new Vt;const $=new Nn;$.viewport=new Vt;const N=[O,$],G=new vh;let T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let fe=C[ie];return fe===void 0&&(fe=new Ma,C[ie]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ie){let fe=C[ie];return fe===void 0&&(fe=new Ma,C[ie]=fe),fe.getGripSpace()},this.getHand=function(ie){let fe=C[ie];return fe===void 0&&(fe=new Ma,C[ie]=fe),fe.getHandSpace()};function B(ie){const fe=R.indexOf(ie.inputSource);if(fe===-1)return;const Le=C[fe];Le!==void 0&&(Le.update(ie.inputSource,ie.frame,l||a),Le.dispatchEvent({type:ie.type,data:ie.inputSource}))}function k(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let ie=0;ie<C.length;ie++){const fe=R[ie];fe!==null&&(R[ie]=null,C[ie].disconnect(fe))}T=null,L=null,_.reset();for(const ie in x)delete x[ie];if(e.setRenderTarget(I),h=null,u=null,m=null,r=null,w=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(U.width,U.height,!1),P!==null){const ie=P.camera;ie.fov=P.fov,ie.zoom=P.zoom,ie.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(U),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,qe=null,Pe=null;E.depth&&(Pe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=E.stencil?qi:bi,qe=E.stencil?is:oi);const Je={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};m=this.getBinding(),u=m.createProjectionLayer(Je),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Yn(u.textureWidth,u.textureHeight,{format:qn,type:An,depthTexture:new as(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Le={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new Yn(h.framebufferWidth,h.framebufferHeight,{format:qn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(f),l=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function D(ie){for(let fe=0;fe<ie.removed.length;fe++){const Le=ie.removed[fe],qe=R.indexOf(Le);qe>=0&&(R[qe]=null,C[qe].disconnect(Le))}for(let fe=0;fe<ie.added.length;fe++){const Le=ie.added[fe];let qe=R.indexOf(Le);if(qe===-1){for(let Je=0;Je<C.length;Je++)if(Je>=R.length){R.push(Le),qe=Je;break}else if(R[Je]===null){R[Je]=Le,qe=Je;break}if(qe===-1)break}const Pe=C[qe];Pe&&Pe.connect(Le)}}const q=new H,z=new H;function ne(ie,fe,Le){q.setFromMatrixPosition(fe.matrixWorld),z.setFromMatrixPosition(Le.matrixWorld);const qe=q.distanceTo(z),Pe=fe.projectionMatrix.elements,Je=Le.projectionMatrix.elements,Bt=Pe[14]/(Pe[10]-1),Qe=Pe[14]/(Pe[10]+1),pt=(Pe[9]+1)/Pe[5],ut=(Pe[9]-1)/Pe[5],et=(Pe[8]-1)/Pe[0],Et=(Je[8]+1)/Je[0],Lt=Bt*et,Ut=Bt*Et,zt=qe/(-et+Et),Nt=zt*-et;if(fe.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Nt),ie.translateZ(zt),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Pe[10]===-1)ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Z=Bt+zt,Kt=Qe+zt,Mt=Lt-Nt,F=Ut+(qe-Nt),S=pt*Qe/Kt*Z,J=ut*Qe/Kt*Z;ie.projectionMatrix.makePerspective(Mt,F,S,J,Z,Kt),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function me(ie,fe){fe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(fe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let fe=ie.near,Le=ie.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(Le=_.depthFar)),G.near=$.near=O.near=fe,G.far=$.far=O.far=Le,(T!==G.near||L!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),T=G.near,L=G.far),G.layers.mask=ie.layers.mask|6,O.layers.mask=G.layers.mask&-5,$.layers.mask=G.layers.mask&-3;const qe=ie.parent,Pe=G.cameras;me(G,qe);for(let Je=0;Je<Pe.length;Je++)me(Pe[Je],qe);Pe.length===2?ne(G,O,$):G.projectionMatrix.copy(O.projectionMatrix),P===null&&ie.isPerspectiveCamera&&(P={camera:ie,fov:ie.fov,zoom:ie.zoom}),Ce(ie,G,qe)};function Ce(ie,fe,Le){Le===null?ie.matrix.copy(fe.matrixWorld):(ie.matrix.copy(Le.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(fe.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(fe.projectionMatrix),ie.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ss*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&h===null))return f},this.setFoveation=function(ie){f=ie,u!==null&&(u.fixedFoveation=ie),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ie)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(G)},this.getCameraTexture=function(ie){return x[ie]};let at=null;function rt(ie,fe){if(p=fe.getViewerPose(l||a),M=fe,p!==null){const Le=p.views;h!==null&&(e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w));let qe=!1;Le.length!==G.cameras.length&&(G.cameras.length=0,qe=!0);for(let Qe=0;Qe<Le.length;Qe++){const pt=Le[Qe];let ut=null;if(h!==null)ut=h.getViewport(pt);else{const Et=m.getViewSubImage(u,pt);ut=Et.viewport,Qe===0&&(e.setRenderTargetTextures(w,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(w))}let et=N[Qe];et===void 0&&(et=new Nn,et.layers.enable(Qe),et.viewport=new Vt,N[Qe]=et),et.matrix.fromArray(pt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(pt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ut.x,ut.y,ut.width,ut.height),Qe===0&&(G.matrix.copy(et.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),qe===!0&&G.cameras.push(et)}const Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){m=n.getBinding();const Qe=m.getDepthInformation(Le[0]);Qe&&Qe.isValid&&Qe.texture&&_.init(Qe,r.renderState)}if(Pe&&Pe.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Qe=0;Qe<Le.length;Qe++){const pt=Le[Qe].camera;if(pt){let ut=x[pt];ut||(ut=new sf,x[pt]=ut);const et=m.getCameraImage(pt);ut.sourceTexture=et}}}}for(let Le=0;Le<C.length;Le++){const qe=R[Le],Pe=C[Le];qe!==null&&Pe!==void 0&&Pe.update(qe,fe,l||a)}at&&at(ie,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),M=null}const Ze=new ff;Ze.setAnimationLoop(rt),this.setAnimationLoop=function(ie){at=ie},this.dispose=function(){}}}const dg=new Pt,xf=new nt;xf.set(-1,0,0,0,1,0,0,0,1);function pg(i,e){function t(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function n(_,x){x.color.getRGB(_.fogColor.value,of(i)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function r(_,x,E,I,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(_,x):x.isMeshLambertMaterial?(s(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(_,x),m(_,x)):x.isMeshPhongMaterial?(s(_,x),p(_,x),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(_,x),u(_,x),x.isMeshPhysicalMaterial&&h(_,x,w)):x.isMeshMatcapMaterial?(s(_,x),M(_,x)):x.isMeshDepthMaterial?s(_,x):x.isMeshDistanceMaterial?(s(_,x),y(_,x)):x.isMeshNormalMaterial?s(_,x):x.isLineBasicMaterial?(a(_,x),x.isLineDashedMaterial&&o(_,x)):x.isPointsMaterial?f(_,x,E,I):x.isSpriteMaterial?l(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,t(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===vn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,t(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===vn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,t(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,t(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const E=e.get(x),I=E.envMap,w=E.envMapRotation;I&&(_.envMap.value=I,_.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(xf),_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,_.aoMapTransform))}function a(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform))}function o(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function f(_,x,E,I){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*E,_.scale.value=I*.5,x.map&&(_.map.value=x.map,t(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function l(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,t(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,t(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function p(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function m(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function u(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function h(_,x,E){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.retroreflectivity>0&&(_.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=E.texture,_.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,x){x.matcap&&(_.matcap.value=x.matcap)}function y(_,x){const E=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(E.matrixWorld),_.nearDistance.value=E.shadow.camera.near,_.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function mg(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(w,C){const R=C.program;n.uniformBlockBinding(w,R)}function l(w,C){let R=r[w.id];R===void 0&&(_(w),R=p(w),r[w.id]=R,w.addEventListener("dispose",E));const U=C.program;n.updateUBOMapping(w,U);const b=e.render.frame;s[w.id]!==b&&(u(w),s[w.id]=b)}function p(w){const C=m();w.__bindingPointIndex=C;const R=i.createBuffer(),U=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,U,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,R),R}function m(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const C=r[w.id],R=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,P=R.length;b<P;b++){const O=R[b];if(Array.isArray(O))for(let $=0,N=O.length;$<N;$++)h(O[$],b,$,U);else h(O,b,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,C,R,U){if(y(w,C,R,U)===!0){const b=w.__offset,P=w.value;if(Array.isArray(P)){let O=0;for(let $=0;$<P.length;$++){const N=P[$],G=x(N);M(N,w.__data,O),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(P,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function M(w,C,R){typeof w=="number"||typeof w=="boolean"?C[0]=w:w.isMatrix3?(C[0]=w.elements[0],C[1]=w.elements[1],C[2]=w.elements[2],C[3]=0,C[4]=w.elements[3],C[5]=w.elements[4],C[6]=w.elements[5],C[7]=0,C[8]=w.elements[6],C[9]=w.elements[7],C[10]=w.elements[8],C[11]=0):ArrayBuffer.isView(w)?C.set(new w.constructor(w.buffer,w.byteOffset,C.length)):w.toArray(C,R)}function y(w,C,R,U){const b=w.value,P=C+"_"+R;if(U[P]===void 0)return typeof b=="number"||typeof b=="boolean"?U[P]=b:ArrayBuffer.isView(b)?U[P]=b.slice():U[P]=b.clone(),!0;{const O=U[P];if(typeof b=="number"||typeof b=="boolean"){if(O!==b)return U[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(O.equals(b)===!1)return O.copy(b),!0}}return!1}function _(w){const C=w.uniforms;let R=0;const U=16;for(let P=0,O=C.length;P<O;P++){const $=Array.isArray(C[P])?C[P]:[C[P]];for(let N=0,G=$.length;N<G;N++){const T=$[N],L=Array.isArray(T.value)?T.value:[T.value];for(let B=0,k=L.length;B<k;B++){const D=L[B],q=x(D),z=R%U,ne=z%q.boundary,me=z+ne;R+=ne,me!==0&&U-me<q.storage&&(R+=U-me),T.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=R,R+=q.storage}}}const b=R%U;return b>0&&(R+=U-b),w.__size=R,w.__cache={},this}function x(w){const C={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(C.boundary=4,C.storage=4):w.isVector2?(C.boundary=8,C.storage=8):w.isVector3||w.isColor?(C.boundary=16,C.storage=12):w.isVector4?(C.boundary=16,C.storage=16):w.isMatrix3?(C.boundary=48,C.storage=48):w.isMatrix4?(C.boundary=64,C.storage=64):w.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(C.boundary=16,C.storage=w.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",w),C}function E(w){const C=w.target;C.removeEventListener("dispose",E);const R=a.indexOf(C.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function I(){for(const w in r)i.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:f,update:l,dispose:I}}const gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let jn=null;function xg(){return jn===null&&(jn=new nf(gg,16,16,Ji,li),jn.name="DFG_LUT",jn.minFilter=hn,jn.magFilter=hn,jn.wrapS=_i,jn.wrapT=_i,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}class _g{constructor(e={}){const{canvas:t=nu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:h=An}=e;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;const y=h,_=new Set([Jo,Zo,Ko]),x=new Set([An,oi,ns,is,$o,qo]),E=new Uint32Array(4),I=new Int32Array(4),w=new H;let C=null,R=null;const U=[],b=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let $=!1,N=null,G=null,T=null,L=null;this._outputColorSpace=Tn;let B=0,k=0,D=null,q=-1,z=null;const ne=new Vt,me=new Vt;let Ce=null;const at=new Ye(0);let rt=0,Ze=t.width,ie=t.height,fe=1,Le=null,qe=null;const Pe=new Vt(0,0,Ze,ie),Je=new Vt(0,0,Ze,ie);let Bt=!1;const Qe=new rl;let pt=!1,ut=!1;const et=new Pt,Et=new H,Lt=new Vt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function Nt(){return D===null?fe:1}let Z=n;function Kt(A,Y){return t.getContext(A,Y)}let Mt,F,S,J,ee,re,ge,_e,se,ae,Me,ke,be,xe,Ue,$e,tt,K,ve,ce,Se,Te,he;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ho}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Sn,!1),Z===null){const Y="webgl2";if(Z=Kt(Y,A),Z===null)throw Kt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Sn,!1),yt("WebGLRenderer: "+A.message),A}function He(){Mt=new x0(Z),Mt.init(),Se=new lg(Z,Mt),F=new o0(Z,Mt,e,Se),S=new ag(Z,Mt),F.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),G=Z.createFramebuffer(),T=Z.createFramebuffer(),L=Z.createFramebuffer(),J=new M0(Z),ee=new $m,re=new og(Z,Mt,S,ee,F,Se,J),ge=new g0(O),_e=new bh(Z),Te=new s0(Z,_e),se=new _0(Z,_e,J,Te),ae=new b0(Z,se,_e,Te,J),K=new S0(Z,F,re),Ue=new l0(ee),Me=new Xm(O,ge,Mt,F,Te,Ue),ke=new pg(O,ee),be=new Ym,xe=new eg(Mt),tt=new r0(O,ge,S,ae,M,f),$e=new sg(O,ae,F),he=new mg(Z,J,F,S),ve=new a0(Z,Mt,J),ce=new v0(Z,Mt,J),J.programs=Me.programs,O.capabilities=F,O.extensions=Mt,O.properties=ee,O.renderLists=be,O.shadowMap=$e,O.state=S,O.info=J}y!==An&&(P=new E0(y,t.width,t.height,o,r,s));const Ne=new hg(O,Z);this.xr=Ne,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const A=Mt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Mt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(Ze,ie,!1))},this.getSize=function(A){return A.set(Ze,ie)},this.setSize=function(A,Y,te=!0){if(Ne.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ze=A,ie=Y,t.width=Math.floor(A*fe),t.height=Math.floor(Y*fe),te===!0&&(t.style.width=A+"px",t.style.height=Y+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,Y)},this.getDrawingBufferSize=function(A){return A.set(Ze*fe,ie*fe).floor()},this.setDrawingBufferSize=function(A,Y,te){Ze=A,ie=Y,fe=te,t.width=Math.floor(A*te),t.height=Math.floor(Y*te),this.setViewport(0,0,A,Y)},this.setEffects=function(A){if(y===An){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Y=0;Y<A.length;Y++)if(A[Y].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,Y,te,Q){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,Y,te,Q),S.viewport(ne.copy(Pe).multiplyScalar(fe).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,Y,te,Q){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,Y,te,Q),S.scissor(me.copy(Je).multiplyScalar(fe).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){S.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(A=!0,Y=!0,te=!0){let Q=0;if(A){let j=!1;if(D!==null){const Ae=D.texture.format;j=_.has(Ae)}if(j){const Ae=D.texture.type,Ie=x.has(Ae),we=tt.getClearColor(),Oe=tt.getClearAlpha(),Ge=we.r,st=we.g,ot=we.b;Ie?(E[0]=Ge,E[1]=st,E[2]=ot,E[3]=Oe,Z.clearBufferuiv(Z.COLOR,0,E)):(I[0]=Ge,I[1]=st,I[2]=ot,I[3]=Oe,Z.clearBufferiv(Z.COLOR,0,I))}else Q|=Z.COLOR_BUFFER_BIT}Y&&(Q|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Q|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Sn,!1),tt.dispose(),be.dispose(),xe.dispose(),ee.dispose(),ge.dispose(),ae.dispose(),Te.dispose(),he.dispose(),Me.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Zn),Ne.removeEventListener("sessionend",hs),Ln.stop()};function It(A){A.preventDefault(),El("WebGLRenderer: Context Lost."),$=!0}function St(){El("WebGLRenderer: Context Restored."),$=!1;const A=J.autoReset,Y=$e.enabled,te=$e.autoUpdate,Q=$e.needsUpdate,j=$e.type;He(),J.autoReset=A,$e.enabled=Y,$e.autoUpdate=te,$e.needsUpdate=Q,$e.type=j}function Sn(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _n(A){const Y=A.target;Y.removeEventListener("dispose",_n),la(Y)}function la(A){Ir(A),ee.remove(A)}function Ir(A){const Y=ee.get(A).programs;Y!==void 0&&(Y.forEach(function(te){Me.releaseProgram(te)}),A.isShaderMaterial&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,Y,te,Q,j,Ae){Y===null&&(Y=Ut);const Ie=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=ca(A,Y,te,Q,j);S.setMaterial(Q,Ie);let Oe=te.index,Ge=1;if(Q.wireframe===!0){if(Oe=se.getWireframeAttribute(te),Oe===void 0)return;Ge=2}const st=te.drawRange,ot=te.attributes.position;let Be=st.start*Ge,xt=(st.start+st.count)*Ge;Ae!==null&&(Be=Math.max(Be,Ae.start*Ge),xt=Math.min(xt,(Ae.start+Ae.count)*Ge)),Oe!==null?(Be=Math.max(Be,0),xt=Math.min(xt,Oe.count)):ot!=null&&(Be=Math.max(Be,0),xt=Math.min(xt,ot.count));const Xt=xt-Be;if(Xt<0||Xt===1/0)return;Te.setup(j,Q,we,te,Oe);let Ft,wt=ve;if(Oe!==null&&(Ft=_e.get(Oe),wt=ce,wt.setIndex(Ft)),j.isMesh)Q.wireframe===!0?(S.setLineWidth(Q.wireframeLinewidth*Nt()),wt.setMode(Z.LINES)):wt.setMode(Z.TRIANGLES);else if(j.isLine){let nn=Q.linewidth;nn===void 0&&(nn=1),S.setLineWidth(nn*Nt()),j.isLineSegments?wt.setMode(Z.LINES):j.isLineLoop?wt.setMode(Z.LINE_LOOP):wt.setMode(Z.LINE_STRIP)}else j.isPoints?wt.setMode(Z.POINTS):j.isSprite&&wt.setMode(Z.TRIANGLES);if(j.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))wt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const nn=j._multiDrawStarts,De=j._multiDrawCounts,rn=j._multiDrawCount,mt=Oe?_e.get(Oe).bytesPerElement:1,cn=ee.get(Q).currentProgram.getUniforms();for(let bn=0;bn<rn;bn++)cn.setValue(Z,"_gl_DrawID",bn),wt.render(nn[bn]/mt,De[bn])}else if(j.isInstancedMesh)wt.renderInstances(Be,Xt,j.count);else if(te.isInstancedBufferGeometry){const nn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,De=Math.min(te.instanceCount,nn);wt.renderInstances(Be,Xt,De)}else wt.render(Be,Xt)};function qt(A,Y,te,Q){N!==null&&A.isNodeMaterial&&N.setObject(Q,A),pt===!0&&Ue.setState(A,te,!1),A.transparent===!0&&A.side===xi&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,ir(A,Y,Q),A.side=Ki,A.needsUpdate=!0,ir(A,Y,Q),A.side=xi):ir(A,Y,Q)}this.compile=function(A,Y,te=null){te===null&&(te=A),N!==null&&N.renderStart(A,Y,te),R=xe.get(te),R.init(Y),b.push(R),te.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),A!==te&&A.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),N!==null&&N.updateLights(R.state.lightsArray),ut=this.localClippingEnabled,pt=Ue.init(this.clippingPlanes,ut),pt===!0&&Ue.setGlobalState(this.clippingPlanes,Y),N!==null&&$e.render(R.state.shadowsArray,te,Y);const Q=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ae=j.material;if(Ae)if(Array.isArray(Ae))for(let Ie=0;Ie<Ae.length;Ie++){const we=Ae[Ie];qt(we,te,Y,j),Q.add(we)}else qt(Ae,te,Y,j),Q.add(Ae)}),R=b.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(A,Y,te=null){const Q=this.compile(A,Y,te);return new Promise(j=>{function Ae(){if(Q.forEach(function(Ie){const Oe=ee.get(Ie).currentProgram;(Oe===void 0||Oe.isReady())&&Q.delete(Ie)}),Q.size===0){j(A);return}setTimeout(Ae,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Kn=null;function nr(A){Kn&&Kn(A)}function Zn(){Ln.stop()}function hs(){Ln.start()}const Ln=new ff;Ln.setAnimationLoop(nr),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(A){Kn=A,Ne.setAnimationLoop(A),A===null?Ln.stop():Ln.start()},Ne.addEventListener("sessionstart",Zn),Ne.addEventListener("sessionend",hs),this.render=function(A,Y){if(Y!==void 0&&Y.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;N!==null&&N.renderStart(A,Y);const te=Ne.enabled===!0&&Ne.isPresenting===!0,Q=P!==null&&(D===null||te)&&P.begin(O,D);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(Y),Y=Ne.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,Y,D),R=xe.get(A,b.length),R.init(Y),R.state.textureUnits=re.getTextureUnits(),b.push(R),et.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Qe.setFromProjectionMatrix(et,ri,Y.reversedDepth),ut=this.localClippingEnabled,pt=Ue.init(this.clippingPlanes,ut),C=be.get(A,U.length),C.init(),U.push(C),Ne.enabled===!0&&Ne.isPresenting===!0){const Ie=O.xr.getDepthSensingMesh();Ie!==null&&Ur(Ie,Y,-1/0,O.sortObjects)}Ur(A,Y,0,O.sortObjects),C.finish(),N!==null&&N.updateLights(R.state.lightsArray),O.sortObjects===!0&&C.sort(Le,qe),zt=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,zt&&tt.addToRenderList(C,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pt===!0&&Ue.beginShadows();const j=R.state.shadowsArray;if($e.render(j,A,Y),pt===!0&&Ue.endShadows(),(Q&&P.hasRenderPass())===!1){const Ie=C.opaque,we=C.transmissive;if(R.setupLights(),Y.isArrayCamera){const Oe=Y.cameras;if(we.length>0)for(let Ge=0,st=Oe.length;Ge<st;Ge++){const ot=Oe[Ge];Nr(Ie,we,A,ot)}zt&&tt.render(A);for(let Ge=0,st=Oe.length;Ge<st;Ge++){const ot=Oe[Ge];ds(C,A,ot,ot.viewport)}}else we.length>0&&Nr(Ie,we,A,Y),zt&&tt.render(A),ds(C,A,Y)}D!==null&&k===0&&(re.updateMultisampleRenderTarget(D),re.updateRenderTargetMipmap(D)),Q&&P.end(O),A.isScene===!0&&A.onAfterRender(O,A,Y),Te.resetDefaultState(),q=-1,z=null,b.pop(),b.length>0?(R=b[b.length-1],re.setTextureUnits(R.state.textureUnits),pt===!0&&Ue.setGlobalState(O.clippingPlanes,R.state.camera)):R=null,U.pop(),U.length>0?C=U[U.length-1]:C=null,N!==null&&N.renderEnd()};function Ur(A,Y,te,Q){if(A.visible===!1)return;if(A.layers.test(Y.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Y);else if(A.isLightProbeGrid)R.pushLightProbeGrid(A);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(Qe)){Q&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(et);const Ie=ae.update(A),we=A.material;we.visible&&C.push(A,Ie,we,te,Lt.z,null,Y)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(Qe))){const Ie=ae.update(A),we=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Lt.copy(Ie.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(et)),Array.isArray(we)){const Oe=Ie.groups;for(let Ge=0,st=Oe.length;Ge<st;Ge++){const ot=Oe[Ge],Be=we[ot.materialIndex];Be&&Be.visible&&C.push(A,Ie,Be,te,Lt.z,ot,Y)}}else we.visible&&C.push(A,Ie,we,te,Lt.z,null,Y)}}const Ae=A.children;for(let Ie=0,we=Ae.length;Ie<we;Ie++)Ur(Ae[Ie],Y,te,Q)}function ds(A,Y,te,Q){const{opaque:j,transmissive:Ae,transparent:Ie}=A;R.setupLightsView(te),pt===!0&&Ue.setGlobalState(O.clippingPlanes,te),Q&&S.viewport(ne.copy(Q)),j.length>0&&zi(j,Y,te),Ae.length>0&&zi(Ae,Y,te),Ie.length>0&&zi(Ie,Y,te),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Nr(A,Y,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){const Be=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new Yn(1,1,{generateMipmaps:!0,type:Be?li:An,minFilter:$i,samples:Math.max(4,F.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Ae=R.state.transmissionRenderTarget[Q.id],Ie=Q.viewport||ne;Ae.setSize(Ie.z*O.transmissionResolutionScale,Ie.w*O.transmissionResolutionScale);const we=O.getRenderTarget(),Oe=O.getActiveCubeFace(),Ge=O.getActiveMipmapLevel();O.setRenderTarget(Ae),O.getClearColor(at),rt=O.getClearAlpha(),rt<1&&O.setClearColor(16777215,.5),O.clear(),zt&&tt.render(te);const st=O.toneMapping;O.toneMapping=si;const ot=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),pt===!0&&Ue.setGlobalState(O.clippingPlanes,Q),zi(A,te,Q),re.updateMultisampleRenderTarget(Ae),re.updateRenderTargetMipmap(Ae),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xt=0,Xt=Y.length;xt<Xt;xt++){const Ft=Y[xt],{object:wt,geometry:nn,material:De,group:rn}=Ft;if(De.side===xi&&wt.layers.test(Q.layers)){const mt=De.side;De.side=vn,De.needsUpdate=!0,Dn(wt,te,Q,nn,De,rn),De.side=mt,De.needsUpdate=!0,Be=!0}}Be===!0&&(re.updateMultisampleRenderTarget(Ae),re.updateRenderTargetMipmap(Ae))}O.setRenderTarget(we,Oe,Ge),O.setClearColor(at,rt),ot!==void 0&&(Q.viewport=ot),O.toneMapping=st}function zi(A,Y,te){const Q=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Ae=A.length;j<Ae;j++){const Ie=A[j],{object:we,geometry:Oe,group:Ge}=Ie;let st=Ie.material;st.allowOverride===!0&&Q!==null&&(st=Q),we.layers.test(te.layers)&&Dn(we,Y,te,Oe,st,Ge)}}function Dn(A,Y,te,Q,j,Ae){N!==null&&j.isNodeMaterial&&N.setObject(A,j),A.onBeforeRender(O,Y,te,Q,j,Ae),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(O,Y,te,Q,A,Ae),j.transparent===!0&&j.side===xi&&j.forceSinglePass===!1?(j.side=vn,j.needsUpdate=!0,O.renderBufferDirect(te,Y,Q,j,A,Ae),j.side=Ki,j.needsUpdate=!0,O.renderBufferDirect(te,Y,Q,j,A,Ae),j.side=xi):O.renderBufferDirect(te,Y,Q,j,A,Ae),A.onAfterRender(O,Y,te,Q,j,Ae)}function ir(A,Y,te){Y.isScene!==!0&&(Y=Ut);const Q=ee.get(A),j=R.state.lights,Ae=R.state.shadowsArray,Ie=j.state.version,we=Me.getParameters(A,j.state,Ae,Y,te,R.state.lightProbeGridArray),Oe=Me.getProgramCacheKey(we);let Ge=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;const st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=ge.get(A.envMap||Q.environment,st),Q.envMapRotation=Q.environment!==null&&A.envMap===null?Y.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",_n),Ge=new Map,Q.programs=Ge);let ot=Ge.get(Oe);if(ot!==void 0){if(Q.currentProgram===ot&&Q.lightsStateVersion===Ie)return zr(A,we),ot}else we.uniforms=Me.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,te,we),A.onBeforeCompile(we,O),ot=Me.acquireProgram(we,Oe),Ge.set(Oe,ot),Q.uniforms=we.uniforms;const Be=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Ue.uniform),zr(A,we),Q.needsLights=Wt(A),Q.lightsStateVersion=Ie,Q.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.lightProbeGrid=R.state.lightProbeGridArray.length>0,Q.currentProgram=ot,Q.uniformsList=null,ot}function Fr(A){if(A.uniformsList===null){const Y=A.currentProgram.getUniforms();A.uniformsList=$s.seqWithValue(Y.seq,A.uniforms)}return A.uniformsList}function zr(A,Y){const te=ee.get(A);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function rr(A,Y){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;w.setFromMatrixPosition(Y.matrixWorld);for(let te=0,Q=A.length;te<Q;te++){const j=A[te];if(j.texture!==null&&j.boundingBox.containsPoint(w))return j}return null}function ca(A,Y,te,Q,j){Y.isScene!==!0&&(Y=Ut),re.resetTextureUnits();const Ae=Y.fog,Ie=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,we=D===null?O.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gt.workingColorSpace,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=ge.get(Q.envMap||Ie,Oe),st=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ot=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Be=!!te.morphAttributes.position,xt=!!te.morphAttributes.normal,Xt=!!te.morphAttributes.color;let Ft=si;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ft=O.toneMapping);const wt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,nn=wt!==void 0?wt.length:0,De=ee.get(Q),rn=R.state.lights;if(pt===!0&&(ut===!0||A!==z)){const g=A===z&&Q.id===q;Ue.setState(Q,A,g)}let mt=!1;Q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==rn.state.version||De.outputColorSpace!==we||j.isBatchedMesh&&De.batching===!1||!j.isBatchedMesh&&De.batching===!0||j.isBatchedMesh&&De.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&De.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&De.instancing===!1||!j.isInstancedMesh&&De.instancing===!0||j.isSkinnedMesh&&De.skinning===!1||!j.isSkinnedMesh&&De.skinning===!0||j.isInstancedMesh&&De.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&De.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&De.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&De.instancingMorph===!1&&j.morphTexture!==null||De.envMap!==Ge||Q.fog===!0&&De.fog!==Ae||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Ue.numPlanes||De.numIntersection!==Ue.numIntersection)||De.vertexAlphas!==st||De.vertexTangents!==ot||De.morphTargets!==Be||De.morphNormals!==xt||De.morphColors!==Xt||De.toneMapping!==Ft||De.morphTargetsCount!==nn||!!De.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,De.__version=Q.version);let cn=De.currentProgram;mt===!0&&(cn=ir(Q,Y,j),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,cn,De));let bn=!1,zn=!1,Jn=!1;const Tt=cn.getUniforms(),c=De.uniforms;if(S.useProgram(cn.program)&&(bn=!0,zn=!0,Jn=!0),Q.id!==q&&(q=Q.id,zn=!0),De.needsLights){const g=rr(R.state.lightProbeGridArray,j);De.lightProbeGrid!==g&&(De.lightProbeGrid=g,zn=!0)}if(bn||z!==A){S.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(Z,"projectionMatrix",A.projectionMatrix),Tt.setValue(Z,"viewMatrix",A.matrixWorldInverse);const d=Tt.map.cameraPosition;d!==void 0&&d.setValue(Z,Et.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&Tt.setValue(Z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(Z,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,zn=!0,Jn=!0)}if(De.needsLights&&(rn.state.sunShadowMap.length>0&&Tt.setValue(Z,"sunShadowMap",rn.state.sunShadowMap,re),rn.state.directionalShadowMap.length>0&&Tt.setValue(Z,"directionalShadowMap",rn.state.directionalShadowMap,re),rn.state.spotShadowMap.length>0&&Tt.setValue(Z,"spotShadowMap",rn.state.spotShadowMap,re),rn.state.pointShadowMap.length>0&&Tt.setValue(Z,"pointShadowMap",rn.state.pointShadowMap,re)),j.isSkinnedMesh){Tt.setOptional(Z,j,"bindMatrix"),Tt.setOptional(Z,j,"bindMatrixInverse");const g=j.skeleton;g&&(g.boneTexture===null&&g.computeBoneTexture(),Tt.setValue(Z,"boneTexture",g.boneTexture,re))}j.isBatchedMesh&&(Tt.setOptional(Z,j,"batchingTexture"),Tt.setValue(Z,"batchingTexture",j._matricesTexture,re),Tt.setOptional(Z,j,"batchingIdTexture"),Tt.setValue(Z,"batchingIdTexture",j._indirectTexture,re),Tt.setOptional(Z,j,"batchingColorTexture"),j._colorsTexture!==null&&Tt.setValue(Z,"batchingColorTexture",j._colorsTexture,re));const v=te.morphAttributes;if((v.position!==void 0||v.normal!==void 0||v.color!==void 0)&&K.update(j,te,cn),(zn||De.receiveShadow!==j.receiveShadow)&&(De.receiveShadow=j.receiveShadow,Tt.setValue(Z,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(c.envMapIntensity.value=Y.environmentIntensity),c.dfgLUT!==void 0&&(c.dfgLUT.value=xg()),zn){if(Tt.setValue(Z,"toneMappingExposure",O.toneMappingExposure),De.needsLights&&fa(c,Jn),Ae&&Q.fog===!0&&ke.refreshFogUniforms(c,Ae),ke.refreshMaterialUniforms(c,Q,fe,ie,R.state.transmissionRenderTarget[A.id]),De.needsLights&&De.lightProbeGrid){const g=De.lightProbeGrid;c.probesSH.value=g.texture,c.probesMin.value.copy(g.boundingBox.min),c.probesMax.value.copy(g.boundingBox.max),c.probesResolution.value.copy(g.resolution)}$s.upload(Z,Fr(De),c,re)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&($s.upload(Z,Fr(De),c,re),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(Z,"center",j.center),Tt.setValue(Z,"modelViewMatrix",j.modelViewMatrix),Tt.setValue(Z,"normalMatrix",j.normalMatrix),Tt.setValue(Z,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){const g=Q.uniformsGroups;for(let d=0,W=g.length;d<W;d++){const X=g[d];he.update(X,cn),he.bind(X,cn)}}return cn}function fa(A,Y){A.ambientLightColor.needsUpdate=Y,A.lightProbe.needsUpdate=Y,A.sunLights.needsUpdate=Y,A.sunLightShadows.needsUpdate=Y,A.directionalLights.needsUpdate=Y,A.directionalLightShadows.needsUpdate=Y,A.pointLights.needsUpdate=Y,A.pointLightShadows.needsUpdate=Y,A.spotLights.needsUpdate=Y,A.spotLightShadows.needsUpdate=Y,A.rectAreaLights.needsUpdate=Y,A.hemisphereLights.needsUpdate=Y}function Wt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,Y,te){const Q=ee.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ee.get(A.texture).__webglTexture=Y,ee.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Y){const te=ee.get(A);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(A,Y=0,te=0){D=A,B=Y,k=te;let Q=null,j=!1,Ae=!1;if(A){const we=ee.get(A);if(we.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(Z.FRAMEBUFFER,we.__webglFramebuffer),ne.copy(A.viewport),me.copy(A.scissor),Ce=A.scissorTest,S.viewport(ne),S.scissor(me),S.setScissorTest(Ce),q=-1;return}else if(we.__webglFramebuffer===void 0)re.setupRenderTarget(A);else if(we.__hasExternalTextures)re.rebindTextures(A,ee.get(A.texture).__webglTexture,ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const st=A.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&ee.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);const Ge=ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?Q=Ge[Y][te]:Q=Ge[Y],j=!0):A.samples>0&&re.useMultisampledRTT(A)===!1?Q=ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[te]:Q=Ge,ne.copy(A.viewport),me.copy(A.scissor),Ce=A.scissorTest}else ne.copy(Pe).multiplyScalar(fe).floor(),me.copy(Je).multiplyScalar(fe).floor(),Ce=Bt;if(te!==0&&(Q=G),S.bindFramebuffer(Z.FRAMEBUFFER,Q)&&S.drawBuffers(A,Q),S.viewport(ne),S.scissor(me),S.setScissorTest(Ce),j){const we=ee.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we.__webglTexture,te)}else if(Ae){const we=Y;for(let Oe=0;Oe<A.textures.length;Oe++){const Ge=ee.get(A.textures[Oe]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,te,we)}}else if(A!==null&&te!==0){const we=ee.get(A.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,we.__webglTexture,te)}q=-1};function Ti(A){const Y=ee.get(A);return(Y.__readFormat!==A.format||Y.__readType!==A.type)&&(Y.__readFormat=A.format,Y.__readType=A.type,Y.__formatReadable=F.textureFormatReadable(A.format),Y.__typeReadable=F.textureTypeReadable(A.type)),Y}this.readRenderTargetPixels=function(A,Y,te,Q,j,Ae,Ie,we=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){S.bindFramebuffer(Z.FRAMEBUFFER,Oe);try{const Ge=A.textures[we],st=Ge.format,ot=Ge.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+we);const Be=Ti(Ge);if(Be.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=A.width-Q&&te>=0&&te<=A.height-j&&Z.readPixels(Y,te,Q,j,Se.convert(st),Se.convert(ot),Ae)}finally{const Ge=D!==null?ee.get(D).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,Y,te,Q,j,Ae,Ie,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe)if(Y>=0&&Y<=A.width-Q&&te>=0&&te<=A.height-j){S.bindFramebuffer(Z.FRAMEBUFFER,Oe);const Ge=A.textures[we],st=Ge.format,ot=Ge.type;A.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+we);const Be=Ti(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xt),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ae.byteLength,Z.STREAM_READ),Z.readPixels(Y,te,Q,j,Se.convert(st),Se.convert(ot),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const Xt=D!==null?ee.get(D).__webglFramebuffer:null;S.bindFramebuffer(Z.FRAMEBUFFER,Xt);const Ft=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await iu(Z,Ft,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ae),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(xt),Z.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Y=null,te=0){const Q=Math.pow(2,-te),j=Math.floor(A.image.width*Q),Ae=Math.floor(A.image.height*Q),Ie=Y!==null?Y.x:0,we=Y!==null?Y.y:0;re.setTexture2D(A,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,te,0,0,Ie,we,j,Ae),S.unbindTexture()},this.copyTextureToTexture=function(A,Y,te=null,Q=null,j=0,Ae=0){let Ie,we,Oe,Ge,st,ot,Be,xt,Xt;const Ft=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(te!==null)Ie=te.max.x-te.min.x,we=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,st=te.min.y,ot=te.isBox3?te.min.z:0;else{const c=Math.pow(2,-j);Ie=Math.floor(Ft.width*c),we=Math.floor(Ft.height*c),A.isDataArrayTexture?Oe=Ft.depth:A.isData3DTexture?Oe=Math.floor(Ft.depth*c):Oe=1,Ge=0,st=0,ot=0}Q!==null?(Be=Q.x,xt=Q.y,Xt=Q.z):(Be=0,xt=0,Xt=0);const wt=Se.convert(Y.format),nn=Se.convert(Y.type);let De;Y.isData3DTexture?(re.setTexture3D(Y,0),De=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(re.setTexture2DArray(Y,0),De=Z.TEXTURE_2D_ARRAY):(re.setTexture2D(Y,0),De=Z.TEXTURE_2D),S.activeTexture(Z.TEXTURE0),S.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),S.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),S.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);const rn=S.getParameter(Z.UNPACK_ROW_LENGTH),mt=S.getParameter(Z.UNPACK_IMAGE_HEIGHT),cn=S.getParameter(Z.UNPACK_SKIP_PIXELS),bn=S.getParameter(Z.UNPACK_SKIP_ROWS),zn=S.getParameter(Z.UNPACK_SKIP_IMAGES);S.pixelStorei(Z.UNPACK_ROW_LENGTH,Ft.width),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ft.height),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ge),S.pixelStorei(Z.UNPACK_SKIP_ROWS,st),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,ot);const Jn=A.isDataArrayTexture||A.isData3DTexture,Tt=Y.isDataArrayTexture||Y.isData3DTexture;if(A.isDepthTexture){const c=ee.get(A),v=ee.get(Y),g=ee.get(c.__renderTarget),d=ee.get(v.__renderTarget);S.bindFramebuffer(Z.READ_FRAMEBUFFER,g.__webglFramebuffer),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let W=0;W<Oe;W++)Jn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get(A).__webglTexture,j,ot+W),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get(Y).__webglTexture,Ae,Xt+W)),Z.blitFramebuffer(Ge,st,Ie,we,Be,xt,Ie,we,Z.DEPTH_BUFFER_BIT,Z.NEAREST);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ee.has(A)){const c=ee.get(A),v=ee.get(Y);S.bindFramebuffer(Z.READ_FRAMEBUFFER,T),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,L);for(let g=0;g<Oe;g++)Jn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,c.__webglTexture,j,ot+g):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,c.__webglTexture,j),Tt?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,v.__webglTexture,Ae,Xt+g):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,v.__webglTexture,Ae),j!==0?Z.blitFramebuffer(Ge,st,Ie,we,Be,xt,Ie,we,Z.COLOR_BUFFER_BIT,Z.NEAREST):Tt?Z.copyTexSubImage3D(De,Ae,Be,xt,Xt+g,Ge,st,Ie,we):Z.copyTexSubImage2D(De,Ae,Be,xt,Ge,st,Ie,we);S.bindFramebuffer(Z.READ_FRAMEBUFFER,null),S.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Tt?A.isDataTexture||A.isData3DTexture?Z.texSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,wt,nn,Ft.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,wt,Ft.data):Z.texSubImage3D(De,Ae,Be,xt,Xt,Ie,we,Oe,wt,nn,Ft):A.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ae,Be,xt,Ie,we,wt,nn,Ft.data):A.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ae,Be,xt,Ft.width,Ft.height,wt,Ft.data):Z.texSubImage2D(Z.TEXTURE_2D,Ae,Be,xt,Ie,we,wt,nn,Ft);S.pixelStorei(Z.UNPACK_ROW_LENGTH,rn),S.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,mt),S.pixelStorei(Z.UNPACK_SKIP_PIXELS,cn),S.pixelStorei(Z.UNPACK_SKIP_ROWS,bn),S.pixelStorei(Z.UNPACK_SKIP_IMAGES,zn),Ae===0&&Y.generateMipmaps&&Z.generateMipmap(De),S.unbindTexture()},this.initRenderTarget=function(A){ee.get(A).__webglFramebuffer===void 0&&re.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),S.unbindTexture()},this.resetState=function(){B=0,k=0,D=null,S.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}function vg(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,f=new tn;let l=0;for(let p=0;p<i.length;++p){const m=i[p];let u=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in m.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(m.attributes[h]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in m.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[h]===void 0&&(a[h]=[]),a[h].push(m.morphAttributes[h])}if(e){let h;if(t)h=m.index.count;else if(m.attributes.position!==void 0)h=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;f.addGroup(l,h,p),l+=h}}if(t){let p=0;const m=[];for(let u=0;u<i.length;++u){const h=i[u].index;for(let M=0;M<h.count;++M)m.push(h.getX(M)+p);p+=i[u].attributes.position.count}f.setIndex(m)}for(const p in s){const m=Ec(s[p]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;f.setAttribute(p,m)}for(const p in a){const m=a[p][0].length;if(m!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[p]=[];for(let u=0;u<m;++u){const h=[];for(let y=0;y<a[p].length;++y)h.push(a[p][y][u]);const M=Ec(h);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;f.morphAttributes[p].push(M)}}}return f}function Ec(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const p=i[l];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.count*t}const a=new e(s),o=new Cn(a,t,n);let f=0;for(let l=0;l<i.length;++l){const p=i[l];if(p.isInterleavedBufferAttribute){const m=f/t;for(let u=0,h=p.count;u<h;u++)for(let M=0;M<t;M++){const y=p.getComponent(u,M);o.setComponent(u+m,M,y)}}else a.set(p.array,f);f+=p.count*t}return r!==void 0&&(o.gpuType=r),o}function Mg(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let a=0;const o=Object.keys(i.attributes),f={},l={},p=[],m=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let E=0,I=o.length;E<I;E++){const w=o[E],C=i.attributes[w];f[w]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);const R=i.morphAttributes[w];R&&(l[w]||(l[w]=[]),R.forEach((U,b)=>{const P=new U.array.constructor(U.count*U.itemSize);l[w][b]=new U.constructor(P,U.itemSize,U.normalized)}))}const h=e*.5,M=Math.log10(1/e),y=Math.pow(10,M),_=h*y;for(let E=0;E<s;E++){const I=n?n.getX(E):E;let w="";for(let C=0,R=o.length;C<R;C++){const U=o[C],b=i.getAttribute(U),P=b.itemSize;for(let O=0;O<P;O++)w+=`${Math.trunc(b[m[O]](I)*y+_)},`}if(w in t)p.push(t[w]);else{for(let C=0,R=o.length;C<R;C++){const U=o[C],b=i.getAttribute(U),P=i.morphAttributes[U],O=b.itemSize,$=f[U],N=l[U];for(let G=0;G<O;G++){const T=m[G],L=u[G];if($[L](a,b[T](I)),P)for(let B=0,k=P.length;B<k;B++)N[B][L](a,P[B][T](I))}}t[w]=a,p.push(a),a++}}const x=i.clone();for(const E in i.attributes){const I=f[E];if(x.setAttribute(E,new I.constructor(I.array.slice(0,a*I.itemSize),I.itemSize,I.normalized)),E in l)for(let w=0;w<l[E].length;w++){const C=l[E][w];x.morphAttributes[E][w]=new C.constructor(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(p),x}const $r=new H;function Un(i,e,t,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),f=Math.PI/4;$r.copy(e),$r[n]=0,$r.normalize();const l=.5*a/(a+o),p=1-$r.angleTo(i)/f;return Math.sign($r[t])===1?p*l:o/(a+o)+l+l*(1-p)}class ul extends Ni{constructor(e=1,t=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const f=new H,l=new H,p=new H(e,t,n).divideScalar(2).subScalar(s),m=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,M=m.length/6,y=new H,_=.5/a;for(let x=0,E=0;x<m.length;x+=3,E+=2)switch(f.fromArray(m,x),l.copy(f),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),m[x+0]=p.x*Math.sign(f.x)+l.x*s,m[x+1]=p.y*Math.sign(f.y)+l.y*s,m[x+2]=p.z*Math.sign(f.z)+l.z*s,u[x+0]=l.x,u[x+1]=l.y,u[x+2]=l.z,Math.floor(x/M)){case 0:y.set(1,0,0),h[E+0]=Un(y,l,"z","y",s,n),h[E+1]=1-Un(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),h[E+0]=1-Un(y,l,"z","y",s,n),h[E+1]=1-Un(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),h[E+0]=1-Un(y,l,"x","z",s,e),h[E+1]=Un(y,l,"z","x",s,n);break;case 3:y.set(0,-1,0),h[E+0]=1-Un(y,l,"x","z",s,e),h[E+1]=1-Un(y,l,"z","x",s,n);break;case 4:y.set(0,0,1),h[E+0]=1-Un(y,l,"x","y",s,e),h[E+1]=1-Un(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),h[E+0]=Un(y,l,"x","y",s,e),h[E+1]=1-Un(y,l,"y","x",s,t);break}}static fromJSON(e){return new ul(e.width,e.height,e.depth,e.segments,e.radius)}}const Jt=new Wi({vertexColors:!0,roughness:.62,metalness:0}),Sg=new Wi({vertexColors:!0,roughness:.4,emissive:16777215,emissiveIntensity:.9});function ii(i=1){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const V={skin:15905932,skinD:14260852,robin:4171834,robinD:2850090,pants:6965808,boot:4861468,leather:10115626,blue:3105488,blueD:2246298,gold:16762938,steel:13160668,steelD:8292246,mail:10134448,red:15222842,white:16777215,black:1841698,wood:12089406,woodD:8014374,woodL:14196832,bark:8015408,teal:2792090,fur:10512960,furD:7226408,canvas:15787208,canvasR:14834246,darkSteel:4870240,hair:8014370,stone1:10133674,stone2:8817814,stone3:11843778,flowerY:16767050,flowerR:16734826,flowerW:16777215,flowerB:8031487},zs=new Ye;function je(i,e,{grad:t=0,gradColor:n=null}={}){i=(i.index,i);const r=i.attributes.position,s=new Float32Array(r.count*3);zs.set(e);const a=n!=null?new Ye(n):null;i.computeBoundingBox();const o=i.boundingBox,f=o.max.y-o.min.y||1;for(let l=0;l<r.count;l++){let p=zs.r,m=zs.g,u=zs.b;if(t){const h=(r.getY(l)-o.min.y)/f,M=1-t+t*h;p*=M,m*=M,u*=M}if(a){const h=(r.getY(l)-o.min.y)/f;p=p+(a.r-p)*h,m=m+(a.g-m)*h,u=u+(a.b-u)*h}s[l*3]=p,s[l*3+1]=m,s[l*3+2]=u}i.setAttribute("color",new Cn(s,3));for(const l of Object.keys(i.attributes))["position","normal","color"].includes(l)||i.deleteAttribute(l);return i}function it(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){return i.applyMatrix4(new Pt().compose(new H(...e),new Ei().setFromEuler(new Fn(...t)),new H(...Array.isArray(n)?n:[n,n,n]))),i}const Fe=(i,e,t,n=[1,1,1],r=18)=>it(je(new ci(i,r,Math.ceil(r*.7)),e),t,[0,0,0],n),gn=(i,e,t,n,r=[0,0,0],s=[1,1,1])=>it(je(new sl(i,e,6,14),t),n,r,s),We=(i,e,t,n,r,s=[0,0,0],a=16)=>it(je(new yi(i,e,t,a),n),r,s),vt=(i,e,t,n,r=[0,0,0],s=16)=>it(je(new Qi(i,e,s),t),n,r),Xe=(i,e,t,n,r,s=[0,0,0],a=.04)=>it(je(new ul(i,e,t,3,Math.min(a,i/2.2,e/2.2,t/2.2)),n),r,s),ai=(i,e,t,n,r=[0,0,0],s=Math.PI*2)=>it(je(new Lr(i,e,8,24,s),t),n,r);function Ct(i){const e=i.filter(Boolean).map(t=>t.index?t.toNonIndexed():t);return vg(e,!1)}function Ht(i,e=Jt){const t=new bt(Ct(i),e);return t.castShadow=!0,t.receiveShadow=!0,t}function tr(i){const e=new Rn,t=new Rn;e.add(t);const n={},r=()=>Ht([gn(.085,.2,i.pants,[0,-.17,0]),Xe(.17,.12,.26,i.boot,[0,-.36,.04],[0,0,0],.05)]);n.legL=r(),n.legL.position.set(-.11,.42,0),n.legR=r(),n.legR.position.set(.11,.42,0),n.body=Ht(i.body()),n.body.position.set(0,.42,0),n.head=Ht(i.head()),n.head.position.set(0,.5,0),n.body.add(n.head);const s=a=>Ht([gn(.07,.22,i.sleeve,[0,-.15,0]),...i.cuff?[We(.085,.085,.09,i.cuff,[0,-.25,0])]:[],Fe(.085,i.hand||V.skin,[0,-.36,.01])]);return n.armL=s(),n.armL.position.set(-.27,.44,0),n.armR=s(),n.armR.position.set(.27,.44,0),n.body.add(n.armL,n.armR),t.add(n.legL,n.legR,n.body),i.extra&&i.extra(n,t),e.userData.parts=n,e.userData.rig=t,e}function ls(i=.205,e=.2,t=.075,n=1,r=V.black){return[Fe(.055*n,V.white,[-t,e,i],[1,1.25,.6]),Fe(.055*n,V.white,[t,e,i],[1,1.25,.6]),Fe(.03*n,r,[-t,e-.005,i+.03],[1,1.25,.6]),Fe(.03*n,r,[t,e-.005,i+.03],[1,1.25,.6]),Fe(.011*n,V.white,[-t+.012,e+.02,i+.045]),Fe(.011*n,V.white,[t+.012,e+.02,i+.045])]}function cs(i=V.skin,{nose:e=!0,ears:t=!0}={}){return[Fe(.23,i,[0,.21,0],[1,.95,.95],24),...e?[Fe(.04,V.skinD,[0,.16,.22])]:[],...t?[Fe(.05,i,[-.22,.2,0],[.6,1,1]),Fe(.05,i,[.22,.2,0],[.6,1,1])]:[],...ls(.205,.23)]}function fs(i,{belt:e=V.leather,buckle:t=V.gold,flare:n=null,wide:r=1}={}){return[gn(.19*r,.14,i,[0,.27,0],[0,0,0],[1,1,.85]),We(.2*r,(n?.27:.21)*r,.16,n||i,[0,.07,0]),ai(.205*r,.035,e,[0,.15,0],[Math.PI/2,0,0]),Xe(.08,.06,.03,t,[0,.15,.2*r],[0,0,0],.01)]}function bg(){return tr({pants:V.pants,boot:V.boot,sleeve:V.robin,cuff:V.leather,body:()=>[...fs(V.robin,{flare:V.robinD}),We(.07,.06,.38,V.leather,[.08,.32,-.2],[.35,0,-.25]),We(.012,.012,.16,V.woodL,[.16,.55,-.28],[.35,0,-.25]),vt(.03,.06,V.red,[.18,.62,-.3],[.35,0,-.25]),We(.012,.012,.16,V.woodL,[.12,.56,-.25],[.35,0,-.25]),vt(.03,.06,V.white,[.14,.63,-.27],[.35,0,-.25]),vt(.3,.2,V.robinD,[0,.42,-.02],[0,0,0],20)],head:()=>[...cs(),vt(.045,.08,V.hair,[0,.05,.19],[Math.PI,0,0]),gn(.018,.08,V.hair,[0,.11,.21],[0,0,Math.PI/2]),it(je(new ci(.255,24,16,0,Math.PI*2,0,Math.PI*.52),V.robin),[0,.24,-.01],[-.15,0,0],[1,1,1.05]),vt(.16,.36,V.robin,[0,.45,-.17],[-1,0,0],18),ai(.24,.035,V.robinD,[0,.29,.02],[Math.PI/2-.15,0,0]),gn(.018,.3,V.red,[.2,.45,-.05],[.2,0,-.6]),vt(.035,.12,16743002,[.28,.58,-.07],[.2,0,-.6])],extra:i=>{const e=new ia(new H(0,.5,-.02),new H(0,0,.32),new H(0,-.5,-.02)),t=new bt(Ct([je(new ra(e,20,.022,6),V.woodD),We(.004,.004,1,V.white,[0,0,-.02]),We(.03,.03,.12,V.leather,[0,0,.16])]),Jt);t.castShadow=!0,t.position.set(0,-.36,.05),t.rotation.y=0,i.armL.add(t),i.bow=t}})}function hl({tabard:i=V.blue,tabardD:e=V.blueD,helm:t="kettle",sleeve:n=V.mail,beard:r=!0}={}){return{pants:3817046,boot:3024416,sleeve:n,cuff:V.leather,hand:V.leather,body:()=>[...fs(V.mail,{flare:i}),Xe(.26,.3,.06,i,[0,.18,.17],[0,0,0],.03),Xe(.26,.3,.06,i,[0,.18,-.17],[0,0,0],.03),it(je(new Pn(.06,5),V.gold),[0,.24,.205]),Fe(.1,V.steelD,[-.22,.36,0],[1.2,.7,1.1]),Fe(.1,V.steelD,[.22,.36,0],[1.2,.7,1.1])],head:()=>{const s=[...cs(V.skin)];return r&&s.push(Fe(.13,8014378,[0,.08,.1],[1.1,.6,.8]),...ls(.205,.23)),t==="kettle"&&s.push(We(.24,.25,.14,V.steel,[0,.38,0],[0,0,0],20),Fe(.24,V.steel,[0,.44,0],[1,.55,1]),We(.37,.37,.025,V.steelD,[0,.32,0],[0,0,0],24)),t==="hood"&&s.push(it(je(new ci(.255,24,16,0,Math.PI*2,0,Math.PI*.55),e),[0,.23,-.02]),We(.2,.22,.08,V.steelD,[0,.42,0]),ai(.24,.03,e,[0,.27,.03],[Math.PI/2-.15,0,0])),t==="great"&&s.push(We(.26,.26,.42,V.steel,[0,.22,0],[0,0,0],20),Fe(.26,V.steel,[0,.43,0],[1,.4,1]),Xe(.36,.035,.04,V.black,[0,.24,.24]),Xe(.04,.16,.04,V.steelD,[0,.12,.26]),gn(.05,.22,V.red,[0,.58,-.04],[Math.PI/2-.4,0,0])),s}}}function yg(){const i=hl({});return i.extra=e=>{const t=Ht([We(.022,.022,1.7,V.wood,[0,.3,0]),vt(.06,.22,V.steel,[0,1.25,0],[0,0,0],4),ai(.04,.02,V.red,[0,1.1,0],[Math.PI/2,0,0])]);t.position.set(0,-.36,.06),e.armR.add(t),e.weapon=t},tr(i)}function Eg(){const i=hl({tabard:V.teal,tabardD:2059886,helm:"hood",beard:!1});return i.extra=e=>{const t=Ht([Xe(.07,.07,.55,V.woodD,[0,0,.12]),it(je(new Lr(.28,.018,6,16,Math.PI*.8),V.steelD),[0,0,.42],[Math.PI/2,0,Math.PI*.1]),We(.004,.004,.5,V.white,[0,.02,.3],[0,0,Math.PI/2])]);t.position.set(0,-.36,.08),e.armR.add(t),e.weapon=t},tr(i)}function wg(){const i=hl({helm:"great",sleeve:V.steel,beard:!1}),e=i.body;i.body=()=>[...e(),Fe(.22,V.steel,[0,.3,.02],[1,.9,.85])],i.extra=n=>{const r=Ht([it(je(new yi(.28,.28,.06,24,1,!1),V.blue),[0,0,0],[Math.PI/2,0,0],[1,1.25,1]),it(je(new Lr(.28,.03,6,24),V.steelD),[0,0,.03],[0,0,0],[1,1.25,1]),Xe(.06,.34,.03,V.gold,[0,0,.05]),Xe(.24,.06,.03,V.gold,[0,.06,.05])]);r.position.set(-.05,-.38,.2),n.armL.add(r),n.shield=r;const s=Ht([We(.025,.025,.14,V.leather,[0,0,0]),Xe(.22,.04,.05,V.gold,[0,.08,0]),Xe(.07,.7,.02,V.steel,[0,.45,0])]);s.position.set(0,-.38,.06),s.rotation.x=1.2,n.armR.add(s),n.weapon=s};const t=tr(i);return t.userData.rig.scale.setScalar(1.15),t}function _f(){const i=new Rn,e=new Rn;i.add(e);const t={};t.body=Ht([gn(.17,.4,V.fur,[0,0,0],[Math.PI/2,0,0]),ai(.15,.03,V.red,[0,.03,.27],[0,0,0])]),t.body.position.set(0,.4,0),t.head=Ht([Fe(.16,V.fur,[0,.08,.08]),gn(.08,.12,V.furD,[0,.03,.22],[Math.PI/2,0,0]),Fe(.035,V.black,[0,.06,.33]),vt(.06,.14,V.furD,[-.1,.24,.02],[0,0,.3]),vt(.06,.14,V.furD,[.1,.24,.02],[0,0,-.3]),...ls(.18,.13,.065,.8)]),t.head.position.set(0,.12,.3),t.body.add(t.head),t.tail=Ht([gn(.035,.22,V.furD,[0,.1,0],[.6,0,0])]),t.tail.position.set(0,.06,-.35),t.body.add(t.tail);const n=()=>Ht([gn(.05,.22,V.furD,[0,-.15,0]),Fe(.06,V.furD,[0,-.3,.02],[1,.7,1.2])]);return t.legL=n(),t.legL.position.set(-.1,.36,.22),t.legR=n(),t.legR.position.set(.1,.36,.22),t.legL2=n(),t.legL2.position.set(-.1,.36,-.22),t.legR2=n(),t.legR2.position.set(.1,.36,-.22),e.add(t.body,t.legL,t.legR,t.legL2,t.legR2),i.userData.parts=t,i.userData.rig=e,i}function wc(i=0){const e=[14205080,13131850,5933760,10141802,14721088],t=[8014370,3811866,14725200,10504736],n=e[i%e.length],r=t[i*3%t.length];return tr({pants:6969928,boot:V.boot,sleeve:n,body:()=>[...fs(n,{flare:i%2?15261904:n,belt:V.leather,buckle:V.leather})],head:()=>[...cs(),i%2?it(je(new ci(.25,20,14,0,Math.PI*2,0,Math.PI*.5),r),[0,.24,-.02]):Fe(.24,r,[0,.3,-.04],[1,.6,1]),...i%2?[gn(.06,.25,r,[0,.08,-.15],[.3,0,0])]:[]]})}function Tg(i){const e={warden:{cloth:4876842,mantle:8018482,hat:"fur",weapon:"spear",scale:1.55},taxman:{cloth:8010394,mantle:16762938,hat:"tall",weapon:"bag",scale:1.7,fat:!0},gisborne:{cloth:3817034,mantle:6964264,hat:"horse",weapon:"sword",scale:1.65},sheriff:{cloth:2763316,mantle:11016746,hat:"sheriff",weapon:"sword",scale:1.6}}[i],t=tr({pants:2763312,boot:V.black,sleeve:e.cloth,cuff:e.mantle,hand:V.leather,body:()=>[...fs(e.cloth,{flare:e.mantle,wide:e.fat?1.35:1,buckle:V.gold}),vt(.36,.25,e.mantle,[0,.42,-.04],[0,0,0],20)],head:()=>{const n=[...cs(V.skinD)];return n.push(Fe(.03,V.red,[-.075,.27,.2]),Fe(.03,V.red,[.075,.27,.2])),i!=="taxman"&&n.push(Fe(.14,i==="sheriff"?2759184:6974058,[0,.07,.11],[1.1,.7,.8])),e.hat==="fur"&&n.push(We(.25,.26,.18,6965802,[0,.42,0]),Fe(.25,6965802,[0,.5,0],[1,.4,1]),vt(.05,.16,15261904,[-.18,.62,0],[0,0,.5]),vt(.05,.16,15261904,[.18,.62,0],[0,0,-.5])),e.hat==="tall"&&n.push(We(.2,.22,.34,4856410,[0,.52,0]),We(.3,.3,.03,4856410,[0,.36,0]),ai(.205,.03,V.gold,[0,.42,0],[Math.PI/2,0,0])),e.hat==="horse"&&n.push(it(je(new ci(.27,20,14,0,Math.PI*2,0,Math.PI*.55),6964264),[0,.22,-.03]),vt(.05,.14,4860440,[-.15,.5,-.04]),vt(.05,.14,4860440,[.15,.5,-.04]),gn(.05,.3,3810324,[0,.4,-.22],[1.2,0,0])),e.hat==="sheriff"&&n.push(We(.18,.24,.16,1710624,[0,.48,0]),We(.4,.4,.03,1710624,[0,.4,0],[.15,0,0]),gn(.025,.3,V.red,[.18,.6,-.05],[.3,0,-.7]),Fe(.04,V.gold,[0,.48,.18])),n},extra:n=>{let r;e.weapon==="spear"?r=Ht([We(.03,.03,1.8,V.wood,[0,.3,0]),vt(.08,.3,V.steel,[0,1.35,0],[0,0,0],4)]):e.weapon==="bag"?r=Ht([Fe(.2,13148256,[0,-.15,0],[1,1.1,1]),Fe(.06,V.gold,[0,.05,0]),We(.06,.08,.06,10517056,[0,.02,0])]):(r=Ht([We(.03,.03,.18,V.black,[0,0,0]),Xe(.3,.05,.06,i==="sheriff"?V.gold:V.red,[0,.1,0]),Xe(.09,.95,.025,14673648,[0,.6,0])]),r.rotation.x=1.2),r.position.set(0,-.38,.06),n.armR.add(r),n.weapon=r;const s=Ht([Xe(.5,.75,.04,e.mantle,[0,-.37,0],[0,0,0],.02)]);s.position.set(0,.42,-.2),s.rotation.x=.12,n.body.add(s),n.cape=s}});return t.userData.rig.scale.setScalar(e.scale),t}function Xa(i){if(i==="hamster")return Ag();if(i==="wolf"){const n=_f();return n.traverse(r=>{if(r.isMesh){const s=r.geometry.attributes.color;for(let a=0;a<s.count;a++){const o=s.getX(a),f=s.getY(a),l=s.getZ(a),p=(o+f+l)/3;o>f*1.1&&s.setXYZ(a,p*.95,p,p*1.08)}}}),n.userData.rig.scale.setScalar(1.15),n}const e={john:{cloth:9075258,hat:6973994,beard:5913114,scale:1.22},tuck:{cloth:8020552,hat:null,beard:null,scale:1.12,bald:!0,fat:!0},will:{cloth:13777466,hat:10100254,beard:null,scale:1},marian:{cloth:3836600,hat:null,beard:null,scale:1,hair:14184490,crown:!0},alan:{cloth:9063096,hat:5909114,beard:null,scale:1},much:{cloth:14733480,hat:12099696,beard:null,scale:.95}}[i],t=tr({pants:5916210,boot:V.boot,sleeve:e.cloth,body:()=>[...fs(e.cloth,{flare:e.crown?2779800:e.cloth,wide:e.fat?1.3:1}),...i==="much"?[Fe(.2,15788240,[0,.3,-.24])]:[]],head:()=>{const n=[...cs()];return e.beard&&n.push(Fe(.15,e.beard,[0,.07,.1],[1.1,.75,.8]),...ls(.205,.23)),e.bald&&n.push(ai(.22,.05,9071178,[0,.22,-.02],[Math.PI/2+.3,0,0])),e.hair&&n.push(it(je(new ci(.26,20,14,0,Math.PI*2,0,Math.PI*.55),e.hair),[0,.23,-.02]),gn(.11,.3,e.hair,[0,.05,-.14],[.2,0,0])),e.crown&&n.push(We(.12,.13,.07,V.gold,[0,.47,0]),vt(.025,.06,V.gold,[0,.53,.11]),vt(.025,.06,V.gold,[.1,.53,.04]),vt(.025,.06,V.gold,[-.1,.53,.04]),Fe(.02,V.red,[0,.48,.13])),e.hat&&n.push(it(je(new ci(.255,20,14,0,Math.PI*2,0,Math.PI*.5),e.hat),[0,.24,-.02]),vt(.12,.22,e.hat,[0,.46,-.1],[-.9,0,0])),n},extra:n=>{if(i==="john"){const r=Ht([We(.03,.03,1.8,V.woodD,[0,.25,0])]);r.position.set(0,-.38,.06),n.armR.add(r),n.weapon=r}if(i==="will"){const r=Ht([We(.015,.015,.08,V.leather,[0,0,0]),vt(.03,.2,V.steel,[0,.14,0],[0,0,0],4)]);r.position.set(0,-.38,.06),r.rotation.x=1.4,n.armR.add(r)}if(i==="tuck"){const r=Ht([We(.07,.06,.14,V.woodL,[0,0,0]),Fe(.07,V.white,[0,.07,0],[1,.5,1])]);r.position.set(0,-.4,.08),n.armR.add(r)}if(i==="alan"){const r=Ht([Fe(.13,V.woodL,[0,0,0],[1,1.2,.5]),We(.02,.02,.35,V.woodD,[0,.28,0]),Fe(.035,V.black,[0,0,.065])]);r.position.set(.05,-.35,.16),r.rotation.z=.8,n.armR.add(r)}if(i==="marian"){const r=Ht([je(new ra(new ia(new H(0,.38,0),new H(0,0,.24),new H(0,-.38,0)),16,.016,5),15786176)]);r.position.set(0,-.36,.05),n.armL.add(r)}}});return t.userData.rig.scale.setScalar(e.scale),t}function Ag(){const i=new Rn,e=new Rn;i.add(e);const t={};t.body=Ht([Fe(.26,14719568,[0,.24,0],[1,.95,1.15]),Fe(.19,16445148,[0,.18,.12],[1,.9,.9]),it(je(new Pn(.16,3),6993978),[-.26,.36,-.05],[0,-1.2,.4]),it(je(new Pn(.16,3),6993978),[.26,.36,-.05],[0,1.2,-.4]),vt(.06,.25,6993978,[0,.18,-.36],[-1.9,0,0]),vt(.04,.08,9099354,[0,.3,-.18],[-.5,0,0]),vt(.04,.08,9099354,[0,.36,-.06],[-.3,0,0])]),t.head=Ht([Fe(.2,14719568,[0,.12,0]),Fe(.11,16445148,[0,.06,.12],[1.2,.8,.8]),Fe(.03,16747162,[0,.1,.2]),...ls(.15,.15,.08,1.05),Fe(.06,15247482,[-.15,.26,0]),Fe(.06,15247482,[.15,.26,0]),vt(.035,.12,16773312,[-.09,.32,-.03],[-.3,0,.3]),vt(.035,.12,16773312,[.09,.32,-.03],[-.3,0,-.3])]),t.head.position.set(0,.4,.12),t.body.add(t.head);const n=()=>Ht([Fe(.06,14190666,[0,-.03,.02],[1,.7,1.3])]);return t.legL=n(),t.legL.position.set(-.12,.05,.1),t.legR=n(),t.legR.position.set(.12,.05,.1),e.add(t.body,t.legL,t.legR),i.userData.parts=t,i.userData.rig=e,i.userData.small=!0,i}function Tc(){return Ct([We(.018,.018,.75,V.woodL,[0,0,0],[Math.PI/2,0,0],6),vt(.045,.13,V.steel,[0,0,.42],[Math.PI/2,0,0],4),it(je(new Mn(.06,.14),V.red),[0,.03,-.3],[0,Math.PI/2,0]),it(je(new Mn(.06,.14),V.white),[0,-.03,-.3],[0,Math.PI/2,0])])}function Rg(){return Ct([We(.02,.02,.45,V.woodD,[0,0,0],[Math.PI/2,0,0],6),vt(.04,.1,V.steelD,[0,0,.27],[Math.PI/2,0,0],4),it(je(new Mn(.06,.1),V.teal),[0,.03,-.18],[0,Math.PI/2,0])])}function Cg(){return Ct([it(je(new yi(.12,.12,.035,18),V.gold),[0,0,0],[Math.PI/2,0,0]),it(je(new yi(.075,.075,.045,18),16771216),[0,0,0],[Math.PI/2,0,0])])}function Pg(){return Ct([Fe(.1,V.red,[-.07,.05,0]),Fe(.1,V.red,[.07,.05,0]),vt(.14,.2,V.red,[0,-.08,0],[Math.PI,0,0],16),Fe(.03,16756912,[-.08,.1,.08])])}function ea(i,e,t){i.deleteAttribute("normal"),i.deleteAttribute("uv"),i=Mg(i,1e-4);const n=ii(t),r=i.attributes.position,s=new Map;for(let a=0;a<r.count;a++){const o=`${r.getX(a).toFixed(3)},${r.getY(a).toFixed(3)},${r.getZ(a).toFixed(3)}`;let f=s.get(o);f==null&&(f=1+(n()-.5)*e,s.set(o,f)),r.setXYZ(a,r.getX(a)*f,r.getY(a)*f,r.getZ(a)*f)}return i.computeVertexNormals(),i}function Lg(i,e,t=null){const n=ii(e),r=[],s=t==null?void 0:t.snow;if(i==="pine"){const a=(t==null?void 0:t.pine)||[3046994,4102754];r.push(We(.13,.2,1.2,V.bark,[0,.6,0]));for(let o=0;o<4;o++){const f=1+o*.62,l=1.05-o*.22;r.push(it(je(new Qi(l,1,14),a[o%2],{grad:.3}),[0,f+.45,0])),s&&r.push(it(je(new Qi(l*.6,.42,14),16777215),[0,f+.72,0]))}}else{const a=t?t.leaves[i==="autumn"?1:0]:[4892730,7130186,3836464],o=1.3+n()*.5;if(r.push(We(.12,.2,o,V.bark,[0,o/2,0],[0,0,(n()-.5)*.1])),r.push(We(.05,.09,.6,V.bark,[.22,o*.8,0],[0,0,-.8])),s&&i==="autumn"){for(let f=0;f<5;f++){const l=n()*6.28;r.push(We(.03,.06,.8,V.bark,[Math.cos(l)*.25,o+.25,Math.sin(l)*.25],[Math.sin(l)*.7,0,-Math.cos(l)*.7]))}r.push(Fe(.25,16777215,[0,o+.05,0],[1.3,.4,1.3]))}else{const f=4+Math.floor(n()*3);for(let l=0;l<f;l++){const p=n()*6.28,m=l===0?0:.35+n()*.35,u=l===0?.85:.5+n()*.3,h=ea(new Fi(u,3),.12,e+l);r.push(it(je(h,a[l%3],{gradColor:a[1]}),[Math.cos(p)*m,o+.55+n()*.35+(l===0?.15:0),Math.sin(p)*m],[0,0,0],[1,.88,1]))}s&&r.push(Fe(.6,16777215,[0,o+1.05,0],[1.2,.35,1.2]))}}return Ct(r)}function Os(i,e=!0,t=null){const n=ii(i),r=[],s=t?t.leaves[0]:[4892730,7130186,3836464],a=t!=null&&t.snow?16777215:s[1],o=t!=null&&t.snow?3832408:(t==null?void 0:t.id)==="autumn"?10127920:s[0];for(let f=0;f<5;f++){const l=n()*6.28,p=f?.35:0;r.push(it(je(ea(new Fi(f?.38:.5,2),.15,i+f),o,{gradColor:a}),[Math.cos(l)*p,.35+n()*.1,Math.sin(l)*p]))}if(e&&!(t!=null&&t.snow))for(let f=0;f<7;f++){const l=n()*6.28;r.push(Fe(.05,V.red,[Math.cos(l)*.55,.35+n()*.35,Math.sin(l)*.55],[1,1,1],8))}return Ct(r)}function Dg(i,e=!1,t=!1){const n=e?.75:.45,r=it(ea(new Fi(n,2),.3,i),[0,n*.45,0],[0,0,0],[1.15,.75,1]),s=[je(r,V.stone1,{gradColor:t?16777215:V.stone3})];return t||s.push(it(je(ea(new Fi(n*.5,1),.2,i+3),5941311),[n*.2,n*.9,0],[0,0,0],[1.3,.35,1.1])),Ct(s)}function Ig(){return Ct([We(.26,.26,2.4,V.bark,[0,.26,0],[0,0,Math.PI/2],14),it(je(new Pn(.24,14),V.woodL),[1.205,.26,0],[0,Math.PI/2,0]),it(je(new Pn(.24,14),V.woodL),[-1.205,.26,0],[0,-Math.PI/2,0]),Fe(.12,5941311,[-.4,.5,0],[1.6,.5,1]),We(.02,.03,.12,V.white,[.4,.55,.05]),Fe(.07,V.red,[.4,.62,.05],[1,.6,1])])}function Ug(i,e){const t=ii(e),n=[];if(i==="flowers")for(let r=0;r<5;r++){const s=(t()-.5)*.7,a=(t()-.5)*.7;n.push(We(.012,.012,.2,3836464,[s,.1,a],[0,0,0],4),Fe(.05,[V.flowerY,V.flowerR,V.flowerW,V.flowerB][Math.floor(t()*4)],[s,.21,a],[1,.6,1],8))}else if(i==="tuft")for(let r=0;r<6;r++){const s=t()*6.28;n.push(vt(.035,.28+t()*.15,t()<.5?4892730:7130186,[Math.cos(s)*.1,.14,Math.sin(s)*.1],[Math.sin(s)*.3,0,-Math.cos(s)*.3],4))}else if(i==="mushroom")n.push(We(.04,.05,.14,V.white,[0,.07,0],[0,0,0],8),it(je(new ci(.11,12,8,0,Math.PI*2,0,Math.PI/2),V.red),[0,.13,0]),Fe(.02,V.white,[.05,.2,.04]));else if(i==="pebbles")for(let r=0;r<4;r++)n.push(Fe(.06+t()*.04,t()<.5?V.stone2:V.stone3,[(t()-.5)*.6,.02,(t()-.5)*.6],[1,.5,1],8));else if(i==="wheat")for(let r=0;r<8;r++){const s=(t()-.5)*.5,a=(t()-.5)*.5;n.push(We(.01,.01,.4,13152330,[s,.2,a],[0,0,0],4),gn(.025,.06,15255642,[s,.42,a]))}else if(i==="leafpile")for(let r=0;r<10;r++)n.push(Fe(.07,[14715434,15905850,13127722][r%3],[(t()-.5)*.7,.02,(t()-.5)*.7],[1,.25,.7],8));else if(i==="snowpile")n.push(Fe(.35,16777215,[0,0,0],[1.3,.4,1]));else if(i==="icicle")for(let r=0;r<4;r++)n.push(vt(.05,.25+t()*.2,13627135,[(t()-.5)*.4,.15,(t()-.5)*.4],[0,0,0],6));return Ct(n.length?n:[Fe(.01,0,[0,-1,0])])}function Qt(i){if(i==="crate")return Ct([Xe(.75,.75,.75,V.wood,[0,.375,0],[0,0,0],.06),Xe(.8,.1,.8,V.woodD,[0,.7,0]),Xe(.8,.1,.8,V.woodD,[0,.05,0]),Xe(.1,.9,.06,V.woodD,[0,.38,.39],[0,0,.75])]);if(i==="barrel"){const e=[];for(let t=0;t<=10;t++){const n=t/10;e.push(new ze(.3+Math.sin(n*Math.PI)*.07,n*.9))}return Ct([je(new ll(e,16),V.wood),ai(.35,.025,V.steelD,[0,.2,0],[Math.PI/2,0,0]),ai(.35,.025,V.steelD,[0,.7,0],[Math.PI/2,0,0]),it(je(new Pn(.3,16),V.woodD),[0,.9,0],[-Math.PI/2,0,0])])}if(i==="tent"){const e=new Qi(1.4,1.9,4,1);return Ct([it(je(e,V.canvas,{gradColor:V.canvasR}),[0,.95,0],[0,Math.PI/4,0],[1,1,.8]),it(je(new Pn(.35,3),3811866),[0,.35,.58],[0,0,Math.PI/2-Math.PI/2],[1,1.2,1]),We(.03,.03,.5,V.woodD,[0,2,0]),it(je(new Mn(.35,.22),V.blue),[.18,2.1,0])])}if(i==="wagon"){const e=(t,n)=>ai(.38,.06,V.woodD,[t,.4,n],[0,Math.PI/2,0]);return Ct([Xe(1.4,.15,2.6,V.wood,[0,.55,0]),Xe(.1,.4,2.6,V.woodD,[-.7,.8,0]),Xe(.1,.4,2.6,V.woodD,[.7,.8,0]),e(-.78,-.85),e(.78,-.85),e(-.78,.85),e(.78,.85),Xe(.8,.5,.7,V.woodL,[0,.95,-.6]),Xe(.82,.08,.72,V.gold,[0,1.22,-.6]),Fe(.3,14731408,[.1,.9,.5]),We(.05,.05,1.2,V.woodD,[0,.5,1.8],[Math.PI/2,0,0])])}if(i==="campfire"){const e=[];for(let t=0;t<9;t++){const n=t/9*Math.PI*2;e.push(Fe(.13,t%2?V.stone1:V.stone2,[Math.cos(n)*.5,.06,Math.sin(n)*.5],[1,.7,1],10))}return e.push(We(.07,.07,.8,V.bark,[0,.12,0],[0,.6,Math.PI/2]),We(.07,.07,.8,V.bark,[0,.15,0],[0,-.6,Math.PI/2])),Ct(e)}if(i==="flame")return Ct([vt(.25,.6,16742944,[0,.35,0],[0,0,0],10),vt(.15,.45,16764992,[0,.33,.02],[0,0,0],10)]);if(i==="chest")return Ct([Xe(.9,.5,.6,V.woodD,[0,.25,0]),it(je(new yi(.3,.3,.9,16,1,!1,0,Math.PI),V.wood),[0,.5,0],[0,0,Math.PI/2]),Xe(.08,.85,.64,V.gold,[-.35,.42,0]),Xe(.08,.85,.64,V.gold,[.35,.42,0]),Xe(.14,.16,.06,V.gold,[0,.45,.31])]);if(i==="fence")return Ct([We(.06,.06,.9,V.woodD,[-.9,.45,0]),We(.06,.06,.9,V.woodD,[.9,.45,0]),Xe(1.9,.1,.06,V.wood,[0,.35,0]),Xe(1.9,.1,.06,V.wood,[0,.7,0])]);if(i==="stump")return Ct([We(.3,.36,.4,V.bark,[0,.2,0]),it(je(new Pn(.3,16),V.woodL),[0,.401,0],[-Math.PI/2,0,0])]);if(i==="torch")return Ct([We(.04,.05,1.3,V.woodD,[0,.65,0]),We(.09,.06,.12,V.steelD,[0,1.32,0])]);if(i==="pillory")return Ct([Xe(.14,1.5,.14,V.woodD,[-.7,.75,0]),Xe(.14,1.5,.14,V.woodD,[.7,.75,0]),Xe(1.7,.25,.18,V.wood,[0,1.3,0])]);if(i==="banner")return Ct([We(.04,.05,2.8,V.woodD,[0,1.4,0]),Xe(.7,1,.04,V.blue,[.38,2.15,0]),Fe(.12,V.gold,[.38,2.2,.04],[1,1,.3])]);if(i==="wall"){const e=[];for(let t=0;t<4;t++)for(let n=0;n<3;n++)e.push(Xe(.66,.6,.7,(n+t)%3?V.stone1:V.stone2,[n*.68-.68+t%2*.2,.3+t*.62,0],[0,0,0],.08));for(let t=0;t<3;t++)t%2===0&&e.push(Xe(.5,.4,.7,V.stone3,[t*.68-.68,2.7,0],[0,0,0],.08));return Ct(e)}return Ct(i==="tower"?[We(1,1.1,4.4,V.stone1,[0,2.2,0],[0,0,0],18),We(1.2,1.2,.35,V.stone3,[0,4.5,0],[0,0,0],18),vt(1.25,1.6,3824296,[0,5.5,0],[0,0,0],18),We(.03,.03,.8,V.woodD,[0,6.6,0]),it(je(new Mn(.5,.3),V.red),[.25,6.85,0])]:[Fe(.1,16711935,[0,0,0])])}function Ng(){return Ct([Xe(.5,2.3,.6,V.stone1,[-1.05,1.15,0],[0,0,0],.08),Xe(.5,2.3,.6,V.stone1,[1.05,1.15,0],[0,0,0],.08),it(je(new Lr(1.05,.25,8,20,Math.PI),V.stone3),[0,2.25,0]),Xe(.36,.36,.65,V.gold,[0,3.35,0],[0,0,Math.PI/4],.05)])}function Fg(){const i=[];for(let e=-3;e<=3;e++)i.push(We(.04,.04,2.6,V.steelD,[e*.28,1.3,0],[0,0,0],6));return i.push(Xe(2,.08,.08,V.steelD,[0,.8,0]),Xe(2,.08,.08,V.steelD,[0,1.9,0])),Ct(i)}function zg(i,e){const t=[],n={herb:5941311,smith:6975098,tavern:13127738,market:3832528,chapel:9067208,hall:14196800}[i]||13127738;if(e<=0)return t.push(Xe(1.6,.5,.25,V.stone2,[0,.25,-.7],[0,0,0],.06),Xe(.25,.8,1.2,V.stone1,[-.8,.4,-.1],[0,0,.1],.06),Xe(.7,.3,.25,V.stone2,[.6,.15,-.7],[0,0,0],.06)),t.push(We(.05,.05,1.2,V.woodD,[.6,.6,.4],[0,0,.4]),it(je(new Mn(1.2,.9),V.canvas),[.2,.7,.2],[-.6,.2,.2])),Ct(t);const r=1.5+e*.35,s=1.3+e*.25,a=1+e*.3;if(t.push(Xe(r+.2,.25,s+.2,V.stone2,[0,.12,0],[0,0,0],.08)),t.push(Xe(r,a,s,e>=2?15918276:V.woodL,[0,.25+a/2,0],[0,0,0],.06)),e>=2)for(const f of[-r/2+.06,r/2-.06])t.push(Xe(.12,a,s+.04,V.woodD,[f,.25+a/2,0]));t.push(Xe(.42,.7,.08,V.woodD,[0,.6,s/2+.02],[0,0,0],.04),Fe(.035,V.gold,[.12,.6,s/2+.07])),t.push(Xe(.34,.3,.06,16765802,[-r/2+.38,.25+a*.62,s/2+.01]),Xe(.34,.3,.06,16765802,[r/2-.38,.25+a*.62,s/2+.01]));const o=new yi(0,(s/2+.3)*1.18,r+.45,4,1);if(t.push(it(je(o,n,{gradColor:new Ye(n).multiplyScalar(1.3).getHex()}),[0,.25+a+.42,0],[0,0,Math.PI/2],[1,1,1])),e>=2&&t.push(Xe(.28,.7,.28,V.stone1,[r/3,.25+a+.65,-s/5])),i==="smith"&&t.push(Xe(.5,.35,.3,V.darkSteel,[r/2+.45,.35,.3]),Xe(.7,.12,.25,V.darkSteel,[r/2+.45,.58,.3])),i==="tavern"&&t.push(We(.02,.02,.5,V.woodD,[-r/2-.25,.25+a*.8,s/2],[0,0,Math.PI/2]),Xe(.35,.28,.04,V.woodL,[-r/2-.42,.25+a*.65,s/2]),We(.3,.3,.5,V.wood,[r/2+.35,.3,.4],[Math.PI/2,0,0])),i==="herb")for(let f=0;f<6;f++)t.push(Fe(.14,f%2?5941311:9099354,[-r/2-.25+f%3*.25,.14,s/2+.25+Math.floor(f/3)*.25],[1,.8,1],10));return i==="market"&&t.push(it(je(new Qi(.9,.5,4),15786176,{gradColor:V.red}),[r/2+.75,1.3,.4],[0,Math.PI/4,0]),We(.04,.04,1.1,V.woodD,[r/2+.75,.55,.4]),Xe(.9,.3,.6,V.wood,[r/2+.75,.4,.4]),Fe(.12,V.red,[r/2+.6,.6,.4]),Fe(.12,V.gold,[r/2+.85,.6,.45])),i==="chapel"&&t.push(Xe(.6,1.2+e*.3,.6,15918276,[0,.25+a+.4+e*.15,-s/2+.3]),vt(.48,.8,n,[0,.25+a+1.45+e*.3,-s/2+.3],[0,Math.PI/4,0],4),Fe(.1,V.gold,[0,.25+a+.9+e*.2,-s/2+.62])),i==="hall"&&t.push(We(.03,.03,1.2,V.woodD,[0,.25+a+1.2,0]),it(je(new Mn(.6,.38),V.robin),[.3,.25+a+1.6,0])),e>=3&&t.push(Xe(.6,.06,.4,V.gold,[0,.25+a+.02,s/2+.05])),Ct(t)}const Wn=22,wn=28,Ac={fight:{icon:"⚔️",name:"Kampf",color:"#e8e0d0"},elite:{icon:"💀",name:"Elite",color:"#ff7a5a"},treasure:{icon:"🗝️",name:"Schatz",color:"#ffd04a"},camp:{icon:"🔥",name:"Rast",color:"#ffae5a"},merchant:{icon:"🪙",name:"Händler",color:"#7fe0a0"},rescue:{icon:"⛓️",name:"Befreiung",color:"#9fd0ff"},boss:{icon:"👑",name:"Gisborne",color:"#ff4a4a"}};function Og(i){return i>=7?"castle":i>=4?"road":"forest"}const Rc={};function Bo(i,e){return Rc[i]||(Rc[i]=e())}function $a(i,e){return Math.sin(i*.37+e*.13)*.5+Math.sin(i*.11-e*.29+1.3)*.5}function Bg(i,e,t,n){const r=n.floor,s=n.path,a=Wn+36,o=wn+44,f=new Mn(a,o,92,112);f.rotateX(-Math.PI/2);const l=f.attributes.position,p=new Float32Array(l.count*3),m=new Ye,u=new Ye,h=(y,_)=>{let x=9;for(const E of t){const I=E.x1-E.x0,w=E.z1-E.z0,C=I*I+w*w||1;let R=((y-E.x0)*I+(_-E.z0)*w)/C;R=Math.max(0,Math.min(1,R)),x=Math.min(x,Math.hypot(y-(E.x0+R*I),_-(E.z0+R*w))-E.w-$a(y*2,_*2)*.25)}return x};for(let y=0;y<l.count;y++){const _=l.getX(y),x=l.getZ(y),E=$a(_,x)*.6+$a(_*2.7+3,x*2.3)*.4,I=Math.abs(_)<Wn/2-.6&&Math.abs(x)<wn/2-.6;if(i==="castle"&&I){const C=Math.floor(_/1.2+100),R=Math.floor(x/1.2+100);m.set((C+R)%2?11843778:10659506),m.multiplyScalar(.94+(C*7+R*13)%5*.02),n.snow&&E>.2&&m.lerp(u.set(16777215),.6)}else m.set(r[1]).lerp(u.set(r[0]),.5+E*.5),E>.55&&m.lerp(u.set(r[2]),(E-.55)*2),E<-.45&&m.lerp(u.set(r[3]),(-.45-E)*2);const w=h(_,x);w<.5&&m.lerp(u.set(s[1]).lerp(new Ye(s[2]),.5+E*.5),Math.min(1,(.5-w)*1.6)),I||l.setY(y,Math.max(0,(Math.abs(_)-Wn/2)*.04+(Math.abs(x)-wn/2)*.03)*(.5+E*.5)),p[y*3]=m.r,p[y*3+1]=m.g,p[y*3+2]=m.b}f.setAttribute("color",new Cn(p,3)),f.deleteAttribute("uv"),f.computeVertexNormals();const M=new bt(f,Jt);return M.receiveShadow=!0,M}class kg{constructor(){this.items=new Map}add(e,t,n,r,s,a=0,o=1,f=!0){this.items.has(e)||this.items.set(e,{geo:Bo(e,t),list:[],shadow:f}),this.items.get(e).list.push([n,r,s,a,o])}build(e){const t=new Pt,n=new Ei,r=new Fn,s=new H,a=new H;for(const[o,f]of this.items){const l=new Vi(f.geo,Jt,f.list.length);f.list.forEach(([p,m,u,h,M],y)=>{r.set(0,h,0),n.setFromEuler(r),s.set(p,m,u),a.set(M,M,M),t.compose(s,n,a),l.setMatrixAt(y,t)}),l.castShadow=f.shadow,l.receiveShadow=!0,l.name=o,e.add(l)}}}function Cc(i,e,t,n,r={}){const s=ii(t),a=n.id,o=Og(e),f=new Rn,l=[],p=[],m=[],u=[],h=new kg,M=Wn,y=wn,_={x:0,z:y/2-2},x=i==="boss"?0:e>=9?1:2+(s()<.35?1:0),E=[];for(let T=0;T<x;T++)E.push({x:(T-(x-1)/2)*7,z:-y/2+.6});const I=E.map(T=>({x0:_.x,z0:y/2+3,x1:T.x,z1:T.z-2,w:o==="road"?1.6:.9}));o==="road"&&I.push({x0:-M/2-3,z0:(s()-.5)*6,x1:M/2+3,z1:(s()-.5)*6,w:1.8}),i==="boss"&&I.push({x0:0,z0:y/2+3,x1:0,z1:-y/2,w:2.5}),f.add(Bg(o,s,I,n));const w=[{x:_.x,z:_.z,r:2.6},...E.map(T=>({x:T.x,z:T.z+1.2,r:2.4}))],C=(T,L,B)=>Math.abs(T)<M/2-B&&Math.abs(L)<y/2-B&&w.every(k=>Math.hypot(k.x-T,k.z-L)>k.r+B),R=(T,L,B)=>w.push({x:T,z:L,r:B}),U=(T,L=-y/2+2,B=y/2-2,k=60)=>{for(let D=0;D<k;D++){const q=(s()-.5)*(M-2*T-1),z=L+s()*(B-L);if(C(q,z,T))return{x:q,z}}return null},b=o==="forest"?["oak","autumn","pine"]:o==="road"?["autumn","oak","pine"]:["pine","oak"],P=T=>`tree_${T}_${Math.floor(s()*2)}_${a}`,O=T=>()=>{const[,L,B]=T.split("_");return Lg(L,L.length*31+ +B*97|0,n)};if(o==="castle"){for(let T=-M/2-1;T<M/2+1;T+=2)E.some(B=>Math.abs(B.x-T-1)<1.6)||h.add("wall",()=>Qt("wall"),T,0,-y/2-.2,0,1);for(let T=-y/2;T<y/2;T+=2)h.add("wall",()=>Qt("wall"),-M/2-.4,0,T,-Math.PI/2,1),h.add("wall",()=>Qt("wall"),M/2+.4,0,T+2,Math.PI/2,1);for(const[T,L]of[[-M/2,-y/2],[M/2,-y/2],[-M/2,y/2-2],[M/2,y/2-2]])h.add("tower",()=>Qt("tower"),T,0,L,0,1);for(let T=0;T<14;T++){const L=`sbush_${T%3}_${a}`;h.add(L,()=>Os(T%3*13+5,!1,n),(s()-.5)*(M+8),0,y/2+1+s()*3,s()*6,1.2)}}else{const T=[];for(let L=-M/2-1;L<=M/2+1;L+=1.6)T.push([L,-y/2-.8-s()*1.5]),T.push([L,y/2+.8+s()*1.5]),T.push([L+.8,-y/2-3-s()*2]);for(let L=-y/2;L<=y/2;L+=1.6)T.push([-M/2-.8-s()*1.5,L]),T.push([M/2+.8+s()*1.5,L]),T.push([-M/2-3.2-s()*2,L+.8]),T.push([M/2+3.2+s()*2,L+.8]);for(let L=-M/2-10;L<=M/2+10;L+=2.3)for(let B=-y/2-9;B<=y/2+13;B+=2.3)Math.abs(L)<M/2+3.2&&B>-y/2-3.5&&B<y/2+3.2||T.push([L+(s()-.5)*1.4,B+(s()-.5)*1.4]);for(const[L,B]of T){if(E.some(D=>Math.abs(D.x-L)<2.2&&B<0)||Math.abs(L)<2.2&&B>0||o==="road"&&I[I.length-1]&&Math.abs(B-(I[I.length-1].z0+I[I.length-1].z1)/2)<1.8&&Math.abs(L)>M/2)continue;if(B>y/2-1){const D=`sbush_${Math.floor(s()*3)}_${a}`;h.add(D,()=>Os(+D.split("_")[1]*13+5,!1,n),L,0,B,s()*6,1.1+s()*.5);continue}const k=P(b[Math.floor(s()*b.length)]);h.add(k,O(k),L,0,B,s()*6,.9+s()*.4)}}l.push({kind:"box",x0:-M/2-5,z0:-y/2-5,x1:-M/2,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:M/2,z0:-y/2-5,x1:M/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-M/2-5,z0:y/2,x1:M/2+5,z1:y/2+5,arrows:!0}),l.push({kind:"box",x0:-M/2-5,z0:-y/2-5,x1:M/2+5,z1:-y/2,arrows:!0,gateWall:!0});for(const T of E){const L=new bt(Bo("gate",()=>Ng()),Jt);L.castShadow=!0,L.receiveShadow=!0,L.position.set(T.x,0,T.z-.4),f.add(L);const B=new bt(Bo("bars",()=>Fg()),Jt);B.position.set(T.x,0,T.z-.4),f.add(B),T.bars=B,T.mesh=L}const $=i==="boss"?6:9+Math.floor(s()*5);for(let T=0;T<$;T++){const L=s();if(o==="castle"&&L<.35){const B=U(.8);if(!B)continue;R(B.x,B.z,1.2);const k=s()<.5?"crate":"barrel";h.add(k,()=>Qt(k),B.x,0,B.z,s()*6,1),l.push({kind:"circle",x:B.x,z:B.z,r:.5,arrows:!0})}else if(L<.4){const B=U(.9);if(!B)continue;R(B.x,B.z,1.4);const k=P(b[Math.floor(s()*b.length)]);h.add(k,O(k),B.x,0,B.z,s()*6,.85+s()*.3),l.push({kind:"circle",x:B.x,z:B.z,r:.45,arrows:!0})}else if(L<.62){const B=s()<.4,k=U(B?1.1:.7);if(!k)continue;R(k.x,k.z,B?1.6:1.1);const D=Math.floor(s()*2),q=`rock_${B?1:0}_${D}_${a}`;h.add(q,()=>Dg(B?11+D:7+D*5,B,!!n.snow),k.x,0,k.z,s()*6,1),l.push({kind:"circle",x:k.x,z:k.z,r:B?.85:.5,arrows:!0})}else if(L<.74){const B=U(1.4);if(!B)continue;R(B.x,B.z,1.6);const k=s()<.5?0:Math.PI/2;h.add("log",()=>Ig(),B.x,0,B.z,k,1);const D=k?.35:1.25,q=k?1.25:.35;l.push({kind:"box",x0:B.x-D,z0:B.z-q,x1:B.x+D,z1:B.z+q,arrows:!1,low:!0})}else{const B=U(1);if(!B)continue;R(B.x,B.z,1.3),h.add(`bush_${T%2}_${a}`,()=>Os(T%2?21:37,!0,n),B.x,0,B.z,s()*6,1),p.push({x:B.x,z:B.z,r:1})}}for(let T=0;T<3&&i!=="boss";T++){const L=U(1,-2,y/2-4);L&&(R(L.x,L.z,1.3),h.add(`bush_${T%2}_${a}`,()=>Os(T%2?21:37,!0,n),L.x,0,L.z,s()*6,1),p.push({x:L.x,z:L.z,r:1}))}if(o==="road"){for(let L=0;L<2;L++){const B=U(1.6,-y/2+4,4);B&&(R(B.x,B.z,2.2),h.add("tent",()=>Qt("tent"),B.x,0,B.z,(s()-.5)*.6,1),l.push({kind:"box",x0:B.x-1.3,z0:B.z-1,x1:B.x+1.3,z1:B.z+1,arrows:!0}))}const T=U(1.8,-y/2+4,2);T&&(R(T.x,T.z,2.2),h.add("wagon",()=>Qt("wagon"),T.x,0,T.z,Math.PI/2,1),l.push({kind:"box",x0:T.x-1.5,z0:T.z-.85,x1:T.x+1.5,z1:T.z+.85,arrows:!0}))}const N=o==="castle"?n.snow?["snowpile","pebbles"]:["pebbles","tuft"]:n.decor;for(let T=0;T<34;T++){const L=N[Math.floor(s()*N.length)],B=`decor_${L}_${T%3}`;L==="tuft"&&n.snow||h.add(B,()=>Ug(L,T%3+5),(s()-.5)*M,0,(s()-.5)*y,s()*6,1,!1)}if(o==="castle")for(let T=0;T<4;T++){const L=(T%2?1:-1)*(M/2-1.2),B=(T<2?-1:1)*y/4;h.add("banner",()=>Qt("banner"),L,0,B,0,1)}const G=[];if(i==="camp"){R(0,0,3),h.add("campfire",()=>Qt("campfire"),0,0,0,0,1),u.push({kind:"campfire",x:0,z:0});for(const[T,L]of[[-1.6,.8],[1.5,-.9]])h.add("stump",()=>Qt("stump"),T,0,L,0,1)}else if(i==="treasure")R(0,-2,2.5),u.push({kind:"chest",x:0,z:-2});else if(i==="merchant"){R(0,-3,4),h.add("tent",()=>Qt("tent"),0,0,-6,0,1),l.push({kind:"box",x0:-1.3,z0:-7,x1:1.3,z1:-5,arrows:!0});for(let T=0;T<3;T++)u.push({kind:"pedestal",x:(T-1)*2.6,z:-2.5,slot:T})}else if(i==="rescue"){const T={x:(s()-.5)*6,z:-y/2+6};R(T.x,T.z,2.5),h.add("pillory",()=>Qt("pillory"),T.x,0,T.z,0,1),u.push({kind:"prisoner",x:T.x,z:T.z+.5,companion:r.prisoner||null})}if(["fight","elite","rescue","treasure"].includes(i)){const T=e+n.diff*2.5;let L=(i==="treasure"?1.5:3)+T*1.1+(i==="elite"?4+T*.4:0);const k=[{k:"guard",c:1,min:1},{k:"crossbow",c:1.3,min:1},{k:"hound",c:.8,min:2},{k:"knight",c:2.6,min:4}].filter(z=>T>=z.min&&n.roster.includes(z.k)),D=o==="castle"?0:1+(s()<.4?1:0);for(let z=0;z<D;z++){const ne=U(2,-y/2+3,-1);if(!ne)continue;R(ne.x,ne.z,2.6),h.add("campfire",()=>Qt("campfire"),ne.x,0,ne.z,0,1),G.push(ne);const me=2+Math.floor(s()*2);for(let Ce=0;Ce<me&&L>0;Ce++){const at=Ce/me*Math.PI*2+s(),rt=k[Math.floor(s()*Math.min(k.length,2))];m.push({kind:rt.k,x:ne.x+Math.cos(at)*1.4,z:ne.z+Math.sin(at)*1.4,mode:s()<.45?"sleep":"idle",face:Math.atan2(-Math.cos(at),-Math.sin(at))}),L-=rt.c}}i==="elite"&&(m.push({kind:"knight",x:0,z:-y/2+5,mode:"idle",face:0,elite:!0}),L-=3);let q=0;for(;L>0&&q++<30;){const z=k[Math.floor(s()*k.length)],ne=U(.6,-y/2+2.5,3);if(!ne)break;const me=s()<.45,Ce={kind:z.k,x:ne.x,z:ne.z,mode:me?"patrol":"idle",face:(s()-.5)*2.4};if(me){const at=U(.6,-y/2+2.5,4);Ce.path=[{x:ne.x,z:ne.z},at||{x:-ne.x,z:ne.z}]}z.k==="hound"&&(Ce.mode="patrol",Ce.path=Ce.path||[{x:ne.x,z:ne.z},{x:ne.x+3,z:ne.z}]),m.push(Ce),L-=z.c}}return i==="boss"&&m.push({kind:"boss",boss:n.boss,x:0,z:-y/2+6,mode:"boss",face:0}),h.build(f),{type:i,depth:e,biome:o,group:f,colliders:l,bushes:p,spawns:m,special:u,gates:E,entry:_,camps:G}}const Hn=[{id:"spring",name:"Sherwood im Frühling",short:"Frühling",icon:"🌸",diff:0,boss:"warden",roster:["guard","crossbow","hound"],weather:"petals",sky:12576511,fog:14217471,sun:16774368,hemiSky:15267583,hemiGround:6986314,floor:[8376146,7126086,9624674,5941311],path:[12753512,11568212,13675128],leaves:[[5814344,8049242,4168250],[16169168,16767208,15241400]],pine:[3834967,4889188],decor:["flowers","flowers","tuft","tuft","mushroom"]},{id:"summer",name:"Königsstrasse im Sommer",short:"Sommer",icon:"☀️",diff:1,boss:"taxman",roster:["guard","crossbow","hound","knight"],weather:"pollen",sky:10475775,fog:15267032,sun:16773320,hemiSky:15792383,hemiGround:8034874,floor:[9095242,10277974,8042558,12109914],path:[13938810,12753512,14729354],leaves:[[4168250,5419075,3112755],[4890688,6470732,3050038]],pine:[3042890,3834967],decor:["tuft","wheat","wheat","flowers"]},{id:"autumn",name:"Herbstwald von Gisborne",short:"Herbst",icon:"🍂",diff:2,boss:"gisborne",roster:["guard","crossbow","hound","knight"],weather:"leaves",sky:15911056,fog:15782048,sun:16767136,hemiSky:16769208,hemiGround:8018474,floor:[10135626,9083454,12099658,13141578],path:[11568212,10253126,12751968],leaves:[[14715434,15905850,13127722],[14180394,15765552,11024930]],pine:[3042890,3832400],decor:["leafpile","leafpile","mushroom","tuft"]},{id:"winter",name:"Nottingham im Winter",short:"Winter",icon:"❄️",diff:3,boss:"sheriff",roster:["guard","crossbow","hound","knight"],weather:"snow",sky:13162732,fog:14674164,sun:15397631,hemiSky:15791871,hemiGround:9083048,floor:[15922938,15002868,16777215,14213870],path:[12109012,11056324,13161696],leaves:[[16054524,14543090,16777215],[15266040,16777215,13622506]],pine:[3038794,3829336],decor:["snowpile","pebbles","icicle"],snow:!0}],Rt={common:0,rare:1,epic:2,legendary:3},Gg=[{name:"Gewöhnlich",color:"#cfd8dc"},{name:"Selten",color:"#4fc3ff"},{name:"Episch",color:"#c58bff"},{name:"Legendär",color:"#ffb52e"}],Yi=[{id:"training",name:"Übungsbogen",r:Rt.common,cost:0,wood:11039807,trail:16769184,desc:"Solide und ehrlich.",mod:()=>{}},{id:"short",name:"Kurzbogen",r:Rt.common,cost:40,wood:13144152,trail:16773312,desc:"Schneller schiessen, etwas weniger Schaden.",mod:i=>{i.fireInterval*=.78,i.dmg*=.85}},{id:"long",name:"Langbogen",r:Rt.common,cost:50,wood:8804654,trail:16769184,desc:"+40% Schaden und Reichweite, langsamer.",mod:i=>{i.dmg*=1.4,i.fireInterval*=1.25,i.range*=1.3}},{id:"yew",name:"Eibenbogen",r:Rt.common,cost:50,wood:8010274,trail:16765088,desc:"+10% kritische Treffer.",mod:i=>{i.crit+=.1}},{id:"hunter",name:"Jagdbogen",r:Rt.common,cost:60,wood:7030320,trail:16773328,desc:"Pfeile durchbohren 1 Gegner.",mod:i=>{i.pierce+=1}},{id:"willow",name:"Weidenbogen",r:Rt.common,cost:60,wood:12099680,trail:14745552,desc:"Schneller laufen und rollen.",mod:i=>{i.moveSpeed*=1.1,i.rollCd*=.85}},{id:"gold",name:"Goldbogen",r:Rt.common,cost:70,wood:15909952,trail:16769120,desc:"+60% Gold.",mod:i=>{i.goldMul+=.6}},{id:"twin",name:"Zwillingsbogen",r:Rt.rare,cost:110,wood:10119738,trail:16771232,desc:"2 Pfeile pro Schuss, je 80% Schaden.",mod:i=>{i.multishot+=1,i.dmg*=.8}},{id:"fan",name:"Fächerbogen",r:Rt.rare,cost:120,wood:11041354,trail:16774344,desc:"3 Pfeile im breiten Fächer, je 70% Schaden.",mod:i=>{i.multishot+=2,i.spread*=1.5,i.dmg*=.7}},{id:"flame",name:"Flammenbogen",r:Rt.rare,cost:120,wood:12073506,trail:16747066,desc:"Treffer entzünden.",mod:i=>{i.fire+=1}},{id:"frost",name:"Frostbogen",r:Rt.rare,cost:120,wood:9095408,trail:11069695,desc:"Treffer verlangsamen.",mod:i=>{i.frost+=1}},{id:"venom",name:"Giftbogen",r:Rt.rare,cost:120,wood:5933626,trail:10157930,desc:"Treffer vergiften.",mod:i=>{i.poison+=1}},{id:"storm",name:"Sturmbogen",r:Rt.rare,cost:140,wood:6978202,trail:13162751,desc:"Pfeile springen zu 1 weiteren Gegner.",mod:i=>{i.ricochet+=1}},{id:"thunder",name:"Donnerbogen",r:Rt.rare,cost:140,wood:5921386,trail:16771178,desc:"Treffer explodieren klein.",mod:i=>{i.blast+=1}},{id:"fairy",name:"Feenbogen",r:Rt.rare,cost:140,wood:15247584,trail:16759032,desc:"Pfeile suchen leicht ihr Ziel.",mod:i=>{i.homing+=1}},{id:"hummingbird",name:"Kolibribogen",r:Rt.rare,cost:150,wood:3848346,trail:9109464,desc:"Doppelt so schnell, 60% Schaden.",mod:i=>{i.fireInterval*=.55,i.dmg*=.62}},{id:"turn",name:"Wendebogen",r:Rt.rare,cost:130,wood:9071178,trail:16769200,desc:"Schiesst auch nach hinten.",mod:i=>{i.backShot+=1}},{id:"shadow",name:"Schattenbogen",r:Rt.epic,cost:220,wood:3813448,trail:10514687,desc:"Hinterhalt x5, Schattenrolle.",mod:i=>{i.sneakMul+=2,i.shadowRoll+=1}},{id:"blood",name:"Blutbogen",r:Rt.epic,cost:220,wood:9050666,trail:16730730,desc:"Alle 10 Kills ein Herz.",mod:i=>{i.killHeal+=1}},{id:"ballista",name:"Riesenbogen",r:Rt.epic,cost:240,wood:5913122,trail:16767136,desc:"Riesige Pfeile: x2.2 Schaden, durchbohren 2, langsam.",mod:i=>{i.dmg*=2.2,i.fireInterval*=1.7,i.pierce+=2,i.arrowScale=1.8}},{id:"moon",name:"Mondbogen",r:Rt.epic,cost:240,wood:13160688,trail:14739711,desc:"+15% Krit, Krits x3.",mod:i=>{i.crit+=.15,i.critMul+=1}},{id:"sun",name:"Sonnenbogen",r:Rt.epic,cost:260,wood:16758842,trail:16764992,desc:"Brennende Explosionen.",mod:i=>{i.fire+=1,i.blast+=1}},{id:"crystal",name:"Eiskristallbogen",r:Rt.epic,cost:260,wood:11067647,trail:14219519,desc:"Starker Frost, durchbohrt 1.",mod:i=>{i.frost+=2,i.pierce+=1}},{id:"thorn",name:"Dornenbogen",r:Rt.epic,cost:240,wood:4876842,trail:12124026,desc:"2 Giftpfeile pro Schuss.",mod:i=>{i.poison+=1,i.multishot+=1}},{id:"lucky",name:"Glücksbogen",r:Rt.epic,cost:220,wood:3844170,trail:9109386,desc:"Seltene Segen häufiger, +5% Krit.",mod:i=>{i.luck+=2,i.crit+=.05}},{id:"lake",name:"Bogen vom See",r:Rt.legendary,cost:420,wood:3836616,trail:8050943,desc:"Pfeile springen 2x und suchen ihr Ziel.",mod:i=>{i.ricochet+=2,i.homing+=1}},{id:"dragon",name:"Drachenbogen",r:Rt.legendary,cost:450,wood:11020826,trail:16738858,desc:"Feuer, Explosion, +20% Schaden.",mod:i=>{i.fire+=2,i.blast+=1,i.dmg*=1.2}},{id:"king",name:"Königsbogen",r:Rt.legendary,cost:450,wood:15909952,trail:16773258,desc:"+30% Schaden, 2 Pfeile, +10% Krit.",mod:i=>{i.dmg*=1.3,i.multishot+=1,i.crit+=.1}},{id:"heart",name:"Herz von Sherwood",r:Rt.legendary,cost:400,wood:3115578,trail:9109402,desc:"+2 Herzen, heilt nach jedem Raum.",mod:i=>{i.maxHp+=2,i.healOnClear+=1}},{id:"master",name:"Robins Meisterbogen",r:Rt.legendary,cost:0,unlock:"winter",wood:3107878,trail:16773280,desc:"Nur für Helden: alles ein bisschen besser.",mod:i=>{i.dmg*=1.5,i.multishot+=1,i.pierce+=1,i.homing+=1}}],Ii=[{id:"john",name:"Little John",icon:"🪵",desc:"Schlägt mit dem Stab zu und wirft Gegner zurück.",unlock:"start",cost:0},{id:"marian",name:"Prinzessin Marian",icon:"👑",desc:"Schiesst gezielt und markiert Gegner (+30% Schaden).",unlock:"rescue",cost:150},{id:"hamster",name:"Hugo der Hamster",icon:"🐹",desc:"War einmal ein Drache. Speit immer noch Feuer!",unlock:"rescue",cost:180},{id:"tuck",name:"Bruder Tuck",icon:"🍺",desc:"Heilt dich langsam und nach jedem Raum.",unlock:"rescue",cost:140},{id:"will",name:"Will Scarlet",icon:"🗡️",desc:"Wirft Messer auf die nächsten Gegner.",unlock:"rescue",cost:120},{id:"alan",name:"Alan-a-Dale",icon:"🪕",desc:"Spielt die Laute: du schiesst schneller, Gegner werden langsamer.",unlock:"rescue",cost:160},{id:"much",name:"Much der Müllerssohn",icon:"🌾",desc:"Sammelt Gold ein und findet mehr davon.",unlock:"rescue",cost:100},{id:"wolf",name:"Grauzahn",icon:"🐺",desc:"Treuer Wolf: schnell, beisst und lenkt ab.",unlock:"rescue",cost:160}],Pc={warden:{name:"Wildhüter Grimwald",hp:70,speed:2.8,attacks:["combo","spear","summonHounds","dash"],scale:1.5},taxman:{name:"Steuereintreiber Fettwanst",hp:95,speed:2.1,attacks:["coinbombs","combo","summonGuards","volley"],scale:1.7},gisborne:{name:"Sir Guy von Gisborne",hp:130,speed:2.9,attacks:["combo","dash","volley","summonGuards"],scale:1.7},sheriff:{name:"Der Sheriff von Nottingham",hp:170,speed:2.6,attacks:["volley","coinbombs","dash","summonKnights","combo"],scale:1.6}},ko={common:{name:"Gewöhnlich",color:"#cfd8dc",weight:70},rare:{name:"Selten",color:"#4fc3ff",weight:25},legendary:{name:"Legendär",color:"#ffb52e",weight:5}},Hg=()=>({dmg:1,fireInterval:.32,arrowSpeed:19,range:.62,multishot:0,spread:.16,pierce:0,ricochet:0,fire:0,frost:0,poison:0,blast:0,crit:.05,critMul:2,homing:0,backShot:0,arrowRain:0,arrowScale:1,shadowRoll:0,moveSpeed:5.2,rollCd:.9,maxHp:5,healOnClear:0,killHeal:0,goldMul:1,magnet:1.6,smokeCd:14,smokeDmg:0,sneakMul:3,thorns:0,luck:0,compLevel:1,heartDrop:.07,execute:0,firstShot:0,spark:0,rollNova:0,bushHeal:0,momentum:0,shield:0,detectMul:1,bounty:0,overdraw:0,revive:0,smokeRoll:0,frenzy:0}),ct=(i,e,t,n,r,s,a)=>({id:i,name:e,icon:t,rarity:n,max:r,desc:s,apply:a}),oa=[ct("split","Splitterpfeil","🏹","common",4,i=>`+${i} Pfeil${i>1?"e":""} im Fächer`,(i,e)=>{i.multishot+=e}),ct("sharp","Scharfe Spitzen","🗡️","common",5,i=>`+${25*i}% Schaden`,(i,e)=>{i.dmg*=1+.25*e}),ct("quick","Schnellzug","⚡","common",5,i=>`${18*i}% schneller schiessen`,(i,e)=>{i.fireInterval*=Math.pow(.82,e)}),ct("pierce","Durchschuss","➶","common",3,i=>`Pfeile durchbohren ${i} Gegner`,(i,e)=>{i.pierce+=e}),ct("range","Weitschuss","🎯","common",3,i=>`+${20*i}% Reichweite und Pfeiltempo`,(i,e)=>{i.range*=1+.2*e,i.arrowSpeed*=1+.1*e}),ct("luck","Glücksfeder","🍀","common",3,i=>`+${8*i}% kritische Treffer`,(i,e)=>{i.crit+=.08*e}),ct("giant","Riesenpfeile","🪵","common",2,i=>`Grössere Pfeile, +${20*i}% Schaden`,(i,e)=>{i.arrowScale*=1+.35*e,i.dmg*=1+.2*e}),ct("first","Erster Pfeil","1️⃣","common",2,i=>`Erster Schuss im Raum: x${2+i} Schaden`,(i,e)=>{i.firstShot+=e}),ct("fire","Feuerpfeile","🔥","rare",3,i=>`Treffer entzünden (${i+1} Schaden/s)`,(i,e)=>{i.fire+=e}),ct("frost","Eispfeile","❄️","rare",3,i=>`Treffer verlangsamen um ${25+15*i}%`,(i,e)=>{i.frost+=e}),ct("poison","Giftpfeile","☠️","rare",3,i=>`Gift stapelt sich (${i} pro Treffer)`,(i,e)=>{i.poison+=e}),ct("ricochet","Abpraller","↯","rare",3,i=>`Pfeile springen zu ${i} weiteren Gegner${i>1?"n":""}`,(i,e)=>{i.ricochet+=e}),ct("blast","Sprengspitzen","💥","rare",3,i=>`Treffer explodieren (Radius ${(1+.4*i).toFixed(1)} m)`,(i,e)=>{i.blast+=e}),ct("hawk","Falkenauge","🦅","rare",2,i=>i>1?"Pfeile suchen stark ihr Ziel":"Pfeile suchen leicht ihr Ziel",(i,e)=>{i.homing+=e}),ct("back","Rückendeckung","🔙","rare",2,i=>`Schiesst auch ${i} Pfeil${i>1?"e":""} nach hinten`,(i,e)=>{i.backShot+=e}),ct("overdraw","Volle Spannung","🎻","rare",2,i=>`Je weiter der Pfeil fliegt, desto härter (bis +${60*i}%)`,(i,e)=>{i.overdraw+=e}),ct("execute","Gnadenstoss","⚰️","rare",2,i=>`Gegner unter ${12+8*i}% Leben sterben sofort`,(i,e)=>{i.execute=.12+.08*e}),ct("momentum","Jagdfieber","🐗","rare",2,i=>`Jeder Kill: +${4*i}% Feuerrate im Raum (max 10x)`,(i,e)=>{i.momentum+=e}),ct("rain","Pfeilregen","☔","legendary",3,i=>`Alle ${5-i}s regnet es Pfeile auf Gegner`,(i,e)=>{i.arrowRain+=e}),ct("spark","Funkenpfeile","🌩️","legendary",2,i=>`${15*i}% Chance: Blitz springt auf 3 Gegner`,(i,e)=>{i.spark+=e}),ct("feet","Flinke Füsse","👢","common",3,i=>`+${12*i}% Lauftempo`,(i,e)=>{i.moveSpeed*=1+.12*e}),ct("roll","Ausweichmeister","🌀","common",3,i=>`Rolle ${25*i}% schneller bereit`,(i,e)=>{i.rollCd*=Math.pow(.75,e)}),ct("hide","Dicke Haut","❤️","common",4,()=>"+1 Herz (und geheilt)",(i,e)=>{i.maxHp+=e}),ct("herbs","Kräuterkunde","🌿","common",3,i=>`Gegner lassen ${i*6}% öfter Herzen fallen`,(i,e)=>{i.heartDrop+=.06*e}),ct("thorns","Dornenrüstung","🌵","rare",2,i=>`Wer dich trifft, nimmt ${3*i} Schaden`,(i,e)=>{i.thorns+=3*e}),ct("shield","Lederschild","🛡️","rare",2,i=>`Blockt ${i} Treffer pro Raum`,(i,e)=>{i.shield+=e}),ct("rollnova","Rollschuss","✴️","rare",2,i=>`Nach der Rolle: ${4+i*2} Pfeile im Kreis`,(i,e)=>{i.rollNova+=e}),ct("frenzy","Berserker","😤","rare",1,()=>"Mit 2 Herzen oder weniger: +50% Schaden und Tempo",i=>{i.frenzy=1}),ct("vamp","Blutfeder","🩸","legendary",2,i=>`Alle ${14-i*4} Kills ein Herz zurück`,(i,e)=>{i.killHeal+=e}),ct("phoenix","Phönixfeder","🪶","legendary",1,()=>"Einmal im Raubzug mit 3 Herzen wieder aufstehen",i=>{i.revive+=1}),ct("quiet","Leise Sohlen","🤫","common",3,i=>`Wachen bemerken dich ${20*i}% langsamer`,(i,e)=>{i.detectMul*=Math.pow(.8,e)}),ct("shadow","Schattenrolle","🌑","rare",2,i=>`Nach der Rolle ${i}s unsichtbar, nächster Schuss kritisch`,(i,e)=>{i.shadowRoll+=e}),ct("smoke","Rauchmeister","💨","rare",2,i=>`Rauchbombe ${30*i}% schneller, Rauch vergiftet`,(i,e)=>{i.smokeCd*=Math.pow(.7,e),i.smokeDmg+=e}),ct("smokeroll","Rauchrolle","🌫️","rare",1,()=>"Jede Rolle hinterlässt eine kleine Rauchwolke",i=>{i.smokeRoll=1}),ct("bushheal","Waldgeist","🌳","rare",1,()=>"Im Busch versteckt heilst du langsam",i=>{i.bushHeal=1}),ct("ambush","Meuchelmeister","🗝️","rare",2,i=>`Hinterhalt-Schaden +${i*2}x`,(i,e)=>{i.sneakMul+=2*e}),ct("greed","Goldgier","💰","common",3,i=>`+${50*i}% Gold, grösserer Magnet`,(i,e)=>{i.goldMul+=.5*e,i.magnet+=1.2*e}),ct("bounty","Kopfgeld","📜","common",3,i=>`+${2*i} Gold pro besiegter Wache`,(i,e)=>{i.bounty+=2*e}),ct("buddy","Kameradschaft","🤝","common",4,i=>`Dein Begleiter wird stärker (Stufe ${i+1})`,(i,e)=>{i.compLevel+=e})];function Vg(i,e,t){const n=Hg();n.maxHp+=(e==null?void 0:e.hearts)||0,n.smokeCd*=Math.pow(.85,(e==null?void 0:e.smoke)||0),n.luck+=(e==null?void 0:e.luck)||0,n.dmg*=1+.1*((e==null?void 0:e.smith)||0),n.compLevel+=(e==null?void 0:e.comrade)||0,(Yi.find(s=>s.id===t)||Yi[0]).mod(n);for(const s of oa){const a=i[s.id]||0;a&&s.apply(n,a)}return n}function Bs(i,e,t,{minRarity:n="common",luck:r=0}={}){const s=["common","rare","legendary"],a=oa.filter(f=>(i[f.id]||0)<f.max&&s.indexOf(f.rarity)>=s.indexOf(n)),o=[];for(;o.length<e&&a.length;){const f=a.map(m=>ko[m.rarity].weight*(m.rarity==="common"?1:1+r*.45)*(i[m.id]?1.3:1));let l=t()*f.reduce((m,u)=>m+u,0),p=0;for(;p<a.length&&(l-=f[p],!(l<=0));p++);o.push(a.splice(Math.min(p,a.length-1),1)[0])}return o}const vf=[{id:"herb",name:"Kräuterhütte",icon:"🌿",desc:"Die Kräuterfrau macht dich zäher."},{id:"smith",name:"Schmiede",icon:"⚒️",desc:"Neue Bögen und schärfere Pfeile."},{id:"tavern",name:"Taverne",icon:"🍺",desc:"Hier warten deine Gefährten."},{id:"market",name:"Marktplatz",icon:"🪙",desc:"Händler und Startgold."},{id:"chapel",name:"Kapelle",icon:"🔔",desc:"Segen und Glück für den Raubzug."}],Go=[{id:"hearts",b:"herb",name:"Heilkräuter",desc:"+1 Herz zu Beginn",max:4,cost:i=>[40,90,160,260][i]},{id:"phoenix",b:"herb",name:"Lebenselixier",desc:"Einmal pro Raubzug mit 3 Herzen wieder aufstehen",max:1,cost:()=>350},{id:"smithy",b:"smith",name:"Schmiede ausbauen",desc:"Schaltet seltenere Bögen zum Kauf frei (Selten, Episch, Legendär)",max:3,cost:i=>[60,180,400][i]},{id:"smith",b:"smith",name:"Bogenschmied",desc:"+10% Schaden mit jedem Bogen",max:5,cost:i=>[50,100,170,260,380][i]},{id:"smoke",b:"smith",name:"Rauchbomben-Werkstatt",desc:"Rauchbombe 15% schneller bereit",max:2,cost:i=>[50,110][i]},{id:"tavern",b:"tavern",name:"Taverne öffnen",desc:"Begleiter können angeheuert werden (ohne sie zu befreien)",max:1,cost:()=>120},{id:"comrade",b:"tavern",name:"Festmahl",desc:"Begleiter starten eine Stufe höher",max:3,cost:i=>[80,170,300][i]},{id:"gold",b:"market",name:"Kriegskasse",desc:"+30 Gold zu Beginn jedes Raubzugs",max:3,cost:i=>[30,70,120][i]},{id:"discount",b:"market",name:"Freund der Händler",desc:"Händler 15% günstiger",max:2,cost:i=>[60,140][i]},{id:"start",b:"chapel",name:"Segen des Paters",desc:"Beginne mit einem zufälligen Segen",max:3,cost:i=>[60,140,260][i]},{id:"luck",b:"chapel",name:"Glocke des Glücks",desc:"Seltene Segen häufiger",max:3,cost:i=>[70,160,300][i]},{id:"reroll",b:"chapel",name:"Zweite Wahl",desc:"Segen-Auswahl einmal mehr pro Raubzug neu würfeln",max:3,cost:i=>[80,170,290][i]}];function Wg(i,e){const t={move:{x:0,y:0},aim:{x:0,y:0},aiming:!1,firing:!1,roll:!1,smoke:!1,touch:!1,sneak:!1,mouse:{x:0,y:0,down:!1,active:!1}},n=new Set,r={},s=document.getElementById("sticks"),a=56;function o(m,u,h){const M=document.createElement("div");return M.className="stick "+m,M.innerHTML='<div class="knob"></div>',M.style.left=u+"px",M.style.top=h+"px",s.appendChild(M),M}function f(m){var u,h;return(h=(u=m.target)==null?void 0:u.closest)==null?void 0:h.call(u,".btn, .ui-block, button, .blabel, .vchip, #screen")}window.addEventListener("touchstart",m=>{t.touch=!0,document.body.classList.add("touch");const u=e.blocking()||document.getElementById("screen").classList.contains("pass");let h=!1;for(const M of m.changedTouches){if(f(M)){h=!0;continue}if(u)continue;const y=M.clientX<window.innerWidth*.5?"move":"aim";Object.values(r).some(_=>_.kind===y)||(r[M.identifier]={kind:y,ox:M.clientX,oy:M.clientY,x:0,y:0,el:o(y,M.clientX,M.clientY)})}!u&&!h&&m.preventDefault()},{passive:!1}),window.addEventListener("touchmove",m=>{for(const u of m.changedTouches){const h=r[u.identifier];if(!h)continue;let M=u.clientX-h.ox,y=u.clientY-h.oy;const _=Math.hypot(M,y);_>a&&(h.ox+=M/_*(_-a),h.oy+=y/_*(_-a),h.el.style.left=h.ox+"px",h.el.style.top=h.oy+"px",M=u.clientX-h.ox,y=u.clientY-h.oy),h.x=M/a,h.y=y/a,h.el.firstChild.style.transform=`translate(${M}px, ${y}px)`}e.blocking()||m.preventDefault()},{passive:!1});const l=m=>{for(const u of m.changedTouches){const h=r[u.identifier];h&&(h.el.remove(),delete r[u.identifier])}};window.addEventListener("touchend",l),window.addEventListener("touchcancel",l);const p=(m,u)=>{const h=document.getElementById(m);if(!h)return;const M=_=>{_.preventDefault(),_.stopPropagation(),t[u]=!0,h.classList.add("down")},y=()=>h.classList.remove("down");h.addEventListener("touchstart",M,{passive:!1}),h.addEventListener("mousedown",M),h.addEventListener("touchend",y),h.addEventListener("mouseup",y)};return p("btn-roll","roll"),p("btn-smoke","smoke"),window.addEventListener("keydown",m=>{n.add(m.code),(m.code==="Space"||m.code==="ShiftLeft")&&(t.roll=!0),(m.code==="KeyQ"||m.code==="KeyE")&&(t.smoke=!0)}),window.addEventListener("keyup",m=>n.delete(m.code)),i.addEventListener("mousemove",m=>{t.mouse.x=m.clientX,t.mouse.y=m.clientY,t.mouse.active=!0}),i.addEventListener("mousedown",m=>{m.button===0&&(t.mouse.down=!0),t.mouse.active=!0}),window.addEventListener("mouseup",()=>{t.mouse.down=!1}),window.addEventListener("blur",()=>{n.clear(),t.mouse.down=!1}),t.update=m=>{let u=0,h=0;(n.has("KeyA")||n.has("ArrowLeft"))&&(u-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(u+=1),(n.has("KeyW")||n.has("ArrowUp"))&&(h-=1),(n.has("KeyS")||n.has("ArrowDown"))&&(h+=1),t.aiming=!1,t.firing=!1,t.aim.x=0,t.aim.y=0;let M=!1;for(const _ of Object.values(r))if(_.kind==="move"&&(u=_.x,h=_.y,M=!0),_.kind==="aim"){const x=Math.hypot(_.x,_.y);x>.25&&(t.aim.x=_.x/x,t.aim.y=_.y/x,t.aiming=!0,t.firing=!0)}const y=Math.hypot(u,h);if(y>1&&(u/=y,h/=y),M&&y<.18&&(u=0,h=0),t.move.x=u,t.move.y=h,t.sneak=M?y>.18&&y<.62:n.has("KeyC")||n.has("ControlLeft"),!t.touch&&t.mouse.active&&m){const _=t.mouse.x-m.x,x=t.mouse.y-m.y,E=Math.hypot(_,x)||1;t.aim.x=_/E,t.aim.y=x/E,t.aiming=!0,t.firing=t.mouse.down}},t.consume=m=>{const u=t[m];return t[m]=!1,u},t.clearSticks=()=>{for(const[m,u]of Object.entries(r))u.el.remove(),delete r[m]},t}const Gt=i=>document.getElementById(i),$t=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Xg(){const i=Gt("screen"),e=Gt("hud"),t=Gt("labels");let n=!1,r=0,s=0;function a(N,G=!0){i.classList.remove("pass"),i.innerHTML=N,i.classList.toggle("dim",G),n=!!N}function o(){i.classList.remove("pass"),i.innerHTML="",n=!1}const f=[];function l(N,G){const T=f.pop()||document.createElement("div");return T.className="lbl "+N,T.innerHTML=G,T.style.opacity="1",t.appendChild(T),T}function p(N){N.remove(),f.length<60&&f.push(N)}function m(N,G,T=0){const L=Gt("hearts");let B="";for(let k=0;k<G;k++)B+=`<div class="heart${k<N?"":" empty"}"></div>`;for(let k=0;k<T;k++)B+='<div class="heart" style="background:#9fc8ff"></div>';L.dataset.v!==B&&(L.innerHTML=B,L.dataset.v=B)}function u(N){const G=Gt("gold"),T=String(Math.floor(N));G.textContent!==T&&(G.textContent=T)}function h(N,G){Gt("room-name").textContent=N,Gt("room-sub").textContent=G}function M(N){const G=oa.filter(L=>N[L.id]).map(L=>`<div class="boon" style="--c:${ko[L.rarity].color}" title="${$t(L.name)}">${L.icon}${N[L.id]>1?`<b>${N[L.id]}</b>`:""}</div>`).join(""),T=Gt("boons");T.dataset.v!==G&&(T.innerHTML=G,T.dataset.v=G)}function y(N,G){const T=document.querySelector(`#${N} .cd`);T&&(T.style.transform=`scaleY(${Math.max(0,Math.min(1,G))})`)}function _(N,G){const T=Gt("boss-bar");if(G==null){T.classList.add("hidden");return}T.classList.remove("hidden"),T.querySelector(".name").textContent=N,T.querySelector(".fill").style.width=Math.max(0,G*100)+"%"}function x(N,G=1.8){const T=Gt("toast");T.innerHTML=N,T.classList.add("show"),r=G}function E(N,G=3){const T=Gt("hint");T.textContent=N,T.classList.add("show"),s=G}function I(N){r>0&&(r-=N)<=0&&Gt("toast").classList.remove("show"),s>0&&(s-=N)<=0&&Gt("hint").classList.remove("show")}function w(N){e.classList.add("hidden"),a(`<div class="panel">
      <h1 class="logo">SHERWOOD<br/><span style="font-size:.52em;color:#9fe07a">SURVIVAL</span></h1>
      <div class="tag">Bestiehl die Reichen · bring das Gold ins Dorf · bau Sherwood wieder auf</div>
      <div class="btns"><button class="big" id="b-play">Spielen</button></div>
      <div class="howto">Linker Daumen: laufen · Rechter Daumen: zielen und schiessen<br/>🌀 Rolle · 💨 Rauchbombe · Busch = Versteck · Unbemerkt treffen = Hinterhalt<br/>Am PC: WASD, Maus, Leertaste, Q</div>
    </div>`,!1),Gt("b-play").onclick=N}function C(N,G){return G==="map"?`<div class="meta-list">${Hn.map((T,L)=>{var q;const B=N.maps.includes(T.id),k=N.beaten[T.id],D={warden:"Wildhüter Grimwald",taxman:"Steuereintreiber Fettwanst",gisborne:"Sir Guy von Gisborne",sheriff:"Der Sheriff von Nottingham"}[T.boss];return`<div class="meta" style="${N.map===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${$t(T.name)} ${k?"✅":""}</div><div class="d">${B?`Boss: ${$t(D)} · Stufe ${L+1}`:`Besiege den Boss von „${$t((q=Hn[L-1])==null?void 0:q.short)}“`}</div>
          <button data-map="${T.id}" ${B?"":"disabled"}>${N.map===T.id?"Gewählt":B?"Wählen":"🔒"}</button></div>`}).join("")}</div>`:G==="bow"?`<div class="meta-list">${Yi.map(T=>{const L=N.bows.includes(T.id),B=Gg[T.r].color,k=(N.meta.smithy||0)>=T.r,D=T.unlock==="winter"?"Sheriff besiegen":k?`${T.cost} 🪙`:`Schmiede ${T.r}`;return`<div class="meta" style="border-color:${N.bow===T.id?"var(--gold)":B+"55"}"><div class="n"><span style="color:${B}">●</span> ${$t(T.name)}</div><div class="d">${$t(T.desc)}</div>
          <button data-bow="${T.id}" ${L||T.unlock!=="winter"&&k&&N.ruhm>=T.cost?"":"disabled"}>${N.bow===T.id?"Gewählt":L?"Wählen":D}</button></div>`}).join("")}</div>`:G==="comp"?`<div class="meta-list">${Ii.map(T=>{const L=N.companions.includes(T.id);return`<div class="meta" style="${N.companion===T.id?"border-color:var(--gold)":""}"><div class="n">${T.icon} ${$t(T.name)}</div><div class="d">${$t(T.desc)}${L?"":" · Befreie sie in einem Befreiungs-Raum"+(N.meta.tavern?" oder heuere sie hier an.":" (oder öffne die Taverne).")}</div>
          <button data-comp="${T.id}" ${L||N.meta.tavern&&N.ruhm>=T.cost?"":"disabled"}>${N.companion===T.id?"Dabei":L?"Mitnehmen":N.meta.tavern?`${T.cost} 🪙`:"🔒"}</button></div>`}).join("")}</div>`:`<div class="meta-list">${Go.filter(T=>T.b===G).map(T=>{const L=N.meta[T.id]||0,B=L>=T.max,k=B?0:T.cost(L);return`<div class="meta"><div class="n">${$t(T.name)} <span class="pips">${"●".repeat(L)}${"○".repeat(T.max-L)}</span></div><div class="d">${$t(T.desc)}</div>
        <button data-up="${T.id}" ${B||N.ruhm<k?"disabled":""}>${B?"Fertig":`${k} 🪙`}</button></div>`}).join("")}</div>`}function R(N,G){e.classList.add("hidden");const T=Yi.find(k=>k.id===N.bow),L=Ii.find(k=>k.id===N.companion),B=Hn.find(k=>k.id===N.map);n=!1,i.classList.remove("dim"),i.classList.add("pass"),i.innerHTML=`<div class="vtop"><div class="vgold"><span>${N.ruhm}</span> Gold im Dorf</div><div class="vsub">Tippe auf ein Haus, um es auszubauen</div></div>
      <div class="vbottom"><button class="vchip" id="v-map">${B.icon} ${$t(B.short)}</button><button class="vchip" id="v-bow">🏹 ${$t(T.name)}</button><button class="vchip" id="v-comp">${L?L.icon+" "+$t(L.name):"Kein Begleiter"}</button>
      <button class="big" id="v-go">Raubzug starten</button></div>`,Gt("v-go").onclick=G.go,Gt("v-map").onclick=()=>G.open("map"),Gt("v-bow").onclick=()=>G.open("smith"),Gt("v-comp").onclick=()=>G.open("tavern")}function U(N,G,T){const L=vf.find(D=>D.id===G),B=G==="map"?"🗺️ Wegweiser":`${L.icon} ${L.name}`;let k="";G==="map"?k='<div class="tag">Wähle die Karte für den nächsten Raubzug</div>'+C(N,"map"):(k=C(N,G),G==="smith"&&(k+='<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">🏹 Bögen</h3>'+C(N,"bow")),G==="tavern"&&(k+='<h3 class="title" style="text-align:left;margin:16px 0 4px;font-size:18px">🤝 Begleiter</h3>'+C(N,"comp"))),i.classList.remove("pass"),n=!0,i.innerHTML=`<div class="sheet ui-block"><div class="sheet-head"><h2 class="title">${B}</h2><div class="vgold small"><span>${N.ruhm}</span> Gold</div><button class="xbtn" id="s-x">✕</button></div>${L?`<div class="tag" style="margin:2px 0 6px">${$t(L.desc||"")}</div>`:""}<div class="sheet-body">${k}</div></div>`,i.classList.add("dim"),Gt("s-x").onclick=T.close,i.querySelectorAll("[data-map]").forEach(D=>D.onclick=()=>T.map(D.dataset.map)),i.querySelectorAll("[data-bow]").forEach(D=>D.onclick=()=>T.bow(D.dataset.bow)),i.querySelectorAll("[data-comp]").forEach(D=>D.onclick=()=>T.comp(D.dataset.comp)),i.querySelectorAll("[data-up]").forEach(D=>D.onclick=()=>T.up(D.dataset.up))}function b(N,G,T,L,B){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${$t(N)}</h2>
      <div class="cards">${G.map((k,D)=>{const q=(T[k.id]||0)+1,z=ko[k.rarity];return`<div class="card" data-i="${D}" style="--c:${z.color}"><div class="ic">${k.icon}</div><div class="nm">${$t(k.name)}</div><div class="rr">${z.name}</div><div class="ds">${$t(k.desc(q))}</div><div class="lv">${q>1?`Stufe ${q}`:"Neu"}</div></div>`}).join("")}</div>
      ${B?`<button class="big ghost" id="b-reroll" style="margin-top:8px">🎲 Neu würfeln (${B.left})</button>`:""}</div>`),i.querySelectorAll(".card").forEach(k=>k.onclick=()=>L(G[+k.dataset.i])),B&&(Gt("b-reroll").onclick=B.fn)}function P(N,G,T){a(`<div class="panel"><h2 class="title" style="font-size:30px;margin:0">${$t(N)}</h2><div class="tag">${$t(G)}</div>
      <div class="btns">${T.map((L,B)=>`<button class="big ${L.alt?"alt":""}" data-i="${B}" ${L.disabled?'disabled style="opacity:.5"':""}>${$t(L.label)}</button>`).join("")}</div></div>`),i.querySelectorAll("[data-i]").forEach(L=>L.onclick=()=>T[+L.dataset.i].fn())}function O(N,G,T){e.classList.add("hidden"),a(`<div class="panel"><h1 class="logo" style="font-size:clamp(40px,11vw,72px)">${N?"SIEG!":"GEFANGEN"}</h1>
      <div class="tag">${$t(G.msg)}</div>
      <div class="stat-row"><div><span>${G.rooms}</span>Räume</div><div><span>${G.kills}</span>Wachen</div><div><span>${G.sneak}</span>Hinterhalte</div><div><span>+${G.ruhm}</span>Gold fürs Dorf</div></div>
      ${G.unlocks.length?`<div class="tag" style="color:var(--gold)">${G.unlocks.map($t).join("<br/>")}</div>`:""}
      <div class="btns"><button class="big" id="b-done">Gold ans Dorf verteilen</button></div></div>`),Gt("b-done").onclick=T}function $(N){a(`<div class="panel"><h2 class="title" style="font-size:34px;margin:0 0 16px">Pause</h2><div class="btns">
      <button class="big" id="b-res">Weiter</button><button class="big ghost" id="b-mute">${N.muted()?"🔇 Ton aus":"🔊 Ton an"}</button>
      <button class="big ghost" id="b-quit">Raubzug aufgeben</button></div>
      <div class="howto">${N.info}</div></div>`),Gt("b-res").onclick=N.resume,Gt("b-mute").onclick=()=>{N.toggleMute(),$(N)},Gt("b-quit").onclick=N.quit}return{show:a,close:o,blocking:()=>n,label:l,freeLabel:p,setHearts:m,setGold:u,setRoom:h,setBoons:M,setCooldown:y,setBoss:_,toast:x,hint:E,tick:I,title:w,village:R,sheet:U,cards:b,choice:P,results:O,pause:$,hud:e}}let Ot=null,Xi=null,qs=null,vi=null,us=!1;try{us=localStorage.getItem("sherwood2.muted")==="1"}catch{}function vr(){if(Ot){Ot.state==="suspended"&&Ot.resume();return}const i=window.AudioContext||window.webkitAudioContext;i&&(Ot=new i,Xi=Ot.createGain(),Xi.gain.value=us?0:.8,Xi.connect(Ot.destination),vi=Ot.createGain(),vi.gain.value=.7,vi.connect(Xi),qs=Ot.createGain(),qs.gain.value=.16,qs.connect(Xi),Yg())}function $g(i){us=i;try{localStorage.setItem("sherwood2.muted",i?"1":"0")}catch{}Xi&&(Xi.gain.value=i?0:.8)}function Lc(){return us}let ks=null;function qg(){if(!ks){ks=Ot.createBuffer(1,Ot.sampleRate*.5,Ot.sampleRate);const e=ks.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}const i=Ot.createBufferSource();return i.buffer=ks,i}function Mf(i,e,t,n,r){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(r,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+n)}function Zt(i,e,t,n,r,s=vi,a=0){const o=Ot.currentTime+a,f=Ot.createOscillator(),l=Ot.createGain();f.type=i,f.frequency.setValueAtTime(e,o),t&&f.frequency.exponentialRampToValueAtTime(t,o+n),Mf(l,o,.005,n,r),f.connect(l),l.connect(s),f.start(o),f.stop(o+n+.05)}function ei(i,e,t=2e3,n=1,r=0){const s=Ot.currentTime+r,a=qg(),o=Ot.createBiquadFilter();o.type="bandpass",o.frequency.value=t,o.Q.value=n;const f=Ot.createGain();Mf(f,s,.005,i,e),a.connect(o),o.connect(f),f.connect(vi),a.start(s),a.stop(s+i+.05)}let Dc=0;function ht(i){if(!(!Ot||us))switch(i){case"shoot":{if(Ot.currentTime-Dc<.05)return;Dc=Ot.currentTime,Zt("triangle",420+Math.random()*60,180,.12,.25),ei(.08,.12,3e3,2);break}case"hit":Zt("square",200,80,.08,.15),ei(.06,.2,900,1);break;case"crit":Zt("square",600,1200,.1,.12),Zt("triangle",300,90,.15,.25);break;case"block":Zt("square",1400,900,.06,.12),ei(.05,.15,5e3,3);break;case"death":Zt("sawtooth",240,60,.3,.15),ei(.25,.15,600,.7);break;case"hurt":Zt("sawtooth",160,70,.25,.3),ei(.2,.25,400,.6);break;case"roll":ei(.22,.2,700,.5);break;case"coin":Zt("square",1320,0,.06,.08),Zt("square",1760,0,.1,.08,vi,.05);break;case"heart":Zt("sine",660,990,.2,.2);break;case"alert":Zt("square",880,0,.08,.12),Zt("square",1175,0,.12,.12,vi,.08);break;case"suspect":Zt("sine",500,700,.15,.1);break;case"bolt":Zt("square",300,150,.1,.12),ei(.08,.15,1500,2);break;case"smoke":ei(.6,.3,400,.4);break;case"boom":Zt("sawtooth",120,40,.35,.3),ei(.4,.3,300,.5);break;case"gate":Zt("triangle",220,330,.4,.2),Zt("triangle",330,440,.4,.15,vi,.15);break;case"pick":[523,659,784,1046].forEach((e,t)=>Zt("triangle",e,0,.18,.15,vi,t*.07));break;case"swing":ei(.15,.2,1200,.8);break;case"sneak":Zt("triangle",1046,523,.25,.18);break}}function Ic(i,e,t,n){const r=Ot.createOscillator(),s=Ot.createGain(),a=Ot.createBiquadFilter();r.type="triangle",r.frequency.value=i,a.type="lowpass",a.frequency.setValueAtTime(3200,e),a.frequency.exponentialRampToValueAtTime(500,e+t),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(n,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+t),r.connect(a),a.connect(s),s.connect(qs),r.start(e),r.stop(e+t+.05)}function Yg(){const e=[0,2,3,5,7,9,10,12,14,15,17],t=f=>146.83*Math.pow(2,f/12),n=[[0,7,12],[-2,5,10],[3,10,15],[-5,2,7]],r=[7,9,10,12,10,9,7,5,3,5,7,5,3,2,0,2];let s=0;const a=.36;let o=Ot.currentTime+.2;setInterval(()=>{for(;o<Ot.currentTime+1.2;){const f=n[s%4];for(let l=0;l<8;l++){const p=o+l*a/2;if(Ic(t(f[l%3]-12),p,.5,l%4===0?.35:.18),l%2===0){const m=r[(s*4+l/2)%r.length];(s+l)%3!==2&&Ic(t(e[m%e.length]+12)*(m>10?2:1),p,.35,.12)}}o+=a*4,s++}},300)}const Sf="sherwood-survival.save.v1",qa=()=>({ruhm:0,meta:{},bows:["training"],bow:"training",companions:["john"],companion:"john",maps:["spring"],map:"spring",beaten:{},stats:{runs:0,wins:0,kills:0,best:0,totalGold:0}});function Kg(){try{const i=localStorage.getItem(Sf);if(i){const e=JSON.parse(i);return{...qa(),...e,stats:{...qa().stats,...e.stats||{}},meta:e.meta||{}}}}catch{}return qa()}function Mr(i){try{localStorage.setItem(Sf,JSON.stringify(i))}catch{}}const Vn=Math.PI*2,ti=(i,e,t)=>Math.max(e,Math.min(t,i)),Sr=(i,e,t)=>i+(e-i)*t,gi=(i,e)=>{let t=(e-i)%Vn;return t>Math.PI&&(t-=Vn),t<-Math.PI&&(t+=Vn),t},an=(i,e,t,n)=>Math.atan2(t-i,n-e),Ya={guard:{hp:3,speed:2.7,r:.38,purse:3,make:yg,color:3102120},crossbow:{hp:2.2,speed:2.3,r:.38,purse:4,make:Eg,color:3112838},hound:{hp:2,speed:5.3,r:.36,purse:1,make:_f,color:9071178},knight:{hp:7.5,speed:1.9,r:.48,purse:8,make:wg,color:12830930},boss:{hp:100,speed:2.6,r:.8,purse:60,color:4869720}};function Zg(){const i=document.getElementById("c"),e=matchMedia("(pointer: coarse)").matches,t=new _g({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,e?1.75:2)),t.outputColorSpace=Tn,t.toneMapping=Wo,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=Uc;const n=new Uu,r=new Nn(36,1,.5,120),s=new ph(16777215,6982218,1.25);n.add(s);const a=new xh(16773336,2.5);a.castShadow=!0,a.shadow.mapSize.set(e?1536:2048,e?1536:2048),Object.assign(a.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:70}),a.shadow.bias=-5e-4,a.shadow.normalBias=.03,n.add(a,a.target),n.fog=new il(14217471,30,62);const o=Xg(),f=Wg(i,o);let l=Kg();const p=Tc(),m=Rg(),u=new Vi(p,Jt,320);u.castShadow=!0,u.count=0,u.frustumCulled=!1;const h=new Vi(m,Jt,160);h.castShadow=!0,h.count=0,h.frustumCulled=!1;const M=new Ni(1,1,1),y=new ql({color:16777215}),_=new Vi(M,y,900);_.count=0,_.frustumCulled=!1,_.instanceColor=new Qr(new Float32Array(900*3),3);const x=new Gn({color:16777215,transparent:!0,opacity:.9,blending:Ka,depthWrite:!1}),E=new Vi(M,x,400);E.count=0,E.frustumCulled=!1,E.instanceColor=new Qr(new Float32Array(400*3),3);const I=new ql({color:14673130,transparent:!0,opacity:.72,depthWrite:!1}),w=new Vi(M,I,260);w.count=0,w.frustumCulled=!1;const C=new Gn({color:16777215}),R=new Vi(M,C,180);R.frustumCulled=!1,R.instanceColor=new Qr(new Float32Array(180*3),3),n.add(u,h,_,E,w,R);const U=Cg(),b=Pg(),P=new cl(.85,1,32);P.rotateX(-Math.PI/2);const O=new Pn(1,32);O.rotateX(-Math.PI/2);const $=new Pt,N=new Ei,G=new Fn,T=new H,L=new H,B=new Ye;let k="menu",D=null,q=null,z=null,ne=null,me=[],Ce=[],at=[],rt=[],Ze=[],ie=[],fe=[],Le=[],qe=[],Pe=[],Je=0,Bt=0,Qe=0;const pt=new H(0,15,10),ut=new H;function et(c,v,g){return T.set(c,v,g).project(r),{x:(T.x*.5+.5)*innerWidth,y:(-T.y*.5+.5)*innerHeight,ok:T.z<1}}function Et(c,v,g,d,W="dmg",X=.8){const oe=o.label(W,d);qe.push({el:oe,x:c,y:v,z:g,t:0,life:X,vy:1.4})}function Lt(c,v,g,d,W=8,X=3,oe=.09,le=.6,pe=9){for(let de=0;de<W&&rt.length<880;de++){const Ve=Math.random()*Vn,ue=Math.random();rt.push({x:c,y:v,z:g,vx:Math.cos(Ve)*X*ue,vy:1.5+Math.random()*X,vz:Math.sin(Ve)*X*ue,life:le,t:0,s:oe*(.6+Math.random()*.8),c:d,g:pe})}}function Ut(c,v,g,d,W=6,X=1.5,oe=.12,le=.4){for(let pe=0;pe<W&&Ze.length<390;pe++){const de=Math.random()*Vn;Ze.push({x:c,y:v,z:g,vx:Math.cos(de)*X*Math.random(),vy:Math.random()*X,vz:Math.sin(de)*X*Math.random(),life:le,t:0,s:oe,c:d})}}function zt(c,v,g,d,W=0){fe.push({x:c,z:v,r:g,t:0,dur:d,poison:W,seeds:Array.from({length:Math.round(16+g*12)},()=>[Math.random()*Vn,Math.sqrt(Math.random()),Math.random()])})}function Nt(c){const v=Jt.clone();return v.emissive=new Ye(0),c.traverse(g=>{g.isMesh&&(g.material=v,g.castShadow=!0)}),v}function Z(c,v,g){for(const d of q.colliders)if(d.kind==="circle"){const W=c-d.x,X=v-d.z,oe=Math.hypot(W,X),le=g+d.r;oe<le&&oe>1e-5&&(c=d.x+W/oe*le,v=d.z+X/oe*le)}else{const W=ti(c,d.x0,d.x1),X=ti(v,d.z0,d.z1),oe=c-W,le=v-X,pe=Math.hypot(oe,le);if(pe<g)if(pe>1e-5)c=W+oe/pe*g,v=X+le/pe*g;else{const de=c-d.x0,Ve=d.x1-c,ue=v-d.z0,ye=d.z1-v,Ee=Math.min(de,Ve,ue,ye);Ee===de?c=d.x0-g:Ee===Ve?c=d.x1+g:Ee===ue?v=d.z0-g:v=d.z1+g}}return[c,v]}function Kt(c,v,g,d,W){if(W.kind==="circle"){const de=g-c,Ve=d-v,ue=de*de+Ve*Ve||1,ye=ti(((W.x-c)*de+(W.z-v)*Ve)/ue,0,1);return Math.hypot(c+de*ye-W.x,v+Ve*ye-W.z)<W.r}let X=0,oe=1;const le=g-c,pe=d-v;for(const[de,Ve,ue,ye]of[[c,le,W.x0,W.x1],[v,pe,W.z0,W.z1]]){if(Math.abs(Ve)<1e-9){if(de<ue||de>ye)return!1;continue}let Ee=(ue-de)/Ve,_t=(ye-de)/Ve;if(Ee>_t&&([Ee,_t]=[_t,Ee]),X=Math.max(X,Ee),oe=Math.min(oe,_t),X>oe)return!1}return!0}function Mt(c,v,g,d){for(const W of q.colliders)if(W.arrows&&!W.low&&!W.border&&Kt(c,v,g,d,W))return!1;return!0}function F(c,v){return q.bushes.some(g=>Math.hypot(g.x-c,g.z-v)<g.r*.95)}function S(c,v){return fe.some(g=>g.t<g.dur&&Math.hypot(g.x-c,g.z-v)<g.r)}function J(){const c=bg(),v=Nt(c),g=Yi.find(X=>X.id===D.bow),d=c.userData.parts.bow;d&&(d.material=new Wi({vertexColors:!0,roughness:.6,emissive:new Ye(g.wood).multiplyScalar(.25)})),n.add(c);const W=new bt(P,new Gn({color:16777215,transparent:!0,opacity:.35,depthWrite:!1}));return W.scale.setScalar(.55),n.add(W),{x:0,z:0,vx:0,vz:0,face:Math.PI,hp:D.hp,model:c,mat:v,parts:c.userData.parts,inv:0,rollT:0,rollCd:0,rollDir:[0,1],smokeCd:0,fireT:0,invis:0,shadowCrit:!1,walk:0,aimFace:Math.PI,ring:W,hold:null,sneaking:!1,inBush:!1,shieldLeft:0,bushHealT:0,tuckT:0,trail:new Ye(g.trail)}}function ee(c){if(!c)return null;const v=Xa(c);return Nt(v),n.add(v),{id:c,x:z.x-1,z:z.z+1,face:0,model:v,parts:v.userData.parts,t:0,cd:1,target:null,walk:0,swing:0}}function re(c,v={}){const g=Ya[c.kind],d=D.map,W=1+(D.depth-1)*.1+d.diff*.45;let X;c.kind==="boss"?X=Tg(c.boss):X=g.make();const oe=Nt(X);X.position.set(c.x,0,c.z),n.add(X);const le={kind:c.kind,x:c.x,z:c.z,face:c.face??0,baseFace:c.face??0,model:X,mat:oe,parts:X.userData.parts,hp:g.hp*W*(c.elite?1.7:1),speed:g.speed*(c.elite?1.1:1)*(1+d.diff*.06),r:g.r*(c.elite?1.15:1),mode:c.mode,detect:c.mode==="alert"?1:0,alertDelay:0,act:"idle",actT:0,cd:.5+Math.random(),path:c.path,pi:0,wait:0,flash:0,burn:0,burnDps:0,poison:0,poisonT:0,slowT:0,slowF:0,kbx:0,kbz:0,walk:Math.random()*6,elite:!!c.elite,purse:Math.round(g.purse*(1+D.depth*.15)*(c.elite?2.5:1)),robbed:!1,robT:0,icon:null,iconKind:"",mark:0,lastX:0,lastZ:0,searchT:0,lookT:Math.random()*6,hitThisLunge:!1};if(le.maxHp=le.hp,c.elite&&X.userData.rig.scale.multiplyScalar(1.15),c.kind==="boss"){const pe=Pc[c.boss];le.boss=pe,le.bossId=c.boss,le.hp=le.maxHp=pe.hp*(1+d.diff*.15),le.speed=pe.speed,le.r=.8,le.mode="alert",le.detect=1,le.phase=1,le.atkQueue=[],le.lastAtk="",le.summons=0,X.userData.rig.scale.setScalar(pe.scale)}if(le.mode!=="alert"){const pe=new bt(new Pn(1,20,-.62+Math.PI/2,1.24),new Gn({color:16777215,transparent:!0,opacity:.16,depthWrite:!1}));pe.geometry.rotateX(-Math.PI/2),pe.position.y=.03,pe.renderOrder=2,n.add(pe),le.cone=pe}return v.alert&&(le.mode="alert",le.detect=1),me.push(le),le}function ge(c){return c.kind==="hound"?5.2:c.kind==="crossbow"?7.5:6.4}function _e(c,v=!0){if(c.mode==="alert")return;const g=c.mode;if(c.mode="alert",c.detect=1,c.act="chase",c.cd=.4+Math.random()*.4,c.cone&&(n.remove(c.cone),c.cone.geometry.dispose(),c.cone=null),se(c,"alert",1),v){ht("alert");for(const d of me)d!==c&&d.mode!=="alert"&&Math.hypot(d.x-c.x,d.z-c.z)<(g==="sleep"?5:8.5)&&(d.alertDelay=d.alertDelay||.35+Math.random()*.4);D.alarmed||(D.alarmed=!0)}}function se(c,v,g=0){if(c.iconKind===v&&c.icon){c.iconT=g;return}c.icon&&(o.freeLabel(c.icon),c.icon=null),c.iconKind=v,c.iconT=g,v&&(c.icon=o.label("icon-lbl "+(v==="alert"?"alert":v==="sus"?"sus":v==="zz"?"zz":""),v==="alert"?"!":v==="sus"?"?":v==="zz"?"Zz":v==="purse"?"💰":""))}function ae(c,v,g={}){if(c.dead)return;let d=g.crit,W=!1;if(c.mode!=="alert"&&!c.boss&&!g.dot&&(W=!0,v*=D.stats.sneakMul),c.mark>0&&(v*=1.3),D.stats.frenzy&&z.hp<=2&&(v*=1.5),c.kind==="knight"&&g.dir!=null&&!g.dot&&c.act!=="stun"&&!W){const X=Math.atan2(-Math.sin(g.dir),-Math.cos(g.dir));if(Math.abs(gi(c.face,X))<1)return Et(c.x,1.6,c.z,"BLOCK","dmg block",.6),ht("block"),Ut(c.x+Math.sin(c.face)*.4,1,c.z+Math.cos(c.face)*.4,16777215,5,2),c.mode!=="alert"&&_e(c),!1}if(c.hp-=v,c.flash=.1,!g.dot){const X=W?`HINTERHALT ${Math.round(v*10)/10}`:String(Math.round(v*10)/10);if(Et(c.x+(Math.random()-.5)*.4,1.7+(c.boss?1.2:0),c.z,X,W?"dmg sneak":d?"dmg crit":"dmg",.75),Lt(c.x,1,c.z,Ya[c.kind].color,d||W?10:5,3,.08,.45),!c.boss&&g.kb!==!1){const oe=g.dir??an(z.x,z.z,c.x,c.z),le=(g.kbForce??2.6)*(c.kind==="knight"?.4:1);c.kbx+=Math.sin(oe)*le,c.kbz+=Math.cos(oe)*le}ht(d||W?"crit":"hit"),(d||W)&&(Bt=Math.max(Bt,.045)),W&&ht("sneak")}return!c.boss&&D.stats.execute&&c.hp>0&&c.hp/c.maxHp<D.stats.execute&&(c.hp=0,Et(c.x,2.1,c.z,"GNADENSTOSS","dmg crit",.7)),c.hp<=0?(Me(c,W),!0):(!g.dot&&c.mode!=="alert"&&_e(c,!0),!0)}function Me(c,v){c.dead=!0,ht("death"),Lt(c.x,.9,c.z,Ya[c.kind].color,c.boss?60:18,4.5,c.boss?.16:.1,.9),Lt(c.x,1.2,c.z,15777944,6,3,.08,.7),D.kills++,v&&D.sneak++;const g=(c.robbed?Math.ceil(c.purse*.3):c.purse)+D.stats.bounty;ke(c.x,c.z,g),Math.random()<D.stats.heartDrop*(c.elite?3:1)&&!c.boss&&ie.push(be("heart",c.x,c.z)),D.stats.killHeal&&(D.killHealCount=(D.killHealCount||0)+1,D.killHealCount>=14-D.stats.killHeal*4&&(D.killHealCount=0,Ue(1))),D.stats.momentum&&(D.momentum=Math.min(10,(D.momentum||0)+1)),n.remove(c.model),c.model.traverse(d=>{var W,X;d.isMesh&&d.material!==Jt&&((X=(W=d.material).dispose)==null||X.call(W))}),c.cone&&(n.remove(c.cone),c.cone.geometry.dispose()),c.icon&&o.freeLabel(c.icon),c.boss&&Sn(c)}function ke(c,v,g){g=Math.round(g*D.stats.goldMul);let d=Math.min(12,Math.max(1,Math.ceil(g/3))),W=g;for(let X=0;X<d;X++){const oe=X===d-1?W:Math.round(g/d);W-=oe;const le=be("coin",c,v);le.value=oe,ie.push(le)}}function be(c,v,g){const d=new bt(c==="coin"?U:c==="heart"?b:O,c==="orb"?new Gn({color:16769162}):Jt);d.castShadow=!0,c==="orb"&&(d.geometry=new Fi(.32,1),d.material=new Wi({color:16765002,emissive:16752672,emissiveIntensity:1.2,flatShading:!0})),n.add(d);const W=Math.random()*Vn,X=c==="coin"?1+Math.random()*2:0;return{kind:c,x:v,z:g,y:.6,vx:Math.cos(W)*X,vz:Math.sin(W)*X,vy:c==="coin"?4+Math.random()*2:0,mesh:d,t:0,value:1}}function xe(c=1,v,g,d){if(!(z.inv>0||z.rollT>0||k!=="play")){if(z.shieldLeft>0){z.shieldLeft--,z.inv=.6,Et(z.x,1.8,z.z,"GEBLOCKT","dmg block"),ht("block");return}if(z.hp-=c,z.inv=1,Qe=.35,Bt=.07,ht("hurt"),Lt(z.x,1,z.z,13777712,10,3,.08,.5),v!=null){const W=an(v,g,z.x,z.z);z.vx+=Math.sin(W)*7,z.vz+=Math.cos(W)*7}if(d&&D.stats.thorns&&ae(d,D.stats.thorns,{kb:!1}),z.hp<=0){if(D.revives>0){D.revives--,z.hp=3,z.inv=2.5,o.toast("Wieder auf den Beinen!<small>Glückspfeil / Phönixfeder</small>"),Ut(z.x,1,z.z,16765002,40,4,.15,.9);for(const W of me){const X=Math.hypot(W.x-z.x,W.z-z.z);X<4&&!W.boss&&(W.kbx+=(W.x-z.x)/X*8,W.kbz+=(W.z-z.z)/X*8)}return}_n(!1)}}}function Ue(c){const v=z.hp;z.hp=Math.min(D.stats.maxHp,z.hp+c),z.hp>v&&(Et(z.x,1.9,z.z,`+${z.hp-v} ❤`,"dmg heal"),ht("heart"))}function $e(c,v,g,d={}){const W=D.stats,X=d.crit??(Math.random()<W.crit||z.shadowCrit);let oe=W.dmg*(X?W.critMul:1)*(d.mul??1);Ce.push({x:c,z:v,y:.95,dir:g,vx:Math.sin(g)*W.arrowSpeed,vz:Math.cos(g)*W.arrowSpeed,life:W.range,dmg:oe,crit:X,pierce:d.pierce??W.pierce,ric:d.ric??W.ricochet,hits:new Set,dist:0,scale:W.arrowScale*(d.scale??1),knife:!!d.knife,comp:!!d.comp,trail:d.trail||z.trail})}function tt(){const c=D.stats;let v=z.aimFace,g=null,d=.28;for(const de of me){if(Math.hypot(de.x-z.x,de.z-z.z)>12)continue;const ue=Math.abs(gi(v,an(z.x,z.z,de.x,de.z)));ue<d&&(d=ue,g=de)}g&&(v=an(z.x,z.z,g.x,g.z)),z.face=v;const W=1+c.multishot;let X=1;D.firstShot&&c.firstShot&&(X=2+c.firstShot,D.firstShot=!1);const oe=Math.random()<c.crit||z.shadowCrit;z.shadowCrit=!1;const le=z.x+Math.sin(v)*.45,pe=z.z+Math.cos(v)*.45;for(let de=0;de<W;de++)$e(le,pe,v+(W>1?(de-(W-1)/2)*c.spread*(1+.2/W):0),{crit:oe,mul:X});for(let de=0;de<c.backShot;de++)$e(z.x,z.z,v+Math.PI+(de-(c.backShot-1)/2)*.25,{crit:!1});ht("shoot");for(const de of me)de.mode!=="alert"&&Math.hypot(de.x-z.x,de.z-z.z)<3.2&&(de.detect=Math.max(de.detect,.6),de.mode=de.mode==="sleep"?"idle":de.mode,de.face=an(de.x,de.z,z.x,z.z));z.invis=Math.min(z.invis,.2)}function K(){vr(),D={map:Hn.find(g=>g.id===l.map)||Hn[0],depth:1,levels:{},gold:30*(l.meta.gold||0),kills:0,sneak:0,rooms:0,bow:l.bow,companion:l.companion,seed:Math.random()*1e9|0,rerolls:l.meta.reroll||0,revives:l.meta.phoenix||0,killHealCount:0,momentum:0,rescued:[]};const v=ii(D.seed);for(let g=0;g<(l.meta.start||0);g++){const d=Bs(D.levels,1,v)[0];d&&(D.levels[d.id]=(D.levels[d.id]||0)+1)}ve(),D.hp=D.stats.maxHp,l.stats.runs++,Mr(l),ir(),o.close(),o.hud.classList.remove("hidden"),Te("fight")}function ve(){var v;const c=(v=D.stats)==null?void 0:v.maxHp;D.stats=Vg(D.levels,l.meta,D.bow),D.companion==="alan"&&(D.stats.fireInterval*=.85-.04*D.stats.compLevel),D.companion==="much"&&(D.stats.goldMul+=.2*D.stats.compLevel,D.stats.magnet+=4),D.companion==="tuck"&&(D.stats.healOnClear+=1),D.revives=Math.max(D.revives,0)+(D.stats.revive&&!D.phoenixUsed?D.phoenixUsed=1:0),z&&c&&D.stats.maxHp>c&&(z.hp+=D.stats.maxHp-c),o.setBoons(D.levels)}function ce(c,v){if(v>=10)return["boss"];const g=ii(D.seed+v*77),d={fight:46,elite:v>=3?13:0,treasure:10,camp:v>=3?9:0,merchant:v>=2?10:0,rescue:v>=2?12:0},W=[];for(let X=0;X<c;X++){const oe=Object.entries(d).filter(([pe])=>!W.includes(pe)||pe==="fight");let le=g()*oe.reduce((pe,[,de])=>pe+de,0);for(const[pe,de]of oe)if(le-=de,le<=0){W.push(pe);break}W.length<=X&&W.push("fight")}return v===5&&!W.includes("merchant")&&(W[W.length-1]="merchant"),v===8&&!W.includes("camp")&&(W[0]="camp"),W}function Se(){for(const c of me)n.remove(c.model),c.cone&&n.remove(c.cone),c.icon&&o.freeLabel(c.icon);for(const c of ie)n.remove(c.mesh);for(const c of qe)o.freeLabel(c.el);for(const c of(q==null?void 0:q.extra)||[])c.isObject3D?n.remove(c):o.freeLabel(c);q&&(n.remove(q.group),q.group.traverse(c=>{c.isInstancedMesh&&c.dispose()})),me=[],Ce=[],at=[],ie=[],qe=[],fe=[],Le=[]}function Te(c){var W;Se();const v=D.map,g=c==="rescue"&&((W=Ii.find(X=>!l.companions.includes(X.id)&&!D.rescued.includes(X.id)))==null?void 0:W.id)||null;q=Cc(c,D.depth,D.seed+D.depth*1013,v,{prisoner:g}),q.extra=[],q.cleared=!1,q.rewardTaken=!1,q.t=0;for(const X of q.colliders)X.kind==="box"&&(X.x0<-Wn/2-1||X.x1>Wn/2+1||X.z1>wn/2+1||X.z0<-wn/2-1)&&(X.border=!0);n.add(q.group),n.background=new Ye(v.sky),n.fog.color.set(v.fog),s.color.set(v.hemiSky),s.groundColor.set(v.hemiGround),a.color.set(v.sun),a.intensity=v.snow?2.1:2.5,a.position.set(7,16,9),a.target.position.set(0,0,0),q.gateTypes=ce(q.gates.length,D.depth+1),q.gates.forEach((X,oe)=>{X.type=q.gateTypes[oe];const le=Ac[X.type];X.label=o.label("gate-lbl",`<span class="i">${le.icon}</span>${le.name}`),X.label.style.setProperty("--c",le.color),q.extra.push(X.label)}),z||(z=J()),z.x=q.entry.x,z.z=q.entry.z,z.vx=z.vz=0,z.face=Math.PI,z.aimFace=Math.PI,z.inv=1,z.shieldLeft=D.stats.shield,z.hold=null,!ne&&D.companion&&(ne=ee(D.companion)),ne&&(ne.x=z.x-1,ne.z=z.z+.6),D.firstShot=!0,D.momentum=0;for(const X of q.spawns)re(X);for(const X of q.special){if(X.kind==="chest"&&(X.mesh=new bt(Qt("chest"),Jt),X.mesh.castShadow=!0,X.mesh.position.set(X.x,0,X.z),n.add(X.mesh),q.extra.push(X.mesh)),X.kind==="pedestal"){const oe=he();X.item=oe[X.slot],X.mesh=new bt(X.item.kind==="heal"?b:X.item.kind==="boon"?new Fi(.28,1):Tc(),X.item.kind==="boon"?new Wi({color:X.item.rare?5227519:13621468,emissive:X.item.rare?1731240:5592405,flatShading:!0}):Jt),X.mesh.position.set(X.x,1,X.z),n.add(X.mesh),q.extra.push(X.mesh);const le=new bt(Qt("crate"),Jt);le.scale.set(.8,.7,.8),le.position.set(X.x,0,X.z),n.add(le),q.extra.push(le),q.colliders.push({kind:"circle",x:X.x,z:X.z,r:.35,arrows:!1,low:!0}),X.label=o.label("price",`${X.item.name}<br/><span class="n">${X.item.cost} Gold</span>`),q.extra.push(X.label)}if(X.kind==="prisoner"){X.mesh=X.companion?Xa(X.companion):wc(),Nt(X.mesh),X.mesh.position.set(X.x,0,X.z),X.mesh.rotation.y=0,n.add(X.mesh),q.extra.push(X.mesh);const oe=X.mesh.userData.parts;oe!=null&&oe.armL&&(oe.armL.rotation.z=2.6,oe.armR.rotation.z=-2.6)}}const d=Ac[c];o.setRoom(c==="boss"?"👑 Boss":`${d.icon} ${d.name}`,`${D.map.short} · Raum ${D.depth}/10`),o.setBoss(null),c==="boss"?o.toast(`${Pc[D.map.boss].name}<small>Verteidige das Gold von Sherwood!</small>`,2.6):D.depth===1?o.hint(e?"Linker Daumen laufen (halb gedrückt = schleichen) · rechter Daumen zielen":"WASD laufen · Maus zielen + klicken · C schleichen · Leertaste Rolle · Q Rauch",5):c==="rescue"?o.hint(g?`Befreie ${Ii.find(X=>X.id===g).name}!`:"Befreie den Dorfbewohner!",3.5):me.some(X=>X.mode!=="alert")&&o.hint("Schleich dich von hinten an Wachen heran, um ihren Geldbeutel zu klauen",3.5),ca(),["camp","merchant"].includes(c)&&He(!0),k="play",St(!1)}function he(){const c=ii(D.seed+D.depth*31),v=1-.15*(l.meta.discount||0),g=X=>Math.round(X*v*(1+D.depth*.06)),d=Bs(D.levels,1,c)[0],W=Bs(D.levels,1,c,{minRarity:"rare"})[0];return[{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},d?{kind:"boon",boon:d,name:`${d.icon} ${d.name}`,cost:g(40)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)},W?{kind:"boon",boon:W,rare:!0,name:`${W.icon} ${W.name}`,cost:g(75)}:{kind:"heal",name:"❤ +2 Herzen",cost:g(18)}]}function He(c){if(!q.cleared){q.cleared=!0;for(const v of q.gates)v.opening=!0;if(c||(ht("gate"),D.rooms++),!c&&D.stats.healOnClear&&z.hp<D.stats.maxHp&&Ue(D.stats.healOnClear),!c&&["fight","elite"].includes(q.type)){const v=be("orb",0,Math.min(z.z-1,3));v.x=ti(z.x,-6,6),v.z=ti(z.z-2,-8,8),v.y=1,v.elite=q.type==="elite",ie.push(v),o.toast("Raum gesäubert!<small>Hol dir den Segen</small>",1.6)}!c&&q.type==="treasure"&&o.hint("Öffne die Truhe",2.5)}}function Ne(c,v){k="cards",f.clearSticks();const g=ii(Math.random()*1e9|0),d=()=>Bs(D.levels,3,g,{minRarity:v,luck:D.stats.luck});let W=d();if(!W.length){k="play",ke(z.x,z.z-1,30);return}const X=()=>o.cards(c,W,D.levels,oe=>{D.levels[oe.id]=(D.levels[oe.id]||0)+1,ve(),ht("pick"),o.close(),k="play",o.toast(`${oe.icon} ${oe.name}`,1.4)},D.rerolls>0?{left:D.rerolls,fn:()=>{D.rerolls--,W=d(),X()}}:null);X()}function It(c){k="transition",St(!0),ht("gate"),setTimeout(()=>{D.depth++,D.hp=z.hp,Te(c.type)},380)}function St(c){document.getElementById("fade").classList.toggle("on",c)}function Sn(c){o.setBoss(null),ke(c.x,c.z,80+D.map.diff*40),Ut(c.x,1.5,c.z,16765002,60,5,.18,1.2),o.toast("SIEG!<small>Sammle das Gold ein</small>",3);for(const v of me)v.dead||(v.hp=0,Me(v,!1));setTimeout(()=>{k==="play"&&_n(!0)},5e3)}function _n(c){if(k==="results")return;k="results",f.clearSticks();const v=D.map,g=Math.round(c?D.gold*1.5:D.gold*.6),d=[];l.ruhm+=g,l.stats.totalGold=(l.stats.totalGold||0)+g,l.stats.kills+=D.kills,l.stats.best=Math.max(l.stats.best||0,D.depth);for(const X of D.rescued)l.companions.includes(X)||(l.companions.push(X),d.push(`${Ii.find(oe=>oe.id===X).name} lebt jetzt im Dorf!`));if(c&&(l.stats.wins++,!l.beaten[v.id])){l.beaten[v.id]=!0;const X=Hn.indexOf(v);Hn[X+1]&&!l.maps.includes(Hn[X+1].id)&&(l.maps.push(Hn[X+1].id),d.push(`Neue Karte: ${Hn[X+1].name}`)),v.id==="winter"&&!l.bows.includes("master")&&(l.bows.push("master"),d.push("Robins Meisterbogen freigeschaltet!"))}Mr(l);const W=c?`Du bringst ${g} Gold zurück ins Dorf (inkl. Siegesbonus).`:`Der Sheriff hat dich erwischt. ${g} von ${Math.round(D.gold)} Gold konntest du retten.`;setTimeout(()=>{o.results(c,{msg:W,rooms:D.rooms,kills:D.kills,sneak:D.sneak,ruhm:g,unlocks:d},()=>{la(),zi()})},c?300:900)}function la(){Se(),z&&(n.remove(z.model,z.ring),z=null),ne&&(n.remove(ne.model),ne=null),q=null,D=null,k="menu";for(const c of Pe)c.x=9999}const Ir=[{id:"smith",x:-4.3,z:-2.2,ry:.35},{id:"tavern",x:4.3,z:-2.2,ry:-.35},{id:"chapel",x:0,z:-5.6,ry:0},{id:"herb",x:-4.6,z:3,ry:.6},{id:"market",x:4.6,z:3,ry:-.6}];let qt=null,Kn=[],nr=[],Zn=null;function hs(c){const v=Go.filter(g=>g.b===c).reduce((g,d)=>g+(l.meta[d.id]||0),0);return v===0?0:v<=2?1:v<=5?2:3}function Ln(){qt&&(n.remove(qt),qt.traverse(ue=>{var ye,Ee;ue.geometry&&ue.geometry!==Jt&&((Ee=(ye=ue.geometry).dispose)==null||Ee.call(ye))}));for(const ue of Kn)ue.el.remove();Kn=[],nr=[],qt=new Rn;const c=Hn[0];Cc("camp",1,4242,c,{}).group.children.forEach(ue=>{ue.isInstancedMesh&&(ue.name.startsWith("decor")||ue.name.startsWith("tree")||ue.name.startsWith("bush"))?qt.add(ue.clone()):(ue.isMesh&&ue.geometry.type==="PlaneGeometry"||ue.isMesh&&!ue.isInstancedMesh&&ue.geometry.attributes.position.count>5e3)&&qt.add(ue)});const g=(ue,ye,Ee,_t=0)=>(ue.position.set(ye,0,Ee),ue.rotation.y=_t,ue.traverse(At=>{At.isMesh&&(At.castShadow=!0,At.receiveShadow=!0)}),qt.add(ue),ue),d=new bt(new Pn(3.2,40),new Wi({color:14200954,roughness:.9}));d.rotation.x=-Math.PI/2,d.position.y=.01,d.receiveShadow=!0,qt.add(d);const W=new bt(Qt("barrel"),Jt);g(W,0,.2),W.scale.set(1.6,.9,1.6),g(new bt(Qt("campfire"),Jt),1.6,1.3);const X=new bt(Qt("flame"),Sg);g(X,1.6,1.3),X.userData.flame=!0;for(const ue of Ir){const ye=hs(ue.id),Ee=new bt(zg(ue.id,ye),Jt);g(Ee,ue.x,ue.z,ue.ry),Ee.userData.bid=ue.id;const _t=vf.find(kt=>kt.id===ue.id),At=document.createElement("div");At.className="lbl blabel",At.innerHTML=`${_t.icon} ${_t.name}<span class="lv">${ye?"★".repeat(ye):"Ruine"}</span>`,At.addEventListener("click",kt=>{kt.stopPropagation(),Dn(ue.id)}),document.getElementById("labels").appendChild(At),Kn.push({el:At,x:ue.x,y:2.2+ye*.45,z:ue.z})}const oe=new Rn;oe.add(new bt(Qt("torch"),Jt));const le=new bt(new Ni(.9,.22,.05),new Wi({color:13144152}));le.position.set(.3,1.05,0),oe.add(le);const pe=le.clone();pe.position.set(-.25,.8,0),pe.rotation.y=.5,oe.add(pe),g(oe,0,4.6),oe.userData.bid="map";{const ue=document.createElement("div");ue.className="lbl blabel",ue.innerHTML="🗺️ Wegweiser",ue.addEventListener("click",ye=>{ye.stopPropagation(),Dn("map")}),document.getElementById("labels").appendChild(ue),Kn.push({el:ue,x:0,y:1.8,z:4.6})}const de=Object.values(l.meta).reduce((ue,ye)=>ue+ye,0),Ve=Math.min(14,2+de);for(let ue=0;ue<Ve;ue++){const ye=wc(ue);Nt(ye),g(ye,(Math.random()-.5)*6,(Math.random()-.5)*5),nr.push({m:ye,tx:0,tz:0,t:0,walk:0})}l.companions.forEach((ue,ye)=>{const Ee=Xa(ue);Nt(Ee),g(Ee,-1.5+ye*.8,1.6),nr.push({m:Ee,tx:0,tz:0,t:Math.random()*3,walk:0,slow:!0})}),n.add(qt)}function Ur(c){for(const v of nr){if(v.t-=c,v.t<=0){const oe=Ir[Math.floor(Math.random()*Ir.length)];v.tx=oe.x*.6+(Math.random()-.5)*2,v.tz=oe.z*.6+1+(Math.random()-.5)*2,v.t=3+Math.random()*5}const g=v.tx-v.m.position.x,d=v.tz-v.m.position.z,W=Math.hypot(g,d),X=v.m.userData.parts;if(W>.2){const oe=v.slow?.8:1.2;v.m.position.x+=g/W*oe*c,v.m.position.z+=d/W*oe*c,v.m.rotation.y=Wt(v.m.rotation.y,Math.atan2(g,d),c*6),v.walk+=c*7}if(X!=null&&X.legL){const oe=W>.2?Math.sin(v.walk)*.6:0;X.legL.rotation.x=oe,X.legR.rotation.x=-oe,X.armL&&(X.armL.rotation.x=-oe*.6,X.armR.rotation.x=oe*.6)}}qt.traverse(v=>{v.userData.flame&&v.scale.set(1+Math.sin(Je*13)*.08,1+Math.sin(Je*17)*.15,1)}),Math.random()<c*10&&Ze.push({x:1.6+(Math.random()-.5)*.3,y:.5,z:1.3,vx:0,vy:1.4,vz:0,life:.7,t:0,s:.08,c:16756800});for(const v of Kn){const g=et(v.x,v.y,v.z),d=(v.el.offsetWidth||120)/2+6;g.x=Math.max(d,Math.min(innerWidth-d,g.x)),v.el.style.transform=`translate(${g.x}px, ${g.y}px) translate(-50%,-100%)`,v.el.style.display=Zn?"none":""}}function ds(){const c=innerWidth/innerHeight,g=Math.max(14,12.2/2/(Math.tan(Tl.degToRad(r.fov/2))*c)),d=Math.sin(Je*.15)*.6;r.position.set(d,g*.78,g*.62+.5),r.lookAt(0,0,-.4)}function Nr(){n.background=new Ye(16766632),n.fog.color.set(16766632),n.fog.near=30,n.fog.far=80,s.color.set(16773340),s.groundColor.set(6982218),s.intensity=1.3,a.color.set(16767136),a.intensity=2.4,a.position.set(-7,12,8),a.target.position.set(0,0,0)}function zi(){k="menu",Zn=null,Ln(),Nr(),qt.visible=!0,o.village(l,{go:()=>{vr(),K()},open:Dn})}function Dn(c){Zn=c,vr(),ht("pick"),o.sheet(l,c,{close:()=>{Zn=null,o.village(l,{go:()=>{vr(),K()},open:Dn})},map:v=>{l.map=v,Mr(l),Dn(c)},bow:v=>{const g=Yi.find(d=>d.id===v);if(!l.bows.includes(v)){if(l.ruhm<g.cost||(l.meta.smithy||0)<g.r)return;l.ruhm-=g.cost,l.bows.push(v),ht("coin")}l.bow=v,Mr(l),Dn(c)},comp:v=>{const g=Ii.find(d=>d.id===v);if(!l.companions.includes(v)){if(l.ruhm<g.cost||!(l.meta.tavern>0))return;l.ruhm-=g.cost,l.companions.push(v),ht("coin"),Ln()}l.companion=v,Mr(l),Dn(c)},up:v=>{const g=Go.find(X=>X.id===v),d=l.meta[v]||0;if(d>=g.max)return;const W=g.cost(d);l.ruhm<W||(l.ruhm-=W,l.meta[v]=d+1,ht("gate"),Mr(l),Ln(),Ut(0,1,0,16765002,20,3,.15,.8),Dn(c))}})}function ir(){qt&&(qt.visible=!1);for(const c of Kn)c.el.style.display="none";Zn="run"}const Fr=new Mh,zr=new ze;let rr=null;i.addEventListener("pointerdown",c=>{rr=[c.clientX,c.clientY]}),i.addEventListener("pointerup",c=>{if(k!=="menu"||!qt||!qt.visible||Zn||!rr||Math.hypot(c.clientX-rr[0],c.clientY-rr[1])>12)return;zr.set(c.clientX/innerWidth*2-1,-(c.clientY/innerHeight)*2+1),Fr.setFromCamera(zr,r);const v=Fr.intersectObjects(qt.children,!0);for(const g of v){let d=g.object;for(;d&&!d.userData.bid;)d=d.parent;if(d!=null&&d.userData.bid){Dn(d.userData.bid);return}}});function ca(){Pe=[];const c=D.map.weather,v={petals:[16763100,16777215,16296136],pollen:[16773280,16777215],leaves:[14715434,15905850,13127722],snow:[16777215,15397631]}[c];for(let g=0;g<160;g++)Pe.push({x:(Math.random()-.5)*30,y:Math.random()*10,z:(Math.random()-.5)*34,s:c==="snow"?.07+Math.random()*.05:c==="leaves"?.1:.06,c:v[g%v.length],ph:Math.random()*Vn,kind:c})}function fa(c){const v=D.stats,g=z;g.inv=Math.max(0,g.inv-c),g.rollCd=Math.max(0,g.rollCd-c),g.smokeCd=Math.max(0,g.smokeCd-c),g.invis=Math.max(0,g.invis-c),g.fireT=Math.max(0,g.fireT-c);let d=f.move.x,W=f.move.y;g.sneaking=f.sneak&&(d||W);let X=v.moveSpeed*(g.sneaking?.5:1)*(v.frenzy&&g.hp<=2?1.2:1);if(f.consume("roll")&&g.rollCd<=0&&g.rollT<=0){const ue=Math.hypot(d,W);g.rollDir=ue>.1?[d/ue,W/ue]:[Math.sin(g.face),Math.cos(g.face)],g.rollT=.32,g.rollCd=v.rollCd,ht("roll"),v.smokeRoll&&zt(g.x,g.z,1.7,2.5,v.smokeDmg),Lt(g.x,.2,g.z,14207136,6,2,.08,.4)}if(f.consume("smoke")&&g.smokeCd<=0){g.smokeCd=v.smokeCd,zt(g.x,g.z,3.2,5.5,v.smokeDmg),ht("smoke");for(const ue of me)ue.mode==="alert"&&!ue.boss&&Math.hypot(ue.x-g.x,ue.z-g.z)<3.4&&(ue.mode="search",ue.searchT=3.5,ue.lastX=g.x,ue.lastZ=g.z,ue.detect=.5)}if(g.rollT>0){if(g.rollT-=c,g.vx=g.rollDir[0]*11,g.vz=g.rollDir[1]*11,g.rollT<=0&&(v.shadowRoll&&(g.invis=v.shadowRoll,g.shadowCrit=!0),v.rollNova)){const ue=4+v.rollNova*2;for(let ye=0;ye<ue;ye++)$e(g.x,g.z,ye/ue*Vn,{mul:.8,crit:!1});ht("shoot")}}else{const ue=d*X,ye=W*X;g.vx=Sr(g.vx,ue,Math.min(1,c*14)),g.vz=Sr(g.vz,ye,Math.min(1,c*14))}if([g.x,g.z]=Z(g.x+g.vx*c,g.z+g.vz*c,.34),q.cleared&&!q.rewardPending()){for(const ue of q.gates)if(ue.open&&Math.abs(g.x-ue.x)<1.2&&g.z<ue.z+1){It(ue);return}}g.z=Math.max(g.z,-wn/2+.6),f.aiming?g.aimFace=Math.atan2(f.aim.x,f.aim.y):Math.hypot(d,W)>.15&&(g.aimFace=Math.atan2(d,W));const oe=Math.hypot(g.vx,g.vz)>.4;if(f.firing&&g.rollT<=0){g.face=g.aimFace;const ue=v.fireInterval*(1-(D.momentum||0)*.04*v.momentum);g.fireT<=0&&(tt(),g.fireT=ue)}else oe&&(g.face=g.aimFace);g.inBush=F(g.x,g.z),Y(),v.bushHeal&&g.inBush&&g.hp<v.maxHp&&(g.bushHealT+=c,g.bushHealT>6&&(g.bushHealT=0,Ue(1)));const le=g.model.userData.rig,pe=g.parts;g.model.position.set(g.x,0,g.z),g.model.rotation.y=Wt(g.model.rotation.y,g.face,Math.min(1,c*18)),g.walk+=Math.hypot(g.vx,g.vz)*c*2.2;const de=oe?Math.sin(g.walk)*.7:0;pe.legL.rotation.x=de,pe.legR.rotation.x=-de,pe.armR.rotation.x=f.firing?-1.4:-de*.6,pe.armL.rotation.x=f.firing?-1.5:de*.6,le.position.y=oe?Math.abs(Math.cos(g.walk))*.05:0,le.rotation.x=g.rollT>0?(.32-g.rollT)/.32*Vn:0,le.scale.y=g.sneaking?.85:1,le.position.y-=g.sneaking?.05:0;const Ve=g.inv>0&&g.rollT<=0&&Math.floor(Je*20)%2?.35:1;g.model.visible=Ve>.5||g.inv<=0,g.mat.transparent=g.invis>0||g.inBush,g.mat.opacity=g.invis>0?.35:g.inBush?.65:1,g.ring.position.set(g.x,.04,g.z),g.ring.material.color.set(g.inBush?8060794:g.sneaking?10473727:16777215)}function Wt(c,v,g){return c+gi(c,v)*g}function Ti(c,v,g,d,W,X,oe,le){var Ve;const pe=z;return Math.hypot(pe.x-v,pe.z-g)<d&&X?((!pe.hold||pe.hold.key!==c)&&((Ve=pe.hold)!=null&&Ve.el&&o.freeLabel(pe.hold.el),pe.hold={key:c,t:0,el:o.label("ring",""),x:v,z:g}),pe.hold.t+=1/60*(60*A),pe.hold.el.style.setProperty("--p",Math.min(100,pe.hold.t/W*100)),le&&!pe.hold.shown&&(o.hint(le,1.2),pe.hold.shown=!0),pe.hold.t>=W&&(o.freeLabel(pe.hold.el),pe.hold=null,oe()),!0):(pe.hold&&pe.hold.key===c&&(o.freeLabel(pe.hold.el),pe.hold=null),!1)}let A=.016;function Y(){let c=!1;for(const v of q.special)v.done||(v.kind==="chest"&&(c=Ti("chest",v.x,v.z,1.5,.7,q.cleared,()=>{v.done=!0,v.mesh.rotation.x=-.4,ke(v.x,v.z+.8,25+D.depth*4),Ut(v.x,1,v.z,16765002,30,3),Ne("Schatztruhe!","rare")},"Truhe öffnen…")||c),v.kind==="campfire"&&(c=Ti("fire",v.x,v.z,1.8,.6,!0,()=>{v.done=!0,j()},"Am Feuer rasten…")||c),v.kind==="pedestal"&&(c=Ti("ped"+v.slot,v.x,v.z+.2,1,.8,D.gold>=v.item.cost,()=>te(v),D.gold>=v.item.cost?"Kaufen…":"Zu wenig Gold")||c),v.kind==="prisoner"&&(c=Ti("pris",v.x,v.z,1.6,1,q.cleared,()=>Q(v),"Befreien…")||c));for(const v of me)if(!(v.robbed||v.mode==="alert"||v.boss||v.kind==="hound"||Math.hypot(z.x-v.x,z.z-v.z)>1.25||!(Math.abs(gi(v.face,an(v.x,v.z,z.x,z.z)))>1.7||v.mode==="sleep"))&&(c=Ti("rob"+me.indexOf(v),v.x,v.z,1.25,.65,!0,()=>{v.robbed=!0;const W=Math.round(v.purse*2*D.stats.goldMul);D.gold+=W,Et(v.x,2,v.z,`GEKLAUT +${W}`,"dmg crit",1),ht("coin"),ht("sneak"),Ut(v.x,1.3,v.z,16765002,14,2),D.stolen=(D.stolen||0)+1},"Geldbeutel klauen…")||c,c))break;!c&&z.hold&&(o.freeLabel(z.hold.el),z.hold=null)}function te(c){D.gold<c.item.cost||(D.gold-=c.item.cost,ht("coin"),c.done=!0,n.remove(c.mesh),o.freeLabel(c.label),c.item.kind==="heal"?Ue(2):(D.levels[c.item.boon.id]=(D.levels[c.item.boon.id]||0)+1,ve(),ht("pick"),o.toast(`${c.item.boon.icon} ${c.item.boon.name}`,1.4)))}function Q(c){c.done=!0,Ut(c.x,1.2,c.z,16777215,30,3);const v=c.mesh.userData.parts;v!=null&&v.armL&&(v.armL.rotation.z=0,v.armR.rotation.z=0),c.companion?(D.rescued.push(c.companion),o.toast(`${Ii.find(g=>g.id===c.companion).name} befreit!<small>Wartet ab jetzt im Dorf auf dich</small>`,2.6)):(o.toast("Dorfbewohner befreit!<small>+40 Gold zum Dank</small>",2),D.gold+=40),setTimeout(()=>Ne("Dank der Befreiten","common"),900)}function j(){k="cards",f.clearSticks(),o.choice("Rast am Feuer","Wähle eins",[{label:"❤ Heilen (+3 Herzen)",fn:()=>{o.close(),k="play",Ue(3)}},{label:"✨ Segen verbessern",alt:!0,disabled:!Object.keys(D.levels).length,fn:()=>{const c=oa.filter(d=>D.levels[d.id]&&D.levels[d.id]<d.max).slice(0,12);if(!c.length){o.close(),k="play",Ue(3);return}const v=ii(Math.random()*1e9|0),g=c.sort(()=>v()-.5).slice(0,3);o.cards("Segen verbessern",g,D.levels,d=>{D.levels[d.id]++,ve(),ht("pick"),o.close(),k="play"})}}])}function Ae(c){const v=z,g=v.invis>0||S(v.x,v.z);for(const d of me){if(d.dead||(d.flash=Math.max(0,d.flash-c),d.cd=Math.max(0,d.cd-c),d.mark=Math.max(0,d.mark-c),d.burn>0&&(d.burn-=c,d.burnTick=(d.burnTick||0)+c,d.burnTick>.5&&(d.burnTick=0,ae(d,d.burnDps*.5,{dot:!0}),Ut(d.x,1.2,d.z,16742954,3,1.2,.1))),d.poisonT>0?(d.poisonT-=c,d.poTick=(d.poTick||0)+c,d.poTick>.6&&(d.poTick=0,ae(d,d.poison*.35,{dot:!0}),Ut(d.x,1.2,d.z,9109338,2,1,.08))):d.poison=0,d.dead))continue;for(const Ee of fe)Ee.poison&&Ee.t<Ee.dur&&Math.hypot(Ee.x-d.x,Ee.z-d.z)<Ee.r&&(d.smokeTick=(d.smokeTick||0)+c,d.smokeTick>.7&&(d.smokeTick=0,ae(d,.5*Ee.poison,{dot:!0})));if(d.dead)continue;d.slowT=Math.max(0,d.slowT-c);let W=d.slowT>0?1-d.slowF:1;(ne==null?void 0:ne.id)==="alan"&&Math.hypot(ne.x-d.x,ne.z-d.z)<4&&(W*=.75);const X=d.speed*W,oe=Math.hypot(v.x-d.x,v.z-d.z),le=an(d.x,d.z,v.x,v.z);let pe=0,de=0;if(d.alertDelay>0&&(d.alertDelay-=c,d.alertDelay<=0&&(d.alertDelay=0,_e(d,!1))),d.mode!=="alert"&&d.mode!=="boss"){let Ee=!1;if(!g){const _t=ge(d)*(d.mode==="sleep"?.3:1)*(D.companion==="marian"?.9:1),At=Math.abs(gi(d.face,le))<.62||oe<1.1,kt=v.inBush&&oe>1.4;if(oe<_t&&At&&!kt&&Mt(d.x,d.z,v.x,v.z)){Ee=!0;const dn=(1+3.2*(1-oe/_t))*(v.sneaking?.5:1)*D.stats.detectMul*(1+D.map.diff*.12)*(d.mode==="sleep"?.4:1);d.detect+=dn*c}!v.sneaking&&oe<2.4&&Math.hypot(v.vx,v.vz)>3&&(d.detect+=c*.9,d.mode==="sleep"&&(d.mode="idle"))}if(Ee||(d.detect=Math.max(0,d.detect-c*.25)),d.detect>=1)_e(d);else if(d.detect>.3&&d.mode!=="sleep")d.iconKind!=="sus"&&(se(d,"sus"),ht("suspect")),d.face=Wt(d.face,le,c*3);else if(d.iconKind==="sus"&&se(d,""),d.mode==="sleep")d.iconKind!=="zz"&&se(d,"zz");else if(d.mode==="search"){if(d.searchT-=c,Math.hypot(d.lastX-d.x,d.lastZ-d.z)>.6){const At=an(d.x,d.z,d.lastX,d.lastZ);pe=Math.sin(At)*X*.6,de=Math.cos(At)*X*.6,d.face=Wt(d.face,At,c*6)}else d.face+=c*2.2;d.searchT<=0&&(d.mode="idle",d.baseFace=d.face)}else if(d.mode==="patrol"&&d.path){const _t=d.path[d.pi],At=Math.hypot(_t.x-d.x,_t.z-d.z);if(d.wait>0)d.wait-=c,d.face+=Math.sin(Je*1.3+d.walk)*c*.8;else if(At<.3)d.pi=(d.pi+1)%d.path.length,d.wait=1.4;else{const kt=an(d.x,d.z,_t.x,_t.z);pe=Math.sin(kt)*X*.42,de=Math.cos(kt)*X*.42,d.face=Wt(d.face,kt,c*5)}}else d.lookT+=c,d.face=d.baseFace+Math.sin(d.lookT*.6)*.9}else if(d.boss){const Ee=Oe(d,c,oe,le,X);pe=Ee[0],de=Ee[1]}else if(d.mode==="alert"){g&&oe>2?(d.lostT=(d.lostT||0)+c,d.lostT>1.5&&(d.mode="search",d.searchT=4,d.lastX=v.x,d.lastZ=v.z,d.lostT=0,d.detect=.6)):d.lostT=0;const Ee=we(d,c,oe,le,X);pe=Ee[0],de=Ee[1]}for(const Ee of me)if(Ee!==d&&!Ee.dead){const _t=d.x-Ee.x,At=d.z-Ee.z,kt=Math.hypot(_t,At),dn=d.r+Ee.r;kt<dn&&kt>1e-4&&(pe+=_t/kt*(dn-kt)*6,de+=At/kt*(dn-kt)*6)}d.kbx*=Math.pow(.002,c),d.kbz*=Math.pow(.002,c);const Ve=d.x,ue=d.z;[d.x,d.z]=Z(d.x+(pe+d.kbx)*c,d.z+(de+d.kbz)*c,d.r);const ye=Math.hypot(d.x-Ve,d.z-ue)/Math.max(c,1e-4);if(d.model.position.set(d.x,0,d.z),d.model.rotation.y=Wt(d.model.rotation.y,d.face,Math.min(1,c*12)),d.walk+=ye*c*2.6,Ie(d,ye>.3),d.mat.emissive.setRGB(d.flash>0?1:d.burn>0?.25:0,d.flash>0?1:d.poisonT>0?.18:d.burn>0?.08:0,d.flash>0?1:d.slowT>0?.3:0),d.cone){const Ee=ge(d)*(d.mode==="sleep"?.3:1);d.cone.position.set(d.x,.03,d.z),d.cone.rotation.y=d.face,d.cone.scale.setScalar(Ee),d.cone.material.color.setRGB(1,1-d.detect*.8,1-d.detect),d.cone.material.opacity=.1+d.detect*.22,d.cone.visible=d.mode!=="sleep"}if(d.icon){const Ee=et(d.x,d.boss?3.6:2.2,d.z);d.icon.style.transform=`translate(${Ee.x}px, ${Ee.y}px) translate(-50%,-100%)`,d.iconT>0&&(d.iconT-=c)<=0&&d.iconKind==="alert"&&se(d,"")}}me=me.filter(d=>!d.dead),!q.cleared&&me.length===0&&k==="play"&&q.type!=="boss"&&He(!1)}function Ie(c,v,g){const d=c.parts;if(!d)return;const W=v?Math.sin(c.walk)*.7:0;if(d.legL2){d.legL.rotation.x=W,d.legR.rotation.x=-W,d.legL2.rotation.x=-W,d.legR2.rotation.x=W,d.tail&&(d.tail.rotation.y=Math.sin(Je*12)*.5);return}d.legL.rotation.x=W,d.legR.rotation.x=-W;const X=c.act==="windup"||c.act==="aim"||c.act==="bwind";d.armR.rotation.x=X?-2.4:c.act==="lunge"||c.act==="swing"?-1.2:-W*.5,d.armL.rotation.x=c.kind==="knight"?-.9:X?-1.4:W*.5,c.mode==="sleep"?(c.model.userData.rig.rotation.z=1.35,c.model.userData.rig.position.y=.25):(c.model.userData.rig.rotation.z=0,c.model.userData.rig.position.y=v?Math.abs(Math.cos(c.walk))*.05:0)}function we(c,v,g,d,W){let X=0,oe=0;const le=z,pe=(de=1)=>{X=Math.sin(d)*W*de,oe=Math.cos(d)*W*de,c.face=Wt(c.face,d,v*8)};if(c.actT-=v,c.kind==="guard"||c.kind==="hound"){const de=c.kind==="hound"?1.2:1.7;if(c.act==="windup")c.face=Wt(c.face,d,v*4),c.actT<=0&&(c.act="lunge",c.actT=c.kind==="hound"?.16:.22,c.hitThisLunge=!1,ht("swing"));else if(c.act==="lunge"){const Ve=c.kind==="hound"?10:8;X=Math.sin(c.face)*Ve,oe=Math.cos(c.face)*Ve,!c.hitThisLunge&&g<c.r+.55&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="recover",c.actT=c.kind==="hound"?.5:.6)}else c.act==="recover"?(c.kind==="hound"&&(X=-Math.sin(d)*W*.5,oe=-Math.cos(d)*W*.5),c.actT<=0&&(c.act="chase")):(pe(),g<de&&c.cd<=0&&(c.act="windup",c.actT=c.kind==="hound"?.25:.45,c.cd=1.1))}else if(c.kind==="crossbow")if(c.act==="aim")c.face=Wt(c.face,d,v*(c.actT>.25?8:.5)),c.aimLine||(c.aimLine=new bt(new Mn(.06,1),new Gn({color:16726570,transparent:!0,opacity:.5,depthWrite:!1})),c.aimLine.geometry.rotateX(-Math.PI/2),c.aimLine.geometry.translate(0,0,.5),n.add(c.aimLine)),c.aimLine.position.set(c.x,.9,c.z),c.aimLine.rotation.y=c.face,c.aimLine.scale.z=14,c.aimLine.material.opacity=c.actT<.25?.9:.35,c.actT<=0&&(n.remove(c.aimLine),c.aimLine=null,at.push({x:c.x+Math.sin(c.face)*.5,z:c.z+Math.cos(c.face)*.5,vx:Math.sin(c.face)*12,vz:Math.cos(c.face)*12,life:1.6,src:c}),ht("bolt"),c.act="reload",c.actT=1.6);else{c.aimLine&&(n.remove(c.aimLine),c.aimLine=null);const de=g<4?-1:g>8?1:0,Ve=Math.sin(Je*.7+c.walk)>0?1:-1;X=Math.sin(d)*W*de+Math.cos(d)*W*.4*Ve,oe=Math.cos(d)*W*de-Math.sin(d)*W*.4*Ve,c.face=Wt(c.face,d,v*6),c.act==="reload"&&c.actT>0||g<11&&Mt(c.x,c.z,le.x,le.z)&&c.cd<=0&&(c.act="aim",c.actT=.85,c.cd=.3)}else c.kind==="knight"&&(c.act==="stun"?c.actT<=0&&(c.act="chase"):c.act==="windup"?(c.face=Wt(c.face,d,v*3),c.actT<=0&&(c.act="swing",c.actT=.2,ht("swing"),g<2.2&&Math.abs(gi(c.face,d))<1.1&&xe(1,c.x,c.z,c))):c.act==="swing"?c.actT<=0&&(c.act="chase",c.cd=1.2):c.act==="cwind"?(c.face=Wt(c.face,d,v*5),c.actT<=0&&(c.act="charge",c.actT=.55,c.hitThisLunge=!1,ht("swing"))):c.act==="charge"?(X=Math.sin(c.face)*10,oe=Math.cos(c.face)*10,!c.hitThisLunge&&g<c.r+.5&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(c.act="stun",c.actT=1,Et(c.x,2.2,c.z,"BENOMMEN","dmg block",.8))):(pe(.9),g<2&&c.cd<=0?(c.act="windup",c.actT=.6):g>4&&g<9&&c.cd<=0&&Math.random()<v*.4&&(c.act="cwind",c.actT=.7,c.cd=4)));return[X,oe]}function Oe(c,v,g,d,W){let X=0,oe=0;const le=c.boss;c.barShown||(c.barShown=!0),o.setBoss(le.name,c.hp/c.maxHp),c.phase===1&&c.hp<c.maxHp*.5&&(c.phase=2,c.speed*=1.2,o.toast("Er wird wütend!",1.4),Qe=.5),c.actT-=v;const pe=()=>{const Ve=le.attacks.filter(ye=>ye!==c.lastAtk&&!(ye.startsWith("summon")&&(me.length>3||c.summons>=(c.phase===2?3:1)))),ue=Ve[Math.floor(Math.random()*Ve.length)];return c.lastAtk=ue,ue};if(c.act==="idle"||c.act==="chase")return X=Math.sin(d)*W,oe=Math.cos(d)*W,c.face=Wt(c.face,d,v*6),c.actT<=0&&(c.cur=pe(),c.act="bwind",c.step=0,c.actT=c.cur==="combo"?.1:.75,c.cur==="dash"&&(c.dashDir=d)),[X,oe];const de=()=>{c.act="chase",c.actT=c.phase===2?1:1.6};if(c.cur==="combo")c.act==="bwind"?(X=Math.sin(d)*W*1.3,oe=Math.cos(d)*W*1.3,c.face=Wt(c.face,d,v*8),(g<2.6||c.actT<-2)&&(c.act="swingw",c.actT=.42)):c.act==="swingw"&&(c.face=Wt(c.face,d,v*3),c.actT<=0&&(ht("swing"),Lt(c.x+Math.sin(c.face)*1.6,.8,c.z+Math.cos(c.face)*1.6,16777215,8,3),g<3&&Math.abs(gi(c.face,d))<1.2&&xe(1,c.x,c.z,c),c.step++,c.step<(c.phase===2?3:2)?(c.act="swingw",c.actT=.38):de()));else if(c.cur==="dash")c.tele||(c.tele=new bt(new Mn(1.4,1),new Gn({color:16726570,transparent:!0,opacity:.35,depthWrite:!1})),c.tele.geometry.rotateX(-Math.PI/2),c.tele.geometry.translate(0,0,.5),n.add(c.tele)),c.act==="bwind"?(c.dashDir=Wt(c.dashDir,d,v*2),c.face=c.dashDir,c.tele.position.set(c.x,.05,c.z),c.tele.rotation.y=c.dashDir,c.tele.scale.z=9,c.actT<=0&&(c.act="dashing",c.actT=.5,c.hitThisLunge=!1,ht("swing"))):c.act==="dashing"?(X=Math.sin(c.dashDir)*16,oe=Math.cos(c.dashDir)*16,!c.hitThisLunge&&g<1.4&&(c.hitThisLunge=!0,xe(1,c.x,c.z,c)),c.actT<=0&&(n.remove(c.tele),c.tele=null,c.act="stun",c.actT=.7)):c.act==="stun"&&c.actT<=0&&de();else if(c.cur==="volley"||c.cur==="spear"){if(c.face=Wt(c.face,d,v*5),c.actT<=0){const Ve=c.cur==="spear"?3:c.phase===2?13:9,ue=c.cur==="spear"?.25:1.6;for(let ye=0;ye<Ve;ye++){const Ee=c.face+(ye-(Ve-1)/2)*(ue/Math.max(1,Ve-1));at.push({x:c.x+Math.sin(Ee),z:c.z+Math.cos(Ee),vx:Math.sin(Ee)*(c.cur==="spear"?15:9),vz:Math.cos(Ee)*(c.cur==="spear"?15:9),life:2,src:c,big:c.cur==="spear"})}ht("bolt"),c.step++,c.cur==="volley"&&c.step<(c.phase===2?2:1)?c.actT=.6:de()}}else if(c.cur==="coinbombs"){if(c.act==="bwind"&&c.actT<=0){const Ve=c.phase===2?7:5;for(let ue=0;ue<Ve;ue++){const ye=Math.random()*Vn,Ee=ue===0?0:1+Math.random()*3.5,_t=ti(z.x+Math.cos(ye)*Ee,-Wn/2+1,Wn/2-1),At=ti(z.z+Math.sin(ye)*Ee,-wn/2+1,wn/2-1),kt=new bt(O,new Gn({color:16756768,transparent:!0,opacity:.35,depthWrite:!1}));kt.position.set(_t,.05,At),kt.scale.setScalar(1.5),n.add(kt),Le.push({x:_t,z:At,t:0,dur:1.2+ue*.08,r:1.5,mesh:kt,sx:c.x,sz:c.z})}de()}}else if(c.cur.startsWith("summon")&&c.actT<=0){c.summons++;const Ve=c.cur==="summonHounds"?"hound":c.cur==="summonKnights"?"knight":"guard",ue=Ve==="knight"?1:2;for(let ye=0;ye<ue;ye++){const Ee=(ye-.5)*6,_t=-wn/2+2;re({kind:Ve,x:Ee,z:_t,mode:"alert",face:0},{alert:!0}),Ut(Ee,1,_t,16777215,12,2)}o.hint(`${le.name} ruft Verstärkung!`,1.5),de()}return[X,oe]}function Ge(c){var g;const v=D.stats;for(const d of Ce){if(v.homing&&!d.knife){let le=null,pe=6;for(const de of me){if(d.hits.has(de))continue;const Ve=Math.hypot(de.x-d.x,de.z-d.z);Ve<pe&&Math.abs(gi(d.dir,an(d.x,d.z,de.x,de.z)))<1.2&&(pe=Ve,le=de)}if(le){d.dir=Wt(d.dir,an(d.x,d.z,le.x,le.z),Math.min(1,c*3*v.homing));const de=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*de,d.vz=Math.cos(d.dir)*de}}const W=d.x+d.vx*c,X=d.z+d.vz*c;d.dist+=Math.hypot(d.vx,d.vz)*c,d.life-=c;let oe=!1;for(const le of q.colliders)if(le.arrows&&!le.low&&Kt(d.x,d.z,W,X,le)){oe=!0;break}if(oe){d.life=-1,Lt(W,d.y,X,13144152,3,1.5,.05,.3);continue}for(const le of me){if(le.dead||d.hits.has(le))continue;const pe=le.r+.12*d.scale,de=W-d.x,Ve=X-d.z,ue=de*de+Ve*Ve||1,ye=ti(((le.x-d.x)*de+(le.z-d.z)*Ve)/ue,0,1);if(Math.hypot(d.x+de*ye-le.x,d.z+Ve*ye-le.z)>pe)continue;d.hits.add(le);let Ee=d.dmg*(v.overdraw&&!d.comp?1+Math.min(1,d.dist/8)*.6*v.overdraw:1);const _t=ae(le,Ee,{crit:d.crit,dir:d.dir});if(_t!==!1&&!d.knife&&!d.comp&&st(le,d),_t===!1){d.life=-1;break}if(d.ric>0){let At=null,kt=6;for(const dn of me){if(dn===le||dn.dead||d.hits.has(dn))continue;const _l=Math.hypot(dn.x-le.x,dn.z-le.z);_l<kt&&(kt=_l,At=dn)}if(At){d.ric--,d.dir=an(le.x,le.z,At.x,At.z);const dn=Math.hypot(d.vx,d.vz);d.vx=Math.sin(d.dir)*dn,d.vz=Math.cos(d.dir)*dn,d.life=Math.max(d.life,.5),d.x=le.x,d.z=le.z;break}}if(d.pierce>0){d.pierce--;continue}d.life=-1;break}d.life>0&&(d.x=W,d.z=X)}Ce=Ce.filter(d=>d.life>0);for(const d of at){d.x+=d.vx*c,d.z+=d.vz*c,d.life-=c;for(const W of q.colliders)if(W.arrows&&!W.low&&!W.border&&(W.kind==="circle"?Math.hypot(d.x-W.x,d.z-W.z)<W.r:d.x>W.x0&&d.x<W.x1&&d.z>W.z0&&d.z<W.z1)){d.life=-1,Lt(d.x,.9,d.z,9080988,3,1.5,.05,.3);break}d.life>0&&Math.hypot(d.x-z.x,d.z-z.z)<(d.big?.6:.42)&&(d.life=-1,xe(1,d.x-d.vx*.05,d.z-d.vz*.05,(g=d.src)!=null&&g.dead?null:d.src)),(Math.abs(d.x)>Wn/2+1||Math.abs(d.z)>wn/2+1)&&(d.life=-1)}at=at.filter(d=>d.life>0);for(const d of Le){d.t+=c;const W=d.t/d.dur;d.mesh.material.opacity=.25+W*.45,d.mesh.scale.setScalar(d.r*(.4+.6*Math.min(1,W*1.5))),d.t>=d.dur&&(d.done=!0,n.remove(d.mesh),ht("boom"),Lt(d.x,.3,d.z,16765002,14,4,.1,.6),Ut(d.x,.4,d.z,16752672,14,3,.2,.4),Qe=Math.max(Qe,.2),Math.hypot(z.x-d.x,z.z-d.z)<d.r&&xe(1,d.x,d.z))}Le=Le.filter(d=>!d.done)}function st(c,v){const g=D.stats;if(g.fire&&(c.burn=3,c.burnDps=g.fire+1),g.frost&&(c.slowT=2,c.slowF=.25+.15*g.frost),g.poison&&(c.poison=Math.min(12,c.poison+g.poison),c.poisonT=4),g.blast){const d=1+.4*g.blast;Ut(c.x,.8,c.z,16752704,10,3,.16,.35),Lt(c.x,.6,c.z,16765056,6,3,.08,.4);for(const W of me)W!==c&&!W.dead&&Math.hypot(W.x-c.x,W.z-c.z)<d&&ae(W,v.dmg*.6,{dot:!0})}if(g.spark&&Math.random()<.15*g.spark){let d=c;const W=new Set([c]);for(let X=0;X<3;X++){let oe=null,le=4.5;for(const pe of me){if(W.has(pe)||pe.dead)continue;const de=Math.hypot(pe.x-d.x,pe.z-d.z);de<le&&(le=de,oe=pe)}if(!oe)break;W.add(oe);for(let pe=0;pe<=8;pe++)Ze.push({x:Sr(d.x,oe.x,pe/8),y:1.1+Math.random()*.2,z:Sr(d.z,oe.z,pe/8),vx:0,vy:0,vz:0,life:.25,t:0,s:.1,c:11065599});ae(oe,v.dmg*1.5,{dot:!0}),d=oe}}}function ot(c,v,g){let d=null,W=g;for(const X of me){if(X.dead)continue;const oe=Math.hypot(X.x-c,X.z-v);oe<W&&(W=oe,d=X)}return d}function Be(c){const v=ne;if(!v)return;const g=D.stats.compLevel;v.cd-=c;const d=ot(z.x,z.z,7),W=d&&(d.mode==="alert"||["john","wolf"].includes(v.id)&&d.mode==="alert");let X=z.x+Math.cos(z.face)*1.1,oe=z.z-Math.sin(z.face)*1.1+.2;const le=v.id==="john"||v.id==="wolf";le&&W&&(X=d.x,oe=d.z);const pe=Math.hypot(X-v.x,oe-v.z),de=(le?v.id==="wolf"?7:5:5.5)*(pe>4?1.6:1);let Ve=!1;if(pe>(le&&W?d.r+.6:.6)){const ye=an(v.x,v.z,X,oe);[v.x,v.z]=Z(v.x+Math.sin(ye)*de*c,v.z+Math.cos(ye)*de*c,.3),v.face=Wt(v.face,ye,c*8),Ve=!0}Math.hypot(z.x-v.x,z.z-v.z)>12&&(v.x=z.x,v.z=z.z+1);const ue=v.parts;if(v.id==="john"||v.id==="wolf")W&&Math.hypot(d.x-v.x,d.z-v.z)<d.r+.9&&v.cd<=0&&(v.cd=v.id==="wolf"?.7:1.1,v.swing=.25,ae(d,(v.id==="wolf"?1.5:2)+g,{dir:v.face,kbForce:v.id==="john"?6:2,dot:!1}),ht("swing"));else if(v.id==="marian"||v.id==="will"){const ye=ot(v.x,v.z,v.id==="marian"?9:7);if(ye&&ye.mode==="alert"&&v.cd<=0&&Mt(v.x,v.z,ye.x,ye.z)){v.cd=v.id==="marian"?Math.max(.7,1.7-.2*g):Math.max(.5,1.4-.2*g);const Ee=an(v.x,v.z,ye.x,ye.z);v.face=Ee,Ce.push({x:v.x,z:v.z,y:.9,dir:Ee,vx:Math.sin(Ee)*16,vz:Math.cos(Ee)*16,life:.8,dmg:v.id==="marian"?1.4+.5*g:1+.5*g,crit:!1,pierce:0,ric:0,hits:new Set,dist:0,scale:v.id==="will"?.6:.9,knife:v.id==="will",comp:!0,trail:new Ye(v.id==="marian"?10475775:16738922)}),v.id==="marian"&&(ye.mark=4),v.swing=.2}}else if(v.id==="hamster"){const ye=ot(v.x,v.z,3.8);if(ye&&ye.mode==="alert"&&v.cd<=0&&(v.cd=Math.max(1.2,3.2-.4*g),v.breath=.6,v.face=an(v.x,v.z,ye.x,ye.z)),v.breath>0){v.breath-=c;for(let Ee=0;Ee<3;Ee++){const _t=v.face+(Math.random()-.5)*.6,At=4+Math.random()*3;Ze.push({x:v.x+Math.sin(v.face)*.3,y:.45,z:v.z+Math.cos(v.face)*.3,vx:Math.sin(_t)*At,vy:.5,vz:Math.cos(_t)*At,life:.4,t:0,s:.14,c:Math.random()<.5?16742954:16765002})}if(v.fireTick=(v.fireTick||0)+c,v.fireTick>.15){v.fireTick=0;for(const Ee of me)Math.hypot(Ee.x-v.x,Ee.z-v.z)<3&&Math.abs(gi(v.face,an(v.x,v.z,Ee.x,Ee.z)))<.5&&(ae(Ee,.35+.25*g,{dot:!0}),Ee.burn=2,Ee.burnDps=1+g*.5)}}}else v.id==="tuck"?(v.t+=c,v.t>Math.max(14,34-5*g)&&z.hp<D.stats.maxHp&&(v.t=0,Ue(1),v.swing=.4)):v.id==="alan"&&Math.random()<c*3&&Ze.push({x:v.x+(Math.random()-.5)*.6,y:1.4,z:v.z,vx:Math.random()-.5,vy:1.2,vz:0,life:.9,t:0,s:.09,c:15251711});if(v.swing=Math.max(0,v.swing-c),v.model.position.set(v.x,0,v.z),v.model.rotation.y=Wt(v.model.rotation.y,v.face,Math.min(1,c*10)),v.walk+=(Ve?de:0)*c*2.4,ue){const ye=Ve?Math.sin(v.walk)*.7:0;ue.legL2?(ue.legL.rotation.x=ye,ue.legR.rotation.x=-ye,ue.legL2.rotation.x=-ye,ue.legR2.rotation.x=ye):(ue.legL.rotation.x=ye,ue.legR.rotation.x=-ye,ue.armR&&(ue.armR.rotation.x=v.swing>0?-2:-ye*.5),ue.armL&&(ue.armL.rotation.x=ye*.5))}v.model.userData.small&&(v.model.userData.rig.position.y=Ve?Math.abs(Math.sin(v.walk*1.5))*.12:0)}let xt=0;function Xt(c){const v=D.stats.arrowRain;if(v&&(xt+=c,xt>5-v)){const g=me.filter(le=>le.mode==="alert"&&!le.dead);if(!g.length)return;xt=0;const d=g[Math.floor(Math.random()*g.length)],W=d.x,X=d.z,oe=new bt(O,new Gn({color:16777215,transparent:!0,opacity:.25,depthWrite:!1}));oe.position.set(W,.05,X),oe.scale.setScalar(1.4),n.add(oe),setTimeout(()=>{if(n.remove(oe),!!D){for(let le=0;le<10;le++)Ze.push({x:W+(Math.random()-.5)*2,y:3+Math.random(),z:X+(Math.random()-.5)*2,vx:0,vy:-14,vz:0,life:.22,t:0,s:.07,c:16773312});for(const le of me)Math.hypot(le.x-W,le.z-X)<1.5&&ae(le,D.stats.dmg*2,{dot:!0});ht("hit")}},500)}}function Ft(c){const v=D.stats;for(const g of ie){g.t+=c,g.kind!=="orb"?(g.vy-=18*c,g.y+=g.vy*c,g.y<.25&&(g.y=.25,g.vy=Math.abs(g.vy)*.35,g.vx*=.6,g.vz*=.6),g.x+=g.vx*c,g.z+=g.vz*c,g.vx*=.97,g.vz*=.97):g.y=1+Math.sin(g.t*3)*.15;const d=Math.hypot(z.x-g.x,z.z-g.z),W=g.kind==="coin"?v.magnet:g.kind==="heart"?1.2:0;if(g.t>.45&&d<W){const X=an(g.x,g.z,z.x,z.z),oe=9;g.x+=Math.sin(X)*oe*c,g.z+=Math.cos(X)*oe*c}(ne==null?void 0:ne.id)==="much"&&g.kind==="coin"&&g.t>.6&&Math.hypot(ne.x-g.x,ne.z-g.z)<1.2&&(g.x=z.x,g.z=z.z),d<(g.kind==="orb"?.9:.55)&&g.t>.3&&(g.kind==="coin"?(D.gold+=g.value,ht("coin"),g.done=!0):g.kind==="heart"?z.hp<v.maxHp&&(Ue(1),g.done=!0):g.kind==="orb"&&(g.done=!0,Ne(g.elite?"Elite-Segen":"Wähle einen Segen",g.elite?"rare":"common"))),g.mesh.position.set(g.x,g.y,g.z),g.mesh.rotation.y=g.t*3,g.done&&n.remove(g.mesh)}ie=ie.filter(g=>!g.done)}function wt(c){let v=0;for(const g of Ce)G.set(0,g.dir,0),N.setFromEuler(G),L.setScalar(g.scale*(g.knife?.7:1)),T.set(g.x,g.y,g.z),$.compose(T,N,L),u.setMatrixAt(v++,$),Math.random()<.7&&Ze.length<380&&Ze.push({x:g.x-Math.sin(g.dir)*.4,y:g.y,z:g.z-Math.cos(g.dir)*.4,vx:0,vy:0,vz:0,life:.18,t:0,s:.07*g.scale,c:g.trail.getHex()});u.count=v,u.instanceMatrix.needsUpdate=!0,v=0;for(const g of at)G.set(0,Math.atan2(g.vx,g.vz),0),N.setFromEuler(G),L.setScalar(g.big?2.2:1),T.set(g.x,.9,g.z),$.compose(T,N,L),h.setMatrixAt(v++,$),Math.random()<.5&&Ze.length<380&&Ze.push({x:g.x,y:.9,z:g.z,vx:0,vy:0,vz:0,life:.15,t:0,s:.07,c:16738890});h.count=v,h.instanceMatrix.needsUpdate=!0,v=0;for(const g of rt){if(g.t+=c,g.t>g.life)continue;g.vy-=g.g*c,g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c,g.y<g.s/2&&(g.y=g.s/2,g.vy*=-.3,g.vx*=.7,g.vz*=.7);const d=1-Math.max(0,(g.t-g.life*.6)/(g.life*.4));G.set(g.t*5,g.t*3,0),N.setFromEuler(G),L.setScalar(g.s*d),T.set(g.x,g.y,g.z),$.compose(T,N,L),_.setMatrixAt(v,$),B.set(g.c),_.setColorAt(v,B),v++}rt=rt.filter(g=>g.t<=g.life),_.count=v,_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),v=0;for(const g of Ze){if(g.t+=c,g.t>g.life)continue;g.x+=g.vx*c,g.y+=g.vy*c,g.z+=g.vz*c;const d=1-g.t/g.life;N.identity(),L.setScalar(g.s*(.4+d*.6)),T.set(g.x,g.y,g.z),$.compose(T,N,L),E.setMatrixAt(v,$),B.set(g.c).multiplyScalar(d),E.setColorAt(v,B),v++}Ze=Ze.filter(g=>g.t<=g.life),E.count=v,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),v=0;for(const g of fe){g.t+=c;const d=g.t<.3?g.t/.3:g.t>g.dur-.8?Math.max(0,(g.dur-g.t)/.8):1;for(const[W,X,oe]of g.seeds){if(v>=255)break;const le=g.x+Math.cos(W+g.t*.3)*X*g.r*.85,pe=g.z+Math.sin(W+g.t*.3)*X*g.r*.85;G.set(g.t+W,W,0),N.setFromEuler(G),L.setScalar((.35+oe*.4)*d*(g.r/3)*1.15+.01),T.set(le,.4+oe*1.2+Math.sin(g.t*2+W)*.1,pe),$.compose(T,N,L),w.setMatrixAt(v++,$)}I.color.set(g.poison?13166776:14673130)}fe=fe.filter(g=>g.t<g.dur),w.count=v,w.instanceMatrix.needsUpdate=!0,v=0;for(const g of Pe){if(g.x>999)continue;g.ph+=c;const d=g.kind==="snow"?1.2:g.kind==="pollen"?.25:.9;g.y-=d*c,g.x+=Math.sin(g.ph*1.3)*c*(g.kind==="pollen"?.3:.8)+c*.3,g.z+=Math.cos(g.ph)*c*.3,g.y<0&&(g.y=9+Math.random()*2,g.x=ut.x+(Math.random()-.5)*26,g.z=ut.z+(Math.random()-.5)*30),G.set(g.ph*2,g.ph,0),N.setFromEuler(G),L.set(g.s,g.kind==="leaves"||g.kind==="petals"?g.s*.3:g.s,g.s),T.set(g.x,g.y,g.z),$.compose(T,N,L),R.setMatrixAt(v,$),B.set(g.c),R.setColorAt(v,B),v++}R.count=v,R.instanceMatrix.needsUpdate=!0,R.instanceColor&&(R.instanceColor.needsUpdate=!0);for(const g of qe){g.t+=c,g.y+=g.vy*c,g.vy*=.92;const d=et(g.x,g.y,g.z);g.el.style.transform=`translate(${d.x}px, ${d.y}px) translate(-50%,-100%)`,g.el.style.opacity=String(Math.min(1,(g.life-g.t)/.25)),g.t>=g.life&&o.freeLabel(g.el)}qe=qe.filter(g=>g.t<g.life)}function nn(c){var v,g;for(const d of q.gates){d.opening&&!d.open&&(d.bars.position.y-=c*3,d.bars.position.y<-2.2&&(d.open=!0,d.bars.visible=!1));const W=et(d.x,3.1,d.z);d.label.style.transform=`translate(${W.x}px, ${W.y}px) translate(-50%,-100%)`,d.label.style.opacity=q.cleared?"1":"0.55"}for(const d of q.special){if(d.label&&!d.done){const W=et(d.x,1.9,d.z);d.label.style.transform=`translate(${W.x}px, ${W.y}px) translate(-50%,-100%)`}d.mesh&&d.kind==="pedestal"&&(d.mesh.rotation.y+=c*1.5),d.kind==="campfire"||(v=q.camps)!=null&&v.length}for(const d of[...q.camps,...q.special.filter(W=>W.kind==="campfire")])Math.random()<c*14&&Ze.push({x:d.x+(Math.random()-.5)*.4,y:.25,z:d.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*.4,vy:1.5+Math.random(),vz:(Math.random()-.5)*.4,life:.6,t:0,s:.14,c:Math.random()<.5?16742954:16765002});if((g=z.hold)!=null&&g.el){const d=et(z.hold.x,1.2,z.hold.z);z.hold.el.style.transform=`translate(${d.x}px, ${d.y}px)`}}let De=0;function rn(c,v=!1){const g=innerWidth/innerHeight,d=g<1,W=d?11:Math.min(16,9.5+g*3.6),X=De||W/2/(Math.tan(Tl.degToRad(r.fov/2))*g),oe=X*.74,le=X*.67;n.fog.near=X+6,n.fog.far=X+40;let pe=0,de=0;z&&(pe=ti(z.x,-Wn/2+(d?4:7),Wn/2-(d?4:7)),de=ti(z.z-.8,-wn/2+3,wn/2-4));const Ve=v?1:Math.min(1,c*5);ut.x=Sr(ut.x,pe,Ve),ut.z=Sr(ut.z,de,Ve),pt.set(ut.x,oe,ut.z+le),r.position.copy(pt),Qe>0&&(r.position.x+=(Math.random()-.5)*Qe,r.position.y+=(Math.random()-.5)*Qe,Qe=Math.max(0,Qe-c*1.5)),r.lookAt(ut.x,0,ut.z)}function mt(c){o.setHearts(z.hp,D.stats.maxHp,z.shieldLeft),o.setGold(D.gold),o.setCooldown("btn-roll",z.rollCd/D.stats.rollCd),o.setCooldown("btn-smoke",z.smokeCd/D.stats.smokeCd),o.tick(c)}let cn=performance.now();function bn(c){requestAnimationFrame(bn);let v=Math.min(.05,(c-cn)/1e3);if(cn=c,A=v,Je+=v,k==="play"&&D){Bt>0&&(Bt-=v,v*=.08);const g=et(z.x,1,z.z);f.update(g),q.rewardPending=()=>ie.some(d=>d.kind==="orb"),fa(v),k==="play"&&(Ae(v),Be(v),Ge(v),Xt(v),Ft(v),nn(v)),rn(v),z&&mt(v),wt(v)}else k==="menu"?(qt&&qt.visible&&(ds(),Ur(v),wt(v)),o.tick(v)):(z&&(rn(v),wt(v)),o.tick(v));t.render(n,r)}function zn(){const c=innerWidth,v=innerHeight;t.setSize(c,v,!1),r.aspect=c/v,r.fov=40,r.far=200,r.updateProjectionMatrix()}addEventListener("resize",zn),zn(),document.getElementById("btn-pause").addEventListener("click",c=>{c.stopPropagation(),Jn()}),document.addEventListener("visibilitychange",()=>{document.hidden&&k==="play"&&Jn()}),addEventListener("keydown",c=>{(c.code==="Escape"||c.code==="KeyP")&&(k==="play"?Jn():k==="paused"&&Tt())});function Jn(){k==="play"&&(k="paused",f.clearSticks(),o.pause({resume:Tt,muted:Lc,toggleMute:()=>$g(!Lc()),quit:()=>{o.close(),k="play",_n(!1)},info:`${D.map.name} · Bogen: ${Yi.find(c=>c.id===D.bow).name}${D.companion?" · "+Ii.find(c=>c.id===D.companion).name:""}<br/>Gold im Beutel: ${Math.round(D.gold)}`}))}function Tt(){o.close(),k="play",cn=performance.now()}Ln(),Nr(),Zn="title",o.title(()=>{vr(),zi()}),requestAnimationFrame(bn),window.__game={ready:!0,get state(){return k},get run(){return D},get enemies(){return me},get player(){return z},get pickups(){return ie},get room(){return q},startRun:()=>{vr(),K()},enterRoom:c=>{D.depth=c==="boss"?10:D.depth,Te(c)},save:()=>l,openCards:Ne,killAll:()=>{for(const c of[...me])ae(c,9999,{dot:!0})},cam:c=>{De=c}}}Zg();
