var ld=Object.defineProperty;var hd=(n,t,e)=>t in n?ld(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Yt=(n,t,e)=>hd(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=e(r);fetch(r.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ml="180",ud=0,xh=1,fd=2,qu=1,Yu=2,mi=3,yi=0,fn=1,ni=2,Bi=0,Wr=1,fc=2,_h=3,vh=4,dd=5,Zi=100,pd=101,md=102,gd=103,xd=104,_d=200,vd=201,Md=202,yd=203,dc=204,pc=205,bd=206,Sd=207,Ed=208,wd=209,Td=210,Ad=211,Rd=212,Cd=213,Pd=214,mc=0,gc=1,xc=2,Kr=3,_c=4,vc=5,Mc=6,yc=7,ea=0,Ld=1,Dd=2,zi=0,Id=1,Ud=2,Nd=3,Fd=4,Od=5,kd=6,Bd=7,Ku=300,jr=301,Jr=302,bc=303,Sc=304,na=306,Ec=1e3,tr=1001,wc=1002,Dn=1003,zd=1004,is=1005,ii=1006,_a=1007,er=1008,si=1009,ju=1010,Ju=1011,Io=1012,yl=1013,ar=1014,ri=1015,qo=1016,bl=1017,Sl=1018,Uo=1020,$u=35902,Zu=35899,Qu=1021,tf=1022,Jn=1023,No=1026,Fo=1027,El=1028,wl=1029,ef=1030,Tl=1031,Al=1033,Ps=33776,Ls=33777,Ds=33778,Is=33779,Tc=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Lc=37492,Dc=37496,Ic=37808,Uc=37809,Nc=37810,Fc=37811,Oc=37812,kc=37813,Bc=37814,zc=37815,Hc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Kc=36494,jc=36495,Jc=36283,$c=36284,Zc=36285,Qc=36286,Hd=3200,Gd=3201,Rl=0,Vd=1,Ii="",wn="srgb",$r="srgb-linear",Ws="linear",ve="srgb",Mr=7680,Mh=519,Wd=512,Xd=513,qd=514,nf=515,Yd=516,Kd=517,jd=518,Jd=519,yh=35044,bh="300 es",oi=2e3,Xs=2001;class ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sh=1234567;const Ro=Math.PI/180,Oo=180/Math.PI;function pr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function Cl(n,t){return(n%t+t)%t}function $d(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Zd(n,t,e){return n!==t?(e-n)/(t-n):0}function Co(n,t,e){return(1-e)*n+e*t}function Qd(n,t,e,i){return Co(n,t,1-Math.exp(-e*i))}function tp(n,t=1){return t-Math.abs(Cl(n,t*2)-t)}function ep(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ip(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rp(n,t){return n+Math.random()*(t-n)}function op(n){return n*(.5-Math.random())}function sp(n){n!==void 0&&(Sh=n);let t=Sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ap(n){return n*Ro}function cp(n){return n*Oo}function lp(n){return(n&n-1)===0&&n!==0}function hp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function up(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fp(n,t,e,i,r){const o=Math.cos,s=Math.sin,a=o(e/2),c=s(e/2),l=o((t+i)/2),h=s((t+i)/2),u=o((t-i)/2),f=s((t-i)/2),d=o((i-t)/2),x=s((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function kr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const nr={DEG2RAD:Ro,RAD2DEG:Oo,generateUUID:pr,clamp:oe,euclideanModulo:Cl,mapLinear:$d,inverseLerp:Zd,lerp:Co,damp:Qd,pingpong:tp,smoothstep:ep,smootherstep:np,randInt:ip,randFloat:rp,randFloatSpread:op,seededRandom:sp,degToRad:ap,radToDeg:cp,isPowerOfTwo:lp,ceilPowerOfTwo:hp,floorPowerOfTwo:up,setQuaternionFromProperEuler:fp,normalize:an,denormalize:kr};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,s=this.y-t.y;return this.x=o*i-s*r+t.x,this.y=o*r+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,s,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=o[s+0],d=o[s+1],x=o[s+2],g=o[s+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==f||l!==d||h!==x){let m=1-a;const p=c*f+l*d+h*x+u*g,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const M=Math.sqrt(b),T=Math.atan2(M,p*w);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}const _=a*w;if(c=c*m+f*_,l=l*m+d*_,h=h*m+x*_,u=u*m+g*_,m===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,o,s){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=o[s],f=o[s+1],d=o[s+2],x=o[s+3];return t[e]=a*x+h*u+c*d-l*f,t[e+1]=c*x+h*f+l*u-a*d,t[e+2]=l*x+h*d+a*f-c*u,t[e+3]=h*x-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,o=t._z,s=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(o/2),f=c(i/2),d=c(r/2),x=c(o/2);switch(s){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],o=e[8],s=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(s-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(o+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(o-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(s-r)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,o=t._z,s=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+s*a+r*l-o*c,this._y=r*h+s*c+o*a-i*l,this._z=o*h+s*l+i*c-r*a,this._w=s*h-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*t._w+i*t._x+r*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*s+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=s*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,o=t.elements,s=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,o=t.x,s=t.y,a=t.z,c=t.w,l=2*(s*r-a*i),h=2*(a*e-o*r),u=2*(o*i-s*e);return this.x=e+c*l+s*u-a*h,this.y=i+c*h+a*l-o*u,this.z=r+c*u+o*h-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,o=t.z,s=e.x,a=e.y,c=e.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const va=new I,Eh=new mr;class te{constructor(t,e,i,r,o,s,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,s,a,c,l)}set(t,e,i,r,o,s,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],g=r[0],m=r[3],p=r[6],w=r[1],b=r[4],_=r[7],M=r[2],T=r[5],A=r[8];return o[0]=s*g+a*w+c*M,o[3]=s*m+a*b+c*T,o[6]=s*p+a*_+c*A,o[1]=l*g+h*w+u*M,o[4]=l*m+h*b+u*T,o[7]=l*p+h*_+u*A,o[2]=f*g+d*w+x*M,o[5]=f*m+d*b+x*T,o[8]=f*p+d*_+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*s*h-e*a*l-i*o*h+i*a*c+r*o*l-r*s*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*s-a*l,f=a*c-h*o,d=l*o-s*c,x=e*u+i*f+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(r*l-h*i)*g,t[2]=(a*i-r*s)*g,t[3]=f*g,t[4]=(h*e-r*c)*g,t[5]=(r*o-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(s*e-i*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,s,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+t,-r*l,r*c,-r*(-l*s+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ma=new te;function rf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dp(){const n=qs("canvas");return n.style.display="block",n}const wh={};function ko(n){n in wh||(wh[n]=!0,console.warn(n))}function pp(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Th=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){const n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===ve&&(r.r=vi(r.r),r.g=vi(r.g),r.b=vi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ve&&(r.r=Xr(r.r),r.g=Xr(r.g),r.b=Xr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?Ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:t,whitePoint:i,transfer:Ws,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}const de=mp();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let yr;class gp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{yr===void 0&&(yr=qs("canvas")),yr.width=t.width,yr.height=t.height;const r=yr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=yr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=qs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=vi(o[s]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xp=0;class Pl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(ya(r[s].image)):o.push(ya(r[s]))}else o=ya(r);i.url=o}return e||(t.images[this.uuid]=i),i}}function ya(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _p=0;const ba=new I;class rn extends ro{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,i=tr,r=tr,o=ii,s=er,a=Jn,c=si,l=rn.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=pr(),this.name="",this.source=new Pl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ec:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ec:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ku;rn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,r=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,o=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*e+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*e+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*e+s[7]*i+s[11]*r+s[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,_=(d+1)/2,M=(p+1)/2,T=(h+f)/4,A=(u+g)/4,C=(x+m)/4;return b>_&&b>M?b<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(b),r=T/i,o=A/i):_>M?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=T/r,o=C/r):M<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(M),i=A/o,r=C/o),this.set(i,r,o,e),this}let w=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-g)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vp extends ro{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const r={width:t,height:e,depth:i.depth},o=new rn(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Pl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cr extends vp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class of extends rn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mp extends rn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,Wn):Wn.fromBufferAttribute(o,s),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rs.copy(i.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const r=t.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),os.subVectors(this.max,fo),br.subVectors(t.a,fo),Sr.subVectors(t.b,fo),Er.subVectors(t.c,fo),wi.subVectors(Sr,br),Ti.subVectors(Er,Sr),Wi.subVectors(br,Er);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!Sa(e,br,Sr,Er,os)||(e=[1,0,0,0,1,0,0,0,1],!Sa(e,br,Sr,Er,os))?!1:(ss.crossVectors(wi,Ti),e=[ss.x,ss.y,ss.z],Sa(e,br,Sr,Er,os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const li=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,rs=new gr,br=new I,Sr=new I,Er=new I,wi=new I,Ti=new I,Wi=new I,fo=new I,os=new I,ss=new I,Xi=new I;function Sa(n,t,e,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){Xi.fromArray(n,o);const a=r.x*Math.abs(Xi.x)+r.y*Math.abs(Xi.y)+r.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),h=i.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const yp=new gr,po=new I,Ea=new I;class Yo{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let r=0;for(let o=0,s=t.length;o<s;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);const e=po.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(po,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(Ea)),this.expandByPoint(po.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const hi=new I,wa=new I,as=new I,Ai=new I,Ta=new I,cs=new I,Aa=new I;class sf{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){wa.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(wa);const o=t.distanceTo(e)*.5,s=-this.direction.dot(as),a=Ai.dot(this.direction),c=-Ai.dot(as),l=Ai.lengthSq(),h=Math.abs(1-s*s);let u,f,d,x;if(h>0)if(u=s*c-a,f=s*a-c,x=o*h,u>=0)if(f>=-x)if(f<=x){const g=1/h;u*=g,f*=g,d=u*(u+s*f+2*a)+f*(s*u+f+2*c)+l}else f=o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-s*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-o,-c),o),d=f*(f+2*c)+l):(u=Math.max(0,-(s*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),d=-u*u+f*(f+2*c)+l);else f=s>0?-o:o,u=Math.max(0,-(s*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wa).addScaledVector(as,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);const i=hi.dot(this.direction),r=hi.dot(hi)-i*i,o=t.radius*t.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,s,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,s=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,s=(t.min.y-f.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,r,o){Ta.subVectors(e,t),cs.subVectors(i,t),Aa.crossVectors(Ta,cs);let s=this.direction.dot(Aa),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ai.subVectors(this.origin,t);const c=a*this.direction.dot(cs.crossVectors(Ai,cs));if(c<0)return null;const l=a*this.direction.dot(Ta.cross(Ai));if(l<0||c+l>s)return null;const h=-a*Ai.dot(Aa);return h<0?null:this.at(h/s,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Se{constructor(t,e,i,r,o,s,a,c,l,h,u,f,d,x,g,m){Se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,s,a,c,l,h,u,f,d,x,g,m)}set(t,e,i,r,o,s,a,c,l,h,u,f,d,x,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=o,p[5]=s,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/wr.setFromMatrixColumn(t,0).length(),o=1/wr.setFromMatrixColumn(t,1).length(),s=1/wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,o=t.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=s*h,d=s*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=x+d*l,e[10]=s*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f+g*a,e[4]=x*a-d,e[8]=s*l,e[1]=s*u,e[5]=s*h,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=s*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,x=l*h,g=l*u;e[0]=f-g*a,e[4]=-s*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=s*h,e[9]=g-f*a,e[2]=-s*l,e[6]=a,e[10]=s*c}else if(t.order==="ZYX"){const f=s*h,d=s*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=s*c}else if(t.order==="YZX"){const f=s*c,d=s*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=s*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){const f=s*c,d=s*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=s*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Sp)}lookAt(t,e,i){const r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(i,Sn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(i,Sn)),Ri.normalize(),ls.crossVectors(Sn,Ri),r[0]=Ri.x,r[4]=ls.x,r[8]=Sn.x,r[1]=Ri.y,r[5]=ls.y,r[9]=Sn.y,r[2]=Ri.z,r[6]=ls.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],g=i[6],m=i[10],p=i[14],w=i[3],b=i[7],_=i[11],M=i[15],T=r[0],A=r[4],C=r[8],E=r[12],y=r[1],L=r[5],k=r[9],H=r[13],K=r[2],V=r[6],q=r[10],$=r[14],U=r[3],at=r[7],mt=r[11],vt=r[15];return o[0]=s*T+a*y+c*K+l*U,o[4]=s*A+a*L+c*V+l*at,o[8]=s*C+a*k+c*q+l*mt,o[12]=s*E+a*H+c*$+l*vt,o[1]=h*T+u*y+f*K+d*U,o[5]=h*A+u*L+f*V+d*at,o[9]=h*C+u*k+f*q+d*mt,o[13]=h*E+u*H+f*$+d*vt,o[2]=x*T+g*y+m*K+p*U,o[6]=x*A+g*L+m*V+p*at,o[10]=x*C+g*k+m*q+p*mt,o[14]=x*E+g*H+m*$+p*vt,o[3]=w*T+b*y+_*K+M*U,o[7]=w*A+b*L+_*V+M*at,o[11]=w*C+b*k+_*q+M*mt,o[15]=w*E+b*H+_*$+M*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],s=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+o*c*u-r*l*u-o*a*f+i*l*f+r*a*d-i*c*d)+g*(+e*c*d-e*l*f+o*s*f-r*s*d+r*l*h-o*c*h)+m*(+e*l*u-e*a*d-o*s*u+i*s*d+o*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*f+r*s*u-i*s*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],w=u*m*l-g*f*l+g*c*d-a*m*d-u*c*p+a*f*p,b=x*f*l-h*m*l-x*c*d+s*m*d+h*c*p-s*f*p,_=h*g*l-x*u*l+x*a*d-s*g*d-h*a*p+s*u*p,M=x*u*c-h*g*c-x*a*f+s*g*f+h*a*m-s*u*m,T=e*w+i*b+r*_+o*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=w*A,t[1]=(g*f*o-u*m*o-g*r*d+i*m*d+u*r*p-i*f*p)*A,t[2]=(a*m*o-g*c*o+g*r*l-i*m*l-a*r*p+i*c*p)*A,t[3]=(u*c*o-a*f*o-u*r*l+i*f*l+a*r*d-i*c*d)*A,t[4]=b*A,t[5]=(h*m*o-x*f*o+x*r*d-e*m*d-h*r*p+e*f*p)*A,t[6]=(x*c*o-s*m*o-x*r*l+e*m*l+s*r*p-e*c*p)*A,t[7]=(s*f*o-h*c*o+h*r*l-e*f*l-s*r*d+e*c*d)*A,t[8]=_*A,t[9]=(x*u*o-h*g*o-x*i*d+e*g*d+h*i*p-e*u*p)*A,t[10]=(s*g*o-x*a*o+x*i*l-e*g*l-s*i*p+e*a*p)*A,t[11]=(h*a*o-s*u*o-h*i*l+e*u*l+s*i*d-e*a*d)*A,t[12]=M*A,t[13]=(h*g*r-x*u*r+x*i*f-e*g*f-h*i*m+e*u*m)*A,t[14]=(x*a*r-s*g*r-x*i*c+e*g*c+s*i*m-e*a*m)*A,t[15]=(s*u*r-h*a*r+h*i*c-e*u*c-s*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),o=1-i,s=t.x,a=t.y,c=t.z,l=o*s,h=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*s,0,l*c-r*a,h*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,s){return this.set(1,i,o,0,t,1,s,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,o=e._x,s=e._y,a=e._z,c=e._w,l=o+o,h=s+s,u=a+a,f=o*l,d=o*h,x=o*u,g=s*h,m=s*u,p=a*u,w=c*l,b=c*h,_=c*u,M=i.x,T=i.y,A=i.z;return r[0]=(1-(g+p))*M,r[1]=(d+_)*M,r[2]=(x-b)*M,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(f+p))*T,r[6]=(m+w)*T,r[7]=0,r[8]=(x+b)*A,r[9]=(m-w)*A,r[10]=(1-(f+g))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let o=wr.set(r[0],r[1],r[2]).length();const s=wr.set(r[4],r[5],r[6]).length(),a=wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],Xn.copy(this);const l=1/o,h=1/s,u=1/a;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),i.x=o,i.y=s,i.z=a,this}makePerspective(t,e,i,r,o,s,a=oi,c=!1){const l=this.elements,h=2*o/(e-t),u=2*o/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let x,g;if(c)x=o/(s-o),g=s*o/(s-o);else if(a===oi)x=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===Xs)x=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,o,s,a=oi,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let x,g;if(c)x=1/(s-o),g=s/(s-o);else if(a===oi)x=-2/(s-o),g=-(s+o)/(s-o);else if(a===Xs)x=-1/(s-o),g=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const wr=new I,Xn=new Se,bp=new I(0,0,0),Sp=new I(1,1,1),Ri=new I,ls=new I,Sn=new I,Rh=new Se,Ch=new mr;class Hn{constructor(t=0,e=0,i=0,r=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Ll{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ep=0;const Ph=new I,Tr=new mr,ui=new Se,hs=new I,mo=new I,wp=new I,Tp=new mr,Lh=new I(1,0,0),Dh=new I(0,1,0),Ih=new I(0,0,1),Uh={type:"added"},Ap={type:"removed"},Ar={type:"childadded",child:null},Ra={type:"childremoved",child:null};class Ke extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new I,e=new Hn,i=new mr,r=new I(1,1,1);function o(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new te}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hs.copy(t):hs.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(mo,hs,this.up):ui.lookAt(hs,mo,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ui),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));r.material=a}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(o(t.animations,c))}}if(e){const a=s(t.geometries),c=s(t.materials),l=s(t.textures),h=s(t.images),u=s(t.shapes),f=s(t.skeletons),d=s(t.animations),x=s(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ke.DEFAULT_UP=new I(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const qn=new I,fi=new I,Ca=new I,di=new I,Rr=new I,Cr=new I,Nh=new I,Pa=new I,La=new I,Da=new I,Ia=new be,Ua=new be,Na=new be;class jn{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),qn.subVectors(t,e),r.cross(qn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){qn.subVectors(r,e),fi.subVectors(i,e),Ca.subVectors(t,e);const s=qn.dot(qn),a=qn.dot(fi),c=qn.dot(Ca),l=fi.dot(fi),h=fi.dot(Ca),u=s*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,x=(s*h-a*c)*f;return o.set(1-d-x,x,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,r,o,s,a,c){return this.getBarycoord(t,e,i,r,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,di.x),c.addScaledVector(s,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,i,r,o,s){return Ia.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Ia.fromBufferAttribute(t,e),Ua.fromBufferAttribute(t,i),Na.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(Ia,o.x),s.addScaledVector(Ua,o.y),s.addScaledVector(Na,o.z),s}static isFrontFacing(t,e,i,r){return qn.subVectors(i,e),fi.subVectors(t,e),qn.cross(fi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),qn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return jn.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,o=this.c;let s,a;Rr.subVectors(r,i),Cr.subVectors(o,i),Pa.subVectors(t,i);const c=Rr.dot(Pa),l=Cr.dot(Pa);if(c<=0&&l<=0)return e.copy(i);La.subVectors(t,r);const h=Rr.dot(La),u=Cr.dot(La);if(h>=0&&u<=h)return e.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),e.copy(i).addScaledVector(Rr,s);Da.subVectors(t,o);const d=Rr.dot(Da),x=Cr.dot(Da);if(x>=0&&d<=x)return e.copy(o);const g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Cr,a);const m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return Nh.subVectors(o,r),a=(u-h)/(u-h+(d-x)),e.copy(r).addScaledVector(Nh,a);const p=1/(m+g+f);return s=g*p,a=f*p,e.copy(i).addScaledVector(Rr,s).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},us={h:0,s:0,l:0};function Fa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=de.workingColorSpace){if(t=Cl(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,s=2*i-o;this.r=Fa(s,o,t+1/3),this.g=Fa(s,o,t),this.b=Fa(s,o,t-1/3)}return de.colorSpaceToWorking(this,r),this}setStyle(t,e=wn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const i=af[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return de.workingToColorSpace(en.copy(this),t),Math.round(oe(en.r*255,0,255))*65536+Math.round(oe(en.g*255,0,255))*256+Math.round(oe(en.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(en.copy(this),e);const i=en.r,r=en.g,o=en.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let c,l;const h=(a+s)/2;if(a===s)c=0,l=0;else{const u=s-a;switch(l=h<=.5?u/(s+a):u/(2-s-a),s){case i:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-i)/u+2;break;case o:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=wn){de.workingToColorSpace(en.copy(this),t);const e=en.r,i=en.g,r=en.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(us);const i=Co(Ci.h,us.h,e),r=Co(Ci.s,us.s,e),o=Co(Ci.l,us.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ie;ie.NAMES=af;let Rp=0;class oo extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Wr,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==Zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const c=o[a];delete c.metadata,s.push(c)}return s}if(e){const o=r(t.textures),s=r(t.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mn extends oo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new I,fs=new ut;let Cp=0;class Zn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yh,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),i=an(i,this.array),r=an(r,this.array),o=an(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}}class cf extends Zn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class lf extends Zn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends Zn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Pp=0;const Nn=new Se,Oa=new Ke,Pr=new I,En=new gr,go=new gr,Ze=new I;class pn extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?lf:cf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new te().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return Oa.lookAt(t),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,o=t.length;r<o;r++){const s=t[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new xe(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const o=e[i];En.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let o=0,s=e.length;o<s;o++){const a=e[o];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(En.min,go.min),En.expandByPoint(Ze),Ze.addVectors(En.max,go.max),En.expandByPoint(Ze)):(En.expandByPoint(go.min),En.expandByPoint(go.max))}En.getCenter(i);let r=0;for(let o=0,s=t.count;o<s;o++)Ze.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(Ze));if(e)for(let o=0,s=e.length;o<s;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(Pr.fromBufferAttribute(t,l),Ze.add(Pr)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new ut,d=new ut,x=new ut,g=new I,m=new I;function p(C,E,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),f.fromBufferAttribute(o,C),d.fromBufferAttribute(o,E),x.fromBufferAttribute(o,y),h.sub(l),u.sub(l),d.sub(f),x.sub(f);const L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(L),a[C].add(g),a[E].add(g),a[y].add(g),c[C].add(m),c[E].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,E=w.length;C<E;++C){const y=w[C],L=y.start,k=y.count;for(let H=L,K=L+k;H<K;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const b=new I,_=new I,M=new I,T=new I;function A(C){M.fromBufferAttribute(r,C),T.copy(M);const E=a[C];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),_.crossVectors(T,E);const L=_.dot(c[C])<0?-1:1;s.setXYZW(C,b.x,b.y,b.z,L)}for(let C=0,E=w.length;C<E;++C){const y=w[C],L=y.start,k=y.count;for(let H=L,K=L+k;H<K;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new I,o=new I,s=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),s.fromBufferAttribute(e,f+2),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[x++]=l[d++]}return new Zn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new pn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let l=0,h=s.length;l<h;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fh=new Se,qi=new sf,ds=new Yo,Oh=new I,ps=new I,ms=new I,gs=new I,ka=new I,xs=new I,kh=new I,_s=new I;class we extends Ke{constructor(t=new pn,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(o&&a){xs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(ka.fromBufferAttribute(u,t),s?xs.addScaledVector(ka,h):xs.addScaledVector(ka.sub(e),h))}e.add(xs)}return e}raycast(t,e){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ds.copy(i.boundingSphere),ds.applyMatrix4(o),qi.copy(t.ray).recast(t.near),!(ds.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ds,Oh)===null||qi.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(Fh.copy(o).invert(),qi.copy(t.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let r;const o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(s))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=s[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,M=b;_<M;_+=3){const T=a.getX(_),A=a.getX(_+1),C=a.getX(_+2);r=vs(this,p,t,i,l,h,u,T,A,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const w=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);r=vs(this,s,t,i,l,h,u,w,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=s[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=w,M=b;_<M;_+=3){const T=_,A=_+1,C=_+2;r=vs(this,p,t,i,l,h,u,T,A,C),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const w=m,b=m+1,_=m+2;r=vs(this,s,t,i,l,h,u,w,b,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Lp(n,t,e,i,r,o,s,a){let c;if(t.side===fn?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,t.side===yi,a),c===null)return null;_s.copy(a),_s.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(_s);return l<e.near||l>e.far?null:{distance:l,point:_s.clone(),object:n}}function vs(n,t,e,i,r,o,s,a,c,l){n.getVertexPosition(a,ps),n.getVertexPosition(c,ms),n.getVertexPosition(l,gs);const h=Lp(n,t,e,i,ps,ms,gs,kh);if(h){const u=new I;jn.getBarycoord(kh,ps,ms,gs,u),r&&(h.uv=jn.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.uv1=jn.getInterpolatedAttribute(o,a,c,l,u,new ut)),s&&(h.normal=jn.getInterpolatedAttribute(s,a,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};jn.getNormal(ps,ms,gs,f.normal),h.face=f,h.barycoord=u}return h}class Ei extends pn{constructor(t=1,e=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const c=[],l=[],h=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,i,e,t,s,o,0),x("z","y","x",1,-1,i,e,-t,s,o,1),x("x","z","y",1,1,t,i,e,r,s,2),x("x","z","y",1,-1,t,i,-e,r,s,3),x("x","y","z",1,-1,t,e,i,r,o,4),x("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function x(g,m,p,w,b,_,M,T,A,C,E){const y=_/A,L=M/C,k=_/2,H=M/2,K=T/2,V=A+1,q=C+1;let $=0,U=0;const at=new I;for(let mt=0;mt<q;mt++){const vt=mt*L-H;for(let Vt=0;Vt<V;Vt++){const Zt=Vt*y-k;at[g]=Zt*w,at[m]=vt*b,at[p]=K,l.push(at.x,at.y,at.z),at[g]=0,at[m]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(Vt/A),u.push(1-mt/C),$+=1}}for(let mt=0;mt<C;mt++)for(let vt=0;vt<A;vt++){const Vt=f+vt+V*mt,Zt=f+vt+V*(mt+1),ae=f+(vt+1)+V*(mt+1),re=f+(vt+1)+V*mt;c.push(Vt,Zt,re),c.push(Zt,ae,re),U+=6}a.addGroup(d,U,E),d+=U,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function cn(n){const t={};for(let e=0;e<n.length;e++){const i=Zr(n[e]);for(const r in i)t[r]=i[r]}return t}function Dp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const Ip={clone:Zr,merge:cn};var Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends oo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?e.uniforms[r]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[r]={type:"m4",value:s.toArray()}:e.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class uf extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new I,Bh=new ut,zh=new ut;class An extends uf{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,i,r,o,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,e-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Lr=-90,Dr=1;class Fp extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Lr,Dr,t,e);r.layers=this.layers,this.add(r);const o=new An(Lr,Dr,t,e);o.layers=this.layers,this.add(o);const s=new An(Lr,Dr,t,e);s.layers=this.layers,this.add(s);const a=new An(Lr,Dr,t,e);a.layers=this.layers,this.add(a);const c=new An(Lr,Dr,t,e);c.layers=this.layers,this.add(c);const l=new An(Lr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,o,s,a,c]=e;for(const l of e)this.remove(l);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,o),t.setRenderTarget(i,1,r),t.render(e,s),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class ff extends rn{constructor(t=[],e=jr,i,r,o,s,a,c,l,h){super(t,e,i,r,o,s,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Op extends cr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ff(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ei(5,5,5),o=new bi({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:Bi});o.uniforms.tEquirect.value=e;const s=new we(r,o),a=e.minFilter;return e.minFilter===er&&(e.minFilter=ii),new Fp(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const o=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,r);t.setRenderTarget(o)}}class xi extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kp={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){s=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Dl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new Dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bp extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zp extends rn{constructor(t=null,e=1,i=1,r,o,s,a,c,l=Dn,h=Dn,u,f){super(null,s,a,c,l,h,r,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hh extends Zn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ir=new Se,Gh=new Se,Ms=[],Vh=new gr,Hp=new Se,xo=new we,_o=new Yo;class df extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),Vh.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Vh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),_o.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(_o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=t*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_o.copy(this.boundingSphere),_o.applyMatrix4(i),t.ray.intersectsSphere(_o)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ir),Gh.multiplyMatrices(i,Ir),xo.matrixWorld=Gh,xo.raycast(t,Ms);for(let s=0,a=Ms.length;s<a;s++){const c=Ms[s];c.instanceId=o,c.object=this,e.push(c)}Ms.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new zp(new Float32Array(r*this.count),r,this.count,El,ri));const o=this.morphTexture.source.data.data;let s=0;for(let l=0;l<i.length;l++)s+=i[l];const a=this.geometry.morphTargetsRelative?1:1-s,c=r*t;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const za=new I,Gp=new I,Vp=new te;class Ji{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=za.subVectors(i,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(za),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Vp.getNormalMatrix(t),r=this.coplanarPoint(za).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new Yo,Wp=new ut(.5,.5),ys=new I;class Il{constructor(t=new Ji,e=new Ji,i=new Ji,r=new Ji,o=new Ji,s=new Ji){this.planes=[t,e,i,r,o,s]}set(t,e,i,r,o,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){const r=this.planes,o=t.elements,s=o[0],a=o[1],c=o[2],l=o[3],h=o[4],u=o[5],f=o[6],d=o[7],x=o[8],g=o[9],m=o[10],p=o[11],w=o[12],b=o[13],_=o[14],M=o[15];if(r[0].setComponents(l-s,d-h,p-x,M-w).normalize(),r[1].setComponents(l+s,d+h,p+x,M+w).normalize(),r[2].setComponents(l+a,d+u,p+g,M+b).normalize(),r[3].setComponents(l-a,d-u,p-g,M-b).normalize(),i)r[4].setComponents(c,f,m,_).normalize(),r[5].setComponents(l-c,d-f,p-m,M-_).normalize();else if(r[4].setComponents(l-c,d-f,p-m,M-_).normalize(),e===oi)r[5].setComponents(l+c,d+f,p+m,M+_).normalize();else if(e===Xs)r[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);const e=Wp.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ys.x=r.normal.x>0?t.max.x:t.min.x,ys.y=r.normal.y>0?t.max.y:t.min.y,ys.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xp extends rn{constructor(t,e,i,r,o,s,a,c,l){super(t,e,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pf extends rn{constructor(t,e,i=ar,r,o,s,a=Dn,c=Dn,l,h=No,u=1){if(h!==No&&h!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,o,s,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mf extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class xr extends pn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const o=[],s=[],a=[],c=[],l=new I,h=new ut;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),s.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(s[f]/t+1)/2,h.y=(s[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Qr extends pn{constructor(t=1,e=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),o=Math.floor(o);const h=[],u=[],f=[],d=[];let x=0;const g=[],m=i/2;let p=0;w(),s===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function w(){const _=new I,M=new I;let T=0;const A=(e-t)/i;for(let C=0;C<=o;C++){const E=[],y=C/o,L=y*(e-t)+t;for(let k=0;k<=r;k++){const H=k/r,K=H*c+a,V=Math.sin(K),q=Math.cos(K);M.x=L*V,M.y=-y*i+m,M.z=L*q,u.push(M.x,M.y,M.z),_.set(V,A,q).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-y),E.push(x++)}g.push(E)}for(let C=0;C<r;C++)for(let E=0;E<o;E++){const y=g[E][C],L=g[E+1][C],k=g[E+1][C+1],H=g[E][C+1];(t>0||E!==0)&&(h.push(y,L,H),T+=3),(e>0||E!==o-1)&&(h.push(L,k,H),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){const M=x,T=new ut,A=new I;let C=0;const E=_===!0?t:e,y=_===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),x++;const L=x;for(let k=0;k<=r;k++){const K=k/r*c+a,V=Math.cos(K),q=Math.sin(K);A.x=E*q,A.y=m*y,A.z=E*V,u.push(A.x,A.y,A.z),f.push(0,y,0),T.x=V*.5+.5,T.y=q*.5*y+.5,d.push(T.x,T.y),x++}for(let k=0;k<r;k++){const H=M+k,K=L+k;_===!0?h.push(K,K+1,H):h.push(K+1,K,H),C+=3}l.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ul extends pn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const o=[],s=[];a(r),l(i),h(),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(o.slice(),3)),this.setAttribute("uv",new xe(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const b=new I,_=new I,M=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],_),d(e[T+2],M),c(b,_,M,w)}function c(w,b,_,M){const T=M+1,A=[];for(let C=0;C<=T;C++){A[C]=[];const E=w.clone().lerp(_,C/T),y=b.clone().lerp(_,C/T),L=T-C;for(let k=0;k<=L;k++)k===0&&C===T?A[C][k]=E:A[C][k]=E.clone().lerp(y,k/L)}for(let C=0;C<T;C++)for(let E=0;E<2*(T-C)-1;E++){const y=Math.floor(E/2);E%2===0?(f(A[C][y+1]),f(A[C+1][y]),f(A[C][y])):(f(A[C][y+1]),f(A[C+1][y+1]),f(A[C+1][y]))}}function l(w){const b=new I;for(let _=0;_<o.length;_+=3)b.x=o[_+0],b.y=o[_+1],b.z=o[_+2],b.normalize().multiplyScalar(w),o[_+0]=b.x,o[_+1]=b.y,o[_+2]=b.z}function h(){const w=new I;for(let b=0;b<o.length;b+=3){w.x=o[b+0],w.y=o[b+1],w.z=o[b+2];const _=m(w)/2/Math.PI+.5,M=p(w)/Math.PI+.5;s.push(_,1-M)}x(),u()}function u(){for(let w=0;w<s.length;w+=6){const b=s[w+0],_=s[w+2],M=s[w+4],T=Math.max(b,_,M),A=Math.min(b,_,M);T>.9&&A<.1&&(b<.2&&(s[w+0]+=1),_<.2&&(s[w+2]+=1),M<.2&&(s[w+4]+=1))}}function f(w){o.push(w.x,w.y,w.z)}function d(w,b){const _=w*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function x(){const w=new I,b=new I,_=new I,M=new I,T=new ut,A=new ut,C=new ut;for(let E=0,y=0;E<o.length;E+=9,y+=6){w.set(o[E+0],o[E+1],o[E+2]),b.set(o[E+3],o[E+4],o[E+5]),_.set(o[E+6],o[E+7],o[E+8]),T.set(s[y+0],s[y+1]),A.set(s[y+2],s[y+3]),C.set(s[y+4],s[y+5]),M.copy(w).add(b).add(_).divideScalar(3);const L=m(M);g(T,y+0,w,L),g(A,y+2,b,L),g(C,y+4,_,L)}}function g(w,b,_,M){M<0&&w.x===1&&(s[b]=w.x-1),_.x===0&&_.z===0&&(s[b]=M/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.vertices,t.indices,t.radius,t.details)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),o=0;e.push(0);for(let s=1;s<=t;s++)i=this.getPoint(s/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const o=i.length;let s;e?s=e:s=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-s,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(o-1);const h=i[r],f=i[r+1]-h,d=(s-h)/f;return(r+d)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);const s=this.getPoint(r),a=this.getPoint(o),c=e||(s.isVector2?new ut:new I);return c.copy(a).sub(s).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,r=[],o=[],s=[],a=new I,c=new Se;for(let d=0;d<=t;d++){const x=d/t;r[d]=this.getTangentAt(x,new I)}o[0]=new I,s[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(oe(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,x))}s[d].crossVectors(r[d],o[d])}if(e===!0){let d=Math.acos(oe(o[0].dot(o[t]),-1,1));d/=t,r[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(r[x],d*x)),s[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nl extends ai{constructor(t=0,e=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const i=e,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class qp extends Nl{constructor(t,e,i,r,o,s){super(t,e,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Fl(){let n=0,t=0,e=0,i=0;function r(o,s,a,c){n=o,t=a,e=-3*o+3*s-2*a-c,i=2*o-2*s+a+c}return{initCatmullRom:function(o,s,a,c,l){r(s,a,l*(a-o),l*(c-s))},initNonuniformCatmullRom:function(o,s,a,c,l,h,u){let f=(s-o)/l-(a-o)/(l+h)+(a-s)/h,d=(a-s)/h-(c-s)/(h+u)+(c-a)/u;f*=h,d*=h,r(s,a,f,d)},calc:function(o){const s=o*o,a=s*o;return n+t*o+e*s+i*a}}}const bs=new I,Ha=new Fl,Ga=new Fl,Va=new Fl;class Yp extends ai{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new I){const i=e,r=this.points,o=r.length,s=(o-(this.closed?0:1))*t;let a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%o]:(bs.subVectors(r[0],r[1]).add(r[0]),l=bs);const u=r[a%o],f=r[(a+1)%o];if(this.closed||a+2<o?h=r[(a+2)%o]:(bs.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=bs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Ha.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,g,m),Ga.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,g,m),Va.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ga.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Va.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ha.calc(c),Ga.calc(c),Va.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(n,t,e,i,r){const o=(i-t)*.5,s=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+s)*c+(-3*e+3*i-2*o-s)*a+o*n+e}function Kp(n,t){const e=1-n;return e*e*t}function jp(n,t){return 2*(1-n)*n*t}function Jp(n,t){return n*n*t}function Po(n,t,e,i){return Kp(n,t)+jp(n,e)+Jp(n,i)}function $p(n,t){const e=1-n;return e*e*e*t}function Zp(n,t){const e=1-n;return 3*e*e*n*t}function Qp(n,t){return 3*(1-n)*n*n*t}function t0(n,t){return n*n*n*t}function Lo(n,t,e,i,r){return $p(n,t)+Zp(n,e)+Qp(n,i)+t0(n,r)}class gf extends ai{constructor(t=new ut,e=new ut,i=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ut){const i=e,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Lo(t,r.x,o.x,s.x,a.x),Lo(t,r.y,o.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class e0 extends ai{constructor(t=new I,e=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new I){const i=e,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Lo(t,r.x,o.x,s.x,a.x),Lo(t,r.y,o.y,s.y,a.y),Lo(t,r.z,o.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xf extends ai{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class n0 extends ai{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _f extends ai{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,r=this.v0,o=this.v1,s=this.v2;return i.set(Po(t,r.x,o.x,s.x),Po(t,r.y,o.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends ai{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,r=this.v0,o=this.v1,s=this.v2;return i.set(Po(t,r.x,o.x,s.x),Po(t,r.y,o.y,s.y),Po(t,r.z,o.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,r=this.points,o=(r.length-1)*t,s=Math.floor(o),a=o-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Wh(a,c.x,l.x,h.x,u.x),Wh(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ut().fromArray(r))}return this}}var tl=Object.freeze({__proto__:null,ArcCurve:qp,CatmullRomCurve3:Yp,CubicBezierCurve:gf,CubicBezierCurve3:e0,EllipseCurve:Nl,LineCurve:xf,LineCurve3:n0,QuadraticBezierCurve:_f,QuadraticBezierCurve3:vf,SplineCurve:Mf});class i0 extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const s=r[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const s=o[r],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,c=s.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new tl[r.type]().fromJSON(r))}return this}}class Xh extends i0{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new xf(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const o=new _f(this.currentPoint.clone(),new ut(t,e),new ut(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,s){const a=new gf(this.currentPoint.clone(),new ut(t,e),new ut(i,r),new ut(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Mf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,s){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,o,s),this}absarc(t,e,i,r,o,s){return this.absellipse(t,e,i,i,r,o,s),this}ellipse(t,e,i,r,o,s,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,o,s,a,c),this}absellipse(t,e,i,r,o,s,a,c){const l=new Nl(t,e,i,r,o,s,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ia extends Xh{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Xh().fromJSON(r))}return this}}function r0(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let o=yf(n,0,r,e,!0);const s=[];if(!o||o.next===o.prev)return s;let a,c,l;if(i&&(o=l0(n,t,o,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Bo(o,s,e,a,c,l,0),s}function yf(n,t,e,i,r){let o;if(r===M0(n,t,e,i)>0)for(let s=t;s<e;s+=i)o=qh(s/i|0,n[s],n[s+1],o);else for(let s=e-i;s>=t;s-=i)o=qh(s/i|0,n[s],n[s+1],o);return o&&to(o,o.next)&&(Ho(o),o=o.next),o}function lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(to(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Bo(n,t,e,i,r,o,s){if(!n)return;!s&&o&&p0(n,i,r,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?s0(n,i,r,o):o0(n)){t.push(c.i,n.i,l.i),Ho(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=a0(lr(n),t),Bo(n,t,e,i,r,o,2)):s===2&&c0(n,t,e,i,r,o):Bo(lr(n),t,e,i,r,o,1);break}}}function o0(n){const t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;const r=t.x,o=e.x,s=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,o,s),u=Math.min(a,c,l),f=Math.max(r,o,s),d=Math.max(a,c,l);let x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&bo(r,a,o,c,s,l,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function s0(n,t,e,i){const r=n.prev,o=n,s=n.next;if(Be(r,o,s)>=0)return!1;const a=r.x,c=o.x,l=s.x,h=r.y,u=o.y,f=s.y,d=Math.min(a,c,l),x=Math.min(h,u,f),g=Math.max(a,c,l),m=Math.max(h,u,f),p=el(d,x,t,e,i),w=el(g,m,t,e,i);let b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=w;){if(b.x>=d&&b.x<=g&&b.y>=x&&b.y<=m&&b!==r&&b!==s&&bo(a,h,c,u,l,f,b.x,b.y)&&Be(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==r&&_!==s&&bo(a,h,c,u,l,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=x&&b.y<=m&&b!==r&&b!==s&&bo(a,h,c,u,l,f,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==r&&_!==s&&bo(a,h,c,u,l,f,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function a0(n,t){let e=n;do{const i=e.prev,r=e.next.next;!to(i,r)&&Sf(i,e,e.next,r)&&zo(i,r)&&zo(r,i)&&(t.push(i.i,e.i,r.i),Ho(e),Ho(e.next),e=n=r),e=e.next}while(e!==n);return lr(e)}function c0(n,t,e,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&x0(s,a)){let c=Ef(s,a);s=lr(s,s.next),c=lr(c,c.next),Bo(s,t,e,i,r,o,0),Bo(c,t,e,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function l0(n,t,e,i){const r=[];for(let o=0,s=t.length;o<s;o++){const a=t[o]*i,c=o<s-1?t[o+1]*i:n.length,l=yf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(g0(l))}r.sort(h0);for(let o=0;o<r.length;o++)e=u0(r[o],e);return e}function h0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function u0(n,t){const e=f0(n,t);if(!e)return t;const i=Ef(e,n);return lr(i,i.next),lr(e,e.next)}function f0(n,t){let e=t;const i=n.x,r=n.y;let o=-1/0,s;if(to(n,e))return e;do{if(to(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>o&&(o=u,s=e.x<e.next.x?e:e.next,u===i))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0;e=s;do{if(i>=e.x&&e.x>=c&&i!==e.x&&bf(r<l?i:o,r,c,l,r<l?o:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);zo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&d0(s,e)))&&(s=e,h=u)}e=e.next}while(e!==a);return s}function d0(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function p0(n,t,e,i){let r=n;do r.z===0&&(r.z=el(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,m0(r)}function m0(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let s=i,a=0;for(let l=0;l<e&&(a++,s=s.nextZ,!!s);l++);let c=e;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,c--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,e*=2}while(t>1);return n}function el(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function g0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bf(n,t,e,i,r,o,s,a){return(r-s)*(t-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(e-s)*(t-a)&&(e-s)*(o-a)>=(r-s)*(i-a)}function bo(n,t,e,i,r,o,s,a){return!(n===s&&t===a)&&bf(n,t,e,i,r,o,s,a)}function x0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_0(n,t)&&(zo(n,t)&&zo(t,n)&&v0(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||to(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function to(n,t){return n.x===t.x&&n.y===t.y}function Sf(n,t,e,i){const r=Es(Be(n,t,e)),o=Es(Be(n,t,i)),s=Es(Be(e,i,n)),a=Es(Be(e,i,t));return!!(r!==o&&s!==a||r===0&&Ss(n,e,t)||o===0&&Ss(n,i,t)||s===0&&Ss(e,n,i)||a===0&&Ss(e,t,i))}function Ss(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Es(n){return n>0?1:n<0?-1:0}function _0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zo(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function v0(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ef(n,t){const e=nl(n.i,n.x,n.y),i=nl(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function qh(n,t,e,i){const r=nl(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(n,t,e,i){let r=0;for(let o=t,s=e-i;o<e;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}class y0{static triangulate(t,e,i=2){return r0(t,e,i)}}class Hr{static area(t){const e=t.length;let i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return Hr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],o=[];Yh(t),Kh(i,t);let s=t.length;e.forEach(Yh);for(let c=0;c<e.length;c++)r.push(s),s+=e[c].length,Kh(i,e[c]);const a=y0.triangulate(i,r);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function Yh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ko extends pn{constructor(t=new ia([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];s(l)}this.setAttribute("position",new xe(r,3)),this.setAttribute("uv",new xe(o,2)),this.computeVertexNormals();function s(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:b0;let b,_=!1,M,T,A,C;p&&(b=p.getSpacedPoints(h),_=!0,f=!1,M=p.computeFrenetFrames(h,!1),T=new I,A=new I,C=new I),f||(m=0,d=0,x=0,g=0);const E=a.extractPoints(l);let y=E.shape;const L=E.holes;if(!Hr.isClockWise(y)){y=y.reverse();for(let nt=0,Z=L.length;nt<Z;nt++){const J=L[nt];Hr.isClockWise(J)&&(L[nt]=J.reverse())}}function H(nt){const J=10000000000000001e-36;let j=nt[0];for(let ft=1;ft<=nt.length;ft++){const rt=ft%nt.length,dt=nt[rt],jt=dt.x-j.x,Kt=dt.y-j.y,R=jt*jt+Kt*Kt,v=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(j.x),Math.abs(j.y)),B=J*v*v;if(R<=B){nt.splice(rt,1),ft--;continue}j=dt}}H(y),L.forEach(H);const K=L.length,V=y;for(let nt=0;nt<K;nt++){const Z=L[nt];y=y.concat(Z)}function q(nt,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Z,J)}const $=y.length;function U(nt,Z,J){let j,ft,rt;const dt=nt.x-Z.x,jt=nt.y-Z.y,Kt=J.x-nt.x,R=J.y-nt.y,v=dt*dt+jt*jt,B=dt*R-jt*Kt;if(Math.abs(B)>Number.EPSILON){const W=Math.sqrt(v),et=Math.sqrt(Kt*Kt+R*R),X=Z.x-jt/W,Ut=Z.y+dt/W,ht=J.x-R/et,Pt=J.y+Kt/et,Lt=((ht-X)*R-(Pt-Ut)*Kt)/(dt*R-jt*Kt);j=X+dt*Lt-nt.x,ft=Ut+jt*Lt-nt.y;const ot=j*j+ft*ft;if(ot<=2)return new ut(j,ft);rt=Math.sqrt(ot/2)}else{let W=!1;dt>Number.EPSILON?Kt>Number.EPSILON&&(W=!0):dt<-Number.EPSILON?Kt<-Number.EPSILON&&(W=!0):Math.sign(jt)===Math.sign(R)&&(W=!0),W?(j=-jt,ft=dt,rt=Math.sqrt(v)):(j=dt,ft=jt,rt=Math.sqrt(v/2))}return new ut(j/rt,ft/rt)}const at=[];for(let nt=0,Z=V.length,J=Z-1,j=nt+1;nt<Z;nt++,J++,j++)J===Z&&(J=0),j===Z&&(j=0),at[nt]=U(V[nt],V[J],V[j]);const mt=[];let vt,Vt=at.concat();for(let nt=0,Z=K;nt<Z;nt++){const J=L[nt];vt=[];for(let j=0,ft=J.length,rt=ft-1,dt=j+1;j<ft;j++,rt++,dt++)rt===ft&&(rt=0),dt===ft&&(dt=0),vt[j]=U(J[j],J[rt],J[dt]);mt.push(vt),Vt=Vt.concat(vt)}let Zt;if(m===0)Zt=Hr.triangulateShape(V,L);else{const nt=[],Z=[];for(let J=0;J<m;J++){const j=J/m,ft=d*Math.cos(j*Math.PI/2),rt=x*Math.sin(j*Math.PI/2)+g;for(let dt=0,jt=V.length;dt<jt;dt++){const Kt=q(V[dt],at[dt],rt);Ot(Kt.x,Kt.y,-ft),j===0&&nt.push(Kt)}for(let dt=0,jt=K;dt<jt;dt++){const Kt=L[dt];vt=mt[dt];const R=[];for(let v=0,B=Kt.length;v<B;v++){const W=q(Kt[v],vt[v],rt);Ot(W.x,W.y,-ft),j===0&&R.push(W)}j===0&&Z.push(R)}}Zt=Hr.triangulateShape(nt,Z)}const ae=Zt.length,re=x+g;for(let nt=0;nt<$;nt++){const Z=f?q(y[nt],Vt[nt],re):y[nt];_?(A.copy(M.normals[0]).multiplyScalar(Z.x),T.copy(M.binormals[0]).multiplyScalar(Z.y),C.copy(b[0]).add(A).add(T),Ot(C.x,C.y,C.z)):Ot(Z.x,Z.y,0)}for(let nt=1;nt<=h;nt++)for(let Z=0;Z<$;Z++){const J=f?q(y[Z],Vt[Z],re):y[Z];_?(A.copy(M.normals[nt]).multiplyScalar(J.x),T.copy(M.binormals[nt]).multiplyScalar(J.y),C.copy(b[nt]).add(A).add(T),Ot(C.x,C.y,C.z)):Ot(J.x,J.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const Z=nt/m,J=d*Math.cos(Z*Math.PI/2),j=x*Math.sin(Z*Math.PI/2)+g;for(let ft=0,rt=V.length;ft<rt;ft++){const dt=q(V[ft],at[ft],j);Ot(dt.x,dt.y,u+J)}for(let ft=0,rt=L.length;ft<rt;ft++){const dt=L[ft];vt=mt[ft];for(let jt=0,Kt=dt.length;jt<Kt;jt++){const R=q(dt[jt],vt[jt],j);_?Ot(R.x,R.y+b[h-1].y,b[h-1].x+J):Ot(R.x,R.y,u+J)}}}Y(),tt();function Y(){const nt=r.length/3;if(f){let Z=0,J=$*Z;for(let j=0;j<ae;j++){const ft=Zt[j];Ct(ft[2]+J,ft[1]+J,ft[0]+J)}Z=h+m*2,J=$*Z;for(let j=0;j<ae;j++){const ft=Zt[j];Ct(ft[0]+J,ft[1]+J,ft[2]+J)}}else{for(let Z=0;Z<ae;Z++){const J=Zt[Z];Ct(J[2],J[1],J[0])}for(let Z=0;Z<ae;Z++){const J=Zt[Z];Ct(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}i.addGroup(nt,r.length/3-nt,0)}function tt(){const nt=r.length/3;let Z=0;St(V,Z),Z+=V.length;for(let J=0,j=L.length;J<j;J++){const ft=L[J];St(ft,Z),Z+=ft.length}i.addGroup(nt,r.length/3-nt,1)}function St(nt,Z){let J=nt.length;for(;--J>=0;){const j=J;let ft=J-1;ft<0&&(ft=nt.length-1);for(let rt=0,dt=h+m*2;rt<dt;rt++){const jt=$*rt,Kt=$*(rt+1),R=Z+j+jt,v=Z+ft+jt,B=Z+ft+Kt,W=Z+j+Kt;ce(R,v,B,W)}}}function Ot(nt,Z,J){c.push(nt),c.push(Z),c.push(J)}function Ct(nt,Z,J){Te(nt),Te(Z),Te(J);const j=r.length/3,ft=w.generateTopUV(i,r,j-3,j-2,j-1);P(ft[0]),P(ft[1]),P(ft[2])}function ce(nt,Z,J,j){Te(nt),Te(Z),Te(j),Te(Z),Te(J),Te(j);const ft=r.length/3,rt=w.generateSideWallUV(i,r,ft-6,ft-3,ft-2,ft-1);P(rt[0]),P(rt[1]),P(rt[3]),P(rt[1]),P(rt[2]),P(rt[3])}function Te(nt){r.push(c[nt*3+0]),r.push(c[nt*3+1]),r.push(c[nt*3+2])}function P(nt){o.push(nt.x),o.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return S0(e,i,t)}static fromJSON(t,e){const i=[];for(let o=0,s=t.shapes.length;o<s;o++){const a=e[t.shapes[o]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new tl[r.type]().fromJSON(r)),new Ko(i,t.options)}}const b0={generateTopUV:function(n,t,e,i,r){const o=t[e*3],s=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new ut(o,s),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(n,t,e,i,r,o){const s=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],x=t[r*3+2],g=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(s-l)?[new ut(s,1-c),new ut(l,1-u),new ut(f,1-x),new ut(g,1-p)]:[new ut(a,1-c),new ut(h,1-u),new ut(d,1-x),new ut(m,1-p)]}};function S0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ol extends Ul{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ol(t.radius,t.detail)}}class jo extends pn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const o=t/2,s=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const w=p*f-s;for(let b=0;b<l;b++){const _=b*u-o;x.push(_,-w,0),g.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const b=w+l*p,_=w+l*(p+1),M=w+1+l*(p+1),T=w+1+l*p;d.push(b,_,T),d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.width,t.height,t.widthSegments,t.heightSegments)}}class kl extends pn{constructor(t=.5,e=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/r,d=new I,x=new ut;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){const p=o+m/i*s;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let g=0;g<r;g++){const m=g*(i+1);for(let p=0;p<i;p++){const w=p+m,b=w,_=w+i+1,M=w+i+2,T=w+1;a.push(b,_,T),a.push(_,M,T)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ra extends pn{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){const w=[],b=p/i;let _=0;p===0&&s===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const T=M/e;u.x=-t*Math.cos(r+T*o)*Math.sin(s+b*a),u.y=t*Math.cos(s+b*a),u.z=t*Math.sin(r+T*o)*Math.sin(s+b*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(T+_,1-b),w.push(l++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const b=h[p][w+1],_=h[p][w],M=h[p+1][w],T=h[p+1][w+1];(p!==0||s>0)&&d.push(b,_,T),(p!==i-1||c<Math.PI)&&d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new xe(x,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bl extends pn{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=i;d++)for(let x=0;x<=r;x++){const g=x/r*o,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=r;x++){const g=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,p=(r+1)*(d-1)+x,w=(r+1)*d+x;s.push(g,m,w),s.push(m,p,w)}this.setIndex(s),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class E0 extends oo{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ie(16777215),this.specular=new ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class so extends oo{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class w0 extends oo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class T0 extends oo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class zl extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class A0 extends zl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wa=new Se,jh=new I,Jh=new I;class wf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $h=new Se,vo=new I,Xa=new I;class R0 extends wf{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),vo.setFromMatrixPosition(t.matrixWorld),i.position.copy(vo),Xa.copy(i.position),Xa.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xa),i.updateMatrixWorld(),r.makeTranslation(-vo.x,-vo.y,-vo.z),$h.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h,i.coordinateSystem,i.reversedDepth)}}class Hl extends zl{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new R0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Tf extends uf{constructor(t=-1,e=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-t,s=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class C0 extends wf{constructor(){super(new Tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P0 extends zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new C0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class L0 extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Zh=new Se;class D0{constructor(t,e,i=0,r=1/0){this.ray=new sf(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,i=[]){return il(t,this,i,e),i.sort(Qh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)il(t[r],this,i,e);return i.sort(Qh),i}}function Qh(n,t){return n.distance-t.distance}function il(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)il(o[s],t,e,!0)}}function tu(n,t,e,i){const r=I0(i);switch(e){case Qu:return n*t;case El:return n*t/r.components*r.byteLength;case wl:return n*t/r.components*r.byteLength;case ef:return n*t*2/r.components*r.byteLength;case Tl:return n*t*2/r.components*r.byteLength;case tf:return n*t*3/r.components*r.byteLength;case Jn:return n*t*4/r.components*r.byteLength;case Al:return n*t*4/r.components*r.byteLength;case Ps:case Ls:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ds:case Is:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(n,16)*Math.max(t,8)/4;case Tc:case Rc:return Math.max(n,8)*Math.max(t,8)/2;case Pc:case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Kc:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jc:case $c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(n){switch(n){case si:case ju:return{byteLength:1,components:1};case Io:case Ju:case qo:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case ar:case yl:case ri:return{byteLength:4,components:1};case $u:case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Af(){let n=null,t=!1,e=null,i=null;function r(o,s){e(o,s),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function U0(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){const x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){const g=u[d];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:o,update:s}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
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
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,b1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`uniform float scale;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,j1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,Q1=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,ag=`#define TOON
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
}`,cg=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:N0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:k0,alphatest_fragment:B0,alphatest_pars_fragment:z0,aomap_fragment:H0,aomap_pars_fragment:G0,batching_pars_vertex:V0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:Q0,color_fragment:tm,color_pars_fragment:em,color_pars_vertex:nm,color_vertex:im,common:rm,cube_uv_reflection_fragment:om,defaultnormal_vertex:sm,displacementmap_pars_vertex:am,displacementmap_vertex:cm,emissivemap_fragment:lm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:xm,fog_vertex:_m,fog_pars_vertex:vm,fog_fragment:Mm,fog_pars_fragment:ym,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Sm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Im,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:Km,morphnormal_vertex:jm,morphtarget_pars_vertex:Jm,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Qm,normal_pars_fragment:t1,normal_pars_vertex:e1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:a1,opaque_fragment:c1,packing:l1,premultiplied_alpha_fragment:h1,project_vertex:u1,dithering_fragment:f1,dithering_pars_fragment:d1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:x1,shadowmap_vertex:_1,shadowmask_pars_fragment:v1,skinbase_vertex:M1,skinning_pars_vertex:y1,skinning_vertex:b1,skinnormal_vertex:S1,specularmap_fragment:E1,specularmap_pars_fragment:w1,tonemapping_fragment:T1,tonemapping_pars_fragment:A1,transmission_fragment:R1,transmission_pars_fragment:C1,uv_pars_fragment:P1,uv_pars_vertex:L1,uv_vertex:D1,worldpos_vertex:I1,background_vert:U1,background_frag:N1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:k1,cube_frag:B1,depth_vert:z1,depth_frag:H1,distanceRGBA_vert:G1,distanceRGBA_frag:V1,equirect_vert:W1,equirect_frag:X1,linedashed_vert:q1,linedashed_frag:Y1,meshbasic_vert:K1,meshbasic_frag:j1,meshlambert_vert:J1,meshlambert_frag:$1,meshmatcap_vert:Z1,meshmatcap_frag:Q1,meshnormal_vert:tg,meshnormal_frag:eg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:sg,meshtoon_frag:ag,points_vert:cg,points_frag:lg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},gt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ei={basic:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:cn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:cn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:cn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:cn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:cn([gt.points,gt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:cn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:cn([gt.common,gt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:cn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:cn([gt.sprite,gt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:cn([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:cn([gt.lights,gt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};ei.physical={uniforms:cn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const ws={r:0,b:0,g:0},Ki=new Hn,pg=new Se;function mg(n,t,e,i,r,o,s){const a=new ie(0);let c=o===!0?0:1,l,h,u=null,f=0,d=null;function x(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function g(b){let _=!1;const M=x(b);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,_){const M=x(_);M&&(M.isCubeTexture||M.mapping===na)?(h===void 0&&(h=new we(new Ei(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Zr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ki.copy(_.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(Ki)),h.material.toneMapped=de.getTransfer(M.colorSpace)!==ve,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new we(new jo(2,2),new bi({name:"BackgroundMaterial",uniforms:Zr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=de.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(ws,hf(n)),i.buffers.color.setClear(ws.r,ws.g,ws.b,_,s)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:g,addToRenderList:m,dispose:w}}function gg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,s=!1;function a(y,L,k,H,K){let V=!1;const q=u(H,k,L);o!==q&&(o=q,l(o.object)),V=d(y,H,k,K),V&&x(y,H,k,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,_(y,L,k,H),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,k){const H=k.wireframe===!0;let K=i[y.id];K===void 0&&(K={},i[y.id]=K);let V=K[L.id];V===void 0&&(V={},K[L.id]=V);let q=V[H];return q===void 0&&(q=f(c()),V[H]=q),q}function f(y){const L=[],k=[],H=[];for(let K=0;K<e;K++)L[K]=0,k[K]=0,H[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:H,object:y,attributes:{},index:null}}function d(y,L,k,H){const K=o.attributes,V=L.attributes;let q=0;const $=k.getAttributes();for(const U in $)if($[U].location>=0){const mt=K[U];let vt=V[U];if(vt===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),mt===void 0||mt.attribute!==vt||vt&&mt.data!==vt.data)return!0;q++}return o.attributesNum!==q||o.index!==H}function x(y,L,k,H){const K={},V=L.attributes;let q=0;const $=k.getAttributes();for(const U in $)if($[U].location>=0){let mt=V[U];mt===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const vt={};vt.attribute=mt,mt&&mt.data&&(vt.data=mt.data),K[U]=vt,q++}o.attributes=K,o.attributesNum=q,o.index=H}function g(){const y=o.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=o.newAttributes,H=o.enabledAttributes,K=o.attributeDivisors;k[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),K[y]!==L&&(n.vertexAttribDivisor(y,L),K[y]=L)}function w(){const y=o.newAttributes,L=o.enabledAttributes;for(let k=0,H=L.length;k<H;k++)L[k]!==y[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function b(y,L,k,H,K,V,q){q===!0?n.vertexAttribIPointer(y,L,k,K,V):n.vertexAttribPointer(y,L,k,H,K,V)}function _(y,L,k,H){g();const K=H.attributes,V=k.getAttributes(),q=L.defaultAttributeValues;for(const $ in V){const U=V[$];if(U.location>=0){let at=K[$];if(at===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const mt=at.normalized,vt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;const Zt=Vt.buffer,ae=Vt.type,re=Vt.bytesPerElement,Y=ae===n.INT||ae===n.UNSIGNED_INT||at.gpuType===yl;if(at.isInterleavedBufferAttribute){const tt=at.data,St=tt.stride,Ot=at.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<U.locationSize;Ct++)p(U.location+Ct,tt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<U.locationSize;Ct++)m(U.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Ct=0;Ct<U.locationSize;Ct++)b(U.location+Ct,vt/U.locationSize,ae,mt,St*re,(Ot+vt/U.locationSize*Ct)*re,Y)}else{if(at.isInstancedBufferAttribute){for(let tt=0;tt<U.locationSize;tt++)p(U.location+tt,at.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<U.locationSize;tt++)m(U.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let tt=0;tt<U.locationSize;tt++)b(U.location+tt,vt/U.locationSize,ae,mt,vt*re,vt/U.locationSize*tt*re,Y)}}else if(q!==void 0){const mt=q[$];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(U.location,mt);break;case 3:n.vertexAttrib3fv(U.location,mt);break;case 4:n.vertexAttrib4fv(U.location,mt);break;default:n.vertexAttrib1fv(U.location,mt)}}}}w()}function M(){C();for(const y in i){const L=i[y];for(const k in L){const H=L[k];for(const K in H)h(H[K].object),delete H[K];delete L[k]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const k in L){const H=L[k];for(const K in H)h(H[K].object),delete H[K];delete L[k]}delete i[y.id]}function A(y){for(const L in i){const k=i[L];if(k[y.id]===void 0)continue;const H=k[y.id];for(const K in H)h(H[K].object),delete H[K];delete k[y.id]}}function C(){E(),s=!0,o!==r&&(o=r,l(o.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function xg(n,t,e){let i;function r(l){i=l}function o(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function s(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)s(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];e.update(x,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _g(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(A){return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===qo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==si&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function vg(n){const t=this;let e=null,i=0,r=!1,o=!1;const s=new Ji,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||x===null||x.length===0||o&&!m)o?h(null):l();else{const w=o?0:i,b=w*4;let _=p.clippingState||null;c.value=_,_=h(x,f,b,d);for(let M=0;M!==b;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=d+g*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=d;b!==g;++b,_+=4)s.copy(u[b]).applyMatrix4(w,a),s.normal.toArray(m,_),m[_+3]=s.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Mg(n){let t=new WeakMap;function e(s,a){return a===bc?s.mapping=jr:a===Sc&&(s.mapping=Jr),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===bc||a===Sc)if(t.has(s)){const c=t.get(s).texture;return e(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new Op(c.height);return l.fromEquirectangularTexture(n,s),t.set(s,l),s.addEventListener("dispose",r),e(l.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Gr=4,eu=[.125,.215,.35,.446,.526,.582],Qi=20,qa=new Tf,nu=new ie;let Ya=null,Ka=0,ja=0,Ja=!1;const $i=(1+Math.sqrt(5))/2,Ur=1/$i,iu=[new I(-$i,Ur,0),new I($i,Ur,0),new I(-Ur,0,$i),new I(Ur,0,$i),new I(0,$i,-Ur),new I(0,$i,Ur),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],yg=new I;class ru{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,o={}){const{size:s=256,position:a=yg}=o;Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ya,Ka,ja),this._renderer.xr.enabled=Ja,t.scissorTest=!1,Ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===jr||t.mapping===Jr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:qo,format:Jn,colorSpace:$r,depthBuffer:!1},r=ou(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bg(o)),this._blurMaterial=Sg(o,t,e)}return r}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,i,r,o){const c=new An(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(nu),u.toneMapping=zi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const g=new Mn({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),m=new we(new Ei,g);let p=!1;const w=t.background;w?w.isColor&&(g.color.copy(w),t.background=null,p=!0):(g.color.copy(nu),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[b],o.y,o.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[b],o.z)):(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[b]));const M=this._cubeSize;Ts(r,_*M,b>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===jr||t.mapping===Jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new we(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Ts(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(s,qa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=iu[(r-o-1)%iu.length];this._blur(t,o-1,o,s,a)}e.autoClear=i}_blur(t,e,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,i,r,"latitudinal",o),this._halfBlur(s,t,i,i,r,"longitudinal",o)}_halfBlur(t,e,i,r,o,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new we(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),g=o/x,m=isFinite(o)?1+Math.floor(h*g):Qi;m>Qi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);const p=[];let w=0;for(let A=0;A<Qi;++A){const C=A/g,E=Math.exp(-C*C/2);p.push(E),A===0?w+=E:A<m&&(w+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-i;const _=this._sizeLods[r],M=3*_*(r>b-Gr?r-b+Gr:0),T=4*(this._cubeSize-_);Ts(e,M,T,3*_,2*_),c.setRenderTarget(e),c.render(u,qa)}}function bg(n){const t=[],e=[],i=[];let r=n;const o=n-Gr+1+eu.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);e.push(a);let c=1/a;s>n-Gr?c=eu[s-n+Gr-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,m=2,p=1,w=new Float32Array(g*x*d),b=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,C=T>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];w.set(E,g*x*T),b.set(f,m*x*T);const y=[T,T,T,T,T,T];_.set(y,p*x*T)}const M=new pn;M.setAttribute("position",new Zn(w,g)),M.setAttribute("uv",new Zn(b,m)),M.setAttribute("faceIndex",new Zn(_,p)),t.push(M),r>Gr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ou(n,t,e){const i=new cr(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ts(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Sg(n,t,e){const i=new Float32Array(Qi),r=new I(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function su(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gl(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function au(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Gl(){return`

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
	`}function Eg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===bc||c===Sc,h=c===jr||c===Jr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ru(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new ru(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:s}}function wg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ko("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Tg(n,t,e,i){const r={},o=new WeakMap;function s(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",s),delete r[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,x=u.attributes.position;let g=0;if(d!==null){const w=d.array;g=d.version;for(let b=0,_=w.length;b<_;b+=3){const M=w[b+0],T=w[b+1],A=w[b+2];f.push(M,T,T,A,A,M)}}else if(x!==void 0){const w=x.array;g=x.version;for(let b=0,_=w.length/3-1;b<_;b+=3){const M=b+0,T=b+1,A=b+2;f.push(M,T,T,A,A,M)}}else return;const m=new(rf(f)?lf:cf)(f,1);m.version=g;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ag(n,t,e){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function c(f,d){n.drawElements(i,d,o,f*s),e.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,o,f*s,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function u(f,d,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/s,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,f,0,g,0,x);let p=0;for(let w=0;w<x;w++)p+=d[w]*g[w];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Cg(n,t,e){const i=new WeakMap,r=new be;function o(s,a,c){const l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;x===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let M=a.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const A=new Float32Array(M*T*4*u),C=new of(A,M,T,u);C.type=ri,C.needsUpdate=!0;const E=_*4;for(let L=0;L<u;L++){const k=p[L],H=w[L],K=b[L],V=M*T*4*L;for(let q=0;q<k.count;q++){const $=q*E;x===!0&&(r.fromBufferAttribute(k,q),A[V+$+0]=r.x,A[V+$+1]=r.y,A[V+$+2]=r.z,A[V+$+3]=0),g===!0&&(r.fromBufferAttribute(H,q),A[V+$+4]=r.x,A[V+$+5]=r.y,A[V+$+6]=r.z,A[V+$+7]=0),m===!0&&(r.fromBufferAttribute(K,q),A[V+$+8]=r.x,A[V+$+9]=r.y,A[V+$+10]=r.z,A[V+$+11]=K.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new ut(M,T)},i.set(a,f),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function Pg(n,t,e,i){let r=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function s(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:s}}const Rf=new rn,cu=new pf(1,1),Cf=new of,Pf=new Mp,Lf=new ff,lu=[],hu=[],uu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function ao(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let o=lu[r];if(o===void 0&&(o=new Float32Array(r),lu[r]=o),t!==0){i.toArray(o,0);for(let s=1,a=0;s!==t;++s)a+=e,n[s].toArray(o,a)}return o}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function oa(n,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function Ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function Ng(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;du.set(i),n.uniformMatrix2fv(this.addr,!1,du),$e(e,i)}}function Fg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;fu.set(i),n.uniformMatrix3fv(this.addr,!1,fu),$e(e,i)}}function Og(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;uu.set(i),n.uniformMatrix4fv(this.addr,!1,uu),$e(e,i)}}function kg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function Gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function Xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function qg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(cu.compareFunction=nf,o=cu):o=Rf,e.setTexture2D(t||o,r)}function Yg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Pf,r)}function Kg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Lf,r)}function jg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Cf,r)}function Jg(n){switch(n){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return kg;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}function $g(n,t){n.uniform1fv(this.addr,t)}function Zg(n,t){const e=ao(t,this.size,2);n.uniform2fv(this.addr,e)}function Qg(n,t){const e=ao(t,this.size,3);n.uniform3fv(this.addr,e)}function tx(n,t){const e=ao(t,this.size,4);n.uniform4fv(this.addr,e)}function ex(n,t){const e=ao(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nx(n,t){const e=ao(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ix(n,t){const e=ao(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function rx(n,t){n.uniform1iv(this.addr,t)}function ox(n,t){n.uniform2iv(this.addr,t)}function sx(n,t){n.uniform3iv(this.addr,t)}function ax(n,t){n.uniform4iv(this.addr,t)}function cx(n,t){n.uniform1uiv(this.addr,t)}function lx(n,t){n.uniform2uiv(this.addr,t)}function hx(n,t){n.uniform3uiv(this.addr,t)}function ux(n,t){n.uniform4uiv(this.addr,t)}function fx(n,t,e){const i=this.cache,r=t.length,o=oa(e,r);Je(i,o)||(n.uniform1iv(this.addr,o),$e(i,o));for(let s=0;s!==r;++s)e.setTexture2D(t[s]||Rf,o[s])}function dx(n,t,e){const i=this.cache,r=t.length,o=oa(e,r);Je(i,o)||(n.uniform1iv(this.addr,o),$e(i,o));for(let s=0;s!==r;++s)e.setTexture3D(t[s]||Pf,o[s])}function px(n,t,e){const i=this.cache,r=t.length,o=oa(e,r);Je(i,o)||(n.uniform1iv(this.addr,o),$e(i,o));for(let s=0;s!==r;++s)e.setTextureCube(t[s]||Lf,o[s])}function mx(n,t,e){const i=this.cache,r=t.length,o=oa(e,r);Je(i,o)||(n.uniform1iv(this.addr,o),$e(i,o));for(let s=0;s!==r;++s)e.setTexture2DArray(t[s]||Cf,o[s])}function gx(n){switch(n){case 5126:return $g;case 35664:return Zg;case 35665:return Qg;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return sx;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}class xx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jg(e.type)}}class _x{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}}class vx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(t,e[a.id],i)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function pu(n,t){n.seq.push(t),n.map[t.id]=t}function Mx(n,t,e){const i=n.name,r=i.length;for($a.lastIndex=0;;){const o=$a.exec(i),s=$a.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){pu(e,l===void 0?new xx(a,n,t):new _x(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vx(a),pu(e,u)),e=u}}}class Us{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),s=t.getUniformLocation(e,o.name);Mx(o,s,this)}}setValue(t,e,i,r){const o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,s=e.length;o!==s;++o){const a=e[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,o=t.length;r!==o;++r){const s=t[r];s.id in e&&i.push(s)}return i}}function mu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const yx=37297;let bx=0;function Sx(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===t?">":" "} ${a}: ${e[s]}`)}return i.join(`
`)}const gu=new te;function Ex(n){de._getMatrix(gu,de.workingColorSpace,n);const t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Ws:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Sx(n.getShaderSource(t),a)}else return o}function wx(n,t){const e=Ex(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(n,t){let e;switch(t){case Id:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case Fd:e="ACESFilmic";break;case kd:e="AgX";break;case Bd:e="Neutral";break;case Od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const As=new I;function Ax(){de.getLuminanceCoefficients(As);const n=As.x.toFixed(4),t=As.y.toFixed(4),e=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Cx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Px(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(t,r),s=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[s]={type:o.type,location:n.getAttribLocation(t,s),locationSize:a}}return e}function So(n){return n!==""}function _u(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(n){return n.replace(Lx,Ix)}const Dx=new Map;function Ix(n,t){let e=ne[t];if(e===void 0){const i=Dx.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(n){return n.replace(Ux,Nx)}function Nx(n,t,e,i){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function yu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Fx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ox(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case jr:case Jr:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Jr:t="ENVMAP_MODE_REFRACTION";break}return t}function Bx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ea:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Dd:t="ENVMAP_BLENDING_ADD";break}return t}function zx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hx(n,t,e,i){const r=n.getContext(),o=e.defines;let s=e.vertexShader,a=e.fragmentShader;const c=Fx(e),l=Ox(e),h=kx(e),u=Bx(e),f=zx(e),d=Rx(e),x=Cx(o),g=r.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),p.length>0&&(p+=`
`)):(m=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ne.tonemapping_pars_fragment:"",e.toneMapping!==zi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),s=rl(s),s=_u(s,e),s=vu(s,e),a=rl(a),a=_u(a,e),a=vu(a,e),s=Mu(s),a=Mu(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=w+m+s,_=w+p+a,M=mu(r,r.VERTEX_SHADER,b),T=mu(r,r.FRAGMENT_SHADER,_);r.attachShader(g,M),r.attachShader(g,T),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(L){if(n.debug.checkShaderErrors){const k=r.getProgramInfoLog(g)||"",H=r.getShaderInfoLog(M)||"",K=r.getShaderInfoLog(T)||"",V=k.trim(),q=H.trim(),$=K.trim();let U=!0,at=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,T);else{const mt=xu(r,M,"vertex"),vt=xu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+mt+`
`+vt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(q===""||$==="")&&(at=!1);at&&(L.diagnostics={runnable:U,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:$,prefix:p}})}r.deleteShader(M),r.deleteShader(T),C=new Us(r,g),E=Px(r,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(g,yx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let Gx=0;class Vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Wx(t),e.set(t,i)),i}}class Wx{constructor(t){this.id=Gx++,this.code=t,this.usedTimes=0}}function Xx(n,t,e,i,r,o,s){const a=new Ll,c=new Vx,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,y,L,k,H){const K=k.fog,V=H.geometry,q=E.isMeshStandardMaterial?k.environment:null,$=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),U=$&&$.mapping===na?$.image.height:null,at=x[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=mt!==void 0?mt.length:0;let Vt=0;V.morphAttributes.position!==void 0&&(Vt=1),V.morphAttributes.normal!==void 0&&(Vt=2),V.morphAttributes.color!==void 0&&(Vt=3);let Zt,ae,re,Y;if(at){const ge=ei[at];Zt=ge.vertexShader,ae=ge.fragmentShader}else Zt=E.vertexShader,ae=E.fragmentShader,c.update(E),re=c.getVertexShaderID(E),Y=c.getFragmentShaderID(E);const tt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Ot=H.isInstancedMesh===!0,Ct=H.isBatchedMesh===!0,ce=!!E.map,Te=!!E.matcap,P=!!$,nt=!!E.aoMap,Z=!!E.lightMap,J=!!E.bumpMap,j=!!E.normalMap,ft=!!E.displacementMap,rt=!!E.emissiveMap,dt=!!E.metalnessMap,jt=!!E.roughnessMap,Kt=E.anisotropy>0,R=E.clearcoat>0,v=E.dispersion>0,B=E.iridescence>0,W=E.sheen>0,et=E.transmission>0,X=Kt&&!!E.anisotropyMap,Ut=R&&!!E.clearcoatMap,ht=R&&!!E.clearcoatNormalMap,Pt=R&&!!E.clearcoatRoughnessMap,Lt=B&&!!E.iridescenceMap,ot=B&&!!E.iridescenceThicknessMap,Mt=W&&!!E.sheenColorMap,Wt=W&&!!E.sheenRoughnessMap,Nt=!!E.specularMap,xt=!!E.specularColorMap,Qt=!!E.specularIntensityMap,N=et&&!!E.transmissionMap,lt=et&&!!E.thicknessMap,pt=!!E.gradientMap,At=!!E.alphaMap,st=E.alphaTest>0,Q=!!E.alphaHash,Dt=!!E.extensions;let Jt=zi;E.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Jt=n.toneMapping);const Ae={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:Zt,fragmentShader:ae,defines:E.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&H._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&H.instanceColor!==null,instancingMorph:Ot&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:$r,alphaToCoverage:!!E.alphaToCoverage,map:ce,matcap:Te,envMap:P,envMapMode:P&&$.mapping,envMapCubeUVHeight:U,aoMap:nt,lightMap:Z,bumpMap:J,normalMap:j,displacementMap:f&&ft,emissiveMap:rt,normalMapObjectSpace:j&&E.normalMapType===Vd,normalMapTangentSpace:j&&E.normalMapType===Rl,metalnessMap:dt,roughnessMap:jt,anisotropy:Kt,anisotropyMap:X,clearcoat:R,clearcoatMap:Ut,clearcoatNormalMap:ht,clearcoatRoughnessMap:Pt,dispersion:v,iridescence:B,iridescenceMap:Lt,iridescenceThicknessMap:ot,sheen:W,sheenColorMap:Mt,sheenRoughnessMap:Wt,specularMap:Nt,specularColorMap:xt,specularIntensityMap:Qt,transmission:et,transmissionMap:N,thicknessMap:lt,gradientMap:pt,opaque:E.transparent===!1&&E.blending===Wr&&E.alphaToCoverage===!1,alphaMap:At,alphaTest:st,alphaHash:Q,combine:E.combine,mapUv:ce&&g(E.map.channel),aoMapUv:nt&&g(E.aoMap.channel),lightMapUv:Z&&g(E.lightMap.channel),bumpMapUv:J&&g(E.bumpMap.channel),normalMapUv:j&&g(E.normalMap.channel),displacementMapUv:ft&&g(E.displacementMap.channel),emissiveMapUv:rt&&g(E.emissiveMap.channel),metalnessMapUv:dt&&g(E.metalnessMap.channel),roughnessMapUv:jt&&g(E.roughnessMap.channel),anisotropyMapUv:X&&g(E.anisotropyMap.channel),clearcoatMapUv:Ut&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:ht&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&g(E.sheenRoughnessMap.channel),specularMapUv:Nt&&g(E.specularMap.channel),specularColorMapUv:xt&&g(E.specularColorMap.channel),specularIntensityMapUv:Qt&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:lt&&g(E.thicknessMap.channel),alphaMapUv:At&&g(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||Kt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(ce||At),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,decodeVideoTexture:ce&&E.map.isVideoTexture===!0&&de.getTransfer(E.map.colorSpace)===ve,decodeVideoTextureEmissive:rt&&E.emissiveMap.isVideoTexture===!0&&de.getTransfer(E.emissiveMap.colorSpace)===ve,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ni,flipSided:E.side===fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Dt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&E.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)y.push(L),y.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(w(y,E),b(y,E),y.push(n.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function w(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function b(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){const y=x[E.type];let L;if(y){const k=ei[y];L=Ip.clone(k.uniforms)}else L=E.uniforms;return L}function M(E,y){let L;for(let k=0,H=h.length;k<H;k++){const K=h[k];if(K.cacheKey===y){L=K,++L.usedTimes;break}}return L===void 0&&(L=new Hx(n,y,E,o),h.push(L)),L}function T(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function A(E){c.remove(E)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:C}}function qx(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,c){n.get(s)[a]=c}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function Yx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Su(){const n=[];let t=0;const e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function s(u,f,d,x,g,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,f,d,x,g,m){const p=s(u,f,d,x,g,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(u,f,d,x,g,m){const p=s(u,f,d,x,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Yx),i.length>1&&i.sort(f||bu),r.length>1&&r.sort(f||bu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:a,unshift:c,finish:h,sort:l}}function Kx(){let n=new WeakMap;function t(i,r){const o=n.get(i);let s;return o===void 0?(s=new Su,n.set(i,[s])):r>=o.length?(s=new Su,o.push(s)):s=o[r],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function jx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new ie};break;case"SpotLight":e={position:new I,direction:new I,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Jx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let $x=0;function Zx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qx(n){const t=new jx,e=Jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,o=new Se,s=new Se;function a(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,w=0,b=0,_=0,M=0,T=0,A=0;l.sort(Zx);for(let E=0,y=l.length;E<y;E++){const L=l[E],k=L.color,H=L.intensity,K=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*H,u+=k.g*H,f+=k.b*H;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],H);A++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,U=e.get(L);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=L.shadow.matrix,w++}i.directional[d]=q,d++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(H),q.distance=K,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[g]=q;const $=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,$.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[g]=$.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,i.spotShadow[g]=U,i.spotShadowMap[g]=V,_++}g++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(k).multiplyScalar(H),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const $=L.shadow,U=e.get(L);U.shadowIntensity=$.intensity,U.shadowBias=$.bias,U.shadowNormalBias=$.normalBias,U.shadowRadius=$.radius,U.shadowMapSize=$.mapSize,U.shadowCameraNear=$.camera.near,U.shadowCameraFar=$.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=L.shadow.matrix,b++}i.point[x]=q,x++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(H),q.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,C.directionalLength=d,C.pointLength=x,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=M,C.numLightProbes=A,i.version=$x++)}function c(l,h){let u=0,f=0,d=0,x=0,g=0;const m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){const b=l[p];if(b.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(b.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const _=i.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),s.identity(),o.copy(b.matrixWorld),o.premultiply(m),s.extractRotation(o),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),x++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function Eu(n){const t=new Qx(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function o(h){e.push(h)}function s(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:s}}function t_(n){let t=new WeakMap;function e(r,o=0){const s=t.get(r);let a;return s===void 0?(a=new Eu(n),t.set(r,[a])):o>=s.length?(a=new Eu(n),s.push(a)):a=s[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(n,t,e){let i=new Il;const r=new ut,o=new ut,s=new be,a=new w0({depthPacking:Gd}),c=new T0,l={},h=e.maxTextureSize,u={[yi]:fn,[fn]:yi,[ni]:ni},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new pn;x.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new we(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let p=this.type;this.render=function(T,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Bi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const H=p!==mi&&this.type===mi,K=p===mi&&this.type!==mi;for(let V=0,q=T.length;V<q;V++){const $=T[V],U=$.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const at=U.getFrameExtents();if(r.multiply(at),o.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/at.x),r.x=o.x*at.x,U.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/at.y),r.y=o.y*at.y,U.mapSize.y=o.y)),U.map===null||H===!0||K===!0){const vt=this.type!==mi?{minFilter:Dn,magFilter:Dn}:{};U.map!==null&&U.map.dispose(),U.map=new cr(r.x,r.y,vt),U.map.texture.name=$.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const mt=U.getViewportCount();for(let vt=0;vt<mt;vt++){const Vt=U.getViewport(vt);s.set(o.x*Vt.x,o.y*Vt.y,o.x*Vt.z,o.y*Vt.w),k.viewport(s),U.updateMatrices($,vt),i=U.getFrustum(),_(A,C,U.camera,$,this.type)}U.isPointLightShadow!==!0&&this.type===mi&&w(U,C),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,y,L)};function w(T,A){const C=t.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new cr(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,C,d,g,null)}function b(T,A,C,E){let y=null;const L=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=y.uuid,H=A.uuid;let K=l[k];K===void 0&&(K={},l[k]=K);let V=K[H];V===void 0&&(V=y.clone(),K[H]=V,A.addEventListener("dispose",M)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,E===mi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=n.properties.get(y);k.light=C}return y}function _(T,A,C,E,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===mi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const H=t.update(T),K=T.material;if(Array.isArray(K)){const V=H.groups;for(let q=0,$=V.length;q<$;q++){const U=V[q],at=K[U.materialIndex];if(at&&at.visible){const mt=b(T,at,E,y);T.onBeforeShadow(n,T,A,C,H,mt,U),n.renderBufferDirect(C,null,H,mt,T,U),T.onAfterShadow(n,T,A,C,H,mt,U)}}}else if(K.visible){const V=b(T,K,E,y);T.onBeforeShadow(n,T,A,C,H,V,null),n.renderBufferDirect(C,null,H,V,T,null),T.onAfterShadow(n,T,A,C,H,V,null)}}const k=T.children;for(let H=0,K=k.length;H<K;H++)_(k[H],A,C,E,y)}function M(T){T.target.removeEventListener("dispose",M);for(const C in l){const E=l[C],y=T.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const r_={[mc]:gc,[xc]:Mc,[_c]:yc,[Kr]:vc,[gc]:mc,[Mc]:xc,[yc]:_c,[vc]:Kr};function o_(n,t){function e(){let N=!1;const lt=new be;let pt=null;const At=new be(0,0,0,0);return{setMask:function(st){pt!==st&&!N&&(n.colorMask(st,st,st,st),pt=st)},setLocked:function(st){N=st},setClear:function(st,Q,Dt,Jt,Ae){Ae===!0&&(st*=Jt,Q*=Jt,Dt*=Jt),lt.set(st,Q,Dt,Jt),At.equals(lt)===!1&&(n.clearColor(st,Q,Dt,Jt),At.copy(lt))},reset:function(){N=!1,pt=null,At.set(-1,0,0,0)}}}function i(){let N=!1,lt=!1,pt=null,At=null,st=null;return{setReversed:function(Q){if(lt!==Q){const Dt=t.get("EXT_clip_control");Q?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),lt=Q;const Jt=st;st=null,this.setClear(Jt)}},getReversed:function(){return lt},setTest:function(Q){Q?tt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Q){pt!==Q&&!N&&(n.depthMask(Q),pt=Q)},setFunc:function(Q){if(lt&&(Q=r_[Q]),At!==Q){switch(Q){case mc:n.depthFunc(n.NEVER);break;case gc:n.depthFunc(n.ALWAYS);break;case xc:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=Q}},setLocked:function(Q){N=Q},setClear:function(Q){st!==Q&&(lt&&(Q=1-Q),n.clearDepth(Q),st=Q)},reset:function(){N=!1,pt=null,At=null,st=null,lt=!1}}}function r(){let N=!1,lt=null,pt=null,At=null,st=null,Q=null,Dt=null,Jt=null,Ae=null;return{setTest:function(ge){N||(ge?tt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ge){lt!==ge&&!N&&(n.stencilMask(ge),lt=ge)},setFunc:function(ge,ci,ti){(pt!==ge||At!==ci||st!==ti)&&(n.stencilFunc(ge,ci,ti),pt=ge,At=ci,st=ti)},setOp:function(ge,ci,ti){(Q!==ge||Dt!==ci||Jt!==ti)&&(n.stencilOp(ge,ci,ti),Q=ge,Dt=ci,Jt=ti)},setLocked:function(ge){N=ge},setClear:function(ge){Ae!==ge&&(n.clearStencil(ge),Ae=ge)},reset:function(){N=!1,lt=null,pt=null,At=null,st=null,Q=null,Dt=null,Jt=null,Ae=null}}}const o=new e,s=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,w=null,b=null,_=null,M=null,T=null,A=new ie(0,0,0),C=0,E=!1,y=null,L=null,k=null,H=null,K=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(U)[1]),q=$>=1):U.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),q=$>=2);let at=null,mt={};const vt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),Zt=new be().fromArray(vt),ae=new be().fromArray(Vt);function re(N,lt,pt,At){const st=new Uint8Array(4),Q=n.createTexture();n.bindTexture(N,Q),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<pt;Dt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(lt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return Q}const Y={};Y[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),s.setFunc(Kr),J(!1),j(xh),tt(n.CULL_FACE),nt(Bi);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function St(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ot(N,lt){return u[N]!==lt?(n.bindFramebuffer(N,lt),u[N]=lt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ct(N,lt){let pt=d,At=!1;if(N){pt=f.get(lt),pt===void 0&&(pt=[],f.set(lt,pt));const st=N.textures;if(pt.length!==st.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Dt=st.length;Q<Dt;Q++)pt[Q]=n.COLOR_ATTACHMENT0+Q;pt.length=st.length,At=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,At=!0);At&&n.drawBuffers(pt)}function ce(N){return x!==N?(n.useProgram(N),x=N,!0):!1}const Te={[Zi]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};Te[gd]=n.MIN,Te[xd]=n.MAX;const P={[_d]:n.ZERO,[vd]:n.ONE,[Md]:n.SRC_COLOR,[dc]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[Ed]:n.DST_COLOR,[bd]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Rd]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Pd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(N,lt,pt,At,st,Q,Dt,Jt,Ae,ge){if(N===Bi){g===!0&&(St(n.BLEND),g=!1);return}if(g===!1&&(tt(n.BLEND),g=!0),N!==dd){if(N!==m||ge!==E){if((p!==Zi||_!==Zi)&&(n.blendEquation(n.FUNC_ADD),p=Zi,_=Zi),ge)switch(N){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,b=null,M=null,T=null,A.set(0,0,0),C=0,m=N,E=ge}return}st=st||lt,Q=Q||pt,Dt=Dt||At,(lt!==p||st!==_)&&(n.blendEquationSeparate(Te[lt],Te[st]),p=lt,_=st),(pt!==w||At!==b||Q!==M||Dt!==T)&&(n.blendFuncSeparate(P[pt],P[At],P[Q],P[Dt]),w=pt,b=At,M=Q,T=Dt),(Jt.equals(A)===!1||Ae!==C)&&(n.blendColor(Jt.r,Jt.g,Jt.b,Ae),A.copy(Jt),C=Ae),m=N,E=!1}function Z(N,lt){N.side===ni?St(n.CULL_FACE):tt(n.CULL_FACE);let pt=N.side===fn;lt&&(pt=!pt),J(pt),N.blending===Wr&&N.transparent===!1?nt(Bi):nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),o.setMask(N.colorWrite);const At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function j(N){N!==ud?(tt(n.CULL_FACE),N!==L&&(N===xh?n.cullFace(n.BACK):N===fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=N}function ft(N){N!==k&&(q&&n.lineWidth(N),k=N)}function rt(N,lt,pt){N?(tt(n.POLYGON_OFFSET_FILL),(H!==lt||K!==pt)&&(n.polygonOffset(lt,pt),H=lt,K=pt)):St(n.POLYGON_OFFSET_FILL)}function dt(N){N?tt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function jt(N){N===void 0&&(N=n.TEXTURE0+V-1),at!==N&&(n.activeTexture(N),at=N)}function Kt(N,lt,pt){pt===void 0&&(at===null?pt=n.TEXTURE0+V-1:pt=at);let At=mt[pt];At===void 0&&(At={type:void 0,texture:void 0},mt[pt]=At),(At.type!==N||At.texture!==lt)&&(at!==pt&&(n.activeTexture(pt),at=pt),n.bindTexture(N,lt||Y[N]),At.type=N,At.texture=lt)}function R(){const N=mt[at];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(N){Zt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Zt.copy(N))}function Wt(N){ae.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Nt(N,lt){let pt=l.get(lt);pt===void 0&&(pt=new WeakMap,l.set(lt,pt));let At=pt.get(N);At===void 0&&(At=n.getUniformBlockIndex(lt,N.name),pt.set(N,At))}function xt(N,lt){const At=l.get(lt).get(N);c.get(lt)!==At&&(n.uniformBlockBinding(lt,At,N.__bindingPointIndex),c.set(lt,At))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,mt={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,w=null,b=null,_=null,M=null,T=null,A=new ie(0,0,0),C=0,E=!1,y=null,L=null,k=null,H=null,K=null,Zt.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:tt,disable:St,bindFramebuffer:Ot,drawBuffers:Ct,useProgram:ce,setBlending:nt,setMaterial:Z,setFlipSided:J,setCullFace:j,setLineWidth:ft,setPolygonOffset:rt,setScissorTest:dt,activeTexture:jt,bindTexture:Kt,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:Lt,texImage3D:ot,updateUBOMapping:Nt,uniformBlockBinding:xt,texStorage2D:ht,texStorage3D:Pt,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:Ut,scissor:Mt,viewport:Wt,reset:Qt}}function s_(n,t,e,i,r,o,s){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,v){return d?new OffscreenCanvas(R,v):qs("canvas")}function g(R,v,B){let W=1;const et=Kt(R);if((et.width>B||et.height>B)&&(W=B/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(W*et.width),Ut=Math.floor(W*et.height);u===void 0&&(u=x(X,Ut));const ht=v?x(X,Ut):u;return ht.width=X,ht.height=Ut,ht.getContext("2d").drawImage(R,0,0,X,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+Ut+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,v,B,W,et=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=v;if(v===n.RED&&(B===n.FLOAT&&(X=n.R32F),B===n.HALF_FLOAT&&(X=n.R16F),B===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.R8UI),B===n.UNSIGNED_SHORT&&(X=n.R16UI),B===n.UNSIGNED_INT&&(X=n.R32UI),B===n.BYTE&&(X=n.R8I),B===n.SHORT&&(X=n.R16I),B===n.INT&&(X=n.R32I)),v===n.RG&&(B===n.FLOAT&&(X=n.RG32F),B===n.HALF_FLOAT&&(X=n.RG16F),B===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RG8UI),B===n.UNSIGNED_SHORT&&(X=n.RG16UI),B===n.UNSIGNED_INT&&(X=n.RG32UI),B===n.BYTE&&(X=n.RG8I),B===n.SHORT&&(X=n.RG16I),B===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGB8UI),B===n.UNSIGNED_SHORT&&(X=n.RGB16UI),B===n.UNSIGNED_INT&&(X=n.RGB32UI),B===n.BYTE&&(X=n.RGB8I),B===n.SHORT&&(X=n.RGB16I),B===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),B===n.UNSIGNED_INT&&(X=n.RGBA32UI),B===n.BYTE&&(X=n.RGBA8I),B===n.SHORT&&(X=n.RGBA16I),B===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){const Ut=et?Ws:de.getTransfer(W);B===n.FLOAT&&(X=n.RGBA32F),B===n.HALF_FLOAT&&(X=n.RGBA16F),B===n.UNSIGNED_BYTE&&(X=Ut===ve?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,v){let B;return R?v===null||v===ar||v===Uo?B=n.DEPTH24_STENCIL8:v===ri?B=n.DEPTH32F_STENCIL8:v===Io&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ar||v===Uo?B=n.DEPTH_COMPONENT24:v===ri?B=n.DEPTH_COMPONENT32F:v===Io&&(B=n.DEPTH_COMPONENT16),B}function M(R,v){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dn&&R.minFilter!==ii?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function T(R){const v=R.target;v.removeEventListener("dispose",T),C(v),v.isVideoTexture&&h.delete(v)}function A(R){const v=R.target;v.removeEventListener("dispose",A),y(v)}function C(R){const v=i.get(R);if(v.__webglInit===void 0)return;const B=R.source,W=f.get(B);if(W){const et=W[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&E(R),Object.keys(W).length===0&&f.delete(B)}i.remove(R)}function E(R){const v=i.get(R);n.deleteTexture(v.__webglTexture);const B=R.source,W=f.get(B);delete W[v.__cacheKey],s.memory.textures--}function y(R){const v=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let et=0;et<v.__webglFramebuffer[W].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[W][et]);else n.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)n.deleteFramebuffer(v.__webglFramebuffer[W]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=R.textures;for(let W=0,et=B.length;W<et;W++){const X=i.get(B[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),s.memory.textures--),i.remove(B[W])}i.remove(R)}let L=0;function k(){L=0}function H(){const R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function K(R){const v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function V(R,v){const B=i.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const W=R.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,v);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function q(R,v){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function $(R,v){const B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,v);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function U(R,v){const B=i.get(R);if(R.version>0&&B.__version!==R.version){tt(B,R,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}const at={[Ec]:n.REPEAT,[tr]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},mt={[Dn]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[is]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[er]:n.LINEAR_MIPMAP_LINEAR},vt={[Wd]:n.NEVER,[Jd]:n.ALWAYS,[Xd]:n.LESS,[nf]:n.LEQUAL,[qd]:n.EQUAL,[jd]:n.GEQUAL,[Yd]:n.GREATER,[Kd]:n.NOTEQUAL};function Vt(R,v){if(v.type===ri&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ii||v.magFilter===_a||v.magFilter===is||v.magFilter===er||v.minFilter===ii||v.minFilter===_a||v.minFilter===is||v.minFilter===er)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,at[v.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,at[v.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,at[v.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,mt[v.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dn||v.minFilter!==is&&v.minFilter!==er||v.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Zt(R,v){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",T));const W=v.source;let et=f.get(W);et===void 0&&(et={},f.set(W,et));const X=K(v);if(X!==R.__cacheKey){et[X]===void 0&&(et[X]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,B=!0),et[X].usedTimes++;const Ut=et[R.__cacheKey];Ut!==void 0&&(et[R.__cacheKey].usedTimes--,Ut.usedTimes===0&&E(v)),R.__cacheKey=X,R.__webglTexture=et[X].texture}return B}function ae(R,v,B){return Math.floor(Math.floor(R/B)/v)}function re(R,v,B,W){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,B,W,v.data);else{X.sort((ot,Mt)=>ot.start-Mt.start);let Ut=0;for(let ot=1;ot<X.length;ot++){const Mt=X[Ut],Wt=X[ot],Nt=Mt.start+Mt.count,xt=ae(Wt.start,v.width,4),Qt=ae(Mt.start,v.width,4);Wt.start<=Nt+1&&xt===Qt&&ae(Wt.start+Wt.count-1,v.width,4)===xt?Mt.count=Math.max(Mt.count,Wt.start+Wt.count-Mt.start):(++Ut,X[Ut]=Wt)}X.length=Ut+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ot=0,Mt=X.length;ot<Mt;ot++){const Wt=X[ot],Nt=Math.floor(Wt.start/4),xt=Math.ceil(Wt.count/4),Qt=Nt%v.width,N=Math.floor(Nt/v.width),lt=xt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Qt,N,lt,pt,B,W,v.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Y(R,v,B){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);const et=Zt(R,v),X=v.source;e.bindTexture(W,R.__webglTexture,n.TEXTURE0+B);const Ut=i.get(X);if(X.version!==Ut.__version||et===!0){e.activeTexture(n.TEXTURE0+B);const ht=de.getPrimaries(de.workingColorSpace),Pt=v.colorSpace===Ii?null:de.getPrimaries(v.colorSpace),Lt=v.colorSpace===Ii||ht===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ot=g(v.image,!1,r.maxTextureSize);ot=jt(v,ot);const Mt=o.convert(v.format,v.colorSpace),Wt=o.convert(v.type);let Nt=b(v.internalFormat,Mt,Wt,v.colorSpace,v.isVideoTexture);Vt(W,v);let xt;const Qt=v.mipmaps,N=v.isVideoTexture!==!0,lt=Ut.__version===void 0||et===!0,pt=X.dataReady,At=M(v,ot);if(v.isDepthTexture)Nt=_(v.format===Fo,v.type),lt&&(N?e.texStorage2D(n.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Mt,Wt,null));else if(v.isDataTexture)if(Qt.length>0){N&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Qt[0].width,Qt[0].height);for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],N?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Nt,xt.width,xt.height,0,Mt,Wt,xt.data);v.generateMipmaps=!1}else N?(lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,ot.width,ot.height),pt&&re(v,ot,Mt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Mt,Wt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,Qt[0].width,Qt[0].height,ot.depth);for(let st=0,Q=Qt.length;st<Q;st++)if(xt=Qt[st],v.format!==Jn)if(Mt!==null)if(N){if(pt)if(v.layerUpdates.size>0){const Dt=tu(xt.width,xt.height,v.format,v.type);for(const Jt of v.layerUpdates){const Ae=xt.data.subarray(Jt*Dt/xt.data.BYTES_PER_ELEMENT,(Jt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Jt,xt.width,xt.height,1,Mt,Ae)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,ot.depth,Mt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Nt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,ot.depth,Mt,Wt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Nt,xt.width,xt.height,ot.depth,0,Mt,Wt,xt.data)}else{N&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Qt[0].width,Qt[0].height);for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],v.format!==Jn?Mt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Nt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Nt,xt.width,xt.height,0,Mt,Wt,xt.data)}else if(v.isDataArrayTexture)if(N){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,ot.width,ot.height,ot.depth),pt)if(v.layerUpdates.size>0){const st=tu(ot.width,ot.height,v.format,v.type);for(const Q of v.layerUpdates){const Dt=ot.data.subarray(Q*st/ot.data.BYTES_PER_ELEMENT,(Q+1)*st/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ot.width,ot.height,1,Mt,Wt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Wt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,Mt,Wt,ot.data);else if(v.isData3DTexture)N?(lt&&e.texStorage3D(n.TEXTURE_3D,At,Nt,ot.width,ot.height,ot.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,Wt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,Mt,Wt,ot.data);else if(v.isFramebufferTexture){if(lt)if(N)e.texStorage2D(n.TEXTURE_2D,At,Nt,ot.width,ot.height);else{let st=ot.width,Q=ot.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Nt,st,Q,0,Mt,Wt,null),st>>=1,Q>>=1}}else if(Qt.length>0){if(N&&lt){const st=Kt(Qt[0]);e.texStorage2D(n.TEXTURE_2D,At,Nt,st.width,st.height)}for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],N?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Mt,Wt,xt):e.texImage2D(n.TEXTURE_2D,st,Nt,Mt,Wt,xt);v.generateMipmaps=!1}else if(N){if(lt){const st=Kt(ot);e.texStorage2D(n.TEXTURE_2D,At,Nt,st.width,st.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Wt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Nt,Mt,Wt,ot);m(v)&&p(W),Ut.__version=X.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function tt(R,v,B){if(v.image.length!==6)return;const W=Zt(R,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);const X=i.get(et);if(et.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+B);const Ut=de.getPrimaries(de.workingColorSpace),ht=v.colorSpace===Ii?null:de.getPrimaries(v.colorSpace),Pt=v.colorSpace===Ii||Ut===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Lt&&!ot?Mt[Q]=g(v.image[Q],!0,r.maxCubemapSize):Mt[Q]=ot?v.image[Q].image:v.image[Q],Mt[Q]=jt(v,Mt[Q]);const Wt=Mt[0],Nt=o.convert(v.format,v.colorSpace),xt=o.convert(v.type),Qt=b(v.internalFormat,Nt,xt,v.colorSpace),N=v.isVideoTexture!==!0,lt=X.__version===void 0||W===!0,pt=et.dataReady;let At=M(v,Wt);Vt(n.TEXTURE_CUBE_MAP,v);let st;if(Lt){N&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Qt,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){st=Mt[Q].mipmaps;for(let Dt=0;Dt<st.length;Dt++){const Jt=st[Dt];v.format!==Jn?Nt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Jt.width,Jt.height,Nt,Jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Qt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Jt.width,Jt.height,Nt,xt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Qt,Jt.width,Jt.height,0,Nt,xt,Jt.data)}}}else{if(st=v.mipmaps,N&&lt){st.length>0&&At++;const Q=Kt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ot){N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,xt,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Mt[Q].width,Mt[Q].height,0,Nt,xt,Mt[Q].data);for(let Dt=0;Dt<st.length;Dt++){const Ae=st[Dt].image[Q].image;N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Ae.width,Ae.height,Nt,xt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Qt,Ae.width,Ae.height,0,Nt,xt,Ae.data)}}else{N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,xt,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Nt,xt,Mt[Q]);for(let Dt=0;Dt<st.length;Dt++){const Jt=st[Dt];N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Nt,xt,Jt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Qt,Nt,xt,Jt.image[Q])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),X.__version=et.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function St(R,v,B,W,et,X){const Ut=o.convert(B.format,B.colorSpace),ht=o.convert(B.type),Pt=b(B.internalFormat,Ut,ht,B.colorSpace),Lt=i.get(v),ot=i.get(B);if(ot.__renderTarget=v,!Lt.__hasExternalTextures){const Mt=Math.max(1,v.width>>X),Wt=Math.max(1,v.height>>X);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,X,Pt,Mt,Wt,v.depth,0,Ut,ht,null):e.texImage2D(et,X,Pt,Mt,Wt,0,Ut,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,et,ot.__webglTexture,0,ft(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,et,ot.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(R,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),v.depthBuffer){const W=v.depthTexture,et=W&&W.isDepthTexture?W.type:null,X=_(v.stencilBuffer,et),Ut=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=ft(v);rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,X,v.width,v.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,R)}else{const W=v.textures;for(let et=0;et<W.length;et++){const X=W[et],Ut=o.convert(X.format,X.colorSpace),ht=o.convert(X.type),Pt=b(X.internalFormat,Ut,ht,X.colorSpace),Lt=ft(v);B&&rt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Pt,v.width,v.height):rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Pt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const et=W.__webglTexture,X=ft(v);if(v.depthTexture.format===No)rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===Fo)rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ce(R){const v=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){const W=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=W}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const W=R.texture.mipmaps;W&&W.length>0?Ct(v.__webglFramebuffer[0],R):Ct(v.__webglFramebuffer,R)}else if(B){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),Ot(v.__webglDepthbuffer[W],R,!1);else{const et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}else{const W=R.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ot(v.__webglDepthbuffer,R,!1);else{const et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,v,B){const W=i.get(R);v!==void 0&&St(W.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ce(R)}function P(R){const v=R.texture,B=i.get(R),W=i.get(v);R.addEventListener("dispose",A);const et=R.textures,X=R.isWebGLCubeRenderTarget===!0,Ut=et.length>1;if(Ut||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,s.memory.textures++),X){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)B.__webglFramebuffer[ht][Pt]=n.createFramebuffer()}else B.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)B.__webglFramebuffer[ht]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let ht=0,Pt=et.length;ht<Pt;ht++){const Lt=i.get(et[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&rt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const Pt=et[ht];B.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);const Lt=o.convert(Pt.format,Pt.colorSpace),ot=o.convert(Pt.type),Mt=b(Pt.internalFormat,Lt,ot,Pt.colorSpace,R.isXRRenderTarget===!0),Wt=ft(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Mt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)St(B.__webglFramebuffer[ht][Pt],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt);else St(B.__webglFramebuffer[ht],R,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let ht=0,Pt=et.length;ht<Pt;ht++){const Lt=et[ht],ot=i.get(Lt);let Mt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ot.__webglTexture),Vt(Mt,Lt),St(B.__webglFramebuffer,R,Lt,n.COLOR_ATTACHMENT0+ht,Mt,0),m(Lt)&&p(Mt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,W.__webglTexture),Vt(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)St(B.__webglFramebuffer[Pt],R,v,n.COLOR_ATTACHMENT0,ht,Pt);else St(B.__webglFramebuffer,R,v,n.COLOR_ATTACHMENT0,ht,0);m(v)&&p(ht),e.unbindTexture()}R.depthBuffer&&ce(R)}function nt(R){const v=R.textures;for(let B=0,W=v.length;B<W;B++){const et=v[B];if(m(et)){const X=w(R),Ut=i.get(et).__webglTexture;e.bindTexture(X,Ut),p(X),e.unbindTexture()}}}const Z=[],J=[];function j(R){if(R.samples>0){if(rt(R)===!1){const v=R.textures,B=R.width,W=R.height;let et=n.COLOR_BUFFER_BIT;const X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(R),ht=v.length>1;if(ht)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);const Pt=R.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const ot=i.get(v[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,B,W,0,0,B,W,et,n.NEAREST),c===!0&&(Z.length=0,J.length=0,Z.push(n.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Z.push(X),J.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);const ot=i.get(v[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const v=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ft(R){return Math.min(r.maxSamples,R.samples)}function rt(R){const v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(R){const v=s.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function jt(R,v){const B=R.colorSpace,W=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==$r&&B!==Ii&&(de.getTransfer(B)===ve?(W!==Jn||et!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=U,this.rebindTextures=Te,this.setupRenderTarget=P,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=St,this.useMultisampledRTT=rt}function a_(n,t){function e(i,r=Ii){let o;const s=de.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ju)return n.BYTE;if(i===Ju)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===yl)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===qo)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===tf)return n.RGB;if(i===Jn)return n.RGBA;if(i===No)return n.DEPTH_COMPONENT;if(i===Fo)return n.DEPTH_STENCIL;if(i===El)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===Al)return n.RGBA_INTEGER;if(i===Ps||i===Ls||i===Ds||i===Is)if(s===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ps)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ls)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ds)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Is)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ps)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ls)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ds)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Is)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tc||i===Ac||i===Rc||i===Cc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Tc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ac)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pc||i===Lc||i===Dc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Pc||i===Lc)return s===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Dc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ic||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ic)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Oc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return s===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Kc||i===jc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Yc)return s===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===$c||i===Zc||i===Qc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Jc)return o.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new mf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new bi({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new jo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class u_ extends ro{constructor(t,e){super();const i=this;let r=null,o=1,s=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null;const g=typeof XRWebGLBinding<"u",m=new h_,p={},w=e.getContextAttributes();let b=null,_=null;const M=[],T=[],A=new ut;let C=null;const E=new An;E.viewport=new be;const y=new An;y.viewport=new be;const L=[E,y],k=new L0;let H=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=M[Y];return tt===void 0&&(tt=new Ba,M[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=M[Y];return tt===void 0&&(tt=new Ba,M[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=M[Y];return tt===void 0&&(tt=new Ba,M[Y]=tt),tt.getHandSpace()};function V(Y){const tt=T.indexOf(Y.inputSource);if(tt===-1)return;const St=M[tt];St!==void 0&&(St.update(Y.inputSource,Y.frame,l||s),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){const tt=T[Y];tt!==null&&(T[Y]=null,M[Y].disconnect(tt))}H=null,K=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(b),d=null,f=null,u=null,r=null,_=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",q),r.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ot=null,Ct=null;w.depth&&(Ct=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=w.stencil?Fo:No,Ot=w.stencil?Uo:ar);const ce={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(ce),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new cr(f.textureWidth,f.textureHeight,{format:Jn,type:si,depthTexture:new pf(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new cr(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let tt=0;tt<Y.removed.length;tt++){const St=Y.removed[tt],Ot=T.indexOf(St);Ot>=0&&(T[Ot]=null,M[Ot].disconnect(St))}for(let tt=0;tt<Y.added.length;tt++){const St=Y.added[tt];let Ot=T.indexOf(St);if(Ot===-1){for(let ce=0;ce<M.length;ce++)if(ce>=T.length){T.push(St),Ot=ce;break}else if(T[ce]===null){T[ce]=St,Ot=ce;break}if(Ot===-1)break}const Ct=M[Ot];Ct&&Ct.connect(St)}}const U=new I,at=new I;function mt(Y,tt,St){U.setFromMatrixPosition(tt.matrixWorld),at.setFromMatrixPosition(St.matrixWorld);const Ot=U.distanceTo(at),Ct=tt.projectionMatrix.elements,ce=St.projectionMatrix.elements,Te=Ct[14]/(Ct[10]-1),P=Ct[14]/(Ct[10]+1),nt=(Ct[9]+1)/Ct[5],Z=(Ct[9]-1)/Ct[5],J=(Ct[8]-1)/Ct[0],j=(ce[8]+1)/ce[0],ft=Te*J,rt=Te*j,dt=Ot/(-J+j),jt=dt*-J;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(jt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Kt=Te+dt,R=P+dt,v=ft-jt,B=rt+(Ot-jt),W=nt*P/R*Kt,et=Z*P/R*Kt;Y.projectionMatrix.makePerspective(v,B,W,et,Kt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let tt=Y.near,St=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=y.near=E.near=tt,k.far=y.far=E.far=St,(H!==k.near||K!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),H=k.near,K=k.far),k.layers.mask=Y.layers.mask|6,E.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;const Ot=Y.parent,Ct=k.cameras;vt(k,Ot);for(let ce=0;ce<Ct.length;ce++)vt(Ct[ce],Ot);Ct.length===2?mt(k,E,y):k.projectionMatrix.copy(E.projectionMatrix),Vt(Y,k,Ot)};function Vt(Y,tt,St){St===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Oo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let Zt=null;function ae(Y,tt){if(h=tt.getViewerPose(l||s),x=tt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ot=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Ot=!0);for(let P=0;P<St.length;P++){const nt=St[P];let Z=null;if(d!==null)Z=d.getViewport(nt);else{const j=u.getViewSubImage(f,nt);Z=j.viewport,P===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let J=L[P];J===void 0&&(J=new An,J.layers.enable(P),J.viewport=new be,L[P]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),P===0&&(k.matrix.copy(J.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ot===!0&&k.cameras.push(J)}const Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=i.getBinding();const P=u.getDepthInformation(St[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Ct&&Ct.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<St.length;P++){const nt=St[P].camera;if(nt){let Z=p[nt];Z||(Z=new mf,p[nt]=Z);const J=u.getCameraImage(nt);Z.sourceTexture=J}}}}for(let St=0;St<M.length;St++){const Ot=T[St],Ct=M[St];Ot!==null&&Ct!==void 0&&Ct.update(Ot,tt,l||s)}Zt&&Zt(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}const re=new Af;re.setAnimationLoop(ae),this.setAnimationLoop=function(Y){Zt=Y},this.dispose=function(){}}}const ji=new Hn,f_=new Se;function d_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),x(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),g(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),b=w.envMap,_=w.envMapRotation;b&&(m.envMap.value=b,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(ji)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function p_(n,t,e,i){let r={},o={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){const _=b.program;i.uniformBlockBinding(w,_)}function l(w,b){let _=r[w.id];_===void 0&&(x(w),_=h(w),r[w.id]=_,w.addEventListener("dispose",m));const M=b.program;i.updateUBOMapping(w,M);const T=t.render.frame;o[w.id]!==T&&(f(w),o[w.id]=T)}function h(w){const b=u();w.__bindingPointIndex=b;const _=n.createBuffer(),M=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function u(){for(let w=0;w<a;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const b=r[w.id],_=w.uniforms,M=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,A=_.length;T<A;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,y=C.length;E<y;E++){const L=C[E];if(d(L,T,E,M)===!0){const k=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let K=0;for(let V=0;V<H.length;V++){const q=H[V],$=g(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,k+K,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,K),K+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,b,_,M){const T=w.value,A=b+"_"+_;if(M[A]===void 0)return typeof T=="number"||typeof T=="boolean"?M[A]=T:M[A]=T.clone(),!0;{const C=M[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return M[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function x(w){const b=w.uniforms;let _=0;const M=16;for(let A=0,C=b.length;A<C;A++){const E=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,L=E.length;y<L;y++){const k=E[y],H=Array.isArray(k.value)?k.value:[k.value];for(let K=0,V=H.length;K<V;K++){const q=H[K],$=g(q),U=_%M,at=U%$.boundary,mt=U+at;_+=at,mt!==0&&M-mt<$.storage&&(_+=M-mt),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=$.storage}}}const T=_%M;return T>0&&(_+=M-T),w.__size=_,w.__cache={},this}function g(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const _=s.indexOf(b.__bindingPointIndex);s.splice(_,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function p(){for(const w in r)n.deleteBuffer(r[w]);s=[],r={},o={}}return{bind:c,update:l,dispose:p}}class m_{constructor(t={}){const{canvas:e=dp(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;const x=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let M=!1;this._outputColorSpace=wn;let T=0,A=0,C=null,E=-1,y=null;const L=new be,k=new be;let H=null;const K=new ie(0);let V=0,q=e.width,$=e.height,U=1,at=null,mt=null;const vt=new be(0,0,q,$),Vt=new be(0,0,q,$);let Zt=!1;const ae=new Il;let re=!1,Y=!1;const tt=new Se,St=new I,Ot=new be,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function Te(){return C===null?U:1}let P=i;function nt(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",st,!1),P===null){const F="webgl2";if(P=nt(F,S),P===null)throw nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Z,J,j,ft,rt,dt,jt,Kt,R,v,B,W,et,X,Ut,ht,Pt,Lt,ot,Mt,Wt,Nt,xt,Qt;function N(){Z=new wg(P),Z.init(),Nt=new a_(P,Z),J=new _g(P,Z,t,Nt),j=new o_(P,Z),J.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ft=new Rg(P),rt=new qx,dt=new s_(P,Z,j,rt,J,Nt,ft),jt=new Mg(_),Kt=new Eg(_),R=new U0(P),xt=new gg(P,R),v=new Tg(P,R,ft,xt),B=new Pg(P,v,R,ft),ot=new Cg(P,J,dt),ht=new vg(rt),W=new Xx(_,jt,Kt,Z,J,xt,ht),et=new d_(_,rt),X=new Kx,Ut=new t_(Z),Lt=new mg(_,jt,Kt,j,B,d,c),Pt=new i_(_,B,J),Qt=new p_(P,ft,J,j),Mt=new xg(P,Z,ft),Wt=new Ag(P,Z,ft),ft.programs=W.programs,_.capabilities=J,_.extensions=Z,_.properties=rt,_.renderLists=X,_.shadowMap=Pt,_.state=j,_.info=ft}N();const lt=new u_(_,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Z.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Z.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(S){S!==void 0&&(U=S,this.setSize(q,$,!1))},this.getSize=function(S){return S.set(q,$)},this.setSize=function(S,F,z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,$=F,e.width=Math.floor(S*U),e.height=Math.floor(F*U),z===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(q*U,$*U).floor()},this.setDrawingBufferSize=function(S,F,z){q=S,$=F,U=z,e.width=Math.floor(S*z),e.height=Math.floor(F*z),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,F,z,G){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,F,z,G),j.viewport(L.copy(vt).multiplyScalar(U).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,F,z,G){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,F,z,G),j.scissor(k.copy(Vt).multiplyScalar(U).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){j.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,z=!0){let G=0;if(S){let O=!1;if(C!==null){const ct=C.texture.format;O=ct===Al||ct===Tl||ct===wl}if(O){const ct=C.texture.type,_t=ct===si||ct===ar||ct===Io||ct===Uo||ct===bl||ct===Sl,Rt=Lt.getClearColor(),Et=Lt.getClearAlpha(),Gt=Rt.r,qt=Rt.g,Bt=Rt.b;_t?(x[0]=Gt,x[1]=qt,x[2]=Bt,x[3]=Et,P.clearBufferuiv(P.COLOR,0,x)):(g[0]=Gt,g[1]=qt,g[2]=Bt,g[3]=Et,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),z&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Lt.dispose(),X.dispose(),Ut.dispose(),rt.dispose(),jt.dispose(),Kt.dispose(),B.dispose(),xt.dispose(),Qt.dispose(),W.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ti),lt.removeEventListener("sessionend",uh),Gi.stop()};function pt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=ft.autoReset,F=Pt.enabled,z=Pt.autoUpdate,G=Pt.needsUpdate,O=Pt.type;N(),ft.autoReset=S,Pt.enabled=F,Pt.autoUpdate=z,Pt.needsUpdate=G,Pt.type=O}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const F=S.target;F.removeEventListener("dispose",Q),Dt(F)}function Dt(S){Jt(S),rt.remove(S)}function Jt(S){const F=rt.get(S).programs;F!==void 0&&(F.forEach(function(z){W.releaseProgram(z)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,z,G,O,ct){F===null&&(F=Ct);const _t=O.isMesh&&O.matrixWorld.determinant()<0,Rt=id(S,F,z,G,O);j.setMaterial(G,_t);let Et=z.index,Gt=1;if(G.wireframe===!0){if(Et=v.getWireframeAttribute(z),Et===void 0)return;Gt=2}const qt=z.drawRange,Bt=z.attributes.position;let le=qt.start*Gt,_e=(qt.start+qt.count)*Gt;ct!==null&&(le=Math.max(le,ct.start*Gt),_e=Math.min(_e,(ct.start+ct.count)*Gt)),Et!==null?(le=Math.max(le,0),_e=Math.min(_e,Et.count)):Bt!=null&&(le=Math.max(le,0),_e=Math.min(_e,Bt.count));const He=_e-le;if(He<0||He===1/0)return;xt.setup(O,G,Rt,z,Et);let Pe,Ee=Mt;if(Et!==null&&(Pe=R.get(Et),Ee=Wt,Ee.setIndex(Pe)),O.isMesh)G.wireframe===!0?(j.setLineWidth(G.wireframeLinewidth*Te()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(O.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),j.setLineWidth(zt*Te()),O.isLineSegments?Ee.setMode(P.LINES):O.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else O.isPoints?Ee.setMode(P.POINTS):O.isSprite&&Ee.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const zt=O._multiDrawStarts,Fe=O._multiDrawCounts,fe=O._multiDrawCount,yn=Et?R.get(Et).bytesPerElement:1,vr=rt.get(G).currentProgram.getUniforms();for(let bn=0;bn<fe;bn++)vr.setValue(P,"_gl_DrawID",bn),Ee.render(zt[bn]/yn,Fe[bn])}else if(O.isInstancedMesh)Ee.renderInstances(le,He,O.count);else if(z.isInstancedBufferGeometry){const zt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Fe=Math.min(z.instanceCount,zt);Ee.renderInstances(le,He,Fe)}else Ee.render(le,He)};function Ae(S,F,z){S.transparent===!0&&S.side===ni&&S.forceSinglePass===!1?(S.side=fn,S.needsUpdate=!0,ns(S,F,z),S.side=yi,S.needsUpdate=!0,ns(S,F,z),S.side=ni):ns(S,F,z)}this.compile=function(S,F,z=null){z===null&&(z=S),p=Ut.get(z),p.init(F),b.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ct=O.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const Rt=ct[_t];Ae(Rt,z,O),G.add(Rt)}else Ae(ct,z,O),G.add(ct)}),p=b.pop(),G},this.compileAsync=function(S,F,z=null){const G=this.compile(S,F,z);return new Promise(O=>{function ct(){if(G.forEach(function(_t){rt.get(_t).currentProgram.isReady()&&G.delete(_t)}),G.size===0){O(S);return}setTimeout(ct,10)}Z.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ge=null;function ci(S){ge&&ge(S)}function ti(){Gi.stop()}function uh(){Gi.start()}const Gi=new Af;Gi.setAnimationLoop(ci),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(S){ge=S,lt.setAnimationLoop(S),S===null?Gi.stop():Gi.start()},lt.addEventListener("sessionstart",ti),lt.addEventListener("sessionend",uh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,C),p=Ut.get(S,b.length),p.init(F),b.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ae.setFromProjectionMatrix(tt,oi,F.reversedDepth),Y=this.localClippingEnabled,re=ht.init(this.clippingPlanes,Y),m=X.get(S,w.length),m.init(),w.push(m),lt.enabled===!0&&lt.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&ga(ct,F,-1/0,_.sortObjects)}ga(S,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,mt),ce=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ce&&Lt.addToRenderList(m,S),this.info.render.frame++,re===!0&&ht.beginShadows();const z=p.state.shadowsArray;Pt.render(z,S,F),re===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(O.length>0)for(let _t=0,Rt=ct.length;_t<Rt;_t++){const Et=ct[_t];dh(G,O,S,Et)}ce&&Lt.render(S);for(let _t=0,Rt=ct.length;_t<Rt;_t++){const Et=ct[_t];fh(m,S,Et,Et.viewport)}}else O.length>0&&dh(G,O,S,F),ce&&Lt.render(S),fh(m,S,F);C!==null&&A===0&&(dt.updateMultisampleRenderTarget(C),dt.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(_,S,F),xt.resetDefaultState(),E=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],re===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ga(S,F,z,G){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ae.intersectsSprite(S)){G&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);const _t=B.update(S),Rt=S.material;Rt.visible&&m.push(S,_t,Rt,z,Ot.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ae.intersectsObject(S))){const _t=B.update(S),Rt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ot.copy(_t.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(Rt)){const Et=_t.groups;for(let Gt=0,qt=Et.length;Gt<qt;Gt++){const Bt=Et[Gt],le=Rt[Bt.materialIndex];le&&le.visible&&m.push(S,_t,le,z,Ot.z,Bt)}}else Rt.visible&&m.push(S,_t,Rt,z,Ot.z,null)}}const ct=S.children;for(let _t=0,Rt=ct.length;_t<Rt;_t++)ga(ct[_t],F,z,G)}function fh(S,F,z,G){const O=S.opaque,ct=S.transmissive,_t=S.transparent;p.setupLightsView(z),re===!0&&ht.setGlobalState(_.clippingPlanes,z),G&&j.viewport(L.copy(G)),O.length>0&&es(O,F,z),ct.length>0&&es(ct,F,z),_t.length>0&&es(_t,F,z),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function dh(S,F,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new cr(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?qo:si,minFilter:er,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const ct=p.state.transmissionRenderTarget[G.id],_t=G.viewport||L;ct.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget(),Et=_.getActiveCubeFace(),Gt=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(K),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Lt.render(z);const qt=_.toneMapping;_.toneMapping=zi;const Bt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),re===!0&&ht.setGlobalState(_.clippingPlanes,G),es(S,z,G),dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct),Z.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let _e=0,He=F.length;_e<He;_e++){const Pe=F[_e],Ee=Pe.object,zt=Pe.geometry,Fe=Pe.material,fe=Pe.group;if(Fe.side===ni&&Ee.layers.test(G.layers)){const yn=Fe.side;Fe.side=fn,Fe.needsUpdate=!0,ph(Ee,z,G,zt,Fe,fe),Fe.side=yn,Fe.needsUpdate=!0,le=!0}}le===!0&&(dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct))}_.setRenderTarget(Rt,Et,Gt),_.setClearColor(K,V),Bt!==void 0&&(G.viewport=Bt),_.toneMapping=qt}function es(S,F,z){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=S.length;O<ct;O++){const _t=S[O],Rt=_t.object,Et=_t.geometry,Gt=_t.group;let qt=_t.material;qt.allowOverride===!0&&G!==null&&(qt=G),Rt.layers.test(z.layers)&&ph(Rt,F,z,Et,qt,Gt)}}function ph(S,F,z,G,O,ct){S.onBeforeRender(_,F,z,G,O,ct),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,F,z,G,S,ct),O.transparent===!0&&O.side===ni&&O.forceSinglePass===!1?(O.side=fn,O.needsUpdate=!0,_.renderBufferDirect(z,F,G,O,S,ct),O.side=yi,O.needsUpdate=!0,_.renderBufferDirect(z,F,G,O,S,ct),O.side=ni):_.renderBufferDirect(z,F,G,O,S,ct),S.onAfterRender(_,F,z,G,O,ct)}function ns(S,F,z){F.isScene!==!0&&(F=Ct);const G=rt.get(S),O=p.state.lights,ct=p.state.shadowsArray,_t=O.state.version,Rt=W.getParameters(S,O.state,ct,F,z),Et=W.getProgramCacheKey(Rt);let Gt=G.programs;G.environment=S.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(S.isMeshStandardMaterial?Kt:jt).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",Q),Gt=new Map,G.programs=Gt);let qt=Gt.get(Et);if(qt!==void 0){if(G.currentProgram===qt&&G.lightsStateVersion===_t)return gh(S,Rt),qt}else Rt.uniforms=W.getUniforms(S),S.onBeforeCompile(Rt,_),qt=W.acquireProgram(Rt,Et),Gt.set(Et,qt),G.uniforms=Rt.uniforms;const Bt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),gh(S,Rt),G.needsLights=od(S),G.lightsStateVersion=_t,G.needsLights&&(Bt.ambientLightColor.value=O.state.ambient,Bt.lightProbe.value=O.state.probe,Bt.directionalLights.value=O.state.directional,Bt.directionalLightShadows.value=O.state.directionalShadow,Bt.spotLights.value=O.state.spot,Bt.spotLightShadows.value=O.state.spotShadow,Bt.rectAreaLights.value=O.state.rectArea,Bt.ltc_1.value=O.state.rectAreaLTC1,Bt.ltc_2.value=O.state.rectAreaLTC2,Bt.pointLights.value=O.state.point,Bt.pointLightShadows.value=O.state.pointShadow,Bt.hemisphereLights.value=O.state.hemi,Bt.directionalShadowMap.value=O.state.directionalShadowMap,Bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Bt.spotShadowMap.value=O.state.spotShadowMap,Bt.spotLightMatrix.value=O.state.spotLightMatrix,Bt.spotLightMap.value=O.state.spotLightMap,Bt.pointShadowMap.value=O.state.pointShadowMap,Bt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=qt,G.uniformsList=null,qt}function mh(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Us.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function gh(S,F){const z=rt.get(S);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function id(S,F,z,G,O){F.isScene!==!0&&(F=Ct),dt.resetTextureUnits();const ct=F.fog,_t=G.isMeshStandardMaterial?F.environment:null,Rt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:$r,Et=(G.isMeshStandardMaterial?Kt:jt).get(G.envMap||_t),Gt=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,qt=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Bt=!!z.morphAttributes.position,le=!!z.morphAttributes.normal,_e=!!z.morphAttributes.color;let He=zi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(He=_.toneMapping);const Pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ee=Pe!==void 0?Pe.length:0,zt=rt.get(G),Fe=p.state.lights;if(re===!0&&(Y===!0||S!==y)){const on=S===y&&G.id===E;ht.setState(G,S,on)}let fe=!1;G.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Fe.state.version||zt.outputColorSpace!==Rt||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Et||G.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==qt||zt.morphTargets!==Bt||zt.morphNormals!==le||zt.morphColors!==_e||zt.toneMapping!==He||zt.morphTargetsCount!==Ee)&&(fe=!0):(fe=!0,zt.__version=G.version);let yn=zt.currentProgram;fe===!0&&(yn=ns(G,F,O));let vr=!1,bn=!1,uo=!1;const Oe=yn.getUniforms(),In=zt.uniforms;if(j.useProgram(yn.program)&&(vr=!0,bn=!0,uo=!0),G.id!==E&&(E=G.id,bn=!0),vr||y!==S){j.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Oe.setValue(P,"projectionMatrix",S.projectionMatrix),Oe.setValue(P,"viewMatrix",S.matrixWorldInverse);const mn=Oe.map.cameraPosition;mn!==void 0&&mn.setValue(P,St.setFromMatrixPosition(S.matrixWorld)),J.logarithmicDepthBuffer&&Oe.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Oe.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,bn=!0,uo=!0)}if(O.isSkinnedMesh){Oe.setOptional(P,O,"bindMatrix"),Oe.setOptional(P,O,"bindMatrixInverse");const on=O.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Oe.setValue(P,"boneTexture",on.boneTexture,dt))}O.isBatchedMesh&&(Oe.setOptional(P,O,"batchingTexture"),Oe.setValue(P,"batchingTexture",O._matricesTexture,dt),Oe.setOptional(P,O,"batchingIdTexture"),Oe.setValue(P,"batchingIdTexture",O._indirectTexture,dt),Oe.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(P,"batchingColorTexture",O._colorsTexture,dt));const Un=z.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ot.update(O,z,yn),(bn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,Oe.setValue(P,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(In.envMap.value=Et,In.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(In.envMapIntensity.value=F.environmentIntensity),bn&&(Oe.setValue(P,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&rd(In,uo),ct&&G.fog===!0&&et.refreshFogUniforms(In,ct),et.refreshMaterialUniforms(In,G,U,$,p.state.transmissionRenderTarget[S.id]),Us.upload(P,mh(zt),In,dt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Us.upload(P,mh(zt),In,dt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Oe.setValue(P,"center",O.center),Oe.setValue(P,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(P,"normalMatrix",O.normalMatrix),Oe.setValue(P,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const on=G.uniformsGroups;for(let mn=0,xa=on.length;mn<xa;mn++){const Vi=on[mn];Qt.update(Vi,yn),Qt.bind(Vi,yn)}}return yn}function rd(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function od(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,F,z){const G=rt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),rt.get(S.texture).__webglTexture=F,rt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const z=rt.get(S);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const sd=P.createFramebuffer();this.setRenderTarget=function(S,F=0,z=0){C=S,T=F,A=z;let G=!0,O=null,ct=!1,_t=!1;if(S){const Et=rt.get(S);if(Et.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Et.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(Et.__hasExternalTextures)dt.rebindTextures(S,rt.get(S.texture).__webglTexture,rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Bt=S.depthTexture;if(Et.__boundDepthTexture!==Bt){if(Bt!==null&&rt.has(Bt)&&(S.width!==Bt.image.width||S.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}const Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(_t=!0);const qt=rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?O=qt[F][z]:O=qt[F],ct=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?O=rt.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[z]:O=qt,L.copy(S.viewport),k.copy(S.scissor),H=S.scissorTest}else L.copy(vt).multiplyScalar(U).floor(),k.copy(Vt).multiplyScalar(U).floor(),H=Zt;if(z!==0&&(O=sd),j.bindFramebuffer(P.FRAMEBUFFER,O)&&G&&j.drawBuffers(S,O),j.viewport(L),j.scissor(k),j.setScissorTest(H),ct){const Et=rt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,z)}else if(_t){const Et=F;for(let Gt=0;Gt<S.textures.length;Gt++){const qt=rt.get(S.textures[Gt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,z,Et)}}else if(S!==null&&z!==0){const Et=rt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Et.__webglTexture,z)}E=-1},this.readRenderTargetPixels=function(S,F,z,G,O,ct,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){j.bindFramebuffer(P.FRAMEBUFFER,Et);try{const Gt=S.textures[Rt],qt=Gt.format,Bt=Gt.type;if(!J.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-G&&z>=0&&z<=S.height-O&&(S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt),P.readPixels(F,z,G,O,Nt.convert(qt),Nt.convert(Bt),ct))}finally{const Gt=C!==null?rt.get(C).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,F,z,G,O,ct,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et)if(F>=0&&F<=S.width-G&&z>=0&&z<=S.height-O){j.bindFramebuffer(P.FRAMEBUFFER,Et);const Gt=S.textures[Rt],qt=Gt.format,Bt=Gt.type;if(!J.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ct.byteLength,P.STREAM_READ),S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Rt),P.readPixels(F,z,G,O,Nt.convert(qt),Nt.convert(Bt),0);const _e=C!==null?rt.get(C).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,_e);const He=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await pp(P,He,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ct),P.deleteBuffer(le),P.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,z=0){const G=Math.pow(2,-z),O=Math.floor(S.image.width*G),ct=Math.floor(S.image.height*G),_t=F!==null?F.x:0,Rt=F!==null?F.y:0;dt.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,_t,Rt,O,ct),j.unbindTexture()};const ad=P.createFramebuffer(),cd=P.createFramebuffer();this.copyTextureToTexture=function(S,F,z=null,G=null,O=0,ct=null){ct===null&&(O!==0?(ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=O,O=0):ct=0);let _t,Rt,Et,Gt,qt,Bt,le,_e,He;const Pe=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(z!==null)_t=z.max.x-z.min.x,Rt=z.max.y-z.min.y,Et=z.isBox3?z.max.z-z.min.z:1,Gt=z.min.x,qt=z.min.y,Bt=z.isBox3?z.min.z:0;else{const Un=Math.pow(2,-O);_t=Math.floor(Pe.width*Un),Rt=Math.floor(Pe.height*Un),S.isDataArrayTexture?Et=Pe.depth:S.isData3DTexture?Et=Math.floor(Pe.depth*Un):Et=1,Gt=0,qt=0,Bt=0}G!==null?(le=G.x,_e=G.y,He=G.z):(le=0,_e=0,He=0);const Ee=Nt.convert(F.format),zt=Nt.convert(F.type);let Fe;F.isData3DTexture?(dt.setTexture3D(F,0),Fe=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),Fe=P.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const fe=P.getParameter(P.UNPACK_ROW_LENGTH),yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),vr=P.getParameter(P.UNPACK_SKIP_PIXELS),bn=P.getParameter(P.UNPACK_SKIP_ROWS),uo=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt);const Oe=S.isDataArrayTexture||S.isData3DTexture,In=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Un=rt.get(S),on=rt.get(F),mn=rt.get(Un.__renderTarget),xa=rt.get(on.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,mn.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let Vi=0;Vi<Et;Vi++)Oe&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rt.get(S).__webglTexture,O,Bt+Vi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,ct,He+Vi)),P.blitFramebuffer(Gt,qt,_t,Rt,le,_e,_t,Rt,P.DEPTH_BUFFER_BIT,P.NEAREST);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||rt.has(S)){const Un=rt.get(S),on=rt.get(F);j.bindFramebuffer(P.READ_FRAMEBUFFER,ad),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,cd);for(let mn=0;mn<Et;mn++)Oe?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Un.__webglTexture,O,Bt+mn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Un.__webglTexture,O),In?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,on.__webglTexture,ct,He+mn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,on.__webglTexture,ct),O!==0?P.blitFramebuffer(Gt,qt,_t,Rt,le,_e,_t,Rt,P.COLOR_BUFFER_BIT,P.NEAREST):In?P.copyTexSubImage3D(Fe,ct,le,_e,He+mn,Gt,qt,_t,Rt):P.copyTexSubImage2D(Fe,ct,le,_e,Gt,qt,_t,Rt);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else In?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Fe,ct,le,_e,He,_t,Rt,Et,Ee,zt,Pe.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,ct,le,_e,He,_t,Rt,Et,Ee,Pe.data):P.texSubImage3D(Fe,ct,le,_e,He,_t,Rt,Et,Ee,zt,Pe):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ct,le,_e,_t,Rt,Ee,zt,Pe.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ct,le,_e,Pe.width,Pe.height,Ee,Pe.data):P.texSubImage2D(P.TEXTURE_2D,ct,le,_e,_t,Rt,Ee,zt,Pe);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,vr),P.pixelStorei(P.UNPACK_SKIP_ROWS,bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,uo),ct===0&&F.generateMipmaps&&P.generateMipmap(Fe),j.unbindTexture()},this.initRenderTarget=function(S){rt.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),j.unbindTexture()},this.resetState=function(){T=0,A=0,C=null,j.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const Df={body:2.04,step:2.8},Vl=(n,t=.1)=>Df.step+n+t,Go=(n,t=.1)=>Df.body+n+t,Mi=3.1,Vr=Vl(.27,.53),Gn=11.6,ze=12.4,On=(Gn+ze)/2,g_=46,hr=106,rr=50.5,vn=70,wu=15,x_=hr-On,Vo=1.2,gn=1/60,__=vn+Gn/2+5.5,If=rr-ze-On,$t=(n,t,e)=>Math.min(e,Math.max(t,n)),dn=(29.5**2+9**2)/18,je=-22;function Uf(n,t){const e=Math.acos(1-Math.abs(t)/(2*dn));return{start:n,offset:t,arc:e*dn,length:2*dn*Math.sin(e)}}const v_=Uf(0,-18),eo=Uf(je,5.45),Ye=125,Vn=208,Wl=24,Hi=151,Jo=14.6,Xl=39,Tu=20,Ns=18,ol=26,Au=je+eo.arc,Ys=je+eo.length,no=eo.length-2*eo.arc;function ee(n,t=!0,e=0){if(t==="main")return{x:eo.offset+e,z:n+no,yaw:0};if(t==="oil"&&n>Ye){const u=ee(Ye),f=ee(n-Ye,!0,e);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,o=0;const{start:s,offset:a,arc:c,length:l}=t==="three"?eo:v_,h=n-s;if(t&&h>0)if(h>=2*c)i=a,r=s+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/dn,d=Math.sign(a)*dn*(1-Math.cos(f)),x=dn*Math.sin(f);i=u?a-d:d,r=s+(u?l-x:x),o=Math.sign(a)*f}return{x:i+e*Math.cos(o),z:r-e*Math.sin(o),yaw:o}}function M_(n,t,e){const i=ee(n-e,t),r=ee(n+e,t);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const Fi=3.35,he=ee(vn).z,ur=vn+8.3,Kn=ee(ur).z,qr=ur+.5+Gn/2,Fs=-14.68,Br=n=>he+(n?13.6:-6.211),kn=-84,y_=36,b_=34,pe=n=>n.job==="collection"||n.job==="outbound",Fn=n=>n.coupled?On+ze/2+(n.paired?ze:0):Gn/2,ye=n=>({low:n.s-Gn/2,high:n.s+Fn(n)}),Za=n=>n.job==="shed"&&n.phase==="approach",Ru=n=>n.job==="shed"&&n.phase==="withdraw",Cu=n=>n.phase==="shove"||n.phase==="spot"&&n.heldRoad,S_=n=>n.job==="inbound"&&n.phase==="draw"||pe(n)&&n.phase==="withdraw",E_=n=>n.phase==="assemble"||n.phase==="stow"||n.job==="inbound"&&n.phase==="approach",Nf=[{code:"D",at:-67,route:!1,direction:1,offset:2.42,clear:n=>Za(n)&&ye(n).high<=-67},{code:"J3",at:je-4,route:!1,direction:1,offset:Go(.3,.36),clear:n=>(Za(n)||Cu(n)||E_(n))&&ye(n).high<=je-4},{code:"J",at:-3.9,route:!1,direction:1,offset:Go(.3,.36),clear:n=>(Za(n)||Cu(n))&&ye(n).high<=-3.9},{code:"T2",at:Tu,route:!1,direction:-1,offset:Mi,clear:n=>(Ru(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&ye(n).low>=Tu},{code:"T3",at:Ns,route:"three",direction:-1,offset:Mi+.055,clear:n=>S_(n)&&ye(n).low>=Ns||(n.phase==="arrival"||n.phase==="departure")&&n.exchangeDone&&n.electric-Jo/2>=Ns},{code:"W",at:ol,route:!0,direction:-1,offset:Vl(.3,.45),clear:n=>pe(n)&&n.phase==="draw"&&ye(n).low>=ol},{code:"S",at:-67,route:!1,direction:-1,offset:Mi,clear:n=>Ru(n)&&ye(n).low>=-67}];function w_(n){const t=ee(n.at,n.route,-n.direction*n.offset);return{...t,yaw:t.yaw+(n.direction>0?Math.PI:0)}}function sa(n="delivery"){const t=n==="collection"||n==="outbound",e=n==="inbound",i=n==="shed";return{job:n,s:e?-49:i?kn:t?86.5:26,car:e?204:i?b_:t?hr:g_,tail:e?204+ze:Hi,paired:e,tailBrake:n==="outbound",electric:e?204-(ze+Jo)/2:-173,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:e,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!e,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function T_(n,t){const e={...sa(n),...t};if(t.electricCoupled===void 0&&$n(e)&&(e.exchangeDone=Qe(e)&&e.timer>=21,e.electricCoupled=e.job==="inbound"?e.phase==="request"||e.phase==="arrival"&&!e.exchangeDone:e.phase==="done"||e.exchangeDone,(Qe(e)||e.job==="inbound"&&e.phase==="request")&&(e.handbrake=!e.electricCoupled)),t.shedDoors===void 0&&me(e)&&(e.phase!=="cold"||e.battery)&&(e.shedDoors=1),t.worksGate===void 0&&fr(e)){const i=ye(e).low<ur+.5&&ye(e).high>ur-.5;(e.heldRoad&&e.phase!=="protect"||i)&&(e.worksGate=1)}return e}const Ce=n=>n.job==="oil",aa=n=>Ce(n)?"T21":"B17",ql=n=>Math.abs(n.car-Vn)<=Vo,Ff=n=>Ce(n)&&["pump","withdraw","transfer","done"].includes(n.phase),Yl=n=>Ce(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),Kl=18;function Of(n){const t=Ce(n)?n.phase==="done"?Kl:n.phase==="transfer"?n.timer:0:0;return{time:t,hose:$t(Math.min((t-1.5)/1.5,(16.5-t)/1.5),0,1),tonnes:Wl*$t((t-3)/12,0,1)}}const me=n=>n.job==="shed",$n=n=>n.job==="inbound"||n.job==="outbound",Qe=n=>n.phase==="arrival"||n.phase==="departure",co=n=>n.job==="inbound"?["approach","draw","setting"].includes(n.phase):pe(n)&&["assemble","stow","withdraw","dispatch","departure","done"].includes(n.phase),Eo=n=>pe(n)||n.job==="inbound"&&!fr(n),fr=n=>me(n)?!1:pe(n)?!co(n):["shove","protect","spot","mill","withdraw","done"].includes(n.phase)||Yl(n),$o=n=>Ff(n)?"oil":co(n)?"three":fr(n),jl=n=>Qe(n)||n.job==="inbound"&&n.phase==="request"||n.job==="outbound"&&n.phase==="done"?"main":$o(n),sl=n=>n.paired?jl(n):!0,Pn=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,Ln=n=>n.phase==="fetch"?Math.abs(n.car+ze-n.tail)<1e-4:kf(n),A_=n=>Math.abs(n.tail-Hi)<=2.4,Jl=n=>n.phase==="mill"&&A_(n),ca=n=>ye(n).low-(Jo-Gn)>=Ns&&ye(n).high<=he-5.5-no,Me=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,Ks=n=>Math.abs(n.s+On-n.car)<1e-4,kf=n=>Math.abs(n.car+ze-rr)<1e-4,$l=n=>Math.abs(n.car-hr)<=Vo,Zo=n=>!n.gateMotion&&(n.phase!=="request"||me(n))&&(!me(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["arrival","dispatch","departure","line","throw","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),la=n=>n.car-ze/2>=32&&ye(n).high<=he-5.5,Bf=n=>ye(n).low>=kn-9.17&&ye(n).high<=kn+9.9,Bn=n=>pe(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,dr=n=>n.heldRoad&&(Bn(n)?ye(n).high<=vn-5.5:n.phase==="spot"&&ye(n).low>=vn+5.5&&ye(n).high<=Ye-1),js=n=>ye(n).low>=ur+.5,Qo=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function or(n,t=!1){return n.gateMotion?null:me(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&Bf(n)&&n.shedDoors===1?"closeShed":null:t&&n.phase==="returnGate"&&js(n)&&n.worksGate===0||n.phase==="protect"&&Qn(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Bn(n)?dr(n):Qo(n)&&js(n))?"closeWorks":null}function R_(n){const t=me(n),e=t?"shedDoors":"worksGate",i=n.gateMotion;n[e]=$t(n[e]+i*gn/(t?2.6:2.25),0,1),!(n[e]>0&&n[e]<1)&&(n.gateMotion=0,!(i>0)&&(t?(n.phase="done",n.timer=0):Ce(n)?n.phase="line":n.job==="inbound"&&(n.phase="mill")))}const Js=n=>pe(n)||n.job==="inbound"?je:0,Zl=n=>ye(n).high<=Js(n)-4&&ye(n).low>=-67,Ql=n=>ye(n).low>=0&&ye(n).high<=vn-5.5,zf=n=>Ce(n)?ye(n).high<=n.car-ze/2-10:me(n)?Bf(n):pe(n)?Zl(n):ye(n).high<=n.car-ze/2-3;function hn(n){switch(n.phase){case"stage":return y_;case"stow":return Xl-On;case"request":case"approach":return n.car-On;case"returnGate":return qr+3;case"neck":case"draw":case"setting":if(Bn(n)){const t=vn-8-Fn(n);return n.phase==="neck"?Math.max(t,ol+Gn/2+1):t}return Math.max(-59,Js(n)-10-Fn(n));case"protect":return pe(n)?qr+3:vn-13-Fn(n);case"shove":return vn-13-Fn(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(Ce(n)||n.paired)?qr+4:x_;case"assemble":return If;case"fetch":return n.tail-ze-On;case"mill":return Hi-ze-On;case"pump":return Vn-On;case"withdraw":return Ce(n)?Vn-27:me(n)?kn:pe(n)?je-13:87;default:return n.s}}function al(n){return me(n)&&n.phase==="withdraw"?n.s<kn?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>hn(n)+Vo?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&pe(n)?-1:1}function Pu(n){return dr(n)||Qo(n)&&js(n)||n.phase==="stage"&&la(n)||n.phase==="stow"&&ca(n)||n.phase==="draw"&&!n.heldRoad&&Zl(n)||n.phase==="shove"&&Ql(n)||n.phase==="spot"&&!n.heldRoad&&$l(n)||n.phase==="pump"&&ql(n)||Jl(n)||Pn(n)&&Ln(n)||n.phase==="withdraw"&&zf(n)}function C_(n){if(!Me(n)||n.parked||!n.running||n.air<1||n.gateMotion||me(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="request"&&n.job==="inbound"||n.phase==="dispatch")n.phase=n.phase==="dispatch"?"departure":"arrival",n.timer=0;else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(Qn(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&ye(n).high<=vn-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&Zl(n))n.phase="setting",n.timer=0;else return!1;return!0}function Hf(n){return!Me(n)||!Zo(n)?!1:(n.dir*=-1,!0)}function th(n,t){var e;return!Zo(n)||t>0&&((e=n.overrun)==null?void 0:e.direction)===n.dir?!1:(n.power=$t(Math.round(t),0,5),n.power&&(n.brake=0),!0)}function _i(n,t=1){var e;n.brake=((e=n.overrun)==null?void 0:e.direction)===n.dir?1:$t(t,0,1),n.brake&&(n.power=0)}function P_(n,t=!1){if(!Me(n)||n.gateMotion||n.overrun)return!1;const e=or(n,t),i=ua(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(e)n.gateMotion=e==="openShed"||e==="openWorks"?1:-1;else if(dr(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="line"&&Ce(n)&&!n.heldRoad&&n.car+ze/2<Ye)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&Ks(n))n.coupled?(n.handbrake=!1,n.phase=me(n)?"stage":n.job==="outbound"?"fetch":pe(n)?"returnGate":"draw"):n.coupled=!0;else if(Jl(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&Ln(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&Ql(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&la(n)||n.phase==="stow"&&ca(n)||n.phase==="spot"&&$l(n)&&!Ce(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&ql(n)||n.phase==="assemble"&&kf(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function cl(n){const t=Math.abs(n.s-hn(n));return Pn(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:$t(3+(t-6)*.61,3,wu):Zo(n)?n.phase==="withdraw"&&!pe(n)&&!me(n)?6:$t(2.5+(t-4)*.55,2.5,wu):0}function Gf(n){const t=Math.abs(n.v);return t*(n.coupled?.19:.12)+t*t/(n.paired&&n.coupled?2.08:n.coupled?2.74:3.36)}function L_(n){return n.gateMotion||me(n)&&!n.shedDoors||!Me(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")||n.signalling?!1:(_i(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function D_(n){if(!n.parked||!Me(n)||!me(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=n.pressure=0);else return!1;return!0}function ha(n){if(n.overrun||n.joined)return null;if(n.phase==="approach"&&!n.coupled)return{name:aa(n),gap:hn(n)-n.s};if(!n.coupled)return null;const t=ye(n).high;return Pn(n)?{name:n.phase==="fetch"?"G32":"T21",gap:hn(n)-n.s}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Hi)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-Vn)-Vo)}:Bn(n)?{name:"Road",gap:Math.max(0,t-vn+5.5)}:n.phase==="draw"?{name:Js(n)===je?"J3":"J",gap:Math.max(0,t-Js(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,hn(n)-n.s)}:n.phase==="spot"?n.paired||Ce(n)?{name:"Gate",gap:Math.max(0,qr-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-hr)-Vo)}:n.phase==="stow"?{name:"Track 3",gap:ca(n)?0:Math.abs(hn(n)-n.s)}:n.phase==="stage"?{name:"Track 2",gap:la(n)?0:Math.abs(hn(n)-n.s)}:null}function ll(n){if(!Pn(n)){const e=ha(n);return!e||e.gap<=1e-6?"stop":e.gap<=11+Gf(n)?"slow":"approach"}const t=hn(n)-n.s;return Ln(n)||t<=.35&&n.v>.15?"stop":t<=11?"slow":"approach"}function eh(n){return n.signalling?n.flag:ll(n)}function Vf(n,t){if(!n.signalling||!Pn(n)||t!=="stop"&&(Ln(n)||!Zo(n)))return!1;if(t==="stop")_i(n);else if(n.dir<0&&!Hf(n)||!th(n,t==="slow"?1:4))return!1;return n.flag=t,!0}const $s=n=>n.phase==="arrival"&&ee(n.tail+ze/2,"main").z>he-5.5,Wf=[10,6,5];function Qn(n,t=!1){return!(t?$s(n):n.heldRoad)||n.timer<2.8?!1:n.traffic.every((e,i)=>Math.abs(e-(t?5.45:-18))>4.8+Wf[i]/2)}const Qa=(ze+Jo)/2,Lu=n=>n.electricCoupled;function ua(n){return!Qe(n)||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function I_(n){const t=n.phase==="arrival",e=(t?Xl:n.car)-Qa;if(ua(n)&&(n.timer=19),n.timer<19){const i=t?204-Qa:-173,r=n.timer/19;n.electric=e+(i-e)*(1-r)**2}else n.timer<=23?n.electric=e:n.electric-=Math.min(16,(n.timer-23)*1.6)*gn;(t?n.timer<=23:n.timer>23)&&(n.car=n.electric+Qa,n.tail=n.car+ze),n.timer>23&&n.electric<-200&&(n.phase=t?"approach":"done",n.timer=0)}function U_(n){const t=Gn/2,e=-68+t,i=vn-5.5-Fn(n)+1,r=he-5.5+1-Fn(n)-(co(n)?no:0),o=kn-9.17+t,s=n.worksGate===1||n.gateMotion?__-1:qr,a=Ye+42-.4-Fn(n),c=n.car-On;switch(n.phase){case"request":return me(n)?[o,c]:[n.s,n.s];case"returnGate":return[s,a];case"neck":return[e,a];case"protect":return pe(n)?[s,a]:[e,ur-.5-Fn(n)];case"approach":return[me(n)?o:pe(n)?s:e,c];case"draw":return[e,pe(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?a:i:r];case"shove":return[e,i];case"spot":return[n.heldRoad?e:s,n.job==="inbound"&&!n.paired?n.tail-ze-On:Ye-1-Fn(n)];case"stage":case"stow":return[e,r];case"mill":return[s,a];case"assemble":return[e,If];case"fetch":return[s,hn(n)];case"pump":return[s,Vn+14.6-Fn(n)];case"withdraw":return[me(n)?o:pe(n)?e:Ce(n)?Ye+t:s,c];default:return[n.s,n.s]}}function Du(n,t,e){const i=Math.abs(t)*3.6;e||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function N_(n,t){const e=n.dir,i=e>0?ye(n).high:ye(n).low,r=h=>e*(h-i)>=-1e-8&&e*(t-n.s+i-h)>1e-8,o=$o(n);for(const h of Nf)if(!(h.direction!==e||!r(h.at))&&!(h.at>0&&o!==h.route)&&!(h.code==="J"&&o==="three")&&!h.clear(n))return{at:h.at,reason:"Passed "+h.code+" at red",points:30,space:3.5};const s=fr(n),c=(s?vn:he-(co(n)?no:0))-e*5.5;if(r(c)&&(!s||!Qn(n)))return{at:c,reason:"Entered an unprotected crossing",points:40,space:1};const l=ur-e*.5;return s&&n.worksGate<1&&r(l)?{at:l,reason:"Hit the closed works gate",points:50,space:0}:null}function F_(n){n.phase!=="done"&&(n.phase!=="request"||me(n))&&(n.elapsed+=gn),n.timer+=gn;const t=[7.2,-8.5,7.2];for(let d=0;d<3;d++){const x=t[d],g=n.traffic[d],m=(g-($s(n)?5.45:-18))*Math.sign(x)+Wf[d]/2;if(d!==1&&n.traffic[d===0?2:0]-g>0&&n.traffic[d===0?2:0]-g<10||(n.heldRoad||$s(n))&&m<-5.8&&m>-7)continue;const w=g+gn*x;n.traffic[d]=w>96?-102:w<-104?89:w}if(n.phase==="done")return;if(Qe(n)){I_(n);return}n.job==="inbound"&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+gn)),n.gateMotion&&R_(n);const e=pe(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase="pump"),n.phase==="transfer"){n.timer>=Kl&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=n.job==="outbound"?"stow":e?"assemble":"shove"),n.phase==="protect"&&Qn(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-gn),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+gn/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+gn*.46)),!n.overrun&&zf(n)&&Me(n))){n.phase=Ce(n)?"transfer":me(n)?"shutdown":n.job==="outbound"?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flag!=="stop"&&Pn(n)){const d=n.flag==="slow"?2.35:12;n.v*3.6>d+.13?_i(n,n.flag==="slow"?.78:.25):n.v*3.6<d-.09?th(n,n.flag==="slow"?1:4):(n.power=0,_i(n,0))}n.pressure+=(n.brake*n.air-n.pressure)*(n.coupled?.095:.14);const i=n.coupled&&n.paired,r=Math.abs(n.v),o=n.power===1?.165/(1+r*2.1):.31*(n.power-1),s=Zo(n)&&n.power?o*(n.power===1?1:i?.53:n.coupled?.71:1):0,a=.049+.009*r+.008*r*r+n.pressure*(i?1.02:n.coupled?1.34:1.65),c=Math.max(0,r+(s-a)*gn);n.v=c===0?0:c*n.dir;const[l,h]=U_(n),u=n.s+n.v*gn,f=n.v&&!n.overrun?N_(n,u):null;if(n.s=u,f){const d=f.at-(n.dir>0?Fn(n):-Gn/2);n.overrun={direction:n.dir,limit:d,space:f.space},n.incident=f.reason,n.violations++,n.penalty+=f.points,Du(n,n.v,!1),_i(n)}if(n.overrun&&n.overrun.direction===n.dir){const d=$t(n.overrun.limit+n.dir*n.overrun.space,l,h);(n.s-d)*n.dir>=0&&(n.s=d,n.v=0)}else if(n.s<l-1e-8||n.s>h+1e-8){const d=n.dir===1&&(n.phase==="approach"||Pn(n)||n.phase==="withdraw");Du(n,n.v,d),n.s=$t(n.s,l,h),n.v=0,_i(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+On),n.paired&&(n.tail=n.car+ze),n.signalling&&Ln(n)&&(n.flag="stop")}const We=.752,Zs=6,Xf=.18,Yr=.076,Ui=[{start:0,side:-1,route:!0,name:"J"},{start:je,side:1,route:"three",name:"J3"}],hl={...Ui[0],name:"I1"},io=Math.sqrt(4*dn*We),Oi=n=>n?dn*Math.asin(io/(dn+We)):io;function O_(n,t){if(t.name==="I1")return n.phase==="throw"?$t(n.timer/1.6,0,1):Number(Ff(n));const e=n.phase==="setting",i=$t((n.timer-.38)/1.42,0,1);return t.route==="three"?n.phase==="dispatch"||n.phase==="departure"||n.job==="outbound"&&n.phase==="done"?0:e?pe(n)?i:n.job==="inbound"?1-i:0:Number(co(n)):e?pe(n)?1-i:i:Number(fr(n))}function Iu(n,t,e,i){const r=t?-n.side:n.side,o=ee(n.start+e,t&&n.route,r*We),s=Yr*(.145+.855*$t(e/3.6,0,1)),a=t?1-i:i,c=ee(n.start+e,n.route,r*We).x,h=Math.max(0,(Yr+s)/2-Math.abs(c-r*We))+Xf*a*(1-e/Zs)**2;return{x:o.x-r*h,z:o.z,width:s}}const qf=-1.2,zr=1.45,Uu=(n,t)=>n?dn*Math.asin((io+t)/(dn+We)):io+t,tc=n=>dn-Math.sqrt((dn+We)**2-(io+n)**2);function k_(){const n=Yr/2,t=.144,e=l=>Math.sqrt((dn+We)**2-(dn-l)**2)-io,i=e(We-t),r=e(We+Yr),o=[qf,i,0,.48,.94,zr],s=[-1,1].map(l=>{const h=u=>o.map(f=>{const d=tc(f),x=l===1?Math.max(We,d+t):Math.min(d,We-t),g=Math.max(0,f-.94)*.22;return[x+l*g+u,f]});return[...h(-n),...h(n).reverse()]}),a=e(We-Yr+.018),c=[[We-n,a],[We-n,zr],[We+n,zr],[We+n,r]];for(const l of[.75,1.1,zr])c.push([tc(l)-n,l]);for(const l of[zr,1.1,.75,r,a])c.push([tc(l)+n,l]);return[...s,c]}const Rs=Math.PI,Yn=(n,t,e)=>new I(n,t,e);function nh(n){if(n.gateMotion||n.overrun)return null;if(Qe(n))return ua(n);const t=or(n);return t||(n.phase==="line"?"points":n.phase==="pump"&&ql(n)?n.handbrake?"split":"secure":dr(n)?"reopen":n.phase==="fetch"&&Ln(n)?n.paired?"releaseTail":"join":Jl(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&ca(n)||n.phase==="stage"&&la(n)?n.handbrake?"split":"secure":n.phase==="approach"&&Ks(n)?n.coupled?"release":"couple":n.phase==="shove"&&Ql(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&Ln(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&$l(n)?n.handbrake?"split":"secure":null)}const Nr=.738,B_=1.12,z_=2.02,sn=n=>n*n*(3-2*n),qe=(n,t,e,i)=>Yn(t,e,i).applyQuaternion(n.quaternion).add(n.position),Ve=1.84,ec=Yn(-8.7,Ve,8),wo=Yn(0,1,0),Nu=(n,t)=>new mr().setFromRotationMatrix(new Se().lookAt(n,t,wo));function H_(n){const t=Math.abs(n.v);if(!t)return 0;const e=$o(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=a=>{const c=Math.abs(i-a);if(c>4.6)return 0;const l=(c-2.93)/.41;return(1-2*l*l)*Math.exp(-l*l)};let s=o(je)+o(je+Oi(e==="three"));return e==="three"?s+=o(Ys-no)+o(Ys-no-Oi(!0)):s+=o(0)+o(Oi(!!e)),(e===!0||e==="oil")&&(s+=o(Ye)+o(Ye+Oi(e==="oil"))),r*.0015*Math.min(2,(t/4.2)**2)+s*.0032*Math.min(1.5,t/3)}class G_{constructor(t,e,i,r,o,s){Yt(this,"seated",!1);Yt(this,"outside",!1);Yt(this,"pos",ec.clone());Yt(this,"yaw",0);Yt(this,"pitch",0);Yt(this,"fov",65);Yt(this,"isFlagman",!1);Yt(this,"tailStep",!1);Yt(this,"orbit",0);Yt(this,"elevation",0);Yt(this,"zoom",1);Yt(this,"headX",Nr);Yt(this,"stance",0);Yt(this,"hold",0);Yt(this,"inspect",!1);Yt(this,"lift",0);Yt(this,"points",!1);Yt(this,"crossing",!1);Yt(this,"buffers",!1);Yt(this,"doorTravel",3);Yt(this,"boarding",!1);Yt(this,"path",[]);Yt(this,"stage",0);Yt(this,"from",ec.clone());Yt(this,"rot",new mr);Yt(this,"previousFov",65);Yt(this,"age",0);Yt(this,"facingRear",!1);this.camera=t,this.engine=e,this.wagon=i,this.tank=r,this.electric=s,o.job==="inbound"?(this.pos.set(2.54,Ve,-36),this.look(this.pos,qe(this.engine,0,2.09,2.22))):me(o)?(this.pos.set(-2.48,Ve,kn+6.15),this.look(this.pos,Yn(-1.41,1.97,kn+10.52)),this.fov=67):pe(o)?(this.pos.set(-14.99,Ve,he+22),this.look(this.pos,qe(this.engine,.45,2.21,2.25)),this.fov=63):this.look(ec,qe(this.engine,.25,1.948,1.9))}get stepCar(){return this.tailStep?this.tank:this.wagon}get doorOpen(){const t=this.doorTravel;return this.boarding?sn($t((t-.55)*2,0,1))*sn($t((2.34-t)*2.9,0,1)):sn($t(t*6,0,1))*sn($t((.97-t)*2.9,0,1))}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(t,e){const i=new Hn().setFromQuaternion(Nu(t,e),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(t,e,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:t,rotation:Nu(t,e),fov:i,time:r}),this.pos.copy(t),this.look(t,e),this.fov=i}side(t){return this.isFlagman||t.job==="inbound"||fr(t)||co(t)?1:-1}workHere(t){if(!this.isFlagman&&t.phase==="returnGate"&&!t.overrun&&this.near("openWorks",t)){const e=or(t,!0);if(e)return e}return nh(t)}destinationNow(t){const e=this.workHere(t);return!this.isFlagman&&t.phase==="returnGate"&&t.s>100&&this.pos.z>=this.destination("ladder",t).z-1.4?"ladder":this.nextStop(e??"ladder",t)}nextStop(t,e){const i=this.pos.z;return pe(e)&&(e.phase==="draw"||e.phase==="neck")&&e.s<6&&(t==="closeWorks"&&i<18.8||t==="ladder"&&i>21.2)?"bend":Qn(e)&&(t==="ladder"&&e.phase==="spot"&&i>he-6.8&&this.destination("ladder",e).z<he-7||t==="closeWorks"&&pe(e)&&i<he-9.2)?"path":t}destination(t,e){if(t==="bend")return Yn(2.56,Ve,20);if(t==="path")return Yn(-15.66,Ve,he-8);const i=this.side(e);if(t==="points")return Yn(-18+Vr-.71,Ve,ee(Ye).z-.42);if(t==="ladder")return qe(this.engine,i*2.56,Ve,Fi);if(t==="openShed"||t==="closeShed")return Yn(-2.36,Ve,kn+9.16);if(t==="openWorks"||t==="closeWorks"){const o=pe(e)===(t==="openWorks");return Yn(-15.38,Ve,Kn+(o?1:-1)*1.57)}if(t==="holdRoad"||t==="reopen"){const o=pe(e)!==(t==="reopen");return Yn(-15.54,Ve,Br(o)+(o?1:-1)*1.72)}if(t==="secureTail"||t==="releaseTail")return qe(this.tank,i*2.48,Ve,-4.69);const r=t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69;return qe(this.wagon,i*2.48,Ve,r)}distance(t,e){const i=this.destination(t,e);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(t,e){return!this.seated&&!this.busy&&this.distance(t,e)<(t==="ladder"?1.37:1.12)}face(t,e){this.outside=!1,this.inspect=!1;const i=this.destination(t,e);if(this.near(t,e)){if(t==="path"||t==="bend")return;t==="openShed"||t==="closeShed"?i.set(-2.49,1.43,kn+10):t==="openWorks"||t==="closeWorks"?i.set(-14.65,1.32,Kn):t==="holdRoad"||t==="reopen"?i.set(Fs,1.238,Br(pe(e)!==(t==="reopen"))):t==="points"?i.set(-18+Vr,.85,ee(Ye).z+1.05):t==="ladder"?i.copy(qe(this.engine,this.side(e)*1.44,1.63,Fi)):(this.inspect=t==="splitTail"||t==="join"||t==="split"||t==="couple",i.copy(qe(t==="secureTail"||t==="releaseTail"?this.tank:this.wagon,this.side(e)*(this.inspect?0:1.55),1.04,t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(wo,.32):this.pos,i)}operate(t){const e=this.workHere(t);return!!e&&(!Qe(t)||this.isFlagman)&&!(this.isFlagman&&!Bn(t)&&(or(t)||e==="holdRoad"||e==="reopen"||e==="points"))&&!this.external&&this.near(e,t)&&P_(t,e==="openWorks")}board(t,e=!1){if(!e&&(t.gateMotion||or(t)&&me(t)||this.isFlagman||!this.near("ladder",t)||this.external||!Me(t)))return;const i=this.side(t),r=this.engine,o=(s,a,c=Fi)=>qe(r,s*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=Nr,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(t.phase)&&al(t)===1,!e){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,Ve),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const s=qe(r,Nr,3.49,3.087);this.enqueue(s,qe(r,Nr,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?Rs:0,this.pitch=this.facingRear?-.084:-.243}canLeave(t){const e=this.destination("ladder",t);return Me(t)&&t.phase!=="transfer"&&!Qe(t)&&t.phase!=="setting"&&Math.abs(e.z-he)>5.66&&(Math.abs(e.x-Fs)>.58||Math.abs(e.z-Br(!0))>.48&&Math.abs(e.z-Br(!1))>.48)}leave(t){if(!this.seated||this.busy||!this.canLeave(t))return;const e=this.side(t),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,t,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,s,a=Fi)=>qe(i,o*e,s,a);(Math.abs(this.headX)>1.25||e*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=Nr,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",t),r(1.407,1.26),65,.637)}descendStep(){const t=this.pos.clone(),e=qe(this.stepCar,0,1.04,6.2);this.enqueue(t,e,67,.52),this.look(t.clone().addScaledVector(wo,.32),e)}shift(t,e=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.stance=t===0?0:t*(e||this.stance*t>0?2:1),t===0&&(this.yaw=0,this.pitch=-.243)}viewSide(t){return this.rear?-t:t}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){if(this.outside=!1,!this.rear){this.yaw=Rs-.156,this.pitch=-.289;return}this.look(qe(this.stepCar,1.99,2.194,5.397),qe(this.engine,1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:Rs,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(t,e){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=t*.006,this.elevation=$t(this.elevation+e*.005,-1.11,1.11)):(this.yaw-=t*.0047,this.pitch=$t(this.pitch-e*.0047,-1.34,1.29)))}update(t,e,i){this.doorTravel+=t;const r=this.camera,o=h=>Number(i.has(h)),s=o("ArrowRight")-o("ArrowLeft"),a=o("ArrowDown")-o("ArrowUp");(s||a)&&this.drag(s*375*t,a*315*t);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=t;const u=sn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(e.signalling&&!this.outside)r.position.copy(qe(this.stepCar,1.99,2.194,5.397)),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=e.coupled&&this.rear,f=u?e.paired?this.tank:this.wagon:this.engine,d=Math.sign(this.headX)||1,x=h*(u?6.2:5.8);r.position.copy(qe(f,d*2.11,2.38,x-h*.59)),r.lookAt(qe(f,.24*d,.94,x+h*.32)),c=69}else if(this.points&&Yl(e)){const h=ee(Ye),u=h.z+(this.crossing?Oi(!1):0),f=h.x-(this.crossing?.752:0);r.position.set(f+(this.crossing?0:1.56),3.5,u-(this.crossing?2.24:3.21)),r.lookAt(f,0,u+(this.crossing?0:1.38)),c=this.crossing?46:52}else if(this.crossing){const h=(Eo(e)?je:0)+Oi(!1),u=Eo(e)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=Eo(e)?je:0;r.position.set(Eo(e)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&Qe(e)){const h=ee(e.electric,"main").z,u=this.zoom*25.5,f=e.job==="inbound"?1-sn($t((e.timer-21)/4,0,1)):sn($t((e.timer-16)/6,0,1)),d=$t(h+f*4,-136,166),x=sn($t(Math.max((d-51)/31,(-d-22)/26),0,1)),g=this.orbit+(e.phase==="departure"?-.56+.26*x:-2.586-.26*x);r.position.set(5.45+Math.sin(g)*u,5.34+x*8+this.elevation*5,d+Math.cos(g)*u),r.lookAt(5.45,2.5,d),c=37+5*x}else if(this.outside&&e.job==="inbound"&&(e.phase==="mill"&&e.tail>=Hi-12||e.millTime>0&&e.millTime<15)){const h=this.orbit-.75,u=16*this.zoom,f=this.tank.position;r.position.set(f.x+Math.sin(h)*u,7.6+this.elevation*5,f.z+Math.cos(h)*u),r.lookAt(f.x+1.36,2.73,f.z),c=51}else if(this.outside&&Ce(e)&&(e.phase==="transfer"||e.phase==="done")){const h=ee(Vn,"oil"),u=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*u,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*u),r.lookAt(h.x+2.88,1.87,h.z+.29),c=57}else if(this.outside&&e.phase==="done"&&(e.job==="delivery"||e.job==="inbound")){const h=ee(e.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&me(e)&&this.engine.position.z<-69){const h=$t(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(e.phase==="done"&&e.job!=="outbound"?this.wagon:this.engine).position.clone();e.phase==="done"&&e.job!=="outbound"&&h.lerp(this.tank.position,.5),e.coupled&&h.lerp(e.paired?this.tank.position:this.wagon.position,.48);const u=e.phase==="fetch"?sn($t((e.s-96)/29,0,1)):e.phase==="assemble"?sn($t((e.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=fr(e)?sn($t((h.z+26)/36,0,1)):0,d=sn($t((h.z-56)/30,0,1)),x=this.orbit-1.19-2.84*f+.61*d-.18*u,g=$t(.356+.284*f+.352*d+.09*u+.32*Math.sin(f*Rs)+this.elevation,.052,1.47),m=(e.phase==="done"?24:e.coupled?(e.paired?30:20.45)+f*5.2+d*2.6+7.5*u:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),p=m*Math.cos(g);r.position.set(h.x+p*Math.sin(x),h.y+m*Math.sin(g),h.z+p*Math.cos(x)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(o("KeyD")-o("KeyA"));this.hold=h?this.hold+t:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?Nr:Math.sign(this.stance)*(Math.abs(this.stance)===1?B_:z_);this.headX+=$t((u-this.headX)*(1-Math.exp(-12*t)),-t*5.4,t*5.4);const f=sn($t((Math.abs(this.headX)-.8)/.5,0,1)),d=sn($t((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(qe(this.engine,this.headX,3.49-d*.29+H_(e),3.087+f*.29)),r.rotation.set(this.pitch-d*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=d*8}else{const h=o("KeyW")-o("KeyS"),u=o("KeyD")-o("KeyA");if((h||u)&&!e.gateMotion){this.inspect=!1,this.age+=t;const f=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,d=Yn(u,0,-h).applyAxisAngle(wo,this.yaw).normalize().multiplyScalar(t*f),x=Math.max(1,Math.ceil(d.length()/.14));for(let g=0;g<x;g++)for(const m of["x","z"]){const p=this.pos.clone();p[m]+=d[m]/x,this.walkable(p,e)&&(this.pos[m]=p[m])}this.pos.y=Ve+.032*Math.sin(this.age*12)}this.lift+=$t((this.inspect?1:0)-this.lift,-t*4,t*4),r.position.copy(this.pos),r.position.y+=sn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(t,e){if(Math.abs(t.z-he)<4.74&&(!Qn(e)||Math.abs(t.x+18)>3.64)||t.x>9.1||t.x<(t.z>122?-39.5:-22.42)||t.distanceTo(this.engine.position)>138||Math.abs(t.z-Kn-.06)<.6&&t.x<-3.7&&(Math.abs(t.x+18)>3.05||e.worksGate<1)||Math.abs(t.z-kn-10.63)<.36&&Math.abs(t.x)<5&&(Math.abs(t.x)>2.15||e.shedDoors<1)||t.z<-95.4||t.z<-73.5&&Math.abs(t.x)>3.02&&Math.abs(t.x)<3.91||t.z<-11.8&&t.x<-10.25||t.z>82&&t.z<122&&t.x<-19.71||t.z>80&&t.x>-14.36&&t.x<-6.67||t.z>180&&(t.x<-38.3||t.x>-32.67&&t.x<-18.85))return!1;for(const i of[!1,!0])if(Math.abs(t.x-Fs)<.57&&Math.abs(t.z-Br(i))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(i=>{if(!i||!i.visible)return!1;const r=t.clone().sub(i.position).applyAxisAngle(wo,-i.rotation.y);return Math.abs(r.x)<1.82&&Math.abs(r.z)<(i===this.electric?7.56:i===this.engine?6:6.46)})}}function xn(n){if(n.overrun)return null;const t=nh(n);return Bn(n)&&dr(n)&&Me(n)||t&&!or(n)&&t!=="holdRoad"&&t!=="reopen"&&t!=="points"&&Me(n)?t:null}const Wo=n=>n.coupled&&!!ha(n),V_={approach:"Approach",slow:"Slow",stop:"Stop"};class Yf{constructor(t,e){Yt(this,"manual",!1);Yt(this,"auto",!1);Yt(this,"deployed",!0);Yt(this,"working",0);Yt(this,"walking",!1);Yt(this,"initialized",!1);Yt(this,"returning",!1);Yt(this,"climb",0);Yt(this,"facing",0);this.person=t,t.fov=67,t.isFlagman=!0,e&&this.init(e)}watch(t,e){const i=t.signalling?this.person.yaw:(t.v||t.dir)>0?Math.PI-.14:-.07,r=Math.atan2(Math.sin(i-this.facing),Math.cos(i-this.facing));this.facing+=Math.sign(r)*Math.min(Math.abs(r),e*6.5)}init(t){if(this.initialized)return;const e=this.person;this.initialized=!0,this.watch(t,1),t.job==="inbound"&&["request","arrival"].includes(t.phase)?e.pos.set(7.93,Ve,ee(Xl,"main").z-5):t.coupled&&!t.joined&&t.phase!=="approach"?(this.deployed=!1,e.tailStep=t.paired,this.climb=1,e.pos.copy(this.step())):e.pos.copy(e.destination("couple",t)),e.yaw=Math.PI/2}showingFlag(t){return this.deployed?t.phase==="approach"&&!!ha(t)&&!this.occupied&&!this.walking&&this.person.near("couple",t):Wo(t)}step(){const t=this.person;return t.pos.clone().set(1.835,Ve,5.205).applyQuaternion(t.stepCar.quaternion).add(t.stepCar.position)}pathTo(t){const e=this.person.pos;return e.z>he-7.9&&t.z<he-9.2?e.clone().set(-15.66,Ve,he-8):e.z>20.1&&t.z<18.8&&e.x<2.4?e.clone().set(2.56,Ve,20):t}walkTo(t,e){const i=this.person,r=t.sub(i.pos);r.y=0;const o=r.length();return o<.04?!0:(this.walking=!0,i.yaw=Math.atan2(-r.x,-r.z),i.pos.addScaledVector(r.normalize(),Math.min(e*2.35,o)),!1)}get occupied(){return this.manual||this.auto}view(t,e){return e.signalling||this.manual?this.person:t}available(t,e=!0){return this.occupied||t.signalling||!!xn(t)||e&&Pn(t)&&!t.joined&&!t.parked&&!this.deployed}deploy(t){const e=xn(t);if(!e)return;const i=this.person;this.init(t),this.deployed||(this.deployed=!0,i.pos.set(2.391,Ve,5.86).applyQuaternion(i.stepCar.quaternion).add(i.stepCar.position)),i.outside=!1,i.face(i.nextStop(e,t),t),this.working=0,this.walking=!1}swap(t,e=!1){if(this.init(t),this.auto||!this.available(t))return!1;if(this.manual)return this.manual=!1,this.returning=this.needsStep(t),!0;if(t.signalling)return t.signalling=!1,!0;if(!e&&!this.deployed&&Bn(t)&&xn(t))return t.signalling=!0,this.person.yaw=Math.PI-.2,this.person.pitch=-.27,this.person.outside=!1,!0;if(xn(t))this.deploy(t),this.manual=!0;else if(Pn(t)&&!this.deployed){t.signalling=!0,this.person.pitch=-.289,this.person.yaw=(t.v||t.dir)<0?-.156:Math.PI-.156,this.person.outside=!1;const i=t.brake||t.dir<0||!t.power?"stop":eh({...t,signalling:!1});Vf(t,i)}else return!1;return!0}stepDown(t){if(!t.signalling||!xn(t))return!1;t.signalling=!1;const e=this.person.outside;return this.swap(t,!0)?(e||this.person.descendStep(),!0):!1}assign(t){return!xn(t)||this.auto?!1:(this.manual=t.signalling=!1,this.auto=!0,this.deploy(t),!0)}needsStep(t){return this.deployed&&!this.occupied&&t.coupled&&!xn(t)&&!t.gateMotion&&!t.joined&&t.phase!=="approach"&&Me(t)}update(t,e){this.walking=!1,this.init(t);const i=xn(t),r=this.person;if(this.returning=!1,!this.deployed)if(this.watch(t,e),r.pos.copy(this.step()),!t.coupled&&t.phase==="withdraw"||t.coupled&&t.paired!==r.tailStep)this.deployed=!0,r.yaw=Math.PI/2;else return!1;if(!this.occupied&&t.phase==="approach"&&!t.coupled)return this.walkTo(r.destination("couple",t),e)&&(r.yaw=r.wagon.rotation.y),!1;const o=this.needsStep(t);if(!this.auto&&!this.manual&&!o&&this.climb===0&&!t.coupled&&t.phase==="withdraw")return t.job==="outbound"&&this.walkTo(r.destination("couple",t),e),!1;if(this.climb>0&&(!o||r.tailStep!==t.paired)&&(this.climb=Math.max(0,this.climb-e*2),this.auto||o))return this.returning=o,!1;if(!this.occupied){if(!t.coupled&&t.phase==="withdraw"&&!t.joined&&r.distance("join",t)<1.9&&this.walkTo(r.destination("join",t),e),o){this.returning=!0,r.tailStep=t.paired;const c=this.step(),l=c.clone();l.x+=.61*Math.cos(r.stepCar.rotation.y),l.z-=.61*Math.sin(r.stepCar.rotation.y);const h=Bn(t)||t.phase==="draw"&&t.job!=="inbound"?this.pathTo(l):l;(this.climb>0||this.walkTo(h.clone(),e)&&h===l)&&(this.climb=Math.min(1,this.climb+e*2),r.pos.lerpVectors(l,c,this.climb),this.climb>=1&&(this.watch(t,1),this.returning=!1,this.deployed=!1,r.pos.copy(c)))}return!1}if(!this.auto||t.gateMotion)return!1;if(!i)return this.auto=!1,!1;const s=r.nextStop(i,t);if(!this.walkTo(r.destination(s,t),e)||i!==s||(r.face(i,t),this.working+=e,this.working<1.32))return!1;this.working=0;const a=r.operate(t);return this.auto=a&&(!!xn(t)||!!t.gateMotion),this.returning=a&&this.needsStep(t),a}save(){const t=this.person;return{tailStep:t.tailStep,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:t.pos.toArray(),yaw:t.yaw,pitch:t.pitch}}restore(t){var e;!t||((e=t.pos)==null?void 0:e.length)!==3||![...t.pos,t.yaw,t.pitch].every(Number.isFinite)||t.climb===void 0&&!t.manual&&!t.auto||(this.initialized=!0,Number.isFinite(t.facing)&&(this.facing=t.facing),this.person.tailStep=t.tailStep??this.person.tailStep,this.climb=t.climb??0,this.returning=!!t.returning,this.person.pos.fromArray(t.pos),this.person.yaw=t.yaw,this.person.pitch=t.pitch,this.manual=!!t.manual,this.auto=!!t.auto,this.deployed=!!t.deployed)}}function W_(n,t){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(t*3.7),y:-.305,tilt:-.38};const e=t*3.95;return{x:.38+.238*Math.cos(e),y:.238*Math.sin(e),tilt:0}}const X_=`# Yard rulebook

Edition 5 · Orders 07–12. These rules apply only to this fictional game yard.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. An arrow points to the track the head governs. Any left-side exception must have an arrow.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. Check the route before moving.

J and J3 guard the points from the neck. Coming back, use T2 on track 2, T3 on track 3 and W on the works lead. From the industries, ignore T2 even when you can see its white light. D faces departures from the shed. S guards entry to the shed.

Place each signal on its own approach, clear of the switch and visible before the first shared rails. Never put a head where two routes could claim it. Use a track arrow between adjacent lines.

## Points and stopping

Vertical white bar means straight. Horizontal means diverging. A turning bar means wait. V cycles through the blades, crossing nose and cab. The station sets both ends of the crossover to track 3.

Keep the leading buffers short of a closed route. To reverse, draw the last wagon clear of the points and stop before S. Call with R. Clear J in 07 and 10, or J3 in 08, 11 and 12. A longer train needs more room. The distance prompt suggests a stopping place.

W marks the warehouse door, L the oil pump and F the timber crane. B17, T21 and G32 identify wagons. A floating gold arrow marks a walking destination. Q faces it.

## Speed and scoring

The 15 board gives the yard speed in km/h. Guide shows a suggested speed for the move. You control the throttle and brakes. A change in the guide speed does not slow the train.

Use W and S to change power. Notch 1 gives a crawl. Drag the red lever or use [ and ] to change braking by 20 percentage points. Space applies full brake. W releases the service brake and adds power. A heavier cut takes longer to stop. Use X to reverse at rest.

Each job starts at 100. Passing a red movement signal costs 30 points. Entering an unprotected crossing costs 40. Hitting the shut works gate costs 50. The leading buffers count, even at a crawl. After an emergency stop press X, ease back clear with W, brake and correct the route.

Buffer contact or a forced stop above 3 km/h also costs two points for each excess km/h, with the total rounded up. Speed alone costs nothing. Press O at the end for incidents and score.

## Road crossing and works gate

The red-edged cross marks the road. Flashing red lamps stop road traffic. Dark lamps release it. The station controls the separate crossing on the electric line.

Look for the white X below the rail lights. Upper red means stop while the road is open or clearing. Lower green means traffic is held and the crossing is clear. Check the gate and your route separately.

Stop short and climb down. On the way out you can walk to the cabinet straight away or board and draw up short of the gate first. Press E at the approach cabinet marked W. Wait for green, then walk to the yellow handwheel on the gatepost. Press E once to open both leaves. From the works side you can also open the gate first. The road stays open until you use the cabinet. Check for green before crossing. In 08 and 12 call for the neck with R before passing signal W.

Entering the works in 07, 10 and 11, stop once the last buffer clears the road. Press E at the far cabinet to release traffic. If the diesel still straddles the gate, move it clear. Press E at the wheel to shut the gate.

Leaving in 08 and 12, stop with the last wagon clear of the road. Keep traffic stopped. Press T to switch to the signaller on the last wagon and E to climb down. Walk back across the road and press E at the wheel to shut the gate. Return to the station-side cabinet and press E to release traffic. T returns to the driver. You can also press K from the cab to assign both tasks, or do them as driver.

## One flag, three signals

One yellow flag carries all three commands. Circle it to approach. Sweep it sideways below shoulder height to slow. Hold it still above your head to stop.

On the first approach, watch for the flag beside the standing wagon. Once coupled, the signaller rides the wagon farthest from the diesel and faces the direction of travel. From the cab press F and hold A to look back. Read the destination beside the flag. Stop at F, W or L means the load is in position. On a pull out, Stop at Road means the last buffers are clear. After reopening the road watch for Stop at J3. A flag grants no route authority.

On the push to T21 in 08 or G32 in 12 press T to signal from B17. Send W for approach, S for slow or Space for stop. F looks between driver and buffers. Use E to step down at contact.

Stop with at least 50% brake for ground work. For wagon work, press E to leave the cab yourself, T to work as the flagman or K to send him. Work within reach. Couple before releasing a brake. Secure before detaching. T returns control to the driver. Give the flagman time to walk back to the step.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

P toggles the diesel handbrake when stopped. In 09 walk to the yellow chain beside the doors and press E to open them. Board and press Y for the battery and again for the starter. Wait for air, then release P. Move B17 into the staging area on track 2. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate. Climb down and press E at the chain to close the shed.

## Oil depot L

In 10 take T21 from track 2 via the neck. Open the works gate and cross. Stop clear of the gate and short of I1. Release traffic, close the gate, then walk to the I1 lever and press E. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Through freight and timber yard F

At either electric handover, the electric waits for the signaller. Press K to assign the work or T to take over. Walk to each fitting and press E. T returns you to the cab.

In 11 board the diesel and call with R. Use C to watch track 3. Set B17’s brake and detach the electric. Once it leaves, couple the diesel to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing and open the gate. Push through, release the road and close the gate.

Leave I1 straight. Follow the flag on G32 to the crane at F. Secure G32 and split it from B17. Wait for the signaller to walk back to B17. Pull B17 to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W and push up to G32 at F. K sends the signaller to couple and release G32’s brake. Walk to the cabinet or board and draw up. Hold the road, open the gate and call for the neck. Draw both wagons out. Close the gate, reopen the road, clear J3 and request track 3.

Fit the entire train between T3 and the road with room for the electric. Secure the pair and detach. Pull the diesel clear of J3. Stop and call with R. Couple the electric to B17, then release B17’s brake. Each order has its own save.

## Loading gauge

Use the same clearance for every vehicle and the signaller’s full flag sweep. Measure from the vehicle centreline above rail level. Allow 2.80 m on the riding-step side. On the other side allow 1.75 m up to platform height (1.42 m) and 2.04 m above it. Keep 4.85 m clear overhead. On wired tracks reserve another passage up to 5.78 m for the collector, 1.30 m either side of centre.

The riding side stays fixed when reversing. Sweep this outline along the line between the bogies, including both overhanging ends, on every route through curves and points. Keep signs, levers, posts, structures and open gates outside the full sweep.
`,bt=Math.PI,ih=I,it=3421760,It=2106669,Ft=9016217,To=12503496,Xt=16759067,se=16772552,ke=14103842,Fu=15087392,_n=2376792,q_=1190965,nn=1271901,Y_=new so({side:yi}),nc=new Map;function Mo(n,t){return nc.has(n)||nc.set(n,t()),nc.get(n)}const ul=new Ei,K_=new ih(0,1,0),Li=new Ke,ic=new ih,wt=(n,t,e)=>new ih(n,t,e);class _r extends xi{constructor(){super(...arguments);Yt(this,"batches",new Map)}push(e,i){let r=this.batches.get(e.uuid);r||this.batches.set(e.uuid,r={geom:e,transforms:[],colors:[]}),Li.updateMatrix(),r.transforms.push(...Li.matrix.elements),r.colors.push(i)}part(e,i,r,o,s,a=1,c=1,l=1,h=0,u=0,f=0){Li.position.set(r,o,s),Li.scale.set(a,c,l),Li.rotation.set(h,u,f,"YXZ"),this.push(e,i)}box(e,i,r,o,s,a,c,l=0,h=0,u=0){this.part(ul,e,i,r,o,s,a,c,l,h,u)}cyl(e,i,r,o,s,a,c="y",l=12,h=1){const u=Mo("c"+l+":"+h,()=>{const f=new Qr(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,e,i,r,o,s,a,s,c==="z"?bt/2:0,0,c==="x"?bt/2:0)}stone(e,i,r,o,s,a,c,l=0,h=0){this.part(Mo("f"+l,()=>{const u=new Ol(1,l);return u.computeVertexNormals(),u}),e,i,r,o,s,a,c,0,h)}line(e,i,r,o,s=0){ic.subVectors(r,i);const a=ic.length();a<1e-4||(Li.position.lerpVectors(i,r,.5),Li.scale.set(o,a,s||o),Li.quaternion.setFromUnitVectors(K_,ic.normalize()),this.push(s?ul:Mo("rail",()=>new Qr(1,1,1,8)),e))}torus(e,i,r,o,s,a,c="z"){this.part(Mo("t"+s+":"+a,()=>new Bl(s,a,6,20)),e,i,r,o,1,1,1,c==="y"?bt/2:0,c==="x"?bt/2:0)}profile(e,i,r,o,s,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=Mo(h,()=>{const f=new ia(i.map(([d,x])=>new ut(d,x)));return new Ko(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,e,r,o,s,1,1,1,0,l)}finish(e=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const s=new df(i,Y_,o.length);s.instanceMatrix.array.set(r),o.forEach((a,c)=>s.setColorAt(c,j_.setHex(a))),s.castShadow=e,s.receiveShadow=!0,this.add(s)}return this.batches.clear(),this}}const j_=new ie;function yt(n,t=0,e=0,i=0){const r=new _r;return r.position.set(t,e,i),n.add(r),r}function rc(n,t,e,i,r,o,s,a,c=0){const l=new we(ul,typeof t=="number"?new so({color:t}):t);return l.position.set(e,i,r),l.scale.set(o,s,a),l.rotation.y=c,n.add(l),l}function lo(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new Xp(i);return r.colorSpace=wn,r.anisotropy=4,r}const J_=new jo(1,1);function ho(n,t,e,i,r,o,s,a=0,c=!1){const l={map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new we(J_,c?new so(l):new Mn(l));return h.position.set(e,i,r),h.scale.set(o,s,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const oc=new Map;function Ue(n,t,e,i,r,o,s,a=0,c="#123640",l="#fff4dd"){const h=[t,c,l,o/s].join("|"),u=Math.min(512,Math.round(128*o/s));return oc.has(h)||oc.set(h,lo(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(t,u/2,69,u*.916)})),ho(n,oc.get(h),e,i,r,o,s,a,!0)}function fa(n,t,e,i,r,o,s,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(it,e+l*(o+.02)/2,i,r,.02,s+.04,.2),n.box(it,e,i+l*(s+.02)/2,r,o,.02,.2);const h=Ue(n,t,e,i,r+l*.1,o,s,l===1?0:bt,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}let $_;const Z_=()=>$_??($_=lo(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"rgba(29,20,26,.79)"),t.addColorStop(.55,"rgba(35,23,33,.5)"),t.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}));function Xo(n,t,e,i,r,o,s=1){const a=ho(n,Z_(),t,e,i,r,o);return a.rotation.x=-bt/2,a.material.opacity=s,a}let sc=783;const kt=()=>(sc=Math.imul(1664525,sc)+1013904223>>>0,sc/4294967296),Cn=n=>n[Math.floor(kt()*n.length)];function Kf(n,t,e,i,r=!1){const o=yt(n,t,e,i),s=2309476,a=r?16740886:s;if(r)for(const c of[-1,1])o.box(se,.145,1.188,c*.136,.024,.469,.048);return o.box(a,0,1.097,0,.295,.668,.421),o.box(r?se:it,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?s:Xt,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?s:Xt,.027,1.685,0,.208,.039),o}function ki(n,t,e,i,r=!1){const o=Kf(n,t,e,i,r),s=2309476;for(const a of[-1,1])o.box(It,.046,.083,a*.128,.309,.169,.151),o.box(s,0,.474,a*.122,.212,.693,.182,0,0,a*.068),o.box(se,0,.296,a*.121,.221,.047,.191),o.box(s,-.024,1.131,a*.258,.159,.431,.145,0,0,-.128),o.box(s,.09,.864,a*.257,.35,.15,.14,0,0,-.4),o.box(Xt,.263,.82,a*.253,.138,.143,.128);return o.finish()}function Q_(n,t){n.background=new ie(10476287),n.fog=new Dl(12641535,.005),n.add(new A0(14741247,16763582,1.39));const e=new P0(16773333,3.77);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-12e-5,e.shadow.normalBias=.023,n.add(e,e.target),t.shadowMap.enabled=!0,t.shadowMap.type=Yu;const i=new we(new ra(385,32,18),new bi({side:fn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=yt(i);for(let o=0;o<28;o++){const s=kt()*bt*2,a=23+kt()*67,c=Math.cos(s)*224,l=Math.sin(s)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+kt()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(s)*58,a+f*.57,l-u*Math.cos(s)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(o,s)=>{i.position.set(o,0,s);const a=Math.round(o*2)/2,c=Math.round(s*2)/2;e.position.set(a-49,68,c-42),e.target.position.set(a,0,c)}}class Ou{constructor(){Yt(this,"p",[]);Yt(this,"colors",[])}add(t,e,i,r,o=1){const s=new ie(r);this.p.push(...t.toArray(),...e.toArray(),...i.toArray()),this.colors.push(...s.toArray(),...s.toArray(),...s.multiplyScalar(o).toArray())}build(t,e){const i=new pn;i.setAttribute("position",new xe(this.p,3)),i.setAttribute("color",new xe(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:ni},o=new we(i,e?new so(r):new Mn(r));o.receiveShadow=e,t.add(o)}}const rh=[7840039,6327317,9023525,10008351,4487457,3372832];function Rn(n,t,e,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,t,i*.24,e,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,t,i*.484,e,o*.927,i*.291,o*.958,1);const s=r?10:8;for(let a=0;a<s;a++){const c=a/s,l=a*2.39,h=r?(.9-.37*c)*o:o*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*o:o*(1-c*.86);if(n.stone(Cn(a<3?[4284707,3626786,5270818]:rh),t+f*Math.sin(l),u,e+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&t>-34&&t<33){const d=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],t+f*Math.sin(l)+h*.812*Math.sin(d),u+h*.31,e+f*Math.cos(l)+h*.846*Math.cos(d),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function gi(n,t,e,i){for(let r=-1;r<=1;r++)n.stone(Cn(rh),t+kt()*.35,i*.305,e+r*i*.48,i*.64,i*(.58+kt()*.29),i*.66,1,kt()*bt)}function tv(n){const t=new Ou;for(let i=0;i<2;i++){const r=[];for(let o=0;o<4;o++){const s=[];for(let a=0;a<132;a++){const c=a*bt/66,l=108+i*69+o*24+kt()*12,h=o===0?-6:o*(4+i*1.9+Math.sin(c*5+i)*1.74+Math.cos(9*c)*1.16)+kt()*6;s.push(wt(Math.cos(c)*l,h,Math.sin(c)*l+38+Math.max(0,Math.sin(c))**4*97-Math.max(0,-Math.sin(c))**6*163))}s.push(s[0]),r.push(s)}for(let o=0;o<3;o++)for(let s=0;s<132;s++){const[a,c,l,h]=[r[o][s],r[o+1][s],r[o+1][s+1],r[o][s+1]],u=i?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];t.add(a,c,l,Cn(u)),t.add(a,h,l,Cn(u))}}t.build(n,!1);const e=yt(n);e.box(9546298,0,-.522,30,479,.5,486);for(let i=0;i<300;i++){const r=kt()*2*bt,o=88+kt()*18,s=o*Math.sin(r);e.stone(Cn(rh),Math.cos(r)<0&&s>-10&&s<24?s<5?-11:24:s,3,o*Math.cos(r)*1.72+33+Math.max(0,Math.cos(r))**4*63,3+kt()*3,4+kt()*8,6,1,i)}e.finish(!1);for(let i=-75;i<155;i+=25){const r=yt(n);for(let o=0;o<7;o++){const s=i+kt()*25;Math.abs(s-he)>7&&Rn(r,35+kt()*8,s,7+kt()*10,o%2===0),Math.abs(s-he)>6&&Rn(r,-50-kt()*10,s,7+kt()*11,o%2===1)}for(let o=0;o<3;o++){const s=i+o*8.1+2;s<55&&Rn(r,-28-kt()*4,s,10+kt()*9,!0),(s<3||s>49&&Math.abs(s-he)>7)&&Rn(r,21+kt()*7,s,7+kt()*9,!0),s>44&&s<141&&Math.abs(s-he)>7&&Math.abs(s-89)>10&&Math.abs(s-119)>11&&Rn(r,s<60?-26.55:-6.55,s,8+kt()*5,!0),s<-6&&Rn(r,-23-kt()*7,s,8+kt()*8,o%2===0)}for(let o=0;o<13;o++){const s=i+kt()*25;(s>38||s<0)&&gi(r,17,s,.83+kt()),(s<4||s>37&&s<58)&&gi(r,-25,s,1.05+kt()),s>36&&Math.abs(s-he)>6&&gi(r,-4.35,s,.65+kt()*.68)}r.finish()}for(let i=-55;i<128;i+=18){const r=new Ou;for(let o=0;o<2900;o++){const s=i+kt()*18,a=s>0&&o%2===0,c=(kt()>.5?1:-1)*(1.63+kt()**1.65*5.76),{x:l,z:h}=ee(s,a,c);if(Math.abs(l)<1.68||h>je&&Math.abs(l-ee(h+Math.min(.62,(h-je)*.021),"three").x)<1.8||Math.abs(l-5.45)<1.78||Math.abs(l-10.91)<1.73||l<-6.3&&Math.abs(h-he)<5.4||l<-19.8&&h>80||h>77.95&&h<102.14&&Math.abs(l+15.384)<.91||l<-5.8&&h>2&&h<24||!a&&s>0&&Math.abs(l-ee(s+s/65*3).x)<1.86)continue;const u=(.102+kt()**2*.389)*Math.min(1,Math.abs(c)-1.25),f=Cn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let d=0;d<4;d++){const x=kt()*bt*2,g=u*(.58+kt()*.73),m=l+d*.067-.115,p=h+kt()*.12;r.add(wt(m-.044,-.278,p),wt(m+.051,-.274,p-.033),wt(m+.134*Math.sin(x),g-.273,p+.13*Math.cos(x)),f,1.68)}if(o%15===0){const d=u-.28;r.add(wt(l-.016,-.27,h),wt(l+.016,-.27,h),wt(l,d,h),6058788),r.add(wt(l-.082,d+.036,h),wt(l+.075,d+.063,h),wt(l,d-.024,h+.051),Cn([16758042,16767555,16770448,14765856]))}}r.build(n,!0)}}function ev(n){const t=Kf(n,0,-.051,0,!0),e=2309476,i=.34,r=1.3,o=[-1,1].map(s=>{const a=yt(t,0,.8,s*.12);a.box(e,0,-.34,0,.213,.734,.176),a.box(se,0,-.51,0,.216,.046,.182),a.box(It,.045,-.72,0,.309,.163,.154),a.finish();const c=yt(t,0,r,s*.245);c.box(e,i/2,0,0,i+.085,.157,.151),c.finish();const l=yt(c,i);return l.line(e,wt(0,0,0),wt(i,0,-s*.117),.136),l.box(Xt,i,0,-s*.117,.149,.147,.14),l.finish(),{side:s,leg:a,arm:c,elbow:l}});return t.finish(),(s,a)=>{const c=Math.min(a,Kl-a,3),l=$t(c/1.5,0,1),h=Math.sin((c<1.5?2:4)*bt*c/1.5),u=$t((c-.9)/.6,0,1),f=bt-.93,d=.496;t.position.x=nr.lerp(4.99,s.x-d*Math.cos(f),l),t.position.z=nr.lerp(2.346,s.z+d*Math.sin(f),l),t.rotation.y=bt-.93*u;const x=s.y-t.position.y-r,g=Math.acos($t(Math.hypot(d,x)/(2*i),0,1));for(const{side:m,leg:p,arm:w,elbow:b}of o)p.rotation.z=m*h*.34,w.rotation.z=nr.lerp(-1.62-m*h*.24,Math.atan2(x,d)-g,u),b.rotation.z=nr.lerp(1.04,2*g,u)}}function nv(n){const t=ee(Vn,"oil"),e=yt(n,t.x,0,t.z),i=1474161;e.box(11972e3,11,-.224,0,18.4,.332,33),e.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let u=-8;u<=8;u++)e.box(9799540,11,-.057,u*2,18.4,.01,.022);for(let u=0;u<19;u++)e.box(10130824,20,.74,u*2-19,.23,2.09,1.959),e.box(11445399,20,1.723,u*2-19,.332,.15,2),u%4===0&&Rn(e,22.6,u*2-20,11+u%5,!0);e.cyl(nn,7.62,1.017,0,.16,18.6,"z");for(let u=-1;u<=1;u++){const f=u*8.83;e.cyl(9471094,12,.27,f,3.51,.68,"y",24),e.cyl(16773072,12,6.11,f,3.23,11,"y",24),e.cyl(i,12,8.61,f,3.254,1.729,"y",24);for(const d of[1.38,3.57,6.32,11.54])e.torus(12433060,12,d,f,3.248,.04,"y");e.cyl(Ft,12,12,f,3.27,.84,"y",24,.191),e.cyl(it,12,12.51,f,.61,.184);for(const d of[12.13,12.64])e.torus(Xt,12,d,f,3.123,.038,"y");for(let d=0;d<14;d++)e.cyl(Xt,12+Math.cos(d*bt/7)*3.123,12.14,f+Math.sin(d*bt/7)*3.123,.036,1.08);Ue(e,"L 0"+(u+2),8.706,8.617,f,1.835,.934,-bt/2,"#126256"),e.cyl(nn,8.51,1.017,f,.128,1.84,"x"),e.cyl(Xt,8.14,1.017,f,.221,.09,"x");for(const d of[-1,1])e.cyl(Ft,12+d*.353,6.329,f-3.424,.047,12.72);for(let d=0;d<33;d++)e.cyl(Ft,12,d*.374+.34,f-3.424,.032,.71,"x")}for(const u of[-4.24,4.24]){e.box(i,6.8,2.777,u,.199,5.74,.229),e.box(i,4.64,5.48,u,5.136,.227,.229),e.line(i,wt(6.8,3.175,u),wt(4.72,5.486,u),.16,.16);for(let f=0;f<8;f++)e.box(f%2?It:Xt,6.8,.127+f*.208,u,.224,.209,.247);e.box(Ft,4.048,5.279,u,1.505,.12,.32),e.box(se,4.048,5.21,u,1.475,.053,.293)}e.box(3114872,4.77,5.74,0,5.93,.28,9.8),e.box(nn,4.77,5.508,-4.858,5.918,.963,.13),Ue(e,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,bt,"#125549"),e.box(nn,1.85,5.47,0,.146,.833,9.873),Ue(e,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-bt/2,"#125549"),e.box(9209986,5.49,.198,1,3.15,.534,1.695),e.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let u=0;u<8;u++)e.cyl(3233408,5.27+.126*u,.934,1,.468,.048,"x",12);e.cyl(nn,6.87,1.017,1,.131,1.535,"x"),e.cyl(Ft,4.384,1.179,1,.187,.914,"x"),e.cyl(Xt,3.918,1.179,1,.249,.095,"x"),e.cyl(it,4.67,1.56,1,.055,.728),e.torus(ke,4.67,1.936,1,.206,.032,"y"),e.box(it,5.73,.84,-1.495,.126,1.838,.12),e.box(Ft,5.73,1.437,-1.495,.669,.848,.429),e.box(_n,5.73,1.574,-1.725,.516,.232,.06);for(const u of[-.14,.14])e.cyl(u<0?ke:nn,5.73+u,1.292,-1.737,.069,.104,"z");const r=yt(e,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),e.box(it,-Go(.52),.682,0,.099,1.84,.105),fa(e,"L",-Go(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const u of[-1.2,1.2])e.box(Xt,2.567,-.09,u,1.611,.036,.144);e.box(11227951,0,3.65,29,37,7.83,12),e.box(4547957,0,7.79,29,38,.351,13.54);for(let u=-3;u<=3;u++){e.box(_n,u*5,4.4,22.93,4.316,3.89,.172);for(let f=-3;f<=3;f++)e.box(Ft,u*5+.61*f,4.4,22.817,.071,3.92,.089);e.box(Ft,u*5,4.4,22.812,4.423,.083,.091)}for(let u=0;u<22;u++){const f=-72+4.19*u;u%2===0&&Rn(e,-9.89,f,10+Math.sin(u)*3,!0),gi(e,-7.84,f,1.859),f<-19&&u%2===1&&Rn(e,27,f,10.793,!0)}e.box(it,3.829,.475,2.186,.078,1.071,.086),e.box(Ft,3.829,.019,2.186,.283,.1,.242),e.cyl(Xt,3.809,1.08,2.186,.143,.168,"x");const o=ev(e);ki(e,5.332,-.053,-2.2).rotation.y=-1.141,e.finish();const s=Array.from({length:18},(u,f)=>{const d=new we(new Qr(.084,.084,1,9),new so({color:f%5===0?12749880:2961972}));return e.add(d),d}),a=wt(0,1,0),c=yt(e);c.cyl(Ft,0,0,0,.136,.224,"x"),c.finish();let l=-1,h=0;return u=>{const{time:f,hose:d,tonnes:x}=Of(u);if(f===l&&(!f||u.car===h))return;l=f,h=u.car,r.scale.x=Math.max(.01,x/Wl);const g=f>0?u.car-Vn:0,m=wt(3.889,1.179,1),p=wt(3.618-1.868*d,1.08+.335*d,2.186+d*(g-1.186));c.position.copy(p),o(p,f);const w=m.clone().lerp(p,.5);w.y=-.42+.623*d,w.x-=.47*(1-d);const _=new vf(m,w,p).getPoints(s.length);s.forEach((M,T)=>{const A=_[T],C=_[T+1];M.position.lerpVectors(A,C,.5),M.scale.y=A.distanceTo(C)+.018,M.quaternion.setFromUnitVectors(a,C.clone().sub(A).normalize())})}}function iv(n){const t=yt(n),e=yt(n),i=ki(e,0,-.84,0,!1),r=2373972,o=[-1,1].map(x=>{const g=yt(t,x*.102,.819,0);return g.box(r,0,-.34,0,.176,.731,.227),g.box(se,0,-.511,0,.18,.049,.23),g.box(It,0,-.735,-.041,.173,.16,.318),g.finish()}),s=yt(t,0,.826,0);s.box(r,0,.112,0,.427,.364,.298),s.box(16738321,0,.309,0,.455,.553,.326),s.box(se,0,.181,0,.461,.061,.337);for(const x of[-.139,.139])s.box(se,x,.389,0,.048,.407,.337);s.cyl(13337922,0,.645,0,.085,.186);const a=yt(s,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const x of[-.068,.068])a.box(It,x,.15,-.136,.028,.032,.023);a.cyl(r,0,.271,0,.177,.154,"y",10,.78),a.cyl(r,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const c=yt(s,-.245,.476,0);c.line(r,wt(0,0,0),wt(-.056,-.315,-.076),.087),c.line(r,wt(-.056,-.315,-.076),wt(-.018,-.214,-.309),.074),c.box(Xt,-.019,-.209,-.307,.131,.142,.136),c.finish();const l=yt(s,.244,.492,0),h=.32;l.box(r,.16,0,0,.366,.165,.157),l.box(se,.203,0,0,.053,.173,.163),l.finish();const u=yt(l,h,0,0);u.box(r,.149,0,0,.376,.149,.152),u.box(Xt,h,0,0,.157,.14,.138),u.finish();const f=yt(u,h,0,0);f.cyl(it,0,.273,0,.02,.865);const d=new we(new Ei(.475,.461,.03),new Mn({color:16764185}));d.position.set(.238,.464,0),f.add(d);for(const x of[.66,.268])f.box(2106674,.238,x,0,.478,.038,.041);return f.finish(),f.scale.setScalar(.87),s.finish(),t.finish(),(x,g,m,p)=>{const w=g.person.stepCar,b=x.signalling||g.manual;if(e.visible=!!p&&(m||b),p&&e.visible)if(p.seated){const M=x.signalling||g.manual&&Wo(x)?1:nr.smoothstep(Math.abs(p.headX),1.12,2),T=x.signalling||g.manual?1:Math.sign(p.headX);e.position.set(T*(.664+.44*M),2.481+.136*M,3.255+.115*M).applyQuaternion(p.engine.quaternion).add(p.engine.position),e.rotation.set(0,p.engine.rotation.y,-T*.884*M,"YXZ"),i.rotation.y=x.dir>0||x.signalling?-bt/2:bt/2}else e.position.copy(p.pos),e.position.y=.712,e.rotation.set(0,p.yaw,0),i.rotation.y=bt/2;const _=!g.deployed;if(t.visible=m||!b,!!t.visible){f.visible=g.showingFlag(x),a.rotation.y=_?g.facing:0,a.rotation.x=_&&Wo(x)?-.24:g.working?-.42:0;for(const M of o)M.rotation.y=_?g.facing:0;if(_||f.visible){_?t.position.set(1.835,.573,5.205).applyQuaternion(w.quaternion).add(w.position):t.position.copy(g.person.pos).setY(-.128),t.rotation.y=_?w.rotation.y:g.person.wagon.rotation.y;const{x:M,y:T,tilt:A}=f.visible?W_(eh(x),x.elapsed):{x:.13,y:-.581,tilt:0},C=Math.acos(Math.hypot(M,T)/(2*h));l.rotation.set(0,f.visible?-.935:0,Math.atan2(T,M)-C,"YXZ"),u.rotation.z=2*C,f.rotation.z=A-l.rotation.z-u.rotation.z}else{if(u.rotation.z=0,t.position.copy(g.person.pos),g.climb>0){const M=new I(1.835,0,5.205).applyQuaternion(w.quaternion).add(w.position);t.position.lerp(M,g.climb)}t.position.y=-.128+g.climb*.701,t.rotation.y=g.person.yaw,l.rotation.set(0,g.working?1.29:.15,g.working?-.44+.17*Math.sin(g.working*11):-bt*.475)}s.rotation.x=g.working?-.41:0,o.forEach((M,T)=>M.rotation.x=g.walking?Math.sin(x.elapsed*9+T*bt)*.49:0)}}}function rv(n){const t=yt(n,0,0,kn),e=10765609,i=14923654,r=3557976;t.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const c of[-1,1]){t.box(12564130,c*2.34,-.12,0,2.32,.164,20.6),t.box(Xt,c*1.99,-.031,0,.061,.008,20.6),t.box(7616289,c*3.195,2.83,0,.338,5.99,20.7),t.box(e,c*3.199,2.801,10.25,.365,5.89,.31),t.box(Ft,c*3.087,2.62,10.624,.276,5.29,.24),t.box(i,c*3.065,2.592,10.422,.19,5.415,.167);for(let l=0;l<6;l++){const h=l*4-10;if(t.box(i,c*3.2,2.895,h,.331,5.97,.39),t.box(6903629,c*3.162,.418,h,.44,1.005,.5),l!==5){t.box(1455426,c*3.287,3.283,h+2,.168,2.838,2.97);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)t.box(9682120,c*3.152,3.283+.92*f,h+2+.944*u,.06,.858,.879);t.box(i,c*3.12,1.833,h+2,.299,.119,3.19),t.box(Ft,c*2.284,5.54,h+2,.36,.185,2.4),t.box(16774353,c*2.284,5.419,h+2,.273,.074,2.28)}}for(let l=0;l<5;l++)t.box(l%2?It:Xt,c*3.027,.16+l*.278,10.526,.217,.275,.123);t.box(r,c*1.89,6.531,0,4.04,.22,21.9,0,0,-c*.393),t.box(Ft,c*1.89,6.534,10.976,4.04,.295,.086,0,0,-c*.393);for(const l of[-10,-6,-2,2,6,10])c===1&&t.box(it,0,5.843,l,6.98,.19,.173),t.line(it,wt(c*3.22,5.841,l),wt(0,7.18,l),.138,.119),t.line(it,wt(c*2.17,5.83,l),wt(0,7.06,l),.092,.086)}for(const c of[-1,1])t.profile(e,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,c*10.24,.333),t.box(1650489,0,5.196,10.478*c,5,.18,.216);t.box(e,0,2.81,-10.25,6.704,5.825,.324),Ue(t,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Ue(t,"D",0,3.55,-10.004,1.541,.711),t.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const c of[-1,1]){t.box(it,c*.752,.477,-9.62,.149,1.089,.451),t.box(se,c*.842,1.013,-9.228,.57,.321,.035);for(const l of[-6.8,-4.1,3.2]){c===1&&t.box(nn,2.977,.634,l,.211,1.302,1.874),c===1&&t.box(11302983,2.977,1.32,l,.251,.105,1.974);for(let h=0;h<4;h++)t.box(Ft,2.865,.312+h*.232,l+c*.431,.092,.045,.214)}}t.cyl(it,0,5.196,9.895,.065,5.29,"x"),t.cyl(Xt,-2.5,5.196,9.895,.245,.136,"x"),t.box(it,-2.52,3.1,10.116,.272,4.26,.09);for(const c of[-1,1])t.cyl(Ft,-2.51+.085*c,3.118,9.87,.018,4.1);t.torus(Xt,-2.51,1.04,9.87,.085,.023);const o=yt(t,-2.436,1.54,9.87);o.cyl(Xt,0,0,0,.056,.424);for(const c of[-1,1])o.cyl(It,0,c*.19,0,.065,.042);o.finish();const s=new Hl(16770222,32,13);s.position.set(-1,5.11,2),t.add(s),t.finish();const a=[-1,1].map(c=>{const l=yt(t,0,0,10.725);l.box(nn,0,2.59,0,3.06,5.23,.158);for(let h=0;h<9;h++)l.box(2380871,0,.34+.554*h,0,3.06,.036,.194);for(const h of[.148,2.6,5.067])l.box(it,0,h,0,3.065,.084,.221);l.box(It,-c*1.304,1.427,0,.106,.452,.263);for(const h of[-1,1])l.box(9289674,h*.496,3.682,0,.93,.954,.214);return l.finish()});return c=>{const l=c.shedDoors;o.position.y=1.54-.29*Math.sin(l*Math.PI*6)**2,a.forEach((h,u)=>{const f=u?1:-1;h.rotation.y=f*l*Math.PI/2,h.position.set(f*(3.063-1.53*Math.cos(h.rotation.y)),0,10.725+1.53*Math.sin(l*Math.PI/2))})}}const ku=2383954,ov=3569512;function ac(n,t,e,i,r=!1){const o=lo(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,bt*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*bt*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(It,t,e,.014,i*1.144,.052,"z",32),n.torus(Ft,t,e,.043,i*1.037,.006),ho(n,o,t,e,.048,2*i,2*i);const s=yt(n,t,e,.052);return s.box(se,0,.338*i,0,.054*i,1.11*i,.003),s.cyl(6839376,0,0,.006,i*.127,.012,"z"),s.finish(!1)}function sv(n){const t=new Map;function e(M,T,A,C,E,y,L,k){const H=new we(new Ei(y,L,k),new Mn({visible:!1}));H.position.set(A,C,E),M.add(H),t.set(H,T)}n.box(it,-.731,2.511,1.639,.104,.625,.108),n.cyl(it,-.731,2.673,1.765,.047,.352,"z");const i=yt(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let M=0;M<3;M++)i.box(15504922,0,0,0,.02,.46,.019,0,0,M*bt/3);i.cyl(To,0,0,0,.049,.058,"z"),i.cyl(It,0,.203,.051,.021,.14,"z"),i.finish(),e(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=yt(n,.603,2.554,1.958),o=new Hl(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(ku,-.15,-.413,-.185,1.793,.811,.711),r.box(ov,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const s=yt(r,0,.206,-.287);s.rotation.x=-.36,s.box(ku,-.15,0,-.04,1.81,.412,.09),s.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let M=-5;M<=3;M++)for(const T of[-.172,.175])s.cyl(12227671,M*.19,T,.017,.009,.016,"z",6);for(const[M,T,A]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){s.box(1653560,M,T,.014,A,A,.023);for(const C of[-1,1])for(const E of[-1,1])s.cyl(14921059,M+C*(A/2-.016),T+E*(A/2-.016),.032,.011,.015,"z",6)}const a=ac(s,-.071,.005,.154,!0),c=ac(s,.231,.047,.092),l=ac(s,.457,.047,.092);for(const[M,T]of[se,ke,Xt].entries()){const A=-.584+M*.105;s.cyl(It,A,-.071,.02,.043,.03,"z"),s.cyl(T,A,-.071,.046,.036,.042,"z"),s.cyl(it,A,.049,.016,.031,.022,"z"),s.line(To,wt(A,.046,.02),wt(A,.105,.08),.013),s.stone(15315288,A,.106,.082,.022,.022,.022)}e(s,"Battery",-.584,-.071,.067,.096,.105,.079),e(s,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(M=>{const T=new we(new xr(.027,16),new Mn);return T.position.set(M,-.071,.069),s.add(T),T.material.color});e(s,"Horn",-.375,-.07,.064,.109,.12,.08),s.box(It,-.817,.026,.042,.116,.294,.083);for(const M of[-.085,.125])s.box(it,-.817,M,.091,.143,.097,.07);for(let M=0;M<5;M++)s.box(It,-.817,.094+M*.014,.128,.113,.008,.009);for(let M=0;M<20;M++)r.torus(It,-.83+.041*Math.sin(M*.22),.045,-.118+M*.014,.021,.006);e(s,"Radio",-.817,.013,.106,.15,.315,.124),s.finish(!1),r.box(it,.369,.035,.046,.234,.06,.331);for(let M=0;M<6;M++)r.box(se,.28,.071,.161-M*.045,.045,.004,.007);const u=yt(r,.392,.069,.047);u.box(It,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),e(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const M of[-1,1])for(const T of[-1,1])r.cyl(Ft,-.395+M*.061,.06,.078+T*.061,.012,.018,"y",6),r.cyl(Ft,.369+M*.101,.071,.046+T*.143,.013,.018,"y",6);const f=yt(r,-.395,.064,.078);f.cyl(ke,0,.066,0,.053,.117),f.box(ke,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(it,0,.16,0,.023,.019),f.finish(!1),e(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Ft,-.032,.038,.152,.258,.029,.146),r.box(It,-.032,.055,.152,.21,.008,.039);const d=yt(r,-.032,.056,.152);d.cyl(To,0,.063,0,.013,.118),d.stone(To,0,.13,0,.031,.031,.031,1),d.finish(!1),e(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(se,.636,.048,.003,.185,.005,.278);const x=lo(256,256,M=>{M.strokeStyle="#493a32",M.lineWidth=4,M.strokeRect(22,27,212,74),M.strokeRect(99,33,58,68),M.beginPath(),M.moveTo(100,34),M.lineTo(156,98),M.moveTo(156,34),M.lineTo(100,98),M.stroke(),M.beginPath(),M.roundRect(23,157,210,56,25),M.stroke();for(const T of[116,227])for(const A of[47,70,186,209])M.beginPath(),M.arc(A,T,11,0,bt*2),M.stroke()}),g=ho(r,x,.636,.053,.032,.153,.174,0,!0);g.rotation.x=-bt/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const m=Ue(r,"07   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),p=Ue(r,"08   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),w=Ue(r,"09   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),b=Ue(r,"10   T21",.636,.053,-.095,.151,.042,0,"","#162e32");return b.rotation.x=m.rotation.x=p.rotation.x=w.rotation.x=-bt/2,e(r,"Order",.635,.055,.003,.188,.042,.296),Ue(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(q_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(t.keys()),keys:t,update(M){i.rotation.z+=Math.max(-.45,Math.min(.45,(M.parked?7.8:0)-i.rotation.z)),h[0].setHex(M.battery?16774574:7365455),h[1].setHex(M.starter?16755220:M.running?4582023:8006689),m.visible=M.job==="delivery",p.visible=M.job==="collection",w.visible=M.job==="shed",b.visible=M.job==="oil",o.intensity=M.battery?1.43:0,u.rotation.x=.81-M.power*.28,f.rotation.y=(M.brake-.6)*1.42,d.position.x=-.032-.081*M.dir,a.rotation.z=(.5-Math.abs(M.v)*.18)*1.52*bt,c.rotation.z=(.5-(5*M.air-1.5*M.pressure)/8)*1.52*bt,l.rotation.z=(.5-.48*M.pressure)*1.52*bt}}}const av=[7361344,8544331,7689538,9728865,8938577],cv=[8615271,10917766,7366758,9799801,6445139,10914420],jf=7882290,Do=ee(vn).z;function Os(n,t,e,i=Yr){const r=Math.hypot(e.x-t.x,e.z-t.z)+.003,o=Math.atan2(e.x-t.x,e.z-t.z),s=(t.x+e.x)/2,a=(t.z+e.z)/2;n.box(jf,s,-.068,a,i*.83,.09,r,0,o),n.box(9670279,s,-.019,a,i,.036,r,0,o),n.box(13684176,s,.001,a,i*.7,.004,r,0,o)}function Di(n,t,e,i,r,o=!1,s=!1,a=!1){const c=(r==null?void 0:r.route)??!1,l=s?[hl]:a?[Ui[1]]:Ui,h=s?-1/0:a?Ys+je-Do:Do;for(let u=e;u<i;u+=28){const f=yt(n),d=Math.min(i,u+28);for(let x=0;x<40;x++){const g=u+x*.7;if(g>=d)break;const m=ee(g,c,t),p=Math.abs(m.z-h)<4.25,w=(M,T,A,C,E,y)=>{const L=ee(g,c,t+T);f.box(M,L.x,A,L.z,C,E,y,0,m.yaw)};if(p)continue;const b=!c&&!t?l.find(M=>g>=M.start&&g<M.start+17):void 0,_=b?ee(g,b.route).x:0;if(!r||m.z>r.start+16.95){w(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),w(Cn(av),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const M of[-1,1])if(w(9929575,M*1.88+(M*_>0?_:0),-.318,.394,.131,.798),!o){const T=b&&g-b.start<Zs,A=M*We;w(T?4277831:5062968,A+_/2,-.097,(T?.77:.286)+Math.abs(_),.037,.167);for(const C of[-1,1])T&&C!==M||w(6641483,A+C*.099+(C*_>0?_:0),-.067,.046,.045,.057)}}if(!(r&&g-r.start<7))for(let M=0;M<(o?4:15);M++){const T=(kt()-.5)*4.1,A=ee(g+(kt()-.5)*.612,c,t+T);if(Math.abs(T)<1.28&&Math.abs(A.z-m.z)<.164)continue;const C=.037+kt()*.073;f.stone(Cn(cv),A.x,-.172-Math.max(0,Math.abs(T)-1.512)*.208,A.z,C,C*.71,C*.93,0,kt()*bt)}}for(const x of[-1,1]){const g=m=>ee(m,c,t+x*We);for(let m=u;m<d;m+=.5){const p=r??(t?void 0:l.find(w=>m>=w.start&&m<w.start+17));if(p&&x===(r?-p.side:p.side)){const w=m-p.start;if(w<Zs)continue;const b=Uu(!!r,qf),_=Uu(!!r,zr);if(w+.5>b&&w<_){w<b&&Os(f,g(m),g(p.start+b)),w+.5>_&&Os(f,g(p.start+_),g(m+.5));continue}}Os(f,g(m),g(Math.min(d,m+.5)))}}f.finish(!1)}}function lv(n,t){for(const e of[!1,!0]){const i=t.start+Oi(e),r=e?-t.side:t.side,o=(s,a)=>ee(i+s,e&&t.route,r*a);for(let s=-5;s<5;s++){const a=c=>o(c*.4,-We+.131+(Math.abs(c)===5?.106:0));Os(n,a(s),a(s+1),.064)}}for(const e of k_()){const i=new ia(e.map(([r,o])=>new ut(r*t.side,-o)));for(const[r,o,s]of[[.081,-.11,jf],[.032,-.029,13684176]]){const a=new Ko(i,{depth:r,bevelEnabled:!1});n.part(a,s,0,o,t.start+Oi(!1),1,1,1,-bt/2)}}}function cc(n,t,e=!1){const i=yt(n);lv(i,t);const r=e?-3.16:t.name==="J3"?-Mi:-Go(.35,.65),o=t.start+1.04,s=e?t.start-4.6:o;e&&(i.box(it,r,-.08,(o+s)/2,.076,.064,o-s),i.box(Ft,r,.005,s,.304,.267,1.83)),i.box(5326907,r,.024,s,.482,.334,1.58),i.box(it,r,.197,s,.492,.042,1.61);for(const m of[-1,1])i.box(Ft,r+.198*m,.225,s,.033,.021,1.56),i.box(it,(r+1.45)/2,-.122,t.start+.94+m*.49,1.45-r,.09,.212);i.finish(),Xo(n,r,-.087,s,1.28,2.16);const a=yt(n,0,0,o);for(const m of[-.47,.37]){a.box(It,(r+.75)/2,-.07,m,.75-r,.044,.075);for(const p of[-1,1])a.cyl(11308908,p*.54,-.046,m,.054,.028)}a.finish();const c=yt(n,r,.572,s);c.cyl(it,0,-.216,0,.037,.519),c.box(It,0,.014,0,.391,.388,.391);const l=yt(c,0,.014),h=yt(c,0,.014);for(const m of[-1,1])l.box(se,0,0,m*.202,.067,.291,.012),h.box(se,m*.202,0,0,.012,.291,.067);l.finish(),h.finish(),c.finish();const u=t.name==="I1"?yt(n,Vr,.45,1.05):null;if(u){const m=yt(n,Vr,0,1.05);m.box(it,0,.118,0,.5,.57,1.04),m.cyl(It,0,.45,0,.172,.37,"x");for(const p of[.06,.25])m.box(Xt,0,p,0,.527,.074,1.052);m.box(it,.52,.55,1.48,.071,1.49,.071),fa(m,"I1",.52,1.384,1.48,.657,.423),m.box(It,-Vr/2,-.068,0,Vr,.05,.094),m.finish(),u.cyl(Xt,0,.507,0,.042,1.081),u.cyl(It,0,1.06,0,.059,.293),u.cyl(ke,0,.311,0,.162,.16,"x"),u.finish()}const f=32,d=new df(new Ei,new so,f*4);d.receiveShadow=!0,n.add(d);const x=new Ke;let g=-1;return m=>{const p=O_(m,t);if(p===g)return;g=p,u&&(u.rotation.x=(p-.5)*1.74),l.rotation.z=h.rotation.x=t.side*bt*p/2,a.position.x=t.side*Xf*(.5-p);let w=0;for(const b of[!1,!0]){let _=Iu(t,b,0,p);for(let M=1;M<=f;M++){const T=Iu(t,b,M*Zs/f,p),A=Math.hypot(T.x-_.x,T.z-_.z);x.rotation.y=Math.atan2(T.x-_.x,T.z-_.z);for(const C of[!1,!0])x.position.set((_.x+T.x)/2,C?-.011:-.063,(_.z+T.z)/2),x.scale.set((_.width+T.width)*(C?.5:.425),C?.03:.082,A+.004),x.updateMatrix(),d.setMatrixAt(w,x.matrix),d.setColorAt(w++,new ie(C?15066847:6373945));_=T}}d.instanceMatrix.needsUpdate=!0,d.computeBoundingSphere()}}function hv(n,t,e,i,r){const o=yt(n,t,0,e);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(it,0,.451,0,.081,.663),o.box(It,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])o.cyl(4014915,0,l,.094,.147,.17,"z",16),o.box(it,0,l+.142,.169,.279,.024,.301,.113);if(r==="T2"||r==="T3"){o.box(it,0,1.385,0,.067,.225,.064),o.box(It,0,1.59,0,.483,.348,.086),o.box(se,.022,1.59,.05,.369,.054,.019);for(const l of[-1,1])o.box(se,-.13,1.59+l*.057,.052,.185,.052,.022,0,0,l*.72)}Ue(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const s=l=>{const h=new we(new xr(.117,24),new Mn);return h.position.set(0,l,.187),o.add(h),h.material.color},a=s(1.08),c=s(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function uv(n){Di(n,0,-115,191),Di(n,10.91,-146,193,void 0,!0),Di(n,0,0,Ye,Ui[0]),Di(n,0,je,Au,Ui[1]);const t=new xi;t.position.set(5.45,0,Ys+je),t.rotation.y=bt,n.add(t),Di(t,0,je,Au,Ui[1],!1,!1,!0),Di(t,0,-244,218,void 0,!1,!1,!0);const e=Ui.map(c=>cc(n,c));e.push(cc(t,Ui[1],!0));const i=ee(Ye),r=new xi;r.position.set(i.x,0,i.z),n.add(r),Di(r,0,0,43,void 0,!1,!0),Di(r,0,0,Vn-Ye+16,hl,!1,!0),e.push(cc(r,hl));const o=yt(n);for(const c of[-18,0,5.45,10.91])for(const l of[-1,1]){const h=c+l*.754;o.box(it,h,-.061,Do,.182,.09,8.6),o.box(12830400,h,.002,Do,.075,.011,8.6),o.box(It,h-l*.082,.001,Do,.064,.006,8.62)}for(let c=-212;c<230;c+=26){for(const l of[Mi,10.91+Mi]){if(l<5&&(c>-28&&c<23||c<-67&&c>-100))continue;const h=l<5?1:-1,u=4024139;o.box(9539457,l,.148,c,.492,.772,.558);for(const f of[-1,1])o.box(u,l+f*.136,4,c,.062,7.5,.146);for(let f=1;f<14;f++)o.box(u,l,.29+f*.52,c,.039,.608,.047,0,0,f%2?.51:-.51);o.box(u,l+h*1.34,6.59,c,3.116,.08,.077),o.line(u,wt(l,5.927,c),wt(l+(l<5?5.45-l:10.91-l),6.59,c),.046),o.cyl(It,l<5?5.45:10.91,6.138,c,.071,.348),o.cyl(u,l<5?5.45:10.91,6.664,c,.041,1.79)}for(const l of[5.45,10.91]){o.box(5391927,l,5.78,c+13,.021,.019,26);for(let h=0;h<4;h++){const u=f=>6.63+.79*((f-2)/2)**2;o.line(it,wt(l,u(h),c+h*6.5),wt(l,u(h+1),c+(h+1)*6.5),.012),o.box(Ft,l,2.89+u(h)/2,c+h*6.5,.011,u(h)-5.78,.011)}}}for(const c of[ee(Ye+42),ee(Vn+15,"oil")]){const{x:l,z:h}=c;for(const u of[-1,1])o.box(It,l+u*.73,.301,h,.151,1.33,.15),o.box(it,l+u*.73,.24,h+.6,.151,1.71,.142,.812),o.cyl(It,l+u*.73,.891,h-.23,.24,.29,"z"),o.box(se,l+u*.77,.784,h-.122,.548,.418,.027);o.box(ke,l,.784,h,2.622,.419,.218)}o.finish();const s=yt(n,-2.66,0,-43);s.box(9142387,0,.497,0,.11,1.573,.11),fa(s,"15",0,1.24,0,.67,.44),s.finish();const a=Nf.map(c=>{const l=w_(c),h=hv(n,l.x,l.z,l.yaw,c.code);return u=>h(c.clear(u))});return c=>{e.forEach(l=>l(c)),a.forEach(l=>l(c))}}const Fr=1974567,ks=3618104,fv=lo(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let t=-1;t<5;t++)for(const e of[-1,1])n.beginPath(),n.moveTo(384+e*(t*147+10),-10),n.lineTo(384+e*(t*147+140),202),n.stroke()}),Jf=new Mn({color:16774342}),dv=lo(128,128,n=>{const t=n.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"#fffefa"),t.addColorStop(.3,"#ffca6399"),t.addColorStop(1,"#ff9b2600"),n.fillStyle=t,n.fillRect(0,0,128,128)}),lc=new E0({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function ts(n,t,e=!1,i){const r=t/2-.63;n.box(it,0,1.14,0,2.64,.34,r*2),n.box(It,0,.86,0,1.16,.5,r*1.9);const o=[],s=e?t>Gn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of s){const c=yt(n,0,.46,a);c.cyl(it,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(To,l*.748,0,0,.46,.14,"x",32),c.cyl(it,l*.685,0,0,.489,.035,"x",32),c.cyl(It,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(Ft,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(ks,l*1.06,.665,a,.19,.37,1.3),n.box(It,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(ks,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(it,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?it:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}o.push({axle:c.finish(),offset:a}),Xo(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(ks,a*1.32,1.2,0,.12,.23,r*2),n.box(e?10102813:it,0,.91,a*(r-.087),2.8,.73,.17),e&&ho(n,fv,0,.914,a*(r+.003),2.8,.715,a>0?0:bt,!0);for(const l of[-1,1]){const h=l*.88;n.box(It,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(Ft,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(it,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(Ft,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(it,0,.988,a*(r+.063),.33,.38,.13),n.cyl(Ft,0,.99,a*(r+.2),.097,.22,"z"),n.torus(It,0,.988,a*(r+.317),.094,.047,"x");const c=yt(n,0,.983,a*(r+.317));c.torus(Ft,0,-.153,0,.074,.026),c.cyl(it,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(Ft,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),(!e||a===1)&&(i==null||i.push(c));for(let l=0;l<8;l++){const h=bt*l/8;n.cyl(It,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(ke,.393,.918,a*(r+.12),.22,.055,.09)}return Xo(n,0,-.086,0,5.2,t*1.32),o}function Bu(n,t,e,i,r){n.cyl(It,t,e,i,.173,.18,"z",24),n.cyl(Ft,t,e,i+r*.098,.146,.035,"z",24);const o=new we(new xr(.118,28),Jf);o.position.set(t,e,i+r*.12),o.rotation.y=r>0?0:bt,n.add(o);const s=ho(n,dv,t,e,i+r*.128,.64,.64,o.rotation.y);return s.material.blending=fc,s}function pv(){const n=[],t=new _r,e=ts(t,Gn,!0,n);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Ft,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(ks,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])t.box(it,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])t.box(it,c*1.08,.69,l,.21,.244,2.48)}const i=yt(t,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(ke,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(ke,0,2.236,-4.668,.06,1.06,.052);const r=[Bu(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(Bu(t,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?Fu:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(se,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(se,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(it,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(Xt,c*1.411,1.972,l,.027,1.051);t.line(Xt,wt(c*1.411,2.49,-5.04),wt(c*1.411,2.49,1.21),.03),t.line(Xt,wt(c*1.411,2.49,4.03),wt(c*1.411,2.49,4.974),.03);for(const l of[Fi-.298,Fi+.298]){t.box(it,c*1.45,.902,l,.087,1.21,.051),t.cyl(Xt,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])t.cyl(Xt,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])t.box(it,c*1.423,l,Fi,.142,.067,.566),t.box(Xt,c*1.498,l+.008,Fi,.015,.046,.566)}i.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(it,-.385,3.82,.892,.106,.264),t.cyl(It,-.385,3.96,.892,.163,.048);const o=[],s=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;t.box(ke,0,2.06,l,2.895,1.084,.113),t.box(8725787,0,2.593,l,2.87,.071,.141),t.box(ke,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(ke,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(Fr,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(Fr,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])t.box(Fr,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}rc(t,lc,0,3.214,l,2.54,1.11,.007),t.line(It,wt(.938,3.795,l-.092),wt(1.194,3.106,l-.092),.015),t.line(It,wt(1.075,3.459,l-.104),wt(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(Fr,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])t.box(Fr,u+f,3.215,l,.039,1.16,.131);rc(t,lc,u,3.214,l,1.195,1.134,.007),t.line(It,wt(u+.225,3.796,l+c*.082),wt(u+.481,3.131,l+c*.082),.013),t.line(It,wt(u+.437,3.483,l+c*.089),wt(u+.514,2.855,l+c*.089),.016)}t.box(ke,c*1.399,2.055,2.114,.105,1.09,1.477);const h=yt(t);h.box(ke,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(ke,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(ke,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,d=u<3?t:h;for(const g of[2.62,3.785])d.box(Fr,c*1.396,g,u,.122,.048,f);const x=rc(d,lc,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(x)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(Fu,c*1.484,2.065,3.35,.025,1.014,.893),h.box(it,c*1.509,2.423,3.702,.062,.047,.203),o.push(h.finish()),Ue(t,"D  07",c*1.458,2.245,2.112,.696,.214,c*bt/2,"#351e18")}t.profile(se,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(it,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const a=yt(t,.398,.499,Gn/2);for(let c=0;c<12;c++){const l=h=>wt(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(It,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:t.finish(),wheels:e,link:n[0],hose:a,doors:o,panes:s,lights:c=>{Jf.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const fl=10044970,Bs=6893344;function zu(n,t){const e=yt(n,t*1.52,2.54);e.box(Bs,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)e.box(i%2?12080177:fl,t*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])e.box(7418913,t*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])e.box(7615778,t*.096,0,i,.077,2.34,.125);for(const i of[-1,1])e.box(8470568,t*.111,0,0,.073,.114,3.62,i*.665);return e.box(it,t*.178,-.481,1.401,.056,.36,.045),e.finish()}function oh(n,t,e,i){n.box(12219715,t,e+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,t+r*.528,e+.46,i+o,.047,.79,.092),n.box(15051107,t+o,e+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,t+r*.552,e+o,i,.056,.098,1),n.box(16764297,t,e+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,t+r*.429,e+.048,i,.112,.096,1)}function sh(n,t,e){const i=yt(n,t*1.55,1.043,-4.69);i.torus(Xt,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(Xt,0,0,0,.035,.45,.021,r*bt/3);i.cyl(Ft,0,0,0,.04,.064,"x"),i.cyl(It,t*.044,.192,0,.022,.098,"x"),n.cyl(it,t*1.433,1.043,-4.69,.061,.202,"x"),e.push(i.finish())}function ah(n,t=!1){t&&n.box(it,1.434,1.932,4.903,.09,1.355,.096),n.box(it,1.68,.51,5.205,.554,.089,.687),n.box(Xt,1.959,.51,5.205,.029,.081,.685);for(const e of[4.93,5.48])n.line(it,wt(1.33,1.144,e),wt(1.79,.502,e),.047);for(let e=0;e<8;e++)n.box(Ft,1.716,.565,4.946+e*.073,.421,.016,.024);n.cyl(Xt,1.609,1.949,4.903,.029,1.278);for(const e of[1.33,2.561])n.cyl(Xt,1.543,e,4.903,.028,.163,"x")}function mv(){const n=[],t=[],e=new _r,i=ts(e,ze,!1,n);e.box(8802872,0,1.334,0,2.933,.109,11.17),ah(e);const r=zu(e,-1);zu(e,1);for(const s of[-1,1]){e.box(fl,0,2.543,s*5.543,2.876,2.438,.102),e.box(Bs,0,3.83,s*5.55,2.42,.222,.11);for(const a of[-1.338,-.53,.53,1.338])e.box(Bs,a,2.565,s*5.598,.118,2.4,.1);for(const a of[-1,1]){for(let c=0;c<13;c++)e.box(c%2?fl:10373675,s*1.412,1.458+c*.184,a*3.516,.109,.18,4.07);for(let c=0;c<5;c++)e.box(Bs,s*1.478,2.536,a*(1.506+c*1.013),.081,2.467,.092)}for(const a of[1.36,3.766])e.box(6763043,s*1.495,a,0,.122,.114,11.186);Ue(e,"B17",s*1.563,2.965,4.541,1.269,.514,s*bt/2,"#673125"),Ue(e,"21 55   150  0417-8",s*1.559,1.74,4.541,1.69,.193,s*bt/2,"#673125"),sh(e,s,t);for(const a of[-1,1])for(let c=0;c<2;c++)(s<0||a<0||c>0)&&oh(e,s*.649,1.394,a*(2.281+c*1.234))}const o=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];e.profile(10067620,o,0,3.783,0,11.357);for(let s=-5;s<=5;s++)e.profile(7502210,o,0,3.801,s*1.125,.045);return{m:e.finish(),wheels:i,door:r,handwheels:t,link:n[0],tail:n[1]}}function gv(){const n=new _r,t=[],e=ts(n,ze,!1,t),i=[];ah(n),n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const r of[-1,1]){n.part(new Qr(.897,1.316,.56,16),16043150,0,2.635,r*4.559,1,1,1,r*bt/2),n.cyl(16768678,0,2.635,r*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,r*3.39,1.305,.037),n.box(it,r*1.106,1.528,0,.114,.421,7.222);for(const o of[-.332,.332])n.cyl(Ft,r*1.435,2.557,o,.027,3.2),n.line(Ft,wt(r*1.435,4.15,o),wt(r*.66,4.56,o),.03);for(let o=0;o<11;o++)n.box(Ft,r*1.45,1.213+o*.282,0,.054,.043,.701);for(const o of[-1,1])n.cyl(Ft,r*.659,4.295,o,.035,.831),n.box(Ft,0,4.697,o,1.344,.057,.056);n.box(Ft,r*.658,4.7,0,.052,.041,2),sh(n,r,i),n.cyl(Ft,r*1.34,1.415,1,.105,.562,"x"),n.cyl(it,r*1.615,1.415,1,.158,.091,"x"),n.cyl(Xt,r*1.667,1.415,1,.108,.038,"x"),Ue(n,"T21",r*1.325,2.63,1.882,.87,.373,r*bt/2,"#4a4841")}return n.box(it,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:t[0],wheels:e,handwheels:i}}function Or(n,t,e,i){const r=M_(t,e,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function yo(n,t,e){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const s=ee(t+o,e),a=s.x-n.m.position.x,c=s.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(t/.46,s.yaw-i,0,"YXZ")}}function xv(n){const t=n===0,e=n===1,i=t?1341877:e?2262135:14109474,r=new _r,o=[10,6,4.2][n],s=t||e?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,s),t){r.box(se,0,2.168,0,o,1.59,s),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(_n,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(it,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(it,a,1.673,1.213,1.016,2.369,.066)}else if(e){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(_n,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(_n,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(t||e)&&r.box(_n,o/2,t?2.122:1.987,.542*a,.071,t?1.192:.726,1.03),r.box(se,o/2,.883,.632*a,.055,.157,.314),r.box(ke,-o/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*o*.318;r.cyl(It,h,l,a*s*.447,l,.285,"z",16),r.cyl(Ft,h,l,a*(s*.447+.155),l*.6,.061,"z",12)}}return r.box(it,o/2,.529,0,.162,.142,s+.032),Xo(r,0,.009,0,o*1.423,s*1.5),r.finish()}function _v(n){const t=yt(n);t.box(Xt,0,.5,0,1.963,.712,1.03),t.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])t.cyl(It,r*.663,.297,o*.469,.293,.18,"z",16),t.cyl(it,r*.663,.297,o*.571,.162,.073,"z"),t.box(it,r*.639,1.458,o*.436,.062,1.479,.063);t.box(it,1.021,1.023,r*.359,.134,2.046,.104),t.box(It,1.572,.175,r*.285,1.138,.058,.141)}t.box(it,0,2.165,0,1.553,.09,1.112),t.box(3157813,-.396,1.129,0,.124,.652,.672),t.box(It,.433,1.024,0,.351,.25,.809),t.cyl(Ft,.308,1.256,0,.037,.346),t.torus(It,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){t.box(16773090,.786,2.066,r*.411,.09,.163,.18),t.box(13383457,-.968,.862,r*.353,.033,.091,.15),t.box(16563218,-.248,.481,r*.529,.814,.425,.034),t.cyl(Ft,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)t.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}Xo(t,0,-.019,0,3.27,1.893,.89),ki(t,-.111,.592,0).scale.set(.845,.84,.845);const i=yt(n);return oh(i,0,0,0),i.finish(),t.finish(),{m:t,load:i}}const zs=-18+3.347;function vv(n,t,e){const i=!t&&e<0,r=t?(e>0?0:5.45)+Mi:-18-e*3.39,o=i?yt(n,zs,.54,Kn+.71):yt(n,r,0,he-e*5.78);o.rotation.y=e>0?bt:0,i?(o.box(it,0,2.08,-.14,.1,1.28,.17),o.box(it,0,2.36,-.4,.14,.124,.64)):(o.box(9866624,0,.029,0,.44,.54,.4),o.cyl(it,0,1.27,0,.068,2.48)),o.box(se,0,2.58,0,.556,1.095,.175),o.box(It,0,2.58,.082,.538,1.038,.112),o.box(it,0,2.58,-.131,.534,1.027,.113),o.box(It,0,1.662,0,.452,.52,.16);for(const a of[-1,1])o.box(se,0,1.662,.09,.062,.49,.024,0,0,a*.63);const s=[2.81,2.35].map(a=>{o.cyl(4278096,0,a,.139,.212,.142,"z",16),o.box(It,0,a+.21,.259,.434,.036,.302,.083);const c=new we(new xr(.17,20),new Mn);return c.position.set(0,a,.215),o.add(c),c.material.color});return o.finish(),a=>{const c=Qn(a,t);s[0].setHex(c?4791062:16720662),s[1].setHex(c?1179509:1060643)}}function Mv(n){const t=[!1,!0].flatMap(c=>[-1,1].map(l=>vv(n,c,l))),e=yt(n);e.box(5657944,0,-.152,he,232,.275,8.416);for(let c=-25;c<=25;c++){const l=c*4.14;(l<-20||l>-15&&l<-2||l>13)&&e.box(se,l,-.009,he,2,.009,.1)}for(const c of[-1,1]){for(const l of[-62,60])e.box(11971473,l,-.118,he+c*4.96,77,.39,1.45),e.box(se,l,-.011,he+c*3.93,77,.018,.11);for(const l of[-18,5.45]){const h=l<0?l+c*4.244:(c>0?5.45:0)+Mi,u=he-c*4.78;e.cyl(it,h,1.646,u,.047,3.39);for(const f of[-1,1])e.box(ke,h,2.68,u,.086,1.845,.247,f*.59),e.box(se,h,2.68,u,.094,1.721,.158,f*.59);e.box(it,h,1.537,u,.296,.506,.667)}e.box(Ft,-18+3.347*c,1.44,Kn,.31,3.46,.312);for(let l=0;l<6;l++)e.box(l%2?Xt:It,-18+3.347*c,.071+l*.244,Kn,.334,.236,.345)}for(const c of[-1,1])e.box(it,zs,.594,Kn+c*.503,.118,1.45,.09),e.cyl(it,zs,1.31,Kn+c*.514,.067,.125,"z");const i=[-1,1].map(c=>{const l=yt(n,zs,1.31,Kn+c*.54);l.torus(Xt,0,0,0,.304,.036);for(const h of[0,bt/3,2*bt/3])l.box(Xt,0,0,0,.56,.036,.035,0,0,h);return l.cyl(it,0,0,0,.092,.17,"z"),l.cyl(It,0,.272,c*.107,.039,.224,"z"),l.finish()}),r=[-1,1].map(c=>{const l=yt(n);l.box(nn,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)l.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return l.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-c*.746),l.finish()});for(const c of[-1,1]){const l=yt(n,Fs,0,Br(c===1));c===1&&(l.rotation.y=bt),l.box(7571330,0,.626,0,.77,1.873,.43),l.box(2636346,0,1.239,-.231,.535,.402,.044),l.cyl(ke,-.138,1.238,-.289,.075,.092,"z"),l.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Ue(l,"W",0,.773,-.233,.487,.338,bt),l.finish()}ki(e,-14.582,-.196,he-8.354,!0).rotation.y=2.421,ki(e,-21.452,1.383,ee(hr).z+3.289,!0).rotation.y=1.951,ki(e,15.84,.362,14.82,!0).rotation.y=bt;for(let c=0;c<3;c++){const l=-26.3-c*.89,h=he+5.51+kt()*.31,u=ki(e,l,.084,h,c%2===1);u.rotation.y=1.35+kt()*.33}e.box(2120092,-27.4,2.61,he+5.836,5.161,.164,1.903);for(const c of[-29.6,-25.2])e.box(it,c,1.298,he+6.577,.093,2.465,.107);e.finish();const o=[0,1,2].map(c=>{const l=xv(c);return n.add(l),l.position.z=he+(c===1?-2:2),c===1&&(l.rotation.y=bt),l}),s=[-18,5.45].map(c=>[-1,1].map(l=>{const h=new Mn({color:11147281});for(const u of[-1,1]){const f=new we(new ra(.113,8,6),h);f.position.set((c<0?c+l*4.244:(l>0?5.45:0)+Mi)+l*.16,1.555,he-l*4.78+u*.166),n.add(f)}return h})),a=_v(n);return c=>{for(const x of t)x(c);for(const x of i)x.rotation.z=c.worksGate*bt*4;r.forEach((x,g)=>x.position.set(-18+(g?1:-1)*(1.644+c.worksGate*3.35),0,Kn-.28)),o.forEach((x,g)=>{x.position.x=c.traffic[g]}),s.forEach((x,g)=>x.forEach((m,p)=>m.color.setHex((g?$s(c):c.heldRoad)&&Math.floor(c.elapsed*2.5)%2===p?16719891:4397851)));const l=c.phase==="done"&&(c.job==="delivery"||c.job==="inbound")?c.timer:0,h=$t(l/3,0,1),u=$t((l-3.2)/3,0,1),f=c.door?ee(c.car).z:ee(hr).z,d=-23.513+4.226*(h-u);a.m.position.set(d,1.402,f),a.load.visible=c.door>0,a.load.position.set(-17.597-4.226*u,1.394+.22*$t((l-2.92)/.28,0,1),f)}}const dl=15840868,$f=13060900,Qs=12080432,Hs=2255021,hc=11182740;function pl(n,t,e,i,r,o,s=se){n.box(s,t,e,i,r+.207,o+.212,.137),n.box(2639195,t,e,i+.087,r,o,.051),n.box(5334646,t-r*.236,e,i+.121,r*.42,o-.081,.016),n.box(s,t,e,i+.124,.057,o,.051),n.box(s,t,e+o*.184,i+.134,r,.054,.05),n.box(s,t,e-o*.5-.071,i+.073,r+.33,.131,.383)}function yv(n){const t=yt(n,22.24,0,21);t.rotation.y=-bt/2,t.box(11642522,0,.05,4,70,.59,8),t.box(se,0,.24,8,70,.27,.451);for(let e=-34;e<35;e+=2)t.box(8486521,e,.348,6.283,.018,.012,3.417);t.box(dl,0,4.032,0,23,8.01,8),t.box(11240035,0,.734,0,23.2,.839,8.198);for(const e of[4.04,7.876])t.box(se,0,e,0,23.33,.271,8.28);for(let e=-3;e<=3;e++)if(pl(t,3.06*e,6,4,1.51,2.22),e%2===0){t.box(7684916,e*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])t.box(_n,e*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else pl(t,e*3.06,2.293,4,1.47,1.846,9916208);for(const e of[-1,1]){t.box(se,e*11.12,4.092,4.079,.523,7.78,.254),t.box($f,0,9.075,e*2.2,24.39,.206,5.04,e*.458);for(let i=-20;i<=20;i++)t.box(11420198,i*.581,9.149,e*2.2,.055,.123,5.09,e*.458);t.profile(dl,[[-4,0],[0,2.093],[4,0]],e*11.47,7.97,0,.08,0,bt/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])t.box(_n,e*11.523,r,i,.115,1.94,1.42);t.box(9782577,e*6.53,9.89,-.897,.743,2.29,.755),t.box(6567723,e*6.53,11.114,-.897,.9,.221,.903)}for(const e of[-8,-4,0,4,8])t.box(8796713,e,9.544,2.94,1.65,1.419,1.093),t.box(_n,e,9.595,3.498,1.33,1.108,.041),t.box(5254949,e,9.595,3.54,.09,1.105,.092),t.box(6437425,e,10.318,2.788,2.04,.16,1.862,.079);t.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const e of[-9.8,-6,-2.19,2.19,6,9.8])t.line(it,wt(e,2.65,4.1),wt(e,3.621,5.727),.062),t.box(it,e,3.664,5.06,.101,.096,2.03);Ue(t,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const e of[-15,14,20]){t.box(nn,e,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)t.box(nn,e,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])t.box(it,e+i*.931,.593,6.109,.09,.51,.451);t.box(9667702,e+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)t.stone(Cn([4618025,6787363,15751212]),e+1.717+kt()*.535,1+kt()*.249,5.75+kt()*.523,.197,.161,.18)}for(const e of[-25,-13,13,25])t.cyl(nn,e,2.62,7.142,.052,5.123),t.box(it,e,5.123,7.142,.834,.14,.349),t.box(se,e,5.047,7.142,.713,.071,.281),t.box(Hs,e,2.921,7.13,.596,.661,.063),Ue(t,"1",e,2.922,7.175,.528,.59,0,"#154879");t.finish()}function bv(n){for(let t=-3;t<6;t++){const e=yt(n,52+kt()*14,0,t*31);e.rotation.y=-bt/2;const i=Cn([15061169,12235941,14604737]),r=4+Math.floor(kt()*4);e.box(i,0,r*1.464,0,24.36,r*2.929,9.83),e.box(it,0,r*2.928,0,24.58,.247,10.121);for(let s=0;s<r;s++)for(let a=-3;a<=3;a++){const c=1.485+s*2.93;e.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),e.box(se,a*3.176,c,5.01,.073,1.593,.091),e.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(e.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),e.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}e.finish(!1);const o=yt(n,28,0,t*26+5+(t===2?-3:0));o.rotation.y=-bt/2,o.box(Cn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const s of[-4,-1,2,5])pl(o,s,2.15,3.54,1.388,1.916,8409660);for(const s of[-1,1])o.box($f,1,4.946,s*1.885,15.07,.182,4.122,s*.416);o.profile(dl,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,bt/2),o.box(Qs,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function Cs(n,t,e,i){const r=yt(n,t,0,e);r.box(Qs,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const s=(o-i/2)*6+3;r.profile(Qs,[[-3,0],[2.98,2.73],[3,0]],s,7.79,0,14.017),r.box(8558240,s,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,s+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,s,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,s-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,s,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,s-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(Cn([12937797,11029801,11356714]),s-2.642+kt()*5.24,6.797+kt()*.954,c-.048*a,.396,.147,.087)}}for(const o of[-1,1]){const s=(i*3+.09)*o;for(let a=0;a<3;a++){r.box(_n,s,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,s,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,s+o*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,s+o*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function Hu(n,t,e,i){const r=yt(n,t,0,e);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function Gu(n,t,e){const i=yt(n,t,0,e);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(se,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const s of[1.042,5.693,10.356])i.torus(11311225,0,s,o,2.576,.04,"y");i.torus(Xt,0,11.39,o,2.403,.046,"y");for(let s=0;s<12;s++)i.cyl(Xt,Math.sin(s*bt/6)*2.403,10.881,o+Math.cos(s*bt/6)*2.401,.026,1.017);i.cyl(Xt,2.78,5.789,o,.113,11.81),i.cyl(Xt,1.415,11.675,o,.114,2.94,"x")}i.cyl(nn,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Ft,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Ft,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function Sv(n){const t=ee(hr).z,e=yt(n,-18,0,t);e.box(12103586,-4.809,.541,0,6.002,1.442,32),e.box(13878441,-4.835,1.307,0,6.08,.133,32);for(let s=-32;s<32;s++)e.box(s%2?Xt:It,-1.792,1.238,.245+s*.5,.044,.224,.49);e.box(Qs,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){e.box(Hs,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),e.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),e.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let a=0;a<19;a++)e.box(it,-7.501,7.48,s*(.418+a*.835),.081,2.453,.063);e.box(it,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const a=s*6.669;if(e.box(s===0?2432800:2512248,-7.534,3.434,a,.228,4.144,4.394),e.box(Hs,-7.248,5.5,a,.466,.309,4.829),s!==-1&&s!==0)for(let c=0;c<3;c++)oh(e,-5.8+c*1.223,1.39,a+2.122)}e.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),e.box(Hs,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const a=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);e.box(1394557,-2.718,4.27275,a,.157,3.3985,.17),e.box(1857418,-4.663,5.849,a,6.303,.222,.161,0,0,-.065),e.line(1856384,wt(-2.741,4.296,a),wt(-4.506,5.83,a),.082);for(let c=0;c<6;c++)e.box(c%2?Xt:It,-2.718,1.4735+c*.2,a,.157,.2,.17)}for(const s of[-12,-6,0,6,12])e.box(it,-4.165,5.981,s,.5,.09,1.76),e.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new Hl(16771519,11,8);i.position.set(-4.165,5.704,0),e.add(i),Ue(e,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,bt,"#11518b"),Ue(e,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,bt/2,"#144889");const r=Vl(.49,.22);for(const s of[-1,1])e.box(Xt,r,.533,s*1.2,.137,1.63,.159),e.box(It,r,.659,s*1.2,.173,.294,.191),e.box(Xt,r,-.238,s*1.2,1.02,.064,.16);fa(e,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),e.finish();const o=yt(n,-19.73,1.404,t);return o.box(Ft,0,0,0,.654,.039,1.903),o.finish(!1),o}function Ev(n){yv(n),bv(n),Cs(n,-38,41,4),Cs(n,-10.51,89,1),Cs(n,-36,-18,5),Cs(n,-7.5,147,1),Hu(n,-11,104,30),Hu(n,-39,51,38),Gu(n,-11,119),Gu(n,-34,6);const t=Sv(n),e=yt(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-he)<7||(e.box(9602939,-24,.743,o,.213,2.018,1.977),e.box(hc,-24,1.727,o,.32,.127,2.02),e.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?Rn(e,-23.204,o,12+kt()*4,!0):r%3===0&&gi(e,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&Rn(e,o<58?-25.63:-4.304,o,10+kt()*6,!0)}const i=Kn+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const s=-18+r*(3.35+o*2.16);e.box(8486e3,s,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)e.box(a===0?9340282:11775384,s+r*1.08,.008+a*.439,i,2.087,.428,.092);e.box(hc,s+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&gi(e,s,i-.94,1.26)}e.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)e.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);e.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;e.box(hc,-10.6,.752,o,.121,2.06,.121);for(let s=0;s<6;s++)e.box(5268044,-10.6,.028+s*.326,o-1.375,.023,.021,2.75);r%3===1&&Rn(e,-13.8,o,10+kt()*4,!0),r%4!==0&&gi(e,-11.33,o,1.1+kt()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;Rn(e,o,-82-r*1.61,8.9+kt()*4.2,!0),gi(e,o*.87,-78-r*1.84,1.26)}e.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)e.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=ee(r,!0,-3.65);e.cyl(5661540,o.x,3.296,o.z,.073,7.1),e.line(Ft,wt(o.x,6.81,o.z),wt(o.x+1.21,7.44,o.z),.061),e.box(it,o.x+1.45,7.451,o.z,.824,.138,.291),e.box(se,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=ee(r,!0,-6).x;r<79&&r!==22&&gi(e,o,r,1.092)}return e.finish(),r=>{t.visible=r.door>.85,t.position.z=ee(r.car).z}}function wv(){const n=new _r,t=[],e=ts(n,Jo,!0,t),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(se,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Ft,0,3.72,0,3.08,.21,13.37),n.box(it,0,3.883,0,2.48,.17,12.54),n.box(It,0,3.998,0,1.85,.19,4.43);for(let a=-10;a<=10;a++)n.box(Ft,0,4.119,a*.208,1.82,.073,.065);const s=[];for(const a of[-1,1]){const c=a*6.641;n.box(o,0,2.54,c,2.989,1.98,.087),n.box(r,0,2.969,c+a*.058,2.756,1.005,.092),n.box(r,0,3.535,c+a*.1,3.07,.094,.28),Ue(n,"V 43",0,2.069,c+a*.052,.939,.354,a>0?0:bt,"#173a60");const l=[];for(const h of[-1,1]){n.box(_n,h*.671,2.97,c+a*.112,1.232,.809,.044),n.line(It,wt(h*.253,2.591,c+a*.14),wt(h*.971,3.095,c+a*.14),.022);const u=h*1.521;n.box(r,u,3,a*5.85,.031,1,1.22),n.box(_n,h*1.546,3,a*5.85,.029,.846,1.075),n.box(r,u,2.592,a*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,a*4.592,.042,1.966,.872),n.box(_n,h*1.585,3,a*4.592,.04,.796,.66);for(const f of[-.54,.54])n.cyl(Ft,h*1.59,1.82,a*4.592+f,.024,1.57);for(const f of[.6,.905,1.21])n.box(Ft,1.41*h,f,a*4.592,.249,.068,.82)}for(const[h,u]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(it,h,u,c+a*.083,.19,.25,"z",12);const f=new Mn,d=new we(new xr(.138,12),f);d.position.set(h,u,c+a*.219),d.rotation.y=a>0?0:bt,n.add(d),l.push(f)}s.push(l);for(let h=-3;h<=3;h++){n.box(it,1.527*a,3,h*1.095,.042,.946,.945);for(let u=0;u<7;u++)n.box(Ft,1.564*a,2.613+u*.123,h*1.095,.051,.053,.9)}Ue(n,"V 43",a*1.544,1.815,0,1.17,.423,a*bt/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,a*.713,4.122,h,.088,.341);for(let u=0;u<4;u++)n.cyl(6566176,a*.713,4+u*.078,h,.139,.037)}n.box(it,0,4.317,a*3.96,1.872,.094,2.039)}for(const a of[-1,1]){const c=a*.558;for(const l of[-1,1]){const h=wt(c,5.05,3.96+l*1.497);n.line(ke,wt(c,4.367,3.96+l*.443),h,.055),n.line(ke,h,wt(c,5.66,3.96+l*.132),.048),n.cyl(ke,0,5.05,3.96+l*1.497,.056,1.217,"x"),n.line(it,wt(c,4.39,-3.96+l*.309),wt(c,4.48,-3.96-l*1.37),.053)}n.line(Ft,wt(a*.96,5.727,3.96),wt(a*1.2,5.54,3.96),.037)}return n.box(it,0,5.717,3.96,1.984,.1,.29),n.box(It,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:e,link:t[0],lights(a){s.forEach((c,l)=>c.forEach((h,u)=>h.color.setHex(l===1===a?16774583:u===2?3487289:15868177)))}}}function ml(n,t,e,i,r){const o=yt(n,t,e,i);for(let s=0;s<5;s++)for(let a=0;a<5;a++){const c=(s-2)*.405,l=.196+a*.378;if(r){const h=8.6+(s*3+a*2)%5*.145;o.cyl([9521190,11295018,8470564][(s+a)%3],c,l,0,.202,h,"z",10);for(const u of[-1,1])o.cyl(15251321,c,l,u*h/2,.172,.011,"z",10),o.cyl(13207891,c,l,u*(h/2+.009),.088,.011,"z",10)}else o.box((s+a)%2?14259527:16104307,c,l,0,.393,.361,8.8)}for(const s of[-3.24,3.24])o.box(it,0,.963,s,2.071,1.971,.092),o.box(Ft,0,1.965,s,.481,.06,.174);return o.finish()}function Tv(){const n=new _r,t=[],e=[],i=ts(n,ze,!1,t);ah(n,!0),n.box(9983530,0,1.338,0,2.744,.114,11.22);for(const r of[-1,1]){n.box(nn,0,2.139,r*5.521,2.756,1.621,.171);for(let o=-2;o<=2;o++)n.box(it,o*.574,2.144,r*5.622,.106,1.62,.082);n.box(nn,r*1.378,1.339,0,.09,.328,11.21);for(const o of[-4.15,-2.13,0,2.13,4.15])n.box(nn,r*1.303,2.041,o,.137,2.313,.159),n.box(Xt,r*1.303,3.185,o,.143,.11,.165);Ue(n,"G32",r*1.456,1.29,3.052,1.272,.412,r*bt/2,"#123e35"),sh(n,r,e)}return{m:n.finish(),wheels:i,link:t[0],handwheels:e,logs:ml(n,0,1.414,0,!0),boards:ml(n,0,1.414,0,!1)}}function Av(n,t){const e=ee(Hi),i=yt(n,e.x,0,e.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){h<0&&i.box(o,-4.84,6.62,h,4.305,.374,.488);for(const u of[h<0?-6.75:-2.81,6.51]){i.box(10328201,u,.189,h,.79,.712,.849),i.box(o,u,3.447,h,.403,5.815,.458);for(const f of[-1,1])i.line(o,wt(u,5.103,h),wt(u,6.44,h+f*1.74),.114)}i.box(o,1.853,6.62,h,9.8,.374,.488);for(let u=0;u<4;u++)i.box(u%2?It:Xt,6.51,.66+u*.241,h,.431,.241,.502);Ue(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?bt:0,"#13554c")}for(const h of[-2.81,6.51])i.box(o,h,6.407,0,.509,.359,22.72),i.box(Ft,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(it,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,11.88])ml(i,4.402,-.069,h,!1);ki(i,5.94,-.09,6.23,!0).rotation.y=bt;const s=yt(i);for(const h of[-.624,.624])s.box(r,1.84,7.084,h,9.868,.71,.339);for(const h of[-2.81,6.51]){s.box(it,h,6.88,0,.54,.36,2.33);for(const u of[-.87,.87])s.cyl(Ft,h,6.865,u,.183,.694,"x")}s.box(r,5.98,5.915,0,1.31,1.96,1.621),s.box(_n,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])s.box(r,5.329,6.041,h,.082,1.28,.079);const a=yt(s);a.box(it,0,7.554,0,1.731,.282,1.958),a.cyl(r,0,7.967,0,.431,1.572,"z");const c=yt(a,0,7.43);for(const h of[-.508,.508])c.cyl(It,h,-.5,0,.029,1);const l=yt(a);l.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let u=0;u<7;u++)l.box(u%2?Xt:It,(u-3)*.184,-.17,h,.184,.192,.216);for(const h of[c,l,a,s,i])h.finish();return h=>{const u=h.job==="inbound",f=u?h.millTime:0,d=(b,_)=>{const M=$t((f-b)/_,0,1);return M*M*(3-2*M)},x=(h.tail-Hi)*d(0,1.8)*(1-d(6,3.6));s.position.z=x;const g=d(3.4,2.5),m=d(6,3.6),p=d(9.7,3.3),w=1.414+2.15*g-3.32*p;l.position.y=w+2.26+2.08*(1-d(1.8,1.6)+d(13,2)),c.scale.y=7.43-l.position.y,a.position.x=4.31*m,t.logs.visible=u,t.boards.visible=!u,t.logs.position.set(a.position.x,w,f>0?x+Hi-h.tail:0)}}function Rv(n){const t=new m_({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new Bp,i=new An(41,1,.092,390),r=new xi,o=new xi,s=new ia([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([U,at])=>new ut(U,at))),a=new Ko(s,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new Mn({color:1256242}),l=new Mn({color:16763441}),h=new we(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,o.add(h,new we(a,[l,c]));const u=new we(new kl(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(o,u),e.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function d(U){r.visible=!!U,U&&(r.position.set(U.x,0,U.z),o.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),o.rotation.y=Math.atan2(i.position.x-U.x,i.position.z-U.z))}const x=Q_(e,t),g=pv(),m=sv(g.m),p=mv(),w=gv(),b=Tv(),_=wv(),M=Av(e,b);e.add(b.m,_.m);const T=iv(e);Or(w.m,rr,"three",3.75);const A=g.hose.clone();A.position.z=ze/2,p.m.add(A),e.add(g.m,p.m,w.m),tv(e);const C=rv(e),E=nv(e),y=uv(e),L=Ev(e),k=Mv(e),H=()=>{const U=innerWidth,at=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(U*at)))),t.setSize(U,at,!1),i.aspect=U/at,i.updateProjectionMatrix()};H(),window.addEventListener("resize",H);let K=0,V;function q(U){const at=$o(U);Or(g.m,U.s,at,2.93);const mt=Ce(U)?w:p,vt=Ce(U)?p:w,Vt=jl(U);Or(mt.m,U.car,Vt,3.75),vt.m.visible=!$n(U),b.m.visible=$n(U),_.m.visible=$n(U),$n(U)&&(Or(b.m,U.tail,sl(U),3.75),yo(b,U.tail,sl(U)),Or(_.m,U.electric,"main",4.04),yo(_,U.electric,"main"),_.lights(U.phase==="departure"&&U.timer<21),_.link.rotation.x=Lu(U)?-Math.PI/2:0,b.handwheels.forEach(Y=>Y.rotation.x=U.tailBrake?0:7.78),b.link.position.x=U.paired?.14:0),M(U),Or(vt.m,rr,"three",3.75),yo(g,U.s,at),yo(mt,U.car,Vt),yo(vt,rr,"three");const Zt=V!==U.job||U.elapsed<=0||U.elapsed<K?1:U.elapsed-K;V=U.job,K=U.elapsed;const ae=(Y,tt,St)=>Y+nr.clamp(tt-Y,-Zt*St,Zt*St);g.link.rotation.x=ae(g.link.rotation.x,U.coupled?-Math.PI/2:0,5),g.hose.visible=U.coupled,p.tail.rotation.x=ae(p.tail.rotation.x,U.joined||U.paired?-Math.PI/2:0,5),vt.link.position.x=U.joined?.14:0,A.visible=U.joined||U.paired,mt.link.position.x=U.coupled||Lu(U)?.14:0,vt.handwheels.forEach(Y=>Y.rotation.x=0),mt.handwheels.forEach(Y=>Y.rotation.x=ae(Y.rotation.x,U.handbrake?0:7.78,14)),p.door.position.z=-3.13*U.door,g.lights(U.battery),m.update(U),y(U),C(U),E(U),L(U),k(U);const re=Qe(U)?_.m:U.job==="outbound"&&U.phase==="done"?g.m:(U.phase==="done"||U.phase==="transfer")&&U.job!=="shed"?mt.m:g.m;x(re.position.x,re.position.z)}function $(U,at,mt){g.doors.forEach((vt,Vt)=>{const Zt=Vt===0?-1:1,ae=U===Zt?at:0,re=nr.smoothstep(mt*Zt,1.08,1.35);g.panes[Vt].position.y=3.201-re*1.14,vt.position.set(-Zt*Math.min(1,ae*6)*.157,0,-1.11*ae)})}return{scene:e,renderer:t,camera:i,loco:g.m,car:p.m,tank:w.m,flat:b.m,electric:_.m,worker:T,waypoint:d,controls:m,update:q,cabDoor:$}}function Cv(n,t,e){const i=n.phase,r=pe(n),o=me(n),s=Ce(n),a=aa(n),c={arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:Ln(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",stow:"Leave both wagons on track 3",dispatch:"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 2",request:n.job==="inbound"?"Receive B17 and G32 on 3":n.job==="outbound"?"Collect B17 and G32":s?"Track 2 → Oil depot L":o?"Shed → Track 2":r?"Warehouse W → Track 3":"Track 2 → Warehouse W",approach:Ks(n)?n.coupled?"Release "+a+"’s handbrake":"Couple "+a:"Approach "+a,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Bn(n)?"Stop clear of the road":r||n.job==="inbound"?"Pull clear of J3":"Pull clear of the points",setting:s||n.job==="inbound"?"Setting the works lead":r?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:s||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":Ln(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Pull clear of the pump":o?"Return to the shed":r?"Pull the diesel clear of J3":"Pull clear of the platform",done:n.job==="inbound"?"G32 at F · B17 at W":n.job==="outbound"?"Electric freight departed":s?"T21 empty at depot L":o?"Diesel secured in the shed":r?"B17 and T21 on track 3":"B17 delivered to warehouse W"},l=i==="spot"&&!s&&!n.paired&&!Me(n),h=i==="spot"&&(n.heldRoad||Qo(n))&&!js(n),u=i==="returnGate"&&t.seated&&n.s>qr+4,f=u||!Me(n)&&(i==="shove"||l||h);let d=dr(n)&&!l?"Reopen the road":c[i];u&&(d="Draw up short of the gate"),h&&(!Me(n)||!n.heldRoad)&&(d="Move clear of the works gate");const x=or(n);x&&Me(n)&&(d={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[x]);const g=(A,C,E)=>({objective:d,key:A,hint:C,metres:E});if(n.gateMotion){const A=n.gateMotion>0;d=(A?"Opening ":"Closing ")+(o?"shed doors":"works gate");const C=o?n.shedDoors:n.worksGate;return g("",Math.round(100*(A?C:1-C))+"%")}if(n.overrun&&t.seated)return d=n.incident,n.v!==0?n.overrun.direction===n.dir?g("","Emergency braking"):g("Space","Brake once clear"):n.overrun.direction===n.dir?g("KeyX","Reverse to clear the limit"):g("KeyW","Move back clear");if(Qe(n)){const A=ua(n);if(e!=null&&e.manual&&!A)return g("KeyT","Return to driver");if(!A)return g("KeyC",t.outside?"Cab view":"Watch track 3");if(d={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to B17",release:"Release B17’s handbrake"}[A],!(e!=null&&e.manual))return e!=null&&e.auto?g("","Flagman at work"):g("KeyK","Send flagman · T to take over")}if(i==="throw")return g("","Wait for the horizontal bar");if(i==="transfer"){const{time:A,tonnes:C}=Of(n);return d=A<3?"Connecting the hose":A>=15?"Stowing the hose":"Oil received · "+C.toFixed(1)+" / "+Wl+" t",g("KeyC",t.outside?"Cab view":"Watch the pump")}if(i==="done")return g("KeyO",o?"Shed record":r?"Departure record":"Delivery record");if(t.busy)return g("",t.seated?"Boarding":"Climbing down");if(i==="protect"&&!Qn(n)||i==="setting")return g("",i==="protect"?"Wait for crossing green":"Wait for the signal");const m=f?null:nh(n);if(e!=null&&e.returning&&t.seated)return g("",e.walking?"Flagman walking to the last wagon":"Flagman boarding");if(e!=null&&e.auto)return g("","Flagman at work");if(e!=null&&e.manual&&!xn(n))return g("KeyT","Return to driver");if(n.signalling){if(Bn(n))return g("KeyE","Step down at the crossing");const A=Math.max(0,hn(n)-n.s);if(d=i==="fetch"?"Flagman · G32":"Flagman · T21",Ln(n)&&Me(n))return g("KeyE","Step down to couple",0);if(n.flag==="stop"&&!Me(n))return g("","Stopping",A);const C=ll(n);return C==="stop"?g("Space","Signal stop",A):C==="slow"&&n.flag!=="slow"?g("KeyS","Signal slow",A):n.flag==="stop"?g("KeyW","Signal approach",A):g("",n.flag==="slow"?"Watch the buffer gap":i==="fetch"?"Approaching G32":"Approaching T21",A)}if(!t.seated){if(t.outside)return g("KeyC","Return to first person");const A=t.destinationNow(n);if(A==="path"||A==="bend")return d=A==="bend"?"Follow the curve":r?"Walk to the crossing path":"Walk back across the road",g("KeyQ","Face the path",t.distance(A,n));const C={points:"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:i==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:Qe(n)?"electric coupling":"diesel coupling"};if(!t.near(A,n))return d="Walk to the "+C[A],g("KeyQ","Face "+C[A],t.distance(A,n));const E={points:"Set I1 for L",couple:"Couple "+a+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:Qe(n)?"Uncouple the electric":"Uncouple the diesel",join:i==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:i==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return g("KeyE",E[A])}if(Bn(n)&&dr(n)&&Me(n))return g("KeyT","Work from the last wagon");if(i==="fetch"&&Ln(n)&&Me(n))return g("KeyK","Send flagman to G32");if(x&&Me(n))return g("KeyE","Climb down");if(i==="cold"){if(!n.battery)return g("KeyY","Connect battery");if(n.starter)return g("","Cranking");if(!n.running)return g("KeyY","Start diesel");if(n.air<1)return g("","Building air · "+Math.floor(n.air*100)+"%")}if(i==="shutdown")return n.parked?g("KeyY",n.running?"Stop diesel":"Isolate battery"):g("KeyP","Set engine handbrake");if(n.parked)return g("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!Me(n))return g("Space","Set at least 50% brake");if(i==="neck"&&Me(n))return g("KeyR","Request the neck");if(i==="dispatch")return g("KeyR","Call electric locomotive");if(i==="request")return g("KeyR",n.job==="inbound"?"Admit inbound freight":r?"Request B17 release":"Radio for track 2");const p=Pn(n)&&ll(n)==="stop",w=Math.abs(n.s-hn(n)),b=n.v*(hn(n)-n.s)>0,_=i==="approach"||Pn(n),M=b&&w<=Gf(n)+Math.abs(n.v)*.46&&(!_||Math.abs(n.v)*3.6>3);if(!Me(n)&&(!f&&Pu(n)||m||p||M||f&&(w<1||n.v!==0&&(n.s-hn(n))*n.v>0)))return g(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-hn(n)));if(m)return g("KeyE","Climb down");if(Pu(n)&&i==="draw")return g("KeyR",r?"Request track 3":s||n.job==="inbound"?"Request works lead":"Request route to W");const T=Math.abs(n.s-hn(n));if(al(n)!==n.dir)return Me(n)?g("KeyX",al(n)===1?"Select reverse":"Select forward",T):g("Space","Stop to change direction",T);if(!n.power&&!n.v)return g("KeyW",n.dir===1?"Reverse slowly":"Apply power",T);if(n.brake===1)return g("","Braking",T);if(Math.abs(n.v)*3.6>cl(n)+.3&&n.brake<.5)return g("BracketRight","Ease down",T);if(i==="withdraw"&&!r&&!o&&T>16&&n.power===1)return g("","Pull clear",T);if(i==="approach"&&!Ks(n)&&T<16)return g("","Close the buffer gap",T);if((i==="stage"||i==="withdraw"&&o)&&T<4)return g("","Watch the buffers",T);if(s&&i==="pump"&&T<4)return g("","Watch the pump",T);if((s||n.paired)&&i==="spot"&&T<3)return g("","Stop clear of the road",T);if(i==="spot"&&T<3)return g("","Watch the door mark",T);if(n.power<3&&T>16&&Math.abs(n.v)*3.6<10&&!n.brake)return g("KeyW","Increase power",T);if(Pn(n)&&T>11&&!t.external){if(!t.rear)return g("KeyF","Look back for flags",T);if(t.stance!==2)return g("LeftWindow","Lean out for flags",T)}return Pn(n)&&T<=11?g("","Watch the buffer gap",T):!t.external&&Math.abs(t.stance)<2&&n.dir===1&&n.coupled?g("KeyC","View leading wagon",T):!t.external&&t.rear!==(n.dir===1)?g("KeyF",t.rear?"Look ahead":"Look back",T):g("",i==="pump"?"Approaching pump L":i==="spot"?"Approaching the platform":i==="withdraw"?"Withdrawing":i==="assemble"?"Approaching T21":i==="fetch"?"Approaching G32":i==="mill"?"Approaching the crane":"Watch the clearance",T)}function Pv(n){const t=me(n),e=t?-100:-60,i=(a,c)=>{const l=ee(a,c);return $n(n)?{x:114+l.z*1.685,y:99+l.x*(l.x>0?6.35:3.14)}:Ce(n)?{x:95+l.z*1.371,y:105+l.x*(l.x>0?6:2.17)}:{x:t?184+l.z*1.69:145+l.z*2.12,y:94+l.x*(l.x>0?7.8:3)}},r=(a,c)=>{let l="";for(let h=e;h<=c;h++){const{x:u,y:f}=i(h,a);l+=(h===e?"M":"L")+u.toFixed(1)+" "+f.toFixed(1)}return l},o=(a,c,l,h)=>{const{x:u,y:f}=i(a,c),d=i(a-1,c),x=i(a+1,c),g=Math.atan2(x.y-d.y,x.x-d.x)*180/Math.PI;return`<rect fill="${l}" transform="translate(${u} ${f}) rotate(${g})" x="${-h/2}" y="-6" width="${h}" height="12" rx="2"/>`},s=$o(n);if($n(n)){const a=Qe(n)||n.phase==="dispatch"||n.job==="outbound"&&n.phase==="done"?"main":s;return`<svg viewBox="0 0 408 165" role="img" aria-label="Through track 3, crossover to the neck and works lead to W and F">
    <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M227 16V150"/>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${r(!1,120)}${r(!0,167)}${r("oil",155)}${r("three",120)}${r("main",163)}"/>
      <path stroke="#116458" d="${r(a,a===!0||a==="main"?163:120)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="5" d="M265 30H303 M347 30H377"/>
    <text x="13" y="83">Neck</text><text x="78" y="82">J3</text><text x="118" y="120">J</text>
    <text x="287" y="86">Track 2</text><text x="316" y="155">Track 3</text>
    <text x="199" y="13">Road</text><text x="277" y="21">W</text><text x="311" y="63">I1</text><text x="356" y="21">F</text>
    ${o(n.s,s,"#bc3725",19)}
    ${o(n.car,jl(n),"#7e3d21",20)}
    ${o(n.tail,sl(n),"#c38121",20)}
    ${o(n.electric,"main","#175b9c",24)}
    </svg>`}if(Ce(n)){const a=s==="oil"?Vn+15:s?Ye:96;return`<svg viewBox="0 0 408 162" role="img" aria-label="Track 2 to the works lead via J. Stop at W, then set I1 for oil depot L.">
      <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M188 15V156"/>
      <g stroke="#8d816f" stroke-width="4" fill="none">
        <path d="${r(!1,96)}${r(!0,Ye+42)}${r("three",96)}${r("main",96)}${r("oil",Vn+15)}"/>
        <path stroke="#116458" d="${r(s,a)}"/>
      </g>
      <path stroke="#bf8839" stroke-width="5" d="M220 55H253 M358 15H382"/>
      <text x="19" y="88">Neck</text><text x="58" y="124">J3</text><text x="92" y="124">J</text>
      <text x="239" y="109">Track 2</text><text x="239" y="142">Track 3</text>
      <text x="146" y="34">Road</text><text x="228" y="45">W</text><text x="258" y="84">I1</text><text x="333" y="52">L · Oil depot</text>
      ${o(n.s,s,"#bc3725",15)}
      ${o(n.car,s,"#c38121",16)}
      ${o(rr,"three","#7e3d21",16)}
      </svg>`}return`<svg viewBox="0 0 408 160" role="img" aria-label="Yard diagram. The current route is highlighted.">
    <g transform="translate(${t?12:0},0)"><path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M286 9V150"/></g>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${r(!1,112)}${r(!0,116)}${r("three",112)}${r("main",112)}"/>
      <path stroke="#116458" d="${r(s,s===!0?116:112)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="6" d="${t?"M322 29H381":"M319 29H388"}"/>
    ${t?'<rect x="21" y="81" width="42" height="26" stroke="#315454" fill="none" stroke-width="2"/><text x="26" y="72">Shed</text><text x="249" y="78">B17</text>':""}
    <g transform="translate(${t?52:0},0)"><text x="17" y="78">Neck</text><text x="85" y="76">J3</text><text x="140" y="115">J</text></g>
    <text x="329" y="116">Track 2</text><text x="329" y="155">Track 3</text>
    <text x="233" y="21">Road</text><text x="316" y="18">Warehouse</text>
    ${o(n.s,s,"#bc3725",23)}
    ${o(n.car,s,"#7e3d21",24)}
    ${o(rr,"three","#c38121",24)}
  </svg>`}function Lv(n){const t=pe(n),e=n.job==="inbound"?[["Radio for the electric freight on track 3",["request"]],["Flagman · Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||Qo(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:n.job==="outbound"?[["Collect B17 from warehouse W",["request","approach"]],["Push to F. Have the flagman couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Flagman · Couple the electric and release B17",["departure"]]]:Ce(n)?[["Request track 2 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:me(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 2, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:t?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]],i=n.phase==="done",r=i?e.length:$n(n)?e.findIndex(([,c])=>c.includes(n.phase)):n.phase==="assemble"&&Ln(n)?5:Bn(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:e.findIndex(([,c])=>c.includes(n.phase)),o=e.map(([c],l)=>`<div class="entry ${r>l?"done":r===l?"active":""}"><strong>${c}</strong><span>${r>l?"✓":r===l?"Current":""}</span></div>`).join(""),s=n.job==="inbound"?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":n.job==="outbound"?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Ce(n)?"<strong>Track 2 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":me(n)?"<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":t?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=n.job==="inbound"?"G32 delivered to F and B17 to W.":n.job==="outbound"?"Electric departed with B17 and G32.":Ce(n)?"Depot L received 24 t. T21 empty, hose stowed.":me(n)?"B17 secured on track 2. Diesel shut down and shed closed.":t?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.";return"<p>"+s+"</p>"+Pv(n)+o+(i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:$n(n)?"<p>Red diesel · Blue electric · Brown B17 · Gold G32</p>":"<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>")}const Dv=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Crew role / send flagman","T / K"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,t])=>'<div class="entry"><span>'+n+"</span><strong>"+t+"</strong></div>").join("")+"<p>A and D follow the view. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class Iv{constructor(){Yt(this,"muted",!1);Yt(this,"audio");Yt(this,"bus");Yt(this,"motor");Yt(this,"tremolo");Yt(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const t=this.audio=new AudioContext,e=this.bus=t.createGain();e.gain.value=.3,e.connect(t.destination);const i=this.gain=t.createGain();i.gain.value=0,i.connect(e);const r=this.motor=t.createOscillator();r.setPeriodicWave(t.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=t.createOscillator(),s=t.createGain();o.frequency.value=8.75,s.gain.value=.03,o.connect(s).connect(i.gain),this.tremolo=s,o.start()}update(t,e){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(e||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(t.running||t.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(t.starter?12+(1.7-t.starter)*6:31+t.power*5+Math.abs(t.v),r,.31),this.gain.gain.setTargetAtTime(t.running?.09+t.power*.014:t.starter?.106:0,r,.28)}tone(t,e=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),s=r.createGain(),a=r.currentTime;o.type="triangle",o.frequency.value=t,s.gain.value=0,s.gain.linearRampToValueAtTime(i,a+.012),s.gain.setValueAtTime(i*.81,a+e*.63),s.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(s).connect(this.bus),o.start(),o.stop(a+e)}}const Ht=n=>document.getElementById(n),Ne=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Si=Ht("game"),ch=Ht("loading");function Uv(){try{return Rv(Si)}catch(n){throw ch.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const Ie=Uv(),Re=new Iv,D=sa();Ie.update(D);const ta=()=>new G_(Ie.camera,Ie.loco,Ce(D)?Ie.tank:Ie.car,$n(D)?Ie.flat:Ce(D)?Ie.car:Ie.tank,D,Ie.electric);let Tt=ta(),ue=new Yf(ta(),D);const un=()=>ue.view(Tt,D),lh=()=>Cv(D,un(),ue),zn=new Set,Xe=Ht("panel"),da=Ht("action"),uc=Ht("primary"),pi=Ht("secondary");let pa=0,hh=0,Gs=0,gl=performance.now();function De(n,t=2.4){Ne(Ht("notice"),n),pa=t}const Vs={delivery:{num:"07",name:"Deliver B17",desc:"Track 2 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 2 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 2 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup"}},Ni=n=>Vs[n].num,xl=n=>"industry/order-"+Ni(n)+"/v1",Zf="industry/last-order";function ln(){try{localStorage.setItem(Zf,D.job),D.phase==="done"||D.phase==="request"&&!me(D)||D.phase==="cold"&&!Tt.seated&&!D.battery&&D.elapsed===0?localStorage.removeItem(xl(D.job)):localStorage.setItem(xl(D.job),JSON.stringify({sim:D,crew:ue.save(),seated:Tt.seated,position:Tt.pos.toArray(),yaw:Tt.yaw,pitch:Tt.pitch,stance:Tt.stance}))}catch{}hh=D.elapsed}function Qf(n){try{const t=localStorage.getItem(xl(n));if(!t)return;const e=JSON.parse(t),i=T_(n,e.sim);return i.job!==n||!Object.keys(sa()).every(r=>typeof i[r]==typeof D[r])||!["arrival","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...e,sim:i}}catch{return}}function Ao(n,t=!0){sr();const e=t?Qf(n):void 0;Object.assign(D,sa(n),e==null?void 0:e.sim),Gs=pa=0,hh=D.elapsed,Ie.update(D),Tt=ta(),ue=new Yf(ta(),D),ue.restore(e==null?void 0:e.crew),document.title="Industry · Order "+Ni(n),Ne(Ht("wagonCode"),$n(D)?"B17 + G32":aa(D)),Ne(Ht("orderNumber"),"Order "+Ni(n)),e&&(e.seated||!Me(D)?Tt.board(D,!0):(Tt.pos.copy(Tt.destination("ladder",D)),Array.isArray(e.position)&&e.position.length===3&&e.position.every(Number.isFinite)&&Tt.pos.fromArray(e.position),Tt.fov=65),Number.isFinite(e.yaw)&&Number.isFinite(e.pitch)&&(Tt.yaw=e.yaw,Tt.pitch=e.pitch,Tt.seated&&[-2,-1,0,1,2].includes(e.stance)&&(Tt.stance=e.stance))),un().update(0,D,zn),Ie.worker(D,ue,un().external,Tt),Ie.cabDoor(Tt.side(D),Tt.doorOpen,D.signalling||ue.manual&&Wo(D)?2:Tt.headX),ln(),e&&(Ie.renderer.render(Ie.scene,Ie.camera),ed(),Tn("saved"))}function Nv(){let n="delivery";try{const t=localStorage.getItem(Zf);(t==="collection"||t==="shed"||t==="oil"||t==="inbound"||t==="outbound")&&(n=t)}catch{}Ao(n)}function sr(){Xe.close(),zn.clear(),gl=performance.now(),Re.update(D,!1)}function Tn(n){const t=D.phase==="done",e=pe(D),i="Order "+Ni(D.job),r={rules:"Yard rulebook",order:t?me(D)?"Shed record":e?"Departure record":"Delivery record":"Shunting order "+Ni(D.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Ni(D.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};Ne(Ht("heading"),r[n]);const o=Ht("content"),s=n==="jobs";if(Xe.classList.toggle("rules",n==="rules"),n==="rules"){o.replaceChildren();const c=document.createElement("a");c.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",c.target="_blank",c.rel="noopener",c.textContent="Illustrated rulebook (PDF)",o.append(c);for(const l of X_.trim().split(/\n\n+/).slice(1)){const h=l.startsWith("## "),u=document.createElement(h?"h2":"p"),f=l.startsWith("Red above")?"red":l.startsWith("Vertical white")?"rail":l.startsWith("One yellow flag")?"flag":"";if(f){const d=document.createElement("span");d.className="swatch "+f,u.append(d)}u.append(l.replace(/^## /,"")),o.append(u)}}else if(s){o.innerHTML="";for(const c of Object.keys(Vs)){const l=document.createElement("button");l.className="choice";const h=c===D.job,u=h?t?"Complete":"Current":Qf(c)?"Resume":"Start",{name:f,desc:d}=Vs[c];l.innerHTML=`<strong>${Ni(c)} · ${f}</strong><b>${u}</b><span>${d}</span>`,l.onclick=()=>h?sr():Ao(c),o.append(l)}}else o.innerHTML=n==="controls"?Dv:n==="pause"?"<p>"+i+" · "+lh().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":Lv(D);const a=t&&n==="order"?Vs[D.job].next:void 0;Ne(uc,n==="restart"?"Restart":n==="controls"||n==="rules"||s?"Close":a?a==="collection"?"Collect B17":"Start order "+Ni(a):t?"Return to yard":"Resume"),uc.onclick=n==="restart"?()=>Ao(D.job,!1):a?()=>Ao(a):sr,pi.hidden=!1,n==="rules"||n==="controls"?(Ne(pi,n==="rules"?"Controls":"Rulebook"),pi.onclick=()=>Tn(n==="rules"?"controls":"rules")):n==="restart"?(Ne(pi,"Cancel"),pi.onclick=sr):n==="pause"||n==="saved"||s||t?(Ne(pi,"Restart order"),pi.onclick=t?()=>Ao(D.job,!1):()=>Tn("restart")):(Ne(pi,n==="order"?"Controls":i),pi.onclick=()=>Tn(n==="order"?"controls":"order")),zn.clear(),ln(),Re.update(D,!0),Ht("tooltip").hidden=!0,Xe.open||Xe.showModal(),Xe.scrollTop=0,uc.focus({preventScroll:!0})}Xe.oncancel=n=>{n.preventDefault(),sr()};Xe.onclick=n=>{n.target===Xe&&!Xe.matches(":hover")&&sr()};function _l(n){var t;if(((t=D.overrun)==null?void 0:t.direction)===D.dir&&n)return De("Reverse and move back clear first.");if(ue.returning&&n)return De("Wait for the flagman to board.");th(D,n)?Re.tone(122,.053,.09):De(D.parked?"Release the engine handbrake first.":D.phase==="request"?"Call by radio first.":D.handbrake&&D.coupled?"Release "+aa(D)+"’s handbrake first.":"Wait for the route.")}function ma(n){if(Re.start(),Xe.open){n==="KeyL"&&!Xe.classList.contains("rules")?Tn("rules"):n==="KeyJ"&&Ht("heading").textContent!=="Shunting jobs"?Tn("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&sr();return}if(n==="KeyM"){Re.muted=!Re.muted,Re.muted||Re.start(),Ht("wave").setAttribute("d",Re.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return Tn("pause");if(n==="KeyL")return Tn("rules");if(n==="KeyH")return Tn("controls");if(n==="KeyO")return Tn("order");if(un().busy)return;if(n==="KeyC")return un().toggle();if(n==="KeyJ")return Tn("jobs");if(D.phase==="done"||D.phase==="transfer"||D.phase==="throw")return;const t=un().workHere(D);if(ue.available(D,Tt.seated)&&(n==="KeyT"||n==="KeyK")){(n==="KeyT"?ue.swap(D):ue.assign(D))?(zn.clear(),ln()):De("Crew change unavailable.");return}if(!(Qe(D)&&!ue.manual)){if(D.signalling){if(n==="KeyF")return ue.person.watchDriver();if(n==="KeyE"&&ue.stepDown(D)){ln();return}["Space","KeyW","KeyS"].includes(n)&&(Vf(D,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Re.tone(488,.13):De("Wait for the driver to stop."));return}if(!(ue.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))){if(!Tt.seated||ue.manual){const e=un();if(ue.manual&&!xn(D))return;const i=e.destinationNow(D);if(n==="KeyQ")return e.face(i,D);if(n!=="KeyE")return;if(e.outside)return e.toggle();if(!ue.manual&&t&&!me(D)&&e.near("ladder",D)&&!e.near(t,D)){e.board(D),ln();return}if(D.gateMotion||i==="path"||i==="bend")return;if(D.phase==="protect"&&!Qn(D))return De("Wait for crossing green.");if(!e.near(i,D))return De("Walk closer. Q faces the marker.");if(i==="ladder"){e.board(D),ln();return}t&&e.operate(D)&&(t==="reopen"&&De("Road traffic released."),D.gateMotion&&e.face(t,D),Re.tone(184,.18),Re.tone(77,.32),ln());return}switch(n){case"KeyP":L_(D)?(Re.tone(110),ln()):De(Me(D)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!me(D)||!["cold","shutdown"].includes(D.phase))return De("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(D.phase==="cold"?!D.battery:!D.running))return De(D.phase==="cold"?D.battery?"Use the starter.":"Connect the battery first.":D.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":D_(D)?(Re.tone(176),ln()):D.phase==="shutdown"&&!D.parked&&De("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":_i(D,Math.round(D.brake*100+(n==="BracketRight"?20:-20))/100),Re.tone(93,.069);return;case"KeyI":return Tt.toggleBuffers();case"KeyV":return Tt.togglePoints();case"KeyA":case"KeyD":return Tt.shift(Tt.viewSide(n==="KeyA"?-1:1),zn.has("ShiftLeft")||zn.has("ShiftRight"));case"KeyZ":return Tt.shift(0);case"LeftWindow":return Tt.shift(Tt.viewSide(-1),!0);case"RightWindow":return Tt.shift(Tt.viewSide(1),!0);case"KeyG":case"KeyE":if(!Me(D))return De("Stop and set the brake to climb down.");if(D.phase==="setting")return De("Wait for the signal.");if(!Tt.canLeave(D))return De("Move the cab clear of the crossing.");Tt.leave(D),ln();return;case"KeyW":_l(D.power+1);return;case"KeyS":_l(D.power-1);return;case"Space":_i(D),Re.tone(82,.15);return;case"KeyX":Hf(D)?Re.tone(146):De(Me(D)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return Tt.turn();case"KeyB":Re.tone(392,.74,.33),Re.tone(311,.75,.32);return;case"KeyR":C_(D)?(Re.tone(774,.14),De(Qe(D)?"Track 3 reserved for the electric. C for a lineside view.":D.phase==="approach"?pe(D)?"B17 released. Check the rear window.":Tt.rear?"Track 2 clear.":"Track 2 clear. Press F to look back.":D.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),ln()):De("Stop clear of the points before calling.");return}}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>ma(n.dataset.key);da.onclick=()=>ma(lh().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLK]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||Xe.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(zn.add(n.code),ma(n.code)))});window.addEventListener("keyup",n=>zn.delete(n.code));window.addEventListener("blur",()=>{zn.clear(),!Xe.open&&(D.power||D.v)&&Tn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!Xe.open&&D.phase!=="request"&&D.phase!=="done"&&Tn("pause")});window.addEventListener("pagehide",ln);const Vu=new D0,Wu=new ut,ir=Ht("tooltip");function td(n){if(!Tt.seated||ue.occupied||D.signalling||Tt.busy||Tt.external||Math.abs(Tt.headX)>1.29||Xe.open)return;Wu.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),Vu.setFromCamera(Wu,Ie.camera);const t=Vu.intersectObjects(Ie.controls.targets,!1)[0];return t&&Ie.controls.keys.get(t.object)}let Le;Si.onpointerdown=n=>{Le||n.button!==0||Xe.open||(Re.start(),Si.setPointerCapture(n.pointerId),Le={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:td(n),notch:D.power,brake:D.brake,moved:!1},ir.hidden=!0)};Si.onpointermove=n=>{if(!Le){const i=td(n);Si.style.cursor=i?"pointer":"grab",ir.hidden=!i,i&&(Ne(ir,i+(i==="Power"||i==="Brake"?" · Drag":"")),ir.style.left=Math.min(innerWidth-130,n.clientX)+"px",ir.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==Le.id||Xe.open)return;const t=n.clientY-Le.start,e=Math.max(13,innerHeight*.027);if(Le.control){if(Le.moved||(Le.moved=Math.abs(t)>4),Le.moved&&Le.control==="Power"){const i=$t(Le.notch-Math.round(t/e),0,5);D.power!==i&&_l(i)}Le.moved&&Le.control==="Brake"&&_i(D,Le.brake+t/(4*e))}else un().drag(n.clientX-Le.x,n.clientY-Le.y);Le.x=n.clientX,Le.y=n.clientY};Si.onpointerup=n=>{if((Le==null?void 0:Le.id)!==n.pointerId)return;const{control:t,moved:e}=Le;Le=void 0,!e&&t&&!Xe.open&&ma({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[t])};Si.onlostpointercapture=()=>{Le=void 0};Si.onpointerleave=()=>{ir.hidden=!0};Si.onwheel=n=>{un().outside&&(un().zoom=$t(un().zoom+n.deltaY*.0012,.51,2.42))};const Fv=da.querySelector("b"),Xu=da.querySelector("kbd"),vl=Ht("forward");vl.onpointerdown=n=>{vl.setPointerCapture(n.pointerId),zn.add("KeyW")};vl.onlostpointercapture=()=>zn.delete("KeyW");const Ov=Ht("turn");function ed(){const{objective:n,key:t,hint:e,metres:i}=lh(),r=D.phase==="done",o=un(),s=Tt.seated&&!Tt.busy&&!r&&!ue.manual&&D.phase!=="transfer"&&!Qe(D),a=s&&!D.signalling,c=(!Tt.seated||ue.manual)&&!o.busy&&!o.outside&&!r&&!D.gateMotion&&!(D.phase==="protect"&&!Qn(D)),l=ue.showingFlag(D),h=ue.available(D,Tt.seated);Ht("crew").hidden=o.busy||r||ue.auto||!h&&!l,Ht("swap").hidden=!h,Ht("assign").hidden=!xn(D),Ne(Ht("swap"),ue.manual||D.signalling?"T · Driver":"T · Flagman");const u=Ht("aspect");if(u.hidden=!l,!u.hidden){const g=eh(D);u.dataset.flag!==g&&(u.dataset.flag=g),Ne(u.querySelector("span"),V_[g]+(D.signalling?"":" · "+ha(D).name))}Ht("flags").hidden=!D.signalling||!!xn(D)||Ln(D),Ht("park").setAttribute("aria-pressed",String(D.parked)),Ht("buffers").setAttribute("aria-pressed",String(Tt.buffers)),Ne(Ht("buffers"),Tt.buffers?"Cab":"Buffers"),Ne(Ht("objective"),n);const f=Ht("crossing");if(f.hidden=!(D.heldRoad||D.phase==="returnGate"||D.phase==="shove"||Qo(D)),!f.hidden){const g=Qn(D);f.classList.toggle("clear",g);const m=D.gateMotion?D.gateMotion>0?"opening":"closing":D.worksGate?"open":"closed";Ne(f,(g?"Crossing green":D.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+m)}Ht("distance").hidden=i===void 0,i!==void 0&&Ne(Ht("distance"),i.toFixed(i<10?1:0)+" m"),Ht("drive").hidden=!a||ue.auto||["cold","shutdown"].includes(D.phase),Ht("instruments").hidden=!s,Ht("look").hidden=!a&&!D.signalling,Ht("windows").hidden=!a||Tt.external,Ht("groundhelp").hidden=Ht("walk").hidden=!c;const d=un().workHere(D);Ht("inspect").hidden=ue.auto||!c||!d||!o.near(d,D);const x=o.destinationNow(D);if(Ie.waypoint(c&&D.phase!=="throw"&&!ue.auto&&(!ue.manual||xn(D))&&!o.near(x,D)?o.destination(x,D):void 0),Ht("notice").hidden=pa<=0||Tt.busy,(!a||Tt.external||Math.abs(Tt.headX)>1.29)&&(ir.hidden=!0),s){Ne(Ht("amount"),Math.round(100*D.brake)+"%"),Ht("points").setAttribute("aria-pressed",String(Tt.points)),Ne(Ht("points"),Tt.crossing?"Cab":Tt.points?"Frog":Yl(D)?"Points I1":Eo(D)?"Points J3":"Points J");for(const[g,m]of["left","desk","right"].entries())Ht(m).setAttribute("aria-pressed",String(Math.sign(Tt.stance)===Tt.viewSide(g-1)));Ne(Ht("speed"),(Math.abs(D.v)*3.6).toFixed(1)),Ne(Ht("limit"),"Guide "+Number(cl(D).toFixed(1))+" km/h"),Ht("speed").classList.toggle("above",Math.abs(D.v)*3.6>cl(D)+.05),Ne(Ht("direction"),D.parked?"PARK":D.dir===1?"REV":"FWD"),Ht("power").style.width=D.power*20+"%",Ht("brake").style.width=Math.round(100*D.pressure)+"%",Ht("leave").hidden=!Tt.canLeave(D)||ue.auto,Ne(Ov,D.signalling?o.rear?"Look at driver":"Look at buffers":Tt.rear?"Look ahead":"Look back")}da.disabled=!t,Xu.hidden=!t,Ne(Fv,e),Ne(Xu,t==="BracketRight"?"]":t==="LeftWindow"?"A ×2":t.replace("Key",""))}function nd(n){const t=$t((n-gl)/1e3,0,.16);if(gl=n,!Xe.open){Gs+=t;const e=D.phase,i=D.holds,r=D.violations,o=D.penalty;for(;Gs>=gn;)F_(D),ue.update(D,gn)&&(Re.tone(184,.16),ln()),Gs-=gn;e!==D.phase&&((D.phase==="transfer"||D.phase==="done")&&(Tt.points=Tt.crossing=Tt.buffers=!1),D.phase==="done"&&(ue.manual&&ue.swap(D),!me(D)&&!Ce(D)&&D.job!=="outbound"&&De("C · "+(pe(D)?"View departure pair":"View unloading"),7),Re.tone(780,.21)),D.phase==="approach"&&D.job==="inbound"&&De("Electric clear. Collect both wagons on track 3."),(D.phase==="shove"||D.phase==="assemble"||D.phase==="stow")&&(De((pe(D)?"Track 3":Ce(D)||D.job==="inbound"?"Works lead":"Route W")+" set. Check the signal."),Re.tone(780,.18)),D.phase==="pump"&&De("I1 set for L. Horizontal bar."),e==="protect"&&(D.phase==="spot"||D.phase==="neck")&&De("Crossing clear. Gate open."),ln()),o!==D.penalty?(Re.tone(54,.35,.58),De((D.violations!==r?D.incident:i===D.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(D.penalty-o)+" points",4)):i!==D.holds&&De("Movement limit reached. Brake applied."),D.phase!=="done"&&D.elapsed-hh>1&&ln(),pa-=t,Re.update(D,!1),Ie.update(D),un().update(t,D,zn),Ie.worker(D,ue,un().external,Tt),Ie.cabDoor(Tt.side(D),Tt.doorOpen,D.signalling||ue.manual&&Wo(D)?2:Tt.headX),ed(),Ie.renderer.render(Ie.scene,Ie.camera),ch.hidden=!0,Ht("hud").hidden=!1}requestAnimationFrame(nd)}Nv();Xe.open&&(ch.hidden=!0,Ht("hud").hidden=!1);requestAnimationFrame(nd);
