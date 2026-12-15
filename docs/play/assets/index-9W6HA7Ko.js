var sf=Object.defineProperty;var of=(n,t,e)=>t in n?sf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Jt=(n,t,e)=>of(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="180",af=0,yl=1,cf=2,Yh=1,Kh=2,Jn=3,Zn=0,Qe=1,Nn=2,pi=0,fr=1,La=2,Sl=3,bl=4,lf=5,wi=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,_f=203,Da=204,Ia=205,xf=206,vf=207,Mf=208,yf=209,Sf=210,bf=211,Ef=212,Tf=213,wf=214,Ua=0,Na=1,Fa=2,_r=3,Oa=4,Ba=5,za=6,ka=7,yo=0,Af=1,Rf=2,mi=0,Cf=1,Pf=2,Lf=3,Df=4,If=5,Uf=6,Nf=7,Jh=300,xr=301,vr=302,Ha=303,Va=304,So=306,Ga=1e3,Ri=1001,Wa=1002,dn=1003,Ff=1004,bs=1005,Fn=1006,Oo=1007,Ci=1008,zn=1009,jh=1010,Zh=1011,Qr=1012,Fc=1013,Ni=1014,On=1015,hs=1016,Oc=1017,Bc=1018,ts=1020,$h=35902,Qh=35899,tu=1021,eu=1022,Pn=1023,es=1026,ns=1027,zc=1028,kc=1029,nu=1030,Hc=1031,Vc=1033,js=33776,Zs=33777,$s=33778,Qs=33779,Xa=35840,qa=35841,Ya=35842,Ka=35843,Ja=36196,ja=37492,Za=37496,$a=37808,Qa=37809,tc=37810,ec=37811,nc=37812,ic=37813,rc=37814,sc=37815,oc=37816,ac=37817,cc=37818,lc=37819,hc=37820,uc=37821,fc=36492,dc=36494,pc=36495,mc=36283,gc=36284,_c=36285,xc=36286,Of=3200,Bf=3201,Gc=0,zf=1,hi="",ln="srgb",Mr="srgb-linear",co="linear",ge="srgb",Gi=7680,El=519,kf=512,Hf=513,Vf=514,iu=515,Gf=516,Wf=517,Xf=518,qf=519,Tl=35044,wl="300 es",Bn=2e3,lo=2001;class wr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Al=1234567;const qr=Math.PI/180,is=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Wc(n,t){return(n%t+t)%t}function Yf(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Kf(n,t,e){return n!==t?(e-n)/(t-n):0}function Yr(n,t,e){return(1-e)*n+e*t}function Jf(n,t,e,i){return Yr(n,t,1-Math.exp(-e*i))}function jf(n,t=1){return t-Math.abs(Wc(n,t*2)-t)}function Zf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $f(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Qf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function td(n,t){return n+Math.random()*(t-n)}function ed(n){return n*(.5-Math.random())}function nd(n){n!==void 0&&(Al=n);let t=Al+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function id(n){return n*qr}function rd(n){return n*is}function sd(n){return(n&n-1)===0&&n!==0}function od(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ad(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cd(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),p=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ar(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Rl={DEG2RAD:qr,RAD2DEG:is,generateUUID:Bi,clamp:Qt,euclideanModulo:Wc,mapLinear:Yf,inverseLerp:Kf,lerp:Yr,damp:Jf,pingpong:jf,smoothstep:Zf,smootherstep:$f,randInt:Qf,randFloat:td,randFloatSpread:ed,seededRandom:nd,degToRad:id,radToDeg:rd,isPowerOfTwo:sd,ceilPowerOfTwo:od,floorPowerOfTwo:ad,setQuaternionFromProperEuler:cd,normalize:Ze,denormalize:ar};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zi{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*x,E=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const A=Math.sqrt(b),w=Math.atan2(A,d*E);m=Math.sin(m*w)/A,a=Math.sin(a*w)/A}const _=a*E;if(c=c*m+f*_,l=l*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new D,Cl=new zi;class jt{constructor(t,e,i,r,s,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],E=r[1],b=r[4],_=r[7],A=r[2],w=r[5],C=r[8];return s[0]=o*x+a*E+c*A,s[3]=o*m+a*b+c*w,s[6]=o*d+a*_+c*C,s[1]=l*x+h*E+u*A,s[4]=l*m+h*b+u*w,s[7]=l*d+h*_+u*C,s[2]=f*x+p*E+g*A,s[5]=f*m+p*b+g*w,s[8]=f*d+p*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,p=l*s-o*c,g=e*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zo.makeScale(t,e)),this}rotate(t){return this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new jt;function ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){const n=ho("canvas");return n.style.display="block",n}const Pl={};function rs(n){n in Pl||(Pl[n]=!0,console.warn(n))}function hd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Ll=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ge&&(r.r=jn(r.r),r.g=jn(r.g),r.b=jn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:t,whitePoint:i,transfer:co,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}const ce=ud();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Wi;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wi===void 0&&(Wi=ho("canvas")),Wi.width=t.width,Wi.height=t.height;const r=Wi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Wi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ho("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=jn(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ko(r[o].image)):s.push(ko(r[o]))}else s=ko(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function ko(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const Ho=new D;class Ke extends wr{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,i=Ri,r=Ri,s=Fn,o=Ci,a=Pn,c=zn,l=Ke.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Bi(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ho).x}get height(){return this.source.getSize(Ho).y}get depth(){return this.source.getSize(Ho).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Jh;Ke.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,_=(p+1)/2,A=(d+1)/2,w=(h+f)/4,C=(u+x)/4,L=(g+m)/4;return b>_&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=w/i,s=C/i):_>A?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=w/r,s=L/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=C/s,r=L/s),this.set(i,r,s,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class md extends wr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new Ke(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Xc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends md{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class su extends Ke{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends Ke{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(s,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Es.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Es.copy(i.boundingBox)),Es.applyMatrix4(t.matrixWorld),this.union(Es)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Ts.subVectors(this.max,Dr),Xi.subVectors(t.a,Dr),qi.subVectors(t.b,Dr),Yi.subVectors(t.c,Dr),ni.subVectors(qi,Xi),ii.subVectors(Yi,qi),xi.subVectors(Xi,Yi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-xi.z,xi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,xi.z,0,-xi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-xi.y,xi.x,0];return!Vo(e,Xi,qi,Yi,Ts)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,Xi,qi,Yi,Ts))?!1:(ws.crossVectors(ni,ii),e=[ws.x,ws.y,ws.z],Vo(e,Xi,qi,Yi,Ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Gn=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,Es=new ki,Xi=new D,qi=new D,Yi=new D,ni=new D,ii=new D,xi=new D,Dr=new D,Ts=new D,ws=new D,vi=new D;function Vo(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vi.fromArray(n,s);const a=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const _d=new ki,Ir=new D,Go=new D;class us{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_d.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);const e=Ir.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ir,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Go)),this.expandByPoint(Ir.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wn=new D,Wo=new D,As=new D,ri=new D,Xo=new D,Rs=new D,qo=new D;class ou{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Wo.copy(t).add(e).multiplyScalar(.5),As.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(Wo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(As),a=ri.dot(this.direction),c=-ri.dot(As),l=ri.lengthSq(),h=Math.abs(1-o*o);let u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wo).addScaledVector(As,f),p}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,r,s){Xo.subVectors(e,t),Rs.subVectors(i,t),qo.crossVectors(Xo,Rs);let o=this.direction.dot(qo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);const c=a*this.direction.dot(Rs.crossVectors(ri,Rs));if(c<0)return null;const l=a*this.direction.dot(Xo.cross(ri));if(l<0||c+l>o)return null;const h=-a*ri.dot(qo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,i,r,s,o,a,c,l,h,u,f,p,g,x,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,f,p,g,x,m)}set(t,e,i,r,s,o,a,c,l,h,u,f,p,g,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Ki.setFromMatrixColumn(t,0).length(),s=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,p=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,p=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,p=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,vd)}lookAt(t,e,i){const r=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),si.crossVectors(i,an),si.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),si.crossVectors(i,an)),si.normalize(),Cs.crossVectors(an,si),r[0]=si.x,r[4]=Cs.x,r[8]=an.x,r[1]=si.y,r[5]=Cs.y,r[9]=an.y,r[2]=si.z,r[6]=Cs.z,r[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],E=i[3],b=i[7],_=i[11],A=i[15],w=r[0],C=r[4],L=r[8],S=r[12],M=r[1],P=r[5],F=r[9],W=r[13],B=r[2],z=r[6],q=r[10],K=r[14],G=r[3],at=r[7],pt=r[11],vt=r[15];return s[0]=o*w+a*M+c*B+l*G,s[4]=o*C+a*P+c*z+l*at,s[8]=o*L+a*F+c*q+l*pt,s[12]=o*S+a*W+c*K+l*vt,s[1]=h*w+u*M+f*B+p*G,s[5]=h*C+u*P+f*z+p*at,s[9]=h*L+u*F+f*q+p*pt,s[13]=h*S+u*W+f*K+p*vt,s[2]=g*w+x*M+m*B+d*G,s[6]=g*C+x*P+m*z+d*at,s[10]=g*L+x*F+m*q+d*pt,s[14]=g*S+x*W+m*K+d*vt,s[3]=E*w+b*M+_*B+A*G,s[7]=E*C+b*P+_*z+A*at,s[11]=E*L+b*F+_*q+A*pt,s[15]=E*S+b*W+_*K+A*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*p-i*c*p)+x*(+e*c*p-e*l*f+s*o*f-r*o*p+r*l*h-s*c*h)+m*(+e*l*u-e*a*p-s*o*u+i*o*p+s*a*h-i*l*h)+d*(-r*a*h-e*c*u+e*a*f+r*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],E=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,b=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,_=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,A=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,w=e*E+i*b+r*_+s*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=E*C,t[1]=(x*f*s-u*m*s-x*r*p+i*m*p+u*r*d-i*f*d)*C,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*d+i*c*d)*C,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*p-i*c*p)*C,t[4]=b*C,t[5]=(h*m*s-g*f*s+g*r*p-e*m*p-h*r*d+e*f*d)*C,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*d-e*c*d)*C,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*p+e*c*p)*C,t[8]=_*C,t[9]=(g*u*s-h*x*s-g*i*p+e*x*p+h*i*d-e*u*d)*C,t[10]=(o*x*s-g*a*s+g*i*l-e*x*l-o*i*d+e*a*d)*C,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*p-e*a*p)*C,t[12]=A*C,t[13]=(h*x*r-g*u*r+g*i*f-e*x*f-h*i*m+e*u*m)*C,t[14]=(g*a*r-o*x*r-g*i*c+e*x*c+o*i*m-e*a*m)*C,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*f+e*a*f)*C,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,p=s*h,g=s*u,x=o*h,m=o*u,d=a*u,E=c*l,b=c*h,_=c*u,A=i.x,w=i.y,C=i.z;return r[0]=(1-(x+d))*A,r[1]=(p+_)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(p-_)*w,r[5]=(1-(f+d))*w,r[6]=(m+E)*w,r[7]=0,r[8]=(g+b)*C,r[9]=(m-E)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Ki.set(r[0],r[1],r[2]).length();const o=Ki.set(r[4],r[5],r[6]).length(),a=Ki.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],wn.copy(this);const l=1/s,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Bn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),p=(i+r)/(i-r);let g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Bn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===lo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Bn,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),p=-(i+r)/(i-r);let g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Bn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===lo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ki=new D,wn=new xe,xd=new D(0,0,0),vd=new D(1,1,1),si=new D,Cs=new D,an=new D,Il=new xe,Ul=new zi;class bn{constructor(t=0,e=0,i=0,r=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Il,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ul.setFromEuler(this),this.setFromQuaternion(Ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class qc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Md=0;const Nl=new D,Ji=new zi,Xn=new xe,Ps=new D,Ur=new D,yd=new D,Sd=new zi,Fl=new D(1,0,0),Ol=new D(0,1,0),Bl=new D(0,0,1),zl={type:"added"},bd={type:"removed"},ji={type:"childadded",child:null},Yo={type:"childremoved",child:null};class ze extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new D,e=new bn,i=new zi,r=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xe},normalMatrix:{value:new jt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ps.copy(t):Ps.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ur,Ps,this.up):Xn.lookAt(Ps,Ur,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),Ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}ze.DEFAULT_UP=new D(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new D,qn=new D,Ko=new D,Yn=new D,Zi=new D,$i=new D,kl=new D,Jo=new D,jo=new D,Zo=new D,$o=new _e,Qo=new _e,ta=new _e;class Cn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),An.subVectors(t,e),r.cross(An);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){An.subVectors(r,e),qn.subVectors(i,e),Ko.subVectors(t,e);const o=An.dot(An),a=An.dot(qn),c=An.dot(Ko),l=qn.dot(qn),h=qn.dot(Ko),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(o,Yn.y),c.addScaledVector(a,Yn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return $o.setScalar(0),Qo.setScalar(0),ta.setScalar(0),$o.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,i),ta.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector($o,s.x),o.addScaledVector(Qo,s.y),o.addScaledVector(ta,s.z),o}static isFrontFacing(t,e,i,r){return An.subVectors(i,e),qn.subVectors(t,e),An.cross(qn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),An.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;Zi.subVectors(r,i),$i.subVectors(s,i),Jo.subVectors(t,i);const c=Zi.dot(Jo),l=$i.dot(Jo);if(c<=0&&l<=0)return e.copy(i);jo.subVectors(t,r);const h=Zi.dot(jo),u=$i.dot(jo);if(h>=0&&u<=h)return e.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Zi,o);Zo.subVectors(t,s);const p=Zi.dot(Zo),g=$i.dot(Zo);if(g>=0&&p<=g)return e.copy(s);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector($i,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return kl.subVectors(s,r),a=(u-h)/(u-h+(p-g)),e.copy(r).addScaledVector(kl,a);const d=1/(m+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(Zi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function ea(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ce.workingColorSpace){if(t=Wc(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ea(o,s,t+1/3),this.g=ea(o,s,t),this.b=ea(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const i=au[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ce.workingToColorSpace(Ye.copy(this),t),Math.round(Qt(Ye.r*255,0,255))*65536+Math.round(Qt(Ye.g*255,0,255))*256+Math.round(Qt(Ye.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(Ye.copy(this),e);const i=Ye.r,r=Ye.g,s=Ye.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=ln){ce.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,r=Ye.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Ls);const i=Yr(oi.h,Ls.h,e),r=Yr(oi.s,Ls.s,e),s=Yr(oi.l,Ls.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new $t;$t.NAMES=au;let Ed=0;class Ar extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=fr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ia,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==Ia&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class En extends Ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new D,Ds=new ht;let Td=0;class Ln{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ds.fromBufferAttribute(this,e),Ds.applyMatrix3(t),this.setXY(e,Ds.x,Ds.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ar(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),r=Ze(r,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}}class cu extends Ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class lu extends Ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class pe extends Ln{constructor(t,e,i){super(new Float32Array(t),e,i)}}let wd=0;const xn=new xe,na=new ze,Qi=new D,cn=new ki,Nr=new ki,Ve=new D;class en extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?lu:cu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(cn.min,Nr.min),cn.expandByPoint(Ve),Ve.addVectors(cn.max,Nr.max),cn.expandByPoint(Ve)):(cn.expandByPoint(Nr.min),cn.expandByPoint(Nr.max))}cn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ve.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ve));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(Qi.fromBufferAttribute(t,l),Ve.add(Qi)),r=Math.max(r,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new D,c[L]=new D;const l=new D,h=new D,u=new D,f=new ht,p=new ht,g=new ht,x=new D,m=new D;function d(L,S,M){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(x),a[S].add(x),a[M].add(x),c[L].add(m),c[S].add(m),c[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,S=E.length;L<S;++L){const M=E[L],P=M.start,F=M.count;for(let W=P,B=P+F;W<B;W+=3)d(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const b=new D,_=new D,A=new D,w=new D;function C(L){A.fromBufferAttribute(r,L),w.copy(A);const S=a[L];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(w,S);const P=_.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,P)}for(let L=0,S=E.length;L<S;++L){const M=E[L],P=M.start,F=M.count;for(let W=P,B=P+F;W<B;W+=3)C(t.getX(W+0)),C(t.getX(W+1)),C(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ln(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new en,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new xe,Mi=new ou,Is=new us,Vl=new D,Us=new D,Ns=new D,Fs=new D,ia=new D,Os=new D,Gl=new D,Bs=new D;class Re extends ze{constructor(t=new en,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Os.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(ia.fromBufferAttribute(u,t),o?Os.addScaledVector(ia,h):Os.addScaledVector(ia.sub(e),h))}e.add(Os)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),!(Is.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Is,Vl)===null||Mi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Hl.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(Hl),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,A=b;_<A;_+=3){const w=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);r=zs(this,d,t,i,l,h,u,w,C,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const E=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);r=zs(this,o,t,i,l,h,u,E,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=E,A=b;_<A;_+=3){const w=_,C=_+1,L=_+2;r=zs(this,d,t,i,l,h,u,w,C,L),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const E=m,b=m+1,_=m+2;r=zs(this,o,t,i,l,h,u,E,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Ad(n,t,e,i,r,s,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===Zn,a),c===null)return null;Bs.copy(a),Bs.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Bs);return l<e.near||l>e.far?null:{distance:l,point:Bs.clone(),object:n}}function zs(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Us),n.getVertexPosition(c,Ns),n.getVertexPosition(l,Fs);const h=Ad(n,t,e,i,Us,Ns,Fs,Gl);if(h){const u=new D;Cn.getBarycoord(Gl,Us,Ns,Fs,u),r&&(h.uv=Cn.getInterpolatedAttribute(r,a,c,l,u,new ht)),s&&(h.uv1=Cn.getInterpolatedAttribute(s,a,c,l,u,new ht)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Cn.getNormal(Us,Ns,Fs,f.normal),h.face=f,h.barycoord=u}return h}class ei extends en{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,d,E,b,_,A,w,C,L,S){const M=_/C,P=A/L,F=_/2,W=A/2,B=w/2,z=C+1,q=L+1;let K=0,G=0;const at=new D;for(let pt=0;pt<q;pt++){const vt=pt*P-W;for(let Yt=0;Yt<z;Yt++){const ne=Yt*M-F;at[x]=ne*E,at[m]=vt*b,at[d]=B,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[d]=w>0?1:-1,h.push(at.x,at.y,at.z),u.push(Yt/C),u.push(1-pt/L),K+=1}}for(let pt=0;pt<L;pt++)for(let vt=0;vt<C;vt++){const Yt=f+vt+z*pt,ne=f+vt+z*(pt+1),he=f+(vt+1)+z*(pt+1),se=f+(vt+1)+z*pt;c.push(Yt,ne,se),c.push(ne,he,se),G+=6}a.addGroup(p,G,S),p+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=yr(n[e]);for(const r in i)t[r]=i[r]}return t}function Rd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Cd={clone:yr,merge:$e};var Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uu extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,Wl=new ht,Xl=new ht;class un extends uu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const tr=-90,er=1;class Dd extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(tr,er,t,e);r.layers=this.layers,this.add(r);const s=new un(tr,er,t,e);s.layers=this.layers,this.add(s);const o=new un(tr,er,t,e);o.layers=this.layers,this.add(o);const a=new un(tr,er,t,e);a.layers=this.layers,this.add(a);const c=new un(tr,er,t,e);c.layers=this.layers,this.add(c);const l=new un(tr,er,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class fu extends Ke{constructor(t=[],e=xr,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Id extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new fu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ei(5,5,5),s=new $n({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:pi});s.uniforms.tEquirect.value=e;const o=new Re(r,s),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Fn),new Dd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class Pi extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Yc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Yc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nd extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Fd extends Ke{constructor(t=null,e=1,i=1,r,s,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ql extends Ln{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const nr=new xe,Yl=new xe,ks=[],Kl=new ki,Od=new xe,Fr=new Re,Or=new us;class du extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ql(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Kl.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),Or.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),Yl.multiplyMatrices(i,nr),Fr.matrixWorld=Yl,Fr.raycast(t,ks);for(let o=0,a=ks.length;o<a;o++){const c=ks[o];c.instanceId=s,c.object=this,e.push(c)}ks.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fd(new Float32Array(r*this.count),r,this.count,zc,On));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const sa=new D,Bd=new D,zd=new jt;class Ei{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=sa.subVectors(i,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(sa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||zd.getNormalMatrix(t),r=this.coplanarPoint(sa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new us,kd=new ht(.5,.5),Hs=new D;class Kc{constructor(t=new Ei,e=new Ei,i=new Ei,r=new Ei,s=new Ei,o=new Ei){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],E=s[12],b=s[13],_=s[14],A=s[15];if(r[0].setComponents(l-o,p-h,d-g,A-E).normalize(),r[1].setComponents(l+o,p+h,d+g,A+E).normalize(),r[2].setComponents(l+a,p+u,d+x,A+b).normalize(),r[3].setComponents(l-a,p-u,d-x,A-b).normalize(),i)r[4].setComponents(c,f,m,_).normalize(),r[5].setComponents(l-c,p-f,d-m,A-_).normalize();else if(r[4].setComponents(l-c,p-f,d-m,A-_).normalize(),e===Bn)r[5].setComponents(l+c,p+f,d+m,A+_).normalize();else if(e===lo)r[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);const e=kd.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(Hs.x=r.normal.x>0?t.max.x:t.min.x,Hs.y=r.normal.y>0?t.max.y:t.min.y,Hs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hd extends Ke{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pu extends Ke{constructor(t,e,i=Ni,r,s,o,a=dn,c=dn,l,h=es,u=1){if(h!==es&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mu extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fs extends en{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new D,h=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=i+u/e*r;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ss extends en{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=i/2;let d=0;E(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function E(){const _=new D,A=new D;let w=0;const C=(e-t)/i;for(let L=0;L<=s;L++){const S=[],M=L/s,P=M*(e-t)+t;for(let F=0;F<=r;F++){const W=F/r,B=W*c+a,z=Math.sin(B),q=Math.cos(B);A.x=P*z,A.y=-M*i+m,A.z=P*q,u.push(A.x,A.y,A.z),_.set(z,C,q).normalize(),f.push(_.x,_.y,_.z),p.push(W,1-M),S.push(g++)}x.push(S)}for(let L=0;L<r;L++)for(let S=0;S<s;S++){const M=x[S][L],P=x[S+1][L],F=x[S+1][L+1],W=x[S][L+1];(t>0||S!==0)&&(h.push(M,P,W),w+=3),(e>0||S!==s-1)&&(h.push(P,F,W),w+=3)}l.addGroup(d,w,0),d+=w}function b(_){const A=g,w=new ht,C=new D;let L=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;const P=g;for(let F=0;F<=r;F++){const B=F/r*c+a,z=Math.cos(B),q=Math.sin(B);C.x=S*q,C.y=m*M,C.z=S*z,u.push(C.x,C.y,C.z),f.push(0,M,0),w.x=z*.5+.5,w.y=q*.5*M+.5,p.push(w.x,w.y),g++}for(let F=0;F<r;F++){const W=A+F,B=P+F;_===!0?h.push(B,B+1,W):h.push(B+1,B,W),L+=3}l.addGroup(d,L,_===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jc extends en{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(s.slice(),3)),this.setAttribute("uv",new pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new D,_=new D,A=new D;for(let w=0;w<e.length;w+=3)p(e[w+0],b),p(e[w+1],_),p(e[w+2],A),c(b,_,A,E)}function c(E,b,_,A){const w=A+1,C=[];for(let L=0;L<=w;L++){C[L]=[];const S=E.clone().lerp(_,L/w),M=b.clone().lerp(_,L/w),P=w-L;for(let F=0;F<=P;F++)F===0&&L===w?C[L][F]=S:C[L][F]=S.clone().lerp(M,F/P)}for(let L=0;L<w;L++)for(let S=0;S<2*(w-L)-1;S++){const M=Math.floor(S/2);S%2===0?(f(C[L][M+1]),f(C[L+1][M]),f(C[L][M])):(f(C[L][M+1]),f(C[L+1][M+1]),f(C[L+1][M]))}}function l(E){const b=new D;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(E),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){const E=new D;for(let b=0;b<s.length;b+=3){E.x=s[b+0],E.y=s[b+1],E.z=s[b+2];const _=m(E)/2/Math.PI+.5,A=d(E)/Math.PI+.5;o.push(_,1-A)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){const b=o[E+0],_=o[E+2],A=o[E+4],w=Math.max(b,_,A),C=Math.min(b,_,A);w>.9&&C<.1&&(b<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function f(E){s.push(E.x,E.y,E.z)}function p(E,b){const _=E*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const E=new D,b=new D,_=new D,A=new D,w=new ht,C=new ht,L=new ht;for(let S=0,M=0;S<s.length;S+=9,M+=6){E.set(s[S+0],s[S+1],s[S+2]),b.set(s[S+3],s[S+4],s[S+5]),_.set(s[S+6],s[S+7],s[S+8]),w.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),L.set(o[M+4],o[M+5]),A.copy(E).add(b).add(_).divideScalar(3);const P=m(A);x(w,M+0,E,P),x(C,M+2,b,P),x(L,M+4,_,P)}}function x(E,b,_,A){A<0&&E.x===1&&(o[b]=E.x-1),_.x===0&&_.z===0&&(o[b]=A/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jc(t.vertices,t.indices,t.radius,t.details)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ht:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,r=[],s=[],o=[],a=new D,c=new xe;for(let p=0;p<=t;p++){const g=p/t;r[p]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Qt(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jc extends Hn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Vd extends jc{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zc(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,r(o,a,f,p)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const Vs=new D,oa=new Zc,aa=new Zc,ca=new Zc;class Gd extends Hn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new D){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Vs.subVectors(r[0],r[1]).add(r[0]),l=Vs);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Vs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),aa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),ca.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),aa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ca.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(oa.calc(c),aa.calc(c),ca.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function Wd(n,t){const e=1-n;return e*e*t}function Xd(n,t){return 2*(1-n)*n*t}function qd(n,t){return n*n*t}function Kr(n,t,e,i){return Wd(n,t)+Xd(n,e)+qd(n,i)}function Yd(n,t){const e=1-n;return e*e*e*t}function Kd(n,t){const e=1-n;return 3*e*e*n*t}function Jd(n,t){return 3*(1-n)*n*n*t}function jd(n,t){return n*n*n*t}function Jr(n,t,e,i,r){return Yd(n,t)+Kd(n,e)+Jd(n,i)+jd(n,r)}class gu extends Hn{constructor(t=new ht,e=new ht,i=new ht,r=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ht){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,r.x,s.x,o.x,a.x),Jr(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zd extends Hn{constructor(t=new D,e=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,r.x,s.x,o.x,a.x),Jr(t,r.y,s.y,o.y,a.y),Jr(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _u extends Hn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $d extends Hn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends Hn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Kr(t,r.x,s.x,o.x),Kr(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qd extends Hn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Kr(t,r.x,s.x,o.x),Kr(t,r.y,s.y,o.y),Kr(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Jl(a,c.x,l.x,h.x,u.x),Jl(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ht().fromArray(r))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:Vd,CatmullRomCurve3:Gd,CubicBezierCurve:gu,CubicBezierCurve3:Zd,EllipseCurve:jc,LineCurve:_u,LineCurve3:$d,QuadraticBezierCurve:xu,QuadraticBezierCurve3:Qd,SplineCurve:vu});class tp extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new vc[r.type]().fromJSON(r))}return this}}class jl extends tp{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new _u(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new xu(this.currentPoint.clone(),new ht(t,e),new ht(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new gu(this.currentPoint.clone(),new ht(t,e),new ht(i,r),new ht(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new vu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new jc(t,e,i,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bo extends jl{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new jl().fromJSON(r))}return this}}function ep(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Mu(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=op(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const p=n[f],g=n[f+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return os(s,o,e,a,c,l,0),o}function Mu(n,t,e,i,r){let s;if(r===_p(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Zl(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Zl(o/i|0,n[o],n[o+1],s);return s&&Sr(s,s.next)&&(cs(s),s=s.next),s}function Oi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Sr(e,e.next)||Le(e.prev,e,e.next)===0)){if(cs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function os(n,t,e,i,r,s,o){if(!n)return;!o&&s&&up(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?ip(n,i,r,s):np(n)){t.push(c.i,n.i,l.i),cs(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=rp(Oi(n),t),os(n,t,e,i,r,s,2)):o===2&&sp(n,t,e,i,r,s):os(Oi(n),t,e,i,r,s,1);break}}}function np(n){const t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),p=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&kr(r,a,s,c,o,l,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ip(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Le(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,p=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),d=Mc(p,g,t,e,i),E=Mc(x,m,t,e,i);let b=n.prevZ,_=n.nextZ;for(;b&&b.z>=d&&_&&_.z<=E;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&kr(a,h,c,u,l,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&kr(a,h,c,u,l,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&kr(a,h,c,u,l,f,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=E;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&kr(a,h,c,u,l,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function rp(n,t){let e=n;do{const i=e.prev,r=e.next.next;!Sr(i,r)&&Su(i,e,e.next,r)&&as(i,r)&&as(r,i)&&(t.push(i.i,e.i,r.i),cs(e),cs(e.next),e=n=r),e=e.next}while(e!==n);return Oi(e)}function sp(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pp(o,a)){let c=bu(o,a);o=Oi(o,o.next),c=Oi(c,c.next),os(o,t,e,i,r,s,0),os(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function op(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=Mu(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(dp(l))}r.sort(ap);for(let s=0;s<r.length;s++)e=cp(r[s],e);return e}function ap(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function cp(n,t){const e=lp(n,t);if(!e)return t;const i=bu(e,n);return Oi(i,i.next),Oi(e,e.next)}function lp(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(Sr(n,e))return e;do{if(Sr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&yu(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);as(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&hp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function hp(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function up(n,t,e,i){let r=n;do r.z===0&&(r.z=Mc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,fp(r)}function fp(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Mc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function dp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function yu(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function kr(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&yu(n,t,e,i,r,s,o,a)}function pp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!mp(n,t)&&(as(n,t)&&as(t,n)&&gp(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Sr(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Sr(n,t){return n.x===t.x&&n.y===t.y}function Su(n,t,e,i){const r=Ws(Le(n,t,e)),s=Ws(Le(n,t,i)),o=Ws(Le(e,i,n)),a=Ws(Le(e,i,t));return!!(r!==s&&o!==a||r===0&&Gs(n,e,t)||s===0&&Gs(n,i,t)||o===0&&Gs(e,n,i)||a===0&&Gs(e,t,i))}function Gs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ws(n){return n>0?1:n<0?-1:0}function mp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function as(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function gp(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bu(n,t){const e=yc(n.i,n.x,n.y),i=yc(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Zl(n,t,e,i){const r=yc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function cs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _p(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class xp{static triangulate(t,e,i=2){return ep(t,e,i)}}class hr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return hr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];$l(t),Ql(i,t);let o=t.length;e.forEach($l);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Ql(i,e[c]);const a=xp.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function $l(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ql(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class ds extends en{constructor(t=new bo([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new pe(r,3)),this.setAttribute("uv",new pe(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:vp;let b,_=!1,A,w,C,L;d&&(b=d.getSpacedPoints(h),_=!0,f=!1,A=d.computeFrenetFrames(h,!1),w=new D,C=new D,L=new D),f||(m=0,p=0,g=0,x=0);const S=a.extractPoints(l);let M=S.shape;const P=S.holes;if(!hr.isClockWise(M)){M=M.reverse();for(let et=0,$=P.length;et<$;et++){const Z=P[et];hr.isClockWise(Z)&&(P[et]=Z.reverse())}}function W(et){const Z=10000000000000001e-36;let j=et[0];for(let ut=1;ut<=et.length;ut++){const it=ut%et.length,ft=et[it],Wt=ft.x-j.x,Gt=ft.y-j.y,T=Wt*Wt+Gt*Gt,v=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(j.x),Math.abs(j.y)),O=Z*v*v;if(T<=O){et.splice(it,1),ut--;continue}j=ft}}W(M),P.forEach(W);const B=P.length,z=M;for(let et=0;et<B;et++){const $=P[et];M=M.concat($)}function q(et,$,Z){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector($,Z)}const K=M.length;function G(et,$,Z){let j,ut,it;const ft=et.x-$.x,Wt=et.y-$.y,Gt=Z.x-et.x,T=Z.y-et.y,v=ft*ft+Wt*Wt,O=ft*T-Wt*Gt;if(Math.abs(O)>Number.EPSILON){const X=Math.sqrt(v),tt=Math.sqrt(Gt*Gt+T*T),Y=$.x-Wt/X,Pt=$.y+ft/X,lt=Z.x-T/tt,At=Z.y+Gt/tt,Rt=((lt-Y)*T-(At-Pt)*Gt)/(ft*T-Wt*Gt);j=Y+ft*Rt-et.x,ut=Pt+Wt*Rt-et.y;const rt=j*j+ut*ut;if(rt<=2)return new ht(j,ut);it=Math.sqrt(rt/2)}else{let X=!1;ft>Number.EPSILON?Gt>Number.EPSILON&&(X=!0):ft<-Number.EPSILON?Gt<-Number.EPSILON&&(X=!0):Math.sign(Wt)===Math.sign(T)&&(X=!0),X?(j=-Wt,ut=ft,it=Math.sqrt(v)):(j=ft,ut=Wt,it=Math.sqrt(v/2))}return new ht(j/it,ut/it)}const at=[];for(let et=0,$=z.length,Z=$-1,j=et+1;et<$;et++,Z++,j++)Z===$&&(Z=0),j===$&&(j=0),at[et]=G(z[et],z[Z],z[j]);const pt=[];let vt,Yt=at.concat();for(let et=0,$=B;et<$;et++){const Z=P[et];vt=[];for(let j=0,ut=Z.length,it=ut-1,ft=j+1;j<ut;j++,it++,ft++)it===ut&&(it=0),ft===ut&&(ft=0),vt[j]=G(Z[j],Z[it],Z[ft]);pt.push(vt),Yt=Yt.concat(vt)}let ne;if(m===0)ne=hr.triangulateShape(z,P);else{const et=[],$=[];for(let Z=0;Z<m;Z++){const j=Z/m,ut=p*Math.cos(j*Math.PI/2),it=g*Math.sin(j*Math.PI/2)+x;for(let ft=0,Wt=z.length;ft<Wt;ft++){const Gt=q(z[ft],at[ft],it);Dt(Gt.x,Gt.y,-ut),j===0&&et.push(Gt)}for(let ft=0,Wt=B;ft<Wt;ft++){const Gt=P[ft];vt=pt[ft];const T=[];for(let v=0,O=Gt.length;v<O;v++){const X=q(Gt[v],vt[v],it);Dt(X.x,X.y,-ut),j===0&&T.push(X)}j===0&&$.push(T)}}ne=hr.triangulateShape(et,$)}const he=ne.length,se=g+x;for(let et=0;et<K;et++){const $=f?q(M[et],Yt[et],se):M[et];_?(C.copy(A.normals[0]).multiplyScalar($.x),w.copy(A.binormals[0]).multiplyScalar($.y),L.copy(b[0]).add(C).add(w),Dt(L.x,L.y,L.z)):Dt($.x,$.y,0)}for(let et=1;et<=h;et++)for(let $=0;$<K;$++){const Z=f?q(M[$],Yt[$],se):M[$];_?(C.copy(A.normals[et]).multiplyScalar(Z.x),w.copy(A.binormals[et]).multiplyScalar(Z.y),L.copy(b[et]).add(C).add(w),Dt(L.x,L.y,L.z)):Dt(Z.x,Z.y,u/h*et)}for(let et=m-1;et>=0;et--){const $=et/m,Z=p*Math.cos($*Math.PI/2),j=g*Math.sin($*Math.PI/2)+x;for(let ut=0,it=z.length;ut<it;ut++){const ft=q(z[ut],at[ut],j);Dt(ft.x,ft.y,u+Z)}for(let ut=0,it=P.length;ut<it;ut++){const ft=P[ut];vt=pt[ut];for(let Wt=0,Gt=ft.length;Wt<Gt;Wt++){const T=q(ft[Wt],vt[Wt],j);_?Dt(T.x,T.y+b[h-1].y,b[h-1].x+Z):Dt(T.x,T.y,u+Z)}}}J(),nt();function J(){const et=r.length/3;if(f){let $=0,Z=K*$;for(let j=0;j<he;j++){const ut=ne[j];wt(ut[2]+Z,ut[1]+Z,ut[0]+Z)}$=h+m*2,Z=K*$;for(let j=0;j<he;j++){const ut=ne[j];wt(ut[0]+Z,ut[1]+Z,ut[2]+Z)}}else{for(let $=0;$<he;$++){const Z=ne[$];wt(Z[2],Z[1],Z[0])}for(let $=0;$<he;$++){const Z=ne[$];wt(Z[0]+K*h,Z[1]+K*h,Z[2]+K*h)}}i.addGroup(et,r.length/3-et,0)}function nt(){const et=r.length/3;let $=0;St(z,$),$+=z.length;for(let Z=0,j=P.length;Z<j;Z++){const ut=P[Z];St(ut,$),$+=ut.length}i.addGroup(et,r.length/3-et,1)}function St(et,$){let Z=et.length;for(;--Z>=0;){const j=Z;let ut=Z-1;ut<0&&(ut=et.length-1);for(let it=0,ft=h+m*2;it<ft;it++){const Wt=K*it,Gt=K*(it+1),T=$+j+Wt,v=$+ut+Wt,O=$+ut+Gt,X=$+j+Gt;te(T,v,O,X)}}}function Dt(et,$,Z){c.push(et),c.push($),c.push(Z)}function wt(et,$,Z){ye(et),ye($),ye(Z);const j=r.length/3,ut=E.generateTopUV(i,r,j-3,j-2,j-1);R(ut[0]),R(ut[1]),R(ut[2])}function te(et,$,Z,j){ye(et),ye($),ye(j),ye($),ye(Z),ye(j);const ut=r.length/3,it=E.generateSideWallUV(i,r,ut-6,ut-3,ut-2,ut-1);R(it[0]),R(it[1]),R(it[3]),R(it[1]),R(it[2]),R(it[3])}function ye(et){r.push(c[et*3+0]),r.push(c[et*3+1]),r.push(c[et*3+2])}function R(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Mp(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new vc[r.type]().fromJSON(r)),new ds(i,t.options)}}const vp={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new ht(s,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],p=t[r*3+1],g=t[r*3+2],x=t[s*3],m=t[s*3+1],d=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-u),new ht(f,1-g),new ht(x,1-d)]:[new ht(a,1-c),new ht(h,1-u),new ht(p,1-g),new ht(m,1-d)]}};function Mp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $c extends Jc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $c(t.radius,t.detail)}}class ps extends en{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const E=d*f-o;for(let b=0;b<l;b++){const _=b*u-s;g.push(_,-E,0),x.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){const b=E+l*d,_=E+l*(d+1),A=E+1+l*(d+1),w=E+1+l*d;p.push(b,_,w),p.push(_,A,w)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.widthSegments,t.heightSegments)}}class Qc extends en{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/r,p=new D,g=new ht;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const d=s+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){const m=x*(i+1);for(let d=0;d<i;d++){const E=d+m,b=E,_=E+i+1,A=E+i+2,w=E+1;a.push(b,_,w),a.push(_,A,w)}}this.setIndex(a),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Eo extends en{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){const E=[],b=d/i;let _=0;d===0&&o===0?_=.5/e:d===i&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const w=A/e;u.x=-t*Math.cos(r+w*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+w*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-b),E.push(l++)}h.push(E)}for(let d=0;d<i;d++)for(let E=0;E<e;E++){const b=h[d][E+1],_=h[d][E],A=h[d+1][E],w=h[d+1][E+1];(d!==0||o>0)&&p.push(b,_,w),(d!==i-1||c<Math.PI)&&p.push(_,A,w)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tl extends en{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const x=g/r*s,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,E=(r+1)*p+g;o.push(x,m,E),o.push(m,d,E)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yp extends Ar{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $t(16777215),this.specular=new $t(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ms extends Ar{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sp extends Ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bp extends Ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class el extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ep extends el{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const la=new xe,th=new D,eh=new D;class Eu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),la.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(la)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const nh=new xe,Br=new D,ha=new D;class Tp extends Eu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),i.position.copy(Br),ha.copy(i.position),ha.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ha),i.updateMatrixWorld(),r.makeTranslation(-Br.x,-Br.y,-Br.z),nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nh,i.coordinateSystem,i.reversedDepth)}}class nl extends el{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Tu extends uu{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wp extends Eu{constructor(){super(new Tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ap extends el{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new wp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Rp extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ih=new xe;class Cp{constructor(t,e,i=0,r=1/0){this.ray=new ou(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new qc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(t,e=!0,i=[]){return Sc(t,this,i,e),i.sort(rh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Sc(t[r],this,i,e);return i.sort(rh),i}}function rh(n,t){return n.distance-t.distance}function Sc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Sc(s[o],t,e,!0)}}function sh(n,t,e,i){const r=Pp(i);switch(e){case tu:return n*t;case zc:return n*t/r.components*r.byteLength;case kc:return n*t/r.components*r.byteLength;case nu:return n*t*2/r.components*r.byteLength;case Hc:return n*t*2/r.components*r.byteLength;case eu:return n*t*3/r.components*r.byteLength;case Pn:return n*t*4/r.components*r.byteLength;case Vc:return n*t*4/r.components*r.byteLength;case js:case Zs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $s:case Qs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ka:return Math.max(n,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(n,8)*Math.max(t,8)/2;case Ja:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fc:case dc:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _c:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(n){switch(n){case zn:case jh:return{byteLength:1,components:1};case Qr:case Zh:case hs:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case Ni:case Fc:case On:return{byteLength:4,components:1};case $h:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Lp(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ip=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,km=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,rg=`#define TOON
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
}`,sg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Dp,alphahash_pars_fragment:Ip,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:kp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:jp,color_fragment:Zp,color_pars_fragment:$p,color_pars_vertex:Qp,color_vertex:t0,common:e0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:r0,displacementmap_vertex:s0,emissivemap_fragment:o0,emissivemap_pars_fragment:a0,colorspace_fragment:c0,colorspace_pars_fragment:l0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:E0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:_0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:M0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:S0,lights_pars_begin:b0,lights_toon_fragment:T0,lights_toon_pars_fragment:w0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:I0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:k0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:K0,normal_fragment_begin:J0,normal_fragment_maps:j0,normal_pars_fragment:Z0,normal_pars_vertex:$0,normal_vertex:Q0,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:rm,opaque_fragment:sm,packing:om,premultiplied_alpha_fragment:am,project_vertex:cm,dithering_fragment:lm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:Mm,specularmap_fragment:ym,specularmap_pars_fragment:Sm,tonemapping_fragment:bm,tonemapping_pars_fragment:Em,transmission_fragment:Tm,transmission_pars_fragment:wm,uv_pars_fragment:Am,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distanceRGBA_vert:zm,distanceRGBA_frag:km,equirect_vert:Hm,equirect_frag:Vm,linedashed_vert:Gm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:Km,meshmatcap_vert:Jm,meshmatcap_frag:jm,meshnormal_vert:Zm,meshnormal_frag:$m,meshphong_vert:Qm,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:rg,points_vert:sg,points_frag:og,shadow_vert:ag,shadow_frag:cg,sprite_vert:lg,sprite_frag:hg},mt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},In={basic:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:$e([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:$e([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:$e([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:$e([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:$e([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:$e([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:$e([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:$e([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:$e([mt.common,mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:$e([mt.lights,mt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};In.physical={uniforms:$e([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Xs={r:0,b:0,g:0},Si=new bn,ug=new xe;function fg(n,t,e,i,r,s,o){const a=new $t(0);let c=s===!0?0:1,l,h,u=null,f=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1;const A=g(b);A===null?d(a,c):A&&A.isColor&&(d(A,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){const A=g(_);A&&(A.isCubeTexture||A.mapping===So)?(h===void 0&&(h=new Re(new ei(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:yr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Si.copy(_.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Si)),h.material.toneMapped=ce.getTransfer(A.colorSpace)!==ge,(u!==A||f!==A.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Re(new ps(2,2),new $n({name:"BackgroundMaterial",uniforms:yr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ce.getTransfer(A.colorSpace)!==ge,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,_){b.getRGB(Xs,hu(n)),i.buffers.color.setClear(Xs.r,Xs.g,Xs.b,_,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:x,addToRenderList:m,dispose:E}}function dg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(M,P,F,W,B){let z=!1;const q=u(W,F,P);s!==q&&(s=q,l(s.object)),z=p(M,W,F,B),z&&g(M,W,F,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(M,P,F,W),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,F){const W=F.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let z=B[P.id];z===void 0&&(z={},B[P.id]=z);let q=z[W];return q===void 0&&(q=f(c()),z[W]=q),q}function f(M){const P=[],F=[],W=[];for(let B=0;B<e;B++)P[B]=0,F[B]=0,W[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:W,object:M,attributes:{},index:null}}function p(M,P,F,W){const B=s.attributes,z=P.attributes;let q=0;const K=F.getAttributes();for(const G in K)if(K[G].location>=0){const pt=B[G];let vt=z[G];if(vt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;q++}return s.attributesNum!==q||s.index!==W}function g(M,P,F,W){const B={},z=P.attributes;let q=0;const K=F.getAttributes();for(const G in K)if(K[G].location>=0){let pt=z[G];pt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));const vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),B[G]=vt,q++}s.attributes=B,s.attributesNum=q,s.index=W}function x(){const M=s.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){const F=s.newAttributes,W=s.enabledAttributes,B=s.attributeDivisors;F[M]=1,W[M]===0&&(n.enableVertexAttribArray(M),W[M]=1),B[M]!==P&&(n.vertexAttribDivisor(M,P),B[M]=P)}function E(){const M=s.newAttributes,P=s.enabledAttributes;for(let F=0,W=P.length;F<W;F++)P[F]!==M[F]&&(n.disableVertexAttribArray(F),P[F]=0)}function b(M,P,F,W,B,z,q){q===!0?n.vertexAttribIPointer(M,P,F,B,z):n.vertexAttribPointer(M,P,F,W,B,z)}function _(M,P,F,W){x();const B=W.attributes,z=F.getAttributes(),q=P.defaultAttributeValues;for(const K in z){const G=z[K];if(G.location>=0){let at=B[K];if(at===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){const pt=at.normalized,vt=at.itemSize,Yt=t.get(at);if(Yt===void 0)continue;const ne=Yt.buffer,he=Yt.type,se=Yt.bytesPerElement,J=he===n.INT||he===n.UNSIGNED_INT||at.gpuType===Fc;if(at.isInterleavedBufferAttribute){const nt=at.data,St=nt.stride,Dt=at.offset;if(nt.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)d(G.location+wt,nt.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let wt=0;wt<G.locationSize;wt++)b(G.location+wt,vt/G.locationSize,he,pt,St*se,(Dt+vt/G.locationSize*wt)*se,J)}else{if(at.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)d(G.location+nt,at.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let nt=0;nt<G.locationSize;nt++)m(G.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let nt=0;nt<G.locationSize;nt++)b(G.location+nt,vt/G.locationSize,he,pt,vt*se,vt/G.locationSize*nt*se,J)}}else if(q!==void 0){const pt=q[K];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(G.location,pt);break;case 3:n.vertexAttrib3fv(G.location,pt);break;case 4:n.vertexAttrib4fv(G.location,pt);break;default:n.vertexAttrib1fv(G.location,pt)}}}}E()}function A(){L();for(const M in i){const P=i[M];for(const F in P){const W=P[F];for(const B in W)h(W[B].object),delete W[B];delete P[F]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const F in P){const W=P[F];for(const B in W)h(W[B].object),delete W[B];delete P[F]}delete i[M.id]}function C(M){for(const P in i){const F=i[P];if(F[M.id]===void 0)continue;const W=F[M.id];for(const B in W)h(W[B].object),delete W[B];delete F[M.id]}}function L(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function pg(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function c(l,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mg(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==zn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==On&&!L)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function gg(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Ei,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const E=s?0:i,b=E*4;let _=d.clippingState||null;c.value=_,_=h(g,f,b,p);for(let A=0;A!==b;++A)_[A]=e[A];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=p+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _g(n){let t=new WeakMap;function e(o,a){return a===Ha?o.mapping=xr:a===Va&&(o.mapping=vr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ha||a===Va)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Id(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const ur=4,oh=[.125,.215,.35,.446,.526,.582],Ai=20,ua=new Tu,ah=new $t;let fa=null,da=0,pa=0,ma=!1;const Ti=(1+Math.sqrt(5))/2,ir=1/Ti,ch=[new D(-Ti,ir,0),new D(Ti,ir,0),new D(-ir,0,Ti),new D(ir,0,Ti),new D(0,Ti,-ir),new D(0,Ti,ir),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],xg=new D;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=xg}=s;fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:hs,format:Pn,colorSpace:Mr,depthBuffer:!1},r=hh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(s)),this._blurMaterial=Mg(s,t,e)}return r}_compileMaterial(t){const e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,i,r,s){const c=new un(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ah),u.toneMapping=mi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new En({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new Re(new ei,x);let d=!1;const E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,d=!0):(x.color.copy(ah),d=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));const A=this._cubeSize;qs(r,_*A,b>2?A:0,A,A),u.setRenderTarget(r),d&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===xr||t.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;qs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ua)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ch[(r-s-1)%ch.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Re(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ai-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Ai;m>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const d=[];let E=0;for(let C=0;C<Ai;++C){const L=C/x,S=Math.exp(-L*L/2);d.push(S),C===0?E+=S:C<m&&(E+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const _=this._sizeLods[r],A=3*_*(r>b-ur?r-b+ur:0),w=4*(this._cubeSize-_);qs(e,A,w,3*_,2*_),c.setRenderTarget(e),c.render(u,ua)}}function vg(n){const t=[],e=[],i=[];let r=n;const s=n-ur+1+oh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ur?c=oh[o-n+ur-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,E=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,L=w>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];E.set(S,x*g*w),b.set(f,m*g*w);const M=[w,w,w,w,w,w];_.set(M,d*g*w)}const A=new en;A.setAttribute("position",new Ln(E,x)),A.setAttribute("uv",new Ln(b,m)),A.setAttribute("faceIndex",new Ln(_,d)),t.push(A),r>ur&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function hh(n,t,e){const i=new Fi(n,t,e);return i.texture.mapping=So,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Mg(n,t,e){const i=new Float32Array(Ai),r=new D(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:il(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function uh(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function fh(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function yg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ha||c===Va,h=c===xr||c===vr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new lh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new lh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Sg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&rs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function bg(n,t,e,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const E=p.array;x=p.version;for(let b=0,_=E.length;b<_;b+=3){const A=E[b+0],w=E[b+1],C=E[b+2];f.push(A,w,w,C,C,A)}}else if(g!==void 0){const E=g.array;x=g.version;for(let b=0,_=E.length/3-1;b<_;b+=3){const A=b+0,w=b+1,C=b+2;f.push(A,w,w,C,C,A)}}else return;const m=new(ru(f)?lu:cu)(f,1);m.version=x;const d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){const f=s.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Eg(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,s,f*o),e.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let d=0;for(let E=0;E<g;E++)d+=p[E]*x[E];e.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function wg(n,t,e){const i=new WeakMap,r=new _e;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let M=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var p=M;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let A=a.attributes.position.count*_,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*w*4*u),L=new su(C,A,w,u);L.type=On,L.needsUpdate=!0;const S=_*4;for(let P=0;P<u;P++){const F=d[P],W=E[P],B=b[P],z=A*w*4*P;for(let q=0;q<F.count;q++){const K=q*S;g===!0&&(r.fromBufferAttribute(F,q),C[z+K+0]=r.x,C[z+K+1]=r.y,C[z+K+2]=r.z,C[z+K+3]=0),x===!0&&(r.fromBufferAttribute(W,q),C[z+K+4]=r.x,C[z+K+5]=r.y,C[z+K+6]=r.z,C[z+K+7]=0),m===!0&&(r.fromBufferAttribute(B,q),C[z+K+8]=r.x,C[z+K+9]=r.y,C[z+K+10]=r.z,C[z+K+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new ht(A,w)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Ag(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Au=new Ke,dh=new pu(1,1),Ru=new su,Cu=new gd,Pu=new fu,ph=[],mh=[],gh=new Float32Array(16),_h=new Float32Array(9),xh=new Float32Array(4);function Rr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=ph[r];if(s===void 0&&(s=new Float32Array(r),ph[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function To(n,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Rg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function Pg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;xh.set(i),n.uniformMatrix2fv(this.addr,!1,xh),He(e,i)}}function Ig(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;_h.set(i),n.uniformMatrix3fv(this.addr,!1,_h),He(e,i)}}function Ug(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,i))return;gh.set(i),n.uniformMatrix4fv(this.addr,!1,gh),He(e,i)}}function Ng(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function zg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function kg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Gg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(dh.compareFunction=iu,s=dh):s=Au,e.setTexture2D(t||s,r)}function Wg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Cu,r)}function Xg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Pu,r)}function qg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ru,r)}function Yg(n){switch(n){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ig;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Kg(n,t){n.uniform1fv(this.addr,t)}function Jg(n,t){const e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function jg(n,t){const e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function Zg(n,t){const e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function $g(n,t){const e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qg(n,t){const e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function t1(n,t){const e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function e1(n,t){n.uniform1iv(this.addr,t)}function n1(n,t){n.uniform2iv(this.addr,t)}function i1(n,t){n.uniform3iv(this.addr,t)}function r1(n,t){n.uniform4iv(this.addr,t)}function s1(n,t){n.uniform1uiv(this.addr,t)}function o1(n,t){n.uniform2uiv(this.addr,t)}function a1(n,t){n.uniform3uiv(this.addr,t)}function c1(n,t){n.uniform4uiv(this.addr,t)}function l1(n,t,e){const i=this.cache,r=t.length,s=To(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Au,s[o])}function h1(n,t,e){const i=this.cache,r=t.length,s=To(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Cu,s[o])}function u1(n,t,e){const i=this.cache,r=t.length,s=To(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Pu,s[o])}function f1(n,t,e){const i=this.cache,r=t.length,s=To(e,r);ke(i,s)||(n.uniform1iv(this.addr,s),He(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ru,s[o])}function d1(n){switch(n){case 5126:return Kg;case 35664:return Jg;case 35665:return jg;case 35666:return Zg;case 35674:return $g;case 35675:return Qg;case 35676:return t1;case 5124:case 35670:return e1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return r1;case 5125:return s1;case 36294:return o1;case 36295:return a1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return f1}}class p1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}}class m1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d1(e.type)}}class g1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function vh(n,t){n.seq.push(t),n.map[t.id]=t}function _1(n,t,e){const i=n.name,r=i.length;for(ga.lastIndex=0;;){const s=ga.exec(i),o=ga.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){vh(e,l===void 0?new p1(a,n,t):new m1(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new g1(a),vh(e,u)),e=u}}}class to{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);_1(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function Mh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const x1=37297;let v1=0;function M1(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const yh=new jt;function y1(n){ce._getMatrix(yh,ce.workingColorSpace,n);const t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case co:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Sh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+M1(n.getShaderSource(t),a)}else return s}function S1(n,t){const e=y1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b1(n,t){let e;switch(t){case Cf:e="Linear";break;case Pf:e="Reinhard";break;case Lf:e="Cineon";break;case Df:e="ACESFilmic";break;case Uf:e="AgX";break;case Nf:e="Neutral";break;case If:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ys=new D;function E1(){ce.getLuminanceCoefficients(Ys);const n=Ys.x.toFixed(4),t=Ys.y.toFixed(4),e=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function w1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function A1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Hr(n){return n!==""}function bh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const R1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(n){return n.replace(R1,P1)}const C1=new Map;function P1(n,t){let e=Zt[t];if(e===void 0){const i=C1.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}const L1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(n){return n.replace(L1,D1)}function D1(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wh(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function I1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function U1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xr:case vr:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case vr:t="ENVMAP_MODE_REFRACTION";break}return t}function F1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yo:t="ENVMAP_BLENDING_MULTIPLY";break;case Af:t="ENVMAP_BLENDING_MIX";break;case Rf:t="ENVMAP_BLENDING_ADD";break}return t}function O1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function B1(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=I1(e),l=U1(e),h=N1(e),u=F1(e),f=O1(e),p=T1(e),g=w1(s),x=r.createProgram();let m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),d.length>0&&(d+=`
`)):(m=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),d=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==mi?b1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,S1("linearToOutputTexel",e.outputColorSpace),E1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=bc(o),o=bh(o,e),o=Eh(o,e),a=bc(a),a=bh(a,e),a=Eh(a,e),o=Th(o),a=Th(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=E+m+o,_=E+d+a,A=Mh(r,r.VERTEX_SHADER,b),w=Mh(r,r.FRAGMENT_SHADER,_);r.attachShader(x,A),r.attachShader(x,w),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(P){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(x)||"",W=r.getShaderInfoLog(A)||"",B=r.getShaderInfoLog(w)||"",z=F.trim(),q=W.trim(),K=B.trim();let G=!0,at=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,A,w);else{const pt=Sh(r,A,"vertex"),vt=Sh(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+pt+`
`+vt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(q===""||K==="")&&(at=!1);at&&(P.diagnostics={runnable:G,programLog:z,vertexShader:{log:q,prefix:m},fragmentShader:{log:K,prefix:d}})}r.deleteShader(A),r.deleteShader(w),L=new to(r,x),S=A1(r,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,x1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}let z1=0;class k1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new H1(t),e.set(t,i)),i}}class H1{constructor(t){this.id=z1++,this.code=t,this.usedTimes=0}}function V1(n,t,e,i,r,s,o){const a=new qc,c=new k1,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,F,W){const B=F.fog,z=W.geometry,q=S.isMeshStandardMaterial?F.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),G=K&&K.mapping===So?K.image.height:null,at=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=pt!==void 0?pt.length:0;let Yt=0;z.morphAttributes.position!==void 0&&(Yt=1),z.morphAttributes.normal!==void 0&&(Yt=2),z.morphAttributes.color!==void 0&&(Yt=3);let ne,he,se,J;if(at){const le=In[at];ne=le.vertexShader,he=le.fragmentShader}else ne=S.vertexShader,he=S.fragmentShader,c.update(S),se=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);const nt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Dt=W.isInstancedMesh===!0,wt=W.isBatchedMesh===!0,te=!!S.map,ye=!!S.matcap,R=!!K,et=!!S.aoMap,$=!!S.lightMap,Z=!!S.bumpMap,j=!!S.normalMap,ut=!!S.displacementMap,it=!!S.emissiveMap,ft=!!S.metalnessMap,Wt=!!S.roughnessMap,Gt=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,O=S.iridescence>0,X=S.sheen>0,tt=S.transmission>0,Y=Gt&&!!S.anisotropyMap,Pt=T&&!!S.clearcoatMap,lt=T&&!!S.clearcoatNormalMap,At=T&&!!S.clearcoatRoughnessMap,Rt=O&&!!S.iridescenceMap,rt=O&&!!S.iridescenceThicknessMap,xt=X&&!!S.sheenColorMap,Ot=X&&!!S.sheenRoughnessMap,Lt=!!S.specularMap,gt=!!S.specularColorMap,Kt=!!S.specularIntensityMap,I=tt&&!!S.transmissionMap,ct=tt&&!!S.thicknessMap,dt=!!S.gradientMap,bt=!!S.alphaMap,st=S.alphaTest>0,Q=!!S.alphaHash,Ct=!!S.extensions;let Xt=mi;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Xt=n.toneMapping);const Se={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:he,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:wt,batchingColor:wt&&W._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&W.instanceColor!==null,instancingMorph:Dt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Mr,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:ye,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:G,aoMap:et,lightMap:$,bumpMap:Z,normalMap:j,displacementMap:f&&ut,emissiveMap:it,normalMapObjectSpace:j&&S.normalMapType===zf,normalMapTangentSpace:j&&S.normalMapType===Gc,metalnessMap:ft,roughnessMap:Wt,anisotropy:Gt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Pt,clearcoatNormalMap:lt,clearcoatRoughnessMap:At,dispersion:v,iridescence:O,iridescenceMap:Rt,iridescenceThicknessMap:rt,sheen:X,sheenColorMap:xt,sheenRoughnessMap:Ot,specularMap:Lt,specularColorMap:gt,specularIntensityMap:Kt,transmission:tt,transmissionMap:I,thicknessMap:ct,gradientMap:dt,opaque:S.transparent===!1&&S.blending===fr&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:st,alphaHash:Q,combine:S.combine,mapUv:te&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:$&&x(S.lightMap.channel),bumpMapUv:Z&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:it&&x(S.emissiveMap.channel),metalnessMapUv:ft&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(S.sheenRoughnessMap.channel),specularMapUv:Lt&&x(S.specularMap.channel),specularColorMapUv:gt&&x(S.specularColorMap.channel),specularIntensityMapUv:Kt&&x(S.specularIntensityMap.channel),transmissionMapUv:I&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:bt&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(j||Gt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!z.attributes.uv&&(te||bt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:W.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Nn,flipSided:S.side===Qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ct&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&S.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function d(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(E(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const M=g[S.type];let P;if(M){const F=In[M];P=Cd.clone(F.uniforms)}else P=S.uniforms;return P}function A(S,M){let P;for(let F=0,W=h.length;F<W;F++){const B=h[F];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new B1(n,M,S,s),h.push(P)),P}function w(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:L}}function G1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function W1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ah(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Rh(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,p,g,x,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):e.push(d)}function c(u,f,p,g,x,m){const d=o(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||W1),i.length>1&&i.sort(f||Ah),r.length>1&&r.sort(f||Ah)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function X1(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new Rh,n.set(i,[o])):r>=s.length?(o=new Rh,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function q1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new $t};break;case"SpotLight":e={position:new D,direction:new D,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Y1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let K1=0;function J1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j1(n){const t=new q1,e=Y1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const r=new D,s=new xe,o=new xe;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,E=0,b=0,_=0,A=0,w=0,C=0;l.sort(J1);for(let S=0,M=l.length;S<M;S++){const P=l[S],F=P.color,W=P.intensity,B=P.distance,z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*W,u+=F.g*W,f+=F.b*W;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],W);C++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=P.shadow.matrix,E++}i.directional[p]=q,p++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(F).multiplyScalar(W),q.distance=B,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[x]=q;const K=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,K.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=z,_++}x++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(F).multiplyScalar(W),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(W),q.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==E||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=E,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=C,i.version=K1++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,E=l.length;d<E;d++){const b=l[d];if(b.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Ch(n){const t=new j1(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Z1(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Ch(n),t.set(r,[a])):s>=o.length?(a=new Ch(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const $1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q1=`uniform sampler2D shadow_pass;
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
}`;function t_(n,t,e){let i=new Kc;const r=new ht,s=new ht,o=new _e,a=new Sp({depthPacking:Bf}),c=new bp,l={},h=e.maxTextureSize,u={[Zn]:Qe,[Qe]:Zn,[Nn]:Nn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:$1,fragmentShader:Q1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let d=this.type;this.render=function(w,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(pi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=d!==Jn&&this.type===Jn,B=d===Jn&&this.type!==Jn;for(let z=0,q=w.length;z<q;z++){const K=w[z],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const at=G.getFrameExtents();if(r.multiply(at),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,G.mapSize.y=s.y)),G.map===null||W===!0||B===!0){const vt=this.type!==Jn?{minFilter:dn,magFilter:dn}:{};G.map!==null&&G.map.dispose(),G.map=new Fi(r.x,r.y,vt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const pt=G.getViewportCount();for(let vt=0;vt<pt;vt++){const Yt=G.getViewport(vt);o.set(s.x*Yt.x,s.y*Yt.y,s.x*Yt.z,s.y*Yt.w),F.viewport(o),G.updateMatrices(K,vt),i=G.getFrustum(),_(C,L,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Jn&&E(G,L),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,P)};function E(w,C){const L=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Fi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,L,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,L,p,x,null)}function b(w,C,L,S){let M=null;const P=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=L.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=M.uuid,W=C.uuid;let B=l[F];B===void 0&&(B={},l[F]=B);let z=B[W];z===void 0&&(z=M.clone(),B[W]=z,C.addEventListener("dispose",A)),M=z}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=n.properties.get(M);F.light=L}return M}function _(w,C,L,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Jn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const W=t.update(w),B=w.material;if(Array.isArray(B)){const z=W.groups;for(let q=0,K=z.length;q<K;q++){const G=z[q],at=B[G.materialIndex];if(at&&at.visible){const pt=b(w,at,S,M);w.onBeforeShadow(n,w,C,L,W,pt,G),n.renderBufferDirect(L,null,W,pt,w,G),w.onAfterShadow(n,w,C,L,W,pt,G)}}}else if(B.visible){const z=b(w,B,S,M);w.onBeforeShadow(n,w,C,L,W,z,null),n.renderBufferDirect(L,null,W,z,w,null),w.onAfterShadow(n,w,C,L,W,z,null)}}const F=w.children;for(let W=0,B=F.length;W<B;W++)_(F[W],C,L,S,M)}function A(w){w.target.removeEventListener("dispose",A);for(const L in l){const S=l[L],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const e_={[Ua]:Na,[Fa]:za,[Oa]:ka,[_r]:Ba,[Na]:Ua,[za]:Fa,[ka]:Oa,[Ba]:_r};function n_(n,t){function e(){let I=!1;const ct=new _e;let dt=null;const bt=new _e(0,0,0,0);return{setMask:function(st){dt!==st&&!I&&(n.colorMask(st,st,st,st),dt=st)},setLocked:function(st){I=st},setClear:function(st,Q,Ct,Xt,Se){Se===!0&&(st*=Xt,Q*=Xt,Ct*=Xt),ct.set(st,Q,Ct,Xt),bt.equals(ct)===!1&&(n.clearColor(st,Q,Ct,Xt),bt.copy(ct))},reset:function(){I=!1,dt=null,bt.set(-1,0,0,0)}}}function i(){let I=!1,ct=!1,dt=null,bt=null,st=null;return{setReversed:function(Q){if(ct!==Q){const Ct=t.get("EXT_clip_control");Q?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;const Xt=st;st=null,this.setClear(Xt)}},getReversed:function(){return ct},setTest:function(Q){Q?nt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Q){dt!==Q&&!I&&(n.depthMask(Q),dt=Q)},setFunc:function(Q){if(ct&&(Q=e_[Q]),bt!==Q){switch(Q){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Q}},setLocked:function(Q){I=Q},setClear:function(Q){st!==Q&&(ct&&(Q=1-Q),n.clearDepth(Q),st=Q)},reset:function(){I=!1,dt=null,bt=null,st=null,ct=!1}}}function r(){let I=!1,ct=null,dt=null,bt=null,st=null,Q=null,Ct=null,Xt=null,Se=null;return{setTest:function(le){I||(le?nt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(le){ct!==le&&!I&&(n.stencilMask(le),ct=le)},setFunc:function(le,Vn,Dn){(dt!==le||bt!==Vn||st!==Dn)&&(n.stencilFunc(le,Vn,Dn),dt=le,bt=Vn,st=Dn)},setOp:function(le,Vn,Dn){(Q!==le||Ct!==Vn||Xt!==Dn)&&(n.stencilOp(le,Vn,Dn),Q=le,Ct=Vn,Xt=Dn)},setLocked:function(le){I=le},setClear:function(le){Se!==le&&(n.clearStencil(le),Se=le)},reset:function(){I=!1,ct=null,dt=null,bt=null,st=null,Q=null,Ct=null,Xt=null,Se=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,E=null,b=null,_=null,A=null,w=null,C=new $t(0,0,0),L=0,S=!1,M=null,P=null,F=null,W=null,B=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=K>=2);let at=null,pt={};const vt=n.getParameter(n.SCISSOR_BOX),Yt=n.getParameter(n.VIEWPORT),ne=new _e().fromArray(vt),he=new _e().fromArray(Yt);function se(I,ct,dt,bt){const st=new Uint8Array(4),Q=n.createTexture();n.bindTexture(I,Q),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<dt;Ct++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(ct+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return Q}const J={};J[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(_r),Z(!1),j(yl),nt(n.CULL_FACE),et(pi);function nt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function St(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Dt(I,ct){return u[I]!==ct?(n.bindFramebuffer(I,ct),u[I]=ct,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function wt(I,ct){let dt=p,bt=!1;if(I){dt=f.get(ct),dt===void 0&&(dt=[],f.set(ct,dt));const st=I.textures;if(dt.length!==st.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ct=st.length;Q<Ct;Q++)dt[Q]=n.COLOR_ATTACHMENT0+Q;dt.length=st.length,bt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(dt)}function te(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const ye={[wi]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};ye[ff]=n.MIN,ye[df]=n.MAX;const R={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Sf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[Ia]:n.ONE_MINUS_SRC_ALPHA,[yf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[Tf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function et(I,ct,dt,bt,st,Q,Ct,Xt,Se,le){if(I===pi){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(nt(n.BLEND),x=!0),I!==lf){if(I!==m||le!==S){if((d!==wi||_!==wi)&&(n.blendEquation(n.FUNC_ADD),d=wi,_=wi),le)switch(I){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFunc(n.ONE,n.ONE);break;case Sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,b=null,A=null,w=null,C.set(0,0,0),L=0,m=I,S=le}return}st=st||ct,Q=Q||dt,Ct=Ct||bt,(ct!==d||st!==_)&&(n.blendEquationSeparate(ye[ct],ye[st]),d=ct,_=st),(dt!==E||bt!==b||Q!==A||Ct!==w)&&(n.blendFuncSeparate(R[dt],R[bt],R[Q],R[Ct]),E=dt,b=bt,A=Q,w=Ct),(Xt.equals(C)===!1||Se!==L)&&(n.blendColor(Xt.r,Xt.g,Xt.b,Se),C.copy(Xt),L=Se),m=I,S=!1}function $(I,ct){I.side===Nn?St(n.CULL_FACE):nt(n.CULL_FACE);let dt=I.side===Qe;ct&&(dt=!dt),Z(dt),I.blending===fr&&I.transparent===!1?et(pi):et(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const bt=I.stencilWrite;a.setTest(bt),bt&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(I){M!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),M=I)}function j(I){I!==af?(nt(n.CULL_FACE),I!==P&&(I===yl?n.cullFace(n.BACK):I===cf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),P=I}function ut(I){I!==F&&(q&&n.lineWidth(I),F=I)}function it(I,ct,dt){I?(nt(n.POLYGON_OFFSET_FILL),(W!==ct||B!==dt)&&(n.polygonOffset(ct,dt),W=ct,B=dt)):St(n.POLYGON_OFFSET_FILL)}function ft(I){I?nt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Wt(I){I===void 0&&(I=n.TEXTURE0+z-1),at!==I&&(n.activeTexture(I),at=I)}function Gt(I,ct,dt){dt===void 0&&(at===null?dt=n.TEXTURE0+z-1:dt=at);let bt=pt[dt];bt===void 0&&(bt={type:void 0,texture:void 0},pt[dt]=bt),(bt.type!==I||bt.texture!==ct)&&(at!==dt&&(n.activeTexture(dt),at=dt),n.bindTexture(I,ct||J[I]),bt.type=I,bt.texture=ct)}function T(){const I=pt[at];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(I){ne.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ne.copy(I))}function Ot(I){he.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),he.copy(I))}function Lt(I,ct){let dt=l.get(ct);dt===void 0&&(dt=new WeakMap,l.set(ct,dt));let bt=dt.get(I);bt===void 0&&(bt=n.getUniformBlockIndex(ct,I.name),dt.set(I,bt))}function gt(I,ct){const bt=l.get(ct).get(I);c.get(ct)!==bt&&(n.uniformBlockBinding(ct,bt,I.__bindingPointIndex),c.set(ct,bt))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,pt={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,E=null,b=null,_=null,A=null,w=null,C=new $t(0,0,0),L=0,S=!1,M=null,P=null,F=null,W=null,B=null,ne.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:St,bindFramebuffer:Dt,drawBuffers:wt,useProgram:te,setBlending:et,setMaterial:$,setFlipSided:Z,setCullFace:j,setLineWidth:ut,setPolygonOffset:it,setScissorTest:ft,activeTexture:Wt,bindTexture:Gt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:Rt,texImage3D:rt,updateUBOMapping:Lt,uniformBlockBinding:gt,texStorage2D:lt,texStorage3D:At,texSubImage2D:X,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:xt,viewport:Ot,reset:Kt}}function i_(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):ho("canvas")}function x(T,v,O){let X=1;const tt=Gt(T);if((tt.width>O||tt.height>O)&&(X=O/Math.max(tt.width,tt.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Y=Math.floor(X*tt.width),Pt=Math.floor(X*tt.height);u===void 0&&(u=g(Y,Pt));const lt=v?g(Y,Pt):u;return lt.width=Y,lt.height=Pt,lt.getContext("2d").drawImage(T,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Pt+")."),lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,v,O,X,tt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=v;if(v===n.RED&&(O===n.FLOAT&&(Y=n.R32F),O===n.HALF_FLOAT&&(Y=n.R16F),O===n.UNSIGNED_BYTE&&(Y=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.R8UI),O===n.UNSIGNED_SHORT&&(Y=n.R16UI),O===n.UNSIGNED_INT&&(Y=n.R32UI),O===n.BYTE&&(Y=n.R8I),O===n.SHORT&&(Y=n.R16I),O===n.INT&&(Y=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Y=n.RG32F),O===n.HALF_FLOAT&&(Y=n.RG16F),O===n.UNSIGNED_BYTE&&(Y=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RG8UI),O===n.UNSIGNED_SHORT&&(Y=n.RG16UI),O===n.UNSIGNED_INT&&(Y=n.RG32UI),O===n.BYTE&&(Y=n.RG8I),O===n.SHORT&&(Y=n.RG16I),O===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),O===n.UNSIGNED_INT&&(Y=n.RGB32UI),O===n.BYTE&&(Y=n.RGB8I),O===n.SHORT&&(Y=n.RGB16I),O===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),O===n.UNSIGNED_INT&&(Y=n.RGBA32UI),O===n.BYTE&&(Y=n.RGBA8I),O===n.SHORT&&(Y=n.RGBA16I),O===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){const Pt=tt?co:ce.getTransfer(X);O===n.FLOAT&&(Y=n.RGBA32F),O===n.HALF_FLOAT&&(Y=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Y=Pt===ge?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,v){let O;return T?v===null||v===Ni||v===ts?O=n.DEPTH24_STENCIL8:v===On?O=n.DEPTH32F_STENCIL8:v===Qr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ni||v===ts?O=n.DEPTH_COMPONENT24:v===On?O=n.DEPTH_COMPONENT32F:v===Qr&&(O=n.DEPTH_COMPONENT16),O}function A(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==dn&&T.minFilter!==Fn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function w(T){const v=T.target;v.removeEventListener("dispose",w),L(v),v.isVideoTexture&&h.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),M(v)}function L(T){const v=i.get(T);if(v.__webglInit===void 0)return;const O=T.source,X=f.get(O);if(X){const tt=X[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(T),Object.keys(X).length===0&&f.delete(O)}i.remove(T)}function S(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const O=T.source,X=f.get(O);delete X[v.__cacheKey],o.memory.textures--}function M(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let tt=0;tt<v.__webglFramebuffer[X].length;tt++)n.deleteFramebuffer(v.__webglFramebuffer[X][tt]);else n.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)n.deleteFramebuffer(v.__webglFramebuffer[X]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=T.textures;for(let X=0,tt=O.length;X<tt;X++){const Y=i.get(O[X]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[X])}i.remove(T)}let P=0;function F(){P=0}function W(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function B(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function z(T,v){const O=i.get(T);if(T.isVideoTexture&&ft(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,T,v);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function q(T,v){const O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){J(O,T,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function K(T,v){const O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){J(O,T,v);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function G(T,v){const O=i.get(T);if(T.version>0&&O.__version!==T.version){nt(O,T,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const at={[Ga]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},pt={[dn]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[bs]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Oo]:n.LINEAR_MIPMAP_NEAREST,[Ci]:n.LINEAR_MIPMAP_LINEAR},vt={[kf]:n.NEVER,[qf]:n.ALWAYS,[Hf]:n.LESS,[iu]:n.LEQUAL,[Vf]:n.EQUAL,[Xf]:n.GEQUAL,[Gf]:n.GREATER,[Wf]:n.NOTEQUAL};function Yt(T,v){if(v.type===On&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Fn||v.magFilter===Oo||v.magFilter===bs||v.magFilter===Ci||v.minFilter===Fn||v.minFilter===Oo||v.minFilter===bs||v.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,at[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,at[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,at[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,pt[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dn||v.minFilter!==bs&&v.minFilter!==Ci||v.type===On&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ne(T,v){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",w));const X=v.source;let tt=f.get(X);tt===void 0&&(tt={},f.set(X,tt));const Y=B(v);if(Y!==T.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[Y].usedTimes++;const Pt=tt[T.__cacheKey];Pt!==void 0&&(tt[T.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(v)),T.__cacheKey=Y,T.__webglTexture=tt[Y].texture}return O}function he(T,v,O){return Math.floor(Math.floor(T/O)/v)}function se(T,v,O,X){const Y=T.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,X,v.data);else{Y.sort((rt,xt)=>rt.start-xt.start);let Pt=0;for(let rt=1;rt<Y.length;rt++){const xt=Y[Pt],Ot=Y[rt],Lt=xt.start+xt.count,gt=he(Ot.start,v.width,4),Kt=he(xt.start,v.width,4);Ot.start<=Lt+1&&gt===Kt&&he(Ot.start+Ot.count-1,v.width,4)===gt?xt.count=Math.max(xt.count,Ot.start+Ot.count-xt.start):(++Pt,Y[Pt]=Ot)}Y.length=Pt+1;const lt=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let rt=0,xt=Y.length;rt<xt;rt++){const Ot=Y[rt],Lt=Math.floor(Ot.start/4),gt=Math.ceil(Ot.count/4),Kt=Lt%v.width,I=Math.floor(Lt/v.width),ct=gt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,Kt,I,ct,dt,O,X,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function J(T,v,O){let X=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=n.TEXTURE_3D);const tt=ne(T,v),Y=v.source;e.bindTexture(X,T.__webglTexture,n.TEXTURE0+O);const Pt=i.get(Y);if(Y.version!==Pt.__version||tt===!0){e.activeTexture(n.TEXTURE0+O);const lt=ce.getPrimaries(ce.workingColorSpace),At=v.colorSpace===hi?null:ce.getPrimaries(v.colorSpace),Rt=v.colorSpace===hi||lt===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let rt=x(v.image,!1,r.maxTextureSize);rt=Wt(v,rt);const xt=s.convert(v.format,v.colorSpace),Ot=s.convert(v.type);let Lt=b(v.internalFormat,xt,Ot,v.colorSpace,v.isVideoTexture);Yt(X,v);let gt;const Kt=v.mipmaps,I=v.isVideoTexture!==!0,ct=Pt.__version===void 0||tt===!0,dt=Y.dataReady,bt=A(v,rt);if(v.isDepthTexture)Lt=_(v.format===ns,v.type),ct&&(I?e.texStorage2D(n.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,xt,Ot,null));else if(v.isDataTexture)if(Kt.length>0){I&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Lt,Kt[0].width,Kt[0].height);for(let st=0,Q=Kt.length;st<Q;st++)gt=Kt[st],I?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,Ot,gt.data):e.texImage2D(n.TEXTURE_2D,st,Lt,gt.width,gt.height,0,xt,Ot,gt.data);v.generateMipmaps=!1}else I?(ct&&e.texStorage2D(n.TEXTURE_2D,bt,Lt,rt.width,rt.height),dt&&se(v,rt,xt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,xt,Ot,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){I&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Lt,Kt[0].width,Kt[0].height,rt.depth);for(let st=0,Q=Kt.length;st<Q;st++)if(gt=Kt[st],v.format!==Pn)if(xt!==null)if(I){if(dt)if(v.layerUpdates.size>0){const Ct=sh(gt.width,gt.height,v.format,v.type);for(const Xt of v.layerUpdates){const Se=gt.data.subarray(Xt*Ct/gt.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Xt,gt.width,gt.height,1,xt,Se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,rt.depth,xt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Lt,gt.width,gt.height,rt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,rt.depth,xt,Ot,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Lt,gt.width,gt.height,rt.depth,0,xt,Ot,gt.data)}else{I&&ct&&e.texStorage2D(n.TEXTURE_2D,bt,Lt,Kt[0].width,Kt[0].height);for(let st=0,Q=Kt.length;st<Q;st++)gt=Kt[st],v.format!==Pn?xt!==null?I?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Lt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,gt.width,gt.height,xt,Ot,gt.data):e.texImage2D(n.TEXTURE_2D,st,Lt,gt.width,gt.height,0,xt,Ot,gt.data)}else if(v.isDataArrayTexture)if(I){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,Lt,rt.width,rt.height,rt.depth),dt)if(v.layerUpdates.size>0){const st=sh(rt.width,rt.height,v.format,v.type);for(const Q of v.layerUpdates){const Ct=rt.data.subarray(Q*st/rt.data.BYTES_PER_ELEMENT,(Q+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,xt,Ot,Ct)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,Ot,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,xt,Ot,rt.data);else if(v.isData3DTexture)I?(ct&&e.texStorage3D(n.TEXTURE_3D,bt,Lt,rt.width,rt.height,rt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,Ot,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,xt,Ot,rt.data);else if(v.isFramebufferTexture){if(ct)if(I)e.texStorage2D(n.TEXTURE_2D,bt,Lt,rt.width,rt.height);else{let st=rt.width,Q=rt.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Lt,st,Q,0,xt,Ot,null),st>>=1,Q>>=1}}else if(Kt.length>0){if(I&&ct){const st=Gt(Kt[0]);e.texStorage2D(n.TEXTURE_2D,bt,Lt,st.width,st.height)}for(let st=0,Q=Kt.length;st<Q;st++)gt=Kt[st],I?dt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt,Ot,gt):e.texImage2D(n.TEXTURE_2D,st,Lt,xt,Ot,gt);v.generateMipmaps=!1}else if(I){if(ct){const st=Gt(rt);e.texStorage2D(n.TEXTURE_2D,bt,Lt,st.width,st.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ot,rt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,xt,Ot,rt);m(v)&&d(X),Pt.__version=Y.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function nt(T,v,O){if(v.image.length!==6)return;const X=ne(T,v),tt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);const Y=i.get(tt);if(tt.version!==Y.__version||X===!0){e.activeTexture(n.TEXTURE0+O);const Pt=ce.getPrimaries(ce.workingColorSpace),lt=v.colorSpace===hi?null:ce.getPrimaries(v.colorSpace),At=v.colorSpace===hi||Pt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Rt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,xt=[];for(let Q=0;Q<6;Q++)!Rt&&!rt?xt[Q]=x(v.image[Q],!0,r.maxCubemapSize):xt[Q]=rt?v.image[Q].image:v.image[Q],xt[Q]=Wt(v,xt[Q]);const Ot=xt[0],Lt=s.convert(v.format,v.colorSpace),gt=s.convert(v.type),Kt=b(v.internalFormat,Lt,gt,v.colorSpace),I=v.isVideoTexture!==!0,ct=Y.__version===void 0||X===!0,dt=tt.dataReady;let bt=A(v,Ot);Yt(n.TEXTURE_CUBE_MAP,v);let st;if(Rt){I&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Kt,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){st=xt[Q].mipmaps;for(let Ct=0;Ct<st.length;Ct++){const Xt=st[Ct];v.format!==Pn?Lt!==null?I?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Xt.width,Xt.height,Lt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Kt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Xt.width,Xt.height,Lt,gt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Kt,Xt.width,Xt.height,0,Lt,gt,Xt.data)}}}else{if(st=v.mipmaps,I&&ct){st.length>0&&bt++;const Q=Gt(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt[Q].width,xt[Q].height,Lt,gt,xt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,xt[Q].width,xt[Q].height,0,Lt,gt,xt[Q].data);for(let Ct=0;Ct<st.length;Ct++){const Se=st[Ct].image[Q].image;I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,Se.width,Se.height,Lt,gt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Kt,Se.width,Se.height,0,Lt,gt,Se.data)}}else{I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Lt,gt,xt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Lt,gt,xt[Q]);for(let Ct=0;Ct<st.length;Ct++){const Xt=st[Ct];I?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,Lt,gt,Xt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Kt,Lt,gt,Xt.image[Q])}}}m(v)&&d(n.TEXTURE_CUBE_MAP),Y.__version=tt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function St(T,v,O,X,tt,Y){const Pt=s.convert(O.format,O.colorSpace),lt=s.convert(O.type),At=b(O.internalFormat,Pt,lt,O.colorSpace),Rt=i.get(v),rt=i.get(O);if(rt.__renderTarget=v,!Rt.__hasExternalTextures){const xt=Math.max(1,v.width>>Y),Ot=Math.max(1,v.height>>Y);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,At,xt,Ot,v.depth,0,Pt,lt,null):e.texImage2D(tt,Y,At,xt,Ot,0,Pt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,tt,rt.__webglTexture,0,ut(v)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,tt,rt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(T,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const X=v.depthTexture,tt=X&&X.isDepthTexture?X.type:null,Y=_(v.stencilBuffer,tt),Pt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ut(v);it(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Y,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Y,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Y,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,T)}else{const X=v.textures;for(let tt=0;tt<X.length;tt++){const Y=X[tt],Pt=s.convert(Y.format,Y.colorSpace),lt=s.convert(Y.type),At=b(Y.internalFormat,Pt,lt,Y.colorSpace),Rt=ut(v);O&&it(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,At,v.width,v.height):it(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,At,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,At,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(v.depthTexture);X.__renderTarget=v,(!X.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),z(v.depthTexture,0);const tt=X.__webglTexture,Y=ut(v);if(v.depthTexture.format===es)it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(v.depthTexture.format===ns)it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function te(T){const v=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const X=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){const tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",tt)};X.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=X}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=T.texture.mipmaps;X&&X.length>0?wt(v.__webglFramebuffer[0],T):wt(v.__webglFramebuffer,T)}else if(O){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=n.createRenderbuffer(),Dt(v.__webglDepthbuffer[X],T,!1);else{const tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Y)}}else{const X=T.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Dt(v.__webglDepthbuffer,T,!1);else{const tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(T,v,O){const X=i.get(T);v!==void 0&&St(X.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&te(T)}function R(T){const v=T.texture,O=i.get(T),X=i.get(v);T.addEventListener("dispose",C);const tt=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Pt=tt.length>1;if(Pt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=v.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let At=0;At<v.mipmaps.length;At++)O.__webglFramebuffer[lt][At]=n.createFramebuffer()}else O.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)O.__webglFramebuffer[lt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let lt=0,At=tt.length;lt<At;lt++){const Rt=i.get(tt[lt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&it(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const At=tt[lt];O.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);const Rt=s.convert(At.format,At.colorSpace),rt=s.convert(At.type),xt=b(At.internalFormat,Rt,rt,At.colorSpace,T.isXRRenderTarget===!0),Ot=ut(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,xt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let At=0;At<v.mipmaps.length;At++)St(O.__webglFramebuffer[lt][At],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,At);else St(O.__webglFramebuffer[lt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let lt=0,At=tt.length;lt<At;lt++){const Rt=tt[lt],rt=i.get(Rt);let xt=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Yt(xt,Rt),St(O.__webglFramebuffer,T,Rt,n.COLOR_ATTACHMENT0+lt,xt,0),m(Rt)&&d(xt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,X.__webglTexture),Yt(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let At=0;At<v.mipmaps.length;At++)St(O.__webglFramebuffer[At],T,v,n.COLOR_ATTACHMENT0,lt,At);else St(O.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,lt,0);m(v)&&d(lt),e.unbindTexture()}T.depthBuffer&&te(T)}function et(T){const v=T.textures;for(let O=0,X=v.length;O<X;O++){const tt=v[O];if(m(tt)){const Y=E(T),Pt=i.get(tt).__webglTexture;e.bindTexture(Y,Pt),d(Y),e.unbindTexture()}}}const $=[],Z=[];function j(T){if(T.samples>0){if(it(T)===!1){const v=T.textures,O=T.width,X=T.height;let tt=n.COLOR_BUFFER_BIT;const Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(T),lt=v.length>1;if(lt)for(let Rt=0;Rt<v.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const At=T.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<v.length;Rt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const rt=i.get(v[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,tt,n.NEAREST),c===!0&&($.length=0,Z.length=0,$.push(n.COLOR_ATTACHMENT0+Rt),T.depthBuffer&&T.resolveDepthBuffer===!1&&($.push(Y),Z.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<v.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const rt=i.get(v[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ut(T){return Math.min(r.maxSamples,T.samples)}function it(T){const v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ft(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Wt(T,v){const O=T.colorSpace,X=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Mr&&O!==hi&&(ce.getTransfer(O)===ge?(X!==Pn||tt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=z,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=ye,this.setupRenderTarget=R,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=St,this.useMultisampledRTT=it}function r_(n,t){function e(i,r=hi){let s;const o=ce.getTransfer(r);if(i===zn)return n.UNSIGNED_BYTE;if(i===Oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===Pn)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===zc)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===nu)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===js||i===Zs||i===$s||i===Qs)if(o===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===ja||i===Za)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ja||i===ja)return o===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Za)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===Qa||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===cc||i===lc||i===hc||i===uc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$a)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return o===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fc||i===dc||i===pc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===fc)return o===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mc||i===gc||i===_c||i===xc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===mc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new mu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new $n({vertexShader:s_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new ps(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c_ extends wr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new a_,d={},E=e.getContextAttributes();let b=null,_=null;const A=[],w=[],C=new ht;let L=null;const S=new un;S.viewport=new _e;const M=new un;M.viewport=new _e;const P=[S,M],F=new Rp;let W=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=A[J];return nt===void 0&&(nt=new ra,A[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=A[J];return nt===void 0&&(nt=new ra,A[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=A[J];return nt===void 0&&(nt=new ra,A[J]=nt),nt.getHandSpace()};function z(J){const nt=w.indexOf(J.inputSource);if(nt===-1)return;const St=A[nt];St!==void 0&&(St.update(J.inputSource,J.frame,l||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",K);for(let J=0;J<A.length;J++){const nt=w[J];nt!==null&&(w[J]=null,A[J].disconnect(nt))}W=null,B=null,m.reset();for(const J in d)delete d[J];t.setRenderTarget(b),p=null,f=null,u=null,r=null,_=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",q),r.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,wt=null;E.depth&&(wt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=E.stencil?ns:es,Dt=E.stencil?ts:Ni);const te={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(te),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Fi(f.textureWidth,f.textureHeight,{format:Pn,type:zn,depthTexture:new pu(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Fi(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(J){for(let nt=0;nt<J.removed.length;nt++){const St=J.removed[nt],Dt=w.indexOf(St);Dt>=0&&(w[Dt]=null,A[Dt].disconnect(St))}for(let nt=0;nt<J.added.length;nt++){const St=J.added[nt];let Dt=w.indexOf(St);if(Dt===-1){for(let te=0;te<A.length;te++)if(te>=w.length){w.push(St),Dt=te;break}else if(w[te]===null){w[te]=St,Dt=te;break}if(Dt===-1)break}const wt=A[Dt];wt&&wt.connect(St)}}const G=new D,at=new D;function pt(J,nt,St){G.setFromMatrixPosition(nt.matrixWorld),at.setFromMatrixPosition(St.matrixWorld);const Dt=G.distanceTo(at),wt=nt.projectionMatrix.elements,te=St.projectionMatrix.elements,ye=wt[14]/(wt[10]-1),R=wt[14]/(wt[10]+1),et=(wt[9]+1)/wt[5],$=(wt[9]-1)/wt[5],Z=(wt[8]-1)/wt[0],j=(te[8]+1)/te[0],ut=ye*Z,it=ye*j,ft=Dt/(-Z+j),Wt=ft*-Z;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Wt),J.translateZ(ft),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),wt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Gt=ye+ft,T=R+ft,v=ut-Wt,O=it+(Dt-Wt),X=et*R/T*Gt,tt=$*R/T*Gt;J.projectionMatrix.makePerspective(v,O,X,tt,Gt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let nt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),F.near=M.near=S.near=nt,F.far=M.far=S.far=St,(W!==F.near||B!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,B=F.far),F.layers.mask=J.layers.mask|6,S.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;const Dt=J.parent,wt=F.cameras;vt(F,Dt);for(let te=0;te<wt.length;te++)vt(wt[te],Dt);wt.length===2?pt(F,S,M):F.projectionMatrix.copy(S.projectionMatrix),Yt(J,F,Dt)};function Yt(J,nt,St){St===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return d[J]};let ne=null;function he(J,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){const St=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Dt=!1;St.length!==F.cameras.length&&(F.cameras.length=0,Dt=!0);for(let R=0;R<St.length;R++){const et=St[R];let $=null;if(p!==null)$=p.getViewport(et);else{const j=u.getViewSubImage(f,et);$=j.viewport,R===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let Z=P[R];Z===void 0&&(Z=new un,Z.layers.enable(R),Z.viewport=new _e,P[R]=Z),Z.matrix.fromArray(et.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(et.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set($.x,$.y,$.width,$.height),R===0&&(F.matrix.copy(Z.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Dt===!0&&F.cameras.push(Z)}const wt=r.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const R=u.getDepthInformation(St[0]);R&&R.isValid&&R.texture&&m.init(R,r.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let R=0;R<St.length;R++){const et=St[R].camera;if(et){let $=d[et];$||($=new mu,d[et]=$);const Z=u.getCameraImage(et);$.sourceTexture=Z}}}}for(let St=0;St<A.length;St++){const Dt=w[St],wt=A[St];Dt!==null&&wt!==void 0&&wt.update(Dt,nt,l||o)}ne&&ne(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const se=new wu;se.setAnimationLoop(he),this.setAnimationLoop=function(J){ne=J},this.dispose=function(){}}}const bi=new bn,l_=new xe;function h_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,hu(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,E,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,E,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const E=t.get(d),b=E.envMap,_=E.envMapRotation;b&&(m.envMap.value=b,bi.copy(_),bi.x*=-1,bi.y*=-1,bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(bi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function u_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const _=b.program;i.uniformBlockBinding(E,_)}function l(E,b){let _=r[E.id];_===void 0&&(g(E),_=h(E),r[E.id]=_,E.addEventListener("dispose",m));const A=b.program;i.updateUBOMapping(E,A);const w=t.render.frame;s[E.id]!==w&&(f(E),s[E.id]=w)}function h(E){const b=u();E.__bindingPointIndex=b;const _=n.createBuffer(),A=E.__size,w=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const b=r[E.id],_=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,C=_.length;w<C;w++){const L=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,M=L.length;S<M;S++){const P=L[S];if(p(P,w,S,A)===!0){const F=P.__offset,W=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let z=0;z<W.length;z++){const q=W[z],K=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,F+B,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,b,_,A){const w=E.value,C=b+"_"+_;if(A[C]===void 0)return typeof w=="number"||typeof w=="boolean"?A[C]=w:A[C]=w.clone(),!0;{const L=A[C];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return A[C]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(E){const b=E.uniforms;let _=0;const A=16;for(let C=0,L=b.length;C<L;C++){const S=Array.isArray(b[C])?b[C]:[b[C]];for(let M=0,P=S.length;M<P;M++){const F=S[M],W=Array.isArray(F.value)?F.value:[F.value];for(let B=0,z=W.length;B<z;B++){const q=W[B],K=x(q),G=_%A,at=G%K.boundary,pt=G+at;_+=at,pt!==0&&A-pt<K.storage&&(_+=A-pt),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=K.storage}}}const w=_%A;return w>0&&(_+=A-w),E.__size=_,E.__cache={},this}function x(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}class f_{constructor(t={}){const{canvas:e=ld(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let A=!1;this._outputColorSpace=ln;let w=0,C=0,L=null,S=-1,M=null;const P=new _e,F=new _e;let W=null;const B=new $t(0);let z=0,q=e.width,K=e.height,G=1,at=null,pt=null;const vt=new _e(0,0,q,K),Yt=new _e(0,0,q,K);let ne=!1;const he=new Kc;let se=!1,J=!1;const nt=new xe,St=new D,Dt=new _e,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function ye(){return L===null?G:1}let R=i;function et(y,U){return e.getContext(y,U)}try{const y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nc}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",st,!1),R===null){const U="webgl2";if(R=et(U,y),R===null)throw et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let $,Z,j,ut,it,ft,Wt,Gt,T,v,O,X,tt,Y,Pt,lt,At,Rt,rt,xt,Ot,Lt,gt,Kt;function I(){$=new Sg(R),$.init(),Lt=new r_(R,$),Z=new mg(R,$,t,Lt),j=new n_(R,$),Z.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ut=new Tg(R),it=new G1,ft=new i_(R,$,j,it,Z,Lt,ut),Wt=new _g(_),Gt=new yg(_),T=new Lp(R),gt=new dg(R,T),v=new bg(R,T,ut,gt),O=new Ag(R,v,T,ut),rt=new wg(R,Z,ft),lt=new gg(it),X=new V1(_,Wt,Gt,$,Z,gt,lt),tt=new h_(_,it),Y=new X1,Pt=new Z1($),Rt=new fg(_,Wt,Gt,j,O,p,c),At=new t_(_,O,Z),Kt=new u_(R,ut,Z,j),xt=new pg(R,$,ut),Ot=new Eg(R,$,ut),ut.programs=X.programs,_.capabilities=Z,_.extensions=$,_.properties=it,_.renderLists=Y,_.shadowMap=At,_.state=j,_.info=ut}I();const ct=new c_(_,R);this.xr=ct,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const y=$.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=$.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(q,K,!1))},this.getSize=function(y){return y.set(q,K)},this.setSize=function(y,U,H=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=y,K=U,e.width=Math.floor(y*G),e.height=Math.floor(U*G),H===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(q*G,K*G).floor()},this.setDrawingBufferSize=function(y,U,H){q=y,K=U,G=H,e.width=Math.floor(y*H),e.height=Math.floor(U*H),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(vt)},this.setViewport=function(y,U,H,V){y.isVector4?vt.set(y.x,y.y,y.z,y.w):vt.set(y,U,H,V),j.viewport(P.copy(vt).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(Yt)},this.setScissor=function(y,U,H,V){y.isVector4?Yt.set(y.x,y.y,y.z,y.w):Yt.set(y,U,H,V),j.scissor(F.copy(Yt).multiplyScalar(G).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){j.setScissorTest(ne=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){pt=y},this.getClearColor=function(y){return y.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,H=!0){let V=0;if(y){let N=!1;if(L!==null){const ot=L.texture.format;N=ot===Vc||ot===Hc||ot===kc}if(N){const ot=L.texture.type,_t=ot===zn||ot===Ni||ot===Qr||ot===ts||ot===Oc||ot===Bc,Tt=Rt.getClearColor(),Mt=Rt.getClearAlpha(),Ft=Tt.r,zt=Tt.g,Ut=Tt.b;_t?(g[0]=Ft,g[1]=zt,g[2]=Ut,g[3]=Mt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Ft,x[1]=zt,x[2]=Ut,x[3]=Mt,R.clearBufferiv(R.COLOR,0,x))}else V|=R.COLOR_BUFFER_BIT}U&&(V|=R.DEPTH_BUFFER_BIT),H&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Rt.dispose(),Y.dispose(),Pt.dispose(),it.dispose(),Wt.dispose(),Gt.dispose(),O.dispose(),gt.dispose(),Kt.dispose(),X.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Dn),ct.removeEventListener("sessionend",ml),gi.stop()};function dt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const y=ut.autoReset,U=At.enabled,H=At.autoUpdate,V=At.needsUpdate,N=At.type;I(),ut.autoReset=y,At.enabled=U,At.autoUpdate=H,At.needsUpdate=V,At.type=N}function st(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Q(y){const U=y.target;U.removeEventListener("dispose",Q),Ct(U)}function Ct(y){Xt(y),it.remove(y)}function Xt(y){const U=it.get(y).programs;U!==void 0&&(U.forEach(function(H){X.releaseProgram(H)}),y.isShaderMaterial&&X.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,H,V,N,ot){U===null&&(U=wt);const _t=N.isMesh&&N.matrixWorld.determinant()<0,Tt=$u(y,U,H,V,N);j.setMaterial(V,_t);let Mt=H.index,Ft=1;if(V.wireframe===!0){if(Mt=v.getWireframeAttribute(H),Mt===void 0)return;Ft=2}const zt=H.drawRange,Ut=H.attributes.position;let ee=zt.start*Ft,me=(zt.start+zt.count)*Ft;ot!==null&&(ee=Math.max(ee,ot.start*Ft),me=Math.min(me,(ot.start+ot.count)*Ft)),Mt!==null?(ee=Math.max(ee,0),me=Math.min(me,Mt.count)):Ut!=null&&(ee=Math.max(ee,0),me=Math.min(me,Ut.count));const De=me-ee;if(De<0||De===1/0)return;gt.setup(N,V,Tt,H,Mt);let Ee,ve=xt;if(Mt!==null&&(Ee=T.get(Mt),ve=Ot,ve.setIndex(Ee)),N.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*ye()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(N.isLine){let Nt=V.linewidth;Nt===void 0&&(Nt=1),j.setLineWidth(Nt*ye()),N.isLineSegments?ve.setMode(R.LINES):N.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else N.isPoints?ve.setMode(R.POINTS):N.isSprite&&ve.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($.get("WEBGL_multi_draw"))ve.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Nt=N._multiDrawStarts,Ce=N._multiDrawCounts,ae=N._multiDrawCount,sn=Mt?T.get(Mt).bytesPerElement:1,Vi=it.get(V).currentProgram.getUniforms();for(let on=0;on<ae;on++)Vi.setValue(R,"_gl_DrawID",on),ve.render(Nt[on]/sn,Ce[on])}else if(N.isInstancedMesh)ve.renderInstances(ee,De,N.count);else if(H.isInstancedBufferGeometry){const Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ce=Math.min(H.instanceCount,Nt);ve.renderInstances(ee,De,Ce)}else ve.render(ee,De)};function Se(y,U,H){y.transparent===!0&&y.side===Nn&&y.forceSinglePass===!1?(y.side=Qe,y.needsUpdate=!0,Ss(y,U,H),y.side=Zn,y.needsUpdate=!0,Ss(y,U,H),y.side=Nn):Ss(y,U,H)}this.compile=function(y,U,H=null){H===null&&(H=y),d=Pt.get(H),d.init(U),b.push(d),H.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),y!==H&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const V=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ot=N.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){const Tt=ot[_t];Se(Tt,H,N),V.add(Tt)}else Se(ot,H,N),V.add(ot)}),d=b.pop(),V},this.compileAsync=function(y,U,H=null){const V=this.compile(y,U,H);return new Promise(N=>{function ot(){if(V.forEach(function(_t){it.get(_t).currentProgram.isReady()&&V.delete(_t)}),V.size===0){N(y);return}setTimeout(ot,10)}$.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let le=null;function Vn(y){le&&le(y)}function Dn(){gi.stop()}function ml(){gi.start()}const gi=new wu;gi.setAnimationLoop(Vn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(y){le=y,ct.setAnimationLoop(y),y===null?gi.stop():gi.start()},ct.addEventListener("sessionstart",Dn),ct.addEventListener("sessionend",ml),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(U),U=ct.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,U,L),d=Pt.get(y,b.length),d.init(U),b.push(d),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),he.setFromProjectionMatrix(nt,Bn,U.reversedDepth),J=this.localClippingEnabled,se=lt.init(this.clippingPlanes,J),m=Y.get(y,E.length),m.init(),E.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&No(ot,U,-1/0,_.sortObjects)}No(y,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,pt),te=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,te&&Rt.addToRenderList(m,y),this.info.render.frame++,se===!0&&lt.beginShadows();const H=d.state.shadowsArray;At.render(H,y,U),se===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){const ot=U.cameras;if(N.length>0)for(let _t=0,Tt=ot.length;_t<Tt;_t++){const Mt=ot[_t];_l(V,N,y,Mt)}te&&Rt.render(y);for(let _t=0,Tt=ot.length;_t<Tt;_t++){const Mt=ot[_t];gl(m,y,Mt,Mt.viewport)}}else N.length>0&&_l(V,N,y,U),te&&Rt.render(y),gl(m,y,U);L!==null&&C===0&&(ft.updateMultisampleRenderTarget(L),ft.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(_,y,U),gt.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],se===!0&&lt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function No(y,U,H,V){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||he.intersectsSprite(y)){V&&Dt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(nt);const _t=O.update(y),Tt=y.material;Tt.visible&&m.push(y,_t,Tt,H,Dt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||he.intersectsObject(y))){const _t=O.update(y),Tt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Dt.copy(y.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Dt.copy(_t.boundingSphere.center)),Dt.applyMatrix4(y.matrixWorld).applyMatrix4(nt)),Array.isArray(Tt)){const Mt=_t.groups;for(let Ft=0,zt=Mt.length;Ft<zt;Ft++){const Ut=Mt[Ft],ee=Tt[Ut.materialIndex];ee&&ee.visible&&m.push(y,_t,ee,H,Dt.z,Ut)}}else Tt.visible&&m.push(y,_t,Tt,H,Dt.z,null)}}const ot=y.children;for(let _t=0,Tt=ot.length;_t<Tt;_t++)No(ot[_t],U,H,V)}function gl(y,U,H,V){const N=y.opaque,ot=y.transmissive,_t=y.transparent;d.setupLightsView(H),se===!0&&lt.setGlobalState(_.clippingPlanes,H),V&&j.viewport(P.copy(V)),N.length>0&&ys(N,U,H),ot.length>0&&ys(ot,U,H),_t.length>0&&ys(_t,U,H),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function _l(y,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new Fi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?hs:zn,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ot=d.state.transmissionRenderTarget[V.id],_t=V.viewport||P;ot.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Ft=_.getActiveMipmapLevel();_.setRenderTarget(ot),_.getClearColor(B),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),te&&Rt.render(H);const zt=_.toneMapping;_.toneMapping=mi;const Ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),se===!0&&lt.setGlobalState(_.clippingPlanes,V),ys(y,H,V),ft.updateMultisampleRenderTarget(ot),ft.updateRenderTargetMipmap(ot),$.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,De=U.length;me<De;me++){const Ee=U[me],ve=Ee.object,Nt=Ee.geometry,Ce=Ee.material,ae=Ee.group;if(Ce.side===Nn&&ve.layers.test(V.layers)){const sn=Ce.side;Ce.side=Qe,Ce.needsUpdate=!0,xl(ve,H,V,Nt,Ce,ae),Ce.side=sn,Ce.needsUpdate=!0,ee=!0}}ee===!0&&(ft.updateMultisampleRenderTarget(ot),ft.updateRenderTargetMipmap(ot))}_.setRenderTarget(Tt,Mt,Ft),_.setClearColor(B,z),Ut!==void 0&&(V.viewport=Ut),_.toneMapping=zt}function ys(y,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ot=y.length;N<ot;N++){const _t=y[N],Tt=_t.object,Mt=_t.geometry,Ft=_t.group;let zt=_t.material;zt.allowOverride===!0&&V!==null&&(zt=V),Tt.layers.test(H.layers)&&xl(Tt,U,H,Mt,zt,Ft)}}function xl(y,U,H,V,N,ot){y.onBeforeRender(_,U,H,V,N,ot),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(_,U,H,V,y,ot),N.transparent===!0&&N.side===Nn&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,_.renderBufferDirect(H,U,V,N,y,ot),N.side=Zn,N.needsUpdate=!0,_.renderBufferDirect(H,U,V,N,y,ot),N.side=Nn):_.renderBufferDirect(H,U,V,N,y,ot),y.onAfterRender(_,U,H,V,N,ot)}function Ss(y,U,H){U.isScene!==!0&&(U=wt);const V=it.get(y),N=d.state.lights,ot=d.state.shadowsArray,_t=N.state.version,Tt=X.getParameters(y,N.state,ot,U,H),Mt=X.getProgramCacheKey(Tt);let Ft=V.programs;V.environment=y.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(y.isMeshStandardMaterial?Gt:Wt).get(y.envMap||V.environment),V.envMapRotation=V.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",Q),Ft=new Map,V.programs=Ft);let zt=Ft.get(Mt);if(zt!==void 0){if(V.currentProgram===zt&&V.lightsStateVersion===_t)return Ml(y,Tt),zt}else Tt.uniforms=X.getUniforms(y),y.onBeforeCompile(Tt,_),zt=X.acquireProgram(Tt,Mt),Ft.set(Mt,zt),V.uniforms=Tt.uniforms;const Ut=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),Ml(y,Tt),V.needsLights=tf(y),V.lightsStateVersion=_t,V.needsLights&&(Ut.ambientLightColor.value=N.state.ambient,Ut.lightProbe.value=N.state.probe,Ut.directionalLights.value=N.state.directional,Ut.directionalLightShadows.value=N.state.directionalShadow,Ut.spotLights.value=N.state.spot,Ut.spotLightShadows.value=N.state.spotShadow,Ut.rectAreaLights.value=N.state.rectArea,Ut.ltc_1.value=N.state.rectAreaLTC1,Ut.ltc_2.value=N.state.rectAreaLTC2,Ut.pointLights.value=N.state.point,Ut.pointLightShadows.value=N.state.pointShadow,Ut.hemisphereLights.value=N.state.hemi,Ut.directionalShadowMap.value=N.state.directionalShadowMap,Ut.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ut.spotShadowMap.value=N.state.spotShadowMap,Ut.spotLightMatrix.value=N.state.spotLightMatrix,Ut.spotLightMap.value=N.state.spotLightMap,Ut.pointShadowMap.value=N.state.pointShadowMap,Ut.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=zt,V.uniformsList=null,zt}function vl(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=to.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function Ml(y,U){const H=it.get(y);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function $u(y,U,H,V,N){U.isScene!==!0&&(U=wt),ft.resetTextureUnits();const ot=U.fog,_t=V.isMeshStandardMaterial?U.environment:null,Tt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Mr,Mt=(V.isMeshStandardMaterial?Gt:Wt).get(V.envMap||_t),Ft=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,zt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!H.morphAttributes.position,ee=!!H.morphAttributes.normal,me=!!H.morphAttributes.color;let De=mi;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(De=_.toneMapping);const Ee=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=Ee!==void 0?Ee.length:0,Nt=it.get(V),Ce=d.state.lights;if(se===!0&&(J===!0||y!==M)){const Je=y===M&&V.id===S;lt.setState(V,y,Je)}let ae=!1;V.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ce.state.version||Nt.outputColorSpace!==Tt||N.isBatchedMesh&&Nt.batching===!1||!N.isBatchedMesh&&Nt.batching===!0||N.isBatchedMesh&&Nt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Nt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Nt.instancing===!1||!N.isInstancedMesh&&Nt.instancing===!0||N.isSkinnedMesh&&Nt.skinning===!1||!N.isSkinnedMesh&&Nt.skinning===!0||N.isInstancedMesh&&Nt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Nt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Nt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Nt.instancingMorph===!1&&N.morphTexture!==null||Nt.envMap!==Mt||V.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==lt.numPlanes||Nt.numIntersection!==lt.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==zt||Nt.morphTargets!==Ut||Nt.morphNormals!==ee||Nt.morphColors!==me||Nt.toneMapping!==De||Nt.morphTargetsCount!==ve)&&(ae=!0):(ae=!0,Nt.__version=V.version);let sn=Nt.currentProgram;ae===!0&&(sn=Ss(V,U,N));let Vi=!1,on=!1,Lr=!1;const Pe=sn.getUniforms(),gn=Nt.uniforms;if(j.useProgram(sn.program)&&(Vi=!0,on=!0,Lr=!0),V.id!==S&&(S=V.id,on=!0),Vi||M!==y){j.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Pe.setValue(R,"projectionMatrix",y.projectionMatrix),Pe.setValue(R,"viewMatrix",y.matrixWorldInverse);const nn=Pe.map.cameraPosition;nn!==void 0&&nn.setValue(R,St.setFromMatrixPosition(y.matrixWorld)),Z.logarithmicDepthBuffer&&Pe.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Pe.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,on=!0,Lr=!0)}if(N.isSkinnedMesh){Pe.setOptional(R,N,"bindMatrix"),Pe.setOptional(R,N,"bindMatrixInverse");const Je=N.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Pe.setValue(R,"boneTexture",Je.boneTexture,ft))}N.isBatchedMesh&&(Pe.setOptional(R,N,"batchingTexture"),Pe.setValue(R,"batchingTexture",N._matricesTexture,ft),Pe.setOptional(R,N,"batchingIdTexture"),Pe.setValue(R,"batchingIdTexture",N._indirectTexture,ft),Pe.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Pe.setValue(R,"batchingColorTexture",N._colorsTexture,ft));const _n=H.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&rt.update(N,H,sn),(on||Nt.receiveShadow!==N.receiveShadow)&&(Nt.receiveShadow=N.receiveShadow,Pe.setValue(R,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(gn.envMap.value=Mt,gn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(gn.envMapIntensity.value=U.environmentIntensity),on&&(Pe.setValue(R,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&Qu(gn,Lr),ot&&V.fog===!0&&tt.refreshFogUniforms(gn,ot),tt.refreshMaterialUniforms(gn,V,G,K,d.state.transmissionRenderTarget[y.id]),to.upload(R,vl(Nt),gn,ft)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(to.upload(R,vl(Nt),gn,ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Pe.setValue(R,"center",N.center),Pe.setValue(R,"modelViewMatrix",N.modelViewMatrix),Pe.setValue(R,"normalMatrix",N.normalMatrix),Pe.setValue(R,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Je=V.uniformsGroups;for(let nn=0,Fo=Je.length;nn<Fo;nn++){const _i=Je[nn];Kt.update(_i,sn),Kt.bind(_i,sn)}}return sn}function Qu(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function tf(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,U,H){const V=it.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),it.get(y.texture).__webglTexture=U,it.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){const H=it.get(y);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const ef=R.createFramebuffer();this.setRenderTarget=function(y,U=0,H=0){L=y,w=U,C=H;let V=!0,N=null,ot=!1,_t=!1;if(y){const Mt=it.get(y);if(Mt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),V=!1;else if(Mt.__webglFramebuffer===void 0)ft.setupRenderTarget(y);else if(Mt.__hasExternalTextures)ft.rebindTextures(y,it.get(y.texture).__webglTexture,it.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ut=y.depthTexture;if(Mt.__boundDepthTexture!==Ut){if(Ut!==null&&it.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(y)}}const Ft=y.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const zt=it.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[U])?N=zt[U][H]:N=zt[U],ot=!0):y.samples>0&&ft.useMultisampledRTT(y)===!1?N=it.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[H]:N=zt,P.copy(y.viewport),F.copy(y.scissor),W=y.scissorTest}else P.copy(vt).multiplyScalar(G).floor(),F.copy(Yt).multiplyScalar(G).floor(),W=ne;if(H!==0&&(N=ef),j.bindFramebuffer(R.FRAMEBUFFER,N)&&V&&j.drawBuffers(y,N),j.viewport(P),j.scissor(F),j.setScissorTest(W),ot){const Mt=it.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,H)}else if(_t){const Mt=U;for(let Ft=0;Ft<y.textures.length;Ft++){const zt=it.get(y.textures[Ft]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ft,zt.__webglTexture,H,Mt)}}else if(y!==null&&H!==0){const Mt=it.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(y,U,H,V,N,ot,_t,Tt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=it.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){j.bindFramebuffer(R.FRAMEBUFFER,Mt);try{const Ft=y.textures[Tt],zt=Ft.format,Ut=Ft.type;if(!Z.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-V&&H>=0&&H<=y.height-N&&(y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Tt),R.readPixels(U,H,V,N,Lt.convert(zt),Lt.convert(Ut),ot))}finally{const Ft=L!==null?it.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(y,U,H,V,N,ot,_t,Tt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=it.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(U>=0&&U<=y.width-V&&H>=0&&H<=y.height-N){j.bindFramebuffer(R.FRAMEBUFFER,Mt);const Ft=y.textures[Tt],zt=Ft.format,Ut=Ft.type;if(!Z.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.bufferData(R.PIXEL_PACK_BUFFER,ot.byteLength,R.STREAM_READ),y.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Tt),R.readPixels(U,H,V,N,Lt.convert(zt),Lt.convert(Ut),0);const me=L!==null?it.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,me);const De=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await hd(R,De,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ot),R.deleteBuffer(ee),R.deleteSync(De),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,H=0){const V=Math.pow(2,-H),N=Math.floor(y.image.width*V),ot=Math.floor(y.image.height*V),_t=U!==null?U.x:0,Tt=U!==null?U.y:0;ft.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,_t,Tt,N,ot),j.unbindTexture()};const nf=R.createFramebuffer(),rf=R.createFramebuffer();this.copyTextureToTexture=function(y,U,H=null,V=null,N=0,ot=null){ot===null&&(N!==0?(rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=N,N=0):ot=0);let _t,Tt,Mt,Ft,zt,Ut,ee,me,De;const Ee=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(H!==null)_t=H.max.x-H.min.x,Tt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Ft=H.min.x,zt=H.min.y,Ut=H.isBox3?H.min.z:0;else{const _n=Math.pow(2,-N);_t=Math.floor(Ee.width*_n),Tt=Math.floor(Ee.height*_n),y.isDataArrayTexture?Mt=Ee.depth:y.isData3DTexture?Mt=Math.floor(Ee.depth*_n):Mt=1,Ft=0,zt=0,Ut=0}V!==null?(ee=V.x,me=V.y,De=V.z):(ee=0,me=0,De=0);const ve=Lt.convert(U.format),Nt=Lt.convert(U.type);let Ce;U.isData3DTexture?(ft.setTexture3D(U,0),Ce=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ft.setTexture2DArray(U,0),Ce=R.TEXTURE_2D_ARRAY):(ft.setTexture2D(U,0),Ce=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);const ae=R.getParameter(R.UNPACK_ROW_LENGTH),sn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Vi=R.getParameter(R.UNPACK_SKIP_PIXELS),on=R.getParameter(R.UNPACK_SKIP_ROWS),Lr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ee.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ft),R.pixelStorei(R.UNPACK_SKIP_ROWS,zt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ut);const Pe=y.isDataArrayTexture||y.isData3DTexture,gn=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const _n=it.get(y),Je=it.get(U),nn=it.get(_n.__renderTarget),Fo=it.get(Je.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,nn.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let _i=0;_i<Mt;_i++)Pe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(y).__webglTexture,N,Ut+_i),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(U).__webglTexture,ot,De+_i)),R.blitFramebuffer(Ft,zt,_t,Tt,ee,me,_t,Tt,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||it.has(y)){const _n=it.get(y),Je=it.get(U);j.bindFramebuffer(R.READ_FRAMEBUFFER,nf),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,rf);for(let nn=0;nn<Mt;nn++)Pe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_n.__webglTexture,N,Ut+nn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_n.__webglTexture,N),gn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,ot,De+nn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,ot),N!==0?R.blitFramebuffer(Ft,zt,_t,Tt,ee,me,_t,Tt,R.COLOR_BUFFER_BIT,R.NEAREST):gn?R.copyTexSubImage3D(Ce,ot,ee,me,De+nn,Ft,zt,_t,Tt):R.copyTexSubImage2D(Ce,ot,ee,me,Ft,zt,_t,Tt);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else gn?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(Ce,ot,ee,me,De,_t,Tt,Mt,ve,Nt,Ee.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Ce,ot,ee,me,De,_t,Tt,Mt,ve,Ee.data):R.texSubImage3D(Ce,ot,ee,me,De,_t,Tt,Mt,ve,Nt,Ee):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ot,ee,me,_t,Tt,ve,Nt,Ee.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ot,ee,me,Ee.width,Ee.height,ve,Ee.data):R.texSubImage2D(R.TEXTURE_2D,ot,ee,me,_t,Tt,ve,Nt,Ee);R.pixelStorei(R.UNPACK_ROW_LENGTH,ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,sn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vi),R.pixelStorei(R.UNPACK_SKIP_ROWS,on),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Lr),ot===0&&U.generateMipmaps&&R.generateMipmap(Ce),j.unbindTexture()},this.initRenderTarget=function(y){it.get(y).__webglFramebuffer===void 0&&ft.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ft.setTextureCube(y,0):y.isData3DTexture?ft.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ft.setTexture2DArray(y,0):ft.setTexture2D(y,0),j.unbindTexture()},this.resetState=function(){w=0,C=0,L=null,j.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const uo=11.6,Hi=12.4,yn=(uo+Hi)/2,Lu=40,br=106,wo=50.5,Ao=70,rr=15,d_=-25,Ec=43,pr=br-yn,fo=1.2,vn=1/60,eo=Ao+uo/2+5.5,po=Ao-yn-Hi/2-5.5,gs=wo-Hi-yn,ie=(n,t,e)=>Math.min(e,Math.max(t,n)),tn=(29.5**2+9**2)/18,mn=-22;function Du(n,t){const e=Math.acos(1-Math.abs(t)/(2*tn));return{start:n,offset:t,arc:e*tn,length:2*tn*Math.sin(e)}}const p_=Du(0,-18),m_=Du(mn,5.45);function be(n,t=!0,e=0){let i=0,r=n,s=0;const{start:o,offset:a,arc:c,length:l}=t==="three"?m_:p_,h=n-o;if(t&&h>0)if(h>=2*c)i=a,r=o+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/tn,p=Math.sign(a)*tn*(1-Math.cos(f)),g=tn*Math.sin(f);i=u?a-p:p,r=o+(u?l-g:g),s=Math.sign(a)*f}return{x:i+e*Math.cos(s),z:r-e*Math.sin(s),yaw:s}}function g_(n,t,e){const i=be(n-e,t),r=be(n+e,t);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const fi=3.35,ue=be(Ao).z,cr=n=>ue+(n?13.6:-6.211),Qn=-84,_s=36,Iu=28;function mo(n="delivery"){const t=n==="collection",e=n==="shed";return{job:n,s:e?Qn:t?83:20,car:e?Iu:t?br:Lu,v:0,dir:1,power:0,brake:1,pressure:e?0:1,battery:!e,running:!e,starter:0,air:e?0:1,parked:e,signalling:!1,flag:"stop",phase:e?"cold":"request",coupled:!1,joined:!1,handbrake:!0,elapsed:0,timer:0,heldRoad:!1,door:0,holds:0,traffic:[-58,28,-103]}}const Ae=n=>n.job==="shed",fe=n=>n.job==="collection",Ro=n=>fe(n)&&["assemble","withdraw","done"].includes(n.phase),go=n=>Ae(n)?!1:fe(n)?!Ro(n):["shove","protect","spot","withdraw","done"].includes(n.phase),Uu=n=>Ro(n)?"three":go(n),Ge=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,_o=n=>Math.abs(n.s+yn-n.car)<1e-4,kn=n=>Math.abs(n.car+Hi-wo)<1e-4,Co=n=>Math.abs(n.car-br)<=fo,Po=n=>!n.parked&&n.running&&n.air>=1&&!["cold","shutdown","request","returnGate","neck","setting","protect","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined)),rl=n=>Math.abs(n.s-_s)<=fo,__=n=>Math.abs(n.s-Qn)<=1.6,xs=n=>fe(n)&&n.phase==="draw"&&n.heldRoad,Lo=n=>n.heldRoad&&(xs(n)?n.s<=po:n.phase==="spot"&&Co(n)&&n.s>eo),Nu=n=>n.s<=d_+(fe(n)?mn:0),sl=n=>n.s>=Ec-10,Fu=n=>Ae(n)?__(n):n.s<=(fe(n)?mn-10:85);function jr(n){switch(n.phase){case"stage":return _s;case"request":case"approach":return n.car-yn;case"draw":case"setting":return xs(n)?po-2:-31+(fe(n)?mn:0);case"shove":case"protect":return 39;case"spot":return pr;case"assemble":return gs;case"withdraw":return Ae(n)?Qn:fe(n)?mn-13:83;default:return n.s}}function Tc(n){return n.phase==="stage"&&n.s>_s+fo||Ae(n)&&n.phase==="withdraw"&&n.s<Qn-1.6?n.phase==="withdraw"?1:-1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&fe(n)||n.phase==="spot"&&n.s>pr+fo?-1:1}function Ph(n){return Lo(n)||n.phase==="stage"&&rl(n)||n.phase==="draw"&&!n.heldRoad&&Nu(n)||n.phase==="shove"&&sl(n)||n.phase==="spot"&&Co(n)||n.phase==="assemble"&&kn(n)||n.phase==="withdraw"&&Fu(n)}function x_(n){if(!Ge(n)||n.parked||!n.running||n.air<1)return!1;if(n.phase==="request")n.phase="approach";else if(n.phase==="neck")n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&Nu(n))n.phase="setting",n.timer=0;else return!1;return!0}function Ou(n){return!Ge(n)||!Po(n)?!1:(n.dir*=-1,!0)}function Bu(n,t){return Po(n)?(n.power=ie(Math.round(t),0,5),n.power&&(n.brake=0),!0):!1}function Er(n,t=1){n.brake=ie(t,0,1),n.brake&&(n.power=0)}function v_(n){if(!Ge(n))return!1;if(Lo(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="approach"&&_o(n))n.coupled?(n.handbrake=!1,n.phase=Ae(n)?"stage":fe(n)?"returnGate":"draw"):n.coupled=!0;else if(n.phase==="shove"&&sl(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&rl(n)||n.phase==="spot"&&Co(n)||n.phase==="assemble"&&kn(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function zu(n){return n.phase==="approach"?Ae(n)?ie(3+(jr(n)-n.s-6)*.61,3,rr):3:n.phase==="stage"||n.phase==="withdraw"&&Ae(n)?ie(2.5+(Math.abs(n.s-jr(n))-4)*.55,2.5,rr):n.phase==="withdraw"&&!fe(n)?6:n.phase==="assemble"&&n.signalling&&n.flag==="slow"?2.5:n.phase==="assemble"?ie(3+(gs-n.s-6)*.61,3,rr):n.phase==="spot"?ie(2.5+(Math.abs(n.s-pr)-4)*.55,2.5,rr):["shove","draw","withdraw"].includes(n.phase)?ie(6+Math.abs(n.s-jr(n))*.5,6,rr):rr}function M_(n){return!Ge(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")||n.signalling?!1:(Er(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function y_(n){if(!n.parked||!Ge(n)||!Ae(n))return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown")n.running?n.running=!1:(n.battery=!1,n.air=n.pressure=0,n.phase="done",n.timer=0);else return!1;return!0}function ol(n){if(n.signalling)return n.flag;const t=gs-n.s;return kn(n)||t<=.35&&n.v>.15?"stop":t<=11?"slow":"approach"}function ku(n,t){if(!n.signalling||n.phase!=="assemble"||t!=="stop"&&(kn(n)||!Po(n)))return!1;if(t==="stop")Er(n);else if(n.dir<0&&!Ou(n)||!Bu(n,t==="slow"?1:4))return!1;return n.flag=t,!0}function S_(n){n.phase!=="done"&&n.phase!=="request"&&(n.elapsed+=vn),n.timer+=vn;const t=[7.2,-8.5,7.2],e=[10,6,5];for(let u=0;u<3;u++){const f=t[u],p=n.traffic[u],g=(p+18)*Math.sign(f)+e[u]/2;if(u!==1&&n.traffic[u===0?2:0]-p>0&&n.traffic[u===0?2:0]-p<10||n.heldRoad&&g<-5.8&&g>-7)continue;const m=p+vn*f;n.traffic[u]=m>96?-102:m<-104?89:m}if(n.phase==="done")return;const i=n.traffic.every((u,f)=>Math.abs(u+18)>4.8+e[f]/2),r=fe(n);if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=r?"assemble":"shove"),n.phase==="protect"&&i&&n.timer>=2.8&&(n.phase=r?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-vn),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+vn/5)),n.phase==="withdraw"&&(n.job==="delivery"&&(n.door=Math.min(1,n.door+vn*.46)),Fu(n)&&Ge(n))){n.phase=Ae(n)?"shutdown":"done",n.timer=0;return}n.pressure+=(n.brake*n.air-n.pressure)*(n.coupled?.095:.14);const s=Po(n)?n.power*(n.coupled?.215:.32):0;let o=Math.abs(n.v);const a=zu(n)/3.6,c=.049+.009*o+n.pressure*(n.coupled?1.34:1.65);o>a?o=Math.max(a,o-vn*Math.max(.83,c)):o=ie(o+(s-c)*vn,0,a),n.v=o*n.dir,n.s+=n.v*vn;let l=r?-59:-47,h=r?pr:Ec;n.phase==="approach"&&(l=r?eo:9,h=n.car-yn),n.phase==="draw"&&(h=r?n.heldRoad?pr:po:Lu-yn),n.phase==="spot"&&(l=n.heldRoad?Ec-12:eo,h=pr+6),n.phase==="assemble"&&(h=gs),n.phase==="withdraw"&&(r||(l=eo),h=n.car-yn),xs(n)&&(l=po-6),Ae(n)&&(l=n.phase==="stage"?Iu-yn:Qn-3,h=n.phase==="stage"?_s+5:n.car-yn),(n.s<l||n.s>h)&&(n.s=ie(n.s,l,h),["approach","assemble"].includes(n.phase)&&n.dir===1||n.holds++,n.v=0,Er(n)),n.coupled&&(n.car=n.s+yn),n.signalling&&kn(n)&&(n.flag="stop")}const Oe=.752,xo=6,Hu=.18,mr=.076,Zr=[{start:0,side:-1,route:!0,name:"J"},{start:mn,side:1,route:"three",name:"J3"}],Tr=Math.sqrt(4*tn*Oe),wc=n=>n?tn*Math.asin(Tr/(tn+Oe)):Tr;function b_(n,t){const e=n.phase==="setting",i=ie((n.timer-.38)/1.42,0,1);return t.route==="three"?e&&fe(n)?i:Number(Ro(n)):e?fe(n)?1-i:i:Number(go(n))}function Lh(n,t,e,i){const r=t?-n.side:n.side,s=be(n.start+e,t&&n.route,r*Oe),o=mr*(.145+.855*ie(e/3.6,0,1)),a=t?1-i:i,c=be(n.start+e,n.route,r*Oe).x,h=Math.max(0,(mr+o)/2-Math.abs(c-r*Oe))+Hu*a*(1-e/xo)**2;return{x:s.x-r*h,z:s.z,width:o}}const Vu=-1.2,lr=1.45,Dh=(n,t)=>n?tn*Math.asin((Tr+t)/(tn+Oe)):Tr+t,_a=n=>tn-Math.sqrt((tn+Oe)**2-(Tr+n)**2);function E_(){const n=mr/2,t=.144,e=l=>Math.sqrt((tn+Oe)**2-(tn-l)**2)-Tr,i=e(Oe-t),r=e(Oe+mr),s=[Vu,i,0,.48,.94,lr],o=[-1,1].map(l=>{const h=u=>s.map(f=>{const p=_a(f),g=l===1?Math.max(Oe,p+t):Math.min(p,Oe-t),x=Math.max(0,f-.94)*.22;return[g+l*x+u,f]});return[...h(-n),...h(n).reverse()]}),a=e(Oe-mr+.018),c=[[Oe-n,a],[Oe-n,lr],[Oe+n,lr],[Oe+n,r]];for(const l of[.75,1.1,lr])c.push([_a(l)-n,l]);for(const l of[lr,1.1,.75,r,a])c.push([_a(l)+n,l]);return[...o,c]}const xa=Math.PI,gr=(n,t,e)=>new D(n,t,e);function vs(n){return Lo(n)?"reopen":n.phase==="stage"&&rl(n)?n.handbrake?"split":"secure":n.phase==="approach"&&_o(n)?n.coupled?"release":"couple":n.phase==="shove"&&sl(n)||n.phase==="returnGate"?"gate":n.phase==="assemble"&&kn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&Co(n)?n.handbrake?"split":"secure":null}const sr=.738,T_=1.12,w_=2.02,Rn=n=>n*n*(3-2*n),je=(n,t,e,i)=>gr(t,e,i).applyQuaternion(n.quaternion).add(n.position),va=gr(-8.7,2.159,8),li=1.84,Vr=gr(0,1,0),Ih=(n,t)=>new zi().setFromRotationMatrix(new xe().lookAt(n,t,Vr));class A_{constructor(t,e,i,r,s){Jt(this,"seated",!1);Jt(this,"outside",!1);Jt(this,"pos",va.clone());Jt(this,"yaw",0);Jt(this,"pitch",0);Jt(this,"fov",33);Jt(this,"orbit",0);Jt(this,"elevation",0);Jt(this,"zoom",1);Jt(this,"headX",sr);Jt(this,"stance",0);Jt(this,"hold",0);Jt(this,"inspect",!1);Jt(this,"lift",0);Jt(this,"points",!1);Jt(this,"crossing",!1);Jt(this,"buffers",!1);Jt(this,"doorTravel",3);Jt(this,"boarding",!1);Jt(this,"path",[]);Jt(this,"stage",0);Jt(this,"from",va.clone());Jt(this,"rot",new zi);Jt(this,"previousFov",33);Jt(this,"age",0);Jt(this,"facingRear",!1);this.camera=t,this.engine=e,this.wagon=i,this.tank=r,Ae(s)?(this.pos.set(-3.53,li,Qn+9.06),this.look(this.pos,je(this.engine,-.5,2,2.1)),this.fov=67):fe(s)?(this.pos.set(-14.99,li,ue+22),this.look(this.pos,je(this.engine,.45,2.21,2.25)),this.fov=63):this.look(va,gr(.25,1.948,21.9))}get doorOpen(){const t=this.doorTravel;return this.boarding?Rn(ie((t-.55)*2,0,1))*Rn(ie((2.34-t)*2.9,0,1)):Rn(ie(t*6,0,1))*Rn(ie((.97-t)*2.9,0,1))}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(t,e){const i=new bn().setFromQuaternion(Ih(t,e),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(t,e,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:t,rotation:Ih(t,e),fov:i,time:r}),this.pos.copy(t),this.look(t,e),this.fov=i}side(t){return go(t)||Ro(t)?1:-1}destination(t,e){const i=this.side(e);if(t==="ladder")return je(this.engine,i*2.56,li,fi);if(t==="gate"||t==="reopen"){const s=fe(e)!==(t==="reopen");return gr(-15.52,li,cr(s)+(s?1:-1)*1.72)}const r=t==="join"?6.2:t==="couple"||t==="split"?-6.2:-4.69;return je(this.wagon,i*2.48,li,r)}distance(t,e){const i=this.destination(t,e);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(t,e){return!this.seated&&!this.busy&&this.distance(t,e)<(t==="ladder"?1.37:1.12)}face(t,e){this.outside=!1,this.inspect=!1;const i=this.destination(t,e);this.near(t,e)?t==="gate"||t==="reopen"?i.set(-15.123,1.238,cr(fe(e)!==(t==="reopen"))):t==="ladder"?i.copy(je(this.engine,this.side(e)*1.44,1.63,fi)):(this.inspect=t==="join"||t==="split"||t==="couple",i.copy(je(this.wagon,this.side(e)*(this.inspect?0:1.55),1.04,t==="join"?6.2:t==="couple"||t==="split"?-6.2:-4.69))):i.y-=Math.min(1.16,.15*this.pos.distanceTo(i)),this.look(this.inspect?this.pos.clone().addScaledVector(Vr,.32):this.pos,i)}operate(t){const e=vs(t);return!!e&&!this.external&&this.near(e,t)&&v_(t)}board(t,e=!1){if(!e&&(!this.near("ladder",t)||this.external||!Ge(t)))return;const i=this.side(t),r=this.engine,s=(o,a,c=fi)=>je(r,o*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=sr,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(t.phase)&&Tc(t)===1,!e){this.boarding=!0,this.doorTravel=0,this.enqueue(s(2.55,li),s(1.427,1.695),69,.45),this.enqueue(s(2.02,2.71),s(1.221,2.027),72,.54),this.enqueue(s(1.889,3.27),s(.584,3.074),68,.24);const o=je(r,sr,3.49,3.087);this.enqueue(o,je(r,sr,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?xa:0,this.pitch=this.facingRear?-.084:-.243}canLeave(t){const e=this.destination("ladder",t);return Ge(t)&&t.phase!=="setting"&&Math.abs(e.z-ue)>5.66&&Math.abs(e.z-cr(!0))>.7&&Math.abs(e.z-cr(!1))>.7}leave(t){if(!this.seated||this.busy||!this.canLeave(t))return;const e=this.side(t),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,t,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(s,o,a=fi)=>je(i,s*e,o,a);(Math.abs(this.headX)>1.25||e*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=sr,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",t),r(1.407,1.26),65,.637)}descendStep(){const t=this.pos.clone(),e=je(this.wagon,0,1.04,6.2);this.enqueue(t,e,67,.52),this.look(t.clone().addScaledVector(Vr,.32),e)}shift(t,e=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.stance=t===0?0:t*(e||this.stance*t>0?2:1),t===0&&(this.yaw=0,this.pitch=-.243)}viewSide(t){return this.rear?-t:t}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}turn(){this.yaw=this.rear?0:xa,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(t,e){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=t*.006,this.elevation=ie(this.elevation+e*.005,-1.11,1.11)):(this.yaw-=t*.0047,this.pitch=ie(this.pitch-e*.0047,-1.34,1.29)))}update(t,e,i){this.doorTravel+=t;const r=this.camera,s=h=>Number(i.has(h)),o=s("ArrowRight")-s("ArrowLeft"),a=s("ArrowDown")-s("ArrowUp");(o||a)&&this.drag(o*375*t,a*315*t);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=t;const u=Rn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(e.signalling&&!this.outside)r.position.copy(je(this.wagon,1.99,2.194,5.397)),r.rotation.set(this.pitch,this.wagon.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=e.coupled&&this.rear,f=u?this.wagon:this.engine,p=Math.sign(this.headX)||1,g=h*(u?6.2:5.8);r.position.copy(je(f,p*2.11,2.38,g-h*.59)),r.lookAt(je(f,.24*p,.94,g+h*.32)),c=69}else if(this.crossing){const h=(fe(e)?mn:0)+wc(!1),u=fe(e)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=fe(e)?mn:0;r.position.set(fe(e)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&e.phase==="done"&&e.job==="delivery"){const h=be(e.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&Ae(e)&&this.engine.position.z<-69){const h=ie(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(e.phase==="done"?this.wagon:this.engine).position.clone();e.phase==="done"&&h.lerp(this.tank.position,.5),e.coupled&&h.lerp(this.wagon.position,.48);const u=e.phase==="assemble"?Rn(ie((e.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=go(e)?Rn(ie((h.z+26)/36,0,1)):0,p=Rn(ie((h.z-56)/30,0,1)),g=this.orbit-1.19-2.84*f+.61*p-.18*u,x=ie(.356+.284*f+.352*p+.09*u+.32*Math.sin(f*xa)+this.elevation,.052,1.47),m=(e.phase==="done"?24:e.coupled?20.45+f*5.2+p*2.6+7.5*u:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),d=m*Math.cos(x);r.position.set(h.x+d*Math.sin(g),h.y+m*Math.sin(x),h.z+d*Math.cos(g)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(s("KeyD")-s("KeyA"));this.hold=h?this.hold+t:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?sr:Math.sign(this.stance)*(Math.abs(this.stance)===1?T_:w_);this.headX+=ie((u-this.headX)*(1-Math.exp(-12*t)),-t*5.4,t*5.4);const f=Rn(ie((Math.abs(this.headX)-.8)/.5,0,1)),p=Rn(ie((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(je(this.engine,this.headX,3.49-p*.29+Math.sin(e.elapsed*13)*Math.abs(e.v)*.0018,3.087+f*.29)),r.rotation.set(this.pitch-p*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=p*8}else{const h=s("KeyW")-s("KeyS"),u=s("KeyD")-s("KeyA");if(h||u){this.inspect=!1,this.age+=t;const f=s("ShiftLeft")||s("ShiftRight")?5.6:3.3,p=gr(u,0,-h).applyAxisAngle(Vr,this.yaw).normalize().multiplyScalar(t*f),g=Math.max(1,Math.ceil(p.length()/.14));for(let x=0;x<g;x++)for(const m of["x","z"]){const d=this.pos.clone();d[m]+=p[m]/g,this.walkable(d,e)&&(this.pos[m]=d[m])}this.pos.y=li+.032*Math.sin(this.age*12),this.fov=Math.min(65,this.fov+t*60)}this.lift+=ie((this.inspect?1:0)-this.lift,-t*4,t*4),r.position.copy(this.pos),r.position.y+=Rn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(t,e){if((this.pos.z<ue?t.z>=ue-4.74:t.z<=ue+4.74)||t.x>9.1||t.x<-22.42||t.distanceTo(this.engine.position)>42||Math.abs(t.z-ue-11.41)<.32&&Math.abs(t.x+18)>3.05&&t.x<-3.7||Math.abs(t.z-Qn-10.63)<.36&&Math.abs(t.x)<5&&(Math.abs(t.x)>2.15||!Ae(e)||e.phase==="cold"||e.phase==="done")||t.z<-95.4||t.z<-73.5&&Math.abs(t.x)>4.22&&Math.abs(t.x)<5.12||t.z<-11.8&&t.x<-10.25||t.z>82&&t.x<-19.71||t.z>80&&t.x>-14.36&&t.x<-6.67)return!1;for(const i of[!1,!0])if(Math.abs(t.x+15.123)<.57&&Math.abs(t.z-cr(i))<.47)return!1;return![this.engine,this.wagon,this.tank].some(i=>{const r=t.clone().sub(i.position).applyAxisAngle(Vr,-i.rotation.y);return Math.abs(r.x)<1.82&&Math.abs(r.z)<(i===this.engine?6:6.46)})}}function Mn(n){const t=vs(n);return t&&t!=="gate"&&t!=="reopen"&&Ge(n)?t:null}const $r=n=>n.phase==="assemble"&&!n.joined,R_={approach:"Approach",slow:"Slow",stop:"Stop"};class Gu{constructor(t){Jt(this,"manual",!1);Jt(this,"auto",!1);Jt(this,"deployed",!1);Jt(this,"working",0);Jt(this,"walking",!1);this.person=t,t.fov=67}get occupied(){return this.manual||this.auto}view(t,e){return e.signalling||this.manual?this.person:t}available(t,e=!0){return this.occupied||!!Mn(t)||e&&$r(t)&&!t.parked}deploy(t){const e=Mn(t);if(!e)return;const i=this.person;this.deployed||(this.deployed=!0,$r(t)?i.pos.set(2.391,li,5.86).applyQuaternion(i.wagon.quaternion).add(i.wagon.position):i.pos.copy(i.destination(e==="secure"?"split":"ladder",t))),i.face(e,t),this.working=0,this.walking=!1}swap(t){if(this.auto||!this.available(t))return!1;if(this.manual)return this.manual=!1,!0;if(t.signalling)return t.signalling=!1,!0;if(Mn(t))this.deploy(t),this.manual=!0;else if($r(t)){t.signalling=!0,this.person.pitch=-.289,this.person.yaw=Math.PI-.156,this.person.outside=!1;const e=t.brake||t.dir<0||!t.power?"stop":ol({...t,signalling:!1});ku(t,e)}else return!1;return!0}stepDown(t){if(!t.signalling||!Mn(t))return!1;t.signalling=!1;const e=this.person.outside;return this.swap(t)?(e||this.person.descendStep(),!0):!1}assign(t){return!Mn(t)||this.auto?!1:(this.manual=t.signalling=!1,this.auto=!0,this.deploy(t),!0)}update(t,e){if(this.walking=!1,!this.occupied&&!Mn(t)&&(this.deployed=!1),!this.auto)return!1;const i=Mn(t);if(!i)return this.auto=!1,!1;const r=this.person,o=r.destination(i,t).sub(r.pos),a=o.length();if(a>.09)return this.walking=!0,r.yaw=Math.atan2(-o.x,-o.z),r.pos.addScaledVector(o.normalize(),Math.min(e*2.1,a)),!1;if(r.yaw=r.side(t)*Math.PI/2,this.working+=e,this.working<1.32)return!1;this.working=0;const c=r.operate(t);return this.auto=c&&!!Mn(t),c}save(){const t=this.person;return{manual:this.manual,auto:this.auto,deployed:this.deployed,pos:t.pos.toArray(),yaw:t.yaw,pitch:t.pitch}}restore(t){var e;!t||((e=t.pos)==null?void 0:e.length)!==3||![...t.pos,t.yaw,t.pitch].every(Number.isFinite)||(this.person.pos.fromArray(t.pos),this.person.yaw=t.yaw,this.person.pitch=t.pitch,this.manual=!!t.manual,this.auto=!!t.auto,this.deployed=!!t.deployed)}}const C_=`# Yard rulebook

Edition 1 · Orders 07–09. These rules apply only to this fictional game yard.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. A left-side exception would need an arrow pointing to its track. There are no such exceptions in these orders.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. The order names the destination. Check the route before moving.

J and J3 guard the points from the neck. T2, T3 and W face movements back toward the neck. D faces departures from the shed. S guards entry to the shed.

## Points and posts

Vertical white bar means straight. Horizontal means diverging. A turning bar means wait. V cycles through the blades, crossing nose and cab.

S and S3 on cream boards mark the reversing area for J and J3. Pull the whole cut clear, stop on the prompt and call with R. The 15 board gives the yard ceiling in km/h. The lower limit on the speed display takes precedence.

Yellow B17 marks the boxcar centre at the work site. Align the side door parallel to the dock at W. D 07 marks the diesel centre in the shed. A floating gold arrow is a walking destination.

## Road crossing

The red-edged cross marks the road crossing. Flashing red lamps hold road traffic. Dark lamps release traffic. The green sliding gates belong to the warehouse.

Stop before the road. Walk to the approach cabinet and press E. Wait for the road to clear and the gate to open. In 08 call for the neck before pulling out.

In 07 stop at the warehouse mark. In 08 stop when B17 clears the road. Walk to the cabinet on that side and press E to release traffic. The gate closes on the return. There is no automatic road release.

## Crew flags

Green, waving up and down means approach. Yellow, held low means slow. Red, held high means stop. Watch the gap as well as the flag. Buffer contact applies the final brake assist.

On the push to T21 use T to swap between driver and flagman. From the step send W for approach, S for slow or Space for stop. The driver follows your signal. After contact use E to step down.

At a wagon task, use E to leave the cab yourself, T to work as the flagman or K to send him. Work within reach. Couple before releasing the wagon brake. Secure before detaching. T returns control to the driver.

## Brakes and shed

Drag the red lever or use [ to reduce and ] to increase braking by 20 percentage points. Space applies full brake. W adds power and releases the service brake. Stop with at least 50% brake for ground work. P toggles the separate diesel handbrake when stopped.

In 09 use Y for the battery and again for the starter. Wait for air and the shed doors, then release the handbrake with P. On return, park at D 07, set P, stop the diesel with Y and press Y again to isolate the battery.
`,Vt=Math.PI,al=D,yt=3421760,qt=2106669,re=9016217,Gr=12503496,de=16759067,oe=16772552,We=14103842,Uh=15087392,di=2376792,P_=1190965,Ii=1271901,L_=new ms({side:Zn}),Ma=new Map;function zr(n,t){return Ma.has(n)||Ma.set(n,t()),Ma.get(n)}const Ac=new ei,D_=new al(0,1,0),ci=new ze,ya=new al,Ht=(n,t,e)=>new al(n,t,e);class Ms extends Pi{constructor(){super(...arguments);Jt(this,"batches",new Map)}push(e,i){let r=this.batches.get(e.uuid);r||this.batches.set(e.uuid,r={geom:e,transforms:[],colors:[]}),ci.updateMatrix(),r.transforms.push(...ci.matrix.elements),r.colors.push(i)}part(e,i,r,s,o,a=1,c=1,l=1,h=0,u=0,f=0){ci.position.set(r,s,o),ci.scale.set(a,c,l),ci.rotation.set(h,u,f,"YXZ"),this.push(e,i)}box(e,i,r,s,o,a,c,l=0,h=0,u=0){this.part(Ac,e,i,r,s,o,a,c,l,h,u)}cyl(e,i,r,s,o,a,c="y",l=12,h=1){const u=zr("c"+l+":"+h,()=>{const f=new ss(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,e,i,r,s,o,a,o,c==="z"?Vt/2:0,0,c==="x"?Vt/2:0)}stone(e,i,r,s,o,a,c,l=0,h=0){this.part(zr("f"+l,()=>{const u=new $c(1,l);return u.computeVertexNormals(),u}),e,i,r,s,o,a,c,0,h)}line(e,i,r,s,o=0){ya.subVectors(r,i);const a=ya.length();a<1e-4||(ci.position.lerpVectors(i,r,.5),ci.scale.set(s,a,o||s),ci.quaternion.setFromUnitVectors(D_,ya.normalize()),this.push(o?Ac:zr("rail",()=>new ss(1,1,1,8)),e))}torus(e,i,r,s,o,a,c="z"){this.part(zr("t"+o+":"+a,()=>new tl(o,a,6,20)),e,i,r,s,1,1,1,c==="y"?Vt/2:0,c==="x"?Vt/2:0)}profile(e,i,r,s,o,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=zr(h,()=>{const f=new bo(i.map(([p,g])=>new ht(p,g)));return new ds(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,e,r,s,o,1,1,1,0,l)}finish(e=!0){for(const{geom:i,transforms:r,colors:s}of this.batches.values()){const o=new du(i,L_,s.length);o.instanceMatrix.array.set(r),s.forEach((a,c)=>o.setColorAt(c,I_.setHex(a))),o.castShadow=e,o.receiveShadow=!0,this.add(o)}return this.batches.clear(),this}}const I_=new $t;function Bt(n,t=0,e=0,i=0){const r=new Ms;return r.position.set(t,e,i),n.add(r),r}function Sa(n,t,e,i,r,s,o,a,c=0){const l=new Re(Ac,typeof t=="number"?new ms({color:t}):t);return l.position.set(e,i,r),l.scale.set(s,o,a),l.rotation.y=c,n.add(l),l}function Cr(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new Hd(i);return r.colorSpace=ln,r.anisotropy=4,r}const U_=new ps(1,1);function Pr(n,t,e,i,r,s,o,a=0,c=!1){const l={map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new Re(U_,c?new ms(l):new En(l));return h.position.set(e,i,r),h.scale.set(s,o,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const ba=new Map;function Xe(n,t,e,i,r,s,o,a=0,c="#123640",l="#fff4dd"){const h=[t,c,l,s/o].join("|"),u=Math.min(512,Math.round(128*s/o));return ba.has(h)||ba.set(h,Cr(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(t,u/2,69,u*.916)})),Pr(n,ba.get(h),e,i,r,s,o,a,!0)}function cl(n,t,e,i,r,s,o,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(yt,e+l*(s+.02)/2,i,r,.02,o+.04,.2),n.box(yt,e,i+l*(o+.02)/2,r,s,.02,.2);const h=Xe(n,t,e,i,r+l*.1,s,o,l===1?0:Vt,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}const N_=Cr(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"rgba(29,20,26,.79)"),t.addColorStop(.55,"rgba(35,23,33,.5)"),t.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)});function ls(n,t,e,i,r,s,o=1){const a=Pr(n,N_,t,e,i,r,s);return a.rotation.x=-Vt/2,a.material.opacity=o,a}let Ea=783;const It=()=>(Ea=Math.imul(1664525,Ea)+1013904223>>>0,Ea/4294967296),fn=n=>n[Math.floor(It()*n.length)];function F_(n,t){const e=Bt(n),i=2373972,r=[-1,1].map(h=>{const u=Bt(e,h*.102,.819,0);return u.box(i,0,-.34,0,.176,.731,.227),u.box(oe,0,-.511,0,.18,.049,.23),u.box(qt,0,-.735,-.041,.173,.16,.318),u.finish()}),s=Bt(e,0,.826,0);s.box(i,0,.112,0,.427,.364,.298),s.box(16738321,0,.309,0,.455,.553,.326),s.box(oe,0,.181,0,.461,.061,.337);for(const h of[-.139,.139])s.box(oe,h,.389,0,.048,.407,.337);s.cyl(13337922,0,.645,0,.085,.186),s.cyl(15246948,0,.792,0,.154,.273,"y",9),s.box(14323033,0,.771,-.144,.061,.067,.074);for(const h of[-.068,.068])s.box(qt,h,.82,-.136,.028,.032,.023);s.cyl(i,0,.941,0,.177,.154,"y",10,.78),s.cyl(i,0,.896,-.059,.197,.031);const o=Bt(s,-.245,.476,0);o.line(i,Ht(0,0,0),Ht(-.056,-.315,-.076),.087),o.line(i,Ht(-.056,-.315,-.076),Ht(-.018,-.214,-.309),.074),o.box(de,-.019,-.209,-.307,.131,.142,.136),o.finish();const a=Bt(s,.244,.492,0);a.box(i,.251,0,0,.538,.165,.157),a.box(oe,.307,0,0,.053,.173,.163),a.box(de,.541,0,0,.157,.14,.138),a.finish();const c=Bt(a,.544,0,0);c.cyl(yt,0,.273,0,.02,.865);const l=new Re(new ei(.627,.461,.03),new En);return l.position.set(.314,.464,0),c.add(l),c.box(oe,.313,.655,0,.63,.052,.042),c.box(oe,.313,.27,0,.63,.052,.042),c.finish(),s.finish(),e.finish(),(h,u,f)=>{const p=$r(h)&&!u.deployed;if(e.visible=(p||u.deployed)&&(f||!(h.signalling||u.manual)),!!e.visible){if(c.visible=p,p){e.position.set(1.835,.573,5.205).applyQuaternion(t.quaternion).add(t.position),e.rotation.y=t.rotation.y;const g=ol(h),x=Math.sin(h.elapsed*4.3);a.rotation.set(0,0,g==="stop"?1.31:g==="slow"?-.41+.086*x:.33+.47*x),c.rotation.z=-a.rotation.z+(g==="slow"?-.84:0),l.material.color.setHex(g==="stop"?16719893:g==="slow"?16761366:52588)}else e.position.copy(u.person.pos),e.position.y=-.128,e.rotation.y=u.person.yaw,a.rotation.set(0,u.working?1.29:.15,u.working?-.44+.17*Math.sin(u.working*11):-Vt*.475);s.rotation.x=u.working?-.41:0,r.forEach((g,x)=>g.rotation.x=u.walking?Math.sin(h.elapsed*9+x*Vt)*.49:0)}}}function O_(n){const t=Bt(n,0,0,Qn),e=10765609,i=14923654,r=3557976;t.box(10392190,0,-.317,-.15,11.9,.352,26.6);for(const c of[-1,1]){t.box(12564130,c*2.958,-.12,0,3.58,.164,20.6),t.box(de,c*1.99,-.031,0,.061,.008,20.6),t.box(7616289,c*4.79,2.83,0,.338,5.99,20.7),t.box(e,c*3.718,2.801,10.25,2.63,5.89,.31),t.box(i,c*2.434,2.592,10.422,.19,5.415,.167);for(let l=0;l<6;l++){const h=l*4-10;if(t.box(i,c*4.49,2.895,h,.331,5.97,.39),t.box(6903629,c*4.462,.418,h,.44,1.005,.5),l!==5){t.box(1455426,c*4.556,3.283,h+2,.168,2.838,2.97);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)t.box(9682120,c*4.452,3.283+.92*f,h+2+.944*u,.06,.858,.879);t.box(i,c*4.42,1.833,h+2,.299,.119,3.19),t.box(re,c*2.284,5.54,h+2,.36,.185,2.4),t.box(16774353,c*2.284,5.419,h+2,.273,.074,2.28)}}for(let l=0;l<5;l++)t.box(l%2?qt:de,c*2.418,.16+l*.278,10.526,.217,.275,.123);t.box(r,c*2.69,6.531,0,5.69,.22,21.9,0,0,-c*.288),t.box(re,c*2.69,6.534,10.976,5.69,.295,.086,0,0,-c*.288);for(const l of[-10,-6,-2,2,6,10])c===1&&t.box(yt,0,5.843,l,9.55,.19,.173),t.line(yt,Ht(c*4.51,5.841,l),Ht(0,7.18,l),.138,.119),t.line(yt,Ht(c*2.17,5.83,l),Ht(0,7.06,l),.092,.086)}for(const c of[-1,1])t.profile(e,[[-4.98,0],[4.98,0],[4.98,.52],[0,2.04],[-4.98,.52]],0,5.151,c*10.24,.333),t.box(1650489,0,5.196,10.478*c,5,.18,.216);t.box(e,0,2.81,-10.25,9.68,5.825,.324),Xe(t,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Xe(t,"D 07",0,3.55,-10.004,1.541,.711),t.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const c of[-1,1]){t.box(yt,c*.752,.477,-9.62,.149,1.089,.451),t.box(oe,c*.842,1.013,-9.228,.57,.321,.035);for(const l of[-6.8,-4.1,3.2]){c===1&&t.box(Ii,3.955,.634,l,.707,1.302,1.874),c===1&&t.box(11302983,3.925,1.32,l,.861,.105,1.974);for(let h=0;h<4;h++)t.box(re,3.581,.312+h*.232,l+c*.431,.092,.045,.214)}}const s=new nl(16770222,32,13);s.position.set(-1,5.11,2),t.add(s),t.finish();const o=[-1,1].map(c=>{const l=Bt(t,0,0,10.725);l.box(Ii,0,2.59,0,2.38,5.23,.158);for(let h=0;h<9;h++)l.box(2380871,0,.34+.554*h,0,2.38,.036,.194);for(const h of[.148,2.6,5.067])l.box(yt,0,h,0,2.385,.084,.221);l.box(qt,-c*.964,1.427,0,.106,.452,.263);for(const h of[-1,1])l.box(9289674,h*.496,3.682,0,.93,.954,.214);return l.finish()}),a=[];for(const[c,l]of[[Qn,"D 07"],[_s+yn,"B17"]]){const h=Bt(n,-2.149,0,c);h.box(re,0,.53,0,.088,1.393,.093),cl(h,l,0,1.29,0,.831,.394,"#ffbc1c","#2f2420"),a.push(h.finish())}return c=>{a[1].visible=Ae(c);const l=Ae(c)?c.phase==="cold"?c.running?c.air:0:c.phase==="done"?Math.max(0,1-c.timer/2.5):1:0;o.forEach((h,u)=>h.position.x=(u?1:-1)*(1.192+l*2.407))}}const Nh=2383954,B_=3569512;function Ta(n,t,e,i,r=!1){const s=Cr(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,Vt*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*Vt*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(qt,t,e,.014,i*1.144,.052,"z",32),n.torus(re,t,e,.043,i*1.037,.006),Pr(n,s,t,e,.048,2*i,2*i);const o=Bt(n,t,e,.052);return o.box(oe,0,.338*i,0,.054*i,1.11*i,.003),o.cyl(6839376,0,0,.006,i*.127,.012,"z"),o.finish(!1)}function z_(n){const t=new Map;function e(_,A,w,C,L,S,M,P){const F=new Re(new ei(S,M,P),new En({visible:!1}));F.position.set(w,C,L),_.add(F),t.set(F,A)}n.box(yt,-.731,2.511,1.639,.104,.625,.108),n.cyl(yt,-.731,2.673,1.765,.047,.352,"z");const i=Bt(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let _=0;_<3;_++)i.box(15504922,0,0,0,.02,.46,.019,0,0,_*Vt/3);i.cyl(Gr,0,0,0,.049,.058,"z"),i.cyl(qt,0,.203,.051,.021,.14,"z"),i.finish(),e(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=Bt(n,.603,2.554,1.958),s=new nl(16772558,1.43,2.22,1.65);s.position.set(.61,3.633,2.692),n.add(s),r.box(Nh,-.15,-.413,-.185,1.793,.811,.711),r.box(B_,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const o=Bt(r,0,.206,-.287);o.rotation.x=-.36,o.box(Nh,-.15,0,-.04,1.81,.412,.09),o.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let _=-5;_<=3;_++)for(const A of[-.172,.175])o.cyl(12227671,_*.19,A,.017,.009,.016,"z",6);for(const[_,A,w]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){o.box(1653560,_,A,.014,w,w,.023);for(const C of[-1,1])for(const L of[-1,1])o.cyl(14921059,_+C*(w/2-.016),A+L*(w/2-.016),.032,.011,.015,"z",6)}const a=Ta(o,-.071,.005,.154,!0),c=Ta(o,.231,.047,.092),l=Ta(o,.457,.047,.092);for(const[_,A]of[oe,We,de].entries()){const w=-.584+_*.105;o.cyl(qt,w,-.071,.02,.043,.03,"z"),o.cyl(A,w,-.071,.046,.036,.042,"z"),o.cyl(yt,w,.049,.016,.031,.022,"z"),o.line(Gr,Ht(w,.046,.02),Ht(w,.105,.08),.013),o.stone(15315288,w,.106,.082,.022,.022,.022)}e(o,"Battery",-.584,-.071,.067,.096,.105,.079),e(o,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(_=>{const A=new Re(new fs(.027,16),new En);return A.position.set(_,-.071,.069),o.add(A),A.material.color});e(o,"Horn",-.375,-.07,.064,.109,.12,.08),o.box(qt,-.817,.026,.042,.116,.294,.083);for(const _ of[-.085,.125])o.box(yt,-.817,_,.091,.143,.097,.07);for(let _=0;_<5;_++)o.box(qt,-.817,.094+_*.014,.128,.113,.008,.009);for(let _=0;_<20;_++)r.torus(qt,-.83+.041*Math.sin(_*.22),.045,-.118+_*.014,.021,.006);e(o,"Radio",-.817,.013,.106,.15,.315,.124),o.finish(!1),r.box(yt,.369,.035,.046,.234,.06,.331);for(let _=0;_<6;_++)r.box(oe,.28,.071,.161-_*.045,.045,.004,.007);const u=Bt(r,.392,.069,.047);u.box(qt,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),e(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const _ of[-1,1])for(const A of[-1,1])r.cyl(re,-.395+_*.061,.06,.078+A*.061,.012,.018,"y",6),r.cyl(re,.369+_*.101,.071,.046+A*.143,.013,.018,"y",6);const f=Bt(r,-.395,.064,.078);f.cyl(We,0,.066,0,.053,.117),f.box(We,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(yt,0,.16,0,.023,.019),f.finish(!1),e(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(re,-.032,.038,.152,.258,.029,.146),r.box(qt,-.032,.055,.152,.21,.008,.039);const p=Bt(r,-.032,.056,.152);p.cyl(Gr,0,.063,0,.013,.118),p.stone(Gr,0,.13,0,.031,.031,.031,1),p.finish(!1),e(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(oe,.636,.048,.003,.185,.005,.278);const g=Cr(256,256,_=>{_.strokeStyle="#493a32",_.lineWidth=4,_.strokeRect(22,27,212,74),_.strokeRect(99,33,58,68),_.beginPath(),_.moveTo(100,34),_.lineTo(156,98),_.moveTo(156,34),_.lineTo(100,98),_.stroke(),_.beginPath(),_.roundRect(23,157,210,56,25),_.stroke();for(const A of[116,227])for(const w of[47,70,186,209])_.beginPath(),_.arc(w,A,11,0,Vt*2),_.stroke()}),x=Pr(r,g,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-Vt/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const m=Xe(r,"07   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),d=Xe(r,"08   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),E=Xe(r,"09   B17",.636,.053,-.095,.151,.042,0,"","#162e32");return m.rotation.x=d.rotation.x=E.rotation.x=-Vt/2,e(r,"Order",.635,.055,.003,.188,.042,.296),Xe(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(P_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(t.keys()),keys:t,update(_){i.rotation.z+=Math.max(-.45,Math.min(.45,(_.parked?7.8:0)-i.rotation.z)),h[0].setHex(_.battery?16774574:7365455),h[1].setHex(_.starter?16755220:_.running?4582023:8006689),m.visible=_.job==="delivery",d.visible=_.job==="collection",E.visible=_.job==="shed",s.intensity=_.battery?1.43:0,u.rotation.x=.81-_.power*.28,f.rotation.y=(_.brake-.6)*1.42,p.position.x=-.032-.081*_.dir,a.rotation.z=(.5-Math.abs(_.v)*.18)*1.52*Vt,c.rotation.z=(.5-(5*_.air-1.5*_.pressure)/8)*1.52*Vt,l.rotation.z=(.5-.48*_.pressure)*1.52*Vt}}}function k_(n,t){n.background=new $t(10476287),n.fog=new Yc(12641535,.005),n.add(new Ep(14741247,16763582,1.39));const e=new Ap(16773333,3.77);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-12e-5,e.shadow.normalBias=.023,n.add(e,e.target),t.shadowMap.enabled=!0,t.shadowMap.type=Kh;const i=new Re(new Eo(385,32,18),new $n({side:Qe,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=Bt(i);for(let s=0;s<28;s++){const o=It()*Vt*2,a=23+It()*67,c=Math.cos(o)*224,l=Math.sin(o)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+It()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(o)*58,a+f*.57,l-u*Math.cos(o)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(s,o)=>{i.position.set(s,0,o);const a=Math.round(s*2)/2,c=Math.round(o*2)/2;e.position.set(a-49,68,c-42),e.target.position.set(a,0,c)}}class Fh{constructor(){Jt(this,"p",[]);Jt(this,"colors",[])}add(t,e,i,r,s=1){const o=new $t(r);this.p.push(...t.toArray(),...e.toArray(),...i.toArray()),this.colors.push(...o.toArray(),...o.toArray(),...o.multiplyScalar(s).toArray())}build(t,e){const i=new en;i.setAttribute("position",new pe(this.p,3)),i.setAttribute("color",new pe(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:Nn},s=new Re(i,e?new ms(r):new En(r));s.receiveShadow=e,t.add(s)}}const ll=[7840039,6327317,9023525,10008351,4487457,3372832];function Un(n,t,e,i,r=!1){const s=i*(r?.092:.286);n.cyl(6902070,t,i*.24,e,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,t,i*.484,e,s*.927,i*.291,s*.958,1);const o=r?10:8;for(let a=0;a<o;a++){const c=a/o,l=a*2.39,h=r?(.9-.37*c)*s:s*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*s:s*(1-c*.86);if(n.stone(fn(a<3?[4284707,3626786,5270818]:ll),t+f*Math.sin(l),u,e+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&t>-34&&t<33){const p=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],t+f*Math.sin(l)+h*.812*Math.sin(p),u+h*.31,e+f*Math.cos(l)+h*.846*Math.cos(p),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function ui(n,t,e,i){for(let r=-1;r<=1;r++)n.stone(fn(ll),t+It()*.35,i*.305,e+r*i*.48,i*.64,i*(.58+It()*.29),i*.66,1,It()*Vt)}function H_(n){const t=new Fh;for(let i=0;i<2;i++){const r=[];for(let s=0;s<4;s++){const o=[];for(let a=0;a<132;a++){const c=a*Vt/66,l=108+i*69+s*24+It()*12,h=s===0?-6:s*(4+i*1.9+Math.sin(c*5+i)*1.74+Math.cos(9*c)*1.16)+It()*6;o.push(Ht(Math.cos(c)*l,h,Math.sin(c)*l+38-Math.max(0,-Math.sin(c))**6*46))}o.push(o[0]),r.push(o)}for(let s=0;s<3;s++)for(let o=0;o<132;o++){const[a,c,l,h]=[r[s][o],r[s+1][o],r[s+1][o+1],r[s][o+1]],u=i?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];t.add(a,c,l,fn(u)),t.add(a,h,l,fn(u))}}t.build(n,!1);const e=Bt(n);e.box(9546298,0,-.522,30,479,.5,486);for(let i=0;i<300;i++){const r=It()*2*Vt,s=88+It()*18;e.stone(fn(ll),s*Math.sin(r),3,s*Math.cos(r)*1.72+33,3+It()*3,4+It()*8,6,1,i)}e.finish(!1);for(let i=-75;i<155;i+=25){const r=Bt(n);for(let s=0;s<7;s++){const o=i+It()*25;Math.abs(o-ue)>7&&Un(r,35+It()*8,o,7+It()*10,s%2===0),Math.abs(o-ue)>6&&Un(r,-50-It()*10,o,7+It()*11,s%2===1)}for(let s=0;s<3;s++){const o=i+s*8.1+2;(o<55||o>133)&&Un(r,-28-It()*4,o,10+It()*9,!0),(o<3||o>49&&Math.abs(o-ue)>7)&&Un(r,21+It()*7,o,7+It()*9,!0),o>44&&o<141&&Math.abs(o-ue)>7&&Math.abs(o-89)>10&&Math.abs(o-119)>11&&Un(r,o<60?-26.55:-6.55,o,8+It()*5,!0),o<-6&&Un(r,-23-It()*7,o,8+It()*8,s%2===0)}for(let s=0;s<13;s++){const o=i+It()*25;(o>38||o<0)&&ui(r,17,o,.83+It()),(o<4||o>37&&o<58)&&ui(r,-25,o,1.05+It()),o>36&&Math.abs(o-ue)>6&&ui(r,-4.35,o,.65+It()*.68)}r.finish()}for(let i=-55;i<128;i+=18){const r=new Fh;for(let s=0;s<2900;s++){const o=i+It()*18,a=o>0&&s%2===0,c=(It()>.5?1:-1)*(1.63+It()**1.65*5.76),{x:l,z:h}=be(o,a,c);if(Math.abs(l)<1.68||h>mn&&Math.abs(l-be(h+Math.min(.62,(h-mn)*.021),"three").x)<1.8||Math.abs(l-10.91)<1.73||l<-6.3&&Math.abs(h-ue)<5.4||l<-19.8&&h>80||h>77.95&&h<102.14&&Math.abs(l+15.384)<.91||l<-5.8&&h>2&&h<24||!a&&o>0&&Math.abs(l-be(o+o/65*3).x)<1.86)continue;const u=(.102+It()**2*.389)*Math.min(1,Math.abs(c)-1.25),f=fn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let p=0;p<4;p++){const g=It()*Vt*2,x=u*(.58+It()*.73),m=l+p*.067-.115,d=h+It()*.12;r.add(Ht(m-.044,-.278,d),Ht(m+.051,-.274,d-.033),Ht(m+.134*Math.sin(g),x-.273,d+.13*Math.cos(g)),f,1.68)}if(s%15===0){const p=u-.28;r.add(Ht(l-.016,-.27,h),Ht(l+.016,-.27,h),Ht(l,p,h),6058788),r.add(Ht(l-.082,p+.036,h),Ht(l+.075,p+.063,h),Ht(l,p-.024,h+.051),fn([16758042,16767555,16770448,14765856]))}}r.build(n,!0)}}const wa=n=>n.job==="shed"&&n.phase==="approach",Oh=n=>n.job==="shed"&&n.phase==="withdraw",Bh=n=>n.job==="delivery"&&n.phase==="shove",V_=[{code:"D",at:-67,route:!1,direction:1,offset:2.42,clear:n=>wa(n)&&n.s<-61},{code:"J3",at:mn-4,route:!1,direction:1,offset:2.39,clear:n=>(wa(n)||Bh(n)||n.phase==="assemble")&&n.s<mn},{code:"J",at:-3.9,route:!1,direction:1,offset:2.36,clear:n=>(wa(n)||Bh(n))&&n.s<0},{code:"T2",at:8.32,route:!1,direction:-1,offset:2.169,clear:n=>(Oh(n)||n.job==="delivery"&&n.phase==="draw")&&n.s>3},{code:"T3",at:16.2,route:"three",direction:-1,offset:2.33,clear:n=>fe(n)&&n.phase==="withdraw"&&n.s>10},{code:"W",at:26,route:!0,direction:-1,offset:2.38,clear:n=>fe(n)&&n.phase==="draw"&&n.s>20},{code:"S",at:-67,route:!1,direction:-1,offset:2.42,clear:n=>Oh(n)&&n.s>-73}];function G_(n){const t=be(n.at,n.route,-n.direction*n.offset);return{...t,yaw:t.yaw+(n.direction>0?Math.PI:0)}}const W_=[7361344,8544331,7689538,9728865,8938577],X_=[8615271,10917766,7366758,9799801,6445139,10914420],Wu=7882290,no=be(Ao).z;function io(n,t,e,i=mr){const r=Math.hypot(e.x-t.x,e.z-t.z)+.003,s=Math.atan2(e.x-t.x,e.z-t.z),o=(t.x+e.x)/2,a=(t.z+e.z)/2;n.box(Wu,o,-.068,a,i*.83,.09,r,0,s),n.box(9670279,o,-.019,a,i,.036,r,0,s),n.box(13684176,o,.001,a,i*.7,.004,r,0,s)}function Ks(n,t,e,i,r,s=!1){const o=(r==null?void 0:r.route)??!1;for(let a=e;a<i;a+=28){const c=Bt(n),l=Math.min(i,a+28);for(let h=0;h<40;h++){const u=a+h*.7;if(u>=l)break;const f=be(u,o,t),p=Math.abs(f.z-no)<4.25,g=(d,E,b,_,A,w)=>{const C=be(u,o,t+E);c.box(d,C.x,b,C.z,_,A,w,0,f.yaw)};if(p)continue;const x=!o&&!t?Zr.find(d=>u>=d.start&&u<d.start+17):void 0,m=x?be(u,x.route).x:0;if(!r||f.z>r.start+16.95){g(9732203,m/2,-.287,3.66+Math.abs(m),.23,.821),g(fn(W_),m/2,-.169,2.63+Math.abs(m),.153,.239);for(const d of[-1,1])if(g(9929575,d*1.88+(d*m>0?m:0),-.318,.394,.131,.798),!s){const E=x&&u-x.start<xo,b=d*Oe;g(E?4277831:5062968,b+m/2,-.097,(E?.77:.286)+Math.abs(m),.037,.167);for(const _ of[-1,1])E&&_!==d||g(6641483,b+_*.099+(_*m>0?m:0),-.067,.046,.045,.057)}}if(!(r&&u-r.start<7))for(let d=0;d<(s?4:15);d++){const E=(It()-.5)*4.1,b=be(u+(It()-.5)*.612,o,t+E);if(Math.abs(E)<1.28&&Math.abs(b.z-f.z)<.164)continue;const _=.037+It()*.073;c.stone(fn(X_),b.x,-.172-Math.max(0,Math.abs(E)-1.512)*.208,b.z,_,_*.71,_*.93,0,It()*Vt)}}for(const h of[-1,1]){const u=f=>be(f,o,t+h*Oe);for(let f=a;f<l;f+=.5){const p=r??(t?void 0:Zr.find(g=>f>=g.start&&f<g.start+17));if(p&&h===(r?-p.side:p.side)){const g=f-p.start;if(g<xo)continue;const x=Dh(!!r,Vu),m=Dh(!!r,lr);if(g+.5>x&&g<m){g<x&&io(c,u(f),u(p.start+x)),g+.5>m&&io(c,u(p.start+m),u(f+.5));continue}}io(c,u(f),u(f+.5))}}c.finish(!1)}}function q_(n,t){for(const e of[!1,!0]){const i=t.start+wc(e),r=e?-t.side:t.side,s=(o,a)=>be(i+o,e&&t.route,r*a);for(let o=-5;o<5;o++){const a=c=>s(c*.4,-Oe+.131+(Math.abs(c)===5?.106:0));io(n,a(o),a(o+1),.064)}}for(const e of E_()){const i=new bo(e.map(([r,s])=>new ht(r*t.side,-s)));for(const[r,s,o]of[[.081,-.11,Wu],[.032,-.029,13684176]]){const a=new ds(i,{depth:r,bevelEnabled:!1});n.part(a,o,0,s,t.start+wc(!1),1,1,1,-Vt/2)}}}function Y_(n,t){const e=Bt(n);q_(e,t);const i=t.side*1.79,r=t.start+1.04;e.box(5326907,i,.024,r,.68,.334,1.58),e.box(yt,i,.197,r,.7,.042,1.61);for(const u of[-1,1])e.box(re,i+.198*u,.225,r,.033,.021,1.56),e.box(yt,0,-.122,t.start+.94+u*.49,3.73,.09,.212);e.finish(),ls(n,i,-.087,r,1.28,2.16);const s=Bt(n,0,0,r);for(const u of[-.47,.37]){s.box(qt,t.side*.55,-.07,u,2.36,.044,.075);for(const f of[-1,1])s.cyl(11308908,f*.54,-.046,u,.054,.028)}s.finish();const o=Bt(n,i,.572,r);o.cyl(yt,0,-.216,0,.037,.519),o.box(qt,0,.014,0,.391,.388,.234);for(const u of[-1,1])o.box(oe,0,.014,u*.124,.067,.291,.012),o.box(oe,u*.198,.014,0,.012,.069,.201);o.finish();const a=32,c=new du(new ei,new ms,a*4);c.receiveShadow=!0,n.add(c);const l=new ze;let h=-1;return u=>{const f=b_(u,t);if(f===h)return;h=f,o.rotation.y=t.side*Vt*f/2,s.position.x=t.side*Hu*(.5-f);let p=0;for(const g of[!1,!0]){let x=Lh(t,g,0,f);for(let m=1;m<=a;m++){const d=Lh(t,g,m*xo/a,f),E=Math.hypot(d.x-x.x,d.z-x.z);l.rotation.y=Math.atan2(d.x-x.x,d.z-x.z);for(const b of[!1,!0])l.position.set((x.x+d.x)/2,b?-.011:-.063,(x.z+d.z)/2),l.scale.set((x.width+d.width)*(b?.5:.425),b?.03:.082,E+.004),l.updateMatrix(),c.setMatrixAt(p,l.matrix),c.setColorAt(p++,new $t(b?15066847:6373945));x=d}}c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere()}}function K_(n,t,e,i,r){const s=Bt(n,t,0,e);s.rotation.y=i,s.box(10065297,0,.043,0,.57,.479,.51),s.cyl(yt,0,.451,0,.081,.663),s.box(qt,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])s.cyl(4014915,0,l,.094,.147,.17,"z",16),s.box(yt,0,l+.142,.169,.279,.024,.301,.113);Xe(s,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),s.finish();const o=l=>{const h=new Re(new fs(.117,24),new En);return h.position.set(0,l,.187),s.add(h),h.material.color},a=o(1.08),c=o(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function J_(n){Ks(n,0,-115,191),Ks(n,10.91,-146,193,void 0,!0),Ks(n,0,0,122,Zr[0]),Ks(n,0,mn,193,Zr[1]);const t=Zr.map(r=>Y_(n,r)),e=Bt(n);for(const r of[-18,0,5.45,10.91])for(const s of[-1,1]){const o=r+s*.754;e.box(yt,o,-.061,no,.182,.09,8.6),e.box(12830400,o,.002,no,.075,.011,8.6),e.box(qt,o-s*.082,.001,no,.064,.006,8.62)}for(let r=-82;r<165;r+=26){for(const s of[3.057,13.624]){if(s<5&&r<20)continue;const o=s<5?1:-1,a=4024139;e.box(9539457,s,.148,r,.492,.772,.558);for(const c of[-1,1])e.box(a,s+c*.136,4,r,.062,7.5,.146);for(let c=1;c<14;c++)e.box(a,s,.29+c*.52,r,.039,.608,.047,0,0,c%2?.51:-.51);e.box(a,s+o*1.34,6.59,r,3.116,.08,.077),e.line(a,Ht(s,5.259,r),Ht(s+o*2.445,6.59,r),.046),e.cyl(qt,s+o*2.388,6.138,r,.071,.348),e.cyl(a,s+o*2.388,6.664,r,.041,1.79)}for(const s of[5.45,10.91])if(!(s<6&&r<20)){e.box(5391927,s,5.78,r+13,.021,.019,26);for(let o=0;o<4;o++){const a=c=>6.63+.79*((c-2)/2)**2;e.line(yt,Ht(s,a(o),r+o*6.5),Ht(s,a(o+1),r+(o+1)*6.5),.012),e.box(re,s,2.89+a(o)/2,r+o*6.5,.011,a(o)-5.78,.011)}}}for(const r of[-1,1])e.box(qt,-18+r*.73,.301,121,.151,1.33,.15),e.box(yt,-18+r*.73,.24,121.6,.151,1.71,.142,.812),e.cyl(qt,-18+r*.73,.891,120.77,.24,.29,"z");e.box(We,-18,.784,121,2.622,.419,.218);for(const r of[-18.77,-17.23])e.box(oe,r,.784,120.878,.548,.418,.027);e.finish();for(const[r,s]of[[-29,"S"],[-43,"15"],[-52,"S3"]]){const o=Bt(n,-2.66,0,r);o.box(9142387,0,.497,0,.11,1.573,.11),cl(o,s,0,1.24,0,.67,.44),o.finish()}const i=V_.map(r=>{const s=G_(r),o=K_(n,s.x,s.z,s.yaw,r.code);return a=>o(r.clear(a))});return r=>{t.forEach(s=>s(r)),i.forEach(s=>s(r))}}const or=1974567,ro=3618104,j_=Cr(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let t=-1;t<5;t++)for(const e of[-1,1])n.beginPath(),n.moveTo(384+e*(t*147+10),-10),n.lineTo(384+e*(t*147+140),202),n.stroke()}),Xu=new En({color:16774342}),Z_=Cr(128,128,n=>{const t=n.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"#fffefa"),t.addColorStop(.3,"#ffca6399"),t.addColorStop(1,"#ff9b2600"),n.fillStyle=t,n.fillRect(0,0,128,128)}),Aa=new yp({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function hl(n,t,e=!1,i){const r=t/2-.63;n.box(yt,0,1.14,0,2.64,.34,r*2),n.box(qt,0,.86,0,1.16,.5,r*1.9);const s=[],o=e?[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of o){const c=Bt(n,0,.46,a);c.cyl(yt,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(Gr,l*.748,0,0,.46,.14,"x",32),c.cyl(yt,l*.685,0,0,.489,.035,"x",32),c.cyl(qt,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(re,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(ro,l*1.06,.665,a,.19,.37,1.3),n.box(qt,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(ro,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(yt,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?yt:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}s.push({axle:c.finish(),offset:a}),ls(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(ro,a*1.32,1.2,0,.12,.23,r*2),n.box(e?10102813:yt,0,.91,a*(r-.087),2.8,.73,.17),e&&Pr(n,j_,0,.914,a*(r+.003),2.8,.715,a>0?0:Vt,!0);for(const l of[-1,1]){const h=l*.88;n.box(qt,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(re,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(yt,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(re,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(yt,0,.988,a*(r+.063),.33,.38,.13),n.cyl(re,0,.99,a*(r+.2),.097,.22,"z"),n.torus(qt,0,.988,a*(r+.317),.094,.047,"x");const c=Bt(n,0,.983,a*(r+.317));c.torus(re,0,-.153,0,.074,.026),c.cyl(yt,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(re,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),(!e||a===1)&&(i==null||i.push(c));for(let l=0;l<8;l++){const h=Vt*l/8;n.cyl(qt,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(We,.393,.918,a*(r+.12),.22,.055,.09)}return ls(n,0,-.086,0,5.2,t*1.32),s}function zh(n,t,e,i,r){n.cyl(qt,t,e,i,.173,.18,"z",24),n.cyl(re,t,e,i+r*.098,.146,.035,"z",24);const s=new Re(new fs(.118,28),Xu);s.position.set(t,e,i+r*.12),s.rotation.y=r>0?0:Vt,n.add(s);const o=Pr(n,Z_,t,e,i+r*.128,.64,.64,s.rotation.y);return o.material.blending=La,o}function $_(){const n=[],t=new Ms,e=hl(t,uo,!0,n);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(re,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(ro,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])t.box(yt,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])t.box(yt,c*1.08,.69,l,.21,.244,2.48)}const i=Bt(t,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(We,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(We,0,2.236,-4.668,.06,1.06,.052);const r=[zh(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(zh(t,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?Uh:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(oe,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(oe,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(yt,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(de,c*1.411,1.972,l,.027,1.051);t.line(de,Ht(c*1.411,2.49,-5.04),Ht(c*1.411,2.49,1.21),.03),t.line(de,Ht(c*1.411,2.49,4.03),Ht(c*1.411,2.49,4.974),.03);for(const l of[fi-.298,fi+.298]){t.box(yt,c*1.45,.902,l,.087,1.21,.051),t.cyl(de,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])t.cyl(de,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])t.box(yt,c*1.423,l,fi,.142,.067,.566),t.box(de,c*1.498,l+.008,fi,.015,.046,.566)}i.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(yt,-.385,3.82,.892,.106,.264),t.cyl(qt,-.385,3.96,.892,.163,.048);const s=[],o=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;t.box(We,0,2.06,l,2.895,1.084,.113),t.box(8725787,0,2.593,l,2.87,.071,.141),t.box(We,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(We,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(or,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(or,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])t.box(or,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}Sa(t,Aa,0,3.214,l,2.54,1.11,.007),t.line(qt,Ht(.938,3.795,l-.092),Ht(1.194,3.106,l-.092),.015),t.line(qt,Ht(1.075,3.459,l-.104),Ht(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(or,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])t.box(or,u+f,3.215,l,.039,1.16,.131);Sa(t,Aa,u,3.214,l,1.195,1.134,.007),t.line(qt,Ht(u+.225,3.796,l+c*.082),Ht(u+.481,3.131,l+c*.082),.013),t.line(qt,Ht(u+.437,3.483,l+c*.089),Ht(u+.514,2.855,l+c*.089),.016)}t.box(We,c*1.399,2.055,2.114,.105,1.09,1.477);const h=Bt(t);h.box(We,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(We,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(We,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,p=u<3?t:h;for(const x of[2.62,3.785])p.box(or,c*1.396,x,u,.122,.048,f);const g=Sa(p,Aa,c*1.395,3.201,u,.007,1.16,f);u>3&&o.push(g)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(Uh,c*1.484,2.065,3.35,.025,1.014,.893),h.box(yt,c*1.509,2.423,3.702,.062,.047,.203),s.push(h.finish()),Xe(t,"D  07",c*1.458,2.245,2.112,.696,.214,c*Vt/2,"#351e18")}t.profile(oe,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(yt,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const a=Bt(t,.398,.499,uo/2);for(let c=0;c<12;c++){const l=h=>Ht(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(qt,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:t.finish(),wheels:e,link:n[0],hose:a,doors:s,panes:o,lights:c=>{Xu.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const Rc=10044970,so=6893344;function kh(n,t){const e=Bt(n,t*1.52,2.54);e.box(so,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)e.box(i%2?12080177:Rc,t*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])e.box(7418913,t*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])e.box(7615778,t*.096,0,i,.077,2.34,.125);for(const i of[-1,1])e.box(8470568,t*.111,0,0,.073,.114,3.62,i*.665);return e.box(yt,t*.178,-.481,1.401,.056,.36,.045),e.finish()}function ul(n,t,e,i){n.box(12219715,t,e+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const s of[-.38,.38])n.box(15446643,t+r*.528,e+.46,i+s,.047,.79,.092),n.box(15051107,t+s,e+.46,i+r*.476,.104,.79,.053);for(const s of[.194,.727])n.box(15315324,t+r*.552,e+s,i,.056,.098,1),n.box(16764297,t,e+s,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,t+r*.429,e+.048,i,.112,.096,1)}function Q_(){const n=[],t=[],e=new Ms,i=hl(e,Hi,!1,n);e.box(8802872,0,1.334,0,2.933,.109,11.17),e.box(yt,1.68,.51,5.205,.554,.089,.687),e.box(de,1.959,.51,5.205,.029,.081,.685);for(const o of[4.93,5.48])e.line(yt,Ht(1.33,1.144,o),Ht(1.79,.502,o),.047);for(let o=0;o<8;o++)e.box(re,1.716,.565,4.946+o*.073,.421,.016,.024);e.cyl(de,1.609,1.949,4.903,.029,1.278);for(const o of[1.33,2.561])e.cyl(de,1.543,o,4.903,.028,.163,"x");const r=kh(e,-1);kh(e,1);for(const o of[-1,1]){e.box(Rc,0,2.543,o*5.543,2.876,2.438,.102),e.box(so,0,3.83,o*5.55,2.42,.222,.11);for(const c of[-1.338,-.53,.53,1.338])e.box(so,c,2.565,o*5.598,.118,2.4,.1);for(const c of[-1,1]){for(let l=0;l<13;l++)e.box(l%2?Rc:10373675,o*1.412,1.458+l*.184,c*3.516,.109,.18,4.07);for(let l=0;l<5;l++)e.box(so,o*1.478,2.536,c*(1.506+l*1.013),.081,2.467,.092)}for(const c of[1.36,3.766])e.box(6763043,o*1.495,c,0,.122,.114,11.186);Xe(e,"B17",o*1.563,2.965,4.541,1.269,.514,o*Vt/2,"#673125"),Xe(e,"21 55   150  0417-8",o*1.559,1.74,4.541,1.69,.193,o*Vt/2,"#673125");const a=Bt(e,o*1.55,1.043,-4.69);a.torus(de,0,0,0,.225,.025,"x");for(let c=0;c<3;c++)a.box(de,0,0,0,.035,.45,.021,c*Vt/3);a.cyl(re,0,0,0,.04,.064,"x"),a.cyl(qt,o*.044,.192,0,.022,.098,"x"),e.cyl(yt,o*1.433,1.043,-4.69,.061,.202,"x"),t.push(a.finish());for(const c of[-1,1])for(let l=0;l<2;l++)(o<0||c<0||l>0)&&ul(e,o*.649,1.394,c*(2.281+l*1.234))}const s=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];e.profile(10067620,s,0,3.783,0,11.357);for(let o=-5;o<=5;o++)e.profile(7502210,s,0,3.801,o*1.125,.045);return{m:e.finish(),wheels:i,door:r,handwheels:t,link:n[0],tail:n[1]}}function tx(){const n=new Ms,t=[];hl(n,Hi,!1,t),n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const e of[-1,1]){n.part(new ss(.897,1.316,.56,16),16043150,0,2.635,e*4.559,1,1,1,e*Vt/2),n.cyl(16768678,0,2.635,e*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,e*3.39,1.305,.037),n.box(yt,e*1.106,1.528,0,.114,.421,7.222);for(const i of[-.332,.332])n.cyl(re,e*1.435,2.557,i,.027,3.2),n.line(re,Ht(e*1.435,4.15,i),Ht(e*.66,4.56,i),.03);for(let i=0;i<11;i++)n.box(re,e*1.45,1.213+i*.282,0,.054,.043,.701);for(const i of[-1,1])n.cyl(re,e*.659,4.295,i,.035,.831),n.box(re,0,4.697,i,1.344,.057,.056);n.box(re,e*.658,4.7,0,.052,.041,2),Xe(n,"T21",e*1.325,2.63,1.882,.87,.373,e*Vt/2,"#4a4841")}return n.box(yt,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:t[0]}}function Ra(n,t,e,i){const r=g_(t,e,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function Hh(n,t,e){const i=n.m.rotation.y;for(const{axle:r,offset:s}of n.wheels){const o=be(t+s,e),a=o.x-n.m.position.x,c=o.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(t/.46,o.yaw-i,0,"YXZ")}}function ex(n){const t=n===0,e=n===1,i=t?1341877:e?2262135:14109474,r=new Ms,s=[10,6,4.2][n],o=t||e?2.34:1.73;if(r.box(i,0,.833,0,s,1.08,o),t){r.box(oe,0,2.168,0,s,1.59,o),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(di,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(yt,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(yt,a,1.673,1.213,1.016,2.369,.066)}else if(e){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(di,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(di,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(t||e)&&r.box(di,s/2,t?2.122:1.987,.542*a,.071,t?1.192:.726,1.03),r.box(oe,s/2,.883,.632*a,.055,.157,.314),r.box(We,-s/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*s*.318;r.cyl(qt,h,l,a*o*.447,l,.285,"z",16),r.cyl(re,h,l,a*(o*.447+.155),l*.6,.061,"z",12)}}return r.box(yt,s/2,.529,0,.162,.142,o+.032),ls(r,0,.009,0,s*1.423,o*1.5),r.finish()}function Wr(n,t,e,i,r=!1){const s=Bt(n,t,e,i),o=2309476,a=r?16740886:o;for(const c of[-1,1])s.box(qt,.046,.083,c*.128,.309,.169,.151),s.box(o,0,.474,c*.122,.212,.693,.182,0,0,c*.068),s.box(oe,0,.296,c*.121,.221,.047,.191),s.box(o,-.024,1.131,c*.258,.159,.431,.145,0,0,-.128),s.box(o,.09,.864,c*.257,.35,.15,.14,0,0,-.4),s.box(de,.263,.82,c*.253,.138,.143,.128),r&&s.box(oe,.145,1.188,c*.136,.024,.469,.048);return s.box(a,0,1.097,0,.295,.668,.421),s.box(r?oe:yt,0,.943,0,.307,.068,.438),s.cyl(13207889,0,1.563,0,.147,.279,"y",8),s.box(14590318,.13,1.543,0,.086,.062,.054),s.cyl(r?o:de,0,1.739,0,.178,.166,"y",10,.746),s.cyl(r?o:de,.027,1.685,0,.208,.039),s.finish()}function nx(n){const t=Bt(n);t.box(de,0,.5,0,1.963,.712,1.03),t.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const s of[-1,1])t.cyl(qt,r*.663,.297,s*.469,.293,.18,"z",16),t.cyl(yt,r*.663,.297,s*.571,.162,.073,"z"),t.box(yt,r*.639,1.458,s*.436,.062,1.479,.063);t.box(yt,1.021,1.023,r*.359,.134,2.046,.104),t.box(qt,1.572,.175,r*.285,1.138,.058,.141)}t.box(yt,0,2.165,0,1.553,.09,1.112),t.box(3157813,-.396,1.129,0,.124,.652,.672),t.box(qt,.433,1.024,0,.351,.25,.809),t.cyl(re,.308,1.256,0,.037,.346),t.torus(qt,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){t.box(16773090,.786,2.066,r*.411,.09,.163,.18),t.box(13383457,-.968,.862,r*.353,.033,.091,.15),t.box(16563218,-.248,.481,r*.529,.814,.425,.034),t.cyl(re,.664,.294,r*.607,.126,.08,"z");for(let s=0;s<5;s++)t.box(4929828,-.765,.812+.059*s,r*.517,.186,.022,.014)}ls(t,0,-.019,0,3.27,1.893,.89),Wr(t,-.111,.592,0).scale.set(.845,.84,.845);const i=Bt(n);return ul(i,0,0,0),i.finish(),t.finish(),{m:t,load:i}}function ix(n){const t=Bt(n);t.box(5657944,0,-.152,ue,232,.275,8.416);for(let o=-25;o<=25;o++){const a=o*4.14;(a<-20||a>-15&&a<-2||a>13)&&t.box(oe,a,-.009,ue,2,.009,.1)}for(const o of[-1,1]){for(const l of[-62,60])t.box(11971473,l,-.118,ue+o*4.96,77,.39,1.45),t.box(oe,l,-.011,ue+o*3.93,77,.018,.11);const a=-18+o*4.244,c=ue-o*4.78;t.cyl(yt,a,1.646,c,.047,3.39);for(const l of[-1,1])t.box(We,a,2.68,c,.086,1.845,.247,l*.59),t.box(oe,a,2.68,c,.094,1.721,.158,l*.59);t.box(yt,a,1.537,c,.296,.506,.667),t.box(re,-18+3.347*o,1.44,ue+11,.31,3.46,.312);for(let l=0;l<6;l++)t.box(l%2?de:qt,-18+3.347*o,.071+l*.244,ue+11,.334,.236,.345)}const e=[-1,1].map(o=>{const a=Bt(n);a.box(Ii,0,1.501,0,3.25,3.127,.118);for(let c=0;c<5;c++)a.box(3315337,(c-2)*.61,1.488,0,.057,3.136,.177);return a.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-o*.746),a.finish()});for(const o of[-1,1]){const a=Bt(n,-15.123,0,cr(o===1));o===1&&(a.rotation.y=Vt),a.box(7571330,0,.626,0,.77,1.873,.43),a.box(2636346,0,1.239,-.231,.535,.402,.044),a.cyl(We,-.138,1.238,-.289,.075,.092,"z"),a.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Xe(a,"W",0,.773,-.233,.487,.338,Vt),a.finish()}Wr(t,-14.582,-.196,ue-8.354,!0).rotation.y=2.421,Wr(t,-21.452,1.383,be(br).z+3.289,!0).rotation.y=1.951,Wr(t,15.84,.362,14.82,!0).rotation.y=Vt;for(let o=0;o<3;o++){const a=-26.3-o*.89,c=ue+5.51+It()*.31,l=Wr(t,a,.084,c,o%2===1);l.rotation.y=1.35+It()*.33}t.box(2120092,-27.4,2.61,ue+5.836,5.161,.164,1.903);for(const o of[-29.6,-25.2])t.box(yt,o,1.298,ue+6.577,.093,2.465,.107);t.finish();const i=[0,1,2].map(o=>{const a=ex(o);return n.add(a),a.position.z=ue+(o===1?-2:2),o===1&&(a.rotation.y=Vt),a}),r=[-1,1].map(o=>{const a=new En({color:11147281});for(const c of[-1,1]){const l=new Re(new Eo(.113,8,6),a);l.position.set(-18+o*4.407,1.555,ue-o*4.78+c*.166),n.add(l)}return a}),s=nx(n);return o=>{const a=o.job==="shed"?0:o.job==="collection"?o.phase==="draw"&&!o.heldRoad?1-ie(o.timer/2.25,0,1):+!["setting","assemble","withdraw","done"].includes(o.phase):o.phase==="protect"?ie(o.timer/2.25,0,1):Number(["spot","withdraw","done"].includes(o.phase));e.forEach((p,g)=>p.position.set(-18+(g?1:-1)*(1.644+a*3.35),0,ue+11)),i.forEach((p,g)=>{p.position.x=o.traffic[g]}),r.forEach((p,g)=>p.color.setHex(o.heldRoad&&Math.floor(o.elapsed*2.5)%2===g?16719891:4397851));const c=o.phase==="done"&&o.job==="delivery"?o.timer:0,l=ie(c/3,0,1),h=ie((c-3.2)/3,0,1),u=o.door?be(o.car).z:be(br).z,f=-23.513+4.226*(l-h);s.m.position.set(f,1.402,u),s.load.visible=o.door>0,s.load.position.set(-17.597-4.226*h,1.394+.22*ie((c-2.92)/.28,0,1),u)}}const Cc=15840868,qu=13060900,vo=12080432,oo=2255021,Ca=11182740;function Pc(n,t,e,i,r,s,o=oe){n.box(o,t,e,i,r+.207,s+.212,.137),n.box(2639195,t,e,i+.087,r,s,.051),n.box(5334646,t-r*.236,e,i+.121,r*.42,s-.081,.016),n.box(o,t,e,i+.124,.057,s,.051),n.box(o,t,e+s*.184,i+.134,r,.054,.05),n.box(o,t,e-s*.5-.071,i+.073,r+.33,.131,.383)}function rx(n){const t=Bt(n,21.7,0,21);t.rotation.y=-Vt/2,t.box(11642522,0,.05,4,70,.59,8),t.box(oe,0,.24,8,70,.27,.451);for(let e=-34;e<35;e+=2)t.box(8486521,e,.348,6.283,.018,.012,3.417);t.box(Cc,0,4.032,0,23,8.01,8),t.box(11240035,0,.734,0,23.2,.839,8.198);for(const e of[4.04,7.876])t.box(oe,0,e,0,23.33,.271,8.28);for(let e=-3;e<=3;e++)if(Pc(t,3.06*e,6,4,1.51,2.22),e%2===0){t.box(7684916,e*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])t.box(di,e*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Pc(t,e*3.06,2.293,4,1.47,1.846,9916208);for(const e of[-1,1]){t.box(oe,e*11.12,4.092,4.079,.523,7.78,.254),t.box(qu,0,9.075,e*2.2,24.39,.206,5.04,e*.458);for(let i=-20;i<=20;i++)t.box(11420198,i*.581,9.149,e*2.2,.055,.123,5.09,e*.458);t.profile(Cc,[[-4,0],[0,2.093],[4,0]],e*11.47,7.97,0,.08,0,Vt/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])t.box(di,e*11.523,r,i,.115,1.94,1.42);t.box(9782577,e*6.53,9.89,-.897,.743,2.29,.755),t.box(6567723,e*6.53,11.114,-.897,.9,.221,.903)}for(const e of[-8,-4,0,4,8])t.box(8796713,e,9.544,2.94,1.65,1.419,1.093),t.box(di,e,9.595,3.498,1.33,1.108,.041),t.box(5254949,e,9.595,3.54,.09,1.105,.092),t.box(6437425,e,10.318,2.788,2.04,.16,1.862,.079);t.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const e of[-9.8,-6,-2.19,2.19,6,9.8])t.line(yt,Ht(e,2.65,4.1),Ht(e,3.621,5.727),.062),t.box(yt,e,3.664,5.06,.101,.096,2.03);Xe(t,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const e of[-15,14,20]){t.box(Ii,e,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)t.box(Ii,e,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])t.box(yt,e+i*.931,.593,6.109,.09,.51,.451);t.box(9667702,e+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)t.stone(fn([4618025,6787363,15751212]),e+1.717+It()*.535,1+It()*.249,5.75+It()*.523,.197,.161,.18)}for(const e of[-25,-13,13,25])t.cyl(Ii,e,2.62,7.142,.052,5.123),t.box(yt,e,5.123,7.142,.834,.14,.349),t.box(oe,e,5.047,7.142,.713,.071,.281),t.box(oo,e,2.921,7.13,.596,.661,.063),Xe(t,"1",e,2.922,7.175,.528,.59,0,"#154879");t.finish()}function sx(n){for(let t=-3;t<6;t++){const e=Bt(n,52+It()*14,0,t*31);e.rotation.y=-Vt/2;const i=fn([15061169,12235941,14604737]),r=4+Math.floor(It()*4);e.box(i,0,r*1.464,0,24.36,r*2.929,9.83),e.box(yt,0,r*2.928,0,24.58,.247,10.121);for(let o=0;o<r;o++)for(let a=-3;a<=3;a++){const c=1.485+o*2.93;e.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),e.box(oe,a*3.176,c,5.01,.073,1.593,.091),e.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(e.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),e.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}e.finish(!1);const s=Bt(n,28,0,t*26+5+(t===2?-3:0));s.rotation.y=-Vt/2,s.box(fn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const o of[-4,-1,2,5])Pc(s,o,2.15,3.54,1.388,1.916,8409660);for(const o of[-1,1])s.box(qu,1,4.946,o*1.885,15.07,.182,4.122,o*.416);s.profile(Cc,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,Vt/2),s.box(vo,4.781,5.65,.565,.918,2.04,.731),s.finish()}}function Js(n,t,e,i){const r=Bt(n,t,0,e);r.box(vo,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let s=0;s<i;s++){const o=(s-i/2)*6+3;r.profile(vo,[[-3,0],[2.98,2.73],[3,0]],o,7.79,0,14.017),r.box(8558240,o,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,o+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,o,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,o-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,o,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,o-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(fn([12937797,11029801,11356714]),o-2.642+It()*5.24,6.797+It()*.954,c-.048*a,.396,.147,.087)}}for(const s of[-1,1]){const o=(i*3+.09)*s;for(let a=0;a<3;a++){r.box(di,o,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,o,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,o+s*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,o+s*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,s*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let s=0;s<10;s++)r.cyl(10191466,(s/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function Vh(n,t,e,i){const r=Bt(n,t,0,e);for(let s=0;s<12;s++)r.cyl(s%2?14177330:16768954,0,i*(s+.5)/12,0,1.62-.056*s,i/12+.025,"y",16,1-.056/(1.62-.056*s));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function Gh(n,t,e){const i=Bt(n,t,0,e);for(let r=0;r<3;r++){const s=r*6-6;i.cyl(9009512,0,.25,s,2.756,.928,"y",20),i.cyl(oe,0,5.489,s,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,s,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,s,.481,.25);for(const o of[1.042,5.693,10.356])i.torus(11311225,0,o,s,2.576,.04,"y");i.torus(de,0,11.39,s,2.403,.046,"y");for(let o=0;o<12;o++)i.cyl(de,Math.sin(o*Vt/6)*2.403,10.881,s+Math.cos(o*Vt/6)*2.401,.026,1.017);i.cyl(de,2.78,5.789,s,.113,11.81),i.cyl(de,1.415,11.675,s,.114,2.94,"x")}i.cyl(Ii,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(re,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(re,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function ox(n){const t=be(br).z,e=Bt(n,-18,0,t);e.box(12103586,-4.809,.541,0,6.002,1.442,32),e.box(13878441,-4.835,1.307,0,6.08,.133,32);for(let s=-32;s<32;s++)e.box(s%2?de:qt,-1.792,1.238,.245+s*.5,.044,.224,.49);e.box(vo,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){e.box(oo,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),e.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),e.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let o=0;o<19;o++)e.box(yt,-7.501,7.48,s*(.418+o*.835),.081,2.453,.063);e.box(yt,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const o=s*6.669;if(e.box(s===0?2432800:2512248,-7.534,3.434,o,.228,4.144,4.394),e.box(oo,-7.248,5.5,o,.466,.309,4.829),s!==-1&&s!==0)for(let a=0;a<3;a++)ul(e,-5.8+a*1.223,1.39,o+2.122)}e.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),e.box(oo,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const o=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);e.box(1394557,-2.716,3.649,o,.147,4.645,.163),e.box(1857418,-4.663,5.849,o,6.303,.222,.161,0,0,-.065),e.line(1856384,Ht(-2.741,4.296,o),Ht(-4.506,5.83,o),.082);for(let a=0;a<6;a++)e.box(a%2?de:qt,-2.718,1.554+a*.195,o,.157,.207,.17)}for(const s of[-12,-6,0,6,12])e.box(yt,-4.165,5.981,s,.5,.09,1.76),e.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new nl(16771519,11,8);i.position.set(-4.165,5.704,0),e.add(i),Xe(e,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,Vt,"#11518b"),Xe(e,"W     B17",-1.196,5.98,0,4.678,.79,Vt/2,"#144889");for(const s of[-1,1])e.box(de,2.161,.533,s*1.2,.137,1.63,.159),e.box(qt,2.164,.659,s*1.2,.173,.294,.191),e.box(de,2.176,-.238,s*1.2,1.02,.064,.16);cl(e,"B17",2.165,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),e.finish();const r=Bt(n,-19.73,1.404,t);return r.box(re,0,0,0,.654,.039,1.903),r.finish(!1),r}function ax(n){rx(n),sx(n),Js(n,-38,41,4),Js(n,-10.51,89,1),Js(n,-36,-18,5),Js(n,-5,147,6),Vh(n,-11,104,30),Vh(n,-39,51,38),Gh(n,-11,119),Gh(n,-34,6);const t=ox(n),e=Bt(n);for(let r=0;r<34;r++){const s=r*2-5;Math.abs(s-ue)<7||(e.box(9602939,-24,.743,s,.213,2.018,1.977),e.box(Ca,-24,1.727,s,.32,.127,2.02),e.box(11249043,-24,.811,s-.98,.329,2.199,.182),r%5===0?Un(e,-23.204,s,12+It()*4,!0):r%3===0&&ui(e,-23.177,s,1.516))}for(let r=0;r<23;r++){const s=r*2.92+27;s<39||s>57&&s<76||r%3===0&&Un(e,s<58?-25.63:-4.304,s,10+It()*6,!0)}const i=ue+11.41;for(const r of[-1,1])for(let s=0;s<(r<0?11:5);s++){const o=-18+r*(3.35+s*2.16);e.box(8486e3,o,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)e.box(a===0?9340282:11775384,o+r*1.08,.008+a*.439,i,2.087,.428,.092);e.box(Ca,o+r*1.08,2.022,i,2.16,.084,.233),s>2&&s%3===0&&ui(e,o,i-.94,1.26)}e.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)e.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);for(let r=0;r<26;r++){const s=-12-r*2.75;e.box(Ca,-10.6,.752,s,.121,2.06,.121);for(let o=0;o<6;o++)e.box(5268044,-10.6,.028+o*.326,s-1.375,.023,.021,2.75);r%3===1&&Un(e,-13.8,s,10+It()*4,!0),r%4!==0&&ui(e,-11.33,s,1.1+It()*.66)}for(let r=0;r<9;r++){const s=r%2?7.74:-8.63;Un(e,s,-82-r*1.61,8.9+It()*4.2,!0),ui(e,s*.87,-78-r*1.84,1.26)}e.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)e.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const s=be(r,!0,-3.65);e.cyl(5661540,s.x,3.296,s.z,.073,7.1),e.line(re,Ht(s.x,6.81,s.z),Ht(s.x+1.21,7.44,s.z),.061),e.box(yt,s.x+1.45,7.451,s.z,.824,.138,.291),e.box(oe,s.x+1.45,7.377,s.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const s=be(r,!0,-6).x;r<79&&r!==22&&ui(e,s,r,1.092)}return e.finish(),r=>{t.visible=r.door>.85,t.position.z=be(r.car).z}}function cx(n){const t=new f_({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new Nd,i=new un(41,1,.092,390),r=new Pi,s=new Pi,o=new bo([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([B,z])=>new ht(B,z))),a=new ds(o,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new En({color:1256242}),l=new En({color:16763441}),h=new Re(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,s.add(h,new Re(a,[l,c]));const u=new Re(new Qc(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(s,u),e.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function p(B){r.visible=!!B,B&&(r.position.set(B.x,0,B.z),s.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),s.rotation.y=Math.atan2(i.position.x-B.x,i.position.z-B.z))}const g=k_(e,t),x=$_(),m=z_(x.m),d=Q_(),E=tx(),b=F_(e,d.m);Ra(E.m,wo,"three",3.75);const _=x.hose.clone();_.position.z=Hi/2,d.m.add(_),e.add(x.m,d.m,E.m),H_(e);const A=O_(e),w=J_(e),C=ax(e),L=ix(e),S=()=>{const B=innerWidth,z=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(B*z)))),t.setSize(B,z,!1),i.aspect=B/z,i.updateProjectionMatrix()};S(),window.addEventListener("resize",S);let M=0,P;function F(B){const z=Uu(B);Ra(x.m,B.s,z,2.93),Ra(d.m,B.car,z,3.75),Hh(x,B.s,z),Hh(d,B.car,z);const q=P!==B.job||B.elapsed<=0||B.elapsed<M?1:B.elapsed-M;P=B.job,M=B.elapsed;const K=(at,pt,vt)=>at+Rl.clamp(pt-at,-q*vt,q*vt);x.link.rotation.x=K(x.link.rotation.x,B.coupled?-Math.PI/2:0,5),x.hose.visible=B.coupled,d.tail.rotation.x=K(d.tail.rotation.x,B.joined?-Math.PI/2:0,5),E.link.position.x=B.joined?.14:0,_.visible=B.joined,d.link.position.x=B.coupled?.14:0,d.handwheels.forEach(at=>at.rotation.x=K(at.rotation.x,B.handbrake?0:7.78,14)),d.door.position.z=-3.13*B.door,x.lights(B.battery),m.update(B),w(B),A(B),C(B),L(B);const G=B.phase==="done"&&B.job!=="shed"?d.m:x.m;g(G.position.x,G.position.z)}function W(B,z,q){x.doors.forEach((K,G)=>{const at=G===0?-1:1,pt=B===at?z:0,vt=Rl.smoothstep(q*at,1.08,1.35);x.panes[G].position.y=3.201-vt*1.14,K.position.set(-at*Math.min(1,pt*6)*.157,0,-1.11*pt)})}return{scene:e,renderer:t,camera:i,loco:x.m,car:d.m,tank:E.m,worker:b,waypoint:p,controls:m,update:F,cabDoor:W}}function lx(n,t,e){const i=n.phase,r=fe(n),s=Ae(n),o={cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Spot B17 on track 2",request:s?"Shed → Track 2":r?"Warehouse W → Track 3":"Track 2 → Warehouse W",approach:_o(n)?n.coupled?"Release B17’s handbrake":"Couple B17":"Approach B17",returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:xs(n)?"Stop clear of the road":r?"Pull clear of J3":"Pull clear of the points",setting:r?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":kn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Return to the shed":r?"Pull the diesel clear of J3":"Pull clear of the platform",done:s?"Diesel secured in the shed":r?"B17 and T21 on track 3":"B17 delivered to warehouse W"};let a=Lo(n)?"Reopen the road":o[i];const c=(u,f,p)=>({objective:a,key:u,hint:f,metres:p});if(i==="done")return c("KeyO",s?"Shed record":r?"Departure record":"Delivery record");if(t.busy)return c("",t.seated?"Boarding":"Climbing down");if(i==="protect"||i==="setting")return c("",i==="protect"?"Wait for the road to clear":"Wait for the signal");const l=vs(n);if(e!=null&&e.auto)return c("","Flagman at work");if(e!=null&&e.manual&&!Mn(n))return c("KeyT","Return to driver");if(n.signalling){const u=Math.max(0,gs-n.s);return a="Flagman · T21",kn(n)&&Ge(n)?c("KeyE","Step down to couple",0):n.flag!=="stop"&&u<.34?c("Space","Signal stop",u):n.flag==="stop"&&!Ge(n)?c("","Stopping",u):u<11&&n.flag!=="slow"?c("KeyS","Signal slow",u):n.flag==="stop"?c("KeyW","Signal approach",u):c("Space","Signal stop",u)}if(!t.seated){if(t.outside)return c("KeyC","Return to first person");const u=l??"ladder",f={ladder:"cab ladder",gate:"crossing controls",reopen:"road release",couple:"coupling",join:"T21 coupling",release:"handbrake",secure:"handbrake",split:"diesel coupling"};return t.near(u,n)?c("KeyE",{couple:"Couple B17 and connect air",release:"Release handbrake",reopen:r?"Reopen road and close gate":"Reopen road traffic",gate:r?"Stop road traffic":"Stop traffic and open gate",secure:"Set handbrake",split:"Uncouple the diesel",join:"Couple B17 and T21",ladder:"Board the shunter"}[u]):(a="Walk to the "+f[u],c("KeyQ","Face "+f[u],t.distance(u,n)))}if(i==="cold"){if(!n.battery)return c("KeyY","Connect battery");if(n.starter)return c("","Cranking");if(!n.running)return c("KeyY","Start diesel");if(n.air<1)return c("","Building air · "+Math.floor(n.air*100)+"%")}if(i==="shutdown")return n.parked?c("KeyY",n.running?"Stop diesel":"Isolate battery"):c("KeyP","Set engine handbrake");if(n.parked)return c("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!Ge(n))return c("Space","Set at least 50% brake");if(i==="neck")return c("KeyR","Request neck S3");if(i==="request")return c("KeyR",r?"Request B17 release":"Radio for track 2");if(!Ge(n)&&(Ph(n)||l))return c(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-jr(n)));if(l)return c("KeyE","Climb down");if(Ph(n)&&i==="draw")return c("KeyR",r?"Request track 3":"Request route to W");const h=Math.abs(n.s-jr(n));if(Tc(n)!==n.dir)return Ge(n)?c("KeyX",Tc(n)===1?"Select reverse":"Select forward",h):c("Space","Stop to change direction",h);if(!n.power&&!n.v)return c("KeyW",n.dir===1?"Reverse slowly":"Apply power",h);if(n.brake===1)return c("","Braking",h);if(i==="approach"&&!_o(n)&&h<16)return c("","Close the buffer gap",h);if((i==="stage"||i==="withdraw"&&s)&&h<4)return c("","Watch the stop mark",h);if(i==="spot"&&h<3)return c("","Watch the door mark",h);if(n.power<3&&h>16)return c("KeyW","Increase power",h);if(i==="assemble"&&h>11&&!t.external){if(!t.rear)return c("KeyF","Look back for flags",h);if(t.stance!==2)return c("LeftWindow","Lean out for flags",h)}return i==="assemble"&&h<8?c("","Close the buffer gap",h):!t.external&&Math.abs(t.stance)<2&&n.dir===1&&n.coupled?c("KeyC","View leading wagon",h):!t.external&&t.rear!==(n.dir===1)?c("KeyF",t.rear?"Look ahead":"Look back",h):c("",i==="spot"?"Approaching the platform":i==="withdraw"?"Withdrawing":i==="assemble"?"Approaching T21":"Approaching the stop mark",h)}function hx(n){const t=Ae(n),e=t?-100:-60,i=(a,c)=>{const l=be(a,c);return{x:t?184+l.z*1.69:145+l.z*2.12,y:94+l.x*(l.x>0?7.8:3)}},r=(a,c)=>{let l="";for(let h=e;h<=c;h++){const{x:u,y:f}=i(h,a);l+=(h===e?"M":"L")+u.toFixed(1)+" "+f.toFixed(1)}return l},s=(a,c,l,h)=>{const{x:u,y:f}=i(a,c),p=i(a-1,c),g=i(a+1,c),x=Math.atan2(g.y-p.y,g.x-p.x)*180/Math.PI;return`<rect fill="${l}" transform="translate(${u} ${f}) rotate(${x})" x="${-h/2}" y="-6" width="${h}" height="12" rx="2"/>`},o=Uu(n);return`<svg viewBox="0 0 408 160" role="img" aria-label="Yard diagram. The current route is highlighted.">
    <g transform="translate(${t?12:0},0)"><path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M286 9V150"/></g>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${r(!1,112)}${r(!0,116)}${r("three",112)}"/>
      <path stroke="#116458" d="${r(o,o===!0?116:112)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="6" d="${t?"M322 29H381":"M319 29H388"}"/>
    ${t?'<rect x="21" y="81" width="42" height="26" stroke="#315454" fill="none" stroke-width="2"/><text x="26" y="72">Shed</text><text x="249" y="78">B17</text>':""}
    <g transform="translate(${t?52:0},0)"><text x="17" y="78">Neck</text><text x="85" y="76">J3</text><text x="140" y="115">J</text></g>
    <text x="329" y="116">Track 2</text><text x="329" y="155">Track 3</text>
    <text x="233" y="21">Road</text><text x="316" y="18">Warehouse</text>
    ${s(n.s,o,"#bc3725",23)}
    ${s(n.car,o,"#7e3d21",24)}
    ${s(wo,"three","#c38121",24)}
  </svg>`}function ux(n){const t=fe(n),e=Ae(n)?[["Connect battery, start and charge air",["cold"]],["Radio for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Push to the B17 mark, secure and detach",["stage"]],["Return to the D 07 mark in the shed",["withdraw"]],["Set handbrake, stop and isolate",["shutdown"]]]:t?[["Request B17 and couple up",["request","approach"]],["Stop road traffic at the W cabinet",["returnGate","protect"]],["Cross and reopen the road on foot",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop for the road and open the gate",["shove","protect"]],["Spot B17 and reopen the road on foot",["spot"]],["Secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]],i=n.phase==="done",r=i?e.length:n.phase==="assemble"&&kn(n)?5:xs(n)?2:n.phase==="spot"&&!n.heldRoad?5:e.findIndex(([,c])=>c.includes(n.phase)),s=e.map(([c],l)=>`<div class="entry ${r>l?"done":r===l?"active":""}"><strong>${c}</strong><span>${r>l?"✓":r===l?"Current":""}</span></div>`).join(""),o=Ae(n)?"<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":t?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=Ae(n)?"B17 secured on track 2. Diesel shut down.":t?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.";return"<p>"+o+"</p>"+hx(n)+s+(i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p>`:"<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>")}const fx=[["Board or work within reach","E"],["Face or inspect the next task","Q"],["Radio","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Crew role / assign wagon work","T / K"],["Flag approach / slow / stop","W / S / Space"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,t])=>'<div class="entry"><span>'+n+"</span><strong>"+t+"</strong></div>").join("")+"<p>A and D follow the view. In buffer view, F changes ends. With B17 coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. The governor slows the train near the dock. Use Space when the stop prompt appears.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class dx{constructor(){Jt(this,"muted",!1);Jt(this,"audio");Jt(this,"bus");Jt(this,"motor");Jt(this,"tremolo");Jt(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const t=this.audio=new AudioContext,e=this.bus=t.createGain();e.gain.value=.3,e.connect(t.destination);const i=this.gain=t.createGain();i.gain.value=0,i.connect(e);const r=this.motor=t.createOscillator();r.setPeriodicWave(t.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const s=t.createOscillator(),o=t.createGain();s.frequency.value=8.75,o.gain.value=.03,s.connect(o).connect(i.gain),this.tremolo=o,s.start()}update(t,e){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(e||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(t.running||t.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(t.starter?12+(1.7-t.starter)*6:31+t.power*5+Math.abs(t.v),r,.31),this.gain.gain.setTargetAtTime(t.running?.09+t.power*.014:t.starter?.106:0,r,.28)}tone(t,e=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const s=r.createOscillator(),o=r.createGain(),a=r.currentTime;s.type="triangle",s.frequency.value=t,o.gain.value=0,o.gain.linearRampToValueAtTime(i,a+.012),o.gain.setValueAtTime(i*.81,a+e*.63),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(this.bus),s.start(),s.stop(a+e)}}const kt=n=>document.getElementById(n),Ie=(n,t)=>{n.textContent!==t&&(n.textContent=t)},ti=kt("game"),fl=kt("loading");function px(){try{return cx(ti)}catch(n){throw fl.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const Ue=px(),Te=new dx,k=mo();Ue.update(k);const Mo=()=>new A_(Ue.camera,Ue.loco,Ue.car,Ue.tank,k);let Et=Mo(),Me=new Gu(Mo());const pn=()=>Me.view(Et,k),dl=()=>lx(k,pn(),Me),Sn=new Set,Be=kt("panel"),Do=kt("action"),Pa=kt("primary"),Kn=kt("secondary");let Io=0,pl=0,ao=0,Lc=performance.now();function Fe(n,t=2.4){Ie(kt("notice"),n),Io=t}const Li=n=>n==="shed"?"09":n==="collection"?"08":"07",Dc=n=>"industry/order-"+Li(n)+"/v1",Yu="industry/last-order";function rn(){try{localStorage.setItem(Yu,k.job),k.phase==="done"||k.phase==="request"&&!Ae(k)||k.phase==="cold"&&!Et.seated&&!k.battery&&k.elapsed===0?localStorage.removeItem(Dc(k.job)):localStorage.setItem(Dc(k.job),JSON.stringify({sim:k,crew:Me.save(),seated:Et.seated,position:Et.pos.toArray(),yaw:Et.yaw,pitch:Et.pitch,stance:Et.stance}))}catch{}pl=k.elapsed}function Ku(n){try{const t=localStorage.getItem(Dc(n));if(!t)return;const e=JSON.parse(t),i={...mo(n),...e.sim};return i.job!==n||!Object.keys(mo()).every(r=>typeof i[r]==typeof k[r])||!["cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...e,sim:i}}catch{return}}function Xr(n,t=!0){Ui();const e=t?Ku(n):void 0;Object.assign(k,mo(n),e==null?void 0:e.sim),ao=Io=0,pl=k.elapsed,Ue.update(k),Et=Mo(),Me=new Gu(Mo()),Me.restore(e==null?void 0:e.crew),document.title="Industry · Order "+Li(n),Ie(kt("orderNumber"),"Order "+Li(n)),e&&(e.seated||!Ge(k)?Et.board(k,!0):(Et.pos.copy(Et.destination("ladder",k)),Array.isArray(e.position)&&e.position.length===3&&e.position.every(Number.isFinite)&&Et.pos.fromArray(e.position),Et.fov=65),Number.isFinite(e.yaw)&&Number.isFinite(e.pitch)&&(Et.yaw=e.yaw,Et.pitch=e.pitch,Et.seated&&[-2,-1,0,1,2].includes(e.stance)&&(Et.stance=e.stance))),pn().update(0,k,Sn),Ue.worker(k,Me,pn().external),Ue.cabDoor(Et.side(k),Et.doorOpen,Et.headX),rn(),e&&(Ue.renderer.render(Ue.scene,Ue.camera),ju(),hn("saved"))}function mx(){let n="delivery";try{const t=localStorage.getItem(Yu);(t==="collection"||t==="shed")&&(n=t)}catch{}Xr(n)}function Ui(){Be.close(),Sn.clear(),Lc=performance.now(),Te.update(k,!1)}function hn(n){const t=k.phase==="done",e=fe(k),i="Order "+Li(k.job),r={rules:"Yard rulebook",order:t?Ae(k)?"Shed record":e?"Departure record":"Delivery record":"Shunting order "+Li(k.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Li(k.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};Ie(kt("heading"),r[n]);const s=kt("content"),o=n==="jobs";if(Be.classList.toggle("rules",n==="rules"),n==="rules"){s.replaceChildren();for(const c of C_.trim().split(/\n\n+/).slice(1)){const l=c.startsWith("## "),h=document.createElement(l?"h2":"p"),u=c.startsWith("Red above")?"red":c.startsWith("Vertical white")?"rail":c.startsWith("Green,")?"flag":"";if(u){const f=document.createElement("span");f.className="swatch "+u,h.append(f)}h.append(c.replace(/^## /,"")),s.append(h)}}else if(o){s.innerHTML="";for(const c of["delivery","collection","shed"]){const l=document.createElement("button");l.className="choice";const h=c===k.job,u=h?t?"Complete":"Current":Ku(c)?"Resume":"Start",f=c==="shed"?"Shunt from the shed":c==="delivery"?"Deliver B17":"Collect B17",p=c==="shed"?"Cold start · Stage B17 on track 2 · Shut down":c==="delivery"?"Track 2 → Warehouse W · 8 pallets":"Warehouse W → Track 3 · Couple to T21";l.innerHTML=`<strong>${Li(c)} · ${f}</strong><b>${u}</b><span>${p}</span>`,l.onclick=()=>h?Ui():Xr(c),s.append(l)}}else s.innerHTML=n==="controls"?fx:n==="pause"?"<p>"+i+" · "+dl().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":ux(k);const a=t&&n==="order"&&!Ae(k);Ie(Pa,n==="restart"?"Restart":n==="controls"||n==="rules"||o?"Close":a?e?"Start order 09":"Collect B17":t?"Return to yard":"Resume"),Pa.onclick=n==="restart"?()=>Xr(k.job,!1):a?()=>Xr(e?"shed":"collection"):Ui,Kn.hidden=!1,n==="rules"||n==="controls"?(Ie(Kn,n==="rules"?"Controls":"Rulebook"),Kn.onclick=()=>hn(n==="rules"?"controls":"rules")):n==="restart"?(Ie(Kn,"Cancel"),Kn.onclick=Ui):n==="pause"||n==="saved"||o||t?(Ie(Kn,"Restart order"),Kn.onclick=t?()=>Xr(k.job,!1):()=>hn("restart")):(Ie(Kn,n==="order"?"Controls":i),Kn.onclick=()=>hn(n==="order"?"controls":"order")),Sn.clear(),rn(),Te.update(k,!0),kt("tooltip").hidden=!0,Be.open||Be.showModal(),Be.scrollTop=0,Pa.focus({preventScroll:!0})}Be.oncancel=n=>{n.preventDefault(),Ui()};Be.onclick=n=>{n.target===Be&&!Be.matches(":hover")&&Ui()};function Ic(n){Bu(k,n)?Te.tone(122,.053,.09):Fe(k.parked?"Release the engine handbrake first.":k.phase==="request"?"Call by radio first.":k.handbrake&&k.coupled?"Release B17’s handbrake first.":"Wait for the route.")}function Uo(n){if(Te.start(),Be.open){n==="KeyL"&&!Be.classList.contains("rules")?hn("rules"):n==="KeyJ"&&kt("heading").textContent!=="Shunting jobs"?hn("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&Ui();return}if(n==="KeyM"){Te.muted=!Te.muted,Te.muted||Te.start(),kt("wave").setAttribute("d",Te.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return hn("pause");if(n==="KeyL")return hn("rules");if(n==="KeyH")return hn("controls");if(n==="KeyO")return hn("order");if(pn().busy)return;if(n==="KeyC")return pn().toggle();if(n==="KeyJ")return hn("jobs");if(k.phase==="done")return;const t=vs(k);if(Me.available(k,Et.seated)&&(n==="KeyT"||n==="KeyK")){(n==="KeyT"?Me.swap(k):Me.assign(k))?(Sn.clear(),rn()):Fe("Crew change unavailable.");return}if(k.signalling){if(n==="KeyE"&&Me.stepDown(k)){rn();return}["Space","KeyW","KeyS"].includes(n)&&(ku(k,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Te.tone(488,.13):Fe("Wait for the driver to stop."));return}if(!(Me.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))){if(!Et.seated||Me.manual){const e=pn();if(Me.manual&&!Mn(k))return;const i=t??"ladder";if(n==="KeyQ")return e.face(i,k);if(n!=="KeyE")return;if(e.outside)return e.toggle();if(k.phase==="protect")return Fe("Wait for the road to clear.");if(!e.near(i,k))return Fe("Walk closer. Q faces the marker.");if(!t){e.board(k),rn();return}e.operate(k)&&(t==="reopen"&&Fe("Road traffic released."),Te.tone(184,.18),Te.tone(77,.32),rn());return}switch(n){case"KeyP":M_(k)?(Te.tone(110),rn()):Fe(Ge(k)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!Ae(k)||!["cold","shutdown"].includes(k.phase))return Fe("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(k.phase==="cold"?!k.battery:!k.running))return Fe(k.phase==="cold"?k.battery?"Use the starter.":"Connect the battery first.":k.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":y_(k)?(Te.tone(176),rn()):k.phase==="shutdown"&&!k.parked&&Fe("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":Er(k,Math.round(k.brake*100+(n==="BracketRight"?20:-20))/100),Te.tone(93,.069);return;case"KeyI":return Et.toggleBuffers();case"KeyV":return Et.togglePoints();case"KeyA":case"KeyD":return Et.shift(Et.viewSide(n==="KeyA"?-1:1),Sn.has("ShiftLeft")||Sn.has("ShiftRight"));case"KeyZ":return Et.shift(0);case"LeftWindow":return Et.shift(Et.viewSide(-1),!0);case"RightWindow":return Et.shift(Et.viewSide(1),!0);case"KeyG":case"KeyE":if(!Ge(k))return Fe("Stop and set the brake to climb down.");if(k.phase==="setting")return Fe("Wait for the signal.");if(!Et.canLeave(k))return Fe("Move the cab clear of the crossing.");Et.leave(k),rn();return;case"KeyW":Ic(k.power+1);return;case"KeyS":Ic(k.power-1);return;case"Space":Er(k),Te.tone(82,.15);return;case"KeyX":Ou(k)?Te.tone(146):Fe(Ge(k)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return Et.turn();case"KeyB":Te.tone(392,.74,.33),Te.tone(311,.75,.32);return;case"KeyR":x_(k)?(Te.tone(774,.14),Fe(k.phase==="approach"?fe(k)?"B17 released. Check the rear window.":Et.rear?"Track 2 clear.":"Track 2 clear. Press F to look back.":k.phase==="draw"?"Neck S3 clear.":"Setting points. Wait for the signal."),rn()):Fe("Stop clear of the points before calling.");return}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>Uo(n.dataset.key);Do.onclick=()=>Uo(dl().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLK]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||Be.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(Sn.add(n.code),Uo(n.code)))});window.addEventListener("keyup",n=>Sn.delete(n.code));window.addEventListener("blur",()=>{Sn.clear(),!Be.open&&(k.power||k.v)&&hn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!Be.open&&k.phase!=="request"&&k.phase!=="done"&&hn("pause")});window.addEventListener("pagehide",rn);const Wh=new Cp,Xh=new ht,Di=kt("tooltip");function Ju(n){if(!Et.seated||Me.occupied||k.signalling||Et.busy||Et.external||Math.abs(Et.headX)>1.29||Be.open)return;Xh.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),Wh.setFromCamera(Xh,Ue.camera);const t=Wh.intersectObjects(Ue.controls.targets,!1)[0];return t&&Ue.controls.keys.get(t.object)}let we;ti.onpointerdown=n=>{we||n.button!==0||Be.open||(Te.start(),ti.setPointerCapture(n.pointerId),we={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:Ju(n),notch:k.power,brake:k.brake,moved:!1},Di.hidden=!0)};ti.onpointermove=n=>{if(!we){const i=Ju(n);ti.style.cursor=i?"pointer":"grab",Di.hidden=!i,i&&(Ie(Di,i+(i==="Power"||i==="Brake"?" · Drag":"")),Di.style.left=Math.min(innerWidth-130,n.clientX)+"px",Di.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==we.id||Be.open)return;const t=n.clientY-we.start,e=Math.max(13,innerHeight*.027);if(we.control){if(we.moved||(we.moved=Math.abs(t)>4),we.moved&&we.control==="Power"){const i=ie(we.notch-Math.round(t/e),0,5);k.power!==i&&Ic(i)}we.moved&&we.control==="Brake"&&Er(k,we.brake+t/(4*e))}else pn().drag(n.clientX-we.x,n.clientY-we.y);we.x=n.clientX,we.y=n.clientY};ti.onpointerup=n=>{if((we==null?void 0:we.id)!==n.pointerId)return;const{control:t,moved:e}=we;we=void 0,!e&&t&&!Be.open&&Uo({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[t])};ti.onlostpointercapture=()=>{we=void 0};ti.onpointerleave=()=>{Di.hidden=!0};ti.onwheel=n=>{pn().outside&&(pn().zoom=ie(pn().zoom+n.deltaY*.0012,.51,2.42))};const gx=Do.querySelector("b"),qh=Do.querySelector("kbd"),Uc=kt("forward");Uc.onpointerdown=n=>{Uc.setPointerCapture(n.pointerId),Sn.add("KeyW")};Uc.onlostpointercapture=()=>Sn.delete("KeyW");const _x=kt("turn");function ju(){const{objective:n,key:t,hint:e,metres:i}=dl(),r=k.phase==="done",s=pn(),o=Et.seated&&!Et.busy&&!r&&!Me.manual,a=o&&!k.signalling,c=(!Et.seated||Me.manual)&&!s.busy&&!s.outside&&!r;kt("crew").hidden=!(!s.busy&&!r&&Me.available(k,Et.seated)&&!Me.auto),kt("assign").hidden=!Mn(k),Ie(kt("swap"),Me.manual||k.signalling?"T · Driver":"T · Flagman");const l=kt("aspect");if(l.hidden=!$r(k)||Me.deployed,!l.hidden){const f=ol(k);l.dataset.flag!==f&&(l.dataset.flag=f),Ie(l.querySelector("span"),R_[f])}kt("flags").hidden=!k.signalling||kn(k),kt("park").setAttribute("aria-pressed",String(k.parked)),kt("buffers").setAttribute("aria-pressed",String(Et.buffers)),Ie(kt("buffers"),Et.buffers?"Cab":"Buffers"),Ie(kt("objective"),n),kt("distance").hidden=i===void 0,i!==void 0&&Ie(kt("distance"),i.toFixed(i<10?1:0)+" m"),kt("drive").hidden=!a||Me.auto||["cold","shutdown"].includes(k.phase),kt("instruments").hidden=!o,kt("look").hidden=!a,kt("windows").hidden=!a||Et.external,kt("groundhelp").hidden=kt("walk").hidden=!c;const h=vs(k);kt("inspect").hidden=Me.auto||!c||!h||!s.near(h,k);const u=h??"ladder";if(Ue.waypoint(c&&!Me.auto&&(!Me.manual||Mn(k))&&!s.near(u,k)?s.destination(u,k):void 0),kt("notice").hidden=Io<=0||Et.busy,(!a||Et.external||Math.abs(Et.headX)>1.29)&&(Di.hidden=!0),o){Ie(kt("amount"),Math.round(100*k.brake)+"%"),kt("points").setAttribute("aria-pressed",String(Et.points)),Ie(kt("points"),Et.crossing?"Cab":Et.points?"Frog":fe(k)?"Points J3":"Points J");for(const[f,p]of["left","desk","right"].entries())kt(p).setAttribute("aria-pressed",String(Math.sign(Et.stance)===Et.viewSide(f-1)));Ie(kt("speed"),(Math.abs(k.v)*3.6).toFixed(1)),Ie(kt("limit"),"Max "+Number(zu(k).toFixed(1))+" km/h"),Ie(kt("direction"),k.parked?"PARK":k.dir===1?"REV":"FWD"),kt("power").style.width=k.power*20+"%",kt("brake").style.width=Math.round(100*k.pressure)+"%",kt("leave").hidden=!Et.canLeave(k)||Me.auto,Ie(_x,Et.rear?"Look ahead":"Look back")}Do.disabled=!t,qh.hidden=!t,Ie(gx,e),Ie(qh,t==="LeftWindow"?"A ×2":t.replace("Key",""))}function Zu(n){const t=ie((n-Lc)/1e3,0,.16);if(Lc=n,!Be.open){ao+=t;const e=k.phase,i=k.holds;for(;ao>=vn;)S_(k),Me.update(k,vn)&&(Te.tone(184,.16),rn()),ao-=vn;e!==k.phase&&(k.phase==="done"&&(Et.points=Et.crossing=Et.buffers=!1,Ae(k)||Fe("C · "+(fe(k)?"View departure pair":"View unloading"),7),Te.tone(780,.21)),(k.phase==="shove"||k.phase==="assemble")&&(Fe((fe(k)?"Track 3":"Route W")+" set. Check the signal."),Te.tone(780,.18)),(k.phase==="spot"||k.phase==="neck")&&Fe("Road clear. Gate open."),rn()),i!==k.holds&&Fe("Movement limit reached. Brake applied."),k.phase!=="request"&&k.phase!=="done"&&k.elapsed-pl>1&&rn(),Io-=t,Te.update(k,!1),Ue.update(k),pn().update(t,k,Sn),Ue.worker(k,Me,pn().external),Ue.cabDoor(Et.side(k),Et.doorOpen,Et.headX),ju(),Ue.renderer.render(Ue.scene,Ue.camera),fl.hidden=!0,kt("hud").hidden=!1}requestAnimationFrame(Zu)}mx();Be.open&&(fl.hidden=!0,kt("hud").hidden=!1);requestAnimationFrame(Zu);
