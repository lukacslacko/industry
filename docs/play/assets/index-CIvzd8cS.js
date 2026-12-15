var Fd=Object.defineProperty;var Od=(n,e,t)=>e in n?Fd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ke=(n,e,t)=>Od(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="180",kd=0,Bh=1,Bd=2,xf=1,_f=2,Ei=3,Li=0,xn=1,ai=2,Yi=0,Qr=1,Dc=2,zh=3,Hh=4,zd=5,lr=100,Hd=101,Gd=102,Vd=103,Wd=104,Xd=200,qd=201,Yd=202,Kd=203,Ic=204,Uc=205,jd=206,Jd=207,Zd=208,$d=209,Qd=210,ep=211,tp=212,np=213,ip=214,Nc=0,Fc=1,Oc=2,ro=3,kc=4,Bc=5,zc=6,Hc=7,va=0,rp=1,op=2,Ki=0,sp=1,ap=2,cp=3,lp=4,hp=5,up=6,fp=7,vf=300,oo=301,so=302,Gc=303,Vc=304,Ma=306,Wc=1e3,ur=1001,Xc=1002,Bn=1003,dp=1004,xs=1005,ci=1006,Oa=1007,fr=1008,pi=1009,Mf=1010,yf=1011,Xo=1012,zl=1013,xr=1014,li=1015,ss=1016,Hl=1017,Gl=1018,qo=1020,bf=35902,Sf=35899,wf=1021,Ef=1022,ei=1023,Yo=1026,Ko=1027,Vl=1028,Wl=1029,Tf=1030,Xl=1031,ql=1033,Ks=33776,js=33777,Js=33778,Zs=33779,qc=35840,Yc=35841,Kc=35842,jc=35843,Jc=36196,Zc=37492,$c=37496,Qc=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,ol=37814,sl=37815,al=37816,cl=37817,ll=37818,hl=37819,ul=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,_l=36285,vl=36286,pp=3200,mp=3201,Yl=0,gp=1,Gi="",Pn="srgb",ao="srgb-linear",ca="linear",yt="srgb",Cr=7680,Gh=519,xp=512,_p=513,vp=514,Af=515,Mp=516,yp=517,bp=518,Sp=519,Vh=35044,Wh="300 es",hi=2e3,la=2001;class po{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xh=1234567;const Bo=Math.PI/180,jo=180/Math.PI;function Sr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Kl(n,e){return(n%e+e)%e}function wp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ep(n,e,t){return n!==e?(t-n)/(e-n):0}function zo(n,e,t){return(1-t)*n+t*e}function Tp(n,e,t,i){return zo(n,e,1-Math.exp(-t*i))}function Ap(n,e=1){return e-Math.abs(Kl(n,e*2)-e)}function Rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Lp(n,e){return n+Math.random()*(e-n)}function Dp(n){return n*(.5-Math.random())}function Ip(n){n!==void 0&&(Xh=n);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Up(n){return n*Bo}function Np(n){return n*jo}function Fp(n){return(n&n-1)===0&&n!==0}function Op(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bp(n,e,t,i,r){const o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+i)/2),h=s((e+i)/2),u=o((e-i)/2),f=s((e-i)/2),d=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const dr={DEG2RAD:Bo,RAD2DEG:jo,generateUUID:Sr,clamp:st,euclideanModulo:Kl,mapLinear:wp,inverseLerp:Ep,lerp:zo,damp:Tp,pingpong:Ap,smoothstep:Rp,smootherstep:Cp,randInt:Pp,randFloat:Lp,randFloatSpread:Dp,seededRandom:Ip,degToRad:Up,radToDeg:Np,isPowerOfTwo:Fp,ceilPowerOfTwo:Op,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Bp,normalize:fn,denormalize:Yr};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=o[s+0],d=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,m*v);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const _=a*v;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+x*_,p===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,o,s){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=o[s],f=o[s+1],d=o[s+2],g=o[s+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(o/2),f=c(i/2),d=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(s-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(o+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(o-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(s-r)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*a+r*l-o*c,this._y=r*h+s*c+o*a-i*l,this._z=o*h+s*l+i*c-r*a,this._w=s*h-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*s+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*i),h=2*(a*t-o*r),u=2*(o*i-s*t);return this.x=t+c*l+s*u-a*h,this.y=i+c*h+a*l-o*u,this.z=r+c*u+o*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new I,qh=new wr;class nt{constructor(e,t,i,r,o,s,a,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l)}set(e,t,i,r,o,s,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=r[0],p=r[3],m=r[6],v=r[1],y=r[4],_=r[7],T=r[2],A=r[5],R=r[8];return o[0]=s*x+a*v+c*T,o[3]=s*p+a*y+c*A,o[6]=s*m+a*_+c*R,o[1]=l*x+h*v+u*T,o[4]=l*p+h*y+u*A,o[7]=l*m+h*_+u*R,o[2]=f*x+d*v+g*T,o[5]=f*p+d*y+g*A,o[8]=f*m+d*_+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*a*l-i*o*h+i*a*c+r*o*l-r*s*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*s-a*l,f=a*c-h*o,d=l*o-s*c,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*s)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*o-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(s*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new nt;function Rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zp(){const n=ha("canvas");return n.style.display="block",n}const Yh={};function Jo(n){n in Yh||(Yh[n]=!0,console.warn(n))}function Hp(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Kh=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){const n={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===yt&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===yt&&(r.r=eo(r.r),r.g=eo(r.g),r.b=eo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?ca:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ao]:{primaries:e,whitePoint:i,transfer:ca,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}const dt=Gp();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pr;class Vp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pr===void 0&&(Pr=ha("canvas")),Pr.width=e.width,Pr.height=e.height;const r=Pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ha("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Ri(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wp=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(za(r[s].image)):o.push(za(r[s]))}else o=za(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xp=0;const Ha=new I;class hn extends po{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=ur,r=ur,o=ci,s=fr,a=ei,c=pi,l=hn.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Sr(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wc:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wc:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=vf;hn.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,r=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,_=(d+1)/2,T=(m+1)/2,A=(h+f)/4,R=(u+x)/4,C=(g+p)/4;return y>_&&y>T?y<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(y),r=A/i,o=R/i):_>T?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=A/r,o=C/r):T<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(T),i=R/o,r=C/o),this.set(i,r,o,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qp extends po{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new hn(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new jl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _r extends qp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Cf extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yp extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Kn):Kn.fromBufferAttribute(o,s),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_s.copy(i.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),vs.subVectors(this.max,wo),Lr.subVectors(e.a,wo),Dr.subVectors(e.b,wo),Ir.subVectors(e.c,wo),Ni.subVectors(Dr,Lr),Fi.subVectors(Ir,Dr),Qi.subVectors(Lr,Ir);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-Qi.y,Qi.x,0];return!Ga(t,Lr,Dr,Ir,vs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Lr,Dr,Ir,vs))?!1:(Ms.crossVectors(Ni,Fi),t=[Ms.x,Ms.y,Ms.z],Ga(t,Lr,Dr,Ir,vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vi=[new I,new I,new I,new I,new I,new I,new I,new I],Kn=new I,_s=new Er,Lr=new I,Dr=new I,Ir=new I,Ni=new I,Fi=new I,Qi=new I,wo=new I,vs=new I,Ms=new I,er=new I;function Ga(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){er.fromArray(n,o);const a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),h=i.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Kp=new Er,Eo=new I,Va=new I;class as{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Kp.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);const t=Eo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Eo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(Va)),this.expandByPoint(Eo.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mi=new I,Wa=new I,ys=new I,Oi=new I,Xa=new I,bs=new I,qa=new I;class Pf{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wa.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Wa);const o=e.distanceTo(t)*.5,s=-this.direction.dot(ys),a=Oi.dot(this.direction),c=-Oi.dot(ys),l=Oi.lengthSq(),h=Math.abs(1-s*s);let u,f,d,g;if(h>0)if(u=s*c-a,f=s*a-c,g=o*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,d=u*(u+s*f+2*a)+f*(s*u+f+2*c)+l}else f=o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-s*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(s*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=s>0?-o:o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wa).addScaledVector(ys,f),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(o=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(o=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,o){Xa.subVectors(t,e),bs.subVectors(i,e),qa.crossVectors(Xa,bs);let s=this.direction.dot(qa),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Oi.subVectors(this.origin,e);const c=a*this.direction.dot(bs.crossVectors(Oi,bs));if(c<0)return null;const l=a*this.direction.dot(Xa.cross(Oi));if(l<0||c+l>s)return null;const h=-a*Oi.dot(qa);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class wt{constructor(e,t,i,r,o,s,a,c,l,h,u,f,d,g,x,p){wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l,h,u,f,d,g,x,p)}set(e,t,i,r,o,s,a,c,l,h,u,f,d,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=o,m[5]=s,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ur.setFromMatrixColumn(e,0).length(),o=1/Ur.setFromMatrixColumn(e,1).length(),s=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const f=s*h,d=s*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=s*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=s*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-s*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=s*h,t[9]=x-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){const f=s*h,d=s*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){const f=s*c,d=s*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=s*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=s*c,d=s*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=s*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jp,e,Jp)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ki.crossVectors(i,Rn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ki.crossVectors(i,Rn)),ki.normalize(),Ss.crossVectors(Rn,ki),r[0]=ki.x,r[4]=Ss.x,r[8]=Rn.x,r[1]=ki.y,r[5]=Ss.y,r[9]=Rn.y,r[2]=ki.z,r[6]=Ss.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],y=i[7],_=i[11],T=i[15],A=r[0],R=r[4],C=r[8],S=r[12],b=r[1],D=r[5],k=r[9],G=r[13],j=r[2],V=r[6],Y=r[10],$=r[14],X=r[3],de=r[7],B=r[11],Me=r[15];return o[0]=s*A+a*b+c*j+l*X,o[4]=s*R+a*D+c*V+l*de,o[8]=s*C+a*k+c*Y+l*B,o[12]=s*S+a*G+c*$+l*Me,o[1]=h*A+u*b+f*j+d*X,o[5]=h*R+u*D+f*V+d*de,o[9]=h*C+u*k+f*Y+d*B,o[13]=h*S+u*G+f*$+d*Me,o[2]=g*A+x*b+p*j+m*X,o[6]=g*R+x*D+p*V+m*de,o[10]=g*C+x*k+p*Y+m*B,o[14]=g*S+x*G+p*$+m*Me,o[3]=v*A+y*b+_*j+T*X,o[7]=v*R+y*D+_*V+T*de,o[11]=v*C+y*k+_*Y+T*B,o[15]=v*S+y*G+_*$+T*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*c*u-r*l*u-o*a*f+i*l*f+r*a*d-i*c*d)+x*(+t*c*d-t*l*f+o*s*f-r*s*d+r*l*h-o*c*h)+p*(+t*l*u-t*a*d-o*s*u+i*s*d+o*a*h-i*l*h)+m*(-r*a*h-t*c*u+t*a*f+r*s*u-i*s*f+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=u*p*l-x*f*l+x*c*d-a*p*d-u*c*m+a*f*m,y=g*f*l-h*p*l-g*c*d+s*p*d+h*c*m-s*f*m,_=h*x*l-g*u*l+g*a*d-s*x*d-h*a*m+s*u*m,T=g*u*c-h*x*c-g*a*f+s*x*f+h*a*p-s*u*p,A=t*v+i*y+r*_+o*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=v*R,e[1]=(x*f*o-u*p*o-x*r*d+i*p*d+u*r*m-i*f*m)*R,e[2]=(a*p*o-x*c*o+x*r*l-i*p*l-a*r*m+i*c*m)*R,e[3]=(u*c*o-a*f*o-u*r*l+i*f*l+a*r*d-i*c*d)*R,e[4]=y*R,e[5]=(h*p*o-g*f*o+g*r*d-t*p*d-h*r*m+t*f*m)*R,e[6]=(g*c*o-s*p*o-g*r*l+t*p*l+s*r*m-t*c*m)*R,e[7]=(s*f*o-h*c*o+h*r*l-t*f*l-s*r*d+t*c*d)*R,e[8]=_*R,e[9]=(g*u*o-h*x*o-g*i*d+t*x*d+h*i*m-t*u*m)*R,e[10]=(s*x*o-g*a*o+g*i*l-t*x*l-s*i*m+t*a*m)*R,e[11]=(h*a*o-s*u*o-h*i*l+t*u*l+s*i*d-t*a*d)*R,e[12]=T*R,e[13]=(h*x*r-g*u*r+g*i*f-t*x*f-h*i*p+t*u*p)*R,e[14]=(g*a*r-s*x*r-g*i*c+t*x*c+s*i*p-t*a*p)*R,e[15]=(s*u*r-h*a*r+h*i*c-t*u*c-s*i*f+t*a*f)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,h=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*s,0,l*c-r*a,h*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,h=s+s,u=a+a,f=o*l,d=o*h,g=o*u,x=s*h,p=s*u,m=a*u,v=c*l,y=c*h,_=c*u,T=i.x,A=i.y,R=i.z;return r[0]=(1-(x+m))*T,r[1]=(d+_)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(d-_)*A,r[5]=(1-(f+m))*A,r[6]=(p+v)*A,r[7]=0,r[8]=(g+y)*R,r[9]=(p-v)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=Ur.set(r[0],r[1],r[2]).length();const s=Ur.set(r[4],r[5],r[6]).length(),a=Ur.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);const l=1/o,h=1/s,u=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=hi,c=!1){const l=this.elements,h=2*o/(t-e),u=2*o/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let g,x;if(c)g=o/(s-o),x=s*o/(s-o);else if(a===hi)g=-(s+o)/(s-o),x=-2*s*o/(s-o);else if(a===la)g=-s/(s-o),x=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=hi,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,x;if(c)g=1/(s-o),x=s/(s-o);else if(a===hi)g=-2/(s-o),x=-(s+o)/(s-o);else if(a===la)g=-1/(s-o),x=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ur=new I,jn=new wt,jp=new I(0,0,0),Jp=new I(1,1,1),ki=new I,Ss=new I,Rn=new I,Jh=new wt,Zh=new wr;class Yn{constructor(e=0,t=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zp=0;const $h=new I,Nr=new wr,yi=new wt,ws=new I,To=new I,$p=new I,Qp=new wr,Qh=new I(1,0,0),eu=new I(0,1,0),tu=new I(0,0,1),nu={type:"added"},e0={type:"removed"},Fr={type:"childadded",child:null},Ya={type:"childremoved",child:null};class jt extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new I,t=new Yn,i=new wr,r=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new nt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(eu,e)}rotateZ(e){return this.rotateOnAxis(tu,e)}translateOnAxis(e,t){return $h.copy(e).applyQuaternion(this.quaternion),this.position.add($h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(eu,e)}translateZ(e){return this.translateOnAxis(tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ws.copy(e):ws.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(To,ws,this.up):yi.lookAt(ws,To,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Nr.setFromRotationMatrix(yi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){const a=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),d=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}jt.DEFAULT_UP=new I(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new I,bi=new I,Ka=new I,Si=new I,Or=new I,kr=new I,iu=new I,ja=new I,Ja=new I,Za=new I,$a=new bt,Qa=new bt,ec=new bt;class Qn{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Jn.subVectors(r,t),bi.subVectors(i,t),Ka.subVectors(e,t);const s=Jn.dot(Jn),a=Jn.dot(bi),c=Jn.dot(Ka),l=bi.dot(bi),h=bi.dot(Ka),u=s*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(s*h-a*c)*f;return o.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,r,o,s,a,c){return this.getBarycoord(e,t,i,r,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Si.x),c.addScaledVector(s,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(e,t,i,r,o,s){return $a.setScalar(0),Qa.setScalar(0),ec.setScalar(0),$a.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,i),ec.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector($a,o.x),s.addScaledVector(Qa,o.y),s.addScaledVector(ec,o.z),s}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),bi.subVectors(e,t),Jn.cross(bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let s,a;Or.subVectors(r,i),kr.subVectors(o,i),ja.subVectors(e,i);const c=Or.dot(ja),l=kr.dot(ja);if(c<=0&&l<=0)return t.copy(i);Ja.subVectors(e,r);const h=Or.dot(Ja),u=kr.dot(Ja);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(Or,s);Za.subVectors(e,o);const d=Or.dot(Za),g=kr.dot(Za);if(g>=0&&d<=g)return t.copy(o);const x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(kr,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return iu.subVectors(o,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(iu,a);const m=1/(p+x+f);return s=x*m,a=f*m,t.copy(i).addScaledVector(Or,s).addScaledVector(kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=Kl(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=tc(s,o,e+1/3),this.g=tc(s,o,e),this.b=tc(s,o,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const i=Lf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return dt.workingToColorSpace(an.copy(this),e),Math.round(st(an.r*255,0,255))*65536+Math.round(st(an.g*255,0,255))*256+Math.round(st(an.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(an.copy(this),t);const i=an.r,r=an.g,o=an.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let c,l;const h=(a+s)/2;if(a===s)c=0,l=0;else{const u=s-a;switch(l=h<=.5?u/(s+a):u/(2-s-a),s){case i:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-i)/u+2;break;case o:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Pn){dt.workingToColorSpace(an.copy(this),e);const t=an.r,i=an.g,r=an.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Es);const i=zo(Bi.h,Es.h,t),r=zo(Bi.s,Es.s,t),o=zo(Bi.l,Es.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new ot;ot.NAMES=Lf;let t0=0;class mo extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Qr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Uc,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ic&&(i.blendSrc=this.blendSrc),this.blendDst!==Uc&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const c=o[a];delete c.metadata,s.push(c)}return s}if(t){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class En extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new I,Ts=new fe;let n0=0;class ni{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yr(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yr(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yr(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),r=fn(r,this.array),o=fn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vh&&(e.usage=this.usage),e}}class Df extends ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class If extends ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends ni{constructor(e,t,i){super(new Float32Array(e),t,i)}}let i0=0;const Wn=new wt,nc=new jt,Br=new I,Cn=new Er,Ao=new Er,$t=new I;class vn extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?If:Df)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new nt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return nc.lookAt(e),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){const a=t[o];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Cn.min,Ao.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,Ao.max),Cn.expandByPoint($t)):(Cn.expandByPoint(Ao.min),Cn.expandByPoint(Ao.max))}Cn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)$t.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared($t));if(t)for(let o=0,s=t.length;o<s;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)$t.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(e,l),$t.add(Br)),r=Math.max(r,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new fe,d=new fe,g=new fe,x=new I,p=new I;function m(C,S,b){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(o,C),d.fromBufferAttribute(o,S),g.fromBufferAttribute(o,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(D),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[C].add(x),a[S].add(x),a[b].add(x),c[C].add(p),c[S].add(p),c[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,S=v.length;C<S;++C){const b=v[C],D=b.start,k=b.count;for(let G=D,j=D+k;G<j;G+=3)m(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const y=new I,_=new I,T=new I,A=new I;function R(C){T.fromBufferAttribute(r,C),A.copy(T);const S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);const D=_.dot(c[C])<0?-1:1;s.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,S=v.length;C<S;++C){const b=v[C],D=b.start,k=b.count;for(let G=D,j=D+k;G<j;G+=3)R(e.getX(G+0)),R(e.getX(G+1)),R(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new I,o=new I,s=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new ni(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const o=e.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,h=s.length;l<h;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new wt,tr=new Pf,As=new as,ou=new I,Rs=new I,Cs=new I,Ps=new I,ic=new I,Ls=new I,su=new I,Ds=new I;class At extends jt{constructor(e=new vn,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){Ls.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(ic.fromBufferAttribute(u,e),s?Ls.addScaledVector(ic,h):Ls.addScaledVector(ic.sub(t),h))}t.add(Ls)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(o),tr.copy(e.ray).recast(e.near),!(As.containsPoint(tr.origin)===!1&&(tr.intersectSphere(As,ou)===null||tr.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(ru.copy(o).invert(),tr.copy(e.ray).applyMatrix4(ru),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r;const o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=s[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){const A=a.getX(_),R=a.getX(_+1),C=a.getX(_+2);r=Is(this,m,e,i,l,h,u,A,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);r=Is(this,s,e,i,l,h,u,v,y,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){const p=f[g],m=s[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,T=y;_<T;_+=3){const A=_,R=_+1,C=_+2;r=Is(this,m,e,i,l,h,u,A,R,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){const v=p,y=p+1,_=p+2;r=Is(this,s,e,i,l,h,u,v,y,_),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function r0(n,e,t,i,r,o,s,a){let c;if(e.side===xn?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,e.side===Li,a),c===null)return null;Ds.copy(a),Ds.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ds);return l<t.near||l>t.far?null:{distance:l,point:Ds.clone(),object:n}}function Is(n,e,t,i,r,o,s,a,c,l){n.getVertexPosition(a,Rs),n.getVertexPosition(c,Cs),n.getVertexPosition(l,Ps);const h=r0(n,e,t,i,Rs,Cs,Ps,su);if(h){const u=new I;Qn.getBarycoord(su,Rs,Cs,Ps,u),r&&(h.uv=Qn.getInterpolatedAttribute(r,a,c,l,u,new fe)),o&&(h.uv1=Qn.getInterpolatedAttribute(o,a,c,l,u,new fe)),s&&(h.normal=Qn.getInterpolatedAttribute(s,a,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Qn.getNormal(Rs,Cs,Ps,f.normal),h.face=f,h.barycoord=u}return h}class Ui extends vn{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(x,p,m,v,y,_,T,A,R,C,S){const b=_/R,D=T/C,k=_/2,G=T/2,j=A/2,V=R+1,Y=C+1;let $=0,X=0;const de=new I;for(let B=0;B<Y;B++){const Me=B*D-G;for(let Ve=0;Ve<V;Ve++){const et=Ve*b-k;de[x]=et*v,de[p]=Me*y,de[m]=j,l.push(de.x,de.y,de.z),de[x]=0,de[p]=0,de[m]=A>0?1:-1,h.push(de.x,de.y,de.z),u.push(Ve/R),u.push(1-B/C),$+=1}}for(let B=0;B<C;B++)for(let Me=0;Me<R;Me++){const Ve=f+Me+V*B,et=f+Me+V*(B+1),ht=f+(Me+1)+V*(B+1),it=f+(Me+1)+V*B;c.push(Ve,et,it),c.push(et,ht,it),X+=6}a.addGroup(d,X,S),d+=X,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function co(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function dn(n){const e={};for(let t=0;t<n.length;t++){const i=co(n[t]);for(const r in i)e[r]=i[r]}return e}function o0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Uf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const s0={clone:co,merge:dn};var a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Di extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Nf extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new I,au=new fe,cu=new fe;class Dn extends Nf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=jo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,au,cu),t.subVectors(cu,au)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zr=-90,Hr=1;class l0 extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(zr,Hr,e,t);r.layers=this.layers,this.add(r);const o=new Dn(zr,Hr,e,t);o.layers=this.layers,this.add(o);const s=new Dn(zr,Hr,e,t);s.layers=this.layers,this.add(s);const a=new Dn(zr,Hr,e,t);a.layers=this.layers,this.add(a);const c=new Dn(zr,Hr,e,t);c.layers=this.layers,this.add(c);const l=new Dn(zr,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,c]=t;for(const l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ff extends hn{constructor(e=[],t=oo,i,r,o,s,a,c,l,h){super(e,t,i,r,o,s,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h0 extends _r{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ff(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),o=new Di({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Yi});o.uniforms.tEquirect.value=t;const s=new At(r,o),a=t.minFilter;return t.minFilter===fr&&(t.minFilter=ci),new l0(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}}class ui extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Zl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new Zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class f0 extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class d0 extends hn{constructor(e=null,t=1,i=1,r,o,s,a,c,l=Bn,h=Bn,u,f){super(null,s,a,c,l,h,r,o,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lu extends ni{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gr=new wt,hu=new wt,Us=[],uu=new Er,p0=new wt,Ro=new At,Co=new as;class Of extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,p0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Er),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),uu.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(uu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Gr),Co.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Gr),hu.multiplyMatrices(i,Gr),Ro.matrixWorld=hu,Ro.raycast(e,Us);for(let s=0,a=Us.length;s<a;s++){const c=Us[s];c.instanceId=o,c.object=this,t.push(c)}Us.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new d0(new Float32Array(r*this.count),r,this.count,Vl,li));const o=this.morphTexture.source.data.data;let s=0;for(let l=0;l<i.length;l++)s+=i[l];const a=this.geometry.morphTargetsRelative?1:1-s,c=r*e;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oc=new I,m0=new I,g0=new nt;class or{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=oc.subVectors(i,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||g0.getNormalMatrix(e),r=this.coplanarPoint(oc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new as,x0=new fe(.5,.5),Ns=new I;class $l{constructor(e=new or,t=new or,i=new or,r=new or,o=new or,s=new or){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],c=o[2],l=o[3],h=o[4],u=o[5],f=o[6],d=o[7],g=o[8],x=o[9],p=o[10],m=o[11],v=o[12],y=o[13],_=o[14],T=o[15];if(r[0].setComponents(l-s,d-h,m-g,T-v).normalize(),r[1].setComponents(l+s,d+h,m+g,T+v).normalize(),r[2].setComponents(l+a,d+u,m+x,T+y).normalize(),r[3].setComponents(l-a,d-u,m-x,T-y).normalize(),i)r[4].setComponents(c,f,p,_).normalize(),r[5].setComponents(l-c,d-f,m-p,T-_).normalize();else if(r[4].setComponents(l-c,d-f,m-p,T-_).normalize(),t===hi)r[5].setComponents(l+c,d+f,m+p,T+_).normalize();else if(t===la)r[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const t=x0.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ns.x=r.normal.x>0?e.max.x:e.min.x,Ns.y=r.normal.y>0?e.max.y:e.min.y,Ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _0 extends hn{constructor(e,t,i,r,o,s,a,c,l){super(e,t,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kf extends hn{constructor(e,t,i=xr,r,o,s,a=Bn,c=Bn,l,h=Yo,u=1){if(h!==Yo&&h!==Ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,o,s,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bf extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tr extends vn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],s=[],a=[],c=[],l=new I,h=new fe;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),s.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vr extends vn{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),o=Math.floor(o);const h=[],u=[],f=[],d=[];let g=0;const x=[],p=i/2;let m=0;v(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(d,2));function v(){const _=new I,T=new I;let A=0;const R=(t-e)/i;for(let C=0;C<=o;C++){const S=[],b=C/o,D=b*(t-e)+e;for(let k=0;k<=r;k++){const G=k/r,j=G*c+a,V=Math.sin(j),Y=Math.cos(j);T.x=D*V,T.y=-b*i+p,T.z=D*Y,u.push(T.x,T.y,T.z),_.set(V,R,Y).normalize(),f.push(_.x,_.y,_.z),d.push(G,1-b),S.push(g++)}x.push(S)}for(let C=0;C<r;C++)for(let S=0;S<o;S++){const b=x[S][C],D=x[S+1][C],k=x[S+1][C+1],G=x[S][C+1];(e>0||S!==0)&&(h.push(b,D,G),A+=3),(t>0||S!==o-1)&&(h.push(D,k,G),A+=3)}l.addGroup(m,A,0),m+=A}function y(_){const T=g,A=new fe,R=new I;let C=0;const S=_===!0?e:t,b=_===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),g++;const D=g;for(let k=0;k<=r;k++){const j=k/r*c+a,V=Math.cos(j),Y=Math.sin(j);R.x=S*Y,R.y=p*b,R.z=S*V,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=V*.5+.5,A.y=Y*.5*b+.5,d.push(A.x,A.y),g++}for(let k=0;k<r;k++){const G=T+k,j=D+k;_===!0?h.push(j,j+1,G):h.push(j+1,j,G),C+=3}l.addGroup(m,C,_===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ql extends vn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const o=[],s=[];a(r),l(i),h(),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(o.slice(),3)),this.setAttribute("uv",new vt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new I,_=new I,T=new I;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],_),d(t[A+2],T),c(y,_,T,v)}function c(v,y,_,T){const A=T+1,R=[];for(let C=0;C<=A;C++){R[C]=[];const S=v.clone().lerp(_,C/A),b=y.clone().lerp(_,C/A),D=A-C;for(let k=0;k<=D;k++)k===0&&C===A?R[C][k]=S:R[C][k]=S.clone().lerp(b,k/D)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const b=Math.floor(S/2);S%2===0?(f(R[C][b+1]),f(R[C+1][b]),f(R[C][b])):(f(R[C][b+1]),f(R[C+1][b+1]),f(R[C+1][b]))}}function l(v){const y=new I;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(v),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function h(){const v=new I;for(let y=0;y<o.length;y+=3){v.x=o[y+0],v.y=o[y+1],v.z=o[y+2];const _=p(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;s.push(_,1-T)}g(),u()}function u(){for(let v=0;v<s.length;v+=6){const y=s[v+0],_=s[v+2],T=s[v+4],A=Math.max(y,_,T),R=Math.min(y,_,T);A>.9&&R<.1&&(y<.2&&(s[v+0]+=1),_<.2&&(s[v+2]+=1),T<.2&&(s[v+4]+=1))}}function f(v){o.push(v.x,v.y,v.z)}function d(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){const v=new I,y=new I,_=new I,T=new I,A=new fe,R=new fe,C=new fe;for(let S=0,b=0;S<o.length;S+=9,b+=6){v.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),A.set(s[b+0],s[b+1]),R.set(s[b+2],s[b+3]),C.set(s[b+4],s[b+5]),T.copy(v).add(y).add(_).divideScalar(3);const D=p(T);x(A,b+0,v,D),x(R,b+2,y,D),x(C,b+4,_,D)}}function x(v,y,_,T){T<0&&v.x===1&&(s[y]=v.x-1),_.x===0&&_.z===0&&(s[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ql(e.vertices,e.indices,e.radius,e.details)}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const o=i.length;let s;t?s=t:s=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-s,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(o-1);const h=i[r],f=i[r+1]-h,d=(s-h)/f;return(r+d)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const s=this.getPoint(r),a=this.getPoint(o),c=t||(s.isVector2?new fe:new I);return c.copy(a).sub(s).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],o=[],s=[],a=new I,c=new wt;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new I)}o[0]=new I,s[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(st(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,g))}s[d].crossVectors(r[d],o[d])}if(t===!0){let d=Math.acos(st(o[0].dot(o[e]),-1,1));d/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let g=1;g<=e;g++)o[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),s[g].crossVectors(r[g],o[g])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class eh extends xi{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new fe){const i=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);const a=this.aStartAngle+e*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class v0 extends eh{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let n=0,e=0,t=0,i=0;function r(o,s,a,c){n=o,e=a,t=-3*o+3*s-2*a-c,i=2*o-2*s+a+c}return{initCatmullRom:function(o,s,a,c,l){r(s,a,l*(a-o),l*(c-s))},initNonuniformCatmullRom:function(o,s,a,c,l,h,u){let f=(s-o)/l-(a-o)/(l+h)+(a-s)/h,d=(a-s)/h-(c-s)/(h+u)+(c-a)/u;f*=h,d*=h,r(s,a,f,d)},calc:function(o){const s=o*o,a=s*o;return n+e*o+t*s+i*a}}}const Fs=new I,sc=new th,ac=new th,cc=new th;class M0 extends xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e;let a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%o]:(Fs.subVectors(r[0],r[1]).add(r[0]),l=Fs);const u=r[a%o],f=r[(a+1)%o];if(this.closed||a+2<o?h=r[(a+2)%o]:(Fs.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=Fs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),sc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,p),ac.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,p),cc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ac.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),cc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(sc.calc(c),ac.calc(c),cc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fu(n,e,t,i,r){const o=(i-e)*.5,s=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+o+s)*c+(-3*t+3*i-2*o-s)*a+o*n+t}function y0(n,e){const t=1-n;return t*t*e}function b0(n,e){return 2*(1-n)*n*e}function S0(n,e){return n*n*e}function Ho(n,e,t,i){return y0(n,e)+b0(n,t)+S0(n,i)}function w0(n,e){const t=1-n;return t*t*t*e}function E0(n,e){const t=1-n;return 3*t*t*n*e}function T0(n,e){return 3*(1-n)*n*n*e}function A0(n,e){return n*n*n*e}function Go(n,e,t,i,r){return w0(n,e)+E0(n,t)+T0(n,i)+A0(n,r)}class zf extends xi{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){const i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Go(e,r.x,o.x,s.x,a.x),Go(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class R0 extends xi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Go(e,r.x,o.x,s.x,a.x),Go(e,r.y,o.y,s.y,a.y),Go(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hf extends xi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C0 extends xi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends xi{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){const i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Ho(e,r.x,o.x,s.x),Ho(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends xi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Ho(e,r.x,o.x,s.x),Ho(e,r.y,o.y,s.y),Ho(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wf extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(fu(a,c.x,l.x,h.x,u.x),fu(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new fe().fromArray(r))}return this}}var Ml=Object.freeze({__proto__:null,ArcCurve:v0,CatmullRomCurve3:M0,CubicBezierCurve:zf,CubicBezierCurve3:R0,EllipseCurve:eh,LineCurve:Hf,LineCurve3:C0,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:Vf,SplineCurve:Wf});class P0 extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const s=r[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const s=o[r],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ml[r.type]().fromJSON(r))}return this}}class du extends P0{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Hf(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const o=new Gf(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,s){const a=new zf(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Wf(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,s){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,o,s),this}absarc(e,t,i,r,o,s){return this.absellipse(e,t,i,i,r,o,s),this}ellipse(e,t,i,r,o,s,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,o,s,a,c),this}absellipse(e,t,i,r,o,s,a,c){const l=new eh(e,t,i,r,o,s,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ya extends du{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new du().fromJSON(r))}return this}}function L0(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let o=Xf(n,0,r,t,!0);const s=[];if(!o||o.next===o.prev)return s;let a,c,l;if(i&&(o=F0(n,e,o,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zo(o,s,t,a,c,l,0),s}function Xf(n,e,t,i,r){let o;if(r===Y0(n,e,t,i)>0)for(let s=e;s<t;s+=i)o=pu(s/i|0,n[s],n[s+1],o);else for(let s=t-i;s>=e;s-=i)o=pu(s/i|0,n[s],n[s+1],o);return o&&lo(o,o.next)&&(Qo(o),o=o.next),o}function Mr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(lo(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Zo(n,e,t,i,r,o,s){if(!n)return;!s&&o&&H0(n,i,r,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?I0(n,i,r,o):D0(n)){e.push(c.i,n.i,l.i),Qo(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=U0(Mr(n),e),Zo(n,e,t,i,r,o,2)):s===2&&N0(n,e,t,i,r,o):Zo(Mr(n),e,t,i,r,o,1);break}}}function D0(n){const e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;const r=e.x,o=t.x,s=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,o,s),u=Math.min(a,c,l),f=Math.max(r,o,s),d=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Uo(r,a,o,c,s,l,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function I0(n,e,t,i){const r=n.prev,o=n,s=n.next;if(Ht(r,o,s)>=0)return!1;const a=r.x,c=o.x,l=s.x,h=r.y,u=o.y,f=s.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),m=yl(d,g,e,t,i),v=yl(x,p,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==s&&Uo(a,h,c,u,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==r&&_!==s&&Uo(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==r&&y!==s&&Uo(a,h,c,u,l,f,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==r&&_!==s&&Uo(a,h,c,u,l,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function U0(n,e){let t=n;do{const i=t.prev,r=t.next.next;!lo(i,r)&&Yf(i,t,t.next,r)&&$o(i,r)&&$o(r,i)&&(e.push(i.i,t.i,r.i),Qo(t),Qo(t.next),t=n=r),t=t.next}while(t!==n);return Mr(t)}function N0(n,e,t,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&W0(s,a)){let c=Kf(s,a);s=Mr(s,s.next),c=Mr(c,c.next),Zo(s,e,t,i,r,o,0),Zo(c,e,t,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function F0(n,e,t,i){const r=[];for(let o=0,s=e.length;o<s;o++){const a=e[o]*i,c=o<s-1?e[o+1]*i:n.length,l=Xf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(V0(l))}r.sort(O0);for(let o=0;o<r.length;o++)t=k0(r[o],t);return t}function O0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function k0(n,e){const t=B0(n,e);if(!t)return e;const i=Kf(t,n);return Mr(i,i.next),Mr(t,t.next)}function B0(n,e){let t=e;const i=n.x,r=n.y;let o=-1/0,s;if(lo(n,t))return t;do{if(lo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>o&&(o=u,s=t.x<t.next.x?t:t.next,u===i))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&qf(r<l?i:o,r,c,l,r<l?o:i,r,t.x,t.y)){const u=Math.abs(r-t.y)/(i-t.x);$o(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&z0(s,t)))&&(s=t,h=u)}t=t.next}while(t!==a);return s}function z0(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function H0(n,e,t,i){let r=n;do r.z===0&&(r.z=yl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,G0(r)}function G0(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let l=0;l<t&&(a++,s=s.nextZ,!!s);l++);let c=t;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,c--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,t*=2}while(e>1);return n}function yl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function V0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qf(n,e,t,i,r,o,s,a){return(r-s)*(e-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(r-s)*(i-a)}function Uo(n,e,t,i,r,o,s,a){return!(n===s&&e===a)&&qf(n,e,t,i,r,o,s,a)}function W0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X0(n,e)&&($o(n,e)&&$o(e,n)&&q0(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||lo(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function lo(n,e){return n.x===e.x&&n.y===e.y}function Yf(n,e,t,i){const r=ks(Ht(n,e,t)),o=ks(Ht(n,e,i)),s=ks(Ht(t,i,n)),a=ks(Ht(t,i,e));return!!(r!==o&&s!==a||r===0&&Os(n,t,e)||o===0&&Os(n,i,e)||s===0&&Os(t,n,i)||a===0&&Os(t,e,i))}function Os(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ks(n){return n>0?1:n<0?-1:0}function X0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $o(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function q0(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Kf(n,e){const t=bl(n.i,n.x,n.y),i=bl(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function pu(n,e,t,i){const r=bl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(n,e,t,i){let r=0;for(let o=e,s=t-i;o<t;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}class K0{static triangulate(e,t,i=2){return L0(e,t,i)}}class Jr{static area(e){const t=e.length;let i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return Jr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],o=[];mu(e),gu(i,e);let s=e.length;t.forEach(mu);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,gu(i,t[c]);const a=K0.triangulate(i,r);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function mu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class cs extends vn{constructor(e=new ya([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];s(l)}this.setAttribute("position",new vt(r,3)),this.setAttribute("uv",new vt(o,2)),this.computeVertexNormals();function s(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:j0;let y,_=!1,T,A,R,C;m&&(y=m.getSpacedPoints(h),_=!0,f=!1,T=m.computeFrenetFrames(h,!1),A=new I,R=new I,C=new I),f||(p=0,d=0,g=0,x=0);const S=a.extractPoints(l);let b=S.shape;const D=S.holes;if(!Jr.isClockWise(b)){b=b.reverse();for(let re=0,Q=D.length;re<Q;re++){const Z=D[re];Jr.isClockWise(Z)&&(D[re]=Z.reverse())}}function G(re){const Z=10000000000000001e-36;let J=re[0];for(let pe=1;pe<=re.length;pe++){const oe=pe%re.length,me=re[oe],Ze=me.x-J.x,Je=me.y-J.y,E=Ze*Ze+Je*Je,M=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(J.x),Math.abs(J.y)),O=Z*M*M;if(E<=O){re.splice(oe,1),pe--;continue}J=me}}G(b),D.forEach(G);const j=D.length,V=b;for(let re=0;re<j;re++){const Q=D[re];b=b.concat(Q)}function Y(re,Q,Z){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Q,Z)}const $=b.length;function X(re,Q,Z){let J,pe,oe;const me=re.x-Q.x,Ze=re.y-Q.y,Je=Z.x-re.x,E=Z.y-re.y,M=me*me+Ze*Ze,O=me*E-Ze*Je;if(Math.abs(O)>Number.EPSILON){const W=Math.sqrt(M),ie=Math.sqrt(Je*Je+E*E),q=Q.x-Ze/W,Ne=Q.y+me/W,ue=Z.x-E/ie,De=Z.y+Je/ie,Ie=((ue-q)*E-(De-Ne)*Je)/(me*E-Ze*Je);J=q+me*Ie-re.x,pe=Ne+Ze*Ie-re.y;const se=J*J+pe*pe;if(se<=2)return new fe(J,pe);oe=Math.sqrt(se/2)}else{let W=!1;me>Number.EPSILON?Je>Number.EPSILON&&(W=!0):me<-Number.EPSILON?Je<-Number.EPSILON&&(W=!0):Math.sign(Ze)===Math.sign(E)&&(W=!0),W?(J=-Ze,pe=me,oe=Math.sqrt(M)):(J=me,pe=Ze,oe=Math.sqrt(M/2))}return new fe(J/oe,pe/oe)}const de=[];for(let re=0,Q=V.length,Z=Q-1,J=re+1;re<Q;re++,Z++,J++)Z===Q&&(Z=0),J===Q&&(J=0),de[re]=X(V[re],V[Z],V[J]);const B=[];let Me,Ve=de.concat();for(let re=0,Q=j;re<Q;re++){const Z=D[re];Me=[];for(let J=0,pe=Z.length,oe=pe-1,me=J+1;J<pe;J++,oe++,me++)oe===pe&&(oe=0),me===pe&&(me=0),Me[J]=X(Z[J],Z[oe],Z[me]);B.push(Me),Ve=Ve.concat(Me)}let et;if(p===0)et=Jr.triangulateShape(V,D);else{const re=[],Q=[];for(let Z=0;Z<p;Z++){const J=Z/p,pe=d*Math.cos(J*Math.PI/2),oe=g*Math.sin(J*Math.PI/2)+x;for(let me=0,Ze=V.length;me<Ze;me++){const Je=Y(V[me],de[me],oe);Fe(Je.x,Je.y,-pe),J===0&&re.push(Je)}for(let me=0,Ze=j;me<Ze;me++){const Je=D[me];Me=B[me];const E=[];for(let M=0,O=Je.length;M<O;M++){const W=Y(Je[M],Me[M],oe);Fe(W.x,W.y,-pe),J===0&&E.push(W)}J===0&&Q.push(E)}}et=Jr.triangulateShape(re,Q)}const ht=et.length,it=g+x;for(let re=0;re<$;re++){const Q=f?Y(b[re],Ve[re],it):b[re];_?(R.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),C.copy(y[0]).add(R).add(A),Fe(C.x,C.y,C.z)):Fe(Q.x,Q.y,0)}for(let re=1;re<=h;re++)for(let Q=0;Q<$;Q++){const Z=f?Y(b[Q],Ve[Q],it):b[Q];_?(R.copy(T.normals[re]).multiplyScalar(Z.x),A.copy(T.binormals[re]).multiplyScalar(Z.y),C.copy(y[re]).add(R).add(A),Fe(C.x,C.y,C.z)):Fe(Z.x,Z.y,u/h*re)}for(let re=p-1;re>=0;re--){const Q=re/p,Z=d*Math.cos(Q*Math.PI/2),J=g*Math.sin(Q*Math.PI/2)+x;for(let pe=0,oe=V.length;pe<oe;pe++){const me=Y(V[pe],de[pe],J);Fe(me.x,me.y,u+Z)}for(let pe=0,oe=D.length;pe<oe;pe++){const me=D[pe];Me=B[pe];for(let Ze=0,Je=me.length;Ze<Je;Ze++){const E=Y(me[Ze],Me[Ze],J);_?Fe(E.x,E.y+y[h-1].y,y[h-1].x+Z):Fe(E.x,E.y,u+Z)}}}K(),te();function K(){const re=r.length/3;if(f){let Q=0,Z=$*Q;for(let J=0;J<ht;J++){const pe=et[J];Re(pe[2]+Z,pe[1]+Z,pe[0]+Z)}Q=h+p*2,Z=$*Q;for(let J=0;J<ht;J++){const pe=et[J];Re(pe[0]+Z,pe[1]+Z,pe[2]+Z)}}else{for(let Q=0;Q<ht;Q++){const Z=et[Q];Re(Z[2],Z[1],Z[0])}for(let Q=0;Q<ht;Q++){const Z=et[Q];Re(Z[0]+$*h,Z[1]+$*h,Z[2]+$*h)}}i.addGroup(re,r.length/3-re,0)}function te(){const re=r.length/3;let Q=0;ye(V,Q),Q+=V.length;for(let Z=0,J=D.length;Z<J;Z++){const pe=D[Z];ye(pe,Q),Q+=pe.length}i.addGroup(re,r.length/3-re,1)}function ye(re,Q){let Z=re.length;for(;--Z>=0;){const J=Z;let pe=Z-1;pe<0&&(pe=re.length-1);for(let oe=0,me=h+p*2;oe<me;oe++){const Ze=$*oe,Je=$*(oe+1),E=Q+J+Ze,M=Q+pe+Ze,O=Q+pe+Je,W=Q+J+Je;at(E,M,O,W)}}}function Fe(re,Q,Z){c.push(re),c.push(Q),c.push(Z)}function Re(re,Q,Z){Pt(re),Pt(Q),Pt(Z);const J=r.length/3,pe=v.generateTopUV(i,r,J-3,J-2,J-1);P(pe[0]),P(pe[1]),P(pe[2])}function at(re,Q,Z,J){Pt(re),Pt(Q),Pt(J),Pt(Q),Pt(Z),Pt(J);const pe=r.length/3,oe=v.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);P(oe[0]),P(oe[1]),P(oe[3]),P(oe[1]),P(oe[2]),P(oe[3])}function Pt(re){r.push(c[re*3+0]),r.push(c[re*3+1]),r.push(c[re*3+2])}function P(re){o.push(re.x),o.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return J0(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,s=e.shapes.length;o<s;o++){const a=t[e.shapes[o]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ml[r.type]().fromJSON(r)),new cs(i,e.options)}}const j0={generateTopUV:function(n,e,t,i,r){const o=e[t*3],s=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new fe(o,s),new fe(a,c),new fe(l,h)]},generateSideWallUV:function(n,e,t,i,r,o){const s=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],x=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(a-h)<Math.abs(s-l)?[new fe(s,1-c),new fe(l,1-u),new fe(f,1-g),new fe(x,1-m)]:[new fe(a,1-c),new fe(h,1-u),new fe(d,1-g),new fe(p,1-m)]}};function J0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class nh extends Ql{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nh(e.radius,e.detail)}}class ls extends vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const v=m*f-s;for(let y=0;y<l;y++){const _=y*u-o;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const y=v+l*m,_=v+l*(m+1),T=v+1+l*(m+1),A=v+1+l*m;d.push(y,_,A),d.push(_,T,A)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class ih extends vn{constructor(e=.5,t=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/r,d=new I,g=new fe;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){const m=o+p/i*s;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){const p=x*(i+1);for(let m=0;m<i;m++){const v=m+p,y=v,_=v+i+1,T=v+i+2,A=v+1;a.push(y,_,A),a.push(_,T,A)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ih(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ba extends vn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){const v=[],y=m/i;let _=0;m===0&&s===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){const A=T/t;u.x=-e*Math.cos(r+A*o)*Math.sin(s+y*a),u.y=e*Math.cos(s+y*a),u.z=e*Math.sin(r+A*o)*Math.sin(s+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(A+_,1-y),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){const y=h[m][v+1],_=h[m][v],T=h[m+1][v],A=h[m+1][v+1];(m!==0||s>0)&&d.push(y,_,A),(m!==i-1||c<Math.PI)&&d.push(_,T,A)}this.setIndex(d),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rh extends vn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const x=g/r*o,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const x=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,v=(r+1)*d+g;s.push(x,p,v),s.push(p,m,v)}this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Z0 extends mo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class go extends mo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $0 extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Q0 extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class oh extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class em extends oh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const lc=new wt,xu=new I,_u=new I;class jf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $l,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(xu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const vu=new wt,Po=new I,hc=new I;class tm extends jf{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),hc.copy(i.position),hc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(hc),i.updateMatrixWorld(),r.makeTranslation(-Po.x,-Po.y,-Po.z),vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu,i.coordinateSystem,i.reversedDepth)}}class sh extends oh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Jf extends Nf{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nm extends jf{constructor(){super(new Jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class im extends oh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new nm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rm extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Mu=new wt;class om{constructor(e,t,i=0,r=1/0){this.ray=new Pf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(e,t=!0,i=[]){return Sl(e,this,i,t),i.sort(yu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)Sl(e[r],this,i,t);return i.sort(yu),i}}function yu(n,e){return n.distance-e.distance}function Sl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)Sl(o[s],e,t,!0)}}function bu(n,e,t,i){const r=sm(i);switch(t){case wf:return n*e;case Vl:return n*e/r.components*r.byteLength;case Wl:return n*e/r.components*r.byteLength;case Tf:return n*e*2/r.components*r.byteLength;case Xl:return n*e*2/r.components*r.byteLength;case Ef:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case ql:return n*e*4/r.components*r.byteLength;case Ks:case js:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Js:case Zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:case jc:return Math.max(n,16)*Math.max(e,8)/4;case qc:case Kc:return Math.max(n,8)*Math.max(e,8)/2;case Jc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(n){switch(n){case pi:case Mf:return{byteLength:1,components:1};case Xo:case yf:case ss:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case xr:case zl:case li:return{byteLength:4,components:1};case bf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zf(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function am(n){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:o,update:s}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,a1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:cm,alphahash_pars_fragment:lm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:Mm,iridescence_fragment:ym,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Pm,common:Lm,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:km,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Gm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:e1,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Km,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Jm,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Qm,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:r1,lights_physical_fragment:o1,lights_physical_pars_fragment:s1,lights_fragment_begin:a1,lights_fragment_maps:c1,lights_fragment_end:l1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:v1,morphinstance_vertex:M1,morphcolor_vertex:y1,morphnormal_vertex:b1,morphtarget_pars_vertex:S1,morphtarget_vertex:w1,normal_fragment_begin:E1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:U1,opaque_fragment:N1,packing:F1,premultiplied_alpha_fragment:O1,project_vertex:k1,dithering_fragment:B1,dithering_pars_fragment:z1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:K1,skinning_vertex:j1,skinnormal_vertex:J1,specularmap_fragment:Z1,specularmap_pars_fragment:$1,tonemapping_fragment:Q1,tonemapping_pars_fragment:eg,transmission_fragment:tg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:sg,background_vert:ag,background_frag:cg,backgroundCube_vert:lg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distanceRGBA_vert:mg,distanceRGBA_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:yg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:wg,meshmatcap_vert:Eg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ig,meshtoon_frag:Ug,points_vert:Ng,points_frag:Fg,shadow_vert:Og,shadow_frag:kg,sprite_vert:Bg,sprite_frag:zg},_e={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},si={basic:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ot(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:dn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:dn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:dn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ot(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:dn([_e.points,_e.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:dn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:dn([_e.common,_e.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:dn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:dn([_e.sprite,_e.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:dn([_e.common,_e.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:dn([_e.lights,_e.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};si.physical={uniforms:dn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Bs={r:0,b:0,g:0},ir=new Yn,Hg=new wt;function Gg(n,e,t,i,r,o,s){const a=new ot(0);let c=o===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1;const T=g(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===Ma)?(h===void 0&&(h=new At(new Ui(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:co(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ir)),h.material.toneMapped=dt.getTransfer(T.colorSpace)!==yt,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new At(new ls(2,2),new Di({name:"BackgroundMaterial",uniforms:co(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(T.colorSpace)!==yt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Bs,Uf(n)),i.buffers.color.setClear(Bs.r,Bs.g,Bs.b,_,s)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p,dispose:v}}function Vg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,s=!1;function a(b,D,k,G,j){let V=!1;const Y=u(G,k,D);o!==Y&&(o=Y,l(o.object)),V=d(b,G,k,j),V&&g(b,G,k,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,_(b,D,k,G),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,D,k){const G=k.wireframe===!0;let j=i[b.id];j===void 0&&(j={},i[b.id]=j);let V=j[D.id];V===void 0&&(V={},j[D.id]=V);let Y=V[G];return Y===void 0&&(Y=f(c()),V[G]=Y),Y}function f(b){const D=[],k=[],G=[];for(let j=0;j<t;j++)D[j]=0,k[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:G,object:b,attributes:{},index:null}}function d(b,D,k,G){const j=o.attributes,V=D.attributes;let Y=0;const $=k.getAttributes();for(const X in $)if($[X].location>=0){const B=j[X];let Me=V[X];if(Me===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),B===void 0||B.attribute!==Me||Me&&B.data!==Me.data)return!0;Y++}return o.attributesNum!==Y||o.index!==G}function g(b,D,k,G){const j={},V=D.attributes;let Y=0;const $=k.getAttributes();for(const X in $)if($[X].location>=0){let B=V[X];B===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));const Me={};Me.attribute=B,B&&B.data&&(Me.data=B.data),j[X]=Me,Y++}o.attributes=j,o.attributesNum=Y,o.index=G}function x(){const b=o.newAttributes;for(let D=0,k=b.length;D<k;D++)b[D]=0}function p(b){m(b,0)}function m(b,D){const k=o.newAttributes,G=o.enabledAttributes,j=o.attributeDivisors;k[b]=1,G[b]===0&&(n.enableVertexAttribArray(b),G[b]=1),j[b]!==D&&(n.vertexAttribDivisor(b,D),j[b]=D)}function v(){const b=o.newAttributes,D=o.enabledAttributes;for(let k=0,G=D.length;k<G;k++)D[k]!==b[k]&&(n.disableVertexAttribArray(k),D[k]=0)}function y(b,D,k,G,j,V,Y){Y===!0?n.vertexAttribIPointer(b,D,k,j,V):n.vertexAttribPointer(b,D,k,G,j,V)}function _(b,D,k,G){x();const j=G.attributes,V=k.getAttributes(),Y=D.defaultAttributeValues;for(const $ in V){const X=V[$];if(X.location>=0){let de=j[$];if(de===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){const B=de.normalized,Me=de.itemSize,Ve=e.get(de);if(Ve===void 0)continue;const et=Ve.buffer,ht=Ve.type,it=Ve.bytesPerElement,K=ht===n.INT||ht===n.UNSIGNED_INT||de.gpuType===zl;if(de.isInterleavedBufferAttribute){const te=de.data,ye=te.stride,Fe=de.offset;if(te.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)m(X.location+Re,te.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Re=0;Re<X.locationSize;Re++)p(X.location+Re);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Re=0;Re<X.locationSize;Re++)y(X.location+Re,Me/X.locationSize,ht,B,ye*it,(Fe+Me/X.locationSize*Re)*it,K)}else{if(de.isInstancedBufferAttribute){for(let te=0;te<X.locationSize;te++)m(X.location+te,de.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let te=0;te<X.locationSize;te++)p(X.location+te);n.bindBuffer(n.ARRAY_BUFFER,et);for(let te=0;te<X.locationSize;te++)y(X.location+te,Me/X.locationSize,ht,B,Me*it,Me/X.locationSize*te*it,K)}}else if(Y!==void 0){const B=Y[$];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(X.location,B);break;case 3:n.vertexAttrib3fv(X.location,B);break;case 4:n.vertexAttrib4fv(X.location,B);break;default:n.vertexAttrib1fv(X.location,B)}}}}v()}function T(){C();for(const b in i){const D=i[b];for(const k in D){const G=D[k];for(const j in G)h(G[j].object),delete G[j];delete D[k]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const D=i[b.id];for(const k in D){const G=D[k];for(const j in G)h(G[j].object),delete G[j];delete D[k]}delete i[b.id]}function R(b){for(const D in i){const k=i[D];if(k[b.id]===void 0)continue;const G=k[b.id];for(const j in G)h(G[j].object),delete G[j];delete k[b.id]}}function C(){S(),s=!0,o!==r&&(o=r,l(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Wg(n,e,t){let i;function r(l){i=l}function o(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function s(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)s(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xg(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==ei&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==li&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function qg(n){const e=this;let t=null,i=0,r=!1,o=!1;const s=new or,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||o&&!p)o?h(null):l();else{const v=o?0:i,y=v*4;let _=m.clippingState||null;c.value=_,_=h(g,f,y,d);for(let T=0;T!==y;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)s.copy(u[y]).applyMatrix4(v,a),s.normal.toArray(p,_),p[_+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Yg(n){let e=new WeakMap;function t(s,a){return a===Gc?s.mapping=oo:a===Vc&&(s.mapping=so),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===Gc||a===Vc)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new h0(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const Zr=4,Su=[.125,.215,.35,.446,.526,.582],hr=20,uc=new Jf,wu=new ot;let fc=null,dc=0,pc=0,mc=!1;const sr=(1+Math.sqrt(5))/2,Vr=1/sr,Eu=[new I(-sr,Vr,0),new I(sr,Vr,0),new I(-Vr,0,sr),new I(Vr,0,sr),new I(0,sr,-Vr),new I(0,sr,Vr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Kg=new I;class Tu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:s=256,position:a=Kg}=o;fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fc,dc,pc),this._renderer.xr.enabled=mc,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oo||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:ss,format:ei,colorSpace:ao,depthBuffer:!1},r=Au(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Au(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(o)),this._blurMaterial=Jg(o,e,t)}return r}_compileMaterial(e){const t=new At(this._lodPlanes[0],e);this._renderer.compile(t,uc)}_sceneToCubeUV(e,t,i,r,o){const c=new Dn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wu),u.toneMapping=Ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new En({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),p=new At(new Ui,x);let m=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(wu),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[y],o.y,o.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[y],o.z)):(c.up.set(0,l[y],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[y]));const T=this._cubeSize;zs(r,_*T,y>2?T:0,T,T),u.setRenderTarget(r),m&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===oo||e.mapping===so;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new At(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;zs(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,uc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Eu[(r-o-1)%Eu.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new At(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*hr-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):hr;p>hr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hr}`);const m=[];let v=0;for(let R=0;R<hr;++R){const C=R/x,S=Math.exp(-C*C/2);m.push(S),R===0?v+=S:R<p&&(v+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const _=this._sizeLods[r],T=3*_*(r>y-Zr?r-y+Zr:0),A=4*(this._cubeSize-_);zs(t,T,A,3*_,2*_),c.setRenderTarget(t),c.render(u,uc)}}function jg(n){const e=[],t=[],i=[];let r=n;const o=n-Zr+1+Su.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);t.push(a);let c=1/a;s>n-Zr?c=Su[s-n+Zr-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,C=A>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];v.set(S,x*g*A),y.set(f,p*g*A);const b=[A,A,A,A,A,A];_.set(b,m*g*A)}const T=new vn;T.setAttribute("position",new ni(v,x)),T.setAttribute("uv",new ni(y,p)),T.setAttribute("faceIndex",new ni(_,m)),e.push(T),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Au(n,e,t){const i=new _r(n,e,t);return i.texture.mapping=Ma,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Jg(n,e,t){const i=new Float32Array(hr),r=new I(0,1,0);return new Di({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Ru(){return new Di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Cu(){return new Di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function Zg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Gc||c===Vc,h=c===oo||c===so;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Tu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function $g(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Jo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Qg(n,e,t,i){const r={},o=new WeakMap;function s(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];const d=o.get(f);d&&(e.remove(d),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let x=0;if(d!==null){const v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){const T=v[y+0],A=v[y+1],R=v[y+2];f.push(T,A,A,R,R,T)}}else if(g!==void 0){const v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const T=y+0,A=y+1,R=y+2;f.push(T,A,A,R,R,T)}}else return;const p=new(Rf(f)?If:Df)(f,1);p.version=x;const m=o.get(u);m&&e.remove(m),o.set(u,p)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ex(n,e,t){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function c(f,d){n.drawElements(i,d,o,f*s),t.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,o,f*s,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,i,1)}function u(f,d,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/s,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,o,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*x[v];t.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function nx(n,e,t){const i=new WeakMap,r=new bt;function o(s,a,c){const l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),p===!0&&(_=3);let T=a.attributes.position.count*_,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const R=new Float32Array(T*A*4*u),C=new Cf(R,T,A,u);C.type=li,C.needsUpdate=!0;const S=_*4;for(let D=0;D<u;D++){const k=m[D],G=v[D],j=y[D],V=T*A*4*D;for(let Y=0;Y<k.count;Y++){const $=Y*S;g===!0&&(r.fromBufferAttribute(k,Y),R[V+$+0]=r.x,R[V+$+1]=r.y,R[V+$+2]=r.z,R[V+$+3]=0),x===!0&&(r.fromBufferAttribute(G,Y),R[V+$+4]=r.x,R[V+$+5]=r.y,R[V+$+6]=r.z,R[V+$+7]=0),p===!0&&(r.fromBufferAttribute(j,Y),R[V+$+8]=r.x,R[V+$+9]=r.y,R[V+$+10]=r.z,R[V+$+11]=j.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new fe(T,A)},i.set(a,f),a.addEventListener("dispose",b)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function ix(n,e,t,i){let r=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function s(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}const $f=new hn,Pu=new kf(1,1),Qf=new Cf,ed=new Yp,td=new Ff,Lu=[],Du=[],Iu=new Float32Array(16),Uu=new Float32Array(9),Nu=new Float32Array(4);function xo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=Lu[r];if(o===void 0&&(o=new Float32Array(r),Lu[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sa(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function cx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),Zt(t,i)}}function lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),Zt(t,i)}}function hx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Jt(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),Zt(t,i)}}function ux(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function _x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function vx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(Pu.compareFunction=Af,o=Pu):o=$f,t.setTexture2D(e||o,r)}function Mx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ed,r)}function yx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||td,r)}function bx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qf,r)}function Sx(n){switch(n){case 5126:return rx;case 35664:return ox;case 35665:return sx;case 35666:return ax;case 35674:return cx;case 35675:return lx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(n,e){n.uniform1fv(this.addr,e)}function Ex(n,e){const t=xo(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){const t=xo(e,this.size,3);n.uniform3fv(this.addr,t)}function Ax(n,e){const t=xo(e,this.size,4);n.uniform4fv(this.addr,t)}function Rx(n,e){const t=xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){const t=xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Px(n,e){const t=xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Dx(n,e){n.uniform2iv(this.addr,e)}function Ix(n,e){n.uniform3iv(this.addr,e)}function Ux(n,e){n.uniform4iv(this.addr,e)}function Nx(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Ox(n,e){n.uniform3uiv(this.addr,e)}function kx(n,e){n.uniform4uiv(this.addr,e)}function Bx(n,e,t){const i=this.cache,r=e.length,o=Sa(t,r);Jt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||$f,o[s])}function zx(n,e,t){const i=this.cache,r=e.length,o=Sa(t,r);Jt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||ed,o[s])}function Hx(n,e,t){const i=this.cache,r=e.length,o=Sa(t,r);Jt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||td,o[s])}function Gx(n,e,t){const i=this.cache,r=e.length,o=Sa(t,r);Jt(i,o)||(n.uniform1iv(this.addr,o),Zt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Qf,o[s])}function Vx(n){switch(n){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ix;case 35669:case 35673:return Ux;case 5125:return Nx;case 36294:return Fx;case 36295:return Ox;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Wx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}}class Xx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class qx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,t[a.id],i)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function Yx(n,e,t){const i=n.name,r=i.length;for(gc.lastIndex=0;;){const o=gc.exec(i),s=gc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){Fu(t,l===void 0?new Wx(a,n,e):new Xx(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new qx(a),Fu(t,u)),t=u}}}class $s{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);Yx(o,s,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){const a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Ou(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Kx=37297;let jx=0;function Jx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const ku=new nt;function Zx(n){dt._getMatrix(ku,dt.workingColorSpace,n);const e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case ca:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Jx(n.getShaderSource(e),a)}else return o}function $x(n,e){const t=Zx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qx(n,e){let t;switch(e){case sp:t="Linear";break;case ap:t="Reinhard";break;case cp:t="Cineon";break;case lp:t="ACESFilmic";break;case up:t="AgX";break;case fp:t="Neutral";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hs=new I;function e_(){dt.getLuminanceCoefficients(Hs);const n=Hs.x.toFixed(4),e=Hs.y.toFixed(4),t=Hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function n_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),s=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function No(n){return n!==""}function zu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(n){return n.replace(r_,s_)}const o_=new Map;function s_(n,e){let t=rt[e];if(t===void 0){const i=o_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(n){return n.replace(a_,c_)}function c_(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Vu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function l_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case oo:case so:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function f_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case va:e="ENVMAP_BLENDING_MULTIPLY";break;case rp:e="ENVMAP_BLENDING_MIX";break;case op:e="ENVMAP_BLENDING_ADD";break}return e}function d_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function p_(n,e,t,i){const r=n.getContext(),o=t.defines;let s=t.vertexShader,a=t.fragmentShader;const c=l_(t),l=h_(t),h=u_(t),u=f_(t),f=d_(t),d=t_(t),g=n_(o),x=r.createProgram();let p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(No).join(`
`),m.length>0&&(m+=`
`)):(p=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[Vu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),e_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(No).join(`
`)),s=wl(s),s=zu(s,t),s=Hu(s,t),a=wl(a),a=zu(a,t),a=Hu(a,t),s=Gu(s),a=Gu(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+s,_=v+m+a,T=Ou(r,r.VERTEX_SHADER,y),A=Ou(r,r.FRAGMENT_SHADER,_);r.attachShader(x,T),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(D){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(T)||"",j=r.getShaderInfoLog(A)||"",V=k.trim(),Y=G.trim(),$=j.trim();let X=!0,de=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,A);else{const B=Bu(r,T,"vertex"),Me=Bu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+B+`
`+Me)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(Y===""||$==="")&&(de=!1);de&&(D.diagnostics={runnable:X,programLog:V,vertexShader:{log:Y,prefix:p},fragmentShader:{log:$,prefix:m}})}r.deleteShader(T),r.deleteShader(A),C=new $s(r,x),S=i_(r,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Kx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let m_=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new x_(e),t.set(e,i)),i}}class x_{constructor(e){this.id=m_++,this.code=e,this.usedTimes=0}}function __(n,e,t,i,r,o,s){const a=new Jl,c=new g_,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,b,D,k,G){const j=k.fog,V=G.geometry,Y=S.isMeshStandardMaterial?k.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),X=$&&$.mapping===Ma?$.image.height:null,de=g[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const B=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=B!==void 0?B.length:0;let Ve=0;V.morphAttributes.position!==void 0&&(Ve=1),V.morphAttributes.normal!==void 0&&(Ve=2),V.morphAttributes.color!==void 0&&(Ve=3);let et,ht,it,K;if(de){const gt=si[de];et=gt.vertexShader,ht=gt.fragmentShader}else et=S.vertexShader,ht=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);const te=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Fe=G.isInstancedMesh===!0,Re=G.isBatchedMesh===!0,at=!!S.map,Pt=!!S.matcap,P=!!$,re=!!S.aoMap,Q=!!S.lightMap,Z=!!S.bumpMap,J=!!S.normalMap,pe=!!S.displacementMap,oe=!!S.emissiveMap,me=!!S.metalnessMap,Ze=!!S.roughnessMap,Je=S.anisotropy>0,E=S.clearcoat>0,M=S.dispersion>0,O=S.iridescence>0,W=S.sheen>0,ie=S.transmission>0,q=Je&&!!S.anisotropyMap,Ne=E&&!!S.clearcoatMap,ue=E&&!!S.clearcoatNormalMap,De=E&&!!S.clearcoatRoughnessMap,Ie=O&&!!S.iridescenceMap,se=O&&!!S.iridescenceThicknessMap,we=W&&!!S.sheenColorMap,Xe=W&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,be=!!S.specularColorMap,tt=!!S.specularIntensityMap,U=ie&&!!S.transmissionMap,le=ie&&!!S.thicknessMap,ge=!!S.gradientMap,Ce=!!S.alphaMap,ae=S.alphaTest>0,ee=!!S.alphaHash,Ue=!!S.extensions;let $e=Ki;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&($e=n.toneMapping);const Lt={shaderID:de,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:ht,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Re,batchingColor:Re&&G._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&G.instanceColor!==null,instancingMorph:Fe&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ao,alphaToCoverage:!!S.alphaToCoverage,map:at,matcap:Pt,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:X,aoMap:re,lightMap:Q,bumpMap:Z,normalMap:J,displacementMap:f&&pe,emissiveMap:oe,normalMapObjectSpace:J&&S.normalMapType===gp,normalMapTangentSpace:J&&S.normalMapType===Yl,metalnessMap:me,roughnessMap:Ze,anisotropy:Je,anisotropyMap:q,clearcoat:E,clearcoatMap:Ne,clearcoatNormalMap:ue,clearcoatRoughnessMap:De,dispersion:M,iridescence:O,iridescenceMap:Ie,iridescenceThicknessMap:se,sheen:W,sheenColorMap:we,sheenRoughnessMap:Xe,specularMap:Oe,specularColorMap:be,specularIntensityMap:tt,transmission:ie,transmissionMap:U,thicknessMap:le,gradientMap:ge,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ae,alphaHash:ee,combine:S.combine,mapUv:at&&x(S.map.channel),aoMapUv:re&&x(S.aoMap.channel),lightMapUv:Q&&x(S.lightMap.channel),bumpMapUv:Z&&x(S.bumpMap.channel),normalMapUv:J&&x(S.normalMap.channel),displacementMapUv:pe&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:me&&x(S.metalnessMap.channel),roughnessMapUv:Ze&&x(S.roughnessMap.channel),anisotropyMapUv:q&&x(S.anisotropyMap.channel),clearcoatMapUv:Ne&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:be&&x(S.specularColorMap.channel),specularIntensityMapUv:tt&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:le&&x(S.thicknessMap.channel),alphaMapUv:Ce&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(J||Je),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(at||Ce),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:at&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===yt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===yt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ai,flipSided:S.side===xn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ue&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let D;if(b){const k=si[b];D=s0.clone(k.uniforms)}else D=S.uniforms;return D}function T(S,b){let D;for(let k=0,G=h.length;k<G;k++){const j=h[k];if(j.cacheKey===b){D=j,++D.usedTimes;break}}return D===void 0&&(D=new p_(n,b,S,o),h.push(D)),D}function A(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function v_(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,c){n.get(s)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function M_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xu(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u,f,d,g,x,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,f,d,g,x,p){const m=s(u,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(u,f,d,g,x,p){const m=s(u,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||M_),i.length>1&&i.sort(f||Wu),r.length>1&&r.sort(f||Wu)}function h(){for(let u=e,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:c,finish:h,sort:l}}function y_(){let n=new WeakMap;function e(i,r){const o=n.get(i);let s;return o===void 0?(s=new Xu,n.set(i,[s])):r>=o.length?(s=new Xu,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ot};break;case"SpotLight":t={position:new I,direction:new I,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function S_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let w_=0;function E_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T_(n){const e=new b_,t=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,o=new wt,s=new wt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,T=0,A=0,R=0;l.sort(E_);for(let S=0,b=l.length;S<b;S++){const D=l[S],k=D.color,G=D.intensity,j=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(D.sh.coefficients[Y],G);R++}else if(D.isDirectionalLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,X=t.get(D);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=D.shadow.matrix,v++}i.directional[d]=Y,d++}else if(D.isSpotLight){const Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(k).multiplyScalar(G),Y.distance=j,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[x]=Y;const $=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,$.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[x]=$.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=V,_++}x++}else if(D.isRectAreaLight){const Y=e.get(D);Y.color.copy(k).multiplyScalar(G),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=Y,p++}else if(D.isPointLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const $=D.shadow,X=t.get(D);X.shadowIntensity=$.intensity,X.shadowBias=$.bias,X.shadowNormalBias=$.normalBias,X.shadowRadius=$.radius,X.shadowMapSize=$.mapSize,X.shadowCameraNear=$.camera.near,X.shadowCameraFar=$.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=Y,g++}else if(D.isHemisphereLight){const Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(G),Y.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[m]=Y,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=R,i.version=w_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const y=l[m];if(y.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),u++}else if(y.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),s.identity(),o.copy(y.matrixWorld),o.premultiply(p),s.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),g++}else if(y.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function qu(n){const e=new T_(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function s(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:s}}function A_(n){let e=new WeakMap;function t(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new qu(n),e.set(r,[a])):o>=s.length?(a=new qu(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function P_(n,e,t){let i=new $l;const r=new fe,o=new fe,s=new bt,a=new $0({depthPacking:mp}),c=new Q0,l={},h=t.maxTextureSize,u={[Li]:xn,[xn]:Li,[ai]:ai},f=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new At(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let m=this.type;this.render=function(A,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=m!==Ei&&this.type===Ei,j=m===Ei&&this.type!==Ei;for(let V=0,Y=A.length;V<Y;V++){const $=A[V],X=$.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const de=X.getFrameExtents();if(r.multiply(de),o.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/de.x),r.x=o.x*de.x,X.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/de.y),r.y=o.y*de.y,X.mapSize.y=o.y)),X.map===null||G===!0||j===!0){const Me=this.type!==Ei?{minFilter:Bn,magFilter:Bn}:{};X.map!==null&&X.map.dispose(),X.map=new _r(r.x,r.y,Me),X.map.texture.name=$.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const B=X.getViewportCount();for(let Me=0;Me<B;Me++){const Ve=X.getViewport(Me);s.set(o.x*Ve.x,o.y*Ve.y,o.x*Ve.z,o.y*Ve.w),k.viewport(s),X.updateMatrices($,Me),i=X.getFrustum(),_(R,C,X.camera,$,this.type)}X.isPointLightShadow!==!0&&this.type===Ei&&v(X,C),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,b,D)};function v(A,R){const C=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _r(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,d,x,null)}function y(A,R,C,S){let b=null;const D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)b=D;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=b.uuid,G=R.uuid;let j=l[k];j===void 0&&(j={},l[k]=j);let V=j[G];V===void 0&&(V=b.clone(),j[G]=V,R.addEventListener("dispose",T)),b=V}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Ei?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=n.properties.get(b);k.light=C}return b}function _(A,R,C,S,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ei)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const G=e.update(A),j=A.material;if(Array.isArray(j)){const V=G.groups;for(let Y=0,$=V.length;Y<$;Y++){const X=V[Y],de=j[X.materialIndex];if(de&&de.visible){const B=y(A,de,S,b);A.onBeforeShadow(n,A,R,C,G,B,X),n.renderBufferDirect(C,null,G,B,A,X),A.onAfterShadow(n,A,R,C,G,B,X)}}}else if(j.visible){const V=y(A,j,S,b);A.onBeforeShadow(n,A,R,C,G,V,null),n.renderBufferDirect(C,null,G,V,A,null),A.onAfterShadow(n,A,R,C,G,V,null)}}const k=A.children;for(let G=0,j=k.length;G<j;G++)_(k[G],R,C,S,b)}function T(A){A.target.removeEventListener("dispose",T);for(const C in l){const S=l[C],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const L_={[Nc]:Fc,[Oc]:zc,[kc]:Hc,[ro]:Bc,[Fc]:Nc,[zc]:Oc,[Hc]:kc,[Bc]:ro};function D_(n,e){function t(){let U=!1;const le=new bt;let ge=null;const Ce=new bt(0,0,0,0);return{setMask:function(ae){ge!==ae&&!U&&(n.colorMask(ae,ae,ae,ae),ge=ae)},setLocked:function(ae){U=ae},setClear:function(ae,ee,Ue,$e,Lt){Lt===!0&&(ae*=$e,ee*=$e,Ue*=$e),le.set(ae,ee,Ue,$e),Ce.equals(le)===!1&&(n.clearColor(ae,ee,Ue,$e),Ce.copy(le))},reset:function(){U=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,ge=null,Ce=null,ae=null;return{setReversed:function(ee){if(le!==ee){const Ue=e.get("EXT_clip_control");ee?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),le=ee;const $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return le},setTest:function(ee){ee?te(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(ee){ge!==ee&&!U&&(n.depthMask(ee),ge=ee)},setFunc:function(ee){if(le&&(ee=L_[ee]),Ce!==ee){switch(ee){case Nc:n.depthFunc(n.NEVER);break;case Fc:n.depthFunc(n.ALWAYS);break;case Oc:n.depthFunc(n.LESS);break;case ro:n.depthFunc(n.LEQUAL);break;case kc:n.depthFunc(n.EQUAL);break;case Bc:n.depthFunc(n.GEQUAL);break;case zc:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ee}},setLocked:function(ee){U=ee},setClear:function(ee){ae!==ee&&(le&&(ee=1-ee),n.clearDepth(ee),ae=ee)},reset:function(){U=!1,ge=null,Ce=null,ae=null,le=!1}}}function r(){let U=!1,le=null,ge=null,Ce=null,ae=null,ee=null,Ue=null,$e=null,Lt=null;return{setTest:function(gt){U||(gt?te(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(gt){le!==gt&&!U&&(n.stencilMask(gt),le=gt)},setFunc:function(gt,_i,ri){(ge!==gt||Ce!==_i||ae!==ri)&&(n.stencilFunc(gt,_i,ri),ge=gt,Ce=_i,ae=ri)},setOp:function(gt,_i,ri){(ee!==gt||Ue!==_i||$e!==ri)&&(n.stencilOp(gt,_i,ri),ee=gt,Ue=_i,$e=ri)},setLocked:function(gt){U=gt},setClear:function(gt){Lt!==gt&&(n.clearStencil(gt),Lt=gt)},reset:function(){U=!1,le=null,ge=null,Ce=null,ae=null,ee=null,Ue=null,$e=null,Lt=null}}}const o=new t,s=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,T=null,A=null,R=new ot(0,0,0),C=0,S=!1,b=null,D=null,k=null,G=null,j=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,$=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=$>=2);let de=null,B={};const Me=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),et=new bt().fromArray(Me),ht=new bt().fromArray(Ve);function it(U,le,ge,Ce){const ae=new Uint8Array(4),ee=n.createTexture();n.bindTexture(U,ee),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ge;Ue++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(le+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ee}const K={};K[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),te(n.DEPTH_TEST),s.setFunc(ro),Z(!1),J(Bh),te(n.CULL_FACE),re(Yi);function te(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ye(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Fe(U,le){return u[U]!==le?(n.bindFramebuffer(U,le),u[U]=le,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Re(U,le){let ge=d,Ce=!1;if(U){ge=f.get(le),ge===void 0&&(ge=[],f.set(le,ge));const ae=U.textures;if(ge.length!==ae.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Ue=ae.length;ee<Ue;ee++)ge[ee]=n.COLOR_ATTACHMENT0+ee;ge.length=ae.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function at(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Pt={[lr]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};Pt[Vd]=n.MIN,Pt[Wd]=n.MAX;const P={[Xd]:n.ZERO,[qd]:n.ONE,[Yd]:n.SRC_COLOR,[Ic]:n.SRC_ALPHA,[Qd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[jd]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[Uc]:n.ONE_MINUS_SRC_ALPHA,[$d]:n.ONE_MINUS_DST_COLOR,[Jd]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[tp]:n.ONE_MINUS_CONSTANT_COLOR,[np]:n.CONSTANT_ALPHA,[ip]:n.ONE_MINUS_CONSTANT_ALPHA};function re(U,le,ge,Ce,ae,ee,Ue,$e,Lt,gt){if(U===Yi){x===!0&&(ye(n.BLEND),x=!1);return}if(x===!1&&(te(n.BLEND),x=!0),U!==zd){if(U!==p||gt!==S){if((m!==lr||_!==lr)&&(n.blendEquation(n.FUNC_ADD),m=lr,_=lr),gt)switch(U){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,A=null,R.set(0,0,0),C=0,p=U,S=gt}return}ae=ae||le,ee=ee||ge,Ue=Ue||Ce,(le!==m||ae!==_)&&(n.blendEquationSeparate(Pt[le],Pt[ae]),m=le,_=ae),(ge!==v||Ce!==y||ee!==T||Ue!==A)&&(n.blendFuncSeparate(P[ge],P[Ce],P[ee],P[Ue]),v=ge,y=Ce,T=ee,A=Ue),($e.equals(R)===!1||Lt!==C)&&(n.blendColor($e.r,$e.g,$e.b,Lt),R.copy($e),C=Lt),p=U,S=!1}function Q(U,le){U.side===ai?ye(n.CULL_FACE):te(n.CULL_FACE);let ge=U.side===xn;le&&(ge=!ge),Z(ge),U.blending===Qr&&U.transparent===!1?re(Yi):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);const Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function J(U){U!==kd?(te(n.CULL_FACE),U!==D&&(U===Bh?n.cullFace(n.BACK):U===Bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),D=U}function pe(U){U!==k&&(Y&&n.lineWidth(U),k=U)}function oe(U,le,ge){U?(te(n.POLYGON_OFFSET_FILL),(G!==le||j!==ge)&&(n.polygonOffset(le,ge),G=le,j=ge)):ye(n.POLYGON_OFFSET_FILL)}function me(U){U?te(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function Ze(U){U===void 0&&(U=n.TEXTURE0+V-1),de!==U&&(n.activeTexture(U),de=U)}function Je(U,le,ge){ge===void 0&&(de===null?ge=n.TEXTURE0+V-1:ge=de);let Ce=B[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},B[ge]=Ce),(Ce.type!==U||Ce.texture!==le)&&(de!==ge&&(n.activeTexture(ge),de=ge),n.bindTexture(U,le||K[U]),Ce.type=U,Ce.texture=le)}function E(){const U=B[de];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(U){et.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function Xe(U){ht.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ht.copy(U))}function Oe(U,le){let ge=l.get(le);ge===void 0&&(ge=new WeakMap,l.set(le,ge));let Ce=ge.get(U);Ce===void 0&&(Ce=n.getUniformBlockIndex(le,U.name),ge.set(U,Ce))}function be(U,le){const Ce=l.get(le).get(U);c.get(le)!==Ce&&(n.uniformBlockBinding(le,Ce,U.__bindingPointIndex),c.set(le,Ce))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},de=null,B={},u={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,T=null,A=null,R=new ot(0,0,0),C=0,S=!1,b=null,D=null,k=null,G=null,j=null,et.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:te,disable:ye,bindFramebuffer:Fe,drawBuffers:Re,useProgram:at,setBlending:re,setMaterial:Q,setFlipSided:Z,setCullFace:J,setLineWidth:pe,setPolygonOffset:oe,setScissorTest:me,activeTexture:Ze,bindTexture:Je,unbindTexture:E,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Ie,texImage3D:se,updateUBOMapping:Oe,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:De,texSubImage2D:W,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:Ne,scissor:we,viewport:Xe,reset:tt}}function I_(n,e,t,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new fe,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return d?new OffscreenCanvas(E,M):ha("canvas")}function x(E,M,O){let W=1;const ie=Je(E);if((ie.width>O||ie.height>O)&&(W=O/Math.max(ie.width,ie.height)),W<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor(W*ie.width),Ne=Math.floor(W*ie.height);u===void 0&&(u=g(q,Ne));const ue=M?g(q,Ne):u;return ue.width=q,ue.height=Ne,ue.getContext("2d").drawImage(E,0,0,q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+Ne+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),E;return E}function p(E){return E.generateMipmaps}function m(E){n.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,M,O,W,ie=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=M;if(M===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),M===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),M===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),M===n.RGBA){const Ne=ie?ca:dt.getTransfer(W);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Ne===yt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(E,M){let O;return E?M===null||M===xr||M===qo?O=n.DEPTH24_STENCIL8:M===li?O=n.DEPTH32F_STENCIL8:M===Xo&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xr||M===qo?O=n.DEPTH_COMPONENT24:M===li?O=n.DEPTH_COMPONENT32F:M===Xo&&(O=n.DEPTH_COMPONENT16),O}function T(E,M){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bn&&E.minFilter!==ci?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&h.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),b(M)}function C(E){const M=i.get(E);if(M.__webglInit===void 0)return;const O=E.source,W=f.get(O);if(W){const ie=W[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(E),Object.keys(W).length===0&&f.delete(O)}i.remove(E)}function S(E){const M=i.get(E);n.deleteTexture(M.__webglTexture);const O=E.source,W=f.get(O);delete W[M.__cacheKey],s.memory.textures--}function b(E){const M=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let ie=0;ie<M.__webglFramebuffer[W].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[W][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)n.deleteFramebuffer(M.__webglFramebuffer[W]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=E.textures;for(let W=0,ie=O.length;W<ie;W++){const q=i.get(O[W]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),s.memory.textures--),i.remove(O[W])}i.remove(E)}let D=0;function k(){D=0}function G(){const E=D;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),D+=1,E}function j(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function V(E,M){const O=i.get(E);if(E.isVideoTexture&&me(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const W=E.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,E,M);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function Y(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){K(O,E,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function $(E,M){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){K(O,E,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function X(E,M){const O=i.get(E);if(E.version>0&&O.__version!==E.version){te(O,E,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}const de={[Wc]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Xc]:n.MIRRORED_REPEAT},B={[Bn]:n.NEAREST,[dp]:n.NEAREST_MIPMAP_NEAREST,[xs]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},Me={[xp]:n.NEVER,[Sp]:n.ALWAYS,[_p]:n.LESS,[Af]:n.LEQUAL,[vp]:n.EQUAL,[bp]:n.GEQUAL,[Mp]:n.GREATER,[yp]:n.NOTEQUAL};function Ve(E,M){if(M.type===li&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ci||M.magFilter===Oa||M.magFilter===xs||M.magFilter===fr||M.minFilter===ci||M.minFilter===Oa||M.minFilter===xs||M.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,de[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,de[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,de[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,B[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,B[M.minFilter]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Bn||M.minFilter!==xs&&M.minFilter!==fr||M.type===li&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function et(E,M){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const W=M.source;let ie=f.get(W);ie===void 0&&(ie={},f.set(W,ie));const q=j(M);if(q!==E.__cacheKey){ie[q]===void 0&&(ie[q]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),ie[q].usedTimes++;const Ne=ie[E.__cacheKey];Ne!==void 0&&(ie[E.__cacheKey].usedTimes--,Ne.usedTimes===0&&S(M)),E.__cacheKey=q,E.__webglTexture=ie[q].texture}return O}function ht(E,M,O){return Math.floor(Math.floor(E/O)/M)}function it(E,M,O,W){const q=E.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,O,W,M.data);else{q.sort((se,we)=>se.start-we.start);let Ne=0;for(let se=1;se<q.length;se++){const we=q[Ne],Xe=q[se],Oe=we.start+we.count,be=ht(Xe.start,M.width,4),tt=ht(we.start,M.width,4);Xe.start<=Oe+1&&be===tt&&ht(Xe.start+Xe.count-1,M.width,4)===be?we.count=Math.max(we.count,Xe.start+Xe.count-we.start):(++Ne,q[Ne]=Xe)}q.length=Ne+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let se=0,we=q.length;se<we;se++){const Xe=q[se],Oe=Math.floor(Xe.start/4),be=Math.ceil(Xe.count/4),tt=Oe%M.width,U=Math.floor(Oe/M.width),le=be,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,tt,U,le,ge,O,W,M.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function K(E,M,O){let W=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=n.TEXTURE_3D);const ie=et(E,M),q=M.source;t.bindTexture(W,E.__webglTexture,n.TEXTURE0+O);const Ne=i.get(q);if(q.version!==Ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+O);const ue=dt.getPrimaries(dt.workingColorSpace),De=M.colorSpace===Gi?null:dt.getPrimaries(M.colorSpace),Ie=M.colorSpace===Gi||ue===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let se=x(M.image,!1,r.maxTextureSize);se=Ze(M,se);const we=o.convert(M.format,M.colorSpace),Xe=o.convert(M.type);let Oe=y(M.internalFormat,we,Xe,M.colorSpace,M.isVideoTexture);Ve(W,M);let be;const tt=M.mipmaps,U=M.isVideoTexture!==!0,le=Ne.__version===void 0||ie===!0,ge=q.dataReady,Ce=T(M,se);if(M.isDepthTexture)Oe=_(M.format===Ko,M.type),le&&(U?t.texStorage2D(n.TEXTURE_2D,1,Oe,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Oe,se.width,se.height,0,we,Xe,null));else if(M.isDataTexture)if(tt.length>0){U&&le&&t.texStorage2D(n.TEXTURE_2D,Ce,Oe,tt[0].width,tt[0].height);for(let ae=0,ee=tt.length;ae<ee;ae++)be=tt[ae],U?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,we,Xe,be.data):t.texImage2D(n.TEXTURE_2D,ae,Oe,be.width,be.height,0,we,Xe,be.data);M.generateMipmaps=!1}else U?(le&&t.texStorage2D(n.TEXTURE_2D,Ce,Oe,se.width,se.height),ge&&it(M,se,we,Xe)):t.texImage2D(n.TEXTURE_2D,0,Oe,se.width,se.height,0,we,Xe,se.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Oe,tt[0].width,tt[0].height,se.depth);for(let ae=0,ee=tt.length;ae<ee;ae++)if(be=tt[ae],M.format!==ei)if(we!==null)if(U){if(ge)if(M.layerUpdates.size>0){const Ue=bu(be.width,be.height,M.format,M.type);for(const $e of M.layerUpdates){const Lt=be.data.subarray($e*Ue/be.data.BYTES_PER_ELEMENT,($e+1)*Ue/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,$e,be.width,be.height,1,we,Lt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,se.depth,we,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Oe,be.width,be.height,se.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,be.width,be.height,se.depth,we,Xe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Oe,be.width,be.height,se.depth,0,we,Xe,be.data)}else{U&&le&&t.texStorage2D(n.TEXTURE_2D,Ce,Oe,tt[0].width,tt[0].height);for(let ae=0,ee=tt.length;ae<ee;ae++)be=tt[ae],M.format!==ei?we!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,we,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Oe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,be.width,be.height,we,Xe,be.data):t.texImage2D(n.TEXTURE_2D,ae,Oe,be.width,be.height,0,we,Xe,be.data)}else if(M.isDataArrayTexture)if(U){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Oe,se.width,se.height,se.depth),ge)if(M.layerUpdates.size>0){const ae=bu(se.width,se.height,M.format,M.type);for(const ee of M.layerUpdates){const Ue=se.data.subarray(ee*ae/se.data.BYTES_PER_ELEMENT,(ee+1)*ae/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,we,Xe,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,Xe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,se.width,se.height,se.depth,0,we,Xe,se.data);else if(M.isData3DTexture)U?(le&&t.texStorage3D(n.TEXTURE_3D,Ce,Oe,se.width,se.height,se.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,Xe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,se.width,se.height,se.depth,0,we,Xe,se.data);else if(M.isFramebufferTexture){if(le)if(U)t.texStorage2D(n.TEXTURE_2D,Ce,Oe,se.width,se.height);else{let ae=se.width,ee=se.height;for(let Ue=0;Ue<Ce;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,Oe,ae,ee,0,we,Xe,null),ae>>=1,ee>>=1}}else if(tt.length>0){if(U&&le){const ae=Je(tt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Oe,ae.width,ae.height)}for(let ae=0,ee=tt.length;ae<ee;ae++)be=tt[ae],U?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,we,Xe,be):t.texImage2D(n.TEXTURE_2D,ae,Oe,we,Xe,be);M.generateMipmaps=!1}else if(U){if(le){const ae=Je(se);t.texStorage2D(n.TEXTURE_2D,Ce,Oe,ae.width,ae.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Xe,se)}else t.texImage2D(n.TEXTURE_2D,0,Oe,we,Xe,se);p(M)&&m(W),Ne.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function te(E,M,O){if(M.image.length!==6)return;const W=et(E,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);const q=i.get(ie);if(ie.version!==q.__version||W===!0){t.activeTexture(n.TEXTURE0+O);const Ne=dt.getPrimaries(dt.workingColorSpace),ue=M.colorSpace===Gi?null:dt.getPrimaries(M.colorSpace),De=M.colorSpace===Gi||Ne===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,we=[];for(let ee=0;ee<6;ee++)!Ie&&!se?we[ee]=x(M.image[ee],!0,r.maxCubemapSize):we[ee]=se?M.image[ee].image:M.image[ee],we[ee]=Ze(M,we[ee]);const Xe=we[0],Oe=o.convert(M.format,M.colorSpace),be=o.convert(M.type),tt=y(M.internalFormat,Oe,be,M.colorSpace),U=M.isVideoTexture!==!0,le=q.__version===void 0||W===!0,ge=ie.dataReady;let Ce=T(M,Xe);Ve(n.TEXTURE_CUBE_MAP,M);let ae;if(Ie){U&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,tt,Xe.width,Xe.height);for(let ee=0;ee<6;ee++){ae=we[ee].mipmaps;for(let Ue=0;Ue<ae.length;Ue++){const $e=ae[Ue];M.format!==ei?Oe!==null?U?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue,tt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue,0,0,$e.width,$e.height,Oe,be,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue,tt,$e.width,$e.height,0,Oe,be,$e.data)}}}else{if(ae=M.mipmaps,U&&le){ae.length>0&&Ce++;const ee=Je(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,tt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,we[ee].width,we[ee].height,Oe,be,we[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,tt,we[ee].width,we[ee].height,0,Oe,be,we[ee].data);for(let Ue=0;Ue<ae.length;Ue++){const Lt=ae[Ue].image[ee].image;U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue+1,0,0,Lt.width,Lt.height,Oe,be,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue+1,tt,Lt.width,Lt.height,0,Oe,be,Lt.data)}}else{U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Oe,be,we[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,tt,Oe,be,we[ee]);for(let Ue=0;Ue<ae.length;Ue++){const $e=ae[Ue];U?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue+1,0,0,Oe,be,$e.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue+1,tt,Oe,be,$e.image[ee])}}}p(M)&&m(n.TEXTURE_CUBE_MAP),q.__version=ie.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ye(E,M,O,W,ie,q){const Ne=o.convert(O.format,O.colorSpace),ue=o.convert(O.type),De=y(O.internalFormat,Ne,ue,O.colorSpace),Ie=i.get(M),se=i.get(O);if(se.__renderTarget=M,!Ie.__hasExternalTextures){const we=Math.max(1,M.width>>q),Xe=Math.max(1,M.height>>q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,q,De,we,Xe,M.depth,0,Ne,ue,null):t.texImage2D(ie,q,De,we,Xe,0,Ne,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,ie,se.__webglTexture,0,pe(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,ie,se.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(E,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){const W=M.depthTexture,ie=W&&W.isDepthTexture?W.type:null,q=_(M.stencilBuffer,ie),Ne=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=pe(M);oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,q,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,E)}else{const W=M.textures;for(let ie=0;ie<W.length;ie++){const q=W[ie],Ne=o.convert(q.format,q.colorSpace),ue=o.convert(q.type),De=y(q.internalFormat,Ne,ue,q.colorSpace),Ie=pe(M);O&&oe(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,De,M.width,M.height):oe(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,De,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,De,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const ie=W.__webglTexture,q=pe(M);if(M.depthTexture.format===Yo)oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(M.depthTexture.format===Ko)oe(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function at(E){const M=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const W=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",ie)};W.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=W}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const W=E.texture.mipmaps;W&&W.length>0?Re(M.__webglFramebuffer[0],E):Re(M.__webglFramebuffer,E)}else if(O){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=n.createRenderbuffer(),Fe(M.__webglDepthbuffer[W],E,!1);else{const ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,q)}}else{const W=E.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Fe(M.__webglDepthbuffer,E,!1);else{const ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(E,M,O){const W=i.get(E);M!==void 0&&ye(W.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&at(E)}function P(E){const M=E.texture,O=i.get(E),W=i.get(M);E.addEventListener("dispose",R);const ie=E.textures,q=E.isWebGLCubeRenderTarget===!0,Ne=ie.length>1;if(Ne||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=M.version,s.memory.textures++),q){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let De=0;De<M.mipmaps.length;De++)O.__webglFramebuffer[ue][De]=n.createFramebuffer()}else O.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)O.__webglFramebuffer[ue]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let ue=0,De=ie.length;ue<De;ue++){const Ie=i.get(ie[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&oe(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const De=ie[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);const Ie=o.convert(De.format,De.colorSpace),se=o.convert(De.type),we=y(De.internalFormat,Ie,se,De.colorSpace,E.isXRRenderTarget===!0),Xe=pe(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,we,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)ye(O.__webglFramebuffer[ue][De],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,De);else ye(O.__webglFramebuffer[ue],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(M)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ue=0,De=ie.length;ue<De;ue++){const Ie=ie[ue],se=i.get(Ie);let we=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(we=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,se.__webglTexture),Ve(we,Ie),ye(O.__webglFramebuffer,E,Ie,n.COLOR_ATTACHMENT0+ue,we,0),p(Ie)&&m(we)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,W.__webglTexture),Ve(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let De=0;De<M.mipmaps.length;De++)ye(O.__webglFramebuffer[De],E,M,n.COLOR_ATTACHMENT0,ue,De);else ye(O.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,ue,0);p(M)&&m(ue),t.unbindTexture()}E.depthBuffer&&at(E)}function re(E){const M=E.textures;for(let O=0,W=M.length;O<W;O++){const ie=M[O];if(p(ie)){const q=v(E),Ne=i.get(ie).__webglTexture;t.bindTexture(q,Ne),m(q),t.unbindTexture()}}}const Q=[],Z=[];function J(E){if(E.samples>0){if(oe(E)===!1){const M=E.textures,O=E.width,W=E.height;let ie=n.COLOR_BUFFER_BIT;const q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(E),ue=M.length>1;if(ue)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const De=E.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const se=i.get(M[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,O,W,0,0,O,W,ie,n.NEAREST),c===!0&&(Q.length=0,Z.length=0,Q.push(n.COLOR_ATTACHMENT0+Ie),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Q.push(q),Z.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ie]);const se=i.get(M[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pe(E){return Math.min(r.maxSamples,E.samples)}function oe(E){const M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(E){const M=s.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Ze(E,M){const O=E.colorSpace,W=E.format,ie=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==ao&&O!==Gi&&(dt.getTransfer(O)===yt?(W!==ei||ie!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Je(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=$,this.setTextureCube=X,this.rebindTextures=Pt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=oe}function U_(n,e){function t(i,r=Gi){let o;const s=dt.getTransfer(r);if(i===pi)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mf)return n.BYTE;if(i===yf)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===xr)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===ss)return n.HALF_FLOAT;if(i===wf)return n.ALPHA;if(i===Ef)return n.RGB;if(i===ei)return n.RGBA;if(i===Yo)return n.DEPTH_COMPONENT;if(i===Ko)return n.DEPTH_STENCIL;if(i===Vl)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===Tf)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Ks||i===js||i===Js||i===Zs)if(s===yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ks)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ks)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===js)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Js)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Yc||i===Kc||i===jc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===qc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jc||i===Zc||i===$c)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Jc||i===Zc)return s===yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===$c)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qc||i===el||i===tl||i===nl||i===il||i===rl||i===ol||i===sl||i===al||i===cl||i===ll||i===hl||i===ul||i===fl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Qc)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return s===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===pl||i===ml)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===dl)return s===yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===xl||i===_l||i===vl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===gl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`;class O_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Di({vertexShader:N_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k_ extends po{constructor(e,t){super();const i=this;let r=null,o=1,s=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",p=new O_,m={},v=t.getContextAttributes();let y=null,_=null;const T=[],A=[],R=new fe;let C=null;const S=new Dn;S.viewport=new bt;const b=new Dn;b.viewport=new bt;const D=[S,b],k=new rm;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=T[K];return te===void 0&&(te=new rc,T[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=T[K];return te===void 0&&(te=new rc,T[K]=te),te.getGripSpace()},this.getHand=function(K){let te=T[K];return te===void 0&&(te=new rc,T[K]=te),te.getHandSpace()};function V(K){const te=A.indexOf(K.inputSource);if(te===-1)return;const ye=T[te];ye!==void 0&&(ye.update(K.inputSource,K.frame,l||s),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function Y(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",$);for(let K=0;K<T.length;K++){const te=A[K];te!==null&&(A[K]=null,T[K].disconnect(te))}G=null,j=null,p.reset();for(const K in m)delete m[K];e.setRenderTarget(y),d=null,f=null,u=null,r=null,_=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Fe=null,Re=null;v.depth&&(Re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?Ko:Yo,Fe=v.stencil?qo:xr);const at={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(at),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new _r(f.textureWidth,f.textureHeight,{format:ei,type:pi,depthTexture:new kf(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _r(d.framebufferWidth,d.framebufferHeight,{format:ei,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(K){for(let te=0;te<K.removed.length;te++){const ye=K.removed[te],Fe=A.indexOf(ye);Fe>=0&&(A[Fe]=null,T[Fe].disconnect(ye))}for(let te=0;te<K.added.length;te++){const ye=K.added[te];let Fe=A.indexOf(ye);if(Fe===-1){for(let at=0;at<T.length;at++)if(at>=A.length){A.push(ye),Fe=at;break}else if(A[at]===null){A[at]=ye,Fe=at;break}if(Fe===-1)break}const Re=T[Fe];Re&&Re.connect(ye)}}const X=new I,de=new I;function B(K,te,ye){X.setFromMatrixPosition(te.matrixWorld),de.setFromMatrixPosition(ye.matrixWorld);const Fe=X.distanceTo(de),Re=te.projectionMatrix.elements,at=ye.projectionMatrix.elements,Pt=Re[14]/(Re[10]-1),P=Re[14]/(Re[10]+1),re=(Re[9]+1)/Re[5],Q=(Re[9]-1)/Re[5],Z=(Re[8]-1)/Re[0],J=(at[8]+1)/at[0],pe=Pt*Z,oe=Pt*J,me=Fe/(-Z+J),Ze=me*-Z;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ze),K.translateZ(me),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Re[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Je=Pt+me,E=P+me,M=pe-Ze,O=oe+(Fe-Ze),W=re*P/E*Je,ie=Q*P/E*Je;K.projectionMatrix.makePerspective(M,O,W,ie,Je,E),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Me(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,ye=K.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),k.near=b.near=S.near=te,k.far=b.far=S.far=ye,(G!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,j=k.far),k.layers.mask=K.layers.mask|6,S.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const Fe=K.parent,Re=k.cameras;Me(k,Fe);for(let at=0;at<Re.length;at++)Me(Re[at],Fe);Re.length===2?B(k,S,b):k.projectionMatrix.copy(S.projectionMatrix),Ve(K,k,Fe)};function Ve(K,te,ye){ye===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=jo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(K){return m[K]};let et=null;function ht(K,te){if(h=te.getViewerPose(l||s),g=te,h!==null){const ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Fe=!1;ye.length!==k.cameras.length&&(k.cameras.length=0,Fe=!0);for(let P=0;P<ye.length;P++){const re=ye[P];let Q=null;if(d!==null)Q=d.getViewport(re);else{const J=u.getViewSubImage(f,re);Q=J.viewport,P===0&&(e.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(_))}let Z=D[P];Z===void 0&&(Z=new Dn,Z.layers.enable(P),Z.viewport=new bt,D[P]=Z),Z.matrix.fromArray(re.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(re.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Q.x,Q.y,Q.width,Q.height),P===0&&(k.matrix.copy(Z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Fe===!0&&k.cameras.push(Z)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const P=u.getDepthInformation(ye[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<ye.length;P++){const re=ye[P].camera;if(re){let Q=m[re];Q||(Q=new Bf,m[re]=Q);const Z=u.getCameraImage(re);Q.sourceTexture=Z}}}}for(let ye=0;ye<T.length;ye++){const Fe=A[ye],Re=T[ye];Fe!==null&&Re!==void 0&&Re.update(Fe,te,l||s)}et&&et(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const it=new Zf;it.setAnimationLoop(ht),this.setAnimationLoop=function(K){et=K},this.dispose=function(){}}}const rr=new Yn,B_=new wt;function z_(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Uf(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,rr.copy(_),rr.x*=-1,rr.y*=-1,rr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),p.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(rr)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function H_(n,e,t,i){let r={},o={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=r[v.id];_===void 0&&(g(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",p));const T=y.program;i.updateUBOMapping(v,T);const A=e.render.frame;o[v.id]!==A&&(f(v),o[v.id]=A)}function h(v){const y=u();v.__bindingPointIndex=y;const _=n.createBuffer(),T=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=r[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,R=_.length;A<R;A++){const C=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,b=C.length;S<b;S++){const D=C[S];if(d(D,A,S,T)===!0){const k=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let j=0;for(let V=0;V<G.length;V++){const Y=G[V],$=x(Y);typeof Y=="number"||typeof Y=="boolean"?(D.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+j,D.__data)):Y.isMatrix3?(D.__data[0]=Y.elements[0],D.__data[1]=Y.elements[1],D.__data[2]=Y.elements[2],D.__data[3]=0,D.__data[4]=Y.elements[3],D.__data[5]=Y.elements[4],D.__data[6]=Y.elements[5],D.__data[7]=0,D.__data[8]=Y.elements[6],D.__data[9]=Y.elements[7],D.__data[10]=Y.elements[8],D.__data[11]=0):(Y.toArray(D.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,T){const A=v.value,R=y+"_"+_;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{const C=T[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(v){const y=v.uniforms;let _=0;const T=16;for(let R=0,C=y.length;R<C;R++){const S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,D=S.length;b<D;b++){const k=S[b],G=Array.isArray(k.value)?k.value:[k.value];for(let j=0,V=G.length;j<V;j++){const Y=G[j],$=x(Y),X=_%T,de=X%$.boundary,B=X+de;_+=de,B!==0&&T-B<$.storage&&(_+=T-B),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=$.storage}}}const A=_%T;return A>0&&(_+=T-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const _=s.indexOf(y.__bindingPointIndex);s.splice(_,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function m(){for(const v in r)n.deleteBuffer(r[v]);s=[],r={},o={}}return{bind:c,update:l,dispose:m}}class G_{constructor(e={}){const{canvas:t=zp(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=Pn;let A=0,R=0,C=null,S=-1,b=null;const D=new bt,k=new bt;let G=null;const j=new ot(0);let V=0,Y=t.width,$=t.height,X=1,de=null,B=null;const Me=new bt(0,0,Y,$),Ve=new bt(0,0,Y,$);let et=!1;const ht=new $l;let it=!1,K=!1;const te=new wt,ye=new I,Fe=new bt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function Pt(){return C===null?X:1}let P=i;function re(w,N){return t.getContext(w,N)}try{const w={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bl}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),P===null){const N="webgl2";if(P=re(N,w),P===null)throw re(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,Z,J,pe,oe,me,Ze,Je,E,M,O,W,ie,q,Ne,ue,De,Ie,se,we,Xe,Oe,be,tt;function U(){Q=new $g(P),Q.init(),Oe=new U_(P,Q),Z=new Xg(P,Q,e,Oe),J=new D_(P,Q),Z.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),pe=new tx(P),oe=new v_,me=new I_(P,Q,J,oe,Z,Oe,pe),Ze=new Yg(_),Je=new Zg(_),E=new am(P),be=new Vg(P,E),M=new Qg(P,E,pe,be),O=new ix(P,M,E,pe),se=new nx(P,Z,me),ue=new qg(oe),W=new __(_,Ze,Je,Q,Z,be,ue),ie=new z_(_,oe),q=new y_,Ne=new A_(Q),Ie=new Gg(_,Ze,Je,J,O,d,c),De=new P_(_,O,Z),tt=new H_(P,pe,Z,J),we=new Wg(P,Q,pe),Xe=new ex(P,Q,pe),pe.programs=W.programs,_.capabilities=Z,_.extensions=Q,_.properties=oe,_.renderLists=q,_.shadowMap=De,_.state=J,_.info=pe}U();const le=new k_(_,P);this.xr=le,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(Y,$,!1))},this.getSize=function(w){return w.set(Y,$)},this.setSize=function(w,N,z=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,$=N,t.width=Math.floor(w*X),t.height=Math.floor(N*X),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*X,$*X).floor()},this.setDrawingBufferSize=function(w,N,z){Y=w,$=N,X=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,N,z,H){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,N,z,H),J.viewport(D.copy(Me).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,N,z,H){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,N,z,H),J.scissor(k.copy(Ve).multiplyScalar(X).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){J.setScissorTest(et=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){B=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let H=0;if(w){let F=!1;if(C!==null){const ce=C.texture.format;F=ce===ql||ce===Xl||ce===Wl}if(F){const ce=C.texture.type,Se=ce===pi||ce===xr||ce===Xo||ce===qo||ce===Hl||ce===Gl,Pe=Ie.getClearColor(),Te=Ie.getClearAlpha(),We=Pe.r,Ye=Pe.g,ze=Pe.b;Se?(g[0]=We,g[1]=Ye,g[2]=ze,g[3]=Te,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=We,x[1]=Ye,x[2]=ze,x[3]=Te,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ie.dispose(),q.dispose(),Ne.dispose(),oe.dispose(),Ze.dispose(),Je.dispose(),O.dispose(),be.dispose(),tt.dispose(),W.dispose(),le.dispose(),le.removeEventListener("sessionstart",ri),le.removeEventListener("sessionend",Ih),Zi.stop()};function ge(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=pe.autoReset,N=De.enabled,z=De.autoUpdate,H=De.needsUpdate,F=De.type;U(),pe.autoReset=w,De.enabled=N,De.autoUpdate=z,De.needsUpdate=H,De.type=F}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){const N=w.target;N.removeEventListener("dispose",ee),Ue(N)}function Ue(w){$e(w),oe.remove(w)}function $e(w){const N=oe.get(w).programs;N!==void 0&&(N.forEach(function(z){W.releaseProgram(z)}),w.isShaderMaterial&&W.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,H,F,ce){N===null&&(N=Re);const Se=F.isMesh&&F.matrixWorld.determinant()<0,Pe=Pd(w,N,z,H,F);J.setMaterial(H,Se);let Te=z.index,We=1;if(H.wireframe===!0){if(Te=M.getWireframeAttribute(z),Te===void 0)return;We=2}const Ye=z.drawRange,ze=z.attributes.position;let ct=Ye.start*We,Mt=(Ye.start+Ye.count)*We;ce!==null&&(ct=Math.max(ct,ce.start*We),Mt=Math.min(Mt,(ce.start+ce.count)*We)),Te!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,Te.count)):ze!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,ze.count));const Gt=Mt-ct;if(Gt<0||Gt===1/0)return;be.setup(F,H,Pe,z,Te);let Ut,Et=we;if(Te!==null&&(Ut=E.get(Te),Et=Xe,Et.setIndex(Ut)),F.isMesh)H.wireframe===!0?(J.setLineWidth(H.wireframeLinewidth*Pt()),Et.setMode(P.LINES)):Et.setMode(P.TRIANGLES);else if(F.isLine){let He=H.linewidth;He===void 0&&(He=1),J.setLineWidth(He*Pt()),F.isLineSegments?Et.setMode(P.LINES):F.isLineLoop?Et.setMode(P.LINE_LOOP):Et.setMode(P.LINE_STRIP)}else F.isPoints?Et.setMode(P.POINTS):F.isSprite&&Et.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const He=F._multiDrawStarts,kt=F._multiDrawCounts,ft=F._multiDrawCount,Tn=Te?E.get(Te).bytesPerElement:1,Rr=oe.get(H).currentProgram.getUniforms();for(let An=0;An<ft;An++)Rr.setValue(P,"_gl_DrawID",An),Et.render(He[An]/Tn,kt[An])}else if(F.isInstancedMesh)Et.renderInstances(ct,Gt,F.count);else if(z.isInstancedBufferGeometry){const He=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,kt=Math.min(z.instanceCount,He);Et.renderInstances(ct,Gt,kt)}else Et.render(ct,Gt)};function Lt(w,N,z){w.transparent===!0&&w.side===ai&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,gs(w,N,z),w.side=Li,w.needsUpdate=!0,gs(w,N,z),w.side=ai):gs(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),m=Ne.get(z),m.init(N),y.push(m),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const H=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ce=F.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){const Pe=ce[Se];Lt(Pe,z,F),H.add(Pe)}else Lt(ce,z,F),H.add(ce)}),m=y.pop(),H},this.compileAsync=function(w,N,z=null){const H=this.compile(w,N,z);return new Promise(F=>{function ce(){if(H.forEach(function(Se){oe.get(Se).currentProgram.isReady()&&H.delete(Se)}),H.size===0){F(w);return}setTimeout(ce,10)}Q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let gt=null;function _i(w){gt&&gt(w)}function ri(){Zi.stop()}function Ih(){Zi.start()}const Zi=new Zf;Zi.setAnimationLoop(_i),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){gt=w,le.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},le.addEventListener("sessionstart",ri),le.addEventListener("sessionend",Ih),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,C),m=Ne.get(w,y.length),m.init(N),y.push(m),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ht.setFromProjectionMatrix(te,hi,N.reversedDepth),K=this.localClippingEnabled,it=ue.init(this.clippingPlanes,K),p=q.get(w,v.length),p.init(),v.push(p),le.enabled===!0&&le.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&Na(ce,N,-1/0,_.sortObjects)}Na(w,N,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(de,B),at=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,at&&Ie.addToRenderList(p,w),this.info.render.frame++,it===!0&&ue.beginShadows();const z=m.state.shadowsArray;De.render(z,w,N),it===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){const ce=N.cameras;if(F.length>0)for(let Se=0,Pe=ce.length;Se<Pe;Se++){const Te=ce[Se];Nh(H,F,w,Te)}at&&Ie.render(w);for(let Se=0,Pe=ce.length;Se<Pe;Se++){const Te=ce[Se];Uh(p,w,Te,Te.viewport)}}else F.length>0&&Nh(H,F,w,N),at&&Ie.render(w),Uh(p,w,N);C!==null&&R===0&&(me.updateMultisampleRenderTarget(C),me.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,N),be.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],it===!0&&ue.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Na(w,N,z,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ht.intersectsSprite(w)){H&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);const Se=O.update(w),Pe=w.material;Pe.visible&&p.push(w,Se,Pe,z,Fe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ht.intersectsObject(w))){const Se=O.update(w),Pe=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Fe.copy(Se.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(Pe)){const Te=Se.groups;for(let We=0,Ye=Te.length;We<Ye;We++){const ze=Te[We],ct=Pe[ze.materialIndex];ct&&ct.visible&&p.push(w,Se,ct,z,Fe.z,ze)}}else Pe.visible&&p.push(w,Se,Pe,z,Fe.z,null)}}const ce=w.children;for(let Se=0,Pe=ce.length;Se<Pe;Se++)Na(ce[Se],N,z,H)}function Uh(w,N,z,H){const F=w.opaque,ce=w.transmissive,Se=w.transparent;m.setupLightsView(z),it===!0&&ue.setGlobalState(_.clippingPlanes,z),H&&J.viewport(D.copy(H)),F.length>0&&ms(F,N,z),ce.length>0&&ms(ce,N,z),Se.length>0&&ms(Se,N,z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Nh(w,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new _r(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ss:pi,minFilter:fr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const ce=m.state.transmissionRenderTarget[H.id],Se=H.viewport||D;ce.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);const Pe=_.getRenderTarget(),Te=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(ce),_.getClearColor(j),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),at&&Ie.render(z);const Ye=_.toneMapping;_.toneMapping=Ki;const ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),it===!0&&ue.setGlobalState(_.clippingPlanes,H),ms(w,z,H),me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Mt=0,Gt=N.length;Mt<Gt;Mt++){const Ut=N[Mt],Et=Ut.object,He=Ut.geometry,kt=Ut.material,ft=Ut.group;if(kt.side===ai&&Et.layers.test(H.layers)){const Tn=kt.side;kt.side=xn,kt.needsUpdate=!0,Fh(Et,z,H,He,kt,ft),kt.side=Tn,kt.needsUpdate=!0,ct=!0}}ct===!0&&(me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce))}_.setRenderTarget(Pe,Te,We),_.setClearColor(j,V),ze!==void 0&&(H.viewport=ze),_.toneMapping=Ye}function ms(w,N,z){const H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ce=w.length;F<ce;F++){const Se=w[F],Pe=Se.object,Te=Se.geometry,We=Se.group;let Ye=Se.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),Pe.layers.test(z.layers)&&Fh(Pe,N,z,Te,Ye,We)}}function Fh(w,N,z,H,F,ce){w.onBeforeRender(_,N,z,H,F,ce),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,z,H,w,ce),F.transparent===!0&&F.side===ai&&F.forceSinglePass===!1?(F.side=xn,F.needsUpdate=!0,_.renderBufferDirect(z,N,H,F,w,ce),F.side=Li,F.needsUpdate=!0,_.renderBufferDirect(z,N,H,F,w,ce),F.side=ai):_.renderBufferDirect(z,N,H,F,w,ce),w.onAfterRender(_,N,z,H,F,ce)}function gs(w,N,z){N.isScene!==!0&&(N=Re);const H=oe.get(w),F=m.state.lights,ce=m.state.shadowsArray,Se=F.state.version,Pe=W.getParameters(w,F.state,ce,N,z),Te=W.getProgramCacheKey(Pe);let We=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?Je:Ze).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,We===void 0&&(w.addEventListener("dispose",ee),We=new Map,H.programs=We);let Ye=We.get(Te);if(Ye!==void 0){if(H.currentProgram===Ye&&H.lightsStateVersion===Se)return kh(w,Pe),Ye}else Pe.uniforms=W.getUniforms(w),w.onBeforeCompile(Pe,_),Ye=W.acquireProgram(Pe,Te),We.set(Te,Ye),H.uniforms=Pe.uniforms;const ze=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ze.clippingPlanes=ue.uniform),kh(w,Pe),H.needsLights=Dd(w),H.lightsStateVersion=Se,H.needsLights&&(ze.ambientLightColor.value=F.state.ambient,ze.lightProbe.value=F.state.probe,ze.directionalLights.value=F.state.directional,ze.directionalLightShadows.value=F.state.directionalShadow,ze.spotLights.value=F.state.spot,ze.spotLightShadows.value=F.state.spotShadow,ze.rectAreaLights.value=F.state.rectArea,ze.ltc_1.value=F.state.rectAreaLTC1,ze.ltc_2.value=F.state.rectAreaLTC2,ze.pointLights.value=F.state.point,ze.pointLightShadows.value=F.state.pointShadow,ze.hemisphereLights.value=F.state.hemi,ze.directionalShadowMap.value=F.state.directionalShadowMap,ze.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ze.spotShadowMap.value=F.state.spotShadowMap,ze.spotLightMatrix.value=F.state.spotLightMatrix,ze.spotLightMap.value=F.state.spotLightMap,ze.pointShadowMap.value=F.state.pointShadowMap,ze.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ye,H.uniformsList=null,Ye}function Oh(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function kh(w,N){const z=oe.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Pd(w,N,z,H,F){N.isScene!==!0&&(N=Re),me.resetTextureUnits();const ce=N.fog,Se=H.isMeshStandardMaterial?N.environment:null,Pe=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ao,Te=(H.isMeshStandardMaterial?Je:Ze).get(H.envMap||Se),We=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ye=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ze=!!z.morphAttributes.position,ct=!!z.morphAttributes.normal,Mt=!!z.morphAttributes.color;let Gt=Ki;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Gt=_.toneMapping);const Ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Et=Ut!==void 0?Ut.length:0,He=oe.get(H),kt=m.state.lights;if(it===!0&&(K===!0||w!==b)){const un=w===b&&H.id===S;ue.setState(H,w,un)}let ft=!1;H.version===He.__version?(He.needsLights&&He.lightsStateVersion!==kt.state.version||He.outputColorSpace!==Pe||F.isBatchedMesh&&He.batching===!1||!F.isBatchedMesh&&He.batching===!0||F.isBatchedMesh&&He.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&He.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&He.instancing===!1||!F.isInstancedMesh&&He.instancing===!0||F.isSkinnedMesh&&He.skinning===!1||!F.isSkinnedMesh&&He.skinning===!0||F.isInstancedMesh&&He.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&He.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&He.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&He.instancingMorph===!1&&F.morphTexture!==null||He.envMap!==Te||H.fog===!0&&He.fog!==ce||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ue.numPlanes||He.numIntersection!==ue.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Ye||He.morphTargets!==ze||He.morphNormals!==ct||He.morphColors!==Mt||He.toneMapping!==Gt||He.morphTargetsCount!==Et)&&(ft=!0):(ft=!0,He.__version=H.version);let Tn=He.currentProgram;ft===!0&&(Tn=gs(H,N,F));let Rr=!1,An=!1,So=!1;const Bt=Tn.getUniforms(),Gn=He.uniforms;if(J.useProgram(Tn.program)&&(Rr=!0,An=!0,So=!0),H.id!==S&&(S=H.id,An=!0),Rr||b!==w){J.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Bt.setValue(P,"projectionMatrix",w.projectionMatrix),Bt.setValue(P,"viewMatrix",w.matrixWorldInverse);const Mn=Bt.map.cameraPosition;Mn!==void 0&&Mn.setValue(P,ye.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Bt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Bt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,An=!0,So=!0)}if(F.isSkinnedMesh){Bt.setOptional(P,F,"bindMatrix"),Bt.setOptional(P,F,"bindMatrixInverse");const un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Bt.setValue(P,"boneTexture",un.boneTexture,me))}F.isBatchedMesh&&(Bt.setOptional(P,F,"batchingTexture"),Bt.setValue(P,"batchingTexture",F._matricesTexture,me),Bt.setOptional(P,F,"batchingIdTexture"),Bt.setValue(P,"batchingIdTexture",F._indirectTexture,me),Bt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Bt.setValue(P,"batchingColorTexture",F._colorsTexture,me));const Vn=z.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&se.update(F,z,Tn),(An||He.receiveShadow!==F.receiveShadow)&&(He.receiveShadow=F.receiveShadow,Bt.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Gn.envMap.value=Te,Gn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Gn.envMapIntensity.value=N.environmentIntensity),An&&(Bt.setValue(P,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Ld(Gn,So),ce&&H.fog===!0&&ie.refreshFogUniforms(Gn,ce),ie.refreshMaterialUniforms(Gn,H,X,$,m.state.transmissionRenderTarget[w.id]),$s.upload(P,Oh(He),Gn,me)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($s.upload(P,Oh(He),Gn,me),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Bt.setValue(P,"center",F.center),Bt.setValue(P,"modelViewMatrix",F.modelViewMatrix),Bt.setValue(P,"normalMatrix",F.normalMatrix),Bt.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const un=H.uniformsGroups;for(let Mn=0,Fa=un.length;Mn<Fa;Mn++){const $i=un[Mn];tt.update($i,Tn),tt.bind($i,Tn)}}return Tn}function Ld(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Dd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,z){const H=oe.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),oe.get(w.texture).__webglTexture=N,oe.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const z=oe.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const Id=P.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){C=w,A=N,R=z;let H=!0,F=null,ce=!1,Se=!1;if(w){const Te=oe.get(w);if(Te.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)me.setupRenderTarget(w);else if(Te.__hasExternalTextures)me.rebindTextures(w,oe.get(w.texture).__webglTexture,oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ze=w.depthTexture;if(Te.__boundDepthTexture!==ze){if(ze!==null&&oe.has(ze)&&(w.width!==ze.image.width||w.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(w)}}const We=w.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Se=!0);const Ye=oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?F=Ye[N][z]:F=Ye[N],ce=!0):w.samples>0&&me.useMultisampledRTT(w)===!1?F=oe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ye)?F=Ye[z]:F=Ye,D.copy(w.viewport),k.copy(w.scissor),G=w.scissorTest}else D.copy(Me).multiplyScalar(X).floor(),k.copy(Ve).multiplyScalar(X).floor(),G=et;if(z!==0&&(F=Id),J.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&J.drawBuffers(w,F),J.viewport(D),J.scissor(k),J.setScissorTest(G),ce){const Te=oe.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,z)}else if(Se){const Te=N;for(let We=0;We<w.textures.length;We++){const Ye=oe.get(w.textures[We]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+We,Ye.__webglTexture,z,Te)}}else if(w!==null&&z!==0){const Te=oe.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,N,z,H,F,ce,Se,Pe=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){J.bindFramebuffer(P.FRAMEBUFFER,Te);try{const We=w.textures[Pe],Ye=We.format,ze=We.type;if(!Z.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&z>=0&&z<=w.height-F&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(N,z,H,F,Oe.convert(Ye),Oe.convert(ze),ce))}finally{const We=C!==null?oe.get(C).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,H,F,ce,Se,Pe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(N>=0&&N<=w.width-H&&z>=0&&z<=w.height-F){J.bindFramebuffer(P.FRAMEBUFFER,Te);const We=w.textures[Pe],Ye=We.format,ze=We.type;if(!Z.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(N,z,H,F,Oe.convert(Ye),Oe.convert(ze),0);const Mt=C!==null?oe.get(C).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Mt);const Gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Hp(P,Gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(ct),P.deleteSync(Gt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,z=0){const H=Math.pow(2,-z),F=Math.floor(w.image.width*H),ce=Math.floor(w.image.height*H),Se=N!==null?N.x:0,Pe=N!==null?N.y:0;me.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,Se,Pe,F,ce),J.unbindTexture()};const Ud=P.createFramebuffer(),Nd=P.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,H=null,F=0,ce=null){ce===null&&(F!==0?(Jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=F,F=0):ce=0);let Se,Pe,Te,We,Ye,ze,ct,Mt,Gt;const Ut=w.isCompressedTexture?w.mipmaps[ce]:w.image;if(z!==null)Se=z.max.x-z.min.x,Pe=z.max.y-z.min.y,Te=z.isBox3?z.max.z-z.min.z:1,We=z.min.x,Ye=z.min.y,ze=z.isBox3?z.min.z:0;else{const Vn=Math.pow(2,-F);Se=Math.floor(Ut.width*Vn),Pe=Math.floor(Ut.height*Vn),w.isDataArrayTexture?Te=Ut.depth:w.isData3DTexture?Te=Math.floor(Ut.depth*Vn):Te=1,We=0,Ye=0,ze=0}H!==null?(ct=H.x,Mt=H.y,Gt=H.z):(ct=0,Mt=0,Gt=0);const Et=Oe.convert(N.format),He=Oe.convert(N.type);let kt;N.isData3DTexture?(me.setTexture3D(N,0),kt=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(me.setTexture2DArray(N,0),kt=P.TEXTURE_2D_ARRAY):(me.setTexture2D(N,0),kt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);const ft=P.getParameter(P.UNPACK_ROW_LENGTH),Tn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Rr=P.getParameter(P.UNPACK_SKIP_PIXELS),An=P.getParameter(P.UNPACK_SKIP_ROWS),So=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);const Bt=w.isDataArrayTexture||w.isData3DTexture,Gn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const Vn=oe.get(w),un=oe.get(N),Mn=oe.get(Vn.__renderTarget),Fa=oe.get(un.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Mn.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let $i=0;$i<Te;$i++)Bt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(w).__webglTexture,F,ze+$i),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.get(N).__webglTexture,ce,Gt+$i)),P.blitFramebuffer(We,Ye,Se,Pe,ct,Mt,Se,Pe,P.DEPTH_BUFFER_BIT,P.NEAREST);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||oe.has(w)){const Vn=oe.get(w),un=oe.get(N);J.bindFramebuffer(P.READ_FRAMEBUFFER,Ud),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Nd);for(let Mn=0;Mn<Te;Mn++)Bt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vn.__webglTexture,F,ze+Mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vn.__webglTexture,F),Gn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,ce,Gt+Mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,ce),F!==0?P.blitFramebuffer(We,Ye,Se,Pe,ct,Mt,Se,Pe,P.COLOR_BUFFER_BIT,P.NEAREST):Gn?P.copyTexSubImage3D(kt,ce,ct,Mt,Gt+Mn,We,Ye,Se,Pe):P.copyTexSubImage2D(kt,ce,ct,Mt,We,Ye,Se,Pe);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Gn?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(kt,ce,ct,Mt,Gt,Se,Pe,Te,Et,He,Ut.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(kt,ce,ct,Mt,Gt,Se,Pe,Te,Et,Ut.data):P.texSubImage3D(kt,ce,ct,Mt,Gt,Se,Pe,Te,Et,He,Ut):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ce,ct,Mt,Se,Pe,Et,He,Ut.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ce,ct,Mt,Ut.width,Ut.height,Et,Ut.data):P.texSubImage2D(P.TEXTURE_2D,ce,ct,Mt,Se,Pe,Et,He,Ut);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rr),P.pixelStorei(P.UNPACK_SKIP_ROWS,An),P.pixelStorei(P.UNPACK_SKIP_IMAGES,So),ce===0&&N.generateMipmaps&&P.generateMipmap(kt),J.unbindTexture()},this.initRenderTarget=function(w){oe.get(w).__webglFramebuffer===void 0&&me.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?me.setTextureCube(w,0):w.isData3DTexture?me.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?me.setTexture2DArray(w,0):me.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,J.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const nd={body:2.04,step:2.8},ch=(n,e=.1)=>nd.step+n+e,es=(n,e=.1)=>nd.body+n+e,Ci=3.1,$r=ch(.27,.53),zn=11.6,Rt=12.4,In=(zn+Rt)/2,V_=46,ji=106,to=50.5,wn=70,Yu=15,W_=ji-In,ts=1.2,yn=1/60,X_=wn+zn/2+5.5,id=to-Rt-In,je=(n,e,t)=>Math.min(t,Math.max(e,n)),_n=(29.5**2+9**2)/18,Kt=-22;function lh(n,e){const t=Math.acos(1-Math.abs(e)/(2*_n));return{start:n,offset:e,arc:t*_n,length:2*_n*Math.sin(t)}}const q_=lh(0,-18),ho=lh(Kt,5.45),nn=125,Hn=208,hh=24,Qt=167,rd=188,ns=198,_o=232,is=_o+15,Y_=lh(0,10.4),Pi=151,vo=14.6,uh=39,Ku=20,Qs=18,El=26,ju=Kt+ho.arc,ua=Kt+ho.length,uo=ho.length-2*ho.arc;function qe(n,e=!0,t=0){if(e==="main")return{x:ho.offset+t,z:n+uo,yaw:0};if(e==="oil"&&n>nn||e==="grain"&&n>Qt){const u=e==="grain"?Qt:nn,f=qe(u),d=qe(n-u,e==="grain"?"grainCurve":!0,t);return{x:f.x+d.x,z:f.z+d.z,yaw:d.yaw}}let i=0,r=n,o=0;const{start:s,offset:a,arc:c,length:l}=e==="three"?ho:e==="grainCurve"?Y_:q_,h=n-s;if(e&&h>0)if(h>=2*c)i=a,r=s+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/_n,d=Math.sign(a)*_n*(1-Math.cos(f)),g=_n*Math.sin(f);i=u?a-d:d,r=s+(u?l-g:g),o=Math.sign(a)*f}return{x:i+t*Math.cos(o),z:r-t*Math.sin(o),yaw:o}}function K_(n,e,t){const i=qe(n-t,e),r=qe(n+t,e);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const Xi=3.35,lt=qe(wn).z,yr=wn+8.3,$n=qe(yr).z,no=yr+.5+zn/2,ea=-14.68,Kr=n=>lt+(n?13.6:-6.211),Nn=-84,j_=36,J_=34,pt=n=>n.job==="collection"||n.job==="outbound"||n.job==="grain",Un=n=>n.coupled?In+Rt/2+(n.paired?Rt:0):zn/2,_t=n=>({low:n.s-zn/2,high:n.s+Un(n)}),xc=n=>n.job==="shed"&&n.phase==="approach",Ju=n=>n.job==="shed"&&n.phase==="withdraw",Zu=n=>n.phase==="shove"||n.phase==="spot"&&n.heldRoad,Z_=n=>n.job==="inbound"&&n.phase==="draw"||pt(n)&&n.phase==="withdraw",$_=n=>n.phase==="assemble"||n.phase==="stow"||n.job==="inbound"&&n.phase==="approach",od=[{code:"D",at:-67,route:!1,direction:1,offset:2.42,clear:n=>xc(n)&&_t(n).high<=-67},{code:"J3",at:Kt-4,route:!1,direction:1,offset:es(.3,.36),clear:n=>(xc(n)||Zu(n)||$_(n))&&_t(n).high<=Kt-4},{code:"J",at:-3.9,route:!1,direction:1,offset:es(.3,.36),clear:n=>(xc(n)||Zu(n))&&_t(n).high<=-3.9},{code:"T2",at:Ku,route:!1,direction:-1,offset:Ci,clear:n=>(Ju(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&_t(n).low>=Ku},{code:"T3",at:Qs,route:"three",direction:-1,offset:Ci+.055,clear:n=>Z_(n)&&_t(n).low>=Qs||(n.phase==="arrival"||n.phase==="departure")&&n.exchangeDone&&n.electric-vo/2>=Qs},{code:"W",at:El,route:!0,direction:-1,offset:ch(.3,.45),clear:n=>pt(n)&&n.phase==="draw"&&_t(n).low>=El},{code:"S",at:-67,route:!1,direction:-1,offset:Ci,clear:n=>Ju(n)&&_t(n).low>=-67}];function Q_(n){const e=qe(n.at,n.route,-n.direction*n.offset);return{...e,yaw:e.yaw+(n.direction>0?Math.PI:0)}}function wa(n="delivery"){const e=n==="collection"||n==="outbound",t=n==="inbound",i=n==="shed";return{job:n,bays:0,s:n==="grain"?140:t?-49:i?Nn:e?86.5:26,car:n==="grain"?rd:t?204:i?J_:e?ji:V_,tail:t?204+Rt:Pi,paired:t,tailBrake:n==="outbound",electric:t?204-(Rt+vo)/2:-173,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:t,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!t,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function ev(n,e){const t={...wa(n),...e};if(e.electricCoupled===void 0&&ti(t)&&(t.exchangeDone=on(t)&&t.timer>=21,t.electricCoupled=t.job==="inbound"?t.phase==="request"||t.phase==="arrival"&&!t.exchangeDone:t.phase==="done"||t.exchangeDone,(on(t)||t.job==="inbound"&&t.phase==="request")&&(t.handbrake=!t.electricCoupled)),e.shedDoors===void 0&&mt(t)&&(t.phase!=="cold"||t.battery)&&(t.shedDoors=1),e.worksGate===void 0&&gi(t)){const i=_t(t).low<yr+.5&&_t(t).high>yr-.5;(t.heldRoad&&t.phase!=="protect"||i)&&(t.worksGate=1)}return t}const Ft=n=>n.job==="oil",St=n=>n.job==="grain",mi=n=>n.job==="outbound"||St(n),fh=n=>St(n)&&(n.phase==="hatch"||n.phase==="filling"||n.bays===2),dh=n=>_t(n).high<=Qt-4,$u=2.75,ph=.55,sd=16,ta=11,Ea=n=>n===0?$u:-$u,mh=n=>Math.abs(n.car+Ea(n.bays)-_o)<=ph;function ad(n){const e=n.phase==="filling"?n.timer:0,t=(i,r)=>je(Math.min(e-i,ta-i-e)/r,0,1);return{lid:t(0,1),spout:t(1,1),flow:e>=2&&e<ta-2,tonnes:sd*(n.bays+je((e-2)/(ta-4),0,1))}}const hs=n=>St(n)?"H43":Ft(n)?"T21":"B17",gh=n=>Math.abs(n.car-Hn)<=ts,cd=n=>Ft(n)&&["pump","withdraw","transfer","done"].includes(n.phase),xh=n=>St(n)&&!Ar(n)&&n.s>115||Ft(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),_h=18;function ld(n){const e=Ft(n)?n.phase==="done"?_h:n.phase==="transfer"?n.timer:0:0;return{time:e,hose:je(Math.min((e-1.5)/1.5,(16.5-e)/1.5),0,1),tonnes:hh*je((e-3)/12,0,1)}}const mt=n=>n.job==="shed",ti=n=>n.job==="inbound"||n.job==="outbound",on=n=>n.phase==="arrival"||n.phase==="departure",Ar=n=>n.job==="inbound"?["approach","draw","setting"].includes(n.phase):pt(n)&&["assemble","stow","withdraw","dispatch","departure","done"].includes(n.phase),Fo=n=>pt(n)||n.job==="inbound"&&!gi(n),gi=n=>mt(n)?!1:pt(n)?!Ar(n):["shove","protect","spot","mill","withdraw","done"].includes(n.phase)||xh(n),us=n=>fh(n)&&gi(n)?"grain":cd(n)?"oil":Ar(n)?"three":gi(n),vh=n=>on(n)||n.job==="inbound"&&n.phase==="request"||mi(n)&&n.phase==="done"?"main":us(n),Tl=n=>n.paired?vh(n):!0,On=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,kn=n=>n.phase==="fetch"?Math.abs(n.car+Rt-n.tail)<1e-4:hd(n),tv=n=>Math.abs(n.tail-Pi)<=2.4,Mh=n=>n.phase==="mill"&&tv(n),Ta=n=>_t(n).low-(vo-zn)>=Qs&&_t(n).high<=lt-5.5-uo,xt=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,fa=n=>Math.abs(n.s+In-n.car)<1e-4,hd=n=>Math.abs(n.car+Rt-to)<1e-4,yh=n=>Math.abs(n.car-ji)<=ts,fs=n=>!n.gateMotion&&(n.phase!=="request"||mt(n))&&(!mt(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["arrival","dispatch","departure","line","throw","filling","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),Aa=n=>n.car-Rt/2>=32&&_t(n).high<=lt-5.5,ud=n=>_t(n).low>=Nn-9.17&&_t(n).high<=Nn+9.9,Xn=n=>pt(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,br=n=>n.heldRoad&&(Xn(n)?_t(n).high<=wn-5.5:n.phase==="spot"&&_t(n).low>=wn+5.5&&_t(n).high<=nn-1),da=n=>_t(n).low>=yr+.5,ds=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function mr(n,e=!1){return n.gateMotion?null:mt(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&ud(n)&&n.shedDoors===1?"closeShed":null:e&&n.phase==="returnGate"&&da(n)&&n.worksGate===0||n.phase==="protect"&&ii(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Xn(n)?br(n):ds(n)&&da(n))?"closeWorks":null}function nv(n){const e=mt(n),t=e?"shedDoors":"worksGate",i=n.gateMotion;n[t]=je(n[t]+i*yn/(e?2.6:2.25),0,1),!(n[t]>0&&n[t]<1)&&(n.gateMotion=0,!(i>0)&&(e?(n.phase="done",n.timer=0):Ft(n)?n.phase="line":n.job==="inbound"&&(n.phase="mill")))}const pa=n=>pt(n)||n.job==="inbound"?Kt:0,bh=n=>_t(n).high<=pa(n)-4&&_t(n).low>=-67,Sh=n=>_t(n).low>=0&&_t(n).high<=wn-5.5,fd=n=>Ft(n)?_t(n).high<=n.car-Rt/2-10:mt(n)?ud(n):pt(n)?bh(n):_t(n).high<=n.car-Rt/2-3;function tn(n){switch(n.phase){case"clearI2":return Qt-7-Un(n);case"hatch":case"filling":return _o-Ea(n.bays)-In;case"stage":return j_;case"stow":return uh-In;case"request":case"approach":return n.car-In;case"returnGate":return no+3;case"neck":case"draw":case"setting":if(Xn(n)){const e=wn-8-Un(n);return n.phase==="neck"?Math.max(e,El+zn/2+1):e}return Math.max(-59,pa(n)-10-Un(n));case"protect":return pt(n)?no+3:wn-13-Un(n);case"shove":return wn-13-Un(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(Ft(n)||n.paired)?no+4:W_;case"assemble":return id;case"fetch":return n.tail-Rt-In;case"mill":return Pi-Rt-In;case"pump":return Hn-In;case"withdraw":return Ft(n)?Hn-27:mt(n)?Nn:pt(n)?Kt-13:87;default:return n.s}}function Al(n){return n.phase==="clearI2"?-1:n.phase==="hatch"?n.s>tn(n)+ph?-1:1:mt(n)&&n.phase==="withdraw"?n.s<Nn?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>tn(n)+ts?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&pt(n)?-1:1}function _c(n){return n.phase==="clearI2"&&dh(n)||n.phase==="hatch"&&mh(n)||br(n)||ds(n)&&da(n)||n.phase==="stage"&&Aa(n)||n.phase==="stow"&&Ta(n)||n.phase==="draw"&&!n.heldRoad&&bh(n)||n.phase==="shove"&&Sh(n)||n.phase==="spot"&&!n.heldRoad&&yh(n)||n.phase==="pump"&&gh(n)||Mh(n)||On(n)&&kn(n)||n.phase==="withdraw"&&fd(n)}function iv(n){if(!xt(n)||n.parked||!n.running||n.air<1||n.gateMotion||mt(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="hatch"&&mh(n))n.phase="filling",n.timer=0,fi(n);else if(n.phase==="request"&&n.job==="inbound"||n.phase==="dispatch")n.phase=n.phase==="dispatch"?"departure":"arrival",n.timer=0;else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(ii(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&_t(n).high<=wn-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&bh(n))n.phase="setting",n.timer=0;else return!1;return!0}function dd(n){return!xt(n)||!fs(n)?!1:(n.dir*=-1,!0)}function wh(n,e){var t;return!fs(n)||e>0&&((t=n.overrun)==null?void 0:t.direction)===n.dir?!1:(n.power=je(Math.round(e),0,5),n.power&&(n.brake=0),!0)}function fi(n,e=1){var t;n.brake=((t=n.overrun)==null?void 0:t.direction)===n.dir?1:je(e,0,1),n.brake&&(n.power=0)}function rv(n,e=!1){if(!xt(n)||n.gateMotion||n.overrun)return!1;const t=mr(n,e),i=Ca(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(br(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="clearI2"&&dh(n)||n.phase==="line"&&Ft(n)&&!n.heldRoad&&n.car+Rt/2<nn)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&fa(n))n.coupled?(n.handbrake=!1,n.phase=St(n)?"clearI2":mt(n)?"stage":n.job==="outbound"?"fetch":pt(n)?"returnGate":"draw"):n.coupled=!0;else if(Mh(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&kn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&Sh(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&Aa(n)||n.phase==="stow"&&Ta(n)||n.phase==="spot"&&yh(n)&&!Ft(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&gh(n)||n.phase==="assemble"&&hd(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function Rl(n){const e=Math.abs(n.s-tn(n));return On(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:je(3+(e-6)*.61,3,Yu):fs(n)?n.phase==="withdraw"&&!pt(n)&&!mt(n)?6:je(2.5+(e-4)*.55,2.5,Yu):0}function pd(n){const e=Math.abs(n.v);return e*(n.coupled?.19:.12)+e*e/((n.paired||n.bays>0)&&n.coupled?2.08:n.coupled?2.74:3.36)}function ov(n){return n.gateMotion||mt(n)&&!n.shedDoors||!xt(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")||n.signalling?!1:(fi(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function sv(n){if(!n.parked||!xt(n)||!mt(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=n.pressure=0);else return!1;return!0}function Ra(n){if(n.overrun||n.joined)return null;if(n.phase==="approach"&&!n.coupled)return{name:hs(n),gap:tn(n)-n.s};if(!n.coupled)return null;const e=_t(n).high;return On(n)?{name:n.phase==="fetch"?"G32":"T21",gap:tn(n)-n.s}:n.phase==="clearI2"?{name:"I2",gap:Math.max(0,e-Qt+4)}:n.phase==="hatch"?{name:"M · "+(n.bays+1),gap:Math.max(0,Math.abs(n.s-tn(n))-ph)}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Pi)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-Hn)-ts)}:Xn(n)?{name:"Road",gap:Math.max(0,e-wn+5.5)}:n.phase==="draw"?{name:pa(n)===Kt?"J3":"J",gap:Math.max(0,e-pa(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,tn(n)-n.s)}:n.phase==="spot"?n.paired||Ft(n)?{name:"Gate",gap:Math.max(0,no-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-ji)-ts)}:n.phase==="stow"?{name:"Track 3",gap:Ta(n)?0:Math.abs(tn(n)-n.s)}:n.phase==="stage"?{name:"Track 2",gap:Aa(n)?0:Math.abs(tn(n)-n.s)}:null}function Cl(n){if(!On(n)){const t=Ra(n);return!t||t.gap<=1e-6?"stop":t.gap<=11+pd(n)?"slow":"approach"}const e=tn(n)-n.s;return kn(n)||e<=.35&&n.v>.15?"stop":e<=11?"slow":"approach"}function Eh(n){return n.signalling?n.flag:Cl(n)}function md(n,e){if(!n.signalling||!On(n)||e!=="stop"&&(kn(n)||!fs(n)))return!1;if(e==="stop")fi(n);else if(n.dir<0&&!dd(n)||!wh(n,e==="slow"?1:4))return!1;return n.flag=e,!0}const ma=n=>n.phase==="arrival"&&qe(n.tail+Rt/2,"main").z>lt-5.5,gd=[10,6,5];function ii(n,e=!1){return!(e?ma(n):n.heldRoad)||n.timer<2.8?!1:n.traffic.every((t,i)=>Math.abs(t-(e?5.45:-18))>4.8+gd[i]/2)}const vc=(Rt+vo)/2,Qu=n=>n.electricCoupled;function Ca(n){return!on(n)||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function av(n){const e=n.phase==="arrival",t=(e?uh:n.car)-vc;if(Ca(n)&&(n.timer=19),n.timer<19){const i=e?204-vc:-173,r=n.timer/19;n.electric=t+(i-t)*(1-r)**2}else n.timer<=23?n.electric=t:n.electric-=Math.min(16,(n.timer-23)*1.6)*yn;(e?n.timer<=23:n.timer>23)&&(n.car=n.electric+vc,n.tail=n.car+Rt),n.timer>23&&n.electric<-200&&(n.phase=e?"approach":"done",n.timer=0)}function cv(n){const e=zn/2,t=-68+e,i=wn-5.5-Un(n)+1,r=lt-5.5+1-Un(n)-(Ar(n)?uo:0),o=Nn-9.17+e,s=n.worksGate===1||n.gateMotion?X_-1:no,a=(fh(n)?is:ns)-.4-Un(n),c=n.car-In;switch(n.phase){case"request":return mt(n)?[o,c]:[n.s,n.s];case"returnGate":return[s,a];case"neck":return[t,a];case"protect":return pt(n)?[s,a]:[t,yr-.5-Un(n)];case"approach":return[mt(n)?o:pt(n)?s:t,c];case"draw":return[t,pt(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?a:i:r];case"shove":return[t,i];case"spot":return[n.heldRoad?t:s,n.job==="inbound"&&!n.paired?n.tail-Rt-In:nn-1-Un(n)];case"stage":case"stow":return[t,r];case"clearI2":case"hatch":case"mill":return[s,a];case"assemble":return[t,id];case"fetch":return[s,tn(n)];case"pump":return[s,Hn+14.6-Un(n)];case"withdraw":return[mt(n)?o:pt(n)?t:Ft(n)?nn+e:s,c];default:return[n.s,n.s]}}function ef(n,e,t){const i=Math.abs(e)*3.6;t||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function lv(n,e){const t=n.dir,i=t>0?_t(n).high:_t(n).low,r=h=>t*(h-i)>=-1e-8&&t*(e-n.s+i-h)>1e-8,o=gi(n)?!0:us(n);for(const h of od)if(!(h.direction!==t||!r(h.at))&&!(h.at>0&&o!==h.route)&&!(h.code==="J"&&o==="three")&&!h.clear(n))return{at:h.at,reason:"Passed "+h.code+" at red",points:30,space:3.5};const s=gi(n),c=(s?wn:lt-(Ar(n)?uo:0))-t*5.5;if(r(c)&&(!s||!ii(n)))return{at:c,reason:"Entered an unprotected crossing",points:40,space:1};const l=yr-t*.5;return s&&n.worksGate<1&&r(l)?{at:l,reason:"Hit the closed works gate",points:50,space:0}:null}function hv(n){n.phase!=="done"&&(n.phase!=="request"||mt(n))&&(n.elapsed+=yn),n.timer+=yn;const e=[7.2,-8.5,7.2];for(let d=0;d<3;d++){const g=e[d],x=n.traffic[d],p=(x-(ma(n)?5.45:-18))*Math.sign(g)+gd[d]/2;if(d!==1&&n.traffic[d===0?2:0]-x>0&&n.traffic[d===0?2:0]-x<10||(n.heldRoad||ma(n))&&p<-5.8&&p>-7)continue;const v=x+yn*g;n.traffic[d]=v>96?-102:v<-104?89:v}if(n.phase==="done")return;if(on(n)){av(n);return}n.job==="inbound"&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+yn)),n.gateMotion&&nv(n);const t=pt(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase=St(n)?"hatch":"pump"),n.phase==="filling"){n.timer>=ta&&(n.bays++,n.phase=n.bays===2?"returnGate":"hatch",n.timer=0);return}if(n.phase==="transfer"){n.timer>=_h&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=mi(n)?"stow":t?"assemble":"shove"),n.phase==="protect"&&ii(n)&&n.worksGate===1&&(n.phase=t?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-yn),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+yn/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+yn*.46)),!n.overrun&&fd(n)&&xt(n))){n.phase=Ft(n)?"transfer":mt(n)?"shutdown":mi(n)?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flag!=="stop"&&On(n)){const d=n.flag==="slow"?2.35:12;n.v*3.6>d+.13?fi(n,n.flag==="slow"?.78:.25):n.v*3.6<d-.09?wh(n,n.flag==="slow"?1:4):(n.power=0,fi(n,0))}n.pressure+=(n.brake*n.air-n.pressure)*(n.coupled?.095:.14);const i=n.coupled&&(n.paired||n.bays>0),r=Math.abs(n.v),o=n.power===1?.165/(1+r*2.1):.31*(n.power-1),s=fs(n)&&n.power?o*(n.power===1?1:i?.53:n.coupled?.71:1):0,a=.049+.009*r+.008*r*r+n.pressure*(i?1.02:n.coupled?1.34:1.65),c=Math.max(0,r+(s-a)*yn);n.v=c===0?0:c*n.dir;const[l,h]=cv(n),u=n.s+n.v*yn,f=n.v&&!n.overrun?lv(n,u):null;if(n.s=u,f){const d=f.at-(n.dir>0?Un(n):-zn/2);n.overrun={direction:n.dir,limit:d,space:f.space},n.incident=f.reason,n.violations++,n.penalty+=f.points,ef(n,n.v,!1),fi(n)}if(n.overrun&&n.overrun.direction===n.dir){const d=je(n.overrun.limit+n.dir*n.overrun.space,l,h);(n.s-d)*n.dir>=0&&(n.s=d,n.v=0)}else if(n.s<l-1e-8||n.s>h+1e-8){const d=n.dir===1&&(n.phase==="approach"||On(n)||n.phase==="withdraw");ef(n,n.v,d),n.s=je(n.s,l,h),n.v=0,fi(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+In),n.paired&&(n.tail=n.car+Rt),n.signalling&&kn(n)&&(n.flag="stop")}const qt=.752,ga=6,xd=.18,io=.076,Vi=[{start:0,side:-1,route:!0,name:"J"},{start:Kt,side:1,route:"three",name:"J3"}],Gs={...Vi[0],name:"I1"},Vs={start:0,side:1,route:"grainCurve",name:"I2"},fo=Math.sqrt(4*_n*qt),Ti=n=>n?_n*Math.asin(fo/(_n+qt)):fo;function uv(n,e){if(e.name==="I2")return St(n)&&n.phase==="throw"?je(n.timer/1.6,0,1):Number(fh(n));if(e.name==="I1")return n.job==="oil"&&n.phase==="throw"?je(n.timer/1.6,0,1):Number(cd(n));const t=n.phase==="setting",i=je((n.timer-.38)/1.42,0,1);return e.route==="three"?n.phase==="dispatch"||n.phase==="departure"||mi(n)&&n.phase==="done"?0:t?pt(n)?i:n.job==="inbound"?1-i:0:Number(Ar(n)):t?pt(n)?1-i:i:Number(gi(n))}function tf(n,e,t,i){const r=e?-n.side:n.side,o=qe(n.start+t,e&&n.route,r*qt),s=io*(.145+.855*je(t/3.6,0,1)),a=e?1-i:i,c=qe(n.start+t,n.route,r*qt).x,h=Math.max(0,(io+s)/2-Math.abs(c-r*qt))+xd*a*(1-t/ga)**2;return{x:o.x-r*h,z:o.z,width:s}}const _d=-1.2,jr=1.45,nf=(n,e)=>n?_n*Math.asin((fo+e)/(_n+qt)):fo+e,Mc=n=>_n-Math.sqrt((_n+qt)**2-(fo+n)**2);function fv(){const n=io/2,e=.144,t=l=>Math.sqrt((_n+qt)**2-(_n-l)**2)-fo,i=t(qt-e),r=t(qt+io),o=[_d,i,0,.48,.94,jr],s=[-1,1].map(l=>{const h=u=>o.map(f=>{const d=Mc(f),g=l===1?Math.max(qt,d+e):Math.min(d,qt-e),x=Math.max(0,f-.94)*.22;return[g+l*x+u,f]});return[...h(-n),...h(n).reverse()]}),a=t(qt-io+.018),c=[[qt-n,a],[qt-n,jr],[qt+n,jr],[qt+n,r]];for(const l of[.75,1.1,jr])c.push([Mc(l)-n,l]);for(const l of[jr,1.1,.75,r,a])c.push([Mc(l)+n,l]);return[...s,c]}const Ws=Math.PI,Zn=(n,e,t)=>new I(n,e,t);function Th(n){if(n.gateMotion||n.overrun)return null;if(on(n))return Ca(n);const e=mr(n);return e||(n.phase==="line"||n.phase==="clearI2"&&dh(n)?"points":n.phase==="pump"&&gh(n)?n.handbrake?"split":"secure":br(n)?"reopen":n.phase==="fetch"&&kn(n)?n.paired?"releaseTail":"join":Mh(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&Ta(n)||n.phase==="stage"&&Aa(n)?n.handbrake?"split":"secure":n.phase==="approach"&&fa(n)?n.coupled?"release":"couple":n.phase==="shove"&&Sh(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&kn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&yh(n)?n.handbrake?"split":"secure":null)}const Wr=.738,dv=1.12,pv=2.02,cn=n=>n*n*(3-2*n),Xt=(n,e,t,i)=>Zn(e,t,i).applyQuaternion(n.quaternion).add(n.position),Vt=1.84,yc=Zn(-8.7,Vt,8),Oo=Zn(0,1,0),rf=(n,e)=>new wr().setFromRotationMatrix(new wt().lookAt(n,e,Oo));function mv(n){const e=Math.abs(n.v);if(!e)return 0;const t=us(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=a=>{const c=Math.abs(i-a);if(c>4.6)return 0;const l=(c-2.93)/.41;return(1-2*l*l)*Math.exp(-l*l)};let s=o(Kt)+o(Kt+Ti(t==="three"));return t==="three"?s+=o(ua-uo)+o(ua-uo-Ti(!0)):s+=o(0)+o(Ti(!!t)),(t===!0||t==="grain")&&gi(n)&&(s+=o(Qt)+o(Qt+Ti(t==="grain"))),(t===!0||t==="oil"||t==="grain")&&(s+=o(nn)+o(nn+Ti(t==="oil"))),r*.0015*Math.min(2,(e/4.2)**2)+s*.0032*Math.min(1.5,e/3)}class gv{constructor(e,t,i,r,o,s){Ke(this,"seated",!1);Ke(this,"outside",!1);Ke(this,"pos",yc.clone());Ke(this,"yaw",0);Ke(this,"pitch",0);Ke(this,"fov",65);Ke(this,"isFlagman",!1);Ke(this,"tailStep",!1);Ke(this,"orbit",0);Ke(this,"elevation",0);Ke(this,"zoom",1);Ke(this,"headX",Wr);Ke(this,"stance",0);Ke(this,"hold",0);Ke(this,"inspect",!1);Ke(this,"lift",0);Ke(this,"points",!1);Ke(this,"crossing",!1);Ke(this,"buffers",!1);Ke(this,"doorTravel",3);Ke(this,"boarding",!1);Ke(this,"path",[]);Ke(this,"stage",0);Ke(this,"from",yc.clone());Ke(this,"rot",new wr);Ke(this,"previousFov",65);Ke(this,"age",0);Ke(this,"facingRear",!1);this.camera=e,this.engine=t,this.wagon=i,this.tank=r,this.electric=s,o.job==="inbound"?(this.pos.set(2.54,Vt,-36),this.look(this.pos,Xt(this.engine,0,2.09,2.22))):mt(o)?(this.pos.set(-2.48,Vt,Nn+6.15),this.look(this.pos,Zn(-1.41,1.97,Nn+10.52)),this.fov=67):St(o)?(this.pos.set(-15.47,Vt,qe(140).z+9),this.look(this.pos,Xt(this.engine,.53,2.14,2.32)),this.fov=65):pt(o)?(this.pos.set(-14.99,Vt,lt+22),this.look(this.pos,Xt(this.engine,.45,2.21,2.25)),this.fov=63):this.look(yc,Xt(this.engine,.25,1.948,1.9))}get stepCar(){return this.tailStep?this.tank:this.wagon}get doorOpen(){const e=this.doorTravel;return this.boarding?cn(je((e-.55)*2,0,1))*cn(je((2.34-e)*2.9,0,1)):cn(je(e*6,0,1))*cn(je((.97-e)*2.9,0,1))}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(e,t){const i=new Yn().setFromQuaternion(rf(e,t),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(e,t,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:e,rotation:rf(e,t),fov:i,time:r}),this.pos.copy(e),this.look(e,t),this.fov=i}side(e){return this.isFlagman||e.job==="inbound"||gi(e)||Ar(e)?1:-1}workHere(e){if(!this.isFlagman&&e.phase==="returnGate"&&!e.overrun&&this.near("openWorks",e)){const t=mr(e,!0);if(t)return t}return Th(e)}destinationNow(e){const t=this.workHere(e);return!this.isFlagman&&e.phase==="returnGate"&&e.s>100&&this.pos.z>=this.destination("ladder",e).z-1.4?"ladder":this.nextStop(t??"ladder",e)}nextStop(e,t){const i=this.pos.z;return pt(t)&&(t.phase==="draw"||t.phase==="neck")&&t.s<6&&(e==="closeWorks"&&i<18.8||e==="ladder"&&i>21.2)?"bend":ii(t)&&(e==="ladder"&&t.phase==="spot"&&i>lt-6.8&&this.destination("ladder",t).z<lt-7||e==="closeWorks"&&pt(t)&&i<lt-9.2)?"path":e}destination(e,t){if(e==="bend")return Zn(2.56,Vt,20);if(e==="path")return Zn(-15.66,Vt,lt-8);const i=this.side(t);if(e==="points")return Zn(-18+$r-.71,Vt,qe(St(t)?Qt:nn).z-.42);if(e==="ladder")return Xt(this.engine,i*2.56,Vt,Xi);if(e==="openShed"||e==="closeShed")return Zn(-2.36,Vt,Nn+9.16);if(e==="openWorks"||e==="closeWorks"){const o=pt(t)===(e==="openWorks");return Zn(-15.38,Vt,$n+(o?1:-1)*1.57)}if(e==="holdRoad"||e==="reopen"){const o=pt(t)!==(e==="reopen");return Zn(-15.54,Vt,Kr(o)+(o?1:-1)*1.72)}if(e==="secureTail"||e==="releaseTail")return Xt(this.tank,i*2.48,Vt,-4.69);const r=e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69;return Xt(this.wagon,i*2.48,Vt,r)}distance(e,t){const i=this.destination(e,t);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(e,t){return!this.seated&&!this.busy&&this.distance(e,t)<(e==="ladder"?1.37:1.12)}face(e,t){this.outside=!1,this.inspect=!1;const i=this.destination(e,t);if(this.near(e,t)){if(e==="path"||e==="bend")return;e==="openShed"||e==="closeShed"?i.set(-2.49,1.43,Nn+10):e==="openWorks"||e==="closeWorks"?i.set(-14.65,1.32,$n):e==="holdRoad"||e==="reopen"?i.set(ea,1.238,Kr(pt(t)!==(e==="reopen"))):e==="points"?i.set(-18+$r,.85,qe(St(t)?Qt:nn).z+1.05):e==="ladder"?i.copy(Xt(this.engine,this.side(t)*1.44,1.63,Xi)):(this.inspect=e==="splitTail"||e==="join"||e==="split"||e==="couple",i.copy(Xt(e==="secureTail"||e==="releaseTail"?this.tank:this.wagon,this.side(t)*(this.inspect?0:1.55),1.04,e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(Oo,.32):this.pos,i)}operate(e){const t=this.workHere(e);return!!t&&(!on(e)||this.isFlagman)&&!(this.isFlagman&&!Xn(e)&&(mr(e)||t==="holdRoad"||t==="reopen"||t==="points"))&&!this.external&&this.near(t,e)&&rv(e,t==="openWorks")}board(e,t=!1){if(!t&&(e.gateMotion||mr(e)&&mt(e)||this.isFlagman||!this.near("ladder",e)||this.external||!xt(e)))return;const i=this.side(e),r=this.engine,o=(s,a,c=Xi)=>Xt(r,s*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=Wr,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(e.phase)&&Al(e)===1,!t){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,Vt),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const s=Xt(r,Wr,3.49,3.087);this.enqueue(s,Xt(r,Wr,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?Ws:0,this.pitch=this.facingRear?-.084:-.243}canLeave(e){const t=this.destination("ladder",e);return xt(e)&&e.phase!=="transfer"&&e.phase!=="filling"&&!on(e)&&e.phase!=="setting"&&Math.abs(t.z-lt)>5.66&&(Math.abs(t.x-ea)>.58||Math.abs(t.z-Kr(!0))>.48&&Math.abs(t.z-Kr(!1))>.48)}leave(e){if(!this.seated||this.busy||!this.canLeave(e))return;const t=this.side(e),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,e,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,s,a=Xi)=>Xt(i,o*t,s,a);(Math.abs(this.headX)>1.25||t*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=Wr,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",e),r(1.407,1.26),65,.637)}descendStep(){const e=this.pos.clone(),t=Xt(this.stepCar,0,1.04,6.2);this.enqueue(e,t,67,.52),this.look(e.clone().addScaledVector(Oo,.32),t)}shift(e,t=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.stance=e===0?0:e*(t||this.stance*e>0?2:1),e===0&&(this.yaw=0,this.pitch=-.243)}viewSide(e){return this.rear?-e:e}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){if(this.outside=!1,!this.rear){this.yaw=Ws-.156,this.pitch=-.289;return}this.look(Xt(this.stepCar,1.99,2.194,5.397),Xt(this.engine,1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:Ws,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(e,t){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=e*.006,this.elevation=je(this.elevation+t*.005,-1.11,1.11)):(this.yaw-=e*.0047,this.pitch=je(this.pitch-t*.0047,-1.34,1.29)))}update(e,t,i){this.doorTravel+=e;const r=this.camera,o=h=>Number(i.has(h)),s=o("ArrowRight")-o("ArrowLeft"),a=o("ArrowDown")-o("ArrowUp");(s||a)&&this.drag(s*375*e,a*315*e);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=e;const u=cn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(t.signalling&&!this.outside)r.position.copy(Xt(this.stepCar,1.99,2.194,5.397)),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=t.coupled&&this.rear,f=u?t.paired?this.tank:this.wagon:this.engine,d=Math.sign(this.headX)||1,g=h*(u?6.2:5.8);r.position.copy(Xt(f,d*2.11,2.38,g-h*.59)),r.lookAt(Xt(f,.24*d,.94,g+h*.32)),c=69}else if(this.points&&xh(t)){const h=qe(St(t)?Qt:nn),u=h.z+(this.crossing?Ti(!1):0),f=h.x+(this.crossing?St(t)?.752:-.752:0);r.position.set(f+(this.crossing?0:1.56),3.5,u-(this.crossing?2.24:3.21)),r.lookAt(f,0,u+(this.crossing?0:1.38)),c=this.crossing?46:52}else if(this.crossing){const h=(Fo(t)?Kt:0)+Ti(!1),u=Fo(t)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=Fo(t)?Kt:0;r.position.set(Fo(t)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&on(t)){const h=qe(t.electric,"main").z,u=this.zoom*25.5,f=t.job==="inbound"?1-cn(je((t.timer-21)/4,0,1)):cn(je((t.timer-16)/6,0,1)),d=je(h+f*4,-136,166),g=cn(je(Math.max((d-51)/31,(-d-22)/26),0,1)),x=this.orbit+(t.phase==="departure"?-.56+.26*g:-2.586-.26*g);r.position.set(5.45+Math.sin(x)*u,5.34+g*8+this.elevation*5,d+Math.cos(x)*u),r.lookAt(5.45,2.5,d),c=37+5*g}else if(this.outside&&t.job==="inbound"&&(t.phase==="mill"&&t.tail>=Pi-12||t.millTime>0&&t.millTime<15)){const h=this.orbit-.75,u=16*this.zoom,f=this.tank.position;r.position.set(f.x+Math.sin(h)*u,7.6+this.elevation*5,f.z+Math.cos(h)*u),r.lookAt(f.x+1.36,2.73,f.z),c=51}else if(this.outside&&Ft(t)&&(t.phase==="transfer"||t.phase==="done")){const h=qe(Hn,"oil"),u=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*u,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*u),r.lookAt(h.x+2.88,1.87,h.z+.29),c=57}else if(this.outside&&t.phase==="done"&&(t.job==="delivery"||t.job==="inbound")){const h=qe(t.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&mt(t)&&this.engine.position.z<-69){const h=je(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(t.phase==="done"&&!mi(t)?this.wagon:this.engine).position.clone();t.phase==="done"&&!mi(t)&&h.lerp(this.tank.position,.5),t.coupled&&h.lerp(t.paired?this.tank.position:this.wagon.position,.48);const u=t.phase==="fetch"?cn(je((t.s-96)/29,0,1)):t.phase==="assemble"?cn(je((t.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=gi(t)?cn(je((h.z+26)/36,0,1)):0,d=cn(je((h.z-56)/30,0,1)),g=St(t)&&t.coupled?cn(je((t.car-Qt-14)/41,0,1)):0;if(g){const y=this.wagon.position.clone();y.y=3.66,y.z+=je((qe(_o,"grain").z-y.z)*.48,-2.5,2.5),h.lerp(y,g)}const x=this.orbit-1.19-2.84*f+.61*d-.18*u-1.69*g,p=je(.356+.284*f+.352*d+.09*u+.32*Math.sin(f*Ws)-.482*g+this.elevation,.052,1.47),m=(t.phase==="done"?24:t.coupled?(t.paired?30:20.45)+f*5.2+d*2.6+7.5*u-15.35*g:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),v=m*Math.cos(p);r.position.set(h.x+v*Math.sin(x),h.y+m*Math.sin(p),h.z+v*Math.cos(x)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(o("KeyD")-o("KeyA"));this.hold=h?this.hold+e:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?Wr:Math.sign(this.stance)*(Math.abs(this.stance)===1?dv:pv);this.headX+=je((u-this.headX)*(1-Math.exp(-12*e)),-e*5.4,e*5.4);const f=cn(je((Math.abs(this.headX)-.8)/.5,0,1)),d=cn(je((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Xt(this.engine,this.headX,3.49-d*.29+mv(t),3.087+f*.29)),r.rotation.set(this.pitch-d*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=d*8}else{const h=o("KeyW")-o("KeyS"),u=o("KeyD")-o("KeyA");if((h||u)&&!t.gateMotion){this.inspect=!1,this.age+=e;const f=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,d=Zn(u,0,-h).applyAxisAngle(Oo,this.yaw).normalize().multiplyScalar(e*f),g=Math.max(1,Math.ceil(d.length()/.14));for(let x=0;x<g;x++)for(const p of["x","z"]){const m=this.pos.clone();m[p]+=d[p]/g,this.walkable(m,t)&&(this.pos[p]=m[p])}this.pos.y=Vt+.032*Math.sin(this.age*12)}this.lift+=je((this.inspect?1:0)-this.lift,-e*4,e*4),r.position.copy(this.pos),r.position.y+=cn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(e,t){if(Math.abs(e.z-lt)<4.74&&(!ii(t)||Math.abs(e.x+18)>3.64)||e.x>9.1||e.x<(e.z>122?-39.5:-22.42)||e.distanceTo(this.engine.position)>138||Math.abs(e.z-$n-.06)<.6&&e.x<-3.7&&(Math.abs(e.x+18)>3.05||t.worksGate<1)||Math.abs(e.z-Nn-10.63)<.36&&Math.abs(e.x)<5&&(Math.abs(e.x)>2.15||t.shedDoors<1)||e.z<-95.4||e.z<-73.5&&Math.abs(e.x)>3.02&&Math.abs(e.x)<3.91||e.z<-11.8&&e.x<-10.25||e.z>82&&e.z<122&&e.x<-19.71||e.z>80&&e.x>-14.36&&e.x<-6.67||e.z>180&&(e.x<-38.3||e.x>-32.67&&e.x<-20.15)||e.z>209&&e.z<245&&e.x<-10.3&&e.x>-24)return!1;for(const i of[!1,!0])if(Math.abs(e.x-ea)<.57&&Math.abs(e.z-Kr(i))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(i=>{if(!i||!i.visible)return!1;const r=e.clone().sub(i.position).applyAxisAngle(Oo,-i.rotation.y);return Math.abs(r.x)<1.82&&Math.abs(r.z)<(i===this.electric?7.56:i===this.engine?6:6.46)})}}function bn(n){if(n.overrun)return null;const e=Th(n);return Xn(n)&&br(n)&&xt(n)||e&&!mr(n)&&e!=="holdRoad"&&e!=="reopen"&&e!=="points"&&xt(n)?e:null}const rs=n=>n.coupled&&!!Ra(n),xv={approach:"Approach",slow:"Slow",stop:"Stop"};class vd{constructor(e,t){Ke(this,"manual",!1);Ke(this,"auto",!1);Ke(this,"deployed",!0);Ke(this,"working",0);Ke(this,"walking",!1);Ke(this,"initialized",!1);Ke(this,"returning",!1);Ke(this,"climb",0);Ke(this,"facing",0);this.person=e,e.fov=67,e.isFlagman=!0,t&&this.init(t)}watch(e,t){const i=e.signalling?this.person.yaw:(e.v||e.dir)>0?Math.PI-.14:-.07,r=Math.atan2(Math.sin(i-this.facing),Math.cos(i-this.facing));this.facing+=Math.sign(r)*Math.min(Math.abs(r),t*6.5)}init(e){if(this.initialized)return;const t=this.person;this.initialized=!0,this.watch(e,1),e.job==="inbound"&&["request","arrival"].includes(e.phase)?t.pos.set(7.93,Vt,qe(uh,"main").z-5):e.coupled&&!e.joined&&e.phase!=="approach"?(this.deployed=!1,t.tailStep=e.paired,this.climb=1,t.pos.copy(this.step())):t.pos.copy(t.destination("couple",e)),t.yaw=Math.PI/2}showingFlag(e){return this.deployed?e.phase==="approach"&&!!Ra(e)&&!this.occupied&&!this.walking&&this.person.near("couple",e):rs(e)}step(){const e=this.person;return e.pos.clone().set(1.835,Vt,5.205).applyQuaternion(e.stepCar.quaternion).add(e.stepCar.position)}pathTo(e){const t=this.person.pos;return t.z>lt-7.9&&e.z<lt-9.2?t.clone().set(-15.66,Vt,lt-8):t.z>20.1&&e.z<18.8&&t.x<2.4?t.clone().set(2.56,Vt,20):e}walkTo(e,t){const i=this.person,r=e.sub(i.pos);r.y=0;const o=r.length();return o<.04?!0:(this.walking=!0,i.yaw=Math.atan2(-r.x,-r.z),i.pos.addScaledVector(r.normalize(),Math.min(t*2.35,o)),!1)}get occupied(){return this.manual||this.auto}view(e,t){return t.signalling||this.manual?this.person:e}available(e,t=!0){return this.occupied||e.signalling||!!bn(e)||t&&On(e)&&!e.joined&&!e.parked&&!this.deployed}deploy(e){const t=bn(e);if(!t)return;const i=this.person;this.init(e),this.deployed||(this.deployed=!0,i.pos.set(2.391,Vt,5.86).applyQuaternion(i.stepCar.quaternion).add(i.stepCar.position)),i.outside=!1,i.face(i.nextStop(t,e),e),this.working=0,this.walking=!1}swap(e,t=!1){if(this.init(e),this.auto||!this.available(e))return!1;if(this.manual)return this.manual=!1,this.returning=this.needsStep(e),!0;if(e.signalling)return e.signalling=!1,!0;if(!t&&!this.deployed&&Xn(e)&&bn(e))return e.signalling=!0,this.person.yaw=Math.PI-.2,this.person.pitch=-.27,this.person.outside=!1,!0;if(bn(e))this.deploy(e),this.manual=!0;else if(On(e)&&!this.deployed){e.signalling=!0,this.person.pitch=-.289,this.person.yaw=(e.v||e.dir)<0?-.156:Math.PI-.156,this.person.outside=!1;const i=e.brake||e.dir<0||!e.power?"stop":Eh({...e,signalling:!1});md(e,i)}else return!1;return!0}stepDown(e){if(!e.signalling||!bn(e))return!1;e.signalling=!1;const t=this.person.outside;return this.swap(e,!0)?(t||this.person.descendStep(),!0):!1}assign(e){return!bn(e)||this.auto?!1:(this.manual=e.signalling=!1,this.auto=!0,this.deploy(e),!0)}needsStep(e){return this.deployed&&!this.occupied&&e.coupled&&!bn(e)&&!e.gateMotion&&!e.joined&&e.phase!=="approach"&&xt(e)}update(e,t){this.walking=!1,this.init(e);const i=bn(e),r=this.person;if(this.returning=!1,!this.deployed)if(this.watch(e,t),r.pos.copy(this.step()),!e.coupled&&e.phase==="withdraw"||e.coupled&&e.paired!==r.tailStep)this.deployed=!0,r.yaw=Math.PI/2;else return!1;if(!this.occupied&&e.phase==="approach"&&!e.coupled)return this.walkTo(r.destination("couple",e),t)&&(r.yaw=r.wagon.rotation.y),!1;const o=this.needsStep(e);if(!this.auto&&!this.manual&&!o&&this.climb===0&&!e.coupled&&e.phase==="withdraw")return mi(e)&&this.walkTo(r.destination("couple",e),t),!1;if(this.climb>0&&(!o||r.tailStep!==e.paired)&&(this.climb=Math.max(0,this.climb-t*2),this.auto||o))return this.returning=o,!1;if(!this.occupied){if(!e.coupled&&e.phase==="withdraw"&&!e.joined&&r.distance("join",e)<1.9&&this.walkTo(r.destination("join",e),t),o){this.returning=!0,r.tailStep=e.paired;const c=this.step(),l=c.clone();l.x+=.61*Math.cos(r.stepCar.rotation.y),l.z-=.61*Math.sin(r.stepCar.rotation.y);const h=Xn(e)||e.phase==="draw"&&e.job!=="inbound"?this.pathTo(l):l;(this.climb>0||this.walkTo(h.clone(),t)&&h===l)&&(this.climb=Math.min(1,this.climb+t*2),r.pos.lerpVectors(l,c,this.climb),this.climb>=1&&(this.watch(e,1),this.returning=!1,this.deployed=!1,r.pos.copy(c)))}return!1}if(!this.auto||e.gateMotion)return!1;if(!i)return this.auto=!1,!1;const s=r.nextStop(i,e);if(!this.walkTo(r.destination(s,e),t)||i!==s||(r.face(i,e),this.working+=t,this.working<1.32))return!1;this.working=0;const a=r.operate(e);return this.auto=a&&(!!bn(e)||!!e.gateMotion),this.returning=a&&this.needsStep(e),a}save(){const e=this.person;return{tailStep:e.tailStep,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch}}restore(e){var t;!e||((t=e.pos)==null?void 0:t.length)!==3||![...e.pos,e.yaw,e.pitch].every(Number.isFinite)||e.climb===void 0&&!e.manual&&!e.auto||(this.initialized=!0,Number.isFinite(e.facing)&&(this.facing=e.facing),this.person.tailStep=e.tailStep??this.person.tailStep,this.climb=e.climb??0,this.returning=!!e.returning,this.person.pos.fromArray(e.pos),this.person.yaw=e.yaw,this.person.pitch=e.pitch,this.manual=!!e.manual,this.auto=!!e.auto,this.deployed=!!e.deployed)}}function _v(n,e){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(e*3.7),y:-.305,tilt:-.38};const t=e*3.95;return{x:.38+.238*Math.cos(t),y:.238*Math.sin(t),tilt:0}}const vv=`# Yard rulebook

Edition 6 · Orders 07–13. These rules apply only to this fictional game yard.

The plan looks down on the yard. With the shed on the left, through track 3 runs above track 2. The works lead curves down past the road. Green traces the current route. Press O for your order and the position of each vehicle.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. An arrow points to the track the head governs. Any left-side exception must have an arrow.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. Check the route before moving.

J and J3 guard the points from the neck. Coming back, use T2 on track 2, T3 on track 3 and W on the works lead. From the industries, ignore T2 even when you can see its white light. D faces departures from the shed. S guards entry to the shed.

Place each signal on its own approach, clear of the switch and visible before the first shared rails. Never put a head where two routes could claim it. Use a track arrow between adjacent lines.

## Points and stopping

Vertical white bar means straight. Horizontal means diverging. A turning bar means wait. V cycles through the blades, crossing nose and cab. The station sets both ends of the crossover to track 3.

Keep the leading buffers short of a closed route. To reverse, draw the last wagon clear of the points and stop before S. Call with R. Clear J in 07 and 10, or J3 in 08, 11, 12 and 13. A longer train needs more room. The distance prompt suggests a stopping place.

W marks the warehouse door, L the oil pump, F the timber crane and M the grain spout. B17, T21, G32 and H43 identify wagons. A floating gold arrow marks a walking destination. Q faces it.

## Speed and scoring

The 15 board gives the yard speed in km/h. Guide shows a suggested speed for the move. You control the throttle and brakes. A change in the guide speed does not slow the train.

Use W and S to change power. Notch 1 gives a crawl. Drag the red lever or use [ and ] to change braking by 20 percentage points. Space applies full brake. W releases the service brake and adds power. A heavier cut takes longer to stop. Use X to reverse at rest.

Each job starts at 100. Passing a red movement signal costs 30 points. Entering an unprotected crossing costs 40. Hitting the shut works gate costs 50. The leading buffers count, even at a crawl. After an emergency stop press X, ease back clear with W, brake and correct the route.

Buffer contact or a forced stop above 3 km/h also costs two points for each excess km/h, with the total rounded up. Speed alone costs nothing. Press O at the end for incidents and score.

## Road crossing and works gate

The red-edged cross marks the road. Flashing red lamps stop road traffic. Dark lamps release it. The station controls the separate crossing on the electric line.

Look for the white X below the rail lights. Upper red means stop while the road is open or clearing. Lower green means traffic is held and the crossing is clear. Check the gate and your route separately.

Stop short and climb down. On the way out you can walk to the cabinet straight away or board and draw up short of the gate first. Press E at the approach cabinet marked W. Wait for green, then walk to the yellow handwheel on the gatepost. Press E once to open both leaves. From the works side you can also open the gate first. The road stays open until you use the cabinet. Check for green before crossing. In 08, 12 and 13 call for the neck with R before passing signal W.

Entering the works in 07, 10 and 11, stop once the last buffer clears the road. Press E at the far cabinet to release traffic. If the diesel still straddles the gate, move it clear. Press E at the wheel to shut the gate.

Leaving in 08, 12 and 13, stop with the last wagon clear of the road. Keep traffic stopped. Press T to switch to the signaller on the last wagon and E to climb down. Walk back across the road and press E at the wheel to shut the gate. Return to the station-side cabinet and press E to release traffic. T returns to the driver. You can also press K from the cab to assign both tasks, or do them as driver.

## One flag, three signals

One yellow flag carries all three commands. Circle it to approach. Sweep it sideways below shoulder height to slow. Hold it still above your head to stop.

On the first approach, watch for the flag beside the standing wagon. Once coupled, the signaller rides the wagon farthest from the diesel and faces the direction of travel. From the cab press F and hold A to look back. Read the destination beside the flag. Stop at F, W or L means the load is in position. At M the number identifies the hatch under the spout. On a pull out, Stop at Road means the last buffers are clear. After reopening the road watch for Stop at J3. A flag grants no route authority.

On the push to T21 in 08 or G32 in 12 press T to signal from B17. Send W for approach, S for slow or Space for stop. F looks between driver and buffers. Use E to step down at contact.

Stop with at least 50% brake for ground work. For wagon work, press E to leave the cab yourself, T to work as the flagman or K to send him. Work within reach. Couple before releasing a brake. Secure before detaching. T returns control to the driver. Give the flagman time to walk back to the step.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

P toggles the diesel handbrake when stopped. In 09 walk to the yellow chain beside the doors and press E to open them. Board and press Y for the battery and again for the starter. Wait for air, then release P. Move B17 into the staging area on track 2. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate. Climb down and press E at the chain to close the shed.

## Oil depot L

In 10 take T21 from track 2 via the neck. Open the works gate and cross. Stop clear of the gate and short of I1. Release traffic, close the gate, then walk to the I1 lever and press E. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Through freight and timber yard F

At each electric handover, the electric waits for the signaller. Press K to assign the work or T to take over. Walk to each fitting and press E. T returns you to the cab.

In 11 board the diesel and call with R. Use C to watch track 3. Set B17’s brake and detach the electric. Once it leaves, couple the diesel to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing and open the gate. Push through, release the road and close the gate.

Leave I1 straight. Follow the flag on G32 to the crane at F. Secure G32 and split it from B17. Wait for the signaller to walk back to B17. Pull B17 to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W and push up to G32 at F. K sends the signaller to couple and release G32’s brake. Walk to the cabinet or board and draw up. Hold the road, open the gate and call for the neck. Draw both wagons out. Close the gate, reopen the road, clear J3 and request track 3.

Fit the entire train between T3 and the road with room for the electric. Secure the pair and detach. Pull the diesel clear of J3. Stop and call with R. Couple the electric to B17, then release B17’s brake. Each order has its own save.

## Grain elevator M

In 13 start under the timber crane. Board the diesel, press R and push straight through I2 to the empty hopper H43. Couple and release its handbrake. Pull back until the flagman gives Stop at I2. Brake, climb down and walk to the I2 lever. Press E and wait for the horizontal bar.

Push up the branch to M. Use C to see the two orange hatch covers. Creep in notch 1. At Stop · M · 1, stop with at least 50% brake and press R to load 16 t of wheat. The spout moves only vertically. Once it lifts and the lid closes, advance about 5.5 m. Stop at M · 2 and press R again. If you miss a hatch, stop and use X to ease back.

After the second fill, pull the 32 t load back through I2 and I1. Stop short of the gate. Hold traffic, open the gate and request the neck. Once the hopper clears the road, shut the gate and release traffic. Clear J3, request track 3 and leave H43 between T3 and the road with room for the electric.

Secure H43, detach and withdraw the diesel clear of J3. Call for pickup with R. Use T or K for the signaller to couple the electric and release H43’s handbrake. The job ends when the train leaves.

## Loading gauge

Use the same clearance for every vehicle and the signaller’s full flag sweep. Measure from the vehicle centreline above rail level. Allow 2.80 m on the riding-step side. On the other side allow 1.75 m up to platform height (1.42 m) and 2.04 m above it. Keep 4.85 m clear overhead. On wired tracks reserve another passage up to 5.78 m for the collector, 1.30 m either side of centre.

The riding side stays fixed when reversing. Sweep this outline along the line between the bogies, including both overhanging ends, on every route through curves and points. Keep signs, levers, posts, structures and open gates outside the full sweep.
`,xe=Math.PI,Ah=I,ne=3421760,Le=2106669,Ee=9016217,qi=12503496,Be=16759067,Qe=16772552,zt=14103842,of=15087392,rn=2376792,Mv=1190965,ln=1271901,yv=new go({side:Li}),bc=new Map;function Lo(n,e){return bc.has(n)||bc.set(n,e()),bc.get(n)}const Pl=new Ui,bv=new Ah(0,1,0),Hi=new jt,Sc=new Ah,he=(n,e,t)=>new Ah(n,e,t);class Ji extends ui{constructor(){super(...arguments);Ke(this,"batches",new Map)}push(t,i){let r=this.batches.get(t.uuid);r||this.batches.set(t.uuid,r={geom:t,transforms:[],colors:[]}),Hi.updateMatrix(),r.transforms.push(...Hi.matrix.elements),r.colors.push(i)}part(t,i,r,o,s,a=1,c=1,l=1,h=0,u=0,f=0){Hi.position.set(r,o,s),Hi.scale.set(a,c,l),Hi.rotation.set(h,u,f,"YXZ"),this.push(t,i)}box(t,i,r,o,s,a,c,l=0,h=0,u=0){this.part(Pl,t,i,r,o,s,a,c,l,h,u)}cyl(t,i,r,o,s,a,c="y",l=12,h=1){const u=Lo("c"+l+":"+h,()=>{const f=new vr(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,t,i,r,o,s,a,s,c==="z"?xe/2:0,0,c==="x"?xe/2:0)}stone(t,i,r,o,s,a,c,l=0,h=0){this.part(Lo("f"+l,()=>{const u=new nh(1,l);return u.computeVertexNormals(),u}),t,i,r,o,s,a,c,0,h)}line(t,i,r,o,s=0){Sc.subVectors(r,i);const a=Sc.length();a<1e-4||(Hi.position.lerpVectors(i,r,.5),Hi.scale.set(o,a,s||o),Hi.quaternion.setFromUnitVectors(bv,Sc.normalize()),this.push(s?Pl:Lo("rail",()=>new vr(1,1,1,8)),t))}torus(t,i,r,o,s,a,c="z"){this.part(Lo("t"+s+":"+a,()=>new rh(s,a,6,20)),t,i,r,o,1,1,1,c==="y"?xe/2:0,c==="x"?xe/2:0)}profile(t,i,r,o,s,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=Lo(h,()=>{const f=new ya(i.map(([d,g])=>new fe(d,g)));return new cs(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,t,r,o,s,1,1,1,0,l)}finish(t=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const s=new Of(i,yv,o.length);s.instanceMatrix.array.set(r),o.forEach((a,c)=>s.setColorAt(c,Sv.setHex(a))),s.castShadow=t,s.receiveShadow=!0,this.add(s)}return this.batches.clear(),this}}const Sv=new ot;function ve(n,e=0,t=0,i=0){const r=new Ji;return r.position.set(e,t,i),n.add(r),r}function wc(n,e,t,i,r,o,s,a,c=0){const l=new At(Pl,typeof e=="number"?new go({color:e}):e);return l.position.set(t,i,r),l.scale.set(o,s,a),l.rotation.y=c,n.add(l),l}function Mo(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new _0(i);return r.colorSpace=Pn,r.anisotropy=4,r}const wv=new ls(1,1);function yo(n,e,t,i,r,o,s,a=0,c=!1){const l={map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new At(wv,c?new go(l):new En(l));return h.position.set(t,i,r),h.scale.set(o,s,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const Ec=new Map;function Ct(n,e,t,i,r,o,s,a=0,c="#123640",l="#fff4dd"){const h=[e,c,l,o/s].join("|"),u=Math.min(512,Math.round(128*o/s));return Ec.has(h)||Ec.set(h,Mo(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(e,u/2,69,u*.916)})),yo(n,Ec.get(h),t,i,r,o,s,a,!0)}function ps(n,e,t,i,r,o,s,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(ne,t+l*(o+.02)/2,i,r,.02,s+.04,.2),n.box(ne,t,i+l*(s+.02)/2,r,o,.02,.2);const h=Ct(n,e,t,i,r+l*.1,o,s,l===1?0:xe,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}let Ev;const Tv=()=>Ev??(Ev=Mo(128,128,n=>{const e=n.createRadialGradient(64,64,1,64,64,64);e.addColorStop(0,"rgba(29,20,26,.79)"),e.addColorStop(.55,"rgba(35,23,33,.5)"),e.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function os(n,e,t,i,r,o,s=1){const a=yo(n,Tv(),e,t,i,r,o);return a.rotation.x=-xe/2,a.material.opacity=s,a}let Tc=783;const ke=()=>(Tc=Math.imul(1664525,Tc)+1013904223>>>0,Tc/4294967296),Fn=n=>n[Math.floor(ke()*n.length)];function Md(n,e,t,i,r=!1){const o=ve(n,e,t,i),s=2309476,a=r?16740886:s;if(r)for(const c of[-1,1])o.box(Qe,.145,1.188,c*.136,.024,.469,.048);return o.box(a,0,1.097,0,.295,.668,.421),o.box(r?Qe:ne,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?s:Be,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?s:Be,.027,1.685,0,.208,.039),o}function Ai(n,e,t,i,r=!1){const o=Md(n,e,t,i,r),s=2309476;for(const a of[-1,1])o.box(Le,.046,.083,a*.128,.309,.169,.151),o.box(s,0,.474,a*.122,.212,.693,.182,0,0,a*.068),o.box(Qe,0,.296,a*.121,.221,.047,.191),o.box(s,-.024,1.131,a*.258,.159,.431,.145,0,0,-.128),o.box(s,.09,.864,a*.257,.35,.15,.14,0,0,-.4),o.box(Be,.263,.82,a*.253,.138,.143,.128);return o.finish()}function Av(n,e){n.background=new ot(10476287),n.fog=new Zl(12641535,.005),n.add(new em(14741247,16763582,1.39));const t=new im(16773333,3.77);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-12e-5,t.shadow.normalBias=.023,n.add(t,t.target),e.shadowMap.enabled=!0,e.shadowMap.type=_f;const i=new At(new ba(385,32,18),new Di({side:xn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=ve(i);for(let o=0;o<28;o++){const s=ke()*xe*2,a=23+ke()*67,c=Math.cos(s)*224,l=Math.sin(s)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+ke()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(s)*58,a+f*.57,l-u*Math.cos(s)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(o,s)=>{i.position.set(o,0,s);const a=Math.round(o*2)/2,c=Math.round(s*2)/2;t.position.set(a-49,68,c-42),t.target.position.set(a,0,c)}}class sf{constructor(){Ke(this,"p",[]);Ke(this,"colors",[])}add(e,t,i,r,o=1){const s=new ot(r);this.p.push(...e.toArray(),...t.toArray(),...i.toArray()),this.colors.push(...s.toArray(),...s.toArray(),...s.multiplyScalar(o).toArray())}build(e,t){const i=new vn;i.setAttribute("position",new vt(this.p,3)),i.setAttribute("color",new vt(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:ai},o=new At(i,t?new go(r):new En(r));o.receiveShadow=t,e.add(o)}}const Rh=[7840039,6327317,9023525,10008351,4487457,3372832];function mn(n,e,t,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,e,i*.24,t,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,e,i*.484,t,o*.927,i*.291,o*.958,1);const s=r?10:8;for(let a=0;a<s;a++){const c=a/s,l=a*2.39,h=r?(.9-.37*c)*o:o*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*o:o*(1-c*.86);if(n.stone(Fn(a<3?[4284707,3626786,5270818]:Rh),e+f*Math.sin(l),u,t+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&e>-34&&e<33){const d=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],e+f*Math.sin(l)+h*.812*Math.sin(d),u+h*.31,t+f*Math.cos(l)+h*.846*Math.cos(d),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function Sn(n,e,t,i){for(let r=-1;r<=1;r++)n.stone(Fn(Rh),e+ke()*.35,i*.305,t+r*i*.48,i*.64,i*(.58+ke()*.29),i*.66,1,ke()*xe)}function Rv(n){const e=new sf;for(let r=0;r<2;r++){const o=[];for(let s=0;s<4;s++){const a=[];for(let c=0;c<132;c++){const l=c*xe/66,h=108+r*69+s*24+ke()*12,u=s===0?-6:s*(4+r*1.9+Math.sin(l*5+r)*1.74+Math.cos(9*l)*1.16)+ke()*6;a.push(he(Math.cos(l)*h,u,Math.sin(l)*h+38+Math.max(0,Math.sin(l))**4*145-Math.max(0,-Math.sin(l))**6*163))}a.push(a[0]),o.push(a)}for(let s=0;s<3;s++)for(let a=0;a<132;a++){const[c,l,h,u]=[o[s][a],o[s+1][a],o[s+1][a+1],o[s][a+1]],f=r?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];e.add(c,l,h,Fn(f)),e.add(c,u,h,Fn(f))}}e.build(n,!1);const t=ve(n);t.box(9546298,0,-.522,30,479,.5,486);for(let r=0;r<300;r++){const o=ke()*2*xe,s=88+ke()*18,a=s*Math.sin(o);t.stone(Fn(Rh),Math.cos(o)<0&&a>-10&&a<24?a<5?-11:24:a,3,s*Math.cos(o)*1.72+33+Math.max(0,Math.cos(o))**4*98,3+ke()*3,4+ke()*8,6,1,r)}t.finish(!1);for(let r=-75;r<155;r+=25){const o=ve(n);for(let s=0;s<7;s++){const a=r+ke()*25;Math.abs(a-lt)>7&&mn(o,35+ke()*8,a,7+ke()*10,s%2===0),Math.abs(a-lt)>6&&mn(o,-50-ke()*10,a,7+ke()*11,s%2===1)}for(let s=0;s<3;s++){const a=r+s*8.1+2;a<55&&mn(o,-28-ke()*4,a,10+ke()*9,!0),(a<3||a>49&&Math.abs(a-lt)>7)&&mn(o,21+ke()*7,a,7+ke()*9,!0),a>44&&a<141&&Math.abs(a-lt)>7&&Math.abs(a-89)>10&&Math.abs(a-119)>11&&mn(o,a<60?-26.55:-6.55,a,8+ke()*5,!0),a<-6&&mn(o,-23-ke()*7,a,8+ke()*8,s%2===0)}for(let s=0;s<13;s++){const a=r+ke()*25;(a>38||a<0)&&Sn(o,17,a,.83+ke()),(a<4||a>37&&a<58)&&Sn(o,-25,a,1.05+ke()),a>36&&Math.abs(a-lt)>6&&Sn(o,-4.35,a,.65+ke()*.68)}o.finish()}const i=ve(n);for(let r=0;r<15;r++){const o=181+r*5.2;mn(i,22+ke()*6,o,9+ke()*8,r%2===0),Sn(i,17,o,1.2+ke())}for(let r=0;r<6;r++)Sn(i,-8.7,172+r*2.1,1.26);for(let r=0;r<4;r++)mn(i,-25,161+4.68*r,9+r*1.81,!0);i.finish();for(let r=-55;r<248;r+=18){const o=new sf;for(let s=0;s<2900;s++){const a=r+ke()*18,c=a>0&&s%2===0,l=(ke()>.5?1:-1)*(1.63+ke()**1.65*5.76),{x:h,z:u}=qe(a,c&&a>Qt?"grain":c,l);if(a>149&&(h<-15&&u<197||h<-9.24&&u>203||h<-6&&u<167||h<-1.7&&u>241||h<-4&&Math.abs(h-qe(u+5.1,"grain").x)<2.2||a>191&&h>-1.8)||Math.abs(h)<1.68||u>Kt&&Math.abs(h-qe(u+Math.min(.62,(u-Kt)*.021),"three").x)<1.8||Math.abs(h-5.45)<1.78||Math.abs(h-10.91)<1.73||h<-6.3&&Math.abs(u-lt)<5.4||h<-19.8&&u>80||u>77.95&&u<102.14&&Math.abs(h+15.384)<.91||h<-5.8&&u>2&&u<24||!c&&a>0&&Math.abs(h-qe(a+a/65*3).x)<1.86)continue;const f=(.102+ke()**2*.389)*Math.min(1,Math.abs(l)-1.25),d=Fn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let g=0;g<4;g++){const x=ke()*xe*2,p=f*(.58+ke()*.73),m=h+g*.067-.115,v=u+ke()*.12;o.add(he(m-.044,-.278,v),he(m+.051,-.274,v-.033),he(m+.134*Math.sin(x),p-.273,v+.13*Math.cos(x)),d,1.68)}if(s%15===0){const g=f-.28;o.add(he(h-.016,-.27,u),he(h+.016,-.27,u),he(h,g,u),6058788),o.add(he(h-.082,g+.036,u),he(h+.075,g+.063,u),he(h,g-.024,u+.051),Fn([16758042,16767555,16770448,14765856]))}}o.build(n,!0)}}function Cv(n){const e=Md(n,0,-.051,0,!0),t=2309476,i=.34,r=1.3,o=[-1,1].map(s=>{const a=ve(e,0,.8,s*.12);a.box(t,0,-.34,0,.213,.734,.176),a.box(Qe,0,-.51,0,.216,.046,.182),a.box(Le,.045,-.72,0,.309,.163,.154),a.finish();const c=ve(e,0,r,s*.245);c.box(t,i/2,0,0,i+.085,.157,.151),c.finish();const l=ve(c,i);return l.line(t,he(0,0,0),he(i,0,-s*.117),.136),l.box(Be,i,0,-s*.117,.149,.147,.14),l.finish(),{side:s,leg:a,arm:c,elbow:l}});return e.finish(),(s,a)=>{const c=Math.min(a,_h-a,3),l=je(c/1.5,0,1),h=Math.sin((c<1.5?2:4)*xe*c/1.5),u=je((c-.9)/.6,0,1),f=xe-.93,d=.496;e.position.x=dr.lerp(4.99,s.x-d*Math.cos(f),l),e.position.z=dr.lerp(2.346,s.z+d*Math.sin(f),l),e.rotation.y=xe-.93*u;const g=s.y-e.position.y-r,x=Math.acos(je(Math.hypot(d,g)/(2*i),0,1));for(const{side:p,leg:m,arm:v,elbow:y}of o)m.rotation.z=p*h*.34,v.rotation.z=dr.lerp(-1.62-p*h*.24,Math.atan2(g,d)-x,u),y.rotation.z=dr.lerp(1.04,2*x,u)}}function Pv(n){const e=qe(Hn,"oil"),t=ve(n,e.x,0,e.z),i=1474161;t.box(11972e3,8.6,-.224,0,13.6,.332,33),t.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let u=-8;u<=8;u++)t.box(9799540,8.6,-.057,u*2,13.6,.01,.022);for(let u=0;u<19;u++)t.box(10130824,15.66,.74,u*2-19,.23,2.09,1.959),t.box(11445399,15.66,1.723,u*2-19,.332,.15,2);t.cyl(ln,7.62,1.017,0,.16,18.6,"z");for(let u=-1;u<=1;u++){const f=u*8.83;t.cyl(9471094,12,.27,f,3.51,.68,"y",24),t.cyl(16773072,12,6.11,f,3.23,11,"y",24),t.cyl(i,12,8.61,f,3.254,1.729,"y",24);for(const d of[1.38,3.57,6.32,11.54])t.torus(12433060,12,d,f,3.248,.04,"y");t.cyl(Ee,12,12,f,3.27,.84,"y",24,.191),t.cyl(ne,12,12.51,f,.61,.184);for(const d of[12.13,12.64])t.torus(Be,12,d,f,3.123,.038,"y");for(let d=0;d<14;d++)t.cyl(Be,12+Math.cos(d*xe/7)*3.123,12.14,f+Math.sin(d*xe/7)*3.123,.036,1.08);Ct(t,"L 0"+(u+2),8.706,8.617,f,1.835,.934,-xe/2,"#126256"),t.cyl(ln,8.51,1.017,f,.128,1.84,"x"),t.cyl(Be,8.14,1.017,f,.221,.09,"x");for(const d of[-1,1])t.cyl(Ee,12+d*.353,6.329,f-3.424,.047,12.72);for(let d=0;d<33;d++)t.cyl(Ee,12,d*.374+.34,f-3.424,.032,.71,"x")}for(const u of[-4.24,4.24]){t.box(i,6.8,2.777,u,.199,5.74,.229),t.box(i,4.64,5.48,u,5.136,.227,.229),t.line(i,he(6.8,3.175,u),he(4.72,5.486,u),.16,.16);for(let f=0;f<8;f++)t.box(f%2?Le:Be,6.8,.127+f*.208,u,.224,.209,.247);t.box(Ee,4.048,5.279,u,1.505,.12,.32),t.box(Qe,4.048,5.21,u,1.475,.053,.293)}t.box(3114872,4.77,5.74,0,5.93,.28,9.8),t.box(ln,4.77,5.508,-4.858,5.918,.963,.13),Ct(t,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,xe,"#125549"),t.box(ln,1.85,5.47,0,.146,.833,9.873),Ct(t,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-xe/2,"#125549"),t.box(9209986,5.49,.198,1,3.15,.534,1.695),t.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let u=0;u<8;u++)t.cyl(3233408,5.27+.126*u,.934,1,.468,.048,"x",12);t.cyl(ln,6.87,1.017,1,.131,1.535,"x"),t.cyl(Ee,4.384,1.179,1,.187,.914,"x"),t.cyl(Be,3.918,1.179,1,.249,.095,"x"),t.cyl(ne,4.67,1.56,1,.055,.728),t.torus(zt,4.67,1.936,1,.206,.032,"y"),t.box(ne,5.73,.84,-1.495,.126,1.838,.12),t.box(Ee,5.73,1.437,-1.495,.669,.848,.429),t.box(rn,5.73,1.574,-1.725,.516,.232,.06);for(const u of[-.14,.14])t.cyl(u<0?zt:ln,5.73+u,1.292,-1.737,.069,.104,"z");const r=ve(t,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),t.box(ne,-es(.52),.682,0,.099,1.84,.105),ps(t,"L",-es(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const u of[-1.2,1.2])t.box(Be,2.567,-.09,u,1.611,.036,.144);t.box(11227951,-8,3.65,29,37,7.83,12),t.box(4547957,-8,7.79,29,38,.351,13.54);for(let u=-3;u<=3;u++){t.box(rn,u*5-8,4.4,22.93,4.316,3.89,.172);for(let f=-3;f<=3;f++)t.box(Ee,u*5-8+.61*f,4.4,22.817,.071,3.92,.089);t.box(Ee,u*5-8,4.4,22.812,4.423,.083,.091)}for(let u=0;u<22;u++){const f=-72+4.19*u;u%2===0&&mn(t,-9.89,f,10+Math.sin(u)*3,!0),Sn(t,-7.84,f,1.859)}t.box(ne,3.829,.475,2.186,.078,1.071,.086),t.box(Ee,3.829,.019,2.186,.283,.1,.242),t.cyl(Be,3.809,1.08,2.186,.143,.168,"x");const o=Cv(t);Ai(t,5.332,-.053,-2.2).rotation.y=-1.141,t.finish();const s=Array.from({length:18},(u,f)=>{const d=new At(new vr(.084,.084,1,9),new go({color:f%5===0?12749880:2961972}));return t.add(d),d}),a=he(0,1,0),c=ve(t);c.cyl(Ee,0,0,0,.136,.224,"x"),c.finish();let l=-1,h=0;return u=>{const{time:f,hose:d,tonnes:g}=ld(u);if(f===l&&(!f||u.car===h))return;l=f,h=u.car,r.scale.x=Math.max(.01,g/hh);const x=f>0?u.car-Hn:0,p=he(3.889,1.179,1),m=he(3.618-1.868*d,1.08+.335*d,2.186+d*(x-1.186));c.position.copy(m),o(m,f);const v=p.clone().lerp(m,.5);v.y=-.42+.623*d,v.x-=.47*(1-d);const _=new Vf(p,v,m).getPoints(s.length);s.forEach((T,A)=>{const R=_[A],C=_[A+1];T.position.lerpVectors(R,C,.5),T.scale.y=R.distanceTo(C)+.018,T.quaternion.setFromUnitVectors(a,C.clone().sub(R).normalize())})}}function Lv(n){const e=ve(n),t=ve(n),i=Ai(t,0,-.84,0,!1),r=2373972,o=[-1,1].map(g=>{const x=ve(e,g*.102,.819,0);return x.box(r,0,-.34,0,.176,.731,.227),x.box(Qe,0,-.511,0,.18,.049,.23),x.box(Le,0,-.735,-.041,.173,.16,.318),x.finish()}),s=ve(e,0,.826,0);s.box(r,0,.112,0,.427,.364,.298),s.box(16738321,0,.309,0,.455,.553,.326),s.box(Qe,0,.181,0,.461,.061,.337);for(const g of[-.139,.139])s.box(Qe,g,.389,0,.048,.407,.337);s.cyl(13337922,0,.645,0,.085,.186);const a=ve(s,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const g of[-.068,.068])a.box(Le,g,.15,-.136,.028,.032,.023);a.cyl(r,0,.271,0,.177,.154,"y",10,.78),a.cyl(r,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const c=ve(s,-.245,.476,0);c.line(r,he(0,0,0),he(-.056,-.315,-.076),.087),c.line(r,he(-.056,-.315,-.076),he(-.018,-.214,-.309),.074),c.box(Be,-.019,-.209,-.307,.131,.142,.136),c.finish();const l=ve(s,.244,.492,0),h=.32;l.box(r,.16,0,0,.366,.165,.157),l.box(Qe,.203,0,0,.053,.173,.163),l.finish();const u=ve(l,h,0,0);u.box(r,.149,0,0,.376,.149,.152),u.box(Be,h,0,0,.157,.14,.138),u.finish();const f=ve(u,h,0,0);f.cyl(ne,0,.273,0,.02,.865);const d=new At(new Ui(.475,.461,.03),new En({color:16764185}));d.position.set(.238,.464,0),f.add(d);for(const g of[.66,.268])f.box(2106674,.238,g,0,.478,.038,.041);return f.finish(),f.scale.setScalar(.87),s.finish(),e.finish(),(g,x,p,m)=>{const v=x.person.stepCar,y=g.signalling||x.manual;if(t.visible=!!m&&(p||y),m&&t.visible)if(m.seated){const T=g.signalling||x.manual&&rs(g)?1:dr.smoothstep(Math.abs(m.headX),1.12,2),A=g.signalling||x.manual?1:Math.sign(m.headX);t.position.set(A*(.664+.44*T),2.481+.136*T,3.255+.115*T).applyQuaternion(m.engine.quaternion).add(m.engine.position),t.rotation.set(0,m.engine.rotation.y,-A*.884*T,"YXZ"),i.rotation.y=g.dir>0||g.signalling?-xe/2:xe/2}else t.position.copy(m.pos),t.position.y=.712,t.rotation.set(0,m.yaw,0),i.rotation.y=xe/2;const _=!x.deployed;if(e.visible=p||!y,!!e.visible){f.visible=x.showingFlag(g),a.rotation.y=_?x.facing:0,a.rotation.x=_&&rs(g)?-.24:x.working?-.42:0;for(const T of o)T.rotation.y=_?x.facing:0;if(_||f.visible){_?e.position.set(1.835,.573,5.205).applyQuaternion(v.quaternion).add(v.position):e.position.copy(x.person.pos).setY(-.128),e.rotation.y=_?v.rotation.y:x.person.wagon.rotation.y;const{x:T,y:A,tilt:R}=f.visible?_v(Eh(g),g.elapsed):{x:.13,y:-.581,tilt:0},C=Math.acos(Math.hypot(T,A)/(2*h));l.rotation.set(0,f.visible?-.935:0,Math.atan2(A,T)-C,"YXZ"),u.rotation.z=2*C,f.rotation.z=R-l.rotation.z-u.rotation.z}else{if(u.rotation.z=0,e.position.copy(x.person.pos),x.climb>0){const T=new I(1.835,0,5.205).applyQuaternion(v.quaternion).add(v.position);e.position.lerp(T,x.climb)}e.position.y=-.128+x.climb*.701,e.rotation.y=x.person.yaw,l.rotation.set(0,x.working?1.29:.15,x.working?-.44+.17*Math.sin(x.working*11):-xe*.475)}s.rotation.x=x.working?-.41:0,o.forEach((T,A)=>T.rotation.x=x.walking?Math.sin(g.elapsed*9+A*xe)*.49:0)}}}function Dv(n){const e=ve(n,0,0,Nn),t=10765609,i=14923654,r=3557976;e.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const c of[-1,1]){e.box(12564130,c*2.34,-.12,0,2.32,.164,20.6),e.box(Be,c*1.99,-.031,0,.061,.008,20.6),e.box(7616289,c*3.195,2.83,0,.338,5.99,20.7),e.box(t,c*3.199,2.801,10.25,.365,5.89,.31),e.box(Ee,c*3.087,2.62,10.624,.276,5.29,.24),e.box(i,c*3.065,2.592,10.422,.19,5.415,.167);for(let l=0;l<6;l++){const h=l*4-10;if(e.box(i,c*3.2,2.895,h,.331,5.97,.39),e.box(6903629,c*3.162,.418,h,.44,1.005,.5),l!==5){e.box(1455426,c*3.287,3.283,h+2,.168,2.838,2.97);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)e.box(9682120,c*3.152,3.283+.92*f,h+2+.944*u,.06,.858,.879);e.box(i,c*3.12,1.833,h+2,.299,.119,3.19),e.box(Ee,c*2.284,5.54,h+2,.36,.185,2.4),e.box(16774353,c*2.284,5.419,h+2,.273,.074,2.28)}}for(let l=0;l<5;l++)e.box(l%2?Le:Be,c*3.027,.16+l*.278,10.526,.217,.275,.123);e.box(r,c*1.89,6.531,0,4.04,.22,21.9,0,0,-c*.393),e.box(Ee,c*1.89,6.534,10.976,4.04,.295,.086,0,0,-c*.393);for(const l of[-10,-6,-2,2,6,10])c===1&&e.box(ne,0,5.843,l,6.98,.19,.173),e.line(ne,he(c*3.22,5.841,l),he(0,7.18,l),.138,.119),e.line(ne,he(c*2.17,5.83,l),he(0,7.06,l),.092,.086)}for(const c of[-1,1])e.profile(t,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,c*10.24,.333),e.box(1650489,0,5.196,10.478*c,5,.18,.216);e.box(t,0,2.81,-10.25,6.704,5.825,.324),Ct(e,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Ct(e,"D",0,3.55,-10.004,1.541,.711),e.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const c of[-1,1]){e.box(ne,c*.752,.477,-9.62,.149,1.089,.451),e.box(Qe,c*.842,1.013,-9.228,.57,.321,.035);for(const l of[-6.8,-4.1,3.2]){c===1&&e.box(ln,2.977,.634,l,.211,1.302,1.874),c===1&&e.box(11302983,2.977,1.32,l,.251,.105,1.974);for(let h=0;h<4;h++)e.box(Ee,2.865,.312+h*.232,l+c*.431,.092,.045,.214)}}e.cyl(ne,0,5.196,9.895,.065,5.29,"x"),e.cyl(Be,-2.5,5.196,9.895,.245,.136,"x"),e.box(ne,-2.52,3.1,10.116,.272,4.26,.09);for(const c of[-1,1])e.cyl(Ee,-2.51+.085*c,3.118,9.87,.018,4.1);e.torus(Be,-2.51,1.04,9.87,.085,.023);const o=ve(e,-2.436,1.54,9.87);o.cyl(Be,0,0,0,.056,.424);for(const c of[-1,1])o.cyl(Le,0,c*.19,0,.065,.042);o.finish();const s=new sh(16770222,32,13);s.position.set(-1,5.11,2),e.add(s),e.finish();const a=[-1,1].map(c=>{const l=ve(e,0,0,10.725);l.box(ln,0,2.59,0,3.06,5.23,.158);for(let h=0;h<9;h++)l.box(2380871,0,.34+.554*h,0,3.06,.036,.194);for(const h of[.148,2.6,5.067])l.box(ne,0,h,0,3.065,.084,.221);l.box(Le,-c*1.304,1.427,0,.106,.452,.263);for(const h of[-1,1])l.box(9289674,h*.496,3.682,0,.93,.954,.214);return l.finish()});return c=>{const l=c.shedDoors;o.position.y=1.54-.29*Math.sin(l*Math.PI*6)**2,a.forEach((h,u)=>{const f=u?1:-1;h.rotation.y=f*l*Math.PI/2,h.position.set(f*(3.063-1.53*Math.cos(h.rotation.y)),0,10.725+1.53*Math.sin(l*Math.PI/2))})}}const af=2383954,Iv=3569512;function Ac(n,e,t,i,r=!1){const o=Mo(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,xe*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*xe*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(Le,e,t,.014,i*1.144,.052,"z",32),n.torus(Ee,e,t,.043,i*1.037,.006),yo(n,o,e,t,.048,2*i,2*i);const s=ve(n,e,t,.052);return s.box(Qe,0,.338*i,0,.054*i,1.11*i,.003),s.cyl(6839376,0,0,.006,i*.127,.012,"z"),s.finish(!1)}function Uv(n){const e=new Map;function t(v,y,_,T,A,R,C,S){const b=new At(new Ui(R,C,S),new En({visible:!1}));b.position.set(_,T,A),v.add(b),e.set(b,y)}n.box(ne,-.731,2.511,1.639,.104,.625,.108),n.cyl(ne,-.731,2.673,1.765,.047,.352,"z");const i=ve(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let v=0;v<3;v++)i.box(15504922,0,0,0,.02,.46,.019,0,0,v*xe/3);i.cyl(qi,0,0,0,.049,.058,"z"),i.cyl(Le,0,.203,.051,.021,.14,"z"),i.finish(),t(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=ve(n,.603,2.554,1.958),o=new sh(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(af,-.15,-.413,-.185,1.793,.811,.711),r.box(Iv,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const s=ve(r,0,.206,-.287);s.rotation.x=-.36,s.box(af,-.15,0,-.04,1.81,.412,.09),s.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let v=-5;v<=3;v++)for(const y of[-.172,.175])s.cyl(12227671,v*.19,y,.017,.009,.016,"z",6);for(const[v,y,_]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){s.box(1653560,v,y,.014,_,_,.023);for(const T of[-1,1])for(const A of[-1,1])s.cyl(14921059,v+T*(_/2-.016),y+A*(_/2-.016),.032,.011,.015,"z",6)}const a=Ac(s,-.071,.005,.154,!0),c=Ac(s,.231,.047,.092),l=Ac(s,.457,.047,.092);for(const[v,y]of[Qe,zt,Be].entries()){const _=-.584+v*.105;s.cyl(Le,_,-.071,.02,.043,.03,"z"),s.cyl(y,_,-.071,.046,.036,.042,"z"),s.cyl(ne,_,.049,.016,.031,.022,"z"),s.line(qi,he(_,.046,.02),he(_,.105,.08),.013),s.stone(15315288,_,.106,.082,.022,.022,.022)}t(s,"Battery",-.584,-.071,.067,.096,.105,.079),t(s,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(v=>{const y=new At(new Tr(.027,16),new En);return y.position.set(v,-.071,.069),s.add(y),y.material.color});t(s,"Horn",-.375,-.07,.064,.109,.12,.08),s.box(Le,-.817,.026,.042,.116,.294,.083);for(const v of[-.085,.125])s.box(ne,-.817,v,.091,.143,.097,.07);for(let v=0;v<5;v++)s.box(Le,-.817,.094+v*.014,.128,.113,.008,.009);for(let v=0;v<20;v++)r.torus(Le,-.83+.041*Math.sin(v*.22),.045,-.118+v*.014,.021,.006);t(s,"Radio",-.817,.013,.106,.15,.315,.124),s.finish(!1),r.box(ne,.369,.035,.046,.234,.06,.331);for(let v=0;v<6;v++)r.box(Qe,.28,.071,.161-v*.045,.045,.004,.007);const u=ve(r,.392,.069,.047);u.box(Le,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),t(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const v of[-1,1])for(const y of[-1,1])r.cyl(Ee,-.395+v*.061,.06,.078+y*.061,.012,.018,"y",6),r.cyl(Ee,.369+v*.101,.071,.046+y*.143,.013,.018,"y",6);const f=ve(r,-.395,.064,.078);f.cyl(zt,0,.066,0,.053,.117),f.box(zt,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(ne,0,.16,0,.023,.019),f.finish(!1),t(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Ee,-.032,.038,.152,.258,.029,.146),r.box(Le,-.032,.055,.152,.21,.008,.039);const d=ve(r,-.032,.056,.152);d.cyl(qi,0,.063,0,.013,.118),d.stone(qi,0,.13,0,.031,.031,.031,1),d.finish(!1),t(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(Qe,.636,.048,.003,.185,.005,.278);const g=Mo(256,256,v=>{v.strokeStyle="#493a32",v.lineWidth=4,v.strokeRect(22,27,212,74),v.strokeRect(99,33,58,68),v.beginPath(),v.moveTo(100,34),v.lineTo(156,98),v.moveTo(156,34),v.lineTo(100,98),v.stroke(),v.beginPath(),v.roundRect(23,157,210,56,25),v.stroke();for(const y of[116,227])for(const _ of[47,70,186,209])v.beginPath(),v.arc(_,y,11,0,xe*2),v.stroke()}),x=yo(r,g,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-xe/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const p=Object.entries({delivery:"07   B17",collection:"08   B17",shed:"09   B17",oil:"10   T21",inbound:"11   B17 + G32",outbound:"12   B17 + G32",grain:"13   H43"}).map(([v,y])=>{const _=Ct(r,y,.636,.053,-.095,.151,.042,0,"","#162e32");return _.rotation.x=-xe/2,{job:v,sheet:_}});return t(r,"Order",.635,.055,.003,.188,.042,.296),Ct(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(Mv,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(e.keys()),keys:e,update(v){i.rotation.z+=Math.max(-.45,Math.min(.45,(v.parked?7.8:0)-i.rotation.z)),h[0].setHex(v.battery?16774574:7365455),h[1].setHex(v.starter?16755220:v.running?4582023:8006689);for(const{job:y,sheet:_}of p)_.visible=y===v.job;o.intensity=v.battery?1.43:0,u.rotation.x=.81-v.power*.28,f.rotation.y=(v.brake-.6)*1.42,d.position.x=-.032-.081*v.dir,a.rotation.z=(.5-Math.abs(v.v)*.18)*1.52*xe,c.rotation.z=(.5-(5*v.air-1.5*v.pressure)/8)*1.52*xe,l.rotation.z=(.5-.48*v.pressure)*1.52*xe}}}const Nv=[7361344,8544331,7689538,9728865,8938577],Fv=[8615271,10917766,7366758,9799801,6445139,10914420],yd=7882290,Vo=qe(wn).z;function na(n,e,t,i=io){const r=Math.hypot(t.x-e.x,t.z-e.z)+.003,o=Math.atan2(t.x-e.x,t.z-e.z),s=(e.x+t.x)/2,a=(e.z+t.z)/2;n.box(yd,s,-.068,a,i*.83,.09,r,0,o),n.box(9670279,s,-.019,a,i,.036,r,0,o),n.box(13684176,s,.001,a,i*.7,.004,r,0,o)}function oi(n,e,t,i,r,o=!1,s,a=!1){const c=(r==null?void 0:r.route)??!1,l=s?[s]:a?[Vi[1]]:Vi,h=s?-1/0:a?ua+Kt-Vo:Vo;for(let u=t;u<i;u+=28){const f=ve(n),d=Math.min(i,u+28);for(let g=0;g<40;g++){const x=u+g*.7;if(x>=d)break;const p=qe(x,c,e),m=Math.abs(p.z-h)<4.25,v=(T,A,R,C,S,b)=>{const D=qe(x,c,e+A);f.box(T,D.x,R,D.z,C,S,b,0,p.yaw)};if(m)continue;const y=!c&&!e?l.find(T=>x>=T.start&&x<T.start+17):void 0,_=y?qe(x,y.route).x:0;if(!r||p.z>r.start+16.95){v(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),v(Fn(Nv),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const T of[-1,1])if(v(9929575,T*1.88+(T*_>0?_:0),-.318,.394,.131,.798),!o){const A=y&&x-y.start<ga,R=T*qt;v(A?4277831:5062968,R+_/2,-.097,(A?.77:.286)+Math.abs(_),.037,.167);for(const C of[-1,1])A&&C!==T||v(6641483,R+C*.099+(C*_>0?_:0),-.067,.046,.045,.057)}}if(!(r&&x-r.start<7))for(let T=0;T<(o?4:15);T++){const A=(ke()-.5)*4.1,R=qe(x+(ke()-.5)*.612,c,e+A);if(Math.abs(A)<1.28&&Math.abs(R.z-p.z)<.164)continue;const C=.037+ke()*.073;f.stone(Fn(Fv),R.x,-.172-Math.max(0,Math.abs(A)-1.512)*.208,R.z,C,C*.71,C*.93,0,ke()*xe)}}for(const g of[-1,1]){const x=p=>qe(p,c,e+g*qt);for(let p=u;p<d;p+=.5){const m=r??(e?void 0:l.find(v=>p>=v.start&&p<v.start+17));if(m&&g===(r?-m.side:m.side)){const v=p-m.start;if(v<ga)continue;const y=nf(!!r,_d),_=nf(!!r,jr);if(v+.5>y&&v<_){v<y&&na(f,x(p),x(m.start+y)),v+.5>_&&na(f,x(m.start+_),x(p+.5));continue}}na(f,x(p),x(Math.min(d,p+.5)))}}f.finish(!1)}}function Ov(n,e){for(const t of[!1,!0]){const i=e.start+Ti(t),r=t?-e.side:e.side,o=(s,a)=>qe(i+s,t&&e.route,r*a);for(let s=-5;s<5;s++){const a=c=>o(c*.4,-qt+.131+(Math.abs(c)===5?.106:0));na(n,a(s),a(s+1),.064)}}for(const t of fv()){const i=new ya(t.map(([r,o])=>new fe(r*e.side,-o)));for(const[r,o,s]of[[.081,-.11,yd],[.032,-.029,13684176]]){const a=new cs(i,{depth:r,bevelEnabled:!1});n.part(a,s,0,o,e.start+Ti(!1),1,1,1,-xe/2)}}}function Xs(n,e,t=!1){const i=ve(n);Ov(i,e);const r=t?-3.16:e.name==="J3"?-Ci:-es(.35,.65),o=e.start+1.04,s=t?e.start-4.6:o;t&&(i.box(ne,r,-.08,(o+s)/2,.076,.064,o-s),i.box(Ee,r,.005,s,.304,.267,1.83)),i.box(5326907,r,.024,s,.482,.334,1.58),i.box(ne,r,.197,s,.492,.042,1.61);for(const p of[-1,1])i.box(Ee,r+.198*p,.225,s,.033,.021,1.56),i.box(ne,(r+1.45)/2,-.122,e.start+.94+p*.49,1.45-r,.09,.212);i.finish(),os(n,r,-.087,s,1.28,2.16);const a=ve(n,0,0,o);for(const p of[-.47,.37]){a.box(Le,(r+.75)/2,-.07,p,.75-r,.044,.075);for(const m of[-1,1])a.cyl(11308908,m*.54,-.046,p,.054,.028)}a.finish();const c=ve(n,r,.572,s);c.cyl(ne,0,-.216,0,.037,.519),c.box(Le,0,.014,0,.391,.388,.391);const l=ve(c,0,.014),h=ve(c,0,.014);for(const p of[-1,1])l.box(Qe,0,0,p*.202,.067,.291,.012),h.box(Qe,p*.202,0,0,.012,.291,.067);l.finish(),h.finish(),c.finish();const u=e.name==="I1"||e.name==="I2"?ve(n,$r,.45,1.05):null;if(u){const p=ve(n,$r,0,1.05);p.box(ne,0,.118,0,.5,.57,1.04),p.cyl(Le,0,.45,0,.172,.37,"x");for(const m of[.06,.25])p.box(Be,0,m,0,.527,.074,1.052);p.box(ne,.52,.55,1.48,.071,1.49,.071),ps(p,e.name,.52,1.384,1.48,.657,.423),p.box(Le,-$r/2,-.068,0,$r,.05,.094),p.finish(),u.cyl(Be,0,.507,0,.042,1.081),u.cyl(Le,0,1.06,0,.059,.293),u.cyl(zt,0,.311,0,.162,.16,"x"),u.finish()}const f=32,d=new Of(new Ui,new go,f*4);d.receiveShadow=!0,n.add(d);const g=new jt;let x=-1;return p=>{const m=uv(p,e);if(m===x)return;x=m,u&&(u.rotation.x=(m-.5)*1.74),l.rotation.z=h.rotation.x=e.side*xe*m/2,a.position.x=e.side*xd*(.5-m);let v=0;for(const y of[!1,!0]){let _=tf(e,y,0,m);for(let T=1;T<=f;T++){const A=tf(e,y,T*ga/f,m),R=Math.hypot(A.x-_.x,A.z-_.z);g.rotation.y=Math.atan2(A.x-_.x,A.z-_.z);for(const C of[!1,!0])g.position.set((_.x+A.x)/2,C?-.011:-.063,(_.z+A.z)/2),g.scale.set((_.width+A.width)*(C?.5:.425),C?.03:.082,R+.004),g.updateMatrix(),d.setMatrixAt(v,g.matrix),d.setColorAt(v++,new ot(C?15066847:6373945));_=A}}d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere()}}function kv(n,e,t,i,r){const o=ve(n,e,0,t);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(ne,0,.451,0,.081,.663),o.box(Le,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])o.cyl(4014915,0,l,.094,.147,.17,"z",16),o.box(ne,0,l+.142,.169,.279,.024,.301,.113);if(r==="T2"||r==="T3"){o.box(ne,0,1.385,0,.067,.225,.064),o.box(Le,0,1.59,0,.483,.348,.086),o.box(Qe,.022,1.59,.05,.369,.054,.019);for(const l of[-1,1])o.box(Qe,-.13,1.59+l*.057,.052,.185,.052,.022,0,0,l*.72)}Ct(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const s=l=>{const h=new At(new Tr(.117,24),new En);return h.position.set(0,l,.187),o.add(h),h.material.color},a=s(1.08),c=s(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function Bv(n){oi(n,0,-115,191),oi(n,10.91,-146,261,void 0,!0),oi(n,0,0,nn,Vi[0]),oi(n,0,Kt,ju,Vi[1]);const e=new ui;e.position.set(5.45,0,ua+Kt),e.rotation.y=xe,n.add(e),oi(e,0,Kt,ju,Vi[1],!1,!1,!0),oi(e,0,-272,218,void 0,!1,!1,!0);const t=Vi.map(h=>Xs(n,h));t.push(Xs(e,Vi[1],!0));const i=qe(nn),r=new ui;r.position.set(i.x,0,i.z),n.add(r),oi(r,0,0,Qt-nn,void 0,!1,Gs),oi(r,0,0,Hn-nn+16,Gs,!1,Gs),t.push(Xs(r,Gs));const o=qe(Qt),s=new ui;s.position.set(o.x,0,o.z),n.add(s),oi(s,0,0,ns+1-Qt,void 0,!1,Vs),oi(s,0,0,is+1-Qt,Vs,!1,Vs),t.push(Xs(s,Vs));const a=ve(n);for(const h of[-18,0,5.45,10.91])for(const u of[-1,1]){const f=h+u*.754;a.box(ne,f,-.061,Vo,.182,.09,8.6),a.box(12830400,f,.002,Vo,.075,.011,8.6),a.box(Le,f-u*.082,.001,Vo,.064,.006,8.62)}for(let h=-212;h<254;h+=26){for(const u of[Ci,10.91+Ci]){if(u<5&&(h>-28&&h<23||h<-67&&h>-100))continue;const f=u<5?1:-1,d=4024139;a.box(9539457,u,.148,h,.492,.772,.558);for(const g of[-1,1])a.box(d,u+g*.136,4,h,.062,7.5,.146);for(let g=1;g<14;g++)a.box(d,u,.29+g*.52,h,.039,.608,.047,0,0,g%2?.51:-.51);a.box(d,u+f*1.34,6.59,h,3.116,.08,.077),a.line(d,he(u,5.927,h),he(u+(u<5?5.45-u:10.91-u),6.59,h),.046),a.cyl(Le,u<5?5.45:10.91,6.138,h,.071,.348),a.cyl(d,u<5?5.45:10.91,6.664,h,.041,1.79)}for(const u of[5.45,10.91]){a.box(5391927,u,5.78,h+13,.021,.019,26);for(let f=0;f<4;f++){const d=g=>6.63+.79*((g-2)/2)**2;a.line(ne,he(u,d(f),h+f*6.5),he(u,d(f+1),h+(f+1)*6.5),.012),a.box(Ee,u,2.89+d(f)/2,h+f*6.5,.011,d(f)-5.78,.011)}}}for(const h of[qe(190,!1),qe(ns),qe(Hn+15,"oil"),qe(is,"grain")]){const{x:u,z:f}=h;for(const d of[-1,1])a.box(Le,u+d*.73,.301,f,.151,1.33,.15),a.box(ne,u+d*.73,.24,f+.6,.151,1.71,.142,.812),a.cyl(Le,u+d*.73,.891,f-.23,.24,.29,"z"),a.box(Qe,u+d*.77,.784,f-.122,.548,.418,.027);a.box(zt,u,.784,f,2.622,.419,.218)}a.finish();const c=ve(n,-2.66,0,-43);c.box(9142387,0,.497,0,.11,1.573,.11),ps(c,"15",0,1.24,0,.67,.44),c.finish();const l=od.map(h=>{const u=Q_(h),f=kv(n,u.x,u.z,u.yaw,h.code);return d=>f(h.clear(d))});return h=>{t.forEach(u=>u(h)),l.forEach(u=>u(h))}}const Xr=1974567,ia=3618104,zv=Mo(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let e=-1;e<5;e++)for(const t of[-1,1])n.beginPath(),n.moveTo(384+t*(e*147+10),-10),n.lineTo(384+t*(e*147+140),202),n.stroke()}),bd=new En({color:16774342}),Hv=Mo(128,128,n=>{const e=n.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fffefa"),e.addColorStop(.3,"#ffca6399"),e.addColorStop(1,"#ff9b2600"),n.fillStyle=e,n.fillRect(0,0,128,128)}),Rc=new Z0({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function bo(n,e,t=!1,i){const r=e/2-.63;n.box(ne,0,1.14,0,2.64,.34,r*2),n.box(Le,0,.86,0,1.16,.5,r*1.9);const o=[],s=t?e>zn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of s){const c=ve(n,0,.46,a);c.cyl(ne,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(qi,l*.748,0,0,.46,.14,"x",32),c.cyl(ne,l*.685,0,0,.489,.035,"x",32),c.cyl(Le,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(Ee,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(ia,l*1.06,.665,a,.19,.37,1.3),n.box(Le,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(ia,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(ne,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?ne:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}o.push({axle:c.finish(),offset:a}),os(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(ia,a*1.32,1.2,0,.12,.23,r*2),n.box(t?10102813:ne,0,.91,a*(r-.087),2.8,.73,.17),t&&yo(n,zv,0,.914,a*(r+.003),2.8,.715,a>0?0:xe,!0);for(const l of[-1,1]){const h=l*.88;n.box(Le,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(Ee,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(ne,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(Ee,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(ne,0,.988,a*(r+.063),.33,.38,.13),n.cyl(Ee,0,.99,a*(r+.2),.097,.22,"z"),n.torus(Le,0,.988,a*(r+.317),.094,.047,"x");const c=ve(n,0,.983,a*(r+.317));c.torus(Ee,0,-.153,0,.074,.026),c.cyl(ne,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(Ee,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),(!t||a===1)&&(i==null||i.push(c));for(let l=0;l<8;l++){const h=xe*l/8;n.cyl(Le,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(zt,.393,.918,a*(r+.12),.22,.055,.09)}return os(n,0,-.086,0,5.2,e*1.32),o}function cf(n,e,t,i,r){n.cyl(Le,e,t,i,.173,.18,"z",24),n.cyl(Ee,e,t,i+r*.098,.146,.035,"z",24);const o=new At(new Tr(.118,28),bd);o.position.set(e,t,i+r*.12),o.rotation.y=r>0?0:xe,n.add(o);const s=yo(n,Hv,e,t,i+r*.128,.64,.64,o.rotation.y);return s.material.blending=Dc,s}function Gv(){const n=[],e=new Ji,t=bo(e,zn,!0,n);e.box(4802378,0,1.38,0,2.94,.17,10.36),e.box(Ee,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){e.box(ia,c*1.13,.65,0,.5,.76,2.17),e.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])e.box(ne,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])e.box(ne,c*1.08,.69,l,.21,.244,2.48)}const i=ve(e,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(zt,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(zt,0,2.236,-4.668,.06,1.06,.052);const r=[cf(e,0,2.41,-4.625,-1)];e.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(cf(e,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?of:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(Qe,c*1.022,2.367,-1.6,.023,.207,5.796),e.box(Qe,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(ne,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])e.cyl(Be,c*1.411,1.972,l,.027,1.051);e.line(Be,he(c*1.411,2.49,-5.04),he(c*1.411,2.49,1.21),.03),e.line(Be,he(c*1.411,2.49,4.03),he(c*1.411,2.49,4.974),.03);for(const l of[Xi-.298,Xi+.298]){e.box(ne,c*1.45,.902,l,.087,1.21,.051),e.cyl(Be,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])e.cyl(Be,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])e.box(ne,c*1.423,l,Xi,.142,.067,.566),e.box(Be,c*1.498,l+.008,Xi,.015,.046,.566)}i.finish(),e.cyl(12198171,-.385,3.052,.892,.109,1.29),e.cyl(7743261,-.385,3.65,.892,.13,.059),e.cyl(ne,-.385,3.82,.892,.106,.264),e.cyl(Le,-.385,3.96,.892,.163,.048);const o=[],s=[];e.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;e.box(zt,0,2.06,l,2.895,1.084,.113),e.box(8725787,0,2.593,l,2.87,.071,.141),e.box(zt,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])e.box(zt,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])e.box(Xr,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){e.box(Xr,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])e.box(Xr,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}wc(e,Rc,0,3.214,l,2.54,1.11,.007),e.line(Le,he(.938,3.795,l-.092),he(1.194,3.106,l-.092),.015),e.line(Le,he(1.075,3.459,l-.104),he(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])e.box(Xr,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])e.box(Xr,u+f,3.215,l,.039,1.16,.131);wc(e,Rc,u,3.214,l,1.195,1.134,.007),e.line(Le,he(u+.225,3.796,l+c*.082),he(u+.481,3.131,l+c*.082),.013),e.line(Le,he(u+.437,3.483,l+c*.089),he(u+.514,2.855,l+c*.089),.016)}e.box(zt,c*1.399,2.055,2.114,.105,1.09,1.477);const h=ve(e);h.box(zt,c*1.399,2.055,3.387,.105,1.09,1.1),e.box(zt,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])e.box(zt,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,d=u<3?e:h;for(const x of[2.62,3.785])d.box(Xr,c*1.396,x,u,.122,.048,f);const g=wc(d,Rc,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(g)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(of,c*1.484,2.065,3.35,.025,1.014,.893),h.box(ne,c*1.509,2.423,3.702,.062,.047,.203),o.push(h.finish()),Ct(e,"D  07",c*1.458,2.245,2.112,.696,.214,c*xe/2,"#351e18")}e.profile(Qe,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),e.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])e.box(2174002,c,2.024,3.01,.595,.18,.578),e.cyl(ne,c,1.843,3.01,.081,.49),e.box(2043447,c,2.401,3.249,.557,.786,.137);const a=ve(e,.398,.499,zn/2);for(let c=0;c<12;c++){const l=h=>he(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(Le,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:e.finish(),wheels:t,link:n[0],hose:a,doors:o,panes:s,lights:c=>{bd.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const Ll=10044970,ra=6893344;function lf(n,e){const t=ve(n,e*1.52,2.54);t.box(ra,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)t.box(i%2?12080177:Ll,e*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])t.box(7418913,e*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])t.box(7615778,e*.096,0,i,.077,2.34,.125);for(const i of[-1,1])t.box(8470568,e*.111,0,0,.073,.114,3.62,i*.665);return t.box(ne,e*.178,-.481,1.401,.056,.36,.045),t.finish()}function Ch(n,e,t,i){n.box(12219715,e,t+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,e+r*.528,t+.46,i+o,.047,.79,.092),n.box(15051107,e+o,t+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,e+r*.552,t+o,i,.056,.098,1),n.box(16764297,e,t+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,e+r*.429,t+.048,i,.112,.096,1)}function Pa(n,e,t){const i=ve(n,e*1.55,1.043,-4.69);i.torus(Be,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(Be,0,0,0,.035,.45,.021,r*xe/3);i.cyl(Ee,0,0,0,.04,.064,"x"),i.cyl(Le,e*.044,.192,0,.022,.098,"x"),n.cyl(ne,e*1.433,1.043,-4.69,.061,.202,"x"),t.push(i.finish())}function La(n,e=!1){e&&n.box(ne,1.434,1.932,4.903,.09,1.355,.096),n.box(ne,1.68,.51,5.205,.554,.089,.687),n.box(Be,1.959,.51,5.205,.029,.081,.685);for(const t of[4.93,5.48])n.line(ne,he(1.33,1.144,t),he(1.79,.502,t),.047);for(let t=0;t<8;t++)n.box(Ee,1.716,.565,4.946+t*.073,.421,.016,.024);n.cyl(Be,1.609,1.949,4.903,.029,1.278);for(const t of[1.33,2.561])n.cyl(Be,1.543,t,4.903,.028,.163,"x")}function Vv(){const n=[],e=[],t=new Ji,i=bo(t,Rt,!1,n);t.box(8802872,0,1.334,0,2.933,.109,11.17),La(t);const r=lf(t,-1);lf(t,1);for(const s of[-1,1]){t.box(Ll,0,2.543,s*5.543,2.876,2.438,.102),t.box(ra,0,3.83,s*5.55,2.42,.222,.11);for(const a of[-1.338,-.53,.53,1.338])t.box(ra,a,2.565,s*5.598,.118,2.4,.1);for(const a of[-1,1]){for(let c=0;c<13;c++)t.box(c%2?Ll:10373675,s*1.412,1.458+c*.184,a*3.516,.109,.18,4.07);for(let c=0;c<5;c++)t.box(ra,s*1.478,2.536,a*(1.506+c*1.013),.081,2.467,.092)}for(const a of[1.36,3.766])t.box(6763043,s*1.495,a,0,.122,.114,11.186);Ct(t,"B17",s*1.563,2.965,4.541,1.269,.514,s*xe/2,"#673125"),Ct(t,"21 55   150  0417-8",s*1.559,1.74,4.541,1.69,.193,s*xe/2,"#673125"),Pa(t,s,e);for(const a of[-1,1])for(let c=0;c<2;c++)(s<0||a<0||c>0)&&Ch(t,s*.649,1.394,a*(2.281+c*1.234))}const o=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];t.profile(10067620,o,0,3.783,0,11.357);for(let s=-5;s<=5;s++)t.profile(7502210,o,0,3.801,s*1.125,.045);return{m:t.finish(),wheels:i,door:r,handwheels:e,link:n[0],tail:n[1]}}function Wv(){const n=new Ji,e=[],t=bo(n,Rt,!1,e),i=[];La(n),n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const r of[-1,1]){n.part(new vr(.897,1.316,.56,16),16043150,0,2.635,r*4.559,1,1,1,r*xe/2),n.cyl(16768678,0,2.635,r*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,r*3.39,1.305,.037),n.box(ne,r*1.106,1.528,0,.114,.421,7.222);for(const o of[-.332,.332])n.cyl(Ee,r*1.435,2.557,o,.027,3.2),n.line(Ee,he(r*1.435,4.15,o),he(r*.66,4.56,o),.03);for(let o=0;o<11;o++)n.box(Ee,r*1.45,1.213+o*.282,0,.054,.043,.701);for(const o of[-1,1])n.cyl(Ee,r*.659,4.295,o,.035,.831),n.box(Ee,0,4.697,o,1.344,.057,.056);n.box(Ee,r*.658,4.7,0,.052,.041,2),Pa(n,r,i),n.cyl(Ee,r*1.34,1.415,1,.105,.562,"x"),n.cyl(ne,r*1.615,1.415,1,.158,.091,"x"),n.cyl(Be,r*1.667,1.415,1,.108,.038,"x"),Ct(n,"T21",r*1.325,2.63,1.882,.87,.373,r*xe/2,"#4a4841")}return n.box(ne,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:e[0],wheels:t,handwheels:i}}function qr(n,e,t,i){const r=K_(e,t,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function Do(n,e,t){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const s=qe(e+o,t),a=s.x-n.m.position.x,c=s.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(e/.46,s.yaw-i,0,"YXZ")}}function Xv(n){const e=n===0,t=n===1,i=e?1341877:t?2262135:14109474,r=new Ji,o=[10,6,4.2][n],s=e||t?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,s),e){r.box(Qe,0,2.168,0,o,1.59,s),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(rn,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(ne,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(ne,a,1.673,1.213,1.016,2.369,.066)}else if(t){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(rn,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(rn,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(e||t)&&r.box(rn,o/2,e?2.122:1.987,.542*a,.071,e?1.192:.726,1.03),r.box(Qe,o/2,.883,.632*a,.055,.157,.314),r.box(zt,-o/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*o*.318;r.cyl(Le,h,l,a*s*.447,l,.285,"z",16),r.cyl(Ee,h,l,a*(s*.447+.155),l*.6,.061,"z",12)}}return r.box(ne,o/2,.529,0,.162,.142,s+.032),os(r,0,.009,0,o*1.423,s*1.5),r.finish()}function qv(n){const e=ve(n);e.box(Be,0,.5,0,1.963,.712,1.03),e.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])e.cyl(Le,r*.663,.297,o*.469,.293,.18,"z",16),e.cyl(ne,r*.663,.297,o*.571,.162,.073,"z"),e.box(ne,r*.639,1.458,o*.436,.062,1.479,.063);e.box(ne,1.021,1.023,r*.359,.134,2.046,.104),e.box(Le,1.572,.175,r*.285,1.138,.058,.141)}e.box(ne,0,2.165,0,1.553,.09,1.112),e.box(3157813,-.396,1.129,0,.124,.652,.672),e.box(Le,.433,1.024,0,.351,.25,.809),e.cyl(Ee,.308,1.256,0,.037,.346),e.torus(Le,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){e.box(16773090,.786,2.066,r*.411,.09,.163,.18),e.box(13383457,-.968,.862,r*.353,.033,.091,.15),e.box(16563218,-.248,.481,r*.529,.814,.425,.034),e.cyl(Ee,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)e.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}os(e,0,-.019,0,3.27,1.893,.89),Ai(e,-.111,.592,0).scale.set(.845,.84,.845);const i=ve(n);return Ch(i,0,0,0),i.finish(),e.finish(),{m:e,load:i}}const oa=-18+3.347;function Yv(n,e,t){const i=!e&&t<0,r=e?(t>0?0:5.45)+Ci:-18-t*3.39,o=i?ve(n,oa,.54,$n+.71):ve(n,r,0,lt-t*5.78);o.rotation.y=t>0?xe:0,i?(o.box(ne,0,2.08,-.14,.1,1.28,.17),o.box(ne,0,2.36,-.4,.14,.124,.64)):(o.box(9866624,0,.029,0,.44,.54,.4),o.cyl(ne,0,1.27,0,.068,2.48)),o.box(Qe,0,2.58,0,.556,1.095,.175),o.box(Le,0,2.58,.082,.538,1.038,.112),o.box(ne,0,2.58,-.131,.534,1.027,.113),o.box(Le,0,1.662,0,.452,.52,.16);for(const a of[-1,1])o.box(Qe,0,1.662,.09,.062,.49,.024,0,0,a*.63);const s=[2.81,2.35].map(a=>{o.cyl(4278096,0,a,.139,.212,.142,"z",16),o.box(Le,0,a+.21,.259,.434,.036,.302,.083);const c=new At(new Tr(.17,20),new En);return c.position.set(0,a,.215),o.add(c),c.material.color});return o.finish(),a=>{const c=ii(a,e);s[0].setHex(c?4791062:16720662),s[1].setHex(c?1179509:1060643)}}function Kv(n){const e=[!1,!0].flatMap(c=>[-1,1].map(l=>Yv(n,c,l))),t=ve(n);t.box(5657944,0,-.152,lt,232,.275,8.416);for(let c=-25;c<=25;c++){const l=c*4.14;(l<-20||l>-15&&l<-2||l>13)&&t.box(Qe,l,-.009,lt,2,.009,.1)}for(const c of[-1,1]){for(const l of[-62,60])t.box(11971473,l,-.118,lt+c*4.96,77,.39,1.45),t.box(Qe,l,-.011,lt+c*3.93,77,.018,.11);for(const l of[-18,5.45]){const h=l<0?l+c*4.244:(c>0?5.45:0)+Ci,u=lt-c*4.78;t.cyl(ne,h,1.646,u,.047,3.39);for(const f of[-1,1])t.box(zt,h,2.68,u,.086,1.845,.247,f*.59),t.box(Qe,h,2.68,u,.094,1.721,.158,f*.59);t.box(ne,h,1.537,u,.296,.506,.667)}t.box(Ee,-18+3.347*c,1.44,$n,.31,3.46,.312);for(let l=0;l<6;l++)t.box(l%2?Be:Le,-18+3.347*c,.071+l*.244,$n,.334,.236,.345)}for(const c of[-1,1])t.box(ne,oa,.594,$n+c*.503,.118,1.45,.09),t.cyl(ne,oa,1.31,$n+c*.514,.067,.125,"z");const i=[-1,1].map(c=>{const l=ve(n,oa,1.31,$n+c*.54);l.torus(Be,0,0,0,.304,.036);for(const h of[0,xe/3,2*xe/3])l.box(Be,0,0,0,.56,.036,.035,0,0,h);return l.cyl(ne,0,0,0,.092,.17,"z"),l.cyl(Le,0,.272,c*.107,.039,.224,"z"),l.finish()}),r=[-1,1].map(c=>{const l=ve(n);l.box(ln,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)l.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return l.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-c*.746),l.finish()});for(const c of[-1,1]){const l=ve(n,ea,0,Kr(c===1));c===1&&(l.rotation.y=xe),l.box(7571330,0,.626,0,.77,1.873,.43),l.box(2636346,0,1.239,-.231,.535,.402,.044),l.cyl(zt,-.138,1.238,-.289,.075,.092,"z"),l.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Ct(l,"W",0,.773,-.233,.487,.338,xe),l.finish()}Ai(t,-14.582,-.196,lt-8.354,!0).rotation.y=2.421,Ai(t,-21.452,1.383,qe(ji).z+3.289,!0).rotation.y=1.951,Ai(t,15.84,.362,14.82,!0).rotation.y=xe;for(let c=0;c<3;c++){const l=-26.3-c*.89,h=lt+5.51+ke()*.31,u=Ai(t,l,.084,h,c%2===1);u.rotation.y=1.35+ke()*.33}t.box(2120092,-27.4,2.61,lt+5.836,5.161,.164,1.903);for(const c of[-29.6,-25.2])t.box(ne,c,1.298,lt+6.577,.093,2.465,.107);t.finish();const o=[0,1,2].map(c=>{const l=Xv(c);return n.add(l),l.position.z=lt+(c===1?-2:2),c===1&&(l.rotation.y=xe),l}),s=[-18,5.45].map(c=>[-1,1].map(l=>{const h=new En({color:11147281});for(const u of[-1,1]){const f=new At(new ba(.113,8,6),h);f.position.set((c<0?c+l*4.244:(l>0?5.45:0)+Ci)+l*.16,1.555,lt-l*4.78+u*.166),n.add(f)}return h})),a=qv(n);return c=>{for(const g of e)g(c);for(const g of i)g.rotation.z=c.worksGate*xe*4;r.forEach((g,x)=>g.position.set(-18+(x?1:-1)*(1.644+c.worksGate*3.35),0,$n-.28)),o.forEach((g,x)=>{g.position.x=c.traffic[x]}),s.forEach((g,x)=>g.forEach((p,m)=>p.color.setHex((x?ma(c):c.heldRoad)&&Math.floor(c.elapsed*2.5)%2===m?16719891:4397851)));const l=c.phase==="done"&&(c.job==="delivery"||c.job==="inbound")?c.timer:0,h=je(l/3,0,1),u=je((l-3.2)/3,0,1),f=c.door?qe(c.car).z:qe(ji).z,d=-23.513+4.226*(h-u);a.m.position.set(d,1.402,f),a.load.visible=c.door>0,a.load.position.set(-17.597-4.226*u,1.394+.22*je((l-2.92)/.28,0,1),f)}}const Dl=15840868,Sd=13060900,xa=12080432,sa=2255021,Cc=11182740;function Il(n,e,t,i,r,o,s=Qe){n.box(s,e,t,i,r+.207,o+.212,.137),n.box(2639195,e,t,i+.087,r,o,.051),n.box(5334646,e-r*.236,t,i+.121,r*.42,o-.081,.016),n.box(s,e,t,i+.124,.057,o,.051),n.box(s,e,t+o*.184,i+.134,r,.054,.05),n.box(s,e,t-o*.5-.071,i+.073,r+.33,.131,.383)}function jv(n){const e=ve(n,22.24,0,21);e.rotation.y=-xe/2,e.box(11642522,0,.05,4,70,.59,8),e.box(Qe,0,.24,8,70,.27,.451);for(let t=-34;t<35;t+=2)e.box(8486521,t,.348,6.283,.018,.012,3.417);e.box(Dl,0,4.032,0,23,8.01,8),e.box(11240035,0,.734,0,23.2,.839,8.198);for(const t of[4.04,7.876])e.box(Qe,0,t,0,23.33,.271,8.28);for(let t=-3;t<=3;t++)if(Il(e,3.06*t,6,4,1.51,2.22),t%2===0){e.box(7684916,t*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])e.box(rn,t*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Il(e,t*3.06,2.293,4,1.47,1.846,9916208);for(const t of[-1,1]){e.box(Qe,t*11.12,4.092,4.079,.523,7.78,.254),e.box(Sd,0,9.075,t*2.2,24.39,.206,5.04,t*.458);for(let i=-20;i<=20;i++)e.box(11420198,i*.581,9.149,t*2.2,.055,.123,5.09,t*.458);e.profile(Dl,[[-4,0],[0,2.093],[4,0]],t*11.47,7.97,0,.08,0,xe/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])e.box(rn,t*11.523,r,i,.115,1.94,1.42);e.box(9782577,t*6.53,9.89,-.897,.743,2.29,.755),e.box(6567723,t*6.53,11.114,-.897,.9,.221,.903)}for(const t of[-8,-4,0,4,8])e.box(8796713,t,9.544,2.94,1.65,1.419,1.093),e.box(rn,t,9.595,3.498,1.33,1.108,.041),e.box(5254949,t,9.595,3.54,.09,1.105,.092),e.box(6437425,t,10.318,2.788,2.04,.16,1.862,.079);e.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const t of[-9.8,-6,-2.19,2.19,6,9.8])e.line(ne,he(t,2.65,4.1),he(t,3.621,5.727),.062),e.box(ne,t,3.664,5.06,.101,.096,2.03);Ct(e,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const t of[-15,14,20]){e.box(ln,t,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)e.box(ln,t,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])e.box(ne,t+i*.931,.593,6.109,.09,.51,.451);e.box(9667702,t+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)e.stone(Fn([4618025,6787363,15751212]),t+1.717+ke()*.535,1+ke()*.249,5.75+ke()*.523,.197,.161,.18)}for(const t of[-25,-13,13,25])e.cyl(ln,t,2.62,7.142,.052,5.123),e.box(ne,t,5.123,7.142,.834,.14,.349),e.box(Qe,t,5.047,7.142,.713,.071,.281),e.box(sa,t,2.921,7.13,.596,.661,.063),Ct(e,"1",t,2.922,7.175,.528,.59,0,"#154879");e.finish()}function Jv(n){for(let e=-3;e<6;e++){const t=ve(n,52+ke()*14,0,e*31);t.rotation.y=-xe/2;const i=Fn([15061169,12235941,14604737]),r=4+Math.floor(ke()*4);t.box(i,0,r*1.464,0,24.36,r*2.929,9.83),t.box(ne,0,r*2.928,0,24.58,.247,10.121);for(let s=0;s<r;s++)for(let a=-3;a<=3;a++){const c=1.485+s*2.93;t.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),t.box(Qe,a*3.176,c,5.01,.073,1.593,.091),t.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(t.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),t.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}t.finish(!1);const o=ve(n,28,0,e*26+5+(e===2?-3:0));o.rotation.y=-xe/2,o.box(Fn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const s of[-4,-1,2,5])Il(o,s,2.15,3.54,1.388,1.916,8409660);for(const s of[-1,1])o.box(Sd,1,4.946,s*1.885,15.07,.182,4.122,s*.416);o.profile(Dl,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,xe/2),o.box(xa,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function qs(n,e,t,i){const r=ve(n,e,0,t);r.box(xa,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const s=(o-i/2)*6+3;r.profile(xa,[[-3,0],[2.98,2.73],[3,0]],s,7.79,0,14.017),r.box(8558240,s,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,s+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,s,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,s-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,s,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,s-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(Fn([12937797,11029801,11356714]),s-2.642+ke()*5.24,6.797+ke()*.954,c-.048*a,.396,.147,.087)}}for(const o of[-1,1]){const s=(i*3+.09)*o;for(let a=0;a<3;a++){r.box(rn,s,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,s,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,s+o*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,s+o*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function hf(n,e,t,i){const r=ve(n,e,0,t);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function uf(n,e,t){const i=ve(n,e,0,t);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(Qe,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const s of[1.042,5.693,10.356])i.torus(11311225,0,s,o,2.576,.04,"y");i.torus(Be,0,11.39,o,2.403,.046,"y");for(let s=0;s<12;s++)i.cyl(Be,Math.sin(s*xe/6)*2.403,10.881,o+Math.cos(s*xe/6)*2.401,.026,1.017);i.cyl(Be,2.78,5.789,o,.113,11.81),i.cyl(Be,1.415,11.675,o,.114,2.94,"x")}i.cyl(ln,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Ee,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Ee,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function Zv(n){const e=qe(ji).z,t=ve(n,-18,0,e);t.box(12103586,-4.809,.541,0,6.002,1.442,32),t.box(13878441,-4.835,1.307,0,6.08,.133,32);for(let s=-32;s<32;s++)t.box(s%2?Be:Le,-1.792,1.238,.245+s*.5,.044,.224,.49);t.box(xa,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){t.box(sa,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),t.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),t.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let a=0;a<19;a++)t.box(ne,-7.501,7.48,s*(.418+a*.835),.081,2.453,.063);t.box(ne,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const a=s*6.669;if(t.box(s===0?2432800:2512248,-7.534,3.434,a,.228,4.144,4.394),t.box(sa,-7.248,5.5,a,.466,.309,4.829),s!==-1&&s!==0)for(let c=0;c<3;c++)Ch(t,-5.8+c*1.223,1.39,a+2.122)}t.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),t.box(sa,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const a=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);t.box(1394557,-2.718,4.27275,a,.157,3.3985,.17),t.box(1857418,-4.663,5.849,a,6.303,.222,.161,0,0,-.065),t.line(1856384,he(-2.741,4.296,a),he(-4.506,5.83,a),.082);for(let c=0;c<6;c++)t.box(c%2?Be:Le,-2.718,1.4735+c*.2,a,.157,.2,.17)}for(const s of[-12,-6,0,6,12])t.box(ne,-4.165,5.981,s,.5,.09,1.76),t.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new sh(16771519,11,8);i.position.set(-4.165,5.704,0),t.add(i),Ct(t,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,xe,"#11518b"),Ct(t,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,xe/2,"#144889");const r=ch(.49,.22);for(const s of[-1,1])t.box(Be,r,.533,s*1.2,.137,1.63,.159),t.box(Le,r,.659,s*1.2,.173,.294,.191),t.box(Be,r,-.238,s*1.2,1.02,.064,.16);ps(t,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),t.finish();const o=ve(n,-19.73,1.404,e);return o.box(Ee,0,0,0,.654,.039,1.903),o.finish(!1),o}function $v(n){jv(n),Jv(n),qs(n,-38,41,4),qs(n,-10.51,89,1),qs(n,-36,-18,5),qs(n,-7.5,147,1),hf(n,-11,104,30),hf(n,-39,51,38),uf(n,-11,119),uf(n,-34,6);const e=Zv(n),t=ve(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-lt)<7||(t.box(9602939,-24,.743,o,.213,2.018,1.977),t.box(Cc,-24,1.727,o,.32,.127,2.02),t.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?mn(t,-23.204,o,12+ke()*4,!0):r%3===0&&Sn(t,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&mn(t,o<58?-25.63:-4.304,o,10+ke()*6,!0)}const i=$n+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const s=-18+r*(3.35+o*2.16);t.box(8486e3,s,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)t.box(a===0?9340282:11775384,s+r*1.08,.008+a*.439,i,2.087,.428,.092);t.box(Cc,s+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&Sn(t,s,i-.94,1.26)}t.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)t.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);t.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;t.box(Cc,-10.6,.752,o,.121,2.06,.121);for(let s=0;s<6;s++)t.box(5268044,-10.6,.028+s*.326,o-1.375,.023,.021,2.75);r%3===1&&mn(t,-13.8,o,10+ke()*4,!0),r%4!==0&&Sn(t,-11.33,o,1.1+ke()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;mn(t,o,-82-r*1.61,8.9+ke()*4.2,!0),Sn(t,o*.87,-78-r*1.84,1.26)}t.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)t.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=qe(r,!0,-3.65);t.cyl(5661540,o.x,3.296,o.z,.073,7.1),t.line(Ee,he(o.x,6.81,o.z),he(o.x+1.21,7.44,o.z),.061),t.box(ne,o.x+1.45,7.451,o.z,.824,.138,.291),t.box(Qe,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=qe(r,!0,-6).x;r<79&&r!==22&&Sn(t,o,r,1.092)}return t.finish(),r=>{e.visible=r.door>.85,e.position.z=qe(r.car).z}}const Qv=556708,Pc=1088193,en=1394535,ar=15897369;function e2(){const n=new Ji,e=[],t=[],i=bo(n,Rt,!1,e);La(n,!0),n.box(Qv,0,2.86,0,2.77,1.67,9.83),n.box(en,0,2.074,0,2.9,.14,9.94),n.box(Qe,0,3.34,0,2.8,.21,9.86),n.box(Pc,0,3.7,0,2.96,.14,10),n.box(qi,0,3.91,0,1.6,.31,9.94);const r=new vr(1,.29,1,4,1).rotateY(xe/4).toNonIndexed();r.computeVertexNormals();for(const s of[-1,1]){n.part(r,Pc,0,1.635,s*2.46,1.96,.862,3.44),n.box(ne,0,1.252,s*2.46,.86,.18,1.57),n.box(qi,s*1.096,3.906,0,.716,.11,9.93,0,0,-s*.346),n.box(Ee,s*1.255,1.452,0,.102,.115,10.94);for(let a=-4;a<=4;a++){const c=a*1.211;n.box(Pc,s*1.408,2.877,c,.111,1.587,.082),a%2===0&&n.line(en,he(s*1.36,2.03,c),he(s*1.27,1.37,c),.064)}for(const a of[-1,1])n.line(en,he(s*1.17,2.26,a*4.89),he(s*1.17,1.4,a*5.46),.077),n.cyl(Be,s*1.29,1.911,a*5.45,.034,1.25);n.cyl(Be,0,2.49,s*5.45,.034,2.58,"x"),Ct(n,"H43",s*1.409,2.724,-1.815,.98,.46,s*xe/2,"#124360");for(let a=0;a<3;a++)n.box(Qe,s*1.399,2.71-a*.102,-4.225,.021,.045,.712-a*.145);Pa(n,s,t),n.cyl(Ee,s*.345,2.9,-5.209,.033,3.17),n.line(Ee,he(s*.345,4.475,-5.209),he(s*.345,4.087,-4.88),.034)}for(let s=0;s<10;s++)n.cyl(Ee,0,1.56+s*.3,-5.209,.03,.7,"x");const o=[0,1].map(s=>{const a=Ea(s);n.box(en,0,4.105,a,1.48,.103,1.916),n.box(Le,0,4.161,a,1.25,.024,1.74);for(const h of[-1,1])n.box(ne,h*.708,4.123,a-Math.sign(a)*1.01,.05,.064,4.032);const c=ve(n,0,4.24,a);c.box(ar,0,0,0,1.535,.108,1.973);for(const h of[-.826,0,.826])c.box(Be,0,.066,h,1.472,.057,.068);for(const h of[-1,1])Ct(n,String(s+1),h*1.401,2.855,Math.sign(a)*3.025,.433,.433,h*xe/2,"#ffbf25","#14364c");return Ct(c,String(s+1),0,.062,Math.sign(a)*.427,.49,.51,0,"#ffca30","#1a3644").rotation.set(-xe/2,0,xe/2,"XYZ"),c.finish()});return{m:n.finish(),wheels:i,handwheels:t,link:e[0],lids:o}}function t2(n,e){const t=qe(_o,"grain"),i=ve(n,t.x,0,t.z);i.box(12103319,-8.3,-.248,0,13.09,.379,32);for(let s=-1;s<=1;s++){const a=s*8.14,c=-10.32;i.cyl(9799800,c,.464,a,3.92,1.044,"y",24),i.cyl(15588023,c,8.73,a,3.67,15.56,"y",24),i.cyl(ar,c,12.79,a,3.706,2.22,"y",24),i.cyl(en,c,16.52,a,3.79,.287,"y",24),i.cyl(qi,c,17.44,a,3.79,1.61,"y",24,.14),i.cyl(ne,c,18.431,a,.508,.413);for(const l of[1.43,5.36,9.29,15.74])i.torus(Ee,c,l,a,3.677,.048,"y");Ct(i,"M 0"+(s+2),c+3.75,12.8,a,2.6,1.16,xe/2,"#f29319","#173e5b");for(const l of[-1,1]){const h=a+l*.365;i.cyl(Ee,c+3.917,8.829,h,.038,16.75),i.line(Ee,he(c+3.917,17.19,h),he(c,18.64,h),.039)}for(let l=0;l<43;l++)i.cyl(Ee,c+3.917,l*.382+.79,a,.024,.81,"z")}i.box(en,-10.32,18.929,0,1.851,.51,19.1),i.box(Ee,-10.32,19.38,0,.81,.46,19.02);for(const s of[-1,1]){for(const a of[19.68,20.12])i.box(Be,-10.32+s*.87,a,0,.061,.059,19.13);for(let a=-6;a<=6;a++)i.box(Be,-10.32+s*.87,19.637,a*1.55,.058,1.064,.058)}i.box(14726770,-4.818,9.706,9.24,2.904,19.602,4.2),i.box(ar,-4.818,19.91,9.24,4.266,3.624,5.017),i.box(en,-4.818,21.83,9.24,4.691,.28,5.342),i.box(rn,-2.655,20.374,9.24,.098,1.484,4.472),i.box(en,-8,19.064,9.24,4.71,.796,1.409);for(let s=0;s<6;s++)i.box(rn,-3.338,2.01+s*2.736,9.24,.092,1.201,1.816);for(const s of[-2.318,2.318]){for(const a of[-5.67,-3.34])i.box(Ee,a,.206,s,.728,.58,.792),i.box(en,a,5.34,s,.263,9.846,.288);i.box(en,-2.382,7.61,s,7.69,.38,.28),i.line(en,he(-3.34,5.15,s),he(-.49,7.61,s),.132),i.line(en,he(-5.67,6.01,s),he(-3.34,3.79,s),.113),i.line(en,he(-5.67,3.79,s),he(-3.34,6.01,s),.113),i.box(ar,-2.34,9.97,s,7.824,.327,.216);for(let a=-4;a<=1;a++)i.line(Qe,he(a-1,7.79,s),he(a,9.929,s),.067)}i.box(en,-2.358,10.23,0,8.054,.247,5.21),i.box(en,1.303,8.834,0,.211,2.285,4.985),Ct(i,"M · MAGTÁR",1.427,8.867,0,4.747,1.66,xe/2,"#164667"),i.line(Ee,he(-4.77,15.53,7.64),he(-.015,10.24,0),.311),i.box(ar,0,8.629,0,2.062,2.86,2.066),i.cyl(ar,0,6.674,0,.512,1.124,"y",12,1.994),i.cyl(Ee,0,5.964,0,.48,.843);const r=ve(i,0,0,0);r.cyl(ne,0,5.526,0,.383,1.115);for(let s=0;s<5;s++)r.cyl(Ee,0,5.029+s*.142,0,.414,.048);r.cyl(Be,0,5.004,0,.462,.129),r.finish();const o=ve(i);o.cyl(15970875,0,4.42,0,.185,.517,"y",9,1.22);for(let s=0;s<11;s++)o.stone(16768642,.239*Math.cos(s*2.2),4.234+.034*s,.239*Math.sin(s*2.2),.053,.061,.054);o.finish(),i.box(ar,-4.432,1.452,-5.584,3.285,3.046,4.746),i.box(rn,-2.762,1.87,-5.584,.125,1.352,4.37);for(let s=-2;s<=2;s++)i.box(Qe,-2.67,1.872,-5.584+s*.898,.086,1.428,.059);i.box(en,-4.399,3.042,-5.584,3.817,.235,5.214),i.box(en,-3.182,.532,-1.132,.424,1.179,.71),i.box(Ee,-3.182,1.171,-1.132,.53,.149,.847),Ai(i,-3.872,-.047,-1.18,!0).rotation.y=xe/2,i.box(ne,-2.946,1.344,-10.3,.107,3.104,.11),ps(i,"M",-2.946,2.698,-10.3,.91,.91),i.box(11051669,-9,-.237,17.997,29,.205,5.16);for(let s=0;s<15;s++){const a=-22+s*1.94;i.box(9472889,a,.58,20.8,1.886,1.66,.112),i.box(11973796,a-.97,.685,20.8,.132,1.907,.165),s%2===1&&mn(i,a,23.2,9.1+s%5*1.33,!0),Sn(i,a,19.877,.8+s%4*.18)}for(let s=0;s<12;s++){const a=-46+2.35*s;Sn(i,s<5?3.36:4.64,a,.91+.265*(s%3)),s<6&&s%2===1&&mn(i,3.52,a,10.3+s*.72,!0)}for(let s=0;s<7;s++)Sn(i,-7.3,-19.4-s*1.65,1.12);for(const s of[-14,14])i.cyl(ne,-5.14,3.862,s,.092,8.16),i.line(ne,he(-5.14,7.826,s),he(-3.06,8.409,s),.064),i.box(Ee,-2.858,8.402,s,1.27,.176,.508),i.box(Qe,-2.854,8.306,s,1.085,.066,.429);return i.finish(),s=>{const a=ad(s);r.position.y=-a.spout*.34,o.visible=a.flow,o.rotation.y=s.timer*9,e.lids.forEach((c,l)=>{const h=Ea(l);c.position.z=h-(l===s.bays?Math.sign(h)*2.011*a.lid:0)})}}function n2(){const n=new Ji,e=[],t=bo(n,vo,!0,e),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(Qe,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Ee,0,3.72,0,3.08,.21,13.37),n.box(ne,0,3.883,0,2.48,.17,12.54),n.box(Le,0,3.998,0,1.85,.19,4.43);for(let a=-10;a<=10;a++)n.box(Ee,0,4.119,a*.208,1.82,.073,.065);const s=[];for(const a of[-1,1]){const c=a*6.641;n.box(o,0,2.54,c,2.989,1.98,.087),n.box(r,0,2.969,c+a*.058,2.756,1.005,.092),n.box(r,0,3.535,c+a*.1,3.07,.094,.28),Ct(n,"V 43",0,2.069,c+a*.052,.939,.354,a>0?0:xe,"#173a60");const l=[];for(const h of[-1,1]){n.box(rn,h*.671,2.97,c+a*.112,1.232,.809,.044),n.line(Le,he(h*.253,2.591,c+a*.14),he(h*.971,3.095,c+a*.14),.022);const u=h*1.521;n.box(r,u,3,a*5.85,.031,1,1.22),n.box(rn,h*1.546,3,a*5.85,.029,.846,1.075),n.box(r,u,2.592,a*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,a*4.592,.042,1.966,.872),n.box(rn,h*1.585,3,a*4.592,.04,.796,.66);for(const f of[-.54,.54])n.cyl(Ee,h*1.59,1.82,a*4.592+f,.024,1.57);for(const f of[.6,.905,1.21])n.box(Ee,1.41*h,f,a*4.592,.249,.068,.82)}for(const[h,u]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(ne,h,u,c+a*.083,.19,.25,"z",12);const f=new En,d=new At(new Tr(.138,12),f);d.position.set(h,u,c+a*.219),d.rotation.y=a>0?0:xe,n.add(d),l.push(f)}s.push(l);for(let h=-3;h<=3;h++){n.box(ne,1.527*a,3,h*1.095,.042,.946,.945);for(let u=0;u<7;u++)n.box(Ee,1.564*a,2.613+u*.123,h*1.095,.051,.053,.9)}Ct(n,"V 43",a*1.544,1.815,0,1.17,.423,a*xe/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,a*.713,4.122,h,.088,.341);for(let u=0;u<4;u++)n.cyl(6566176,a*.713,4+u*.078,h,.139,.037)}n.box(ne,0,4.317,a*3.96,1.872,.094,2.039)}for(const a of[-1,1]){const c=a*.558;for(const l of[-1,1]){const h=he(c,5.05,3.96+l*1.497);n.line(zt,he(c,4.367,3.96+l*.443),h,.055),n.line(zt,h,he(c,5.66,3.96+l*.132),.048),n.cyl(zt,0,5.05,3.96+l*1.497,.056,1.217,"x"),n.line(ne,he(c,4.39,-3.96+l*.309),he(c,4.48,-3.96-l*1.37),.053)}n.line(Ee,he(a*.96,5.727,3.96),he(a*1.2,5.54,3.96),.037)}return n.box(ne,0,5.717,3.96,1.984,.1,.29),n.box(Le,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:t,link:e[0],lights(a){s.forEach((c,l)=>c.forEach((h,u)=>h.color.setHex(l===1===a?16774583:u===2?3487289:15868177)))}}}function Ul(n,e,t,i,r){const o=ve(n,e,t,i);for(let s=0;s<5;s++)for(let a=0;a<5;a++){const c=(s-2)*.405,l=.196+a*.378;if(r){const h=8.6+(s*3+a*2)%5*.145;o.cyl([9521190,11295018,8470564][(s+a)%3],c,l,0,.202,h,"z",10);for(const u of[-1,1])o.cyl(15251321,c,l,u*h/2,.172,.011,"z",10),o.cyl(13207891,c,l,u*(h/2+.009),.088,.011,"z",10)}else o.box((s+a)%2?14259527:16104307,c,l,0,.393,.361,8.8)}for(const s of[-3.24,3.24])o.box(ne,0,.963,s,2.071,1.971,.092),o.box(Ee,0,1.965,s,.481,.06,.174);return o.finish()}function i2(){const n=new Ji,e=[],t=[],i=bo(n,Rt,!1,e);La(n,!0),n.box(9983530,0,1.338,0,2.744,.114,11.22);for(const r of[-1,1]){n.box(ln,0,2.139,r*5.521,2.756,1.621,.171);for(let o=-2;o<=2;o++)n.box(ne,o*.574,2.144,r*5.622,.106,1.62,.082);n.box(ln,r*1.378,1.339,0,.09,.328,11.21);for(const o of[-4.15,-2.13,0,2.13,4.15])n.box(ln,r*1.303,2.041,o,.137,2.313,.159),n.box(Be,r*1.303,3.185,o,.143,.11,.165);Ct(n,"G32",r*1.456,1.29,3.052,1.272,.412,r*xe/2,"#123e35"),Pa(n,r,t)}return{m:n.finish(),wheels:i,link:e[0],handwheels:t,logs:Ul(n,0,1.414,0,!0),boards:Ul(n,0,1.414,0,!1)}}function r2(n,e){const t=qe(Pi),i=ve(n,t.x,0,t.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){h<0&&i.box(o,-4.84,6.62,h,4.305,.374,.488);for(const u of[h<0?-6.75:-2.81,6.51]){i.box(10328201,u,.189,h,.79,.712,.849),i.box(o,u,3.447,h,.403,5.815,.458);for(const f of[-1,1])i.line(o,he(u,5.103,h),he(u,6.44,h+f*1.74),.114)}i.box(o,1.853,6.62,h,9.8,.374,.488);for(let u=0;u<4;u++)i.box(u%2?Le:Be,6.51,.66+u*.241,h,.431,.241,.502);Ct(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?xe:0,"#13554c")}for(const h of[-2.81,6.51])i.box(o,h,6.407,0,.509,.359,22.72),i.box(Ee,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(ne,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,10.21])Ul(i,4.402,-.069,h,!1);Ai(i,5.94,-.09,6.23,!0).rotation.y=xe;const s=ve(i);for(const h of[-.624,.624])s.box(r,1.84,7.084,h,9.868,.71,.339);for(const h of[-2.81,6.51]){s.box(ne,h,6.88,0,.54,.36,2.33);for(const u of[-.87,.87])s.cyl(Ee,h,6.865,u,.183,.694,"x")}s.box(r,5.98,5.915,0,1.31,1.96,1.621),s.box(rn,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])s.box(r,5.329,6.041,h,.082,1.28,.079);const a=ve(s);a.box(ne,0,7.554,0,1.731,.282,1.958),a.cyl(r,0,7.967,0,.431,1.572,"z");const c=ve(a,0,7.43);for(const h of[-.508,.508])c.cyl(Le,h,-.5,0,.029,1);const l=ve(a);l.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let u=0;u<7;u++)l.box(u%2?Be:Le,(u-3)*.184,-.17,h,.184,.192,.216);for(const h of[c,l,a,s,i])h.finish();return h=>{const u=h.job==="inbound",f=u?h.millTime:0,d=(y,_)=>{const T=je((f-y)/_,0,1);return T*T*(3-2*T)},g=(h.tail-Pi)*d(0,1.8)*(1-d(6,3.6));s.position.z=g;const x=d(3.4,2.5),p=d(6,3.6),m=d(9.7,3.3),v=1.414+2.15*x-3.32*m;l.position.y=v+2.26+2.08*(1-d(1.8,1.6)+d(13,2)),c.scale.y=7.43-l.position.y,a.position.x=4.31*p,e.logs.visible=u,e.boards.visible=!u,e.logs.position.set(a.position.x,v,f>0?g+Pi-h.tail:0)}}function o2(n){const e=new G_({canvas:n,antialias:!0,powerPreference:"high-performance"}),t=new f0,i=new Dn(41,1,.092,390),r=new ui,o=new ui,s=new ya([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([B,Me])=>new fe(B,Me))),a=new cs(s,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new En({color:1256242}),l=new En({color:16763441}),h=new At(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,o.add(h,new At(a,[l,c]));const u=new At(new ih(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(o,u),t.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function d(B){r.visible=!!B,B&&(r.position.set(B.x,0,B.z),o.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),o.rotation.y=Math.atan2(i.position.x-B.x,i.position.z-B.z))}const g=Av(t,e),x=Gv(),p=Uv(x.m),m=Vv(),v=Wv(),y=e2(),_=t2(t,y);t.add(y.m);const T=i2(),A=n2(),R=r2(t,T);t.add(T.m,A.m);const C=Lv(t);qr(v.m,to,"three",3.75);const S=x.hose.clone();S.position.z=Rt/2,m.m.add(S),t.add(x.m,m.m,v.m),Rv(t);const b=Dv(t),D=Pv(t),k=Bv(t),G=$v(t),j=Kv(t),V=()=>{const B=innerWidth,Me=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(B*Me)))),e.setSize(B,Me,!1),i.aspect=B/Me,i.updateProjectionMatrix()};V(),window.addEventListener("resize",V);let Y=0,$;function X(B){const Me=us(B);qr(x.m,B.s,Me,2.93);const Ve=St(B)?y:Ft(B)?v:m,et=Ft(B)?m:v,ht=vh(B);qr(Ve.m,B.car,ht,3.75),y.m.visible=St(B),m.m.visible=!St(B),v.m.visible=!ti(B)&&!St(B),T.m.visible=ti(B),A.m.visible=ti(B)||St(B),ti(B)&&(qr(T.m,B.tail,Tl(B),3.75),Do(T,B.tail,Tl(B)),T.handwheels.forEach(ye=>ye.rotation.x=B.tailBrake?0:7.78),T.link.position.x=B.paired?.14:0),A.m.visible&&(qr(A.m,B.electric,"main",4.04),Do(A,B.electric,"main"),A.lights(B.phase==="departure"&&B.timer<21),A.link.rotation.x=Qu(B)?-Math.PI/2:0),R(B),_(B),qr(et.m,to,"three",3.75),Do(x,B.s,Me),Do(Ve,B.car,ht),Do(et,to,"three");const it=$!==B.job||B.elapsed<=0||B.elapsed<Y?1:B.elapsed-Y;$=B.job,Y=B.elapsed;const K=(ye,Fe,Re)=>ye+dr.clamp(Fe-ye,-it*Re,it*Re);x.link.rotation.x=K(x.link.rotation.x,B.coupled?-Math.PI/2:0,5),x.hose.visible=B.coupled,m.tail.rotation.x=K(m.tail.rotation.x,B.joined||B.paired?-Math.PI/2:0,5),et.link.position.x=B.joined?.14:0,S.visible=B.joined||B.paired,Ve.link.position.x=B.coupled||Qu(B)?.14:0,et.handwheels.forEach(ye=>ye.rotation.x=0),Ve.handwheels.forEach(ye=>ye.rotation.x=K(ye.rotation.x,B.handbrake?0:7.78,14)),m.door.position.z=-3.13*B.door,x.lights(B.battery),p.update(B),k(B),b(B),D(B),G(B),j(B);const te=on(B)?A.m:mi(B)&&B.phase==="done"?x.m:(B.phase==="done"||B.phase==="transfer")&&B.job!=="shed"?Ve.m:x.m;g(te.position.x,te.position.z)}function de(B,Me,Ve){x.doors.forEach((et,ht)=>{const it=ht===0?-1:1,K=B===it?Me:0,te=dr.smoothstep(Ve*it,1.08,1.35);x.panes[ht].position.y=3.201-te*1.14,et.position.set(-it*Math.min(1,K*6)*.157,0,-1.11*K)})}return{scene:t,renderer:e,camera:i,loco:x.m,car:m.m,hopper:y.m,tank:v.m,flat:T.m,electric:A.m,worker:C,waypoint:d,controls:p,update:X,cabDoor:de}}function di(n,e){const t=qe(n,e);return{x:141+t.z*1.39,y:74-t.x*(t.x>0?6:2.85)}}function cr(n,e,t){let i="";for(let r=e;r<=t;r++){const{x:o,y:s}=di(r,n);i+=(r===e?"M":"L")+o.toFixed(1)+" "+s.toFixed(1)}return i}const s2=n=>n==="main"||n==="three"?250:n==="oil"?Hn+15:n==="grain"?is:n?ns:191,a2=cr(!1,-97,191)+cr("main",-95,250)+cr("three",Kt,16)+cr(!0,0,ns)+cr("oil",nn,Hn+15)+cr("grain",Qt,is),ff=di(Nn,!1),df=di(lt,!1).x;function Ys(n,e,t,i,r=!1){const{x:o,y:s}=di(n,e);return`<path d="M${o-12} ${s+i*12}h24" stroke="#b57929" stroke-width="5"/><text x="${r?o+25:o}" y="${s+i*(r?12:25)+4}">${t}</text>`}const c2=Ys(ji,!0,"W",1)+Ys(Pi,!0,"F",-1)+Ys(Hn,"oil","L",-1,!0)+Ys(_o,"grain","M",1);function Io(n,e,t,i){const{x:r,y:o}=di(n,e),s=di(n-1,e),a=di(n+1,e);if(r<-12||r>512)return"";const c=Math.atan2(a.y-s.y,a.x-s.x)*180/Math.PI,l=i*1.39-1.4;return`<rect fill="${t}" transform="translate(${r} ${o}) rotate(${c})" x="${-l/2}" y="-5.5" width="${l}" height="11" rx="2"/>`}function wd(n){const e=us(n),t=on(n)||n.phase==="dispatch"||mi(n)&&n.phase==="done"||n.job==="inbound"&&n.phase==="request"?"main":e,i=Ft(n),r=St(n),o="#803d21",s="#ca8417";return`<svg style="font-size:13px" viewBox="0 0 500 193" role="img" aria-label="Yard from above. Shed left, track 3 above track 2, works below. Current route in green." text-anchor="middle">
 <path d="M${df} 25V179" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <g stroke="#948670" stroke-width="4" fill="none">
   <path d="${a2}"/>
   <path stroke="#116458" d="${cr(t,t==="main"?-95:-97,s2(t))}"/>
   <rect x="${ff.x-15}" y="${ff.y-11}" width="30" height="22" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="26" y="58">Shed</text><text x="71" y="94">Neck</text>
 <text x="111" y="94">J3</text><text x="139" y="94">J</text>
 <text x="302" y="31">Track 3</text><text x="302" y="64">Track 2</text>
 <text x="${df}" y="17">Road</text><text x="${di(nn,!0).x-4}" y="114">I1</text><text x="${di(Qt,!0).x}" y="146">I2</text>
 <text x="${di(rd,!0).x+11}" y="142">Storage</text>
 ${c2}
 ${Io(n.s,e,"#bc3725",zn)}
 ${Io(n.car,vh(n),r?"#1686aa":i?s:o,Rt)}
 ${ti(n)?Io(n.tail,Tl(n),s,Rt):r?"":Io(to,"three",i?o:s,Rt)}
 ${ti(n)||r?Io(n.electric,"main","#163b81",vo):""}
 </svg>`}function l2(n,e,t){const i=n.phase,r=pt(n),o=mt(n),s=Ft(n),a=St(n),c=hs(n),l={arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:kn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",clearI2:_c(n)?"Set I2 for the elevator":"Pull H43 clear of I2",hatch:"Align hatch "+(n.bays+1)+" at elevator M",filling:"Loading hatch "+(n.bays+1),stow:a?"Leave H43 on track 3":"Leave both wagons on track 3",dispatch:"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:a?"Setting I2 for M":"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 2",request:a?"Collect H43 beyond I2":n.job==="inbound"?"Receive B17 and G32 on 3":n.job==="outbound"?"Collect B17 and G32":s?"Track 2 → Oil depot L":o?"Shed → Track 2":r?"Warehouse W → Track 3":"Track 2 → Warehouse W",approach:fa(n)?n.coupled?"Release "+c+"’s handbrake":"Couple "+c:"Approach "+c,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Xn(n)?"Stop clear of the road":r||n.job==="inbound"?"Pull clear of J3":"Pull clear of the points",setting:s||n.job==="inbound"?"Setting the works lead":r?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:s||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":kn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Pull clear of the pump":o?"Return to the shed":r?"Pull the diesel clear of J3":"Pull clear of the platform",done:a?"H43 departed · 32 t of wheat":n.job==="inbound"?"G32 at F · B17 at W":n.job==="outbound"?"Electric freight departed":s?"T21 empty at depot L":o?"Diesel secured in the shed":r?"B17 and T21 on track 3":"B17 delivered to warehouse W"},h=i==="spot"&&!s&&!n.paired&&!xt(n),u=i==="spot"&&(n.heldRoad||ds(n))&&!da(n),f=i==="returnGate"&&e.seated&&n.s>no+4,d=f||!xt(n)&&(i==="shove"||h||u);let g=br(n)&&!h?"Reopen the road":l[i];f&&(g="Draw up short of the gate"),u&&(!xt(n)||!n.heldRoad)&&(g="Move clear of the works gate");const x=mr(n);x&&xt(n)&&(g={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[x]);const p=(C,S,b)=>({objective:g,key:C,hint:S,metres:b});if(n.gateMotion){const C=n.gateMotion>0;g=(C?"Opening ":"Closing ")+(o?"shed doors":"works gate");const S=o?n.shedDoors:n.worksGate;return p("",Math.round(100*(C?S:1-S))+"%")}if(n.overrun&&e.seated)return g=n.incident,n.v!==0?n.overrun.direction===n.dir?p("","Emergency braking"):p("Space","Brake once clear"):n.overrun.direction===n.dir?p("KeyX","Reverse to clear the limit"):p("KeyW","Move back clear");if(on(n)){const C=Ca(n);if(t!=null&&t.manual&&!C)return p("KeyT","Return to driver");if(!C)return p("KeyC",e.outside?"Cab view":"Watch track 3");if(g={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to "+c,release:"Release "+c+"’s handbrake"}[C],!(t!=null&&t.manual))return t!=null&&t.auto?p("","Flagman at work"):p("KeyK","Send flagman · T to take over")}if(i==="throw")return p("","Wait for the horizontal bar");if(i==="filling"){const C=ad(n);return g="Hatch "+(n.bays+1)+" · "+C.tonnes.toFixed(1)+" / "+2*sd+" t",p("KeyC",e.outside?"Cab view":"Watch the spout")}if(i==="transfer"){const{time:C,tonnes:S}=ld(n);return g=C<3?"Connecting the hose":C>=15?"Stowing the hose":"Oil received · "+S.toFixed(1)+" / "+hh+" t",p("KeyC",e.outside?"Cab view":"Watch the pump")}if(i==="done")return p("KeyO",o?"Shed record":r?"Departure record":"Delivery record");if(e.busy)return p("",e.seated?"Boarding":"Climbing down");if(i==="protect"&&!ii(n)||i==="setting")return p("",i==="protect"?"Wait for crossing green":"Wait for the signal");const m=d?null:Th(n);if(t!=null&&t.returning&&e.seated)return p("",t.walking?"Flagman walking to the last wagon":"Flagman boarding");if(t!=null&&t.auto)return p("","Flagman at work");if(t!=null&&t.manual&&!bn(n))return p("KeyT","Return to driver");if(n.signalling){if(Xn(n))return p("KeyE","Step down at the crossing");const C=Math.max(0,tn(n)-n.s);if(g=i==="fetch"?"Flagman · G32":"Flagman · T21",kn(n)&&xt(n))return p("KeyE","Step down to couple",0);if(n.flag==="stop"&&!xt(n))return p("","Stopping",C);const S=Cl(n);return S==="stop"?p("Space","Signal stop",C):S==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",C):n.flag==="stop"?p("KeyW","Signal approach",C):p("",n.flag==="slow"?"Watch the buffer gap":i==="fetch"?"Approaching G32":"Approaching T21",C)}if(!e.seated){if(e.outside)return p("KeyC","Return to first person");const C=e.destinationNow(n);if(C==="path"||C==="bend")return g=C==="bend"?"Follow the curve":r?"Walk to the crossing path":"Walk back across the road",p("KeyQ","Face the path",e.distance(C,n));const S={points:a?"I2 lever":"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:i==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:on(n)?"electric coupling":"diesel coupling"};if(!e.near(C,n))return g="Walk to the "+S[C],p("KeyQ","Face "+S[C],e.distance(C,n));const b={points:a?"Set I2 for M":"Set I1 for L",couple:"Couple "+c+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:on(n)?"Uncouple the electric":"Uncouple the diesel",join:i==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:i==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return p("KeyE",b[C])}if(Xn(n)&&br(n)&&xt(n))return p("KeyT","Work from the last wagon");if(i==="fetch"&&kn(n)&&xt(n))return p("KeyK","Send flagman to G32");if(x&&xt(n))return p("KeyE","Climb down");if(i==="cold"){if(!n.battery)return p("KeyY","Connect battery");if(n.starter)return p("","Cranking");if(!n.running)return p("KeyY","Start diesel");if(n.air<1)return p("","Building air · "+Math.floor(n.air*100)+"%")}if(i==="shutdown")return n.parked?p("KeyY",n.running?"Stop diesel":"Isolate battery"):p("KeyP","Set engine handbrake");if(n.parked)return p("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!xt(n))return p("Space","Set at least 50% brake");if(i==="hatch"&&mh(n)&&xt(n))return p("KeyR","Load hatch "+(n.bays+1));if(i==="neck"&&xt(n))return p("KeyR","Request the neck");if(i==="dispatch")return p("KeyR","Call electric locomotive");if(i==="request")return p("KeyR",n.job==="inbound"?"Admit inbound freight":r?"Request "+c+" release":"Radio for track 2");const v=On(n)&&Cl(n)==="stop",y=Math.abs(n.s-tn(n)),_=n.v*(tn(n)-n.s)>0,T=i==="approach"||On(n),A=_&&y<=pd(n)+Math.abs(n.v)*.46&&(!T||Math.abs(n.v)*3.6>3);if(!xt(n)&&(!d&&_c(n)||m||v||A||d&&(y<1||n.v!==0&&(n.s-tn(n))*n.v>0)))return p(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-tn(n)));if(m)return p("KeyE","Climb down");if(_c(n)&&i==="draw")return p("KeyR",r?"Request track 3":s||n.job==="inbound"?"Request works lead":"Request route to W");const R=Math.abs(n.s-tn(n));if(Al(n)!==n.dir)return xt(n)?p("KeyX",Al(n)===1?"Select reverse":"Select forward",R):p("Space","Stop to change direction",R);if(!n.power&&!n.v)return p("KeyW",n.dir===1?"Reverse slowly":"Apply power",R);if(n.brake===1)return p("","Braking",R);if(Math.abs(n.v)*3.6>Rl(n)+.3&&n.brake<.5)return p("BracketRight","Ease down",R);if(i==="withdraw"&&!r&&!o&&R>16&&n.power===1)return p("","Pull clear",R);if(i==="approach"&&!fa(n)&&R<16)return p("","Close the buffer gap",R);if((i==="stage"||i==="withdraw"&&o)&&R<4)return p("","Watch the buffers",R);if(i==="hatch"&&R<10)return p("","Creep to the spout",R);if(s&&i==="pump"&&R<4)return p("","Watch the pump",R);if((s||n.paired)&&i==="spot"&&R<3)return p("","Stop clear of the road",R);if(i==="spot"&&R<3)return p("","Watch the door mark",R);if(n.power<3&&R>16&&Math.abs(n.v)*3.6<10&&!n.brake)return p("KeyW","Increase power",R);if(On(n)&&R>11&&!e.external){if(!e.rear)return p("KeyF","Look back for flags",R);if(e.stance!==2)return p("LeftWindow","Lean out for flags",R)}return On(n)&&R<=11?p("","Watch the buffer gap",R):!e.external&&Math.abs(e.stance)<2&&n.dir===1&&n.coupled?p("KeyC","View leading wagon",R):!e.external&&e.rear!==(n.dir===1)?p("KeyF",e.rear?"Look ahead":"Look back",R):p("",i==="pump"?"Approaching pump L":i==="spot"?"Approaching the platform":i==="withdraw"?"Withdrawing":i==="assemble"?"Approaching T21":i==="fetch"?"Approaching G32":i==="mill"?"Approaching the crane":"Watch the clearance",R)}function h2(n){const e=pt(n),t=St(n)?[["Couple H43 on the storage track and release its handbrake",["request","approach"]],["Pull clear of I2. Walk to the lever and set it for M",["clearI2","throw"]],["Stop under the spout. Radio to fill hatch 1",n.bays===0?["hatch","filling"]:[]],["Advance 5.5 m. Stop and radio to fill hatch 2",n.bays===1?["hatch","filling"]:[]],["Draw up to the gate. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Cross, close the gate and release traffic",n.heldRoad?["draw"]:[]],["Pull clear of J3 and request track 3",n.heldRoad?[]:["draw","setting"]],["Secure H43 between T3 and the road, then detach",["stow"]],["Withdraw clear of J3 and call for pickup",["withdraw","dispatch"]],["Flagman · Couple the electric and release H43",["departure"]]]:n.job==="inbound"?[["Radio for the electric freight on track 3",["request"]],["Flagman · Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||ds(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:n.job==="outbound"?[["Collect B17 from warehouse W",["request","approach"]],["Push to F. Have the flagman couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Flagman · Couple the electric and release B17",["departure"]]]:Ft(n)?[["Request track 2 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:mt(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 2, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:e?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]],i=n.phase==="done",r=i?t.length:ti(n)||St(n)?t.findIndex(([,h])=>h.includes(n.phase)):n.phase==="assemble"&&kn(n)?5:Xn(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:t.findIndex(([,h])=>h.includes(n.phase)),o=t.map(([h],u)=>`<div class="entry ${r>u?"done":r===u?"active":""}"><strong>${h}</strong><span>${r>u?"✓":r===u?"Current":""}</span></div>`).join(""),s=St(n)?"<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.":n.job==="inbound"?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":n.job==="outbound"?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Ft(n)?"<strong>Track 2 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":mt(n)?"<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":e?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=St(n)?"Electric departed with H43 carrying 32 t of wheat.":n.job==="inbound"?"G32 delivered to F and B17 to W.":n.job==="outbound"?"Electric departed with B17 and G32.":Ft(n)?"Depot L received 24 t. T21 empty, hose stowed.":mt(n)?"B17 secured on track 2. Diesel shut down and shed closed.":e?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.",c=i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:"<p>"+s+"</p>",l=St(n)?"Red diesel · Turquoise H43 · Blue electric · Green route":ti(n)?"Red diesel · Blue electric · Brown B17 · Gold G32":"Red diesel · Brown B17 · Gold T21 · Green route";return c+wd(n)+o+(i?"":"<p>"+l+"</p>")}const u2=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio for a route or a hopper fill","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Crew role / send flagman","T / K"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,e])=>'<div class="entry"><span>'+n+"</span><strong>"+e+"</strong></div>").join("")+"<p>A and D follow the view. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class f2{constructor(){Ke(this,"muted",!1);Ke(this,"audio");Ke(this,"bus");Ke(this,"motor");Ke(this,"tremolo");Ke(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=.3,t.connect(e.destination);const i=this.gain=e.createGain();i.gain.value=0,i.connect(t);const r=this.motor=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=e.createOscillator(),s=e.createGain();o.frequency.value=8.75,s.gain.value=.03,o.connect(s).connect(i.gain),this.tremolo=s,o.start()}update(e,t){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(t||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(e.running||e.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(e.starter?12+(1.7-e.starter)*6:31+e.power*5+Math.abs(e.v),r,.31),this.gain.gain.setTargetAtTime(e.running?.09+e.power*.014:e.starter?.106:0,r,.28)}tone(e,t=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),s=r.createGain(),a=r.currentTime;o.type="triangle",o.frequency.value=e,s.gain.value=0,s.gain.linearRampToValueAtTime(i,a+.012),s.gain.setValueAtTime(i*.81,a+t*.63),s.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(s).connect(this.bus),o.start(),o.stop(a+t)}}const Ge=n=>document.getElementById(n),Ot=(n,e)=>{n.textContent!==e&&(n.textContent=e)},Ii=Ge("game"),Ph=Ge("loading");function d2(){try{return o2(Ii)}catch(n){throw Ph.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const It=d2(),Dt=new f2,L=wa();It.update(L);const _a=()=>new gv(It.camera,It.loco,St(L)?It.hopper:Ft(L)?It.tank:It.car,ti(L)?It.flat:Ft(L)?It.car:It.tank,L,It.electric);let Ae=_a(),ut=new vd(_a(),L);const gn=()=>ut.view(Ae,L),Lh=()=>l2(L,gn(),ut),qn=new Set,Yt=Ge("panel"),Da=Ge("action"),Lc=Ge("primary"),wi=Ge("secondary");let Ia=0,Dh=0,aa=0,Nl=performance.now();function Tt(n,e=2.4){Ot(Ge("notice"),n),Ia=e}const Wo={delivery:{num:"07",name:"Deliver B17",desc:"Track 2 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 2 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 2 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup",next:"grain"},grain:{num:"13",name:"Load the grain hopper",desc:"Storage → Grain elevator M → Track 3 · 32 t of wheat"}},Wi=n=>Wo[n].num,Fl=n=>"industry/order-"+Wi(n)+"/v1",Ed="industry/last-order";function pn(){try{localStorage.setItem(Ed,L.job),L.phase==="done"||L.phase==="request"&&!mt(L)||L.phase==="cold"&&!Ae.seated&&!L.battery&&L.elapsed===0?localStorage.removeItem(Fl(L.job)):localStorage.setItem(Fl(L.job),JSON.stringify({sim:L,crew:ut.save(),seated:Ae.seated,position:Ae.pos.toArray(),yaw:Ae.yaw,pitch:Ae.pitch,stance:Ae.stance}))}catch{}Dh=L.elapsed}function Td(n){try{const e=localStorage.getItem(Fl(n));if(!e)return;const t=JSON.parse(e),i=ev(n,t.sim);return i.job!==n||!Object.keys(wa()).every(r=>typeof i[r]==typeof L[r])||!["arrival","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","clearI2","hatch","filling","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...t,sim:i}}catch{return}}function ko(n,e=!0){gr();const t=e?Td(n):void 0;Object.assign(L,wa(n),t==null?void 0:t.sim),aa=Ia=0,Dh=L.elapsed,It.update(L),Ae=_a(),ut=new vd(_a(),L),ut.restore(t==null?void 0:t.crew),document.title="Industry · Order "+Wi(n),Ot(Ge("wagonCode"),ti(L)?"B17 + G32":hs(L)),Ot(Ge("orderNumber"),"Order "+Wi(n)),t&&(t.seated||!xt(L)?Ae.board(L,!0):(Ae.pos.copy(Ae.destination("ladder",L)),Array.isArray(t.position)&&t.position.length===3&&t.position.every(Number.isFinite)&&Ae.pos.fromArray(t.position),Ae.fov=65),Number.isFinite(t.yaw)&&Number.isFinite(t.pitch)&&(Ae.yaw=t.yaw,Ae.pitch=t.pitch,Ae.seated&&[-2,-1,0,1,2].includes(t.stance)&&(Ae.stance=t.stance))),gn().update(0,L,qn),It.worker(L,ut,gn().external,Ae),It.cabDoor(Ae.side(L),Ae.doorOpen,L.signalling||ut.manual&&rs(L)?2:Ae.headX),pn(),t&&(It.renderer.render(It.scene,It.camera),Rd(),Ln("saved"))}function p2(){let n="delivery";try{const e=localStorage.getItem(Ed);e&&Object.hasOwn(Wo,e)&&(n=e)}catch{}ko(n)}function gr(){Yt.close(),qn.clear(),Nl=performance.now(),Dt.update(L,!1)}function Ln(n){const e=L.phase==="done",t=pt(L),i="Order "+Wi(L.job),r={rules:"Yard rulebook",order:e?mt(L)?"Shed record":t?"Departure record":"Delivery record":"Shunting order "+Wi(L.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Wi(L.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};Ot(Ge("heading"),r[n]);const o=Ge("content"),s=n==="jobs";if(Yt.classList.toggle("rules",n==="rules"),n==="rules"){o.replaceChildren();const c=document.createElement("a");c.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",c.target="_blank",c.rel="noopener",c.textContent="Illustrated rulebook (PDF)",o.append(c),o.insertAdjacentHTML("beforeend",wd(L));for(const l of vv.trim().split(/\n\n+/).slice(1)){const h=l.startsWith("## "),u=document.createElement(h?"h2":"p"),f=l.startsWith("Red above")?"red":l.startsWith("Vertical white")?"rail":l.startsWith("One yellow flag")?"flag":"";if(f){const d=document.createElement("span");d.className="swatch "+f,u.append(d)}u.append(l.replace(/^## /,"")),o.append(u)}}else if(s){o.innerHTML="";for(const c of Object.keys(Wo)){const l=document.createElement("button");l.className="choice";const h=c===L.job,u=h?e?"Complete":"Current":Td(c)?"Resume":"Start",{name:f,desc:d}=Wo[c];l.innerHTML=`<strong>${Wi(c)} · ${f}</strong><b>${u}</b><span>${d}</span>`,l.onclick=()=>h?gr():ko(c),o.append(l)}}else o.innerHTML=n==="controls"?u2:n==="pause"?"<p>"+i+" · "+Lh().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":h2(L);const a=e&&n==="order"?Wo[L.job].next:void 0;Ot(Lc,n==="restart"?"Restart":n==="controls"||n==="rules"||s?"Close":a?a==="collection"?"Collect B17":"Start order "+Wi(a):e?"Return to yard":"Resume"),Lc.onclick=n==="restart"?()=>ko(L.job,!1):a?()=>ko(a):gr,wi.hidden=!1,n==="rules"||n==="controls"?(Ot(wi,n==="rules"?"Controls":"Rulebook"),wi.onclick=()=>Ln(n==="rules"?"controls":"rules")):n==="restart"?(Ot(wi,"Cancel"),wi.onclick=gr):n==="pause"||n==="saved"||s||e?(Ot(wi,"Restart order"),wi.onclick=e?()=>ko(L.job,!1):()=>Ln("restart")):(Ot(wi,n==="order"?"Controls":i),wi.onclick=()=>Ln(n==="order"?"controls":"order")),qn.clear(),pn(),Dt.update(L,!0),Ge("tooltip").hidden=!0,Yt.open||Yt.showModal(),Yt.scrollTop=0,Lc.focus({preventScroll:!0})}Yt.oncancel=n=>{n.preventDefault(),gr()};Yt.onclick=n=>{n.target===Yt&&!Yt.matches(":hover")&&gr()};function Ol(n){var e;if(((e=L.overrun)==null?void 0:e.direction)===L.dir&&n)return Tt("Reverse and move back clear first.");if(ut.returning&&n)return Tt("Wait for the flagman to board.");wh(L,n)?Dt.tone(122,.053,.09):Tt(L.parked?"Release the engine handbrake first.":L.phase==="request"?"Call by radio first.":L.handbrake&&L.coupled?"Release "+hs(L)+"’s handbrake first.":"Wait for the route.")}function Ua(n){if(Dt.start(),Yt.open){n==="KeyL"&&!Yt.classList.contains("rules")?Ln("rules"):n==="KeyJ"&&Ge("heading").textContent!=="Shunting jobs"?Ln("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&gr();return}if(n==="KeyM"){Dt.muted=!Dt.muted,Dt.muted||Dt.start(),Ge("wave").setAttribute("d",Dt.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return Ln("pause");if(n==="KeyL")return Ln("rules");if(n==="KeyH")return Ln("controls");if(n==="KeyO")return Ln("order");if(gn().busy)return;if(n==="KeyC")return gn().toggle();if(n==="KeyJ")return Ln("jobs");if(L.phase==="done"||L.phase==="transfer"||L.phase==="filling"||L.phase==="throw")return;const e=gn().workHere(L);if(ut.available(L,Ae.seated)&&(n==="KeyT"||n==="KeyK")){(n==="KeyT"?ut.swap(L):ut.assign(L))?(qn.clear(),pn()):Tt("Crew change unavailable.");return}if(!(on(L)&&!ut.manual)){if(L.signalling){if(n==="KeyF")return ut.person.watchDriver();if(n==="KeyE"&&ut.stepDown(L)){pn();return}["Space","KeyW","KeyS"].includes(n)&&(md(L,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Dt.tone(488,.13):Tt("Wait for the driver to stop."));return}if(!(ut.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))){if(!Ae.seated||ut.manual){const t=gn();if(ut.manual&&!bn(L))return;const i=t.destinationNow(L);if(n==="KeyQ")return t.face(i,L);if(n!=="KeyE")return;if(t.outside)return t.toggle();if(!ut.manual&&e&&!mt(L)&&t.near("ladder",L)&&!t.near(e,L)){t.board(L),pn();return}if(L.gateMotion||i==="path"||i==="bend")return;if(L.phase==="protect"&&!ii(L))return Tt("Wait for crossing green.");if(!t.near(i,L))return Tt("Walk closer. Q faces the marker.");if(i==="ladder"){t.board(L),pn();return}e&&t.operate(L)&&(e==="reopen"&&Tt("Road traffic released."),L.gateMotion&&t.face(e,L),Dt.tone(184,.18),Dt.tone(77,.32),pn());return}switch(n){case"KeyP":ov(L)?(Dt.tone(110),pn()):Tt(xt(L)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!mt(L)||!["cold","shutdown"].includes(L.phase))return Tt("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(L.phase==="cold"?!L.battery:!L.running))return Tt(L.phase==="cold"?L.battery?"Use the starter.":"Connect the battery first.":L.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":sv(L)?(Dt.tone(176),pn()):L.phase==="shutdown"&&!L.parked&&Tt("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":fi(L,Math.round(L.brake*100+(n==="BracketRight"?20:-20))/100),Dt.tone(93,.069);return;case"KeyI":return Ae.toggleBuffers();case"KeyV":return Ae.togglePoints();case"KeyA":case"KeyD":return Ae.shift(Ae.viewSide(n==="KeyA"?-1:1),qn.has("ShiftLeft")||qn.has("ShiftRight"));case"KeyZ":return Ae.shift(0);case"LeftWindow":return Ae.shift(Ae.viewSide(-1),!0);case"RightWindow":return Ae.shift(Ae.viewSide(1),!0);case"KeyG":case"KeyE":if(!xt(L))return Tt("Stop and set the brake to climb down.");if(L.phase==="setting")return Tt("Wait for the signal.");if(!Ae.canLeave(L))return Tt("Move the cab clear of the crossing.");Ae.leave(L),pn();return;case"KeyW":Ol(L.power+1);return;case"KeyS":Ol(L.power-1);return;case"Space":fi(L),Dt.tone(82,.15);return;case"KeyX":dd(L)?Dt.tone(146):Tt(xt(L)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return Ae.turn();case"KeyB":Dt.tone(392,.74,.33),Dt.tone(311,.75,.32);return;case"KeyR":{const t=L.phase==="hatch";iv(L)?(Dt.tone(774,.14),Tt(t?"Spout lowering. Keep the brake set.":on(L)?"Track 3 reserved for the electric. C for a lineside view.":L.phase==="approach"?pt(L)?hs(L)+" released. Check the rear window.":Ae.rear?"Track 2 clear.":"Track 2 clear. Press F to look back.":L.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),pn()):Tt(L.phase==="hatch"?"Align the hatch under the spout and stop with at least 50% brake.":"Stop clear of the points before calling.");return}}}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>Ua(n.dataset.key);Da.onclick=()=>Ua(Lh().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLK]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||Yt.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(qn.add(n.code),Ua(n.code)))});window.addEventListener("keyup",n=>qn.delete(n.code));window.addEventListener("blur",()=>{qn.clear(),!Yt.open&&(L.power||L.v)&&Ln("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!Yt.open&&L.phase!=="request"&&L.phase!=="done"&&Ln("pause")});window.addEventListener("pagehide",pn);const pf=new om,mf=new fe,pr=Ge("tooltip");function Ad(n){if(!Ae.seated||ut.occupied||L.signalling||Ae.busy||Ae.external||Math.abs(Ae.headX)>1.29||Yt.open)return;mf.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),pf.setFromCamera(mf,It.camera);const e=pf.intersectObjects(It.controls.targets,!1)[0];return e&&It.controls.keys.get(e.object)}let Nt;Ii.onpointerdown=n=>{Nt||n.button!==0||Yt.open||(Dt.start(),Ii.setPointerCapture(n.pointerId),Nt={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:Ad(n),notch:L.power,brake:L.brake,moved:!1},pr.hidden=!0)};Ii.onpointermove=n=>{if(!Nt){const i=Ad(n);Ii.style.cursor=i?"pointer":"grab",pr.hidden=!i,i&&(Ot(pr,i+(i==="Power"||i==="Brake"?" · Drag":"")),pr.style.left=Math.min(innerWidth-130,n.clientX)+"px",pr.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==Nt.id||Yt.open)return;const e=n.clientY-Nt.start,t=Math.max(13,innerHeight*.027);if(Nt.control){if(Nt.moved||(Nt.moved=Math.abs(e)>4),Nt.moved&&Nt.control==="Power"){const i=je(Nt.notch-Math.round(e/t),0,5);L.power!==i&&Ol(i)}Nt.moved&&Nt.control==="Brake"&&fi(L,Nt.brake+e/(4*t))}else gn().drag(n.clientX-Nt.x,n.clientY-Nt.y);Nt.x=n.clientX,Nt.y=n.clientY};Ii.onpointerup=n=>{if((Nt==null?void 0:Nt.id)!==n.pointerId)return;const{control:e,moved:t}=Nt;Nt=void 0,!t&&e&&!Yt.open&&Ua({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[e])};Ii.onlostpointercapture=()=>{Nt=void 0};Ii.onpointerleave=()=>{pr.hidden=!0};Ii.onwheel=n=>{gn().outside&&(gn().zoom=je(gn().zoom+n.deltaY*.0012,.51,2.42))};const m2=Da.querySelector("b"),gf=Da.querySelector("kbd"),kl=Ge("forward");kl.onpointerdown=n=>{kl.setPointerCapture(n.pointerId),qn.add("KeyW")};kl.onlostpointercapture=()=>qn.delete("KeyW");const g2=Ge("turn");function Rd(){const{objective:n,key:e,hint:t,metres:i}=Lh(),r=L.phase==="done",o=gn(),s=Ae.seated&&!Ae.busy&&!r&&!ut.manual&&L.phase!=="transfer"&&L.phase!=="filling"&&!on(L),a=s&&!L.signalling,c=(!Ae.seated||ut.manual)&&!o.busy&&!o.outside&&!r&&!L.gateMotion&&!(L.phase==="protect"&&!ii(L)),l=ut.showingFlag(L),h=ut.available(L,Ae.seated);Ge("crew").hidden=o.busy||r||ut.auto||!h&&!l,Ge("swap").hidden=!h,Ge("assign").hidden=!bn(L),Ot(Ge("swap"),ut.manual||L.signalling?"T · Driver":"T · Flagman");const u=Ge("aspect");if(u.hidden=!l,!u.hidden){const x=Eh(L);u.dataset.flag!==x&&(u.dataset.flag=x),Ot(u.querySelector("span"),xv[x]+(L.signalling?"":" · "+Ra(L).name))}Ge("flags").hidden=!L.signalling||!!bn(L)||kn(L),Ge("park").setAttribute("aria-pressed",String(L.parked)),Ge("buffers").setAttribute("aria-pressed",String(Ae.buffers)),Ot(Ge("buffers"),Ae.buffers?"Cab":"Buffers"),Ot(Ge("objective"),n);const f=Ge("crossing");if(f.hidden=!(L.heldRoad||L.phase==="returnGate"||L.phase==="shove"||ds(L)),!f.hidden){const x=ii(L);f.classList.toggle("clear",x);const p=L.gateMotion?L.gateMotion>0?"opening":"closing":L.worksGate?"open":"closed";Ot(f,(x?"Crossing green":L.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+p)}Ge("distance").hidden=i===void 0,i!==void 0&&Ot(Ge("distance"),i.toFixed(i<10?1:0)+" m"),Ge("drive").hidden=!a||ut.auto||["cold","shutdown"].includes(L.phase),Ge("instruments").hidden=!s,Ge("look").hidden=!a&&!L.signalling,Ge("windows").hidden=!a||Ae.external,Ge("groundhelp").hidden=Ge("walk").hidden=!c;const d=gn().workHere(L);Ge("inspect").hidden=ut.auto||!c||!d||!o.near(d,L);const g=o.destinationNow(L);if(It.waypoint(c&&L.phase!=="throw"&&!ut.auto&&(!ut.manual||bn(L))&&!o.near(g,L)?o.destination(g,L):void 0),Ge("notice").hidden=Ia<=0||Ae.busy,(!a||Ae.external||Math.abs(Ae.headX)>1.29)&&(pr.hidden=!0),s){Ot(Ge("amount"),Math.round(100*L.brake)+"%"),Ge("points").setAttribute("aria-pressed",String(Ae.points)),Ot(Ge("points"),Ae.crossing?"Cab":Ae.points?"Frog":xh(L)?St(L)?"Points I2":"Points I1":Fo(L)?"Points J3":"Points J");for(const[x,p]of["left","desk","right"].entries())Ge(p).setAttribute("aria-pressed",String(Math.sign(Ae.stance)===Ae.viewSide(x-1)));Ot(Ge("speed"),(Math.abs(L.v)*3.6).toFixed(1)),Ot(Ge("limit"),"Guide "+Number(Rl(L).toFixed(1))+" km/h"),Ge("speed").classList.toggle("above",Math.abs(L.v)*3.6>Rl(L)+.05),Ot(Ge("direction"),L.parked?"PARK":L.dir===1?"REV":"FWD"),Ge("power").style.width=L.power*20+"%",Ge("brake").style.width=Math.round(100*L.pressure)+"%",Ge("leave").hidden=!Ae.canLeave(L)||ut.auto,Ot(g2,L.signalling?o.rear?"Look at driver":"Look at buffers":Ae.rear?"Look ahead":"Look back")}Da.disabled=!e,gf.hidden=!e,Ot(m2,t),Ot(gf,e==="BracketRight"?"]":e==="LeftWindow"?"A ×2":e.replace("Key",""))}function Cd(n){const e=je((n-Nl)/1e3,0,.16);if(Nl=n,!Yt.open){aa+=e;const t=L.phase,i=L.holds,r=L.violations,o=L.penalty;for(;aa>=yn;)hv(L),ut.update(L,yn)&&(Dt.tone(184,.16),pn()),aa-=yn;t!==L.phase&&((L.phase==="transfer"||L.phase==="done")&&(Ae.points=Ae.crossing=Ae.buffers=!1),L.phase==="done"&&(ut.manual&&ut.swap(L),!mt(L)&&!Ft(L)&&!mi(L)&&Tt("C · "+(pt(L)?"View departure pair":"View unloading"),7),Dt.tone(780,.21)),L.phase==="approach"&&L.job==="inbound"&&Tt("Electric clear. Collect both wagons on track 3."),(L.phase==="shove"||L.phase==="assemble"||L.phase==="stow")&&(Tt((pt(L)?"Track 3":Ft(L)||L.job==="inbound"?"Works lead":"Route W")+" set. Check the signal."),Dt.tone(780,.18)),L.phase==="hatch"&&Tt(L.bays?"16 t loaded. Advance to hatch 2.":"I2 set for M. Stop at hatch 1."),L.phase==="returnGate"&&St(L)&&Tt("32 t loaded. Spout clear."),L.phase==="pump"&&Tt("I1 set for L. Horizontal bar."),t==="protect"&&(L.phase==="spot"||L.phase==="neck")&&Tt("Crossing clear. Gate open."),pn()),o!==L.penalty?(Dt.tone(54,.35,.58),Tt((L.violations!==r?L.incident:i===L.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(L.penalty-o)+" points",4)):i!==L.holds&&Tt("Movement limit reached. Brake applied."),L.phase!=="done"&&L.elapsed-Dh>1&&pn(),Ia-=e,Dt.update(L,!1),It.update(L),gn().update(e,L,qn),It.worker(L,ut,gn().external,Ae),It.cabDoor(Ae.side(L),Ae.doorOpen,L.signalling||ut.manual&&rs(L)?2:Ae.headX),Rd(),It.renderer.render(It.scene,It.camera),Ph.hidden=!0,Ge("hud").hidden=!1}requestAnimationFrame(Cd)}p2();Yt.open&&(Ph.hidden=!0,Ge("hud").hidden=!1);requestAnimationFrame(Cd);
