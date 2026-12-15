var Hf=Object.defineProperty;var Vf=(n,t,e)=>t in n?Hf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Yt=(n,t,e)=>Vf(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qc="180",Gf=0,Ql=1,Wf=2,Tu=1,Au=2,ai=3,fi=0,an=1,Xn=2,Di=0,Ur=1,Xa=2,th=3,eh=4,Xf=5,qi=100,qf=101,Yf=102,jf=103,Kf=104,Jf=200,$f=201,Zf=202,Qf=203,qa=204,Ya=205,td=206,ed=207,nd=208,id=209,rd=210,sd=211,od=212,ad=213,cd=214,ja=0,Ka=1,Ja=2,Or=3,$a=4,Za=5,Qa=6,tc=7,Bo=0,ld=1,hd=2,Ii=0,ud=1,fd=2,dd=3,pd=4,md=5,gd=6,xd=7,Ru=300,Br=301,zr=302,ec=303,nc=304,zo=306,ic=1e3,ji=1001,rc=1002,En=1003,_d=1004,Gs=1005,qn=1006,$o=1007,Ki=1008,$n=1009,Cu=1010,Pu=1011,bs=1012,tl=1013,nr=1014,Yn=1015,Is=1016,el=1017,nl=1018,Ss=1020,Lu=35902,Du=35899,Iu=1021,Uu=1022,zn=1023,Es=1026,ws=1027,il=1028,rl=1029,Nu=1030,sl=1031,ol=1033,xo=33776,_o=33777,vo=33778,Mo=33779,sc=35840,oc=35841,ac=35842,cc=35843,lc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,vc=37815,Mc=37816,yc=37817,bc=37818,Sc=37819,Ec=37820,wc=37821,Tc=36492,Ac=36494,Rc=36495,Cc=36283,Pc=36284,Lc=36285,Dc=36286,vd=3200,Md=3201,al=0,yd=1,Ai="",vn="srgb",kr="srgb-linear",Co="linear",xe="srgb",ur=7680,nh=519,bd=512,Sd=513,Ed=514,Fu=515,wd=516,Td=517,Ad=518,Rd=519,ih=35044,rh="300 es",jn=2e3,Po=2001;class jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sh=1234567;const xs=Math.PI/180,Ts=180/Math.PI;function or(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function cl(n,t){return(n%t+t)%t}function Cd(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Pd(n,t,e){return n!==t?(e-n)/(t-n):0}function _s(n,t,e){return(1-e)*n+e*t}function Ld(n,t,e,i){return _s(n,t,1-Math.exp(-e*i))}function Dd(n,t=1){return t-Math.abs(cl(n,t*2)-t)}function Id(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ud(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Nd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Fd(n,t){return n+Math.random()*(t-n)}function Od(n){return n*(.5-Math.random())}function Bd(n){n!==void 0&&(sh=n);let t=sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(n){return n*xs}function kd(n){return n*Ts}function Hd(n){return(n&n-1)===0&&n!==0}function Vd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wd(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),g=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ji={DEG2RAD:xs,RAD2DEG:Ts,generateUUID:or,clamp:se,euclideanModulo:cl,mapLinear:Cd,inverseLerp:Pd,lerp:_s,damp:Ld,pingpong:Dd,smoothstep:Id,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Hd,ceilPowerOfTwo:Vd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:sn,denormalize:Cr};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ar{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*_,E=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const y=Math.sqrt(M),A=Math.atan2(y,p*E);m=Math.sin(m*A)/y,a=Math.sin(a*A)/y}const x=a*E;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zo=new D,oh=new ar;class te{constructor(t,e,i,r,s,o,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],E=r[1],M=r[4],x=r[7],y=r[2],A=r[5],R=r[8];return s[0]=o*_+a*E+c*y,s[3]=o*m+a*M+c*A,s[6]=o*p+a*x+c*R,s[1]=l*_+h*E+u*y,s[4]=l*m+h*M+u*A,s[7]=l*p+h*x+u*R,s[2]=f*_+d*E+g*y,s[5]=f*m+d*M+g*A,s[8]=f*p+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(r*l-h*i)*_,t[2]=(a*i-r*o)*_,t[3]=f*_,t[4]=(h*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Qo.makeScale(t,e)),this}rotate(t){return this.premultiply(Qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Qo=new te;function Ou(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){const n=Lo("canvas");return n.style.display="block",n}const ah={};function As(n){n in ah||(ah[n]=!0,console.warn(n))}function qd(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const ch=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xe&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?Co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:t,whitePoint:i,transfer:Co,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:ch,fromXYZ:lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}const fe=Yd();function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fr;class jd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Lo("canvas")),fr.width=t.width,fr.height=t.height;const r=fr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kd=0;class ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ta(r[o].image)):s.push(ta(r[o]))}else s=ta(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jd=0;const ea=new D;class tn extends jr{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,i=ji,r=ji,s=qn,o=Ki,a=zn,c=$n,l=tn.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=or(),this.name="",this.source=new ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ic:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ic:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ru;tn.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,i=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(d+1)/2,y=(p+1)/2,A=(h+f)/4,R=(u+_)/4,L=(g+m)/4;return M>x&&M>y?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=A/i,s=R/i):x>y?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=A/r,s=L/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=R/s,r=L/s),this.set(i,r,s,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends jr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new tn(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ll(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends $d{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Bu extends tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zd extends tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ws.copy(i.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ns),Xs.subVectors(this.max,ns),dr.subVectors(t.a,ns),pr.subVectors(t.b,ns),mr.subVectors(t.c,ns),vi.subVectors(pr,dr),Mi.subVectors(mr,pr),Oi.subVectors(dr,mr);let e=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Oi.y,Oi.x,0];return!na(e,dr,pr,mr,Xs)||(e=[1,0,0,0,1,0,0,0,1],!na(e,dr,pr,mr,Xs))?!1:(qs.crossVectors(vi,Mi),e=[qs.x,qs.y,qs.z],na(e,dr,pr,mr,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ei=[new D,new D,new D,new D,new D,new D,new D,new D],Nn=new D,Ws=new cr,dr=new D,pr=new D,mr=new D,vi=new D,Mi=new D,Oi=new D,ns=new D,Xs=new D,qs=new D,Bi=new D;function na(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Bi.fromArray(n,s);const a=r.x*Math.abs(Bi.x)+r.y*Math.abs(Bi.y)+r.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Qd=new cr,is=new D,ia=new D;class Us{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Qd.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;is.subVectors(t,this.center);const e=is.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(is,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(is.copy(t.center).add(ia)),this.expandByPoint(is.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ni=new D,ra=new D,Ys=new D,yi=new D,sa=new D,js=new D,oa=new D;class zu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ra.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(ra);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ys),a=yi.dot(this.direction),c=-yi.dot(Ys),l=yi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ra).addScaledVector(Ys,f),d}intersectSphere(t,e){ni.subVectors(t.center,this.origin);const i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,r,s){sa.subVectors(e,t),js.subVectors(i,t),oa.crossVectors(sa,js);let o=this.direction.dot(oa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;yi.subVectors(this.origin,t);const c=a*this.direction.dot(js.crossVectors(yi,js));if(c<0)return null;const l=a*this.direction.dot(sa.cross(yi));if(l<0||c+l>o)return null;const h=-a*yi.dot(oa);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,i,r,s,o,a,c,l,h,u,f,d,g,_,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,_,m)}set(t,e,i,r,s,o,a,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/gr.setFromMatrixColumn(t,0).length(),s=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,i){const r=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),bi.crossVectors(i,gn),bi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),bi.crossVectors(i,gn)),bi.normalize(),Ks.crossVectors(gn,bi),r[0]=bi.x,r[4]=Ks.x,r[8]=gn.x,r[1]=bi.y,r[5]=Ks.y,r[9]=gn.y,r[2]=bi.z,r[6]=Ks.z,r[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],E=i[3],M=i[7],x=i[11],y=i[15],A=r[0],R=r[4],L=r[8],w=r[12],b=r[1],P=r[5],B=r[9],H=r[13],j=r[2],G=r[6],q=r[10],$=r[14],I=r[3],ot=r[7],mt=r[11],vt=r[15];return s[0]=o*A+a*b+c*j+l*I,s[4]=o*R+a*P+c*G+l*ot,s[8]=o*L+a*B+c*q+l*mt,s[12]=o*w+a*H+c*$+l*vt,s[1]=h*A+u*b+f*j+d*I,s[5]=h*R+u*P+f*G+d*ot,s[9]=h*L+u*B+f*q+d*mt,s[13]=h*w+u*H+f*$+d*vt,s[2]=g*A+_*b+m*j+p*I,s[6]=g*R+_*P+m*G+p*ot,s[10]=g*L+_*B+m*q+p*mt,s[14]=g*w+_*H+m*$+p*vt,s[3]=E*A+M*b+x*j+y*I,s[7]=E*R+M*P+x*G+y*ot,s[11]=E*L+M*B+x*q+y*mt,s[15]=E*w+M*H+x*$+y*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+_*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*f+r*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,y=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,A=e*E+i*M+r*x+s*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=E*R,t[1]=(_*f*s-u*m*s-_*r*d+i*m*d+u*r*p-i*f*p)*R,t[2]=(a*m*s-_*c*s+_*r*l-i*m*l-a*r*p+i*c*p)*R,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*R,t[4]=M*R,t[5]=(h*m*s-g*f*s+g*r*d-e*m*d-h*r*p+e*f*p)*R,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*R,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*d+e*c*d)*R,t[8]=x*R,t[9]=(g*u*s-h*_*s-g*i*d+e*_*d+h*i*p-e*u*p)*R,t[10]=(o*_*s-g*a*s+g*i*l-e*_*l-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=y*R,t[13]=(h*_*r-g*u*r+g*i*f-e*_*f-h*i*m+e*u*m)*R,t[14]=(g*a*r-o*_*r-g*i*c+e*_*c+o*i*m-e*a*m)*R,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,_=o*h,m=o*u,p=a*u,E=c*l,M=c*h,x=c*u,y=i.x,A=i.y,R=i.z;return r[0]=(1-(_+p))*y,r[1]=(d+x)*y,r[2]=(g-M)*y,r[3]=0,r[4]=(d-x)*A,r[5]=(1-(f+p))*A,r[6]=(m+E)*A,r[7]=0,r[8]=(g+M)*R,r[9]=(m-E)*R,r[10]=(1-(f+_))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=gr.set(r[0],r[1],r[2]).length();const o=gr.set(r[4],r[5],r[6]).length(),a=gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Fn.copy(this);const l=1/s,h=1/o,u=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=jn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Po)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=jn,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===jn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Po)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const gr=new D,Fn=new ve,tp=new D(0,0,0),ep=new D(1,1,1),bi=new D,Ks=new D,gn=new D,hh=new ve,uh=new ar;class Un{constructor(t=0,e=0,i=0,r=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class hl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let np=0;const fh=new D,xr=new ar,ii=new ve,Js=new D,rs=new D,ip=new D,rp=new ar,dh=new D(1,0,0),ph=new D(0,1,0),mh=new D(0,0,1),gh={type:"added"},sp={type:"removed"},_r={type:"childadded",child:null},aa={type:"childremoved",child:null};class qe extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();const t=new D,e=new Un,i=new ar,r=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ve},normalMatrix:{value:new te}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Js.copy(t):Js.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(rs,Js,this.up):ii.lookAt(Js,rs,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(ii),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}qe.DEFAULT_UP=new D(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new D,ri=new D,ca=new D,si=new D,vr=new D,Mr=new D,xh=new D,la=new D,ha=new D,ua=new D,fa=new _e,da=new _e,pa=new _e;class Bn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),On.subVectors(t,e),r.cross(On);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){On.subVectors(r,e),ri.subVectors(i,e),ca.subVectors(t,e);const o=On.dot(On),a=On.dot(ri),c=On.dot(ca),l=ri.dot(ri),h=ri.dot(ca),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(o,si.y),c.addScaledVector(a,si.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return fa.setScalar(0),da.setScalar(0),pa.setScalar(0),fa.fromBufferAttribute(t,e),da.fromBufferAttribute(t,i),pa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(fa,s.x),o.addScaledVector(da,s.y),o.addScaledVector(pa,s.z),o}static isFrontFacing(t,e,i,r){return On.subVectors(i,e),ri.subVectors(t,e),On.cross(ri).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),On.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Bn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;vr.subVectors(r,i),Mr.subVectors(s,i),la.subVectors(t,i);const c=vr.dot(la),l=Mr.dot(la);if(c<=0&&l<=0)return e.copy(i);ha.subVectors(t,r);const h=vr.dot(ha),u=Mr.dot(ha);if(h>=0&&u<=h)return e.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(vr,o);ua.subVectors(t,s);const d=vr.dot(ua),g=Mr.dot(ua);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(Mr,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return xh.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(xh,a);const p=1/(m+_+f);return o=_*p,a=f*p,e.copy(i).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},$s={h:0,s:0,l:0};function ma(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ne{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=fe.workingColorSpace){if(t=cl(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ma(o,s,t+1/3),this.g=ma(o,s,t),this.b=ma(o,s,t-1/3)}return fe.colorSpaceToWorking(this,r),this}setStyle(t,e=vn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const i=ku[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return fe.workingToColorSpace(Ze.copy(this),t),Math.round(se(Ze.r*255,0,255))*65536+Math.round(se(Ze.g*255,0,255))*256+Math.round(se(Ze.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ze.copy(this),e);const i=Ze.r,r=Ze.g,s=Ze.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=vn){fe.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,i=Ze.g,r=Ze.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL($s);const i=_s(Si.h,$s.h,e),r=_s(Si.s,$s.s,e),s=_s(Si.l,$s.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new ne;ne.NAMES=ku;let op=0;class Kr extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Ur,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ya&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tn extends Kr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new D,Zs=new ht;let ap=0;class kn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ih,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),r=sn(r,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}}class Hu extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Vu extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class me extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let cp=0;const Cn=new ve,ga=new qe,yr=new D,xn=new cr,ss=new cr,Ke=new D;class ln extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Vu:Hu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new te().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return ga.lookAt(t),ga.updateMatrix(),this.applyMatrix4(ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(xn.min,ss.min),xn.expandByPoint(Ke),Ke.addVectors(xn.max,ss.max),xn.expandByPoint(Ke)):(xn.expandByPoint(ss.min),xn.expandByPoint(ss.max))}xn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Ke.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ke));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ke.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),Ke.add(yr)),r=Math.max(r,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new D,c[L]=new D;const l=new D,h=new D,u=new D,f=new ht,d=new ht,g=new ht,_=new D,m=new D;function p(L,w,b){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(s,L),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[L].add(_),a[w].add(_),a[b].add(_),c[L].add(m),c[w].add(m),c[b].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,w=E.length;L<w;++L){const b=E[L],P=b.start,B=b.count;for(let H=P,j=P+B;H<j;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new D,x=new D,y=new D,A=new D;function R(L){y.fromBufferAttribute(r,L),A.copy(y);const w=a[L];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),x.crossVectors(A,w);const P=x.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,w=E.length;L<w;++L){const b=E[L],P=b.start,B=b.count;for(let H=P,j=P+B;H<j;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new kn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ln,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _h=new ve,zi=new zu,Qs=new Us,vh=new D,to=new D,eo=new D,no=new D,xa=new D,io=new D,Mh=new D,ro=new D;class we extends qe{constructor(t=new ln,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(xa.fromBufferAttribute(u,t),o?io.addScaledVector(xa,h):io.addScaledVector(xa.sub(e),h))}e.add(io)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(s),zi.copy(t.ray).recast(t.near),!(Qs.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Qs,vh)===null||zi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(_h.copy(s).invert(),zi.copy(t.ray).applyMatrix4(_h),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,y=M;x<y;x+=3){const A=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);r=so(this,p,t,i,l,h,u,A,R,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);r=so(this,o,t,i,l,h,u,E,M,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=o[m.materialIndex],E=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=E,y=M;x<y;x+=3){const A=x,R=x+1,L=x+2;r=so(this,p,t,i,l,h,u,A,R,L),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const E=m,M=m+1,x=m+2;r=so(this,o,t,i,l,h,u,E,M,x),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function lp(n,t,e,i,r,s,o,a){let c;if(t.side===an?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===fi,a),c===null)return null;ro.copy(a),ro.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ro);return l<e.near||l>e.far?null:{distance:l,point:ro.clone(),object:n}}function so(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,to),n.getVertexPosition(c,eo),n.getVertexPosition(l,no);const h=lp(n,t,e,i,to,eo,no,Mh);if(h){const u=new D;Bn.getBarycoord(Mh,to,eo,no,u),r&&(h.uv=Bn.getInterpolatedAttribute(r,a,c,l,u,new ht)),s&&(h.uv1=Bn.getInterpolatedAttribute(s,a,c,l,u,new ht)),o&&(h.normal=Bn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Bn.getNormal(to,eo,no,f.normal),h.face=f,h.barycoord=u}return h}class _i extends ln{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(_,m,p,E,M,x,y,A,R,L,w){const b=x/R,P=y/L,B=x/2,H=y/2,j=A/2,G=R+1,q=L+1;let $=0,I=0;const ot=new D;for(let mt=0;mt<q;mt++){const vt=mt*P-H;for(let Gt=0;Gt<G;Gt++){const Zt=Gt*b-B;ot[_]=Zt*E,ot[m]=vt*M,ot[p]=j,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Gt/R),u.push(1-mt/L),$+=1}}for(let mt=0;mt<L;mt++)for(let vt=0;vt<R;vt++){const Gt=f+vt+G*mt,Zt=f+vt+G*(mt+1),oe=f+(vt+1)+G*(mt+1),re=f+(vt+1)+G*mt;c.push(Gt,Zt,re),c.push(Zt,oe,re),I+=6}a.addGroup(d,I,w),d+=I,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function on(n){const t={};for(let e=0;e<n.length;e++){const i=Hr(n[e]);for(const r in i)t[r]=i[r]}return t}function hp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const up={clone:Hr,merge:on};var fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Kr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wu extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new D,yh=new ht,bh=new ht;class yn extends Wu{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,yh,bh),e.subVectors(bh,yh)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const br=-90,Sr=1;class pp extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(br,Sr,t,e);r.layers=this.layers,this.add(r);const s=new yn(br,Sr,t,e);s.layers=this.layers,this.add(s);const o=new yn(br,Sr,t,e);o.layers=this.layers,this.add(o);const a=new yn(br,Sr,t,e);a.layers=this.layers,this.add(a);const c=new yn(br,Sr,t,e);c.layers=this.layers,this.add(c);const l=new yn(br,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Xu extends tn{constructor(t=[],e=Br,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mp extends ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Xu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _i(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Di});s.uniforms.tEquirect.value=e;const o=new we(r,s),a=e.minFilter;return e.minFilter===Ki&&(e.minFilter=qn),new pp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class hi extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gp={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ne(t),this.density=e}clone(){return new ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xp extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _p extends tn{constructor(t=null,e=1,i=1,r,s,o,a,c,l=En,h=En,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sh extends kn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new ve,Eh=new ve,oo=[],wh=new cr,vp=new ve,os=new we,as=new Us;class qu extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),wh.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),as.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(i),t.ray.intersectsSphere(as)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Eh.multiplyMatrices(i,Er),os.matrixWorld=Eh,os.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){const c=oo[o];c.instanceId=s,c.object=this,e.push(c)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new _p(new Float32Array(r*this.count),r,this.count,il,Yn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const va=new D,Mp=new D,yp=new te;class Gi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=va.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(va),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||yp.getNormalMatrix(t),r=this.coplanarPoint(va).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new Us,bp=new ht(.5,.5),ao=new D;class fl{constructor(t=new Gi,e=new Gi,i=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],E=s[12],M=s[13],x=s[14],y=s[15];if(r[0].setComponents(l-o,d-h,p-g,y-E).normalize(),r[1].setComponents(l+o,d+h,p+g,y+E).normalize(),r[2].setComponents(l+a,d+u,p+_,y+M).normalize(),r[3].setComponents(l-a,d-u,p-_,y-M).normalize(),i)r[4].setComponents(c,f,m,x).normalize(),r[5].setComponents(l-c,d-f,p-m,y-x).normalize();else if(r[4].setComponents(l-c,d-f,p-m,y-x).normalize(),e===jn)r[5].setComponents(l+c,d+f,p+m,y+x).normalize();else if(e===Po)r[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);const e=bp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ao.x=r.normal.x>0?t.max.x:t.min.x,ao.y=r.normal.y>0?t.max.y:t.min.y,ao.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sp extends tn{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yu extends tn{constructor(t,e,i=nr,r,s,o,a=En,c=En,l,h=Es,u=1){if(h!==Es&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ju extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jr extends ln{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new D,h=new ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vr extends ln{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function E(){const x=new D,y=new D;let A=0;const R=(e-t)/i;for(let L=0;L<=s;L++){const w=[],b=L/s,P=b*(e-t)+t;for(let B=0;B<=r;B++){const H=B/r,j=H*c+a,G=Math.sin(j),q=Math.cos(j);y.x=P*G,y.y=-b*i+m,y.z=P*q,u.push(y.x,y.y,y.z),x.set(G,R,q).normalize(),f.push(x.x,x.y,x.z),d.push(H,1-b),w.push(g++)}_.push(w)}for(let L=0;L<r;L++)for(let w=0;w<s;w++){const b=_[w][L],P=_[w+1][L],B=_[w+1][L+1],H=_[w][L+1];(t>0||w!==0)&&(h.push(b,P,H),A+=3),(e>0||w!==s-1)&&(h.push(P,B,H),A+=3)}l.addGroup(p,A,0),p+=A}function M(x){const y=g,A=new ht,R=new D;let L=0;const w=x===!0?t:e,b=x===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const P=g;for(let B=0;B<=r;B++){const j=B/r*c+a,G=Math.cos(j),q=Math.sin(j);R.x=w*q,R.y=m*b,R.z=w*G,u.push(R.x,R.y,R.z),f.push(0,b,0),A.x=G*.5+.5,A.y=q*.5*b+.5,d.push(A.x,A.y),g++}for(let B=0;B<r;B++){const H=y+B,j=P+B;x===!0?h.push(j,j+1,H):h.push(j+1,j,H),L+=3}l.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dl extends ln{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(s.slice(),3)),this.setAttribute("uv",new me(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const M=new D,x=new D,y=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],x),d(e[A+2],y),c(M,x,y,E)}function c(E,M,x,y){const A=y+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const w=E.clone().lerp(x,L/A),b=M.clone().lerp(x,L/A),P=A-L;for(let B=0;B<=P;B++)B===0&&L===A?R[L][B]=w:R[L][B]=w.clone().lerp(b,B/P)}for(let L=0;L<A;L++)for(let w=0;w<2*(A-L)-1;w++){const b=Math.floor(w/2);w%2===0?(f(R[L][b+1]),f(R[L+1][b]),f(R[L][b])):(f(R[L][b+1]),f(R[L+1][b+1]),f(R[L+1][b]))}}function l(E){const M=new D;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(E),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const E=new D;for(let M=0;M<s.length;M+=3){E.x=s[M+0],E.y=s[M+1],E.z=s[M+2];const x=m(E)/2/Math.PI+.5,y=p(E)/Math.PI+.5;o.push(x,1-y)}g(),u()}function u(){for(let E=0;E<o.length;E+=6){const M=o[E+0],x=o[E+2],y=o[E+4],A=Math.max(M,x,y),R=Math.min(M,x,y);A>.9&&R<.1&&(M<.2&&(o[E+0]+=1),x<.2&&(o[E+2]+=1),y<.2&&(o[E+4]+=1))}}function f(E){s.push(E.x,E.y,E.z)}function d(E,M){const x=E*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const E=new D,M=new D,x=new D,y=new D,A=new ht,R=new ht,L=new ht;for(let w=0,b=0;w<s.length;w+=9,b+=6){E.set(s[w+0],s[w+1],s[w+2]),M.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),A.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),y.copy(E).add(M).add(x).divideScalar(3);const P=m(y);_(A,b+0,E,P),_(R,b+2,M,P),_(L,b+4,x,P)}}function _(E,M,x,y){y<0&&E.x===1&&(o[M]=E.x-1),x.x===0&&x.z===0&&(o[M]=y/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dl(t.vertices,t.indices,t.radius,t.details)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ht:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,r=[],s=[],o=[],a=new D,c=new ve;for(let d=0;d<=t;d++){const g=d/t;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(se(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pl extends Qn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ep extends pl{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const co=new D,Ma=new ml,ya=new ml,ba=new ml;class wp extends Qn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new D){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(co.subVectors(r[0],r[1]).add(r[0]),l=co);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(co.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ma.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),ya.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),ba.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ya.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ba.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Ma.calc(c),ya.calc(c),ba.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Th(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function Tp(n,t){const e=1-n;return e*e*t}function Ap(n,t){return 2*(1-n)*n*t}function Rp(n,t){return n*n*t}function vs(n,t,e,i){return Tp(n,t)+Ap(n,e)+Rp(n,i)}function Cp(n,t){const e=1-n;return e*e*e*t}function Pp(n,t){const e=1-n;return 3*e*e*n*t}function Lp(n,t){return 3*(1-n)*n*n*t}function Dp(n,t){return n*n*n*t}function Ms(n,t,e,i,r){return Cp(n,t)+Pp(n,e)+Lp(n,i)+Dp(n,r)}class Ku extends Qn{constructor(t=new ht,e=new ht,i=new ht,r=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ht){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(t,r.x,s.x,o.x,a.x),Ms(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ip extends Qn{constructor(t=new D,e=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ms(t,r.x,s.x,o.x,a.x),Ms(t,r.y,s.y,o.y,a.y),Ms(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends Qn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Up extends Qn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends Qn{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(vs(t,r.x,s.x,o.x),vs(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zu extends Qn{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(vs(t,r.x,s.x,o.x),vs(t,r.y,s.y,o.y),vs(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Th(a,c.x,l.x,h.x,u.x),Th(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ht().fromArray(r))}return this}}var Ic=Object.freeze({__proto__:null,ArcCurve:Ep,CatmullRomCurve3:wp,CubicBezierCurve:Ku,CubicBezierCurve3:Ip,EllipseCurve:pl,LineCurve:Ju,LineCurve3:Up,QuadraticBezierCurve:$u,QuadraticBezierCurve3:Zu,SplineCurve:Qu});class Np extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ic[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new Ic[r.type]().fromJSON(r))}return this}}class Ah extends Np{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ju(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new $u(this.currentPoint.clone(),new ht(t,e),new ht(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new Ku(this.currentPoint.clone(),new ht(t,e),new ht(i,r),new ht(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Qu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new pl(t,e,i,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ko extends Ah{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Ah().fromJSON(r))}return this}}function Fp(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=tf(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Hp(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Rs(s,o,e,a,c,l,0),o}function tf(n,t,e,i,r){let s;if(r===Zp(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Rh(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Rh(o/i|0,n[o],n[o+1],s);return s&&Gr(s,s.next)&&(Ps(s),s=s.next),s}function rr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Gr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Rs(n,t,e,i,r,s,o){if(!n)return;!o&&s&&qp(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?Bp(n,i,r,s):Op(n)){t.push(c.i,n.i,l.i),Ps(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=zp(rr(n),t),Rs(n,t,e,i,r,s,2)):o===2&&kp(n,t,e,i,r,s):Rs(rr(n),t,e,i,r,s,1);break}}}function Op(n){const t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&us(r,a,s,c,o,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bp(n,t,e,i){const r=n.prev,s=n,o=n.next;if(Fe(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=Uc(d,g,t,e,i),E=Uc(_,m,t,e,i);let M=n.prevZ,x=n.nextZ;for(;M&&M.z>=p&&x&&x.z<=E;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&us(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&us(a,h,c,u,l,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&us(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=E;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&us(a,h,c,u,l,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function zp(n,t){let e=n;do{const i=e.prev,r=e.next.next;!Gr(i,r)&&nf(i,e,e.next,r)&&Cs(i,r)&&Cs(r,i)&&(t.push(i.i,e.i,r.i),Ps(e),Ps(e.next),e=n=r),e=e.next}while(e!==n);return rr(e)}function kp(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Kp(o,a)){let c=rf(o,a);o=rr(o,o.next),c=rr(c,c.next),Rs(o,t,e,i,r,s,0),Rs(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Hp(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=tf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(jp(l))}r.sort(Vp);for(let s=0;s<r.length;s++)e=Gp(r[s],e);return e}function Vp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Gp(n,t){const e=Wp(n,t);if(!e)return t;const i=rf(e,n);return rr(i,i.next),rr(e,e.next)}function Wp(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(Gr(n,e))return e;do{if(Gr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ef(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);Cs(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Xp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Xp(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function qp(n,t,e,i){let r=n;do r.z===0&&(r.z=Uc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Yp(r)}function Yp(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Uc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ef(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function us(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&ef(n,t,e,i,r,s,o,a)}function Kp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Jp(n,t)&&(Cs(n,t)&&Cs(t,n)&&$p(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||Gr(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Gr(n,t){return n.x===t.x&&n.y===t.y}function nf(n,t,e,i){const r=ho(Fe(n,t,e)),s=ho(Fe(n,t,i)),o=ho(Fe(e,i,n)),a=ho(Fe(e,i,t));return!!(r!==s&&o!==a||r===0&&lo(n,e,t)||s===0&&lo(n,i,t)||o===0&&lo(e,n,i)||a===0&&lo(e,t,i))}function lo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ho(n){return n>0?1:n<0?-1:0}function Jp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&nf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Cs(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function $p(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rf(n,t){const e=Nc(n.i,n.x,n.y),i=Nc(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Rh(n,t,e,i){const r=Nc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Qp{static triangulate(t,e,i=2){return Fp(t,e,i)}}class Dr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Dr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Ch(t),Ph(i,t);let o=t.length;e.forEach(Ch);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Ph(i,e[c]);const a=Qp.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Ch(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ph(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ns extends ln{constructor(t=new ko([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new me(r,3)),this.setAttribute("uv",new me(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:t0;let M,x=!1,y,A,R,L;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,y=p.computeFrenetFrames(h,!1),A=new D,R=new D,L=new D),f||(m=0,d=0,g=0,_=0);const w=a.extractPoints(l);let b=w.shape;const P=w.holes;if(!Dr.isClockWise(b)){b=b.reverse();for(let nt=0,Z=P.length;nt<Z;nt++){const J=P[nt];Dr.isClockWise(J)&&(P[nt]=J.reverse())}}function H(nt){const J=10000000000000001e-36;let K=nt[0];for(let ft=1;ft<=nt.length;ft++){const it=ft%nt.length,dt=nt[it],jt=dt.x-K.x,qt=dt.y-K.y,T=jt*jt+qt*qt,v=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),z=J*v*v;if(T<=z){nt.splice(it,1),ft--;continue}K=dt}}H(b),P.forEach(H);const j=P.length,G=b;for(let nt=0;nt<j;nt++){const Z=P[nt];b=b.concat(Z)}function q(nt,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Z,J)}const $=b.length;function I(nt,Z,J){let K,ft,it;const dt=nt.x-Z.x,jt=nt.y-Z.y,qt=J.x-nt.x,T=J.y-nt.y,v=dt*dt+jt*jt,z=dt*T-jt*qt;if(Math.abs(z)>Number.EPSILON){const W=Math.sqrt(v),et=Math.sqrt(qt*qt+T*T),X=Z.x-jt/W,It=Z.y+dt/W,lt=J.x-T/et,Pt=J.y+qt/et,Lt=((lt-X)*T-(Pt-It)*qt)/(dt*T-jt*qt);K=X+dt*Lt-nt.x,ft=It+jt*Lt-nt.y;const rt=K*K+ft*ft;if(rt<=2)return new ht(K,ft);it=Math.sqrt(rt/2)}else{let W=!1;dt>Number.EPSILON?qt>Number.EPSILON&&(W=!0):dt<-Number.EPSILON?qt<-Number.EPSILON&&(W=!0):Math.sign(jt)===Math.sign(T)&&(W=!0),W?(K=-jt,ft=dt,it=Math.sqrt(v)):(K=dt,ft=jt,it=Math.sqrt(v/2))}return new ht(K/it,ft/it)}const ot=[];for(let nt=0,Z=G.length,J=Z-1,K=nt+1;nt<Z;nt++,J++,K++)J===Z&&(J=0),K===Z&&(K=0),ot[nt]=I(G[nt],G[J],G[K]);const mt=[];let vt,Gt=ot.concat();for(let nt=0,Z=j;nt<Z;nt++){const J=P[nt];vt=[];for(let K=0,ft=J.length,it=ft-1,dt=K+1;K<ft;K++,it++,dt++)it===ft&&(it=0),dt===ft&&(dt=0),vt[K]=I(J[K],J[it],J[dt]);mt.push(vt),Gt=Gt.concat(vt)}let Zt;if(m===0)Zt=Dr.triangulateShape(G,P);else{const nt=[],Z=[];for(let J=0;J<m;J++){const K=J/m,ft=d*Math.cos(K*Math.PI/2),it=g*Math.sin(K*Math.PI/2)+_;for(let dt=0,jt=G.length;dt<jt;dt++){const qt=q(G[dt],ot[dt],it);Nt(qt.x,qt.y,-ft),K===0&&nt.push(qt)}for(let dt=0,jt=j;dt<jt;dt++){const qt=P[dt];vt=mt[dt];const T=[];for(let v=0,z=qt.length;v<z;v++){const W=q(qt[v],vt[v],it);Nt(W.x,W.y,-ft),K===0&&T.push(W)}K===0&&Z.push(T)}}Zt=Dr.triangulateShape(nt,Z)}const oe=Zt.length,re=g+_;for(let nt=0;nt<$;nt++){const Z=f?q(b[nt],Gt[nt],re):b[nt];x?(R.copy(y.normals[0]).multiplyScalar(Z.x),A.copy(y.binormals[0]).multiplyScalar(Z.y),L.copy(M[0]).add(R).add(A),Nt(L.x,L.y,L.z)):Nt(Z.x,Z.y,0)}for(let nt=1;nt<=h;nt++)for(let Z=0;Z<$;Z++){const J=f?q(b[Z],Gt[Z],re):b[Z];x?(R.copy(y.normals[nt]).multiplyScalar(J.x),A.copy(y.binormals[nt]).multiplyScalar(J.y),L.copy(M[nt]).add(R).add(A),Nt(L.x,L.y,L.z)):Nt(J.x,J.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const Z=nt/m,J=d*Math.cos(Z*Math.PI/2),K=g*Math.sin(Z*Math.PI/2)+_;for(let ft=0,it=G.length;ft<it;ft++){const dt=q(G[ft],ot[ft],K);Nt(dt.x,dt.y,u+J)}for(let ft=0,it=P.length;ft<it;ft++){const dt=P[ft];vt=mt[ft];for(let jt=0,qt=dt.length;jt<qt;jt++){const T=q(dt[jt],vt[jt],K);x?Nt(T.x,T.y+M[h-1].y,M[h-1].x+J):Nt(T.x,T.y,u+J)}}}Y(),tt();function Y(){const nt=r.length/3;if(f){let Z=0,J=$*Z;for(let K=0;K<oe;K++){const ft=Zt[K];Ct(ft[2]+J,ft[1]+J,ft[0]+J)}Z=h+m*2,J=$*Z;for(let K=0;K<oe;K++){const ft=Zt[K];Ct(ft[0]+J,ft[1]+J,ft[2]+J)}}else{for(let Z=0;Z<oe;Z++){const J=Zt[Z];Ct(J[2],J[1],J[0])}for(let Z=0;Z<oe;Z++){const J=Zt[Z];Ct(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}i.addGroup(nt,r.length/3-nt,0)}function tt(){const nt=r.length/3;let Z=0;yt(G,Z),Z+=G.length;for(let J=0,K=P.length;J<K;J++){const ft=P[J];yt(ft,Z),Z+=ft.length}i.addGroup(nt,r.length/3-nt,1)}function yt(nt,Z){let J=nt.length;for(;--J>=0;){const K=J;let ft=J-1;ft<0&&(ft=nt.length-1);for(let it=0,dt=h+m*2;it<dt;it++){const jt=$*it,qt=$*(it+1),T=Z+K+jt,v=Z+ft+jt,z=Z+ft+qt,W=Z+K+qt;ae(T,v,z,W)}}}function Nt(nt,Z,J){c.push(nt),c.push(Z),c.push(J)}function Ct(nt,Z,J){be(nt),be(Z),be(J);const K=r.length/3,ft=E.generateTopUV(i,r,K-3,K-2,K-1);C(ft[0]),C(ft[1]),C(ft[2])}function ae(nt,Z,J,K){be(nt),be(Z),be(K),be(Z),be(J),be(K);const ft=r.length/3,it=E.generateSideWallUV(i,r,ft-6,ft-3,ft-2,ft-1);C(it[0]),C(it[1]),C(it[3]),C(it[1]),C(it[2]),C(it[3])}function be(nt){r.push(c[nt*3+0]),r.push(c[nt*3+1]),r.push(c[nt*3+2])}function C(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return e0(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ic[r.type]().fromJSON(r)),new Ns(i,t.options)}}const t0={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new ht(s,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-u),new ht(f,1-g),new ht(_,1-p)]:[new ht(a,1-c),new ht(h,1-u),new ht(d,1-g),new ht(m,1-p)]}};function e0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gl extends dl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gl(t.radius,t.detail)}}class Fs extends ln{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*f-o;for(let M=0;M<l;M++){const x=M*u-s;g.push(x,-E,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const M=E+l*p,x=E+l*(p+1),y=E+1+l*(p+1),A=E+1+l*p;d.push(M,x,A),d.push(x,y,A)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.widthSegments,t.heightSegments)}}class xl extends ln{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/r,d=new D,g=new ht;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const p=s+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<r;_++){const m=_*(i+1);for(let p=0;p<i;p++){const E=p+m,M=E,x=E+i+1,y=E+i+2,A=E+1;a.push(M,x,A),a.push(x,y,A)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ho extends ln{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const E=[],M=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const A=y/e;u.x=-t*Math.cos(r+A*s)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(r+A*s)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+x,1-M),E.push(l++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const M=h[p][E+1],x=h[p][E],y=h[p+1][E],A=h[p+1][E+1];(p!==0||o>0)&&d.push(M,x,A),(p!==i-1||c<Math.PI)&&d.push(x,y,A)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _l extends ln{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){const _=g/r*s,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){const _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,E=(r+1)*d+g;o.push(_,m,E),o.push(m,p,E)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class n0 extends Kr{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ne(16777215),this.specular=new ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $r extends Kr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class i0 extends Kr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class r0 extends Kr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vl extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class s0 extends vl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sa=new ve,Lh=new D,Dh=new D;class sf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),Sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ih=new ve,cs=new D,Ea=new D;class o0 extends sf{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),cs.setFromMatrixPosition(t.matrixWorld),i.position.copy(cs),Ea.copy(i.position),Ea.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ea),i.updateMatrixWorld(),r.makeTranslation(-cs.x,-cs.y,-cs.z),Ih.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,i.coordinateSystem,i.reversedDepth)}}class Ml extends vl{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new o0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class of extends Wu{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class a0 extends sf{constructor(){super(new of(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c0 extends vl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new a0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class l0 extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Uh=new ve;class h0{constructor(t,e,i=0,r=1/0){this.ray=new zu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(t,e=!0,i=[]){return Fc(t,this,i,e),i.sort(Nh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Fc(t[r],this,i,e);return i.sort(Nh),i}}function Nh(n,t){return n.distance-t.distance}function Fc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Fc(s[o],t,e,!0)}}function Fh(n,t,e,i){const r=u0(i);switch(e){case Iu:return n*t;case il:return n*t/r.components*r.byteLength;case rl:return n*t/r.components*r.byteLength;case Nu:return n*t*2/r.components*r.byteLength;case sl:return n*t*2/r.components*r.byteLength;case Uu:return n*t*3/r.components*r.byteLength;case zn:return n*t*4/r.components*r.byteLength;case ol:return n*t*4/r.components*r.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(t,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(t,8)/2;case lc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tc:case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cc:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(n){switch(n){case $n:case Cu:return{byteLength:1,components:1};case bs:case Pu:case Is:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case nr:case tl:case Yn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function af(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function f0(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,t1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define LAMBERT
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
}`,P1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,F1=`#define STANDARD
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
}`,O1=`#define STANDARD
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
}`,B1=`#define TOON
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
}`,z1=`#define TOON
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
}`,k1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,W1=`uniform float rotation;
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
}`,X1=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:y0,batching_vertex:b0,begin_vertex:S0,beginnormal_vertex:E0,bsdfs:w0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:I0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:sm,envmap_vertex:K0,fog_vertex:J0,fog_pars_vertex:$0,fog_fragment:Z0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:Mm,map_particle_fragment:ym,map_particle_pars_fragment:bm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:Em,morphinstance_vertex:wm,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Im,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Km,shadowmap_vertex:Jm,shadowmask_pars_fragment:$m,skinbase_vertex:Zm,skinning_pars_vertex:Qm,skinning_vertex:t1,skinnormal_vertex:e1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:r1,tonemapping_pars_fragment:s1,transmission_fragment:o1,transmission_pars_fragment:a1,uv_pars_fragment:c1,uv_pars_vertex:l1,uv_vertex:h1,worldpos_vertex:u1,background_vert:f1,background_frag:d1,backgroundCube_vert:p1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:x1,depth_vert:_1,depth_frag:v1,distanceRGBA_vert:M1,distanceRGBA_frag:y1,equirect_vert:b1,equirect_frag:S1,linedashed_vert:E1,linedashed_frag:w1,meshbasic_vert:T1,meshbasic_frag:A1,meshlambert_vert:R1,meshlambert_frag:C1,meshmatcap_vert:P1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:I1,meshphong_vert:U1,meshphong_frag:N1,meshphysical_vert:F1,meshphysical_frag:O1,meshtoon_vert:B1,meshtoon_frag:z1,points_vert:k1,points_frag:H1,shadow_vert:V1,shadow_frag:G1,sprite_vert:W1,sprite_frag:X1},gt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gn={basic:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:on([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:on([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:on([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:on([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:on([gt.points,gt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:on([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:on([gt.common,gt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:on([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:on([gt.sprite,gt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:on([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:on([gt.lights,gt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const uo={r:0,b:0,g:0},Hi=new Un,q1=new ve;function Y1(n,t,e,i,r,s,o){const a=new ne(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const y=g(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===zo)?(h===void 0&&(h=new we(new _i(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Hr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Hi.copy(x.backgroundRotation),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Hi)),h.material.toneMapped=fe.getTransfer(y.colorSpace)!==xe,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new Fs(2,2),new di({name:"BackgroundMaterial",uniforms:Hr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(uo,Gu(n)),i.buffers.color.setClear(uo.r,uo.g,uo.b,x,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:E}}function j1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(b,P,B,H,j){let G=!1;const q=u(H,B,P);s!==q&&(s=q,l(s.object)),G=d(b,H,B,j),G&&g(b,H,B,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(b,P,B,H),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,B){const H=B.wireframe===!0;let j=i[b.id];j===void 0&&(j={},i[b.id]=j);let G=j[P.id];G===void 0&&(G={},j[P.id]=G);let q=G[H];return q===void 0&&(q=f(c()),G[H]=q),q}function f(b){const P=[],B=[],H=[];for(let j=0;j<e;j++)P[j]=0,B[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:H,object:b,attributes:{},index:null}}function d(b,P,B,H){const j=s.attributes,G=P.attributes;let q=0;const $=B.getAttributes();for(const I in $)if($[I].location>=0){const mt=j[I];let vt=G[I];if(vt===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),mt===void 0||mt.attribute!==vt||vt&&mt.data!==vt.data)return!0;q++}return s.attributesNum!==q||s.index!==H}function g(b,P,B,H){const j={},G=P.attributes;let q=0;const $=B.getAttributes();for(const I in $)if($[I].location>=0){let mt=G[I];mt===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));const vt={};vt.attribute=mt,mt&&mt.data&&(vt.data=mt.data),j[I]=vt,q++}s.attributes=j,s.attributesNum=q,s.index=H}function _(){const b=s.newAttributes;for(let P=0,B=b.length;P<B;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const B=s.newAttributes,H=s.enabledAttributes,j=s.attributeDivisors;B[b]=1,H[b]===0&&(n.enableVertexAttribArray(b),H[b]=1),j[b]!==P&&(n.vertexAttribDivisor(b,P),j[b]=P)}function E(){const b=s.newAttributes,P=s.enabledAttributes;for(let B=0,H=P.length;B<H;B++)P[B]!==b[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function M(b,P,B,H,j,G,q){q===!0?n.vertexAttribIPointer(b,P,B,j,G):n.vertexAttribPointer(b,P,B,H,j,G)}function x(b,P,B,H){_();const j=H.attributes,G=B.getAttributes(),q=P.defaultAttributeValues;for(const $ in G){const I=G[$];if(I.location>=0){let ot=j[$];if(ot===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor)),ot!==void 0){const mt=ot.normalized,vt=ot.itemSize,Gt=t.get(ot);if(Gt===void 0)continue;const Zt=Gt.buffer,oe=Gt.type,re=Gt.bytesPerElement,Y=oe===n.INT||oe===n.UNSIGNED_INT||ot.gpuType===tl;if(ot.isInterleavedBufferAttribute){const tt=ot.data,yt=tt.stride,Nt=ot.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<I.locationSize;Ct++)p(I.location+Ct,tt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<I.locationSize;Ct++)m(I.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let Ct=0;Ct<I.locationSize;Ct++)M(I.location+Ct,vt/I.locationSize,oe,mt,yt*re,(Nt+vt/I.locationSize*Ct)*re,Y)}else{if(ot.isInstancedBufferAttribute){for(let tt=0;tt<I.locationSize;tt++)p(I.location+tt,ot.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let tt=0;tt<I.locationSize;tt++)m(I.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let tt=0;tt<I.locationSize;tt++)M(I.location+tt,vt/I.locationSize,oe,mt,vt*re,vt/I.locationSize*tt*re,Y)}}else if(q!==void 0){const mt=q[$];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(I.location,mt);break;case 3:n.vertexAttrib3fv(I.location,mt);break;case 4:n.vertexAttrib4fv(I.location,mt);break;default:n.vertexAttrib1fv(I.location,mt)}}}}E()}function y(){L();for(const b in i){const P=i[b];for(const B in P){const H=P[B];for(const j in H)h(H[j].object),delete H[j];delete P[B]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const B in P){const H=P[B];for(const j in H)h(H[j].object),delete H[j];delete P[B]}delete i[b.id]}function R(b){for(const P in i){const B=i[P];if(B[b.id]===void 0)continue;const H=B[b.id];for(const j in H)h(H[j].object),delete H[j];delete B[b.id]}}function L(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function K1(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==zn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const L=R===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==$n&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Yn&&!L)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:y,maxSamples:A}}function $1(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Gi,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const E=s?0:i,M=E*4;let x=p.clippingState||null;c.value=x,x=h(g,f,M,d);for(let y=0;y!==M;++y)x[y]=e[y];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(E,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Z1(n){let t=new WeakMap;function e(o,a){return a===ec?o.mapping=Br:a===nc&&(o.mapping=zr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===nc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new mp(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Ir=4,Oh=[.125,.215,.35,.446,.526,.582],Yi=20,wa=new of,Bh=new ne;let Ta=null,Aa=0,Ra=0,Ca=!1;const Wi=(1+Math.sqrt(5))/2,wr=1/Wi,zh=[new D(-Wi,wr,0),new D(Wi,wr,0),new D(-wr,0,Wi),new D(wr,0,Wi),new D(0,Wi,-wr),new D(0,Wi,wr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Q1=new D;class kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=Q1}=s;Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ta,Aa,Ra),this._renderer.xr.enabled=Ca,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Br||t.mapping===zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Is,format:zn,colorSpace:kr,depthBuffer:!1},r=Hh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(s)),this._blurMaterial=eg(s,t,e)}return r}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,i,r,s){const c=new yn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Bh),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const _=new Tn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new we(new _i,_);let p=!1;const E=t.background;E?E.isColor&&(_.color.copy(E),t.background=null,p=!0):(_.color.copy(Bh),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const y=this._cubeSize;fo(r,x*y,M>2?y:0,y,y),u.setRenderTarget(r),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Br||t.mapping===zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;fo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,wa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zh[(r-s-1)%zh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new we(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Yi-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);const p=[];let E=0;for(let R=0;R<Yi;++R){const L=R/_,w=Math.exp(-L*L/2);p.push(w),R===0?E+=w:R<m&&(E+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const x=this._sizeLods[r],y=3*x*(r>M-Ir?r-M+Ir:0),A=4*(this._cubeSize-x);fo(e,y,A,3*x,2*x),c.setRenderTarget(e),c.render(u,wa)}}function tg(n){const t=[],e=[],i=[];let r=n;const s=n-Ir+1+Oh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Ir?c=Oh[o-n+Ir-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,L=A>2?0:-1,w=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(w,_*g*A),M.set(f,m*g*A);const b=[A,A,A,A,A,A];x.set(b,p*g*A)}const y=new ln;y.setAttribute("position",new kn(E,_)),y.setAttribute("uv",new kn(M,m)),y.setAttribute("faceIndex",new kn(x,p)),t.push(y),r>Ir&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hh(n,t,e){const i=new ir(n,t,e);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function eg(n,t,e){const i=new Float32Array(Yi),r=new D(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Vh(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Gh(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function ng(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===ec||c===nc,h=c===Br||c===zr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new kh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new kh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ig(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rg(n,t,e,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let M=0,x=E.length;M<x;M+=3){const y=E[M+0],A=E[M+1],R=E[M+2];f.push(y,A,A,R,R,y)}}else if(g!==void 0){const E=g.array;_=g.version;for(let M=0,x=E.length/3-1;M<x;M+=3){const y=M+0,A=M+1,R=M+2;f.push(y,A,A,R,R,y)}}else return;const m=new(Ou(f)?Vu:Hu)(f,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function sg(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=d[E]*_[E];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function og(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ag(n,t,e){const i=new WeakMap,r=new _e;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let b=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let y=a.attributes.position.count*x,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*A*4*u),L=new Bu(R,y,A,u);L.type=Yn,L.needsUpdate=!0;const w=x*4;for(let P=0;P<u;P++){const B=p[P],H=E[P],j=M[P],G=y*A*4*P;for(let q=0;q<B.count;q++){const $=q*w;g===!0&&(r.fromBufferAttribute(B,q),R[G+$+0]=r.x,R[G+$+1]=r.y,R[G+$+2]=r.z,R[G+$+3]=0),_===!0&&(r.fromBufferAttribute(H,q),R[G+$+4]=r.x,R[G+$+5]=r.y,R[G+$+6]=r.z,R[G+$+7]=0),m===!0&&(r.fromBufferAttribute(j,q),R[G+$+8]=r.x,R[G+$+9]=r.y,R[G+$+10]=r.z,R[G+$+11]=j.itemSize===4?r.w:1)}}f={count:u,texture:L,size:new ht(y,A)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function cg(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const cf=new tn,Wh=new Yu(1,1),lf=new Bu,hf=new Zd,uf=new Xu,Xh=[],qh=[],Yh=new Float32Array(16),jh=new Float32Array(9),Kh=new Float32Array(4);function Zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Xh[r];if(s===void 0&&(s=new Float32Array(r),Xh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vo(n,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Kh.set(i),n.uniformMatrix2fv(this.addr,!1,Kh),je(e,i)}}function pg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;jh.set(i),n.uniformMatrix3fv(this.addr,!1,jh),je(e,i)}}function mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),je(e,i)}}function gg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function vg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Mg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Eg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Wh.compareFunction=Fu,s=Wh):s=cf,e.setTexture2D(t||s,r)}function wg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||hf,r)}function Tg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||uf,r)}function Ag(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||lf,r)}function Rg(n){switch(n){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return yg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(n,t){n.uniform1fv(this.addr,t)}function Pg(n,t){const e=Zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Lg(n,t){const e=Zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Dg(n,t){const e=Zr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ig(n,t){const e=Zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ug(n,t){const e=Zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ng(n,t){const e=Zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fg(n,t){n.uniform1iv(this.addr,t)}function Og(n,t){n.uniform2iv(this.addr,t)}function Bg(n,t){n.uniform3iv(this.addr,t)}function zg(n,t){n.uniform4iv(this.addr,t)}function kg(n,t){n.uniform1uiv(this.addr,t)}function Hg(n,t){n.uniform2uiv(this.addr,t)}function Vg(n,t){n.uniform3uiv(this.addr,t)}function Gg(n,t){n.uniform4uiv(this.addr,t)}function Wg(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||cf,s[o])}function Xg(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||hf,s[o])}function qg(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||uf,s[o])}function Yg(n,t,e){const i=this.cache,r=t.length,s=Vo(e,r);Ye(i,s)||(n.uniform1iv(this.addr,s),je(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||lf,s[o])}function jg(n){switch(n){case 5126:return Cg;case 35664:return Pg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ig;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Hg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}class Kg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rg(e.type)}}class Jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class $g{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function Jh(n,t){n.seq.push(t),n.map[t.id]=t}function Zg(n,t,e){const i=n.name,r=i.length;for(Pa.lastIndex=0;;){const s=Pa.exec(i),o=Pa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Jh(e,l===void 0?new Kg(a,n,t):new Jg(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $g(a),Jh(e,u)),e=u}}}class yo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Zg(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function $h(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Qg=37297;let tx=0;function ex(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Zh=new te;function nx(n){fe._getMatrix(Zh,fe.workingColorSpace,n);const t=`mat3( ${Zh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Co:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ex(n.getShaderSource(t),a)}else return s}function ix(n,t){const e=nx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rx(n,t){let e;switch(t){case ud:e="Linear";break;case fd:e="Reinhard";break;case dd:e="Cineon";break;case pd:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const po=new D;function sx(){fe.getLuminanceCoefficients(po);const n=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function ax(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fs(n){return n!==""}function tu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(lx,ux)}const hx=new Map;function ux(n,t){let e=ee[t];if(e===void 0){const i=hx.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}const fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(n){return n.replace(fx,dx)}function dx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function iu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function px(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Br:case zr:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zr:t="ENVMAP_MODE_REFRACTION";break}return t}function xx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bo:t="ENVMAP_BLENDING_MULTIPLY";break;case ld:t="ENVMAP_BLENDING_MIX";break;case hd:t="ENVMAP_BLENDING_ADD";break}return t}function _x(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vx(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=px(e),l=mx(e),h=gx(e),u=xx(e),f=_x(e),d=ox(e),g=ax(s),_=r.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ii?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=Oc(o),o=tu(o,e),o=eu(o,e),a=Oc(a),a=tu(a,e),a=eu(a,e),o=nu(o),a=nu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=E+m+o,x=E+p+a,y=$h(r,r.VERTEX_SHADER,M),A=$h(r,r.FRAGMENT_SHADER,x);r.attachShader(_,y),r.attachShader(_,A),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(y)||"",j=r.getShaderInfoLog(A)||"",G=B.trim(),q=H.trim(),$=j.trim();let I=!0,ot=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,y,A);else{const mt=Qh(r,y,"vertex"),vt=Qh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+mt+`
`+vt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(q===""||$==="")&&(ot=!1);ot&&(P.diagnostics={runnable:I,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:$,prefix:p}})}r.deleteShader(y),r.deleteShader(A),L=new yo(r,_),w=cx(r,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,Qg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=A,this}let Mx=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new bx(t),e.set(t,i)),i}}class bx{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}}function Sx(n,t,e,i,r,s,o){const a=new hl,c=new yx,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,P,B,H){const j=B.fog,G=H.geometry,q=w.isMeshStandardMaterial?B.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),I=$&&$.mapping===zo?$.image.height:null,ot=g[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=mt!==void 0?mt.length:0;let Gt=0;G.morphAttributes.position!==void 0&&(Gt=1),G.morphAttributes.normal!==void 0&&(Gt=2),G.morphAttributes.color!==void 0&&(Gt=3);let Zt,oe,re,Y;if(ot){const pe=Gn[ot];Zt=pe.vertexShader,oe=pe.fragmentShader}else Zt=w.vertexShader,oe=w.fragmentShader,c.update(w),re=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const tt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Nt=H.isInstancedMesh===!0,Ct=H.isBatchedMesh===!0,ae=!!w.map,be=!!w.matcap,C=!!$,nt=!!w.aoMap,Z=!!w.lightMap,J=!!w.bumpMap,K=!!w.normalMap,ft=!!w.displacementMap,it=!!w.emissiveMap,dt=!!w.metalnessMap,jt=!!w.roughnessMap,qt=w.anisotropy>0,T=w.clearcoat>0,v=w.dispersion>0,z=w.iridescence>0,W=w.sheen>0,et=w.transmission>0,X=qt&&!!w.anisotropyMap,It=T&&!!w.clearcoatMap,lt=T&&!!w.clearcoatNormalMap,Pt=T&&!!w.clearcoatRoughnessMap,Lt=z&&!!w.iridescenceMap,rt=z&&!!w.iridescenceThicknessMap,Mt=W&&!!w.sheenColorMap,Wt=W&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,xt=!!w.specularColorMap,Qt=!!w.specularIntensityMap,U=et&&!!w.transmissionMap,ct=et&&!!w.thicknessMap,pt=!!w.gradientMap,At=!!w.alphaMap,st=w.alphaTest>0,Q=!!w.alphaHash,Dt=!!w.extensions;let Kt=Ii;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const Se={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:oe,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&H._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&H.instanceColor!==null,instancingMorph:Nt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:kr,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:be,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:I,aoMap:nt,lightMap:Z,bumpMap:J,normalMap:K,displacementMap:f&&ft,emissiveMap:it,normalMapObjectSpace:K&&w.normalMapType===yd,normalMapTangentSpace:K&&w.normalMapType===al,metalnessMap:dt,roughnessMap:jt,anisotropy:qt,anisotropyMap:X,clearcoat:T,clearcoatMap:It,clearcoatNormalMap:lt,clearcoatRoughnessMap:Pt,dispersion:v,iridescence:z,iridescenceMap:Lt,iridescenceThicknessMap:rt,sheen:W,sheenColorMap:Mt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:Qt,transmission:et,transmissionMap:U,thicknessMap:ct,gradientMap:pt,opaque:w.transparent===!1&&w.blending===Ur&&w.alphaToCoverage===!1,alphaMap:At,alphaTest:st,alphaHash:Q,combine:w.combine,mapUv:ae&&_(w.map.channel),aoMapUv:nt&&_(w.aoMap.channel),lightMapUv:Z&&_(w.lightMap.channel),bumpMapUv:J&&_(w.bumpMap.channel),normalMapUv:K&&_(w.normalMap.channel),displacementMapUv:ft&&_(w.displacementMap.channel),emissiveMapUv:it&&_(w.emissiveMap.channel),metalnessMapUv:dt&&_(w.metalnessMap.channel),roughnessMapUv:jt&&_(w.roughnessMap.channel),anisotropyMapUv:X&&_(w.anisotropyMap.channel),clearcoatMapUv:It&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(w.sheenRoughnessMap.channel),specularMapUv:Ut&&_(w.specularMap.channel),specularColorMapUv:xt&&_(w.specularColorMap.channel),specularIntensityMapUv:Qt&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:ct&&_(w.thicknessMap.channel),alphaMapUv:At&&_(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(K||qt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(ae||At),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&fe.getTransfer(w.map.colorSpace)===xe,decodeVideoTextureEmissive:it&&w.emissiveMap.isVideoTexture===!0&&fe.getTransfer(w.emissiveMap.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xn,flipSided:w.side===an,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(E(b,w),M(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function E(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const b=g[w.type];let P;if(b){const B=Gn[b];P=up.clone(B.uniforms)}else P=w.uniforms;return P}function y(w,b){let P;for(let B=0,H=h.length;B<H;B++){const j=h[B];if(j.cacheKey===b){P=j,++P.usedTimes;break}}return P===void 0&&(P=new vx(n,b,w,s),h.push(P)),P}function A(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:y,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function Ex(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function wx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ru(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function su(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||wx),i.length>1&&i.sort(f||ru),r.length>1&&r.sort(f||ru)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Tx(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new su,n.set(i,[o])):r>=s.length?(o=new su,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ax(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ne};break;case"SpotLight":e={position:new D,direction:new D,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Rx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Cx=0;function Px(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lx(n){const t=new Ax,e=Rx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const r=new D,s=new ve,o=new ve;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,E=0,M=0,x=0,y=0,A=0,R=0;l.sort(Px);for(let w=0,b=l.length;w<b;w++){const P=l[w],B=P.color,H=P.intensity,j=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],H);R++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,I=e.get(P);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,i.directionalShadow[d]=I,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=P.shadow.matrix,E++}i.directional[d]=q,d++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(B).multiplyScalar(H),q.distance=j,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[_]=q;const $=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,$.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=$.matrix,P.castShadow){const I=e.get(P);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,i.spotShadow[_]=I,i.spotShadowMap[_]=G,x++}_++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(B).multiplyScalar(H),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const $=P.shadow,I=e.get(P);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,I.shadowCameraNear=$.camera.near,I.shadowCameraFar=$.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(H),q.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==y||L.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=y,L.numLightProbes=R,i.version=Cx++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const M=l[p];if(M.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function ou(n){const t=new Lx(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Dx(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new ou(n),t.set(r,[a])):s>=o.length?(a=new ou(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Nx(n,t,e){let i=new fl;const r=new ht,s=new ht,o=new _e,a=new i0({depthPacking:Md}),c=new r0,l={},h=e.maxTextureSize,u={[fi]:an,[an]:fi,[Xn]:Xn},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Ix,fragmentShader:Ux}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Di),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=p!==ai&&this.type===ai,j=p===ai&&this.type!==ai;for(let G=0,q=A.length;G<q;G++){const $=A[G],I=$.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const ot=I.getFrameExtents();if(r.multiply(ot),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ot.x),r.x=s.x*ot.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ot.y),r.y=s.y*ot.y,I.mapSize.y=s.y)),I.map===null||H===!0||j===!0){const vt=this.type!==ai?{minFilter:En,magFilter:En}:{};I.map!==null&&I.map.dispose(),I.map=new ir(r.x,r.y,vt),I.map.texture.name=$.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const mt=I.getViewportCount();for(let vt=0;vt<mt;vt++){const Gt=I.getViewport(vt);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),B.viewport(o),I.updateMatrices($,vt),i=I.getFrustum(),x(R,L,I.camera,$,this.type)}I.isPointLightShadow!==!0&&this.type===ai&&E(I,L),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,P)};function E(A,R){const L=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ir(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,L,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,L,d,_,null)}function M(A,R,L,w){let b=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)b=P;else if(b=L.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const B=b.uuid,H=R.uuid;let j=l[B];j===void 0&&(j={},l[B]=j);let G=j[H];G===void 0&&(G=b.clone(),j[H]=G,R.addEventListener("dispose",y)),b=G}if(b.visible=R.visible,b.wireframe=R.wireframe,w===ai?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=n.properties.get(b);B.light=L}return b}function x(A,R,L,w,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===ai)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const H=t.update(A),j=A.material;if(Array.isArray(j)){const G=H.groups;for(let q=0,$=G.length;q<$;q++){const I=G[q],ot=j[I.materialIndex];if(ot&&ot.visible){const mt=M(A,ot,w,b);A.onBeforeShadow(n,A,R,L,H,mt,I),n.renderBufferDirect(L,null,H,mt,A,I),A.onAfterShadow(n,A,R,L,H,mt,I)}}}else if(j.visible){const G=M(A,j,w,b);A.onBeforeShadow(n,A,R,L,H,G,null),n.renderBufferDirect(L,null,H,G,A,null),A.onAfterShadow(n,A,R,L,H,G,null)}}const B=A.children;for(let H=0,j=B.length;H<j;H++)x(B[H],R,L,w,b)}function y(A){A.target.removeEventListener("dispose",y);for(const L in l){const w=l[L],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Fx={[ja]:Ka,[Ja]:Qa,[$a]:tc,[Or]:Za,[Ka]:ja,[Qa]:Ja,[tc]:$a,[Za]:Or};function Ox(n,t){function e(){let U=!1;const ct=new _e;let pt=null;const At=new _e(0,0,0,0);return{setMask:function(st){pt!==st&&!U&&(n.colorMask(st,st,st,st),pt=st)},setLocked:function(st){U=st},setClear:function(st,Q,Dt,Kt,Se){Se===!0&&(st*=Kt,Q*=Kt,Dt*=Kt),ct.set(st,Q,Dt,Kt),At.equals(ct)===!1&&(n.clearColor(st,Q,Dt,Kt),At.copy(ct))},reset:function(){U=!1,pt=null,At.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,pt=null,At=null,st=null;return{setReversed:function(Q){if(ct!==Q){const Dt=t.get("EXT_clip_control");Q?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;const Kt=st;st=null,this.setClear(Kt)}},getReversed:function(){return ct},setTest:function(Q){Q?tt(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Q){pt!==Q&&!U&&(n.depthMask(Q),pt=Q)},setFunc:function(Q){if(ct&&(Q=Fx[Q]),At!==Q){switch(Q){case ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=Q}},setLocked:function(Q){U=Q},setClear:function(Q){st!==Q&&(ct&&(Q=1-Q),n.clearDepth(Q),st=Q)},reset:function(){U=!1,pt=null,At=null,st=null,ct=!1}}}function r(){let U=!1,ct=null,pt=null,At=null,st=null,Q=null,Dt=null,Kt=null,Se=null;return{setTest:function(pe){U||(pe?tt(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(pe){ct!==pe&&!U&&(n.stencilMask(pe),ct=pe)},setFunc:function(pe,ti,Vn){(pt!==pe||At!==ti||st!==Vn)&&(n.stencilFunc(pe,ti,Vn),pt=pe,At=ti,st=Vn)},setOp:function(pe,ti,Vn){(Q!==pe||Dt!==ti||Kt!==Vn)&&(n.stencilOp(pe,ti,Vn),Q=pe,Dt=ti,Kt=Vn)},setLocked:function(pe){U=pe},setClear:function(pe){Se!==pe&&(n.clearStencil(pe),Se=pe)},reset:function(){U=!1,ct=null,pt=null,At=null,st=null,Q=null,Dt=null,Kt=null,Se=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,M=null,x=null,y=null,A=null,R=new ne(0,0,0),L=0,w=!1,b=null,P=null,B=null,H=null,j=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=$>=1):I.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=$>=2);let ot=null,mt={};const vt=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),Zt=new _e().fromArray(vt),oe=new _e().fromArray(Gt);function re(U,ct,pt,At){const st=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<pt;Dt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(ct+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return Q}const Y={};Y[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(Or),J(!1),K(Ql),tt(n.CULL_FACE),nt(Di);function tt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function yt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Nt(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ct(U,ct){let pt=d,At=!1;if(U){pt=f.get(ct),pt===void 0&&(pt=[],f.set(ct,pt));const st=U.textures;if(pt.length!==st.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Dt=st.length;Q<Dt;Q++)pt[Q]=n.COLOR_ATTACHMENT0+Q;pt.length=st.length,At=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,At=!0);At&&n.drawBuffers(pt)}function ae(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const be={[qi]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};be[jf]=n.MIN,be[Kf]=n.MAX;const C={[Jf]:n.ZERO,[$f]:n.ONE,[Zf]:n.SRC_COLOR,[qa]:n.SRC_ALPHA,[rd]:n.SRC_ALPHA_SATURATE,[nd]:n.DST_COLOR,[td]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[ed]:n.ONE_MINUS_DST_ALPHA,[sd]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ad]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(U,ct,pt,At,st,Q,Dt,Kt,Se,pe){if(U===Di){_===!0&&(yt(n.BLEND),_=!1);return}if(_===!1&&(tt(n.BLEND),_=!0),U!==Xf){if(U!==m||pe!==w){if((p!==qi||x!==qi)&&(n.blendEquation(n.FUNC_ADD),p=qi,x=qi),pe)switch(U){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFunc(n.ONE,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,M=null,y=null,A=null,R.set(0,0,0),L=0,m=U,w=pe}return}st=st||ct,Q=Q||pt,Dt=Dt||At,(ct!==p||st!==x)&&(n.blendEquationSeparate(be[ct],be[st]),p=ct,x=st),(pt!==E||At!==M||Q!==y||Dt!==A)&&(n.blendFuncSeparate(C[pt],C[At],C[Q],C[Dt]),E=pt,M=At,y=Q,A=Dt),(Kt.equals(R)===!1||Se!==L)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Se),R.copy(Kt),L=Se),m=U,w=!1}function Z(U,ct){U.side===Xn?yt(n.CULL_FACE):tt(n.CULL_FACE);let pt=U.side===an;ct&&(pt=!pt),J(pt),U.blending===Ur&&U.transparent===!1?nt(Di):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const At=U.stencilWrite;a.setTest(At),At&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),it(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function K(U){U!==Gf?(tt(n.CULL_FACE),U!==P&&(U===Ql?n.cullFace(n.BACK):U===Wf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),P=U}function ft(U){U!==B&&(q&&n.lineWidth(U),B=U)}function it(U,ct,pt){U?(tt(n.POLYGON_OFFSET_FILL),(H!==ct||j!==pt)&&(n.polygonOffset(ct,pt),H=ct,j=pt)):yt(n.POLYGON_OFFSET_FILL)}function dt(U){U?tt(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function jt(U){U===void 0&&(U=n.TEXTURE0+G-1),ot!==U&&(n.activeTexture(U),ot=U)}function qt(U,ct,pt){pt===void 0&&(ot===null?pt=n.TEXTURE0+G-1:pt=ot);let At=mt[pt];At===void 0&&(At={type:void 0,texture:void 0},mt[pt]=At),(At.type!==U||At.texture!==ct)&&(ot!==pt&&(n.activeTexture(pt),ot=pt),n.bindTexture(U,ct||Y[U]),At.type=U,At.texture=ct)}function T(){const U=mt[ot];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(U){Zt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Wt(U){oe.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),oe.copy(U))}function Ut(U,ct){let pt=l.get(ct);pt===void 0&&(pt=new WeakMap,l.set(ct,pt));let At=pt.get(U);At===void 0&&(At=n.getUniformBlockIndex(ct,U.name),pt.set(U,At))}function xt(U,ct){const At=l.get(ct).get(U);c.get(ct)!==At&&(n.uniformBlockBinding(ct,At,U.__bindingPointIndex),c.set(ct,At))}function Qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,mt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,E=null,M=null,x=null,y=null,A=null,R=new ne(0,0,0),L=0,w=!1,b=null,P=null,B=null,H=null,j=null,Zt.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:yt,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:ae,setBlending:nt,setMaterial:Z,setFlipSided:J,setCullFace:K,setLineWidth:ft,setPolygonOffset:it,setScissorTest:dt,activeTexture:jt,bindTexture:qt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:z,texImage2D:Lt,texImage3D:rt,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:lt,texStorage3D:Pt,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:It,scissor:Mt,viewport:Wt,reset:Qt}}function Bx(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):Lo("canvas")}function _(T,v,z){let W=1;const et=qt(T);if((et.width>z||et.height>z)&&(W=z/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(W*et.width),It=Math.floor(W*et.height);u===void 0&&(u=g(X,It));const lt=v?g(X,It):u;return lt.width=X,lt.height=It,lt.getContext("2d").drawImage(T,0,0,X,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+It+")."),lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,v,z,W,et=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=v;if(v===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),v===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){const It=et?Co:fe.getTransfer(W);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=It===xe?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(T,v){let z;return T?v===null||v===nr||v===Ss?z=n.DEPTH24_STENCIL8:v===Yn?z=n.DEPTH32F_STENCIL8:v===bs&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===nr||v===Ss?z=n.DEPTH_COMPONENT24:v===Yn?z=n.DEPTH_COMPONENT32F:v===bs&&(z=n.DEPTH_COMPONENT16),z}function y(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==En&&T.minFilter!==qn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){const v=T.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&h.delete(v)}function R(T){const v=T.target;v.removeEventListener("dispose",R),b(v)}function L(T){const v=i.get(T);if(v.__webglInit===void 0)return;const z=T.source,W=f.get(z);if(W){const et=W[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(T),Object.keys(W).length===0&&f.delete(z)}i.remove(T)}function w(T){const v=i.get(T);n.deleteTexture(v.__webglTexture);const z=T.source,W=f.get(z);delete W[v.__cacheKey],o.memory.textures--}function b(T){const v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let et=0;et<v.__webglFramebuffer[W].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[W][et]);else n.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)n.deleteFramebuffer(v.__webglFramebuffer[W]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const z=T.textures;for(let W=0,et=z.length;W<et;W++){const X=i.get(z[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(z[W])}i.remove(T)}let P=0;function B(){P=0}function H(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function j(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function G(T,v){const z=i.get(T);if(T.isVideoTexture&&dt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,T,v);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function q(T,v){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function $(T,v){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Y(z,T,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function I(T,v){const z=i.get(T);if(T.version>0&&z.__version!==T.version){tt(z,T,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}const ot={[ic]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},mt={[En]:n.NEAREST,[_d]:n.NEAREST_MIPMAP_NEAREST,[Gs]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[$o]:n.LINEAR_MIPMAP_NEAREST,[Ki]:n.LINEAR_MIPMAP_LINEAR},vt={[bd]:n.NEVER,[Rd]:n.ALWAYS,[Sd]:n.LESS,[Fu]:n.LEQUAL,[Ed]:n.EQUAL,[Ad]:n.GEQUAL,[wd]:n.GREATER,[Td]:n.NOTEQUAL};function Gt(T,v){if(v.type===Yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===qn||v.magFilter===$o||v.magFilter===Gs||v.magFilter===Ki||v.minFilter===qn||v.minFilter===$o||v.minFilter===Gs||v.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ot[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ot[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ot[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,mt[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===En||v.minFilter!==Gs&&v.minFilter!==Ki||v.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Zt(T,v){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));const W=v.source;let et=f.get(W);et===void 0&&(et={},f.set(W,et));const X=j(v);if(X!==T.__cacheKey){et[X]===void 0&&(et[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[X].usedTimes++;const It=et[T.__cacheKey];It!==void 0&&(et[T.__cacheKey].usedTimes--,It.usedTimes===0&&w(v)),T.__cacheKey=X,T.__webglTexture=et[X].texture}return z}function oe(T,v,z){return Math.floor(Math.floor(T/z)/v)}function re(T,v,z,W){const X=T.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,W,v.data);else{X.sort((rt,Mt)=>rt.start-Mt.start);let It=0;for(let rt=1;rt<X.length;rt++){const Mt=X[It],Wt=X[rt],Ut=Mt.start+Mt.count,xt=oe(Wt.start,v.width,4),Qt=oe(Mt.start,v.width,4);Wt.start<=Ut+1&&xt===Qt&&oe(Wt.start+Wt.count-1,v.width,4)===xt?Mt.count=Math.max(Mt.count,Wt.start+Wt.count-Mt.start):(++It,X[It]=Wt)}X.length=It+1;const lt=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let rt=0,Mt=X.length;rt<Mt;rt++){const Wt=X[rt],Ut=Math.floor(Wt.start/4),xt=Math.ceil(Wt.count/4),Qt=Ut%v.width,U=Math.floor(Ut/v.width),ct=xt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Qt,U,ct,pt,z,W,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Y(T,v,z){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);const et=Zt(T,v),X=v.source;e.bindTexture(W,T.__webglTexture,n.TEXTURE0+z);const It=i.get(X);if(X.version!==It.__version||et===!0){e.activeTexture(n.TEXTURE0+z);const lt=fe.getPrimaries(fe.workingColorSpace),Pt=v.colorSpace===Ai?null:fe.getPrimaries(v.colorSpace),Lt=v.colorSpace===Ai||lt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let rt=_(v.image,!1,r.maxTextureSize);rt=jt(v,rt);const Mt=s.convert(v.format,v.colorSpace),Wt=s.convert(v.type);let Ut=M(v.internalFormat,Mt,Wt,v.colorSpace,v.isVideoTexture);Gt(W,v);let xt;const Qt=v.mipmaps,U=v.isVideoTexture!==!0,ct=It.__version===void 0||et===!0,pt=X.dataReady,At=y(v,rt);if(v.isDepthTexture)Ut=x(v.format===ws,v.type),ct&&(U?e.texStorage2D(n.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,Mt,Wt,null));else if(v.isDataTexture)if(Qt.length>0){U&&ct&&e.texStorage2D(n.TEXTURE_2D,At,Ut,Qt[0].width,Qt[0].height);for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],U?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,Mt,Wt,xt.data);v.generateMipmaps=!1}else U?(ct&&e.texStorage2D(n.TEXTURE_2D,At,Ut,rt.width,rt.height),pt&&re(v,rt,Mt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Ut,rt.width,rt.height,0,Mt,Wt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ut,Qt[0].width,Qt[0].height,rt.depth);for(let st=0,Q=Qt.length;st<Q;st++)if(xt=Qt[st],v.format!==zn)if(Mt!==null)if(U){if(pt)if(v.layerUpdates.size>0){const Dt=Fh(xt.width,xt.height,v.format,v.type);for(const Kt of v.layerUpdates){const Se=xt.data.subarray(Kt*Dt/xt.data.BYTES_PER_ELEMENT,(Kt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Kt,xt.width,xt.height,1,Mt,Se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,rt.depth,Mt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Ut,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,xt.width,xt.height,rt.depth,Mt,Wt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Ut,xt.width,xt.height,rt.depth,0,Mt,Wt,xt.data)}else{U&&ct&&e.texStorage2D(n.TEXTURE_2D,At,Ut,Qt[0].width,Qt[0].height);for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],v.format!==zn?Mt!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,xt.width,xt.height,0,Mt,Wt,xt.data)}else if(v.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ut,rt.width,rt.height,rt.depth),pt)if(v.layerUpdates.size>0){const st=Fh(rt.width,rt.height,v.format,v.type);for(const Q of v.layerUpdates){const Dt=rt.data.subarray(Q*st/rt.data.BYTES_PER_ELEMENT,(Q+1)*st/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,Mt,Wt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Wt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,Mt,Wt,rt.data);else if(v.isData3DTexture)U?(ct&&e.texStorage3D(n.TEXTURE_3D,At,Ut,rt.width,rt.height,rt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Wt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,Mt,Wt,rt.data);else if(v.isFramebufferTexture){if(ct)if(U)e.texStorage2D(n.TEXTURE_2D,At,Ut,rt.width,rt.height);else{let st=rt.width,Q=rt.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Ut,st,Q,0,Mt,Wt,null),st>>=1,Q>>=1}}else if(Qt.length>0){if(U&&ct){const st=qt(Qt[0]);e.texStorage2D(n.TEXTURE_2D,At,Ut,st.width,st.height)}for(let st=0,Q=Qt.length;st<Q;st++)xt=Qt[st],U?pt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Mt,Wt,xt):e.texImage2D(n.TEXTURE_2D,st,Ut,Mt,Wt,xt);v.generateMipmaps=!1}else if(U){if(ct){const st=qt(rt);e.texStorage2D(n.TEXTURE_2D,At,Ut,st.width,st.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Wt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Mt,Wt,rt);m(v)&&p(W),It.__version=X.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,z){if(v.image.length!==6)return;const W=Zt(T,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const X=i.get(et);if(et.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+z);const It=fe.getPrimaries(fe.workingColorSpace),lt=v.colorSpace===Ai?null:fe.getPrimaries(v.colorSpace),Pt=v.colorSpace===Ai||It===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Lt&&!rt?Mt[Q]=_(v.image[Q],!0,r.maxCubemapSize):Mt[Q]=rt?v.image[Q].image:v.image[Q],Mt[Q]=jt(v,Mt[Q]);const Wt=Mt[0],Ut=s.convert(v.format,v.colorSpace),xt=s.convert(v.type),Qt=M(v.internalFormat,Ut,xt,v.colorSpace),U=v.isVideoTexture!==!0,ct=X.__version===void 0||W===!0,pt=et.dataReady;let At=y(v,Wt);Gt(n.TEXTURE_CUBE_MAP,v);let st;if(Lt){U&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Qt,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){st=Mt[Q].mipmaps;for(let Dt=0;Dt<st.length;Dt++){const Kt=st[Dt];v.format!==zn?Ut!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Kt.width,Kt.height,Ut,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Qt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Kt.width,Kt.height,Ut,xt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Qt,Kt.width,Kt.height,0,Ut,xt,Kt.data)}}}else{if(st=v.mipmaps,U&&ct){st.length>0&&At++;const Q=qt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Ut,xt,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Mt[Q].width,Mt[Q].height,0,Ut,xt,Mt[Q].data);for(let Dt=0;Dt<st.length;Dt++){const Se=st[Dt].image[Q].image;U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Se.width,Se.height,Ut,xt,Se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Qt,Se.width,Se.height,0,Ut,xt,Se.data)}}else{U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ut,xt,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Ut,xt,Mt[Q]);for(let Dt=0;Dt<st.length;Dt++){const Kt=st[Dt];U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Ut,xt,Kt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Qt,Ut,xt,Kt.image[Q])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),X.__version=et.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function yt(T,v,z,W,et,X){const It=s.convert(z.format,z.colorSpace),lt=s.convert(z.type),Pt=M(z.internalFormat,It,lt,z.colorSpace),Lt=i.get(v),rt=i.get(z);if(rt.__renderTarget=v,!Lt.__hasExternalTextures){const Mt=Math.max(1,v.width>>X),Wt=Math.max(1,v.height>>X);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,X,Pt,Mt,Wt,v.depth,0,It,lt,null):e.texImage2D(et,X,Pt,Mt,Wt,0,It,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,et,rt.__webglTexture,0,ft(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,et,rt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(T,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){const W=v.depthTexture,et=W&&W.isDepthTexture?W.type:null,X=x(v.stencilBuffer,et),It=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=ft(v);it(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,X,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,T)}else{const W=v.textures;for(let et=0;et<W.length;et++){const X=W[et],It=s.convert(X.format,X.colorSpace),lt=s.convert(X.type),Pt=M(X.internalFormat,It,lt,X.colorSpace),Lt=ft(v);z&&it(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Pt,v.width,v.height):it(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Pt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);const et=W.__webglTexture,X=ft(v);if(v.depthTexture.format===Es)it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===ws)it(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ae(T){const v=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const W=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=W}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const W=T.texture.mipmaps;W&&W.length>0?Ct(v.__webglFramebuffer[0],T):Ct(v.__webglFramebuffer,T)}else if(z){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),Nt(v.__webglDepthbuffer[W],T,!1);else{const et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}else{const W=T.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Nt(v.__webglDepthbuffer,T,!1);else{const et=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(T,v,z){const W=i.get(T);v!==void 0&&yt(W.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ae(T)}function C(T){const v=T.texture,z=i.get(T),W=i.get(v);T.addEventListener("dispose",R);const et=T.textures,X=T.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)z.__webglFramebuffer[lt][Pt]=n.createFramebuffer()}else z.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)z.__webglFramebuffer[lt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(It)for(let lt=0,Pt=et.length;lt<Pt;lt++){const Lt=i.get(et[lt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&it(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){const Pt=et[lt];z.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const Lt=s.convert(Pt.format,Pt.colorSpace),rt=s.convert(Pt.type),Mt=M(Pt.internalFormat,Lt,rt,Pt.colorSpace,T.isXRRenderTarget===!0),Wt=ft(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Mt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)yt(z.__webglFramebuffer[lt][Pt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Pt);else yt(z.__webglFramebuffer[lt],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let lt=0,Pt=et.length;lt<Pt;lt++){const Lt=et[lt],rt=i.get(Lt);let Mt=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Mt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,rt.__webglTexture),Gt(Mt,Lt),yt(z.__webglFramebuffer,T,Lt,n.COLOR_ATTACHMENT0+lt,Mt,0),m(Lt)&&p(Mt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,W.__webglTexture),Gt(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)yt(z.__webglFramebuffer[Pt],T,v,n.COLOR_ATTACHMENT0,lt,Pt);else yt(z.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,lt,0);m(v)&&p(lt),e.unbindTexture()}T.depthBuffer&&ae(T)}function nt(T){const v=T.textures;for(let z=0,W=v.length;z<W;z++){const et=v[z];if(m(et)){const X=E(T),It=i.get(et).__webglTexture;e.bindTexture(X,It),p(X),e.unbindTexture()}}}const Z=[],J=[];function K(T){if(T.samples>0){if(it(T)===!1){const v=T.textures,z=T.width,W=T.height;let et=n.COLOR_BUFFER_BIT;const X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(T),lt=v.length>1;if(lt)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Pt=T.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const rt=i.get(v[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,z,W,0,0,z,W,et,n.NEAREST),c===!0&&(Z.length=0,J.length=0,Z.push(n.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Z.push(X),J.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const rt=i.get(v[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ft(T){return Math.min(r.maxSamples,T.samples)}function it(T){const v=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function jt(T,v){const z=T.colorSpace,W=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==kr&&z!==Ai&&(fe.getTransfer(z)===xe?(W!==zn||et!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),v}function qt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=I,this.rebindTextures=be,this.setupRenderTarget=C,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=it}function zx(n,t){function e(i,r=Ai){let s;const o=fe.getTransfer(r);if(i===$n)return n.UNSIGNED_BYTE;if(i===el)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Pu)return n.SHORT;if(i===bs)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===Yn)return n.FLOAT;if(i===Is)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Uu)return n.RGB;if(i===zn)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===Nu)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===Mo)if(o===xe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===oc||i===ac||i===cc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lc||i===hc||i===uc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===lc||i===hc)return o===xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===vc||i===Mc||i===yc||i===bc||i===Sc||i===Ec||i===wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return o===xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tc||i===Ac||i===Rc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Tc)return o===xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Pc||i===Lc||i===Dc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`;class Vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ju(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new di({vertexShader:kx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gx extends jr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Vx,p={},E=e.getContextAttributes();let M=null,x=null;const y=[],A=[],R=new ht;let L=null;const w=new yn;w.viewport=new _e;const b=new yn;b.viewport=new _e;const P=[w,b],B=new l0;let H=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=y[Y];return tt===void 0&&(tt=new _a,y[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=y[Y];return tt===void 0&&(tt=new _a,y[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=y[Y];return tt===void 0&&(tt=new _a,y[Y]=tt),tt.getHandSpace()};function G(Y){const tt=A.indexOf(Y.inputSource);if(tt===-1)return;const yt=y[tt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,l||o),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<y.length;Y++){const tt=A[Y];tt!==null&&(A[Y]=null,y[Y].disconnect(tt))}H=null,j=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(M),d=null,f=null,u=null,r=null,x=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",q),r.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Nt=null,Ct=null;E.depth&&(Ct=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=E.stencil?ws:Es,Nt=E.stencil?Ss:nr);const ae={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ae),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ir(f.textureWidth,f.textureHeight,{format:zn,type:$n,depthTexture:new Yu(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,yt),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ir(d.framebufferWidth,d.framebufferHeight,{format:zn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let tt=0;tt<Y.removed.length;tt++){const yt=Y.removed[tt],Nt=A.indexOf(yt);Nt>=0&&(A[Nt]=null,y[Nt].disconnect(yt))}for(let tt=0;tt<Y.added.length;tt++){const yt=Y.added[tt];let Nt=A.indexOf(yt);if(Nt===-1){for(let ae=0;ae<y.length;ae++)if(ae>=A.length){A.push(yt),Nt=ae;break}else if(A[ae]===null){A[ae]=yt,Nt=ae;break}if(Nt===-1)break}const Ct=y[Nt];Ct&&Ct.connect(yt)}}const I=new D,ot=new D;function mt(Y,tt,yt){I.setFromMatrixPosition(tt.matrixWorld),ot.setFromMatrixPosition(yt.matrixWorld);const Nt=I.distanceTo(ot),Ct=tt.projectionMatrix.elements,ae=yt.projectionMatrix.elements,be=Ct[14]/(Ct[10]-1),C=Ct[14]/(Ct[10]+1),nt=(Ct[9]+1)/Ct[5],Z=(Ct[9]-1)/Ct[5],J=(Ct[8]-1)/Ct[0],K=(ae[8]+1)/ae[0],ft=be*J,it=be*K,dt=Nt/(-J+K),jt=dt*-J;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(jt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const qt=be+dt,T=C+dt,v=ft-jt,z=it+(Nt-jt),W=nt*C/T*qt,et=Z*C/T*qt;Y.projectionMatrix.makePerspective(v,z,W,et,qt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let tt=Y.near,yt=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),B.near=b.near=w.near=tt,B.far=b.far=w.far=yt,(H!==B.near||j!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,j=B.far),B.layers.mask=Y.layers.mask|6,w.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;const Nt=Y.parent,Ct=B.cameras;vt(B,Nt);for(let ae=0;ae<Ct.length;ae++)vt(Ct[ae],Nt);Ct.length===2?mt(B,w,b):B.projectionMatrix.copy(w.projectionMatrix),Gt(Y,B,Nt)};function Gt(Y,tt,yt){yt===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Y){return p[Y]};let Zt=null;function oe(Y,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Nt=!1;yt.length!==B.cameras.length&&(B.cameras.length=0,Nt=!0);for(let C=0;C<yt.length;C++){const nt=yt[C];let Z=null;if(d!==null)Z=d.getViewport(nt);else{const K=u.getViewSubImage(f,nt);Z=K.viewport,C===0&&(t.setRenderTargetTextures(x,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(x))}let J=P[C];J===void 0&&(J=new yn,J.layers.enable(C),J.viewport=new _e,P[C]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Nt===!0&&B.cameras.push(J)}const Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const C=u.getDepthInformation(yt[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(Ct&&Ct.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<yt.length;C++){const nt=yt[C].camera;if(nt){let Z=p[nt];Z||(Z=new ju,p[nt]=Z);const J=u.getCameraImage(nt);Z.sourceTexture=J}}}}for(let yt=0;yt<y.length;yt++){const Nt=A[yt],Ct=y[yt];Nt!==null&&Ct!==void 0&&Ct.update(Nt,tt,l||o)}Zt&&Zt(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const re=new af;re.setAnimationLoop(oe),this.setAnimationLoop=function(Y){Zt=Y},this.dispose=function(){}}}const Vi=new Un,Wx=new ve;function Xx(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,E,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,E,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),M=E.envMap,x=E.envMapRotation;M&&(m.envMap.value=M,Vi.copy(x),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(Vi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qx(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){const x=M.program;i.uniformBlockBinding(E,x)}function l(E,M){let x=r[E.id];x===void 0&&(g(E),x=h(E),r[E.id]=x,E.addEventListener("dispose",m));const y=M.program;i.updateUBOMapping(E,y);const A=t.render.frame;s[E.id]!==A&&(f(E),s[E.id]=A)}function h(E){const M=u();E.__bindingPointIndex=M;const x=n.createBuffer(),y=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const M=r[E.id],x=E.uniforms,y=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,R=x.length;A<R;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,b=L.length;w<b;w++){const P=L[w];if(d(P,A,w,y)===!0){const B=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let G=0;G<H.length;G++){const q=H[G],$=_(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+j,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,M,x,y){const A=E.value,R=M+"_"+x;if(y[R]===void 0)return typeof A=="number"||typeof A=="boolean"?y[R]=A:y[R]=A.clone(),!0;{const L=y[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return y[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(E){const M=E.uniforms;let x=0;const y=16;for(let R=0,L=M.length;R<L;R++){const w=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,P=w.length;b<P;b++){const B=w[b],H=Array.isArray(B.value)?B.value:[B.value];for(let j=0,G=H.length;j<G;j++){const q=H[j],$=_(q),I=x%y,ot=I%$.boundary,mt=I+ot;x+=ot,mt!==0&&y-mt<$.storage&&(x+=y-mt),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=$.storage}}}const A=x%y;return A>0&&(x+=y-A),E.__size=x,E.__cache={},this}function _(E){const M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Yx{constructor(t={}){const{canvas:e=Xd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let y=!1;this._outputColorSpace=vn;let A=0,R=0,L=null,w=-1,b=null;const P=new _e,B=new _e;let H=null;const j=new ne(0);let G=0,q=e.width,$=e.height,I=1,ot=null,mt=null;const vt=new _e(0,0,q,$),Gt=new _e(0,0,q,$);let Zt=!1;const oe=new fl;let re=!1,Y=!1;const tt=new ve,yt=new D,Nt=new _e,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function be(){return L===null?I:1}let C=i;function nt(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",st,!1),C===null){const F="webgl2";if(C=nt(F,S),C===null)throw nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Z,J,K,ft,it,dt,jt,qt,T,v,z,W,et,X,It,lt,Pt,Lt,rt,Mt,Wt,Ut,xt,Qt;function U(){Z=new ig(C),Z.init(),Ut=new zx(C,Z),J=new J1(C,Z,t,Ut),K=new Ox(C,Z),J.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ft=new og(C),it=new Ex,dt=new Bx(C,Z,K,it,J,Ut,ft),jt=new Z1(x),qt=new ng(x),T=new f0(C),xt=new j1(C,T),v=new rg(C,T,ft,xt),z=new cg(C,v,T,ft),rt=new ag(C,J,dt),lt=new $1(it),W=new Sx(x,jt,qt,Z,J,xt,lt),et=new Xx(x,it),X=new Tx,It=new Dx(Z),Lt=new Y1(x,jt,qt,K,z,d,c),Pt=new Nx(x,z,J),Qt=new qx(C,ft,J,K),Mt=new K1(C,Z,ft),Wt=new sg(C,Z,ft),ft.programs=W.programs,x.capabilities=J,x.extensions=Z,x.properties=it,x.renderLists=X,x.shadowMap=Pt,x.state=K,x.info=ft}U();const ct=new Gx(x,C);this.xr=ct,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Z.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Z.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(S){S!==void 0&&(I=S,this.setSize(q,$,!1))},this.getSize=function(S){return S.set(q,$)},this.setSize=function(S,F,k=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,$=F,e.width=Math.floor(S*I),e.height=Math.floor(F*I),k===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(q*I,$*I).floor()},this.setDrawingBufferSize=function(S,F,k){q=S,$=F,I=k,e.width=Math.floor(S*k),e.height=Math.floor(F*k),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,F,k,V){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,F,k,V),K.viewport(P.copy(vt).multiplyScalar(I).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,F,k,V){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,F,k,V),K.scissor(B.copy(Gt).multiplyScalar(I).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){K.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){ot=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,k=!0){let V=0;if(S){let O=!1;if(L!==null){const at=L.texture.format;O=at===ol||at===sl||at===rl}if(O){const at=L.texture.type,_t=at===$n||at===nr||at===bs||at===Ss||at===el||at===nl,Rt=Lt.getClearColor(),bt=Lt.getClearAlpha(),Ht=Rt.r,Xt=Rt.g,Ot=Rt.b;_t?(g[0]=Ht,g[1]=Xt,g[2]=Ot,g[3]=bt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Ht,_[1]=Xt,_[2]=Ot,_[3]=bt,C.clearBufferiv(C.COLOR,0,_))}else V|=C.COLOR_BUFFER_BIT}F&&(V|=C.DEPTH_BUFFER_BIT),k&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Lt.dispose(),X.dispose(),It.dispose(),it.dispose(),jt.dispose(),qt.dispose(),z.dispose(),xt.dispose(),Qt.dispose(),W.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Vn),ct.removeEventListener("sessionend",Yl),Ni.stop()};function pt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const S=ft.autoReset,F=Pt.enabled,k=Pt.autoUpdate,V=Pt.needsUpdate,O=Pt.type;U(),ft.autoReset=S,Pt.enabled=F,Pt.autoUpdate=k,Pt.needsUpdate=V,Pt.type=O}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const F=S.target;F.removeEventListener("dispose",Q),Dt(F)}function Dt(S){Kt(S),it.remove(S)}function Kt(S){const F=it.get(S).programs;F!==void 0&&(F.forEach(function(k){W.releaseProgram(k)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,k,V,O,at){F===null&&(F=Ct);const _t=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Nf(S,F,k,V,O);K.setMaterial(V,_t);let bt=k.index,Ht=1;if(V.wireframe===!0){if(bt=v.getWireframeAttribute(k),bt===void 0)return;Ht=2}const Xt=k.drawRange,Ot=k.attributes.position;let ce=Xt.start*Ht,ge=(Xt.start+Xt.count)*Ht;at!==null&&(ce=Math.max(ce,at.start*Ht),ge=Math.min(ge,(at.start+at.count)*Ht)),bt!==null?(ce=Math.max(ce,0),ge=Math.min(ge,bt.count)):Ot!=null&&(ce=Math.max(ce,0),ge=Math.min(ge,Ot.count));const ze=ge-ce;if(ze<0||ze===1/0)return;xt.setup(O,V,Rt,k,bt);let Te,ye=Mt;if(bt!==null&&(Te=T.get(bt),ye=Wt,ye.setIndex(Te)),O.isMesh)V.wireframe===!0?(K.setLineWidth(V.wireframeLinewidth*be()),ye.setMode(C.LINES)):ye.setMode(C.TRIANGLES);else if(O.isLine){let kt=V.linewidth;kt===void 0&&(kt=1),K.setLineWidth(kt*be()),O.isLineSegments?ye.setMode(C.LINES):O.isLineLoop?ye.setMode(C.LINE_LOOP):ye.setMode(C.LINE_STRIP)}else O.isPoints?ye.setMode(C.POINTS):O.isSprite&&ye.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const kt=O._multiDrawStarts,De=O._multiDrawCounts,ue=O._multiDrawCount,pn=bt?T.get(bt).bytesPerElement:1,hr=it.get(V).currentProgram.getUniforms();for(let mn=0;mn<ue;mn++)hr.setValue(C,"_gl_DrawID",mn),ye.render(kt[mn]/pn,De[mn])}else if(O.isInstancedMesh)ye.renderInstances(ce,ze,O.count);else if(k.isInstancedBufferGeometry){const kt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,De=Math.min(k.instanceCount,kt);ye.renderInstances(ce,ze,De)}else ye.render(ce,ze)};function Se(S,F,k){S.transparent===!0&&S.side===Xn&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,Vs(S,F,k),S.side=fi,S.needsUpdate=!0,Vs(S,F,k),S.side=Xn):Vs(S,F,k)}this.compile=function(S,F,k=null){k===null&&(k=S),p=It.get(k),p.init(F),M.push(p),k.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==k&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const at=O.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){const Rt=at[_t];Se(Rt,k,O),V.add(Rt)}else Se(at,k,O),V.add(at)}),p=M.pop(),V},this.compileAsync=function(S,F,k=null){const V=this.compile(S,F,k);return new Promise(O=>{function at(){if(V.forEach(function(_t){it.get(_t).currentProgram.isReady()&&V.delete(_t)}),V.size===0){O(S);return}setTimeout(at,10)}Z.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let pe=null;function ti(S){pe&&pe(S)}function Vn(){Ni.stop()}function Yl(){Ni.start()}const Ni=new af;Ni.setAnimationLoop(ti),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){pe=S,ct.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},ct.addEventListener("sessionstart",Vn),ct.addEventListener("sessionend",Yl),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,F,L),p=It.get(S,M.length),p.init(F),M.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),oe.setFromProjectionMatrix(tt,jn,F.reversedDepth),Y=this.localClippingEnabled,re=lt.init(this.clippingPlanes,Y),m=X.get(S,E.length),m.init(),E.push(m),ct.enabled===!0&&ct.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&Ko(at,F,-1/0,x.sortObjects)}Ko(S,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,mt),ae=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ae&&Lt.addToRenderList(m,S),this.info.render.frame++,re===!0&&lt.beginShadows();const k=p.state.shadowsArray;Pt.render(k,S,F),re===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const at=F.cameras;if(O.length>0)for(let _t=0,Rt=at.length;_t<Rt;_t++){const bt=at[_t];Kl(V,O,S,bt)}ae&&Lt.render(S);for(let _t=0,Rt=at.length;_t<Rt;_t++){const bt=at[_t];jl(m,S,bt,bt.viewport)}}else O.length>0&&Kl(V,O,S,F),ae&&Lt.render(S),jl(m,S,F);L!==null&&R===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(x,S,F),xt.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],re===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Ko(S,F,k,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||oe.intersectsSprite(S)){V&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);const _t=z.update(S),Rt=S.material;Rt.visible&&m.push(S,_t,Rt,k,Nt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||oe.intersectsObject(S))){const _t=z.update(S),Rt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(Rt)){const bt=_t.groups;for(let Ht=0,Xt=bt.length;Ht<Xt;Ht++){const Ot=bt[Ht],ce=Rt[Ot.materialIndex];ce&&ce.visible&&m.push(S,_t,ce,k,Nt.z,Ot)}}else Rt.visible&&m.push(S,_t,Rt,k,Nt.z,null)}}const at=S.children;for(let _t=0,Rt=at.length;_t<Rt;_t++)Ko(at[_t],F,k,V)}function jl(S,F,k,V){const O=S.opaque,at=S.transmissive,_t=S.transparent;p.setupLightsView(k),re===!0&&lt.setGlobalState(x.clippingPlanes,k),V&&K.viewport(P.copy(V)),O.length>0&&Hs(O,F,k),at.length>0&&Hs(at,F,k),_t.length>0&&Hs(_t,F,k),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Kl(S,F,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new ir(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Is:$n,minFilter:Ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const at=p.state.transmissionRenderTarget[V.id],_t=V.viewport||P;at.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const Rt=x.getRenderTarget(),bt=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(at),x.getClearColor(j),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),ae&&Lt.render(k);const Xt=x.toneMapping;x.toneMapping=Ii;const Ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),re===!0&&lt.setGlobalState(x.clippingPlanes,V),Hs(S,k,V),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ge=0,ze=F.length;ge<ze;ge++){const Te=F[ge],ye=Te.object,kt=Te.geometry,De=Te.material,ue=Te.group;if(De.side===Xn&&ye.layers.test(V.layers)){const pn=De.side;De.side=an,De.needsUpdate=!0,Jl(ye,k,V,kt,De,ue),De.side=pn,De.needsUpdate=!0,ce=!0}}ce===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}x.setRenderTarget(Rt,bt,Ht),x.setClearColor(j,G),Ot!==void 0&&(V.viewport=Ot),x.toneMapping=Xt}function Hs(S,F,k){const V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=S.length;O<at;O++){const _t=S[O],Rt=_t.object,bt=_t.geometry,Ht=_t.group;let Xt=_t.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),Rt.layers.test(k.layers)&&Jl(Rt,F,k,bt,Xt,Ht)}}function Jl(S,F,k,V,O,at){S.onBeforeRender(x,F,k,V,O,at),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,F,k,V,S,at),O.transparent===!0&&O.side===Xn&&O.forceSinglePass===!1?(O.side=an,O.needsUpdate=!0,x.renderBufferDirect(k,F,V,O,S,at),O.side=fi,O.needsUpdate=!0,x.renderBufferDirect(k,F,V,O,S,at),O.side=Xn):x.renderBufferDirect(k,F,V,O,S,at),S.onAfterRender(x,F,k,V,O,at)}function Vs(S,F,k){F.isScene!==!0&&(F=Ct);const V=it.get(S),O=p.state.lights,at=p.state.shadowsArray,_t=O.state.version,Rt=W.getParameters(S,O.state,at,F,k),bt=W.getProgramCacheKey(Rt);let Ht=V.programs;V.environment=S.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(S.isMeshStandardMaterial?qt:jt).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Ht===void 0&&(S.addEventListener("dispose",Q),Ht=new Map,V.programs=Ht);let Xt=Ht.get(bt);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===_t)return Zl(S,Rt),Xt}else Rt.uniforms=W.getUniforms(S),S.onBeforeCompile(Rt,x),Xt=W.acquireProgram(Rt,bt),Ht.set(bt,Xt),V.uniforms=Rt.uniforms;const Ot=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ot.clippingPlanes=lt.uniform),Zl(S,Rt),V.needsLights=Of(S),V.lightsStateVersion=_t,V.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Xt,V.uniformsList=null,Xt}function $l(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=yo.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Zl(S,F){const k=it.get(S);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function Nf(S,F,k,V,O){F.isScene!==!0&&(F=Ct),dt.resetTextureUnits();const at=F.fog,_t=V.isMeshStandardMaterial?F.environment:null,Rt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:kr,bt=(V.isMeshStandardMaterial?qt:jt).get(V.envMap||_t),Ht=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ot=!!k.morphAttributes.position,ce=!!k.morphAttributes.normal,ge=!!k.morphAttributes.color;let ze=Ii;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ze=x.toneMapping);const Te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ye=Te!==void 0?Te.length:0,kt=it.get(V),De=p.state.lights;if(re===!0&&(Y===!0||S!==b)){const nn=S===b&&V.id===w;lt.setState(V,S,nn)}let ue=!1;V.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==De.state.version||kt.outputColorSpace!==Rt||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==bt||V.fog===!0&&kt.fog!==at||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==lt.numPlanes||kt.numIntersection!==lt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Xt||kt.morphTargets!==Ot||kt.morphNormals!==ce||kt.morphColors!==ge||kt.toneMapping!==ze||kt.morphTargetsCount!==ye)&&(ue=!0):(ue=!0,kt.__version=V.version);let pn=kt.currentProgram;ue===!0&&(pn=Vs(V,F,O));let hr=!1,mn=!1,es=!1;const Ie=pn.getUniforms(),An=kt.uniforms;if(K.useProgram(pn.program)&&(hr=!0,mn=!0,es=!0),V.id!==w&&(w=V.id,mn=!0),hr||b!==S){K.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ie.setValue(C,"projectionMatrix",S.projectionMatrix),Ie.setValue(C,"viewMatrix",S.matrixWorldInverse);const hn=Ie.map.cameraPosition;hn!==void 0&&hn.setValue(C,yt.setFromMatrixPosition(S.matrixWorld)),J.logarithmicDepthBuffer&&Ie.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ie.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,mn=!0,es=!0)}if(O.isSkinnedMesh){Ie.setOptional(C,O,"bindMatrix"),Ie.setOptional(C,O,"bindMatrixInverse");const nn=O.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ie.setValue(C,"boneTexture",nn.boneTexture,dt))}O.isBatchedMesh&&(Ie.setOptional(C,O,"batchingTexture"),Ie.setValue(C,"batchingTexture",O._matricesTexture,dt),Ie.setOptional(C,O,"batchingIdTexture"),Ie.setValue(C,"batchingIdTexture",O._indirectTexture,dt),Ie.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Ie.setValue(C,"batchingColorTexture",O._colorsTexture,dt));const Rn=k.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&rt.update(O,k,pn),(mn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,Ie.setValue(C,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(An.envMap.value=bt,An.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),mn&&(Ie.setValue(C,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Ff(An,es),at&&V.fog===!0&&et.refreshFogUniforms(An,at),et.refreshMaterialUniforms(An,V,I,$,p.state.transmissionRenderTarget[S.id]),yo.upload(C,$l(kt),An,dt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yo.upload(C,$l(kt),An,dt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ie.setValue(C,"center",O.center),Ie.setValue(C,"modelViewMatrix",O.modelViewMatrix),Ie.setValue(C,"normalMatrix",O.normalMatrix),Ie.setValue(C,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const nn=V.uniformsGroups;for(let hn=0,Jo=nn.length;hn<Jo;hn++){const Fi=nn[hn];Qt.update(Fi,pn),Qt.bind(Fi,pn)}}return pn}function Ff(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Of(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,F,k){const V=it.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),it.get(S.texture).__webglTexture=F,it.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const k=it.get(S);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0};const Bf=C.createFramebuffer();this.setRenderTarget=function(S,F=0,k=0){L=S,A=F,R=k;let V=!0,O=null,at=!1,_t=!1;if(S){const bt=it.get(S);if(bt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(bt.__hasExternalTextures)dt.rebindTextures(S,it.get(S.texture).__webglTexture,it.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ot=S.depthTexture;if(bt.__boundDepthTexture!==Ot){if(Ot!==null&&it.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}const Ht=S.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);const Xt=it.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][k]:O=Xt[F],at=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?O=it.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[k]:O=Xt,P.copy(S.viewport),B.copy(S.scissor),H=S.scissorTest}else P.copy(vt).multiplyScalar(I).floor(),B.copy(Gt).multiplyScalar(I).floor(),H=Zt;if(k!==0&&(O=Bf),K.bindFramebuffer(C.FRAMEBUFFER,O)&&V&&K.drawBuffers(S,O),K.viewport(P),K.scissor(B),K.setScissorTest(H),at){const bt=it.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,k)}else if(_t){const bt=F;for(let Ht=0;Ht<S.textures.length;Ht++){const Xt=it.get(S.textures[Ht]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,k,bt)}}else if(S!==null&&k!==0){const bt=it.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(S,F,k,V,O,at,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){K.bindFramebuffer(C.FRAMEBUFFER,bt);try{const Ht=S.textures[Rt],Xt=Ht.format,Ot=Ht.type;if(!J.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&k>=0&&k<=S.height-O&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(F,k,V,O,Ut.convert(Xt),Ut.convert(Ot),at))}finally{const Ht=L!==null?it.get(L).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(S,F,k,V,O,at,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(F>=0&&F<=S.width-V&&k>=0&&k<=S.height-O){K.bindFramebuffer(C.FRAMEBUFFER,bt);const Ht=S.textures[Rt],Xt=Ht.format,Ot=Ht.type;if(!J.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.bufferData(C.PIXEL_PACK_BUFFER,at.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(F,k,V,O,Ut.convert(Xt),Ut.convert(Ot),0);const ge=L!==null?it.get(L).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,ge);const ze=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await qd(C,ze,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,at),C.deleteBuffer(ce),C.deleteSync(ze),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,k=0){const V=Math.pow(2,-k),O=Math.floor(S.image.width*V),at=Math.floor(S.image.height*V),_t=F!==null?F.x:0,Rt=F!==null?F.y:0;dt.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,k,0,0,_t,Rt,O,at),K.unbindTexture()};const zf=C.createFramebuffer(),kf=C.createFramebuffer();this.copyTextureToTexture=function(S,F,k=null,V=null,O=0,at=null){at===null&&(O!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=O,O=0):at=0);let _t,Rt,bt,Ht,Xt,Ot,ce,ge,ze;const Te=S.isCompressedTexture?S.mipmaps[at]:S.image;if(k!==null)_t=k.max.x-k.min.x,Rt=k.max.y-k.min.y,bt=k.isBox3?k.max.z-k.min.z:1,Ht=k.min.x,Xt=k.min.y,Ot=k.isBox3?k.min.z:0;else{const Rn=Math.pow(2,-O);_t=Math.floor(Te.width*Rn),Rt=Math.floor(Te.height*Rn),S.isDataArrayTexture?bt=Te.depth:S.isData3DTexture?bt=Math.floor(Te.depth*Rn):bt=1,Ht=0,Xt=0,Ot=0}V!==null?(ce=V.x,ge=V.y,ze=V.z):(ce=0,ge=0,ze=0);const ye=Ut.convert(F.format),kt=Ut.convert(F.type);let De;F.isData3DTexture?(dt.setTexture3D(F,0),De=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),De=C.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),De=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const ue=C.getParameter(C.UNPACK_ROW_LENGTH),pn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hr=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),es=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Te.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Te.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ht),C.pixelStorei(C.UNPACK_SKIP_ROWS,Xt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ot);const Ie=S.isDataArrayTexture||S.isData3DTexture,An=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Rn=it.get(S),nn=it.get(F),hn=it.get(Rn.__renderTarget),Jo=it.get(nn.__renderTarget);K.bindFramebuffer(C.READ_FRAMEBUFFER,hn.__webglFramebuffer),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,Jo.__webglFramebuffer);for(let Fi=0;Fi<bt;Fi++)Ie&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.get(S).__webglTexture,O,Ot+Fi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,it.get(F).__webglTexture,at,ze+Fi)),C.blitFramebuffer(Ht,Xt,_t,Rt,ce,ge,_t,Rt,C.DEPTH_BUFFER_BIT,C.NEAREST);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||it.has(S)){const Rn=it.get(S),nn=it.get(F);K.bindFramebuffer(C.READ_FRAMEBUFFER,zf),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,kf);for(let hn=0;hn<bt;hn++)Ie?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,O,Ot+hn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,O),An?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,at,ze+hn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,at),O!==0?C.blitFramebuffer(Ht,Xt,_t,Rt,ce,ge,_t,Rt,C.COLOR_BUFFER_BIT,C.NEAREST):An?C.copyTexSubImage3D(De,at,ce,ge,ze+hn,Ht,Xt,_t,Rt):C.copyTexSubImage2D(De,at,ce,ge,Ht,Xt,_t,Rt);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else An?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(De,at,ce,ge,ze,_t,Rt,bt,ye,kt,Te.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(De,at,ce,ge,ze,_t,Rt,bt,ye,Te.data):C.texSubImage3D(De,at,ce,ge,ze,_t,Rt,bt,ye,kt,Te):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,at,ce,ge,_t,Rt,ye,kt,Te.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,at,ce,ge,Te.width,Te.height,ye,Te.data):C.texSubImage2D(C.TEXTURE_2D,at,ce,ge,_t,Rt,ye,kt,Te);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hr),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,es),at===0&&F.generateMipmaps&&C.generateMipmap(De),K.unbindTexture()},this.initRenderTarget=function(S){it.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),K.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,K.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const pi=11.6,Be=12.4,Ln=(pi+Be)/2,jx=40,Wr=106,Qi=50.5,mi=70,au=15,Kx=Wr-Ln,bl=1.2,_n=1/60,Xi=mi+pi/2+5.5,ff=Qi-Be-Ln,$t=(n,t,e)=>Math.min(e,Math.max(t,n)),cn=(29.5**2+9**2)/18,en=-22;function df(n,t){const e=Math.acos(1-Math.abs(t)/(2*cn));return{start:n,offset:t,arc:e*cn,length:2*cn*Math.sin(e)}}const Jx=df(0,-18),Xr=df(en,5.45),Je=125,Hn=208,Sl=24,tr=151,Os=14.6,El=39,bo=16.2,cu=en+Xr.arc,pf=en+Xr.length,wl=Xr.length-2*Xr.arc;function ie(n,t=!0,e=0){if(t==="main")return{x:Xr.offset+e,z:n+wl,yaw:0};if(t==="oil"&&n>Je){const u=ie(Je),f=ie(n-Je,!0,e);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,s=0;const{start:o,offset:a,arc:c,length:l}=t==="three"?Xr:Jx,h=n-o;if(t&&h>0)if(h>=2*c)i=a,r=o+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/cn,d=Math.sign(a)*cn*(1-Math.cos(f)),g=cn*Math.sin(f);i=u?a-d:d,r=o+(u?l-g:g),s=Math.sign(a)*f}return{x:i+e*Math.cos(s),z:r-e*Math.sin(s),yaw:s}}function $x(n,t,e){const i=ie(n-e,t),r=ie(n+e,t);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const Pi=3.35,he=ie(mi).z,Pr=n=>he+(n?13.6:-6.211),gi=-84,Zx=36,Qx=28;function Do(n="delivery"){const t=n==="collection"||n==="outbound",e=n==="inbound",i=n==="shed";return{job:n,s:e?-49:i?gi:t?83:20,car:e?204:i?Qx:t?Wr:jx,tail:e?204+Be:tr,paired:e,tailBrake:n==="outbound",electric:e?204-(Be+Os)/2:-173,millTime:0,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!0,elapsed:0,timer:0,heldRoad:!1,door:0,holds:0,traffic:[-58,28,-103]}}const Ce=n=>n.job==="oil",Tl=n=>Ce(n)?"T21":"B17",Al=n=>Math.abs(n.car-Hn)<=bl,mf=n=>Ce(n)&&["pump","withdraw","transfer","done"].includes(n.phase),Rl=n=>Ce(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),Cl=18;function gf(n){const t=Ce(n)?n.phase==="done"?Cl:n.phase==="transfer"?n.timer:0:0;return{time:t,hose:$t(Math.min((t-1.5)/1.5,(16.5-t)/1.5),0,1),tonnes:Sl*$t((t-3)/12,0,1)}}const Oe=n=>n.job==="shed",Kn=n=>n.job==="inbound"||n.job==="outbound",Me=n=>n.job==="collection"||n.job==="outbound",Zn=n=>n.phase==="arrival"||n.phase==="departure",qr=n=>n.job==="inbound"?["approach","draw","setting"].includes(n.phase):Me(n)&&["assemble","stow","withdraw","dispatch","departure","done"].includes(n.phase),ds=n=>Me(n)||n.job==="inbound"&&!Ls(n),Ls=n=>Oe(n)?!1:Me(n)?!qr(n):["shove","protect","spot","mill","withdraw","done"].includes(n.phase)||Rl(n),Pl=n=>mf(n)?"oil":qr(n)?"three":Ls(n),Ll=n=>Zn(n)||n.job==="inbound"&&n.phase==="request"||n.job==="outbound"&&n.phase==="done"?"main":Pl(n),Bc=n=>n.paired?Ll(n):!0,ci=n=>n.coupled?Ln+Be/2+(n.paired?Be:0):pi/2,ke=n=>({low:n.s-pi/2,high:n.s+ci(n)}),Jn=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,Dn=n=>n.phase==="fetch"?Math.abs(n.car+Be-n.tail)<1e-4:xf(n),t_=n=>Math.abs(n.tail-tr)<=2.4,Dl=n=>n.phase==="mill"&&t_(n),Il=n=>ke(n).low-(Os-pi)>=bo&&ke(n).high<=he-5.5-wl,He=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,Io=n=>Math.abs(n.s+Ln-n.car)<1e-4,xf=n=>Math.abs(n.car+Be-Qi)<1e-4,Ul=n=>Math.abs(n.car-Wr)<=bl,Bs=n=>!n.parked&&n.running&&n.air>=1&&!["arrival","dispatch","departure","line","throw","transfer","cold","shutdown","request","returnGate","neck","setting","protect","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),Nl=n=>n.car-Be/2>=32&&ke(n).high<=he-5.5,e_=n=>ke(n).low>=gi-9.17&&ke(n).high<=gi+9.9,Go=n=>Me(n)&&n.phase==="draw"&&n.heldRoad,Wo=n=>n.heldRoad&&(Go(n)?ke(n).high<=mi-5.5:n.phase==="spot"&&ke(n).low>=mi+5.5&&ke(n).high<=Je-1),_f=n=>Me(n)||n.job==="inbound"?en:0,Fl=n=>ke(n).high<=_f(n)-4&&ke(n).low>=-67,Ol=n=>ke(n).low>=0&&ke(n).high<=mi-5.5,vf=n=>Ce(n)?ke(n).high<=n.car-Be/2-10:Oe(n)?e_(n):Me(n)?Fl(n):ke(n).high<=n.car-Be/2-7;function Wn(n){switch(n.phase){case"stage":return Zx;case"stow":return El-Ln;case"request":case"approach":return n.car-Ln;case"draw":case"setting":return Go(n)?mi-8-ci(n):Math.max(-59,_f(n)-10-ci(n));case"shove":case"protect":return mi-13-ci(n);case"spot":return n.heldRoad&&(Ce(n)||n.paired)?Xi+5:Kx;case"assemble":return ff;case"fetch":return n.tail-Be-Ln;case"mill":return tr-Be-Ln;case"pump":return Hn-Ln;case"withdraw":return Ce(n)?Hn-27:Oe(n)?gi:Me(n)?en-13:83;default:return n.s}}function zc(n){return Oe(n)&&n.phase==="withdraw"?n.s<gi?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>Wn(n)+bl?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&Me(n)?-1:1}function lu(n){return Wo(n)||n.phase==="stage"&&Nl(n)||n.phase==="stow"&&Il(n)||n.phase==="draw"&&!n.heldRoad&&Fl(n)||n.phase==="shove"&&Ol(n)||n.phase==="spot"&&!n.heldRoad&&Ul(n)||n.phase==="pump"&&Al(n)||Dl(n)||Jn(n)&&Dn(n)||n.phase==="withdraw"&&vf(n)}function n_(n){if(!He(n)||n.parked||!n.running||n.air<1)return!1;if(n.phase==="request"&&n.job==="inbound"||n.phase==="dispatch")n.phase=n.phase==="dispatch"?"departure":"arrival",n.timer=0;else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck")n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&Fl(n))n.phase="setting",n.timer=0;else return!1;return!0}function Mf(n){return!He(n)||!Bs(n)?!1:(n.dir*=-1,!0)}function Bl(n,t){return Bs(n)?(n.power=$t(Math.round(t),0,5),n.power&&(n.brake=0),!0):!1}function Ui(n,t=1){n.brake=$t(t,0,1),n.brake&&(n.power=0)}function i_(n){if(!He(n))return!1;if(Wo(n))n.heldRoad=!1,Ce(n)&&(n.phase="line"),n.job==="inbound"&&(n.phase="mill"),n.timer=0;else if(n.phase==="line"&&Ce(n)&&!n.heldRoad&&n.car+Be/2<Je)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&Io(n))n.coupled?(n.handbrake=!1,n.phase=Oe(n)?"stage":n.job==="outbound"?"fetch":Me(n)?"returnGate":"draw"):n.coupled=!0;else if(Dl(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&Dn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&Ol(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&Nl(n)||n.phase==="stow"&&Il(n)||n.phase==="spot"&&Ul(n)&&!Ce(n)&&!n.heldRoad||n.phase==="pump"&&Al(n)||n.phase==="assemble"&&xf(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function kc(n){const t=Math.abs(n.s-Wn(n));return Jn(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:$t(3+(t-6)*.61,3,au):Bs(n)?n.phase==="withdraw"&&!Me(n)&&!Oe(n)?6:$t(2.5+(t-4)*.55,2.5,au):0}function r_(n){const t=Math.abs(n.v);return t*(n.coupled?.19:.12)+t*t/(n.paired&&n.coupled?2.08:n.coupled?2.74:3.36)}function s_(n){return!He(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")||n.signalling?!1:(Ui(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function o_(n){if(!n.parked||!He(n)||!Oe(n))return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown")n.running?n.running=!1:(n.battery=!1,n.air=n.pressure=0,n.phase="done",n.timer=0);else return!1;return!0}function Hc(n){const t=Wn(n)-n.s;return Dn(n)||t<=.35&&n.v>.15?"stop":t<=11?"slow":"approach"}function zl(n){return n.signalling?n.flag:Hc(n)}function yf(n,t){if(!n.signalling||!Jn(n)||t!=="stop"&&(Dn(n)||!Bs(n)))return!1;if(t==="stop")Ui(n);else if(n.dir<0&&!Mf(n)||!Bl(n,t==="slow"?1:4))return!1;return n.flag=t,!0}const Vc=n=>n.phase==="arrival"&&ie(n.tail+Be/2,"main").z>he-5.5,La=(Be+Os)/2;function hu(n){return n.job==="inbound"&&(n.phase==="request"||n.phase==="arrival"&&n.timer<21)||n.phase==="departure"&&n.timer>=21||n.job==="outbound"&&n.phase==="done"}function a_(n){const t=n.phase==="arrival",e=(t?El:n.car)-La;if(n.timer<19){const i=t?204-La:-173,r=n.timer/19;n.electric=e+(i-e)*(1-r)**2}else n.timer<=23?n.electric=e:n.electric-=Math.min(16,(n.timer-23)*1.6)*_n;!t&&n.timer>=22&&(n.handbrake=!1),(t?n.timer<=23:n.timer>23)&&(n.car=n.electric+La,n.tail=n.car+Be),n.timer>23&&n.electric<-200&&(n.phase=t?"approach":"done",n.timer=0)}function c_(n){const t=pi/2,e=-67+t,i=mi-5.5-ci(n),r=he-5.5-ci(n)-(qr(n)?wl:0),s=gi-9.17+t,o=Je+42-.4-ci(n),a=n.car-Ln;switch(n.phase){case"approach":return[Oe(n)?s:Me(n)?Xi:qr(n)?e:8.32+t,a];case"draw":return[e,Me(n)?n.heldRoad?o:i:r];case"shove":return[e,i];case"spot":return[n.heldRoad?e:Xi,!n.heldRoad&&n.job==="inbound"?n.tail-Be-Ln:Je-1-ci(n)];case"stage":return[8.32+t,r];case"stow":return[e,r];case"mill":return[Xi,o];case"assemble":return[e,ff];case"fetch":return[Xi,Wn(n)];case"pump":return[Xi,Hn+14.6-ci(n)];case"withdraw":return[Oe(n)?s:Me(n)?e:Ce(n)?Je+t:Xi,a];default:return[n.s,n.s]}}function l_(n,t,e){const i=Math.abs(t)*3.6;e||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function h_(n){n.phase!=="done"&&n.phase!=="request"&&(n.elapsed+=_n),n.timer+=_n;const t=[7.2,-8.5,7.2],e=[10,6,5];for(let d=0;d<3;d++){const g=t[d],_=n.traffic[d],m=(_-(Vc(n)?5.45:-18))*Math.sign(g)+e[d]/2;if(d!==1&&n.traffic[d===0?2:0]-_>0&&n.traffic[d===0?2:0]-_<10||(n.heldRoad||Vc(n))&&m<-5.8&&m>-7)continue;const E=_+_n*g;n.traffic[d]=E>96?-102:E<-104?89:E}if(n.phase==="done")return;if(Zn(n)){a_(n);return}n.job==="inbound"&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+_n));const i=n.traffic.every((d,g)=>Math.abs(d+18)>4.8+e[g]/2),r=Me(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase="pump"),n.phase==="transfer"){n.timer>=Cl&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=n.job==="outbound"?"stow":r?"assemble":"shove"),n.phase==="protect"&&i&&n.timer>=2.8&&(n.phase=r?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-_n),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+_n/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+_n*.46)),vf(n)&&He(n))){n.phase=Ce(n)?"transfer":Oe(n)?"shutdown":n.job==="outbound"?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flag!=="stop"&&Jn(n)){const d=n.flag==="slow"?2.35:12;n.v*3.6>d+.13?Ui(n,n.flag==="slow"?.78:.25):n.v*3.6<d-.09?Bl(n,n.flag==="slow"?1:4):(n.power=0,Ui(n,0))}n.pressure+=(n.brake*n.air-n.pressure)*(n.coupled?.095:.14);const s=n.coupled&&n.paired,o=Math.abs(n.v),a=n.power===1?.165/(1+o*2.1):.31*(n.power-1),c=Bs(n)&&n.power?a*(n.power===1?1:s?.53:n.coupled?.71:1):0,l=.049+.009*o+.008*o*o+n.pressure*(s?1.02:n.coupled?1.34:1.65),h=Math.max(0,o+(c-l)*_n);n.v=h===0?0:h*n.dir,n.s+=n.v*_n;const[u,f]=c_(n);if(n.s<u-1e-8||n.s>f+1e-8){const d=n.dir===1&&(n.phase==="approach"||Jn(n)||n.phase==="withdraw");l_(n,n.v,d),n.s=$t(n.s,u,f),n.v=0,Ui(n)}n.coupled&&(n.car=n.s+Ln),n.paired&&(n.tail=n.car+Be),n.signalling&&Dn(n)&&(n.flag="stop")}const Ge=.752,Uo=6,bf=.18,Fr=.076,Ri=[{start:0,side:-1,route:!0,name:"J"},{start:en,side:1,route:"three",name:"J3"}],Gc={...Ri[0],name:"I1"},Yr=Math.sqrt(4*cn*Ge),No=n=>n?cn*Math.asin(Yr/(cn+Ge)):Yr;function u_(n,t){if(t.name==="I1")return n.phase==="throw"?$t(n.timer/1.6,0,1):Number(mf(n));const e=n.phase==="setting",i=$t((n.timer-.38)/1.42,0,1);return t.route==="three"?n.phase==="dispatch"||n.phase==="departure"||n.job==="outbound"&&n.phase==="done"?0:e?Me(n)?i:n.job==="inbound"?1-i:0:Number(qr(n)):e?Me(n)?1-i:i:Number(Ls(n))}function uu(n,t,e,i){const r=t?-n.side:n.side,s=ie(n.start+e,t&&n.route,r*Ge),o=Fr*(.145+.855*$t(e/3.6,0,1)),a=t?1-i:i,c=ie(n.start+e,n.route,r*Ge).x,h=Math.max(0,(Fr+o)/2-Math.abs(c-r*Ge))+bf*a*(1-e/Uo)**2;return{x:s.x-r*h,z:s.z,width:o}}const Sf=-1.2,Lr=1.45,fu=(n,t)=>n?cn*Math.asin((Yr+t)/(cn+Ge)):Yr+t,Da=n=>cn-Math.sqrt((cn+Ge)**2-(Yr+n)**2);function f_(){const n=Fr/2,t=.144,e=l=>Math.sqrt((cn+Ge)**2-(cn-l)**2)-Yr,i=e(Ge-t),r=e(Ge+Fr),s=[Sf,i,0,.48,.94,Lr],o=[-1,1].map(l=>{const h=u=>s.map(f=>{const d=Da(f),g=l===1?Math.max(Ge,d+t):Math.min(d,Ge-t),_=Math.max(0,f-.94)*.22;return[g+l*_+u,f]});return[...h(-n),...h(n).reverse()]}),a=e(Ge-Fr+.018),c=[[Ge-n,a],[Ge-n,Lr],[Ge+n,Lr],[Ge+n,r]];for(const l of[.75,1.1,Lr])c.push([Da(l)-n,l]);for(const l of[Lr,1.1,.75,r,a])c.push([Da(l)+n,l]);return[...o,c]}const mo=Math.PI,$i=(n,t,e)=>new D(n,t,e);function zs(n){return n.phase==="line"?"points":n.phase==="pump"&&Al(n)?n.handbrake?"split":"secure":Wo(n)?"reopen":n.phase==="fetch"&&Dn(n)?n.paired?"releaseTail":"join":Dl(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&Il(n)||n.phase==="stage"&&Nl(n)?n.handbrake?"split":"secure":n.phase==="approach"&&Io(n)?n.coupled?"release":"couple":n.phase==="shove"&&Ol(n)||n.phase==="returnGate"?"gate":n.phase==="assemble"&&Dn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&Ul(n)?n.handbrake?"split":"secure":null}const Tr=.738,d_=1.12,p_=2.02,rn=n=>n*n*(3-2*n),Xe=(n,t,e,i)=>$i(t,e,i).applyQuaternion(n.quaternion).add(n.position),un=1.84,Ia=$i(-8.7,un,8),ps=$i(0,1,0),du=(n,t)=>new ar().setFromRotationMatrix(new ve().lookAt(n,t,ps));class m_{constructor(t,e,i,r,s){Yt(this,"seated",!1);Yt(this,"outside",!1);Yt(this,"pos",Ia.clone());Yt(this,"yaw",0);Yt(this,"pitch",0);Yt(this,"fov",65);Yt(this,"isFlagman",!1);Yt(this,"orbit",0);Yt(this,"elevation",0);Yt(this,"zoom",1);Yt(this,"headX",Tr);Yt(this,"stance",0);Yt(this,"hold",0);Yt(this,"inspect",!1);Yt(this,"lift",0);Yt(this,"points",!1);Yt(this,"crossing",!1);Yt(this,"buffers",!1);Yt(this,"doorTravel",3);Yt(this,"boarding",!1);Yt(this,"path",[]);Yt(this,"stage",0);Yt(this,"from",Ia.clone());Yt(this,"rot",new ar);Yt(this,"previousFov",65);Yt(this,"age",0);Yt(this,"facingRear",!1);this.camera=t,this.engine=e,this.wagon=i,this.tank=r,s.job==="inbound"?(this.pos.set(2.54,un,-36),this.look(this.pos,Xe(this.engine,0,2.09,2.22))):Oe(s)?(this.pos.set(-3.53,un,gi+9.06),this.look(this.pos,Xe(this.engine,-.5,2,2.1)),this.fov=67):Me(s)?(this.pos.set(-14.99,un,he+22),this.look(this.pos,Xe(this.engine,.45,2.21,2.25)),this.fov=63):this.look(Ia,$i(.25,1.948,21.9))}get doorOpen(){const t=this.doorTravel;return this.boarding?rn($t((t-.55)*2,0,1))*rn($t((2.34-t)*2.9,0,1)):rn($t(t*6,0,1))*rn($t((.97-t)*2.9,0,1))}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(t,e){const i=new Un().setFromQuaternion(du(t,e),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(t,e,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:t,rotation:du(t,e),fov:i,time:r}),this.pos.copy(t),this.look(t,e),this.fov=i}side(t){return this.isFlagman||t.job==="inbound"||Ls(t)||qr(t)?1:-1}destination(t,e){const i=this.side(e);if(t==="points")return $i(-15.41,un,ie(Je).z-.42);if(t==="ladder")return Xe(this.engine,i*2.56,un,Pi);if(t==="gate"||t==="reopen"){const s=Me(e)!==(t==="reopen");return $i(-15.52,un,Pr(s)+(s?1:-1)*1.72)}if(t==="secureTail"||t==="releaseTail")return Xe(this.tank,i*2.48,un,-4.69);const r=t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69;return Xe(this.wagon,i*2.48,un,r)}distance(t,e){const i=this.destination(t,e);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(t,e){return!this.seated&&!this.busy&&this.distance(t,e)<(t==="ladder"?1.37:1.12)}face(t,e){this.outside=!1,this.inspect=!1;const i=this.destination(t,e);this.near(t,e)?t==="gate"||t==="reopen"?i.set(-15.123,1.238,Pr(Me(e)!==(t==="reopen"))):t==="points"?i.set(-16.77,.85,ie(Je).z+1.13):t==="ladder"?i.copy(Xe(this.engine,this.side(e)*1.44,1.63,Pi)):(this.inspect=t==="splitTail"||t==="join"||t==="split"||t==="couple",i.copy(Xe(t==="secureTail"||t==="releaseTail"?this.tank:this.wagon,this.side(e)*(this.inspect?0:1.55),1.04,t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69))):i.y-=Math.min(1.16,.15*this.pos.distanceTo(i)),this.look(this.inspect?this.pos.clone().addScaledVector(ps,.32):this.pos,i)}operate(t){const e=zs(t);return!!e&&!this.external&&this.near(e,t)&&i_(t)}board(t,e=!1){if(!e&&(!this.near("ladder",t)||this.external||!He(t)))return;const i=this.side(t),r=this.engine,s=(o,a,c=Pi)=>Xe(r,o*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=Tr,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(t.phase)&&zc(t)===1,!e){this.boarding=!0,this.doorTravel=0,this.enqueue(s(2.55,un),s(1.427,1.695),69,.45),this.enqueue(s(2.02,2.71),s(1.221,2.027),72,.54),this.enqueue(s(1.889,3.27),s(.584,3.074),68,.24);const o=Xe(r,Tr,3.49,3.087);this.enqueue(o,Xe(r,Tr,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?mo:0,this.pitch=this.facingRear?-.084:-.243}canLeave(t){const e=this.destination("ladder",t);return He(t)&&t.phase!=="transfer"&&!Zn(t)&&t.phase!=="setting"&&Math.abs(e.z-he)>5.66&&(Math.abs(e.x+15.123)>.58||Math.abs(e.z-Pr(!0))>.48&&Math.abs(e.z-Pr(!1))>.48)}leave(t){if(!this.seated||this.busy||!this.canLeave(t))return;const e=this.side(t),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,t,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(s,o,a=Pi)=>Xe(i,s*e,o,a);(Math.abs(this.headX)>1.25||e*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=Tr,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",t),r(1.407,1.26),65,.637)}descendStep(){const t=this.pos.clone(),e=Xe(this.wagon,0,1.04,6.2);this.enqueue(t,e,67,.52),this.look(t.clone().addScaledVector(ps,.32),e)}shift(t,e=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.stance=t===0?0:t*(e||this.stance*t>0?2:1),t===0&&(this.yaw=0,this.pitch=-.243)}viewSide(t){return this.rear?-t:t}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){if(this.outside=!1,!this.rear){this.yaw=mo-.156,this.pitch=-.289;return}this.look(Xe(this.wagon,1.99,2.194,5.397),Xe(this.engine,1.86,3.17,3.37)),this.yaw-=this.wagon.rotation.y}turn(){this.yaw=this.rear?0:mo,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(t,e){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=t*.006,this.elevation=$t(this.elevation+e*.005,-1.11,1.11)):(this.yaw-=t*.0047,this.pitch=$t(this.pitch-e*.0047,-1.34,1.29)))}update(t,e,i){this.doorTravel+=t;const r=this.camera,s=h=>Number(i.has(h)),o=s("ArrowRight")-s("ArrowLeft"),a=s("ArrowDown")-s("ArrowUp");(o||a)&&this.drag(o*375*t,a*315*t);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=t;const u=rn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(e.signalling&&!this.outside)r.position.copy(Xe(this.wagon,1.99,2.194,5.397)),r.rotation.set(this.pitch,this.wagon.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=e.coupled&&this.rear,f=u?e.paired?this.tank:this.wagon:this.engine,d=Math.sign(this.headX)||1,g=h*(u?6.2:5.8);r.position.copy(Xe(f,d*2.11,2.38,g-h*.59)),r.lookAt(Xe(f,.24*d,.94,g+h*.32)),c=69}else if(this.points&&Rl(e)){const h=ie(Je),u=h.z+(this.crossing?No(!1):0),f=h.x-(this.crossing?.752:0);r.position.set(f+(this.crossing?0:1.56),3.5,u-(this.crossing?2.24:3.21)),r.lookAt(f,0,u+(this.crossing?0:1.38)),c=this.crossing?46:52}else if(this.crossing){const h=(ds(e)?en:0)+No(!1),u=ds(e)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=ds(e)?en:0;r.position.set(ds(e)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&Zn(e)){const h=ie(e.electric,"main").z,u=this.zoom*25.5,f=e.job==="inbound"?1-rn($t((e.timer-21)/4,0,1)):rn($t((e.timer-16)/6,0,1)),d=$t(h+f*4,-136,166),g=rn($t(Math.max((d-51)/31,(-d-22)/26),0,1)),_=this.orbit+(e.phase==="departure"?-.56+.26*g:-2.586-.26*g);r.position.set(5.45+Math.sin(_)*u,5.34+g*8+this.elevation*5,d+Math.cos(_)*u),r.lookAt(5.45,2.5,d),c=37+5*g}else if(this.outside&&e.job==="inbound"&&(e.phase==="mill"&&e.tail>=tr-12||e.millTime>0&&e.millTime<15)){const h=this.orbit-.75,u=16*this.zoom,f=this.tank.position;r.position.set(f.x+Math.sin(h)*u,7.6+this.elevation*5,f.z+Math.cos(h)*u),r.lookAt(f.x+1.36,2.73,f.z),c=51}else if(this.outside&&Ce(e)&&(e.phase==="transfer"||e.phase==="done")){const h=ie(Hn,"oil"),u=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*u,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*u),r.lookAt(h.x+2.88,1.87,h.z+.29),c=57}else if(this.outside&&e.phase==="done"&&(e.job==="delivery"||e.job==="inbound")){const h=ie(e.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&Oe(e)&&this.engine.position.z<-69){const h=$t(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(e.phase==="done"&&e.job!=="outbound"?this.wagon:this.engine).position.clone();e.phase==="done"&&e.job!=="outbound"&&h.lerp(this.tank.position,.5),e.coupled&&h.lerp(e.paired?this.tank.position:this.wagon.position,.48);const u=e.phase==="fetch"?rn($t((e.s-96)/29,0,1)):e.phase==="assemble"?rn($t((e.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=Ls(e)?rn($t((h.z+26)/36,0,1)):0,d=rn($t((h.z-56)/30,0,1)),g=this.orbit-1.19-2.84*f+.61*d-.18*u,_=$t(.356+.284*f+.352*d+.09*u+.32*Math.sin(f*mo)+this.elevation,.052,1.47),m=(e.phase==="done"?24:e.coupled?(e.paired?30:20.45)+f*5.2+d*2.6+7.5*u:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),p=m*Math.cos(_);r.position.set(h.x+p*Math.sin(g),h.y+m*Math.sin(_),h.z+p*Math.cos(g)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(s("KeyD")-s("KeyA"));this.hold=h?this.hold+t:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?Tr:Math.sign(this.stance)*(Math.abs(this.stance)===1?d_:p_);this.headX+=$t((u-this.headX)*(1-Math.exp(-12*t)),-t*5.4,t*5.4);const f=rn($t((Math.abs(this.headX)-.8)/.5,0,1)),d=rn($t((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Xe(this.engine,this.headX,3.49-d*.29+Math.sin(e.elapsed*13)*Math.abs(e.v)*.0018,3.087+f*.29)),r.rotation.set(this.pitch-d*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=d*8}else{const h=s("KeyW")-s("KeyS"),u=s("KeyD")-s("KeyA");if(h||u){this.inspect=!1,this.age+=t;const f=s("ShiftLeft")||s("ShiftRight")?5.6:3.3,d=$i(u,0,-h).applyAxisAngle(ps,this.yaw).normalize().multiplyScalar(t*f),g=Math.max(1,Math.ceil(d.length()/.14));for(let _=0;_<g;_++)for(const m of["x","z"]){const p=this.pos.clone();p[m]+=d[m]/g,this.walkable(p,e)&&(this.pos[m]=p[m])}this.pos.y=un+.032*Math.sin(this.age*12)}this.lift+=$t((this.inspect?1:0)-this.lift,-t*4,t*4),r.position.copy(this.pos),r.position.y+=rn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(t,e){if((this.pos.z<he?t.z>=he-4.74:t.z<=he+4.74)||t.x>9.1||t.x<(t.z>122?-39.5:-22.42)||t.distanceTo(this.engine.position)>138||Math.abs(t.z-he-11.41)<.32&&Math.abs(t.x+18)>3.05&&t.x<-3.7||Math.abs(t.z-gi-10.63)<.36&&Math.abs(t.x)<5&&(Math.abs(t.x)>2.15||!Oe(e)||e.phase==="cold"||e.phase==="done")||t.z<-95.4||t.z<-73.5&&Math.abs(t.x)>3.02&&Math.abs(t.x)<3.91||t.z<-11.8&&t.x<-10.25||t.z>82&&t.z<122&&t.x<-19.71||t.z>80&&t.x>-14.36&&t.x<-6.67||t.z>180&&(t.x<-38.3||t.x>-32.67&&t.x<-18.85))return!1;for(const i of[!1,!0])if(Math.abs(t.x+15.123)<.57&&Math.abs(t.z-Pr(i))<.47)return!1;return![this.engine,this.wagon,this.tank].some(i=>{const r=t.clone().sub(i.position).applyAxisAngle(ps,-i.rotation.y);return Math.abs(r.x)<1.82&&Math.abs(r.z)<(i===this.engine?6:6.46)})}}function Pn(n){const t=zs(n);return t&&t!=="gate"&&t!=="reopen"&&t!=="points"&&He(n)?t:null}const sr=n=>Jn(n)&&!n.joined,g_={approach:"Approach",slow:"Slow",stop:"Stop"};class Ef{constructor(t,e){Yt(this,"manual",!1);Yt(this,"auto",!1);Yt(this,"deployed",!0);Yt(this,"working",0);Yt(this,"walking",!1);Yt(this,"initialized",!1);Yt(this,"returning",!1);Yt(this,"climb",0);this.person=t,t.fov=67,t.isFlagman=!0,e&&this.init(e)}init(t){if(this.initialized)return;const e=this.person;this.initialized=!0,t.job==="inbound"&&["request","arrival"].includes(t.phase)?e.pos.set(7.93,un,ie(El,"main").z-5):t.coupled&&!t.joined&&t.phase!=="approach"?(this.deployed=!1,this.climb=1,e.pos.copy(this.step())):e.pos.copy(e.destination("couple",t)),e.yaw=Math.PI/2}step(){const t=this.person;return t.pos.clone().set(1.835,un,5.205).applyQuaternion(t.wagon.quaternion).add(t.wagon.position)}walkTo(t,e){const i=this.person,r=t.sub(i.pos);r.y=0;const s=r.length();return s<.04?!0:(this.walking=!0,i.yaw=Math.atan2(-r.x,-r.z),i.pos.addScaledVector(r.normalize(),Math.min(e*2.35,s)),!1)}get occupied(){return this.manual||this.auto}view(t,e){return e.signalling||this.manual?this.person:t}available(t,e=!0){return this.occupied||!!Pn(t)||e&&sr(t)&&!t.parked&&!this.deployed}deploy(t){const e=Pn(t);if(!e)return;const i=this.person;this.init(t),this.deployed||(this.deployed=!0,i.pos.set(2.391,un,5.86).applyQuaternion(i.wagon.quaternion).add(i.wagon.position)),i.face(e,t),this.working=0,this.walking=!1}swap(t){if(this.init(t),this.auto||!this.available(t))return!1;if(this.manual)return this.manual=!1,this.returning=this.needsStep(t),!0;if(t.signalling)return t.signalling=!1,!0;if(Pn(t))this.deploy(t),this.manual=!0;else if(sr(t)){t.signalling=!0,this.person.pitch=-.289,this.person.yaw=Math.PI-.156,this.person.outside=!1;const e=t.brake||t.dir<0||!t.power?"stop":zl({...t,signalling:!1});yf(t,e)}else return!1;return!0}stepDown(t){if(!t.signalling||!Pn(t))return!1;t.signalling=!1;const e=this.person.outside;return this.swap(t)?(e||this.person.descendStep(),!0):!1}assign(t){return!Pn(t)||this.auto?!1:(this.manual=t.signalling=!1,this.auto=!0,this.deploy(t),!0)}needsStep(t){return this.deployed&&!this.occupied&&t.coupled&&!Pn(t)&&!t.joined&&t.phase!=="approach"&&He(t)}update(t,e){this.walking=!1,this.init(t);const i=Pn(t),r=this.person;if(this.returning=!1,!this.deployed)if(r.pos.copy(this.step()),!t.coupled&&t.phase==="withdraw")this.deployed=!0,r.yaw=Math.PI/2;else return!1;const s=this.needsStep(t);if(this.climb>0&&!s&&(this.climb=Math.max(0,this.climb-e*2),this.auto))return!1;if(!this.occupied){if(!t.coupled&&t.phase==="withdraw"&&!t.joined&&r.distance("join",t)<1.9&&this.walkTo(r.destination("join",t),e),s){this.returning=!0;const a=this.step();this.walkTo(a.clone(),e)&&(this.climb=Math.min(1,this.climb+e*2),this.climb>=1&&(this.returning=!1,this.deployed=!1,r.pos.copy(a)))}return!1}if(!this.auto)return!1;if(!i)return this.auto=!1,!1;if(!this.walkTo(r.destination(i,t),e)||(r.yaw=r.side(t)*Math.PI/2,this.working+=e,this.working<1.32))return!1;this.working=0;const o=r.operate(t);return this.auto=o&&!!Pn(t),this.returning=o&&this.needsStep(t),o}save(){const t=this.person;return{manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,returning:this.returning,pos:t.pos.toArray(),yaw:t.yaw,pitch:t.pitch}}restore(t){var e;!t||((e=t.pos)==null?void 0:e.length)!==3||![...t.pos,t.yaw,t.pitch].every(Number.isFinite)||t.climb===void 0&&!t.manual&&!t.auto||(this.initialized=!0,this.climb=t.climb??0,this.returning=!!t.returning,this.person.pos.fromArray(t.pos),this.person.yaw=t.yaw,this.person.pitch=t.pitch,this.manual=!!t.manual,this.auto=!!t.auto,this.deployed=!!t.deployed)}}function x_(n,t){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(t*3.7),y:-.305,tilt:-.91};const e=t*3.95;return{x:.38+.238*Math.cos(e),y:.238*Math.sin(e),tilt:0}}const __=`# Yard rulebook

Edition 3 · Orders 07–12. These rules apply only to this fictional game yard.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. A left-side exception would need an arrow pointing to its track. There are no such exceptions in these orders.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. Check the route before moving.

J and J3 guard the points from the neck. T2, T3 and W face movements back toward the neck. D faces departures from the shed. S guards entry to the shed.

## Points and stopping

Vertical white bar means straight. Horizontal means diverging. A turning bar means wait. V cycles through the blades, crossing nose and cab. The station sets both ends of the crossover to track 3.

Keep the leading buffers short of a closed route. To reverse, draw the last wagon clear of the points and stop before S. Call with R. Clear J in 07 and 10, or J3 in 08, 11 and 12. A longer train needs more room. The distance prompt suggests a stopping place.

W marks the warehouse door, L the oil pump and F the timber crane. B17, T21 and G32 identify wagons. A floating gold arrow marks a walking destination. Q faces it.

## Speed and scoring

The 15 board gives the yard speed in km/h. Guide shows a suggested speed for the move. You control the throttle and brakes. A change in the guide speed does not slow the train.

Use W and S to change power. Notch 1 gives a crawl. Drag the red lever or use [ and ] to change braking by 20 percentage points. Space applies full brake. W releases the service brake and adds power. A heavier cut takes longer to stop. Use X to reverse at rest.

The game stops the train at buffer contact or the end of an authorised movement. Above 3 km/h, each such stop costs two points per excess km/h, rounded up. A job starts at 100 points. Press O at the end to see the score, number of incidents and worst speed. Speed alone costs nothing.

## Road crossing

The red-edged cross marks the crossing. Flashing red lamps hold road traffic. Dark lamps release traffic. The green sliding gates admit the train to the works.

Stop with the train short of the road. Walk to the approach cabinet and press E. Wait for the road to clear and the gate to open. In 08 and 12 call for the neck before pulling out.

Once the last vehicle clears the road, stop and press E at the far cabinet to release traffic. You can do this before lining up at W. The gate closes on the return. The station handles the separate crossing on the electric line.

## One flag, three signals

One yellow flag carries all three commands. Circle it to approach. Sweep it sideways below shoulder height to slow. Hold it still above your head to stop.

In 08 and 12, press F and hold A to watch the flagman from the rear window. Use T to take his place on the step. Send W for approach, S for slow or Space for stop. F looks between the driver and buffers. Use E to step down at contact.

Stop with at least 50% brake for ground work. Press E to leave the cab yourself, T to work as the flagman or K to send him. Work within reach. Couple before releasing a brake. Secure before detaching. T returns control to the driver. Give the flagman time to walk back to the step.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

P toggles the diesel handbrake when stopped. In 09 use Y for the battery and again for the starter. Wait for air and open doors, then release P. Move B17 into the staging area on track 2. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate.

## Oil depot L

In 10 take T21 from track 2 via the neck. Clear the road and stop short of I1. Release road traffic, walk to the lever and press E. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Through freight and timber yard F

In 11 board the diesel and call with R. Use C to watch the electric arrive on track 3. Wait until it clears. Couple to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing, push through and release the road.

Leave I1 straight. Stop G32 beneath the crane at F. Set its brake and split it from B17. Pull B17 back to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W, push it up to G32 at F and couple both. Release G32’s brake. Protect the road, call for the neck and draw both wagons out. Reopen the road, clear J3 and request track 3.

Push the entire train between T3 and the road. Secure the pair and detach. Pull the diesel clear of J3. Stop, radio with R and watch the electric collect both wagons. Each order has its own save.
`,wt=Math.PI,kl=D,ut=3421760,zt=2106669,Bt=9016217,ms=12503496,Jt=16759067,le=16772552,Ne=14103842,pu=15087392,dn=2376792,v_=1190965,Qe=1271901,M_=new $r({side:fi}),Ua=new Map;function ls(n,t){return Ua.has(n)||Ua.set(n,t()),Ua.get(n)}const Wc=new _i,y_=new kl(0,1,0),wi=new qe,Na=new kl,St=(n,t,e)=>new kl(n,t,e);class lr extends hi{constructor(){super(...arguments);Yt(this,"batches",new Map)}push(e,i){let r=this.batches.get(e.uuid);r||this.batches.set(e.uuid,r={geom:e,transforms:[],colors:[]}),wi.updateMatrix(),r.transforms.push(...wi.matrix.elements),r.colors.push(i)}part(e,i,r,s,o,a=1,c=1,l=1,h=0,u=0,f=0){wi.position.set(r,s,o),wi.scale.set(a,c,l),wi.rotation.set(h,u,f,"YXZ"),this.push(e,i)}box(e,i,r,s,o,a,c,l=0,h=0,u=0){this.part(Wc,e,i,r,s,o,a,c,l,h,u)}cyl(e,i,r,s,o,a,c="y",l=12,h=1){const u=ls("c"+l+":"+h,()=>{const f=new Vr(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,e,i,r,s,o,a,o,c==="z"?wt/2:0,0,c==="x"?wt/2:0)}stone(e,i,r,s,o,a,c,l=0,h=0){this.part(ls("f"+l,()=>{const u=new gl(1,l);return u.computeVertexNormals(),u}),e,i,r,s,o,a,c,0,h)}line(e,i,r,s,o=0){Na.subVectors(r,i);const a=Na.length();a<1e-4||(wi.position.lerpVectors(i,r,.5),wi.scale.set(s,a,o||s),wi.quaternion.setFromUnitVectors(y_,Na.normalize()),this.push(o?Wc:ls("rail",()=>new Vr(1,1,1,8)),e))}torus(e,i,r,s,o,a,c="z"){this.part(ls("t"+o+":"+a,()=>new _l(o,a,6,20)),e,i,r,s,1,1,1,c==="y"?wt/2:0,c==="x"?wt/2:0)}profile(e,i,r,s,o,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=ls(h,()=>{const f=new ko(i.map(([d,g])=>new ht(d,g)));return new Ns(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,e,r,s,o,1,1,1,0,l)}finish(e=!0){for(const{geom:i,transforms:r,colors:s}of this.batches.values()){const o=new qu(i,M_,s.length);o.instanceMatrix.array.set(r),s.forEach((a,c)=>o.setColorAt(c,b_.setHex(a))),o.castShadow=e,o.receiveShadow=!0,this.add(o)}return this.batches.clear(),this}}const b_=new ne;function Et(n,t=0,e=0,i=0){const r=new lr;return r.position.set(t,e,i),n.add(r),r}function Fa(n,t,e,i,r,s,o,a,c=0){const l=new we(Wc,typeof t=="number"?new $r({color:t}):t);return l.position.set(e,i,r),l.scale.set(s,o,a),l.rotation.y=c,n.add(l),l}function Qr(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new Sp(i);return r.colorSpace=vn,r.anisotropy=4,r}const S_=new Fs(1,1);function ts(n,t,e,i,r,s,o,a=0,c=!1){const l={map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new we(S_,c?new $r(l):new Tn(l));return h.position.set(e,i,r),h.scale.set(s,o,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const Oa=new Map;function Re(n,t,e,i,r,s,o,a=0,c="#123640",l="#fff4dd"){const h=[t,c,l,s/o].join("|"),u=Math.min(512,Math.round(128*s/o));return Oa.has(h)||Oa.set(h,Qr(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(t,u/2,69,u*.916)})),ts(n,Oa.get(h),e,i,r,s,o,a,!0)}function Xo(n,t,e,i,r,s,o,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(ut,e+l*(s+.02)/2,i,r,.02,o+.04,.2),n.box(ut,e,i+l*(o+.02)/2,r,s,.02,.2);const h=Re(n,t,e,i,r+l*.1,s,o,l===1?0:wt,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}const E_=Qr(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"rgba(29,20,26,.79)"),t.addColorStop(.55,"rgba(35,23,33,.5)"),t.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)});function Ds(n,t,e,i,r,s,o=1){const a=ts(n,E_,t,e,i,r,s);return a.rotation.x=-wt/2,a.material.opacity=o,a}let Ba=783;const Ft=()=>(Ba=Math.imul(1664525,Ba)+1013904223>>>0,Ba/4294967296),Sn=n=>n[Math.floor(Ft()*n.length)],Ar=1974567,So=3618104,w_=Qr(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let t=-1;t<5;t++)for(const e of[-1,1])n.beginPath(),n.moveTo(384+e*(t*147+10),-10),n.lineTo(384+e*(t*147+140),202),n.stroke()}),wf=new Tn({color:16774342}),T_=Qr(128,128,n=>{const t=n.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"#fffefa"),t.addColorStop(.3,"#ffca6399"),t.addColorStop(1,"#ff9b2600"),n.fillStyle=t,n.fillRect(0,0,128,128)}),za=new n0({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function ks(n,t,e=!1,i){const r=t/2-.63;n.box(ut,0,1.14,0,2.64,.34,r*2),n.box(zt,0,.86,0,1.16,.5,r*1.9);const s=[],o=e?t>pi?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of o){const c=Et(n,0,.46,a);c.cyl(ut,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(ms,l*.748,0,0,.46,.14,"x",32),c.cyl(ut,l*.685,0,0,.489,.035,"x",32),c.cyl(zt,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(Bt,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(So,l*1.06,.665,a,.19,.37,1.3),n.box(zt,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(So,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(ut,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?ut:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}s.push({axle:c.finish(),offset:a}),Ds(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(So,a*1.32,1.2,0,.12,.23,r*2),n.box(e?10102813:ut,0,.91,a*(r-.087),2.8,.73,.17),e&&ts(n,w_,0,.914,a*(r+.003),2.8,.715,a>0?0:wt,!0);for(const l of[-1,1]){const h=l*.88;n.box(zt,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(Bt,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(ut,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(Bt,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(ut,0,.988,a*(r+.063),.33,.38,.13),n.cyl(Bt,0,.99,a*(r+.2),.097,.22,"z"),n.torus(zt,0,.988,a*(r+.317),.094,.047,"x");const c=Et(n,0,.983,a*(r+.317));c.torus(Bt,0,-.153,0,.074,.026),c.cyl(ut,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(Bt,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),(!e||a===1)&&(i==null||i.push(c));for(let l=0;l<8;l++){const h=wt*l/8;n.cyl(zt,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(Ne,.393,.918,a*(r+.12),.22,.055,.09)}return Ds(n,0,-.086,0,5.2,t*1.32),s}function mu(n,t,e,i,r){n.cyl(zt,t,e,i,.173,.18,"z",24),n.cyl(Bt,t,e,i+r*.098,.146,.035,"z",24);const s=new we(new Jr(.118,28),wf);s.position.set(t,e,i+r*.12),s.rotation.y=r>0?0:wt,n.add(s);const o=ts(n,T_,t,e,i+r*.128,.64,.64,s.rotation.y);return o.material.blending=Xa,o}function A_(){const n=[],t=new lr,e=ks(t,pi,!0,n);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Bt,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(So,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])t.box(ut,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])t.box(ut,c*1.08,.69,l,.21,.244,2.48)}const i=Et(t,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(Ne,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(Ne,0,2.236,-4.668,.06,1.06,.052);const r=[mu(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(mu(t,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?pu:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(le,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(le,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(ut,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(Jt,c*1.411,1.972,l,.027,1.051);t.line(Jt,St(c*1.411,2.49,-5.04),St(c*1.411,2.49,1.21),.03),t.line(Jt,St(c*1.411,2.49,4.03),St(c*1.411,2.49,4.974),.03);for(const l of[Pi-.298,Pi+.298]){t.box(ut,c*1.45,.902,l,.087,1.21,.051),t.cyl(Jt,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])t.cyl(Jt,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])t.box(ut,c*1.423,l,Pi,.142,.067,.566),t.box(Jt,c*1.498,l+.008,Pi,.015,.046,.566)}i.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(ut,-.385,3.82,.892,.106,.264),t.cyl(zt,-.385,3.96,.892,.163,.048);const s=[],o=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;t.box(Ne,0,2.06,l,2.895,1.084,.113),t.box(8725787,0,2.593,l,2.87,.071,.141),t.box(Ne,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(Ne,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(Ar,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(Ar,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])t.box(Ar,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}Fa(t,za,0,3.214,l,2.54,1.11,.007),t.line(zt,St(.938,3.795,l-.092),St(1.194,3.106,l-.092),.015),t.line(zt,St(1.075,3.459,l-.104),St(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(Ar,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])t.box(Ar,u+f,3.215,l,.039,1.16,.131);Fa(t,za,u,3.214,l,1.195,1.134,.007),t.line(zt,St(u+.225,3.796,l+c*.082),St(u+.481,3.131,l+c*.082),.013),t.line(zt,St(u+.437,3.483,l+c*.089),St(u+.514,2.855,l+c*.089),.016)}t.box(Ne,c*1.399,2.055,2.114,.105,1.09,1.477);const h=Et(t);h.box(Ne,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(Ne,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(Ne,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,d=u<3?t:h;for(const _ of[2.62,3.785])d.box(Ar,c*1.396,_,u,.122,.048,f);const g=Fa(d,za,c*1.395,3.201,u,.007,1.16,f);u>3&&o.push(g)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(pu,c*1.484,2.065,3.35,.025,1.014,.893),h.box(ut,c*1.509,2.423,3.702,.062,.047,.203),s.push(h.finish()),Re(t,"D  07",c*1.458,2.245,2.112,.696,.214,c*wt/2,"#351e18")}t.profile(le,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(ut,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const a=Et(t,.398,.499,pi/2);for(let c=0;c<12;c++){const l=h=>St(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(zt,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:t.finish(),wheels:e,link:n[0],hose:a,doors:s,panes:o,lights:c=>{wf.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const Xc=10044970,Eo=6893344;function gu(n,t){const e=Et(n,t*1.52,2.54);e.box(Eo,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)e.box(i%2?12080177:Xc,t*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])e.box(7418913,t*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])e.box(7615778,t*.096,0,i,.077,2.34,.125);for(const i of[-1,1])e.box(8470568,t*.111,0,0,.073,.114,3.62,i*.665);return e.box(ut,t*.178,-.481,1.401,.056,.36,.045),e.finish()}function Hl(n,t,e,i){n.box(12219715,t,e+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const s of[-.38,.38])n.box(15446643,t+r*.528,e+.46,i+s,.047,.79,.092),n.box(15051107,t+s,e+.46,i+r*.476,.104,.79,.053);for(const s of[.194,.727])n.box(15315324,t+r*.552,e+s,i,.056,.098,1),n.box(16764297,t,e+s,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,t+r*.429,e+.048,i,.112,.096,1)}function Vl(n,t,e){const i=Et(n,t*1.55,1.043,-4.69);i.torus(Jt,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(Jt,0,0,0,.035,.45,.021,r*wt/3);i.cyl(Bt,0,0,0,.04,.064,"x"),i.cyl(zt,t*.044,.192,0,.022,.098,"x"),n.cyl(ut,t*1.433,1.043,-4.69,.061,.202,"x"),e.push(i.finish())}function Tf(n){n.box(ut,1.68,.51,5.205,.554,.089,.687),n.box(Jt,1.959,.51,5.205,.029,.081,.685);for(const t of[4.93,5.48])n.line(ut,St(1.33,1.144,t),St(1.79,.502,t),.047);for(let t=0;t<8;t++)n.box(Bt,1.716,.565,4.946+t*.073,.421,.016,.024);n.cyl(Jt,1.609,1.949,4.903,.029,1.278);for(const t of[1.33,2.561])n.cyl(Jt,1.543,t,4.903,.028,.163,"x")}function R_(){const n=[],t=[],e=new lr,i=ks(e,Be,!1,n);e.box(8802872,0,1.334,0,2.933,.109,11.17),Tf(e);const r=gu(e,-1);gu(e,1);for(const o of[-1,1]){e.box(Xc,0,2.543,o*5.543,2.876,2.438,.102),e.box(Eo,0,3.83,o*5.55,2.42,.222,.11);for(const a of[-1.338,-.53,.53,1.338])e.box(Eo,a,2.565,o*5.598,.118,2.4,.1);for(const a of[-1,1]){for(let c=0;c<13;c++)e.box(c%2?Xc:10373675,o*1.412,1.458+c*.184,a*3.516,.109,.18,4.07);for(let c=0;c<5;c++)e.box(Eo,o*1.478,2.536,a*(1.506+c*1.013),.081,2.467,.092)}for(const a of[1.36,3.766])e.box(6763043,o*1.495,a,0,.122,.114,11.186);Re(e,"B17",o*1.563,2.965,4.541,1.269,.514,o*wt/2,"#673125"),Re(e,"21 55   150  0417-8",o*1.559,1.74,4.541,1.69,.193,o*wt/2,"#673125"),Vl(e,o,t);for(const a of[-1,1])for(let c=0;c<2;c++)(o<0||a<0||c>0)&&Hl(e,o*.649,1.394,a*(2.281+c*1.234))}const s=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];e.profile(10067620,s,0,3.783,0,11.357);for(let o=-5;o<=5;o++)e.profile(7502210,s,0,3.801,o*1.125,.045);return{m:e.finish(),wheels:i,door:r,handwheels:t,link:n[0],tail:n[1]}}function C_(){const n=new lr,t=[],e=ks(n,Be,!1,t),i=[];Tf(n),n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const r of[-1,1]){n.part(new Vr(.897,1.316,.56,16),16043150,0,2.635,r*4.559,1,1,1,r*wt/2),n.cyl(16768678,0,2.635,r*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,r*3.39,1.305,.037),n.box(ut,r*1.106,1.528,0,.114,.421,7.222);for(const s of[-.332,.332])n.cyl(Bt,r*1.435,2.557,s,.027,3.2),n.line(Bt,St(r*1.435,4.15,s),St(r*.66,4.56,s),.03);for(let s=0;s<11;s++)n.box(Bt,r*1.45,1.213+s*.282,0,.054,.043,.701);for(const s of[-1,1])n.cyl(Bt,r*.659,4.295,s,.035,.831),n.box(Bt,0,4.697,s,1.344,.057,.056);n.box(Bt,r*.658,4.7,0,.052,.041,2),Vl(n,r,i),n.cyl(Bt,r*1.34,1.415,1,.105,.562,"x"),n.cyl(ut,r*1.615,1.415,1,.158,.091,"x"),n.cyl(Jt,r*1.667,1.415,1,.108,.038,"x"),Re(n,"T21",r*1.325,2.63,1.882,.87,.373,r*wt/2,"#4a4841")}return n.box(ut,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:t[0],wheels:e,handwheels:i}}function Rr(n,t,e,i){const r=$x(t,e,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function hs(n,t,e){const i=n.m.rotation.y;for(const{axle:r,offset:s}of n.wheels){const o=ie(t+s,e),a=o.x-n.m.position.x,c=o.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(t/.46,o.yaw-i,0,"YXZ")}}function P_(n){const t=n===0,e=n===1,i=t?1341877:e?2262135:14109474,r=new lr,s=[10,6,4.2][n],o=t||e?2.34:1.73;if(r.box(i,0,.833,0,s,1.08,o),t){r.box(le,0,2.168,0,s,1.59,o),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(dn,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(ut,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(ut,a,1.673,1.213,1.016,2.369,.066)}else if(e){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(dn,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(dn,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(t||e)&&r.box(dn,s/2,t?2.122:1.987,.542*a,.071,t?1.192:.726,1.03),r.box(le,s/2,.883,.632*a,.055,.157,.314),r.box(Ne,-s/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*s*.318;r.cyl(zt,h,l,a*o*.447,l,.285,"z",16),r.cyl(Bt,h,l,a*(o*.447+.155),l*.6,.061,"z",12)}}return r.box(ut,s/2,.529,0,.162,.142,o+.032),Ds(r,0,.009,0,s*1.423,o*1.5),r.finish()}function Af(n,t,e,i,r=!1){const s=Et(n,t,e,i),o=2309476,a=r?16740886:o;if(r)for(const c of[-1,1])s.box(le,.145,1.188,c*.136,.024,.469,.048);return s.box(a,0,1.097,0,.295,.668,.421),s.box(r?le:ut,0,.943,0,.307,.068,.438),s.cyl(13207889,0,1.563,0,.147,.279,"y",8),s.box(14590318,.13,1.543,0,.086,.062,.054),s.cyl(r?o:Jt,0,1.739,0,.178,.166,"y",10,.746),s.cyl(r?o:Jt,.027,1.685,0,.208,.039),s}function Li(n,t,e,i,r=!1){const s=Af(n,t,e,i,r),o=2309476;for(const a of[-1,1])s.box(zt,.046,.083,a*.128,.309,.169,.151),s.box(o,0,.474,a*.122,.212,.693,.182,0,0,a*.068),s.box(le,0,.296,a*.121,.221,.047,.191),s.box(o,-.024,1.131,a*.258,.159,.431,.145,0,0,-.128),s.box(o,.09,.864,a*.257,.35,.15,.14,0,0,-.4),s.box(Jt,.263,.82,a*.253,.138,.143,.128);return s.finish()}function L_(n){const t=Et(n);t.box(Jt,0,.5,0,1.963,.712,1.03),t.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const s of[-1,1])t.cyl(zt,r*.663,.297,s*.469,.293,.18,"z",16),t.cyl(ut,r*.663,.297,s*.571,.162,.073,"z"),t.box(ut,r*.639,1.458,s*.436,.062,1.479,.063);t.box(ut,1.021,1.023,r*.359,.134,2.046,.104),t.box(zt,1.572,.175,r*.285,1.138,.058,.141)}t.box(ut,0,2.165,0,1.553,.09,1.112),t.box(3157813,-.396,1.129,0,.124,.652,.672),t.box(zt,.433,1.024,0,.351,.25,.809),t.cyl(Bt,.308,1.256,0,.037,.346),t.torus(zt,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){t.box(16773090,.786,2.066,r*.411,.09,.163,.18),t.box(13383457,-.968,.862,r*.353,.033,.091,.15),t.box(16563218,-.248,.481,r*.529,.814,.425,.034),t.cyl(Bt,.664,.294,r*.607,.126,.08,"z");for(let s=0;s<5;s++)t.box(4929828,-.765,.812+.059*s,r*.517,.186,.022,.014)}Ds(t,0,-.019,0,3.27,1.893,.89),Li(t,-.111,.592,0).scale.set(.845,.84,.845);const i=Et(n);return Hl(i,0,0,0),i.finish(),t.finish(),{m:t,load:i}}function D_(n){const t=Et(n);t.box(5657944,0,-.152,he,232,.275,8.416);for(let o=-25;o<=25;o++){const a=o*4.14;(a<-20||a>-15&&a<-2||a>13)&&t.box(le,a,-.009,he,2,.009,.1)}for(const o of[-1,1]){for(const a of[-62,60])t.box(11971473,a,-.118,he+o*4.96,77,.39,1.45),t.box(le,a,-.011,he+o*3.93,77,.018,.11);for(const a of[-18,5.45]){const c=a+o*(a<0?4.244:2.72),l=he-o*4.78;t.cyl(ut,c,1.646,l,.047,3.39);for(const h of[-1,1])t.box(Ne,c,2.68,l,.086,1.845,.247,h*.59),t.box(le,c,2.68,l,.094,1.721,.158,h*.59);t.box(ut,c,1.537,l,.296,.506,.667)}t.box(Bt,-18+3.347*o,1.44,he+11,.31,3.46,.312);for(let a=0;a<6;a++)t.box(a%2?Jt:zt,-18+3.347*o,.071+a*.244,he+11,.334,.236,.345)}const e=[-1,1].map(o=>{const a=Et(n);a.box(Qe,0,1.501,0,3.25,3.127,.118);for(let c=0;c<5;c++)a.box(3315337,(c-2)*.61,1.488,0,.057,3.136,.177);return a.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-o*.746),a.finish()});for(const o of[-1,1]){const a=Et(n,-15.123,0,Pr(o===1));o===1&&(a.rotation.y=wt),a.box(7571330,0,.626,0,.77,1.873,.43),a.box(2636346,0,1.239,-.231,.535,.402,.044),a.cyl(Ne,-.138,1.238,-.289,.075,.092,"z"),a.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Re(a,"W",0,.773,-.233,.487,.338,wt),a.finish()}Li(t,-14.582,-.196,he-8.354,!0).rotation.y=2.421,Li(t,-21.452,1.383,ie(Wr).z+3.289,!0).rotation.y=1.951,Li(t,15.84,.362,14.82,!0).rotation.y=wt;for(let o=0;o<3;o++){const a=-26.3-o*.89,c=he+5.51+Ft()*.31,l=Li(t,a,.084,c,o%2===1);l.rotation.y=1.35+Ft()*.33}t.box(2120092,-27.4,2.61,he+5.836,5.161,.164,1.903);for(const o of[-29.6,-25.2])t.box(ut,o,1.298,he+6.577,.093,2.465,.107);t.finish();const i=[0,1,2].map(o=>{const a=P_(o);return n.add(a),a.position.z=he+(o===1?-2:2),o===1&&(a.rotation.y=wt),a}),r=[-18,5.45].map(o=>[-1,1].map(a=>{const c=new Tn({color:11147281});for(const l of[-1,1]){const h=new we(new Ho(.113,8,6),c);h.position.set(o+a*(o<0?4.244:2.72),1.555,he-a*4.78+l*.166),n.add(h)}return c})),s=L_(n);return o=>{const a=o.job==="shed"?0:Me(o)?o.phase==="draw"&&!o.heldRoad?1-$t(o.timer/2.25,0,1):+!["setting","assemble","stow","dispatch","departure","withdraw","done"].includes(o.phase):o.phase==="protect"?$t(o.timer/2.25,0,1):Number(["spot","mill","line","throw","pump","transfer","withdraw","done"].includes(o.phase));e.forEach((d,g)=>d.position.set(-18+(g?1:-1)*(1.644+a*3.35),0,he+11)),i.forEach((d,g)=>{d.position.x=o.traffic[g]}),r.forEach((d,g)=>d.forEach((_,m)=>_.color.setHex((g?Vc(o):o.heldRoad)&&Math.floor(o.elapsed*2.5)%2===m?16719891:4397851)));const c=o.phase==="done"&&(o.job==="delivery"||o.job==="inbound")?o.timer:0,l=$t(c/3,0,1),h=$t((c-3.2)/3,0,1),u=o.door?ie(o.car).z:ie(Wr).z,f=-23.513+4.226*(l-h);s.m.position.set(f,1.402,u),s.load.visible=o.door>0,s.load.position.set(-17.597-4.226*h,1.394+.22*$t((c-2.92)/.28,0,1),u)}}function I_(n,t){n.background=new ne(10476287),n.fog=new ul(12641535,.005),n.add(new s0(14741247,16763582,1.39));const e=new c0(16773333,3.77);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-12e-5,e.shadow.normalBias=.023,n.add(e,e.target),t.shadowMap.enabled=!0,t.shadowMap.type=Au;const i=new we(new Ho(385,32,18),new di({side:an,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=Et(i);for(let s=0;s<28;s++){const o=Ft()*wt*2,a=23+Ft()*67,c=Math.cos(o)*224,l=Math.sin(o)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+Ft()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(o)*58,a+f*.57,l-u*Math.cos(o)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(s,o)=>{i.position.set(s,0,o);const a=Math.round(s*2)/2,c=Math.round(o*2)/2;e.position.set(a-49,68,c-42),e.target.position.set(a,0,c)}}class xu{constructor(){Yt(this,"p",[]);Yt(this,"colors",[])}add(t,e,i,r,s=1){const o=new ne(r);this.p.push(...t.toArray(),...e.toArray(),...i.toArray()),this.colors.push(...o.toArray(),...o.toArray(),...o.multiplyScalar(s).toArray())}build(t,e){const i=new ln;i.setAttribute("position",new me(this.p,3)),i.setAttribute("color",new me(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:Xn},s=new we(i,e?new $r(r):new Tn(r));s.receiveShadow=e,t.add(s)}}const Gl=[7840039,6327317,9023525,10008351,4487457,3372832];function bn(n,t,e,i,r=!1){const s=i*(r?.092:.286);n.cyl(6902070,t,i*.24,e,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,t,i*.484,e,s*.927,i*.291,s*.958,1);const o=r?10:8;for(let a=0;a<o;a++){const c=a/o,l=a*2.39,h=r?(.9-.37*c)*s:s*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*s:s*(1-c*.86);if(n.stone(Sn(a<3?[4284707,3626786,5270818]:Gl),t+f*Math.sin(l),u,e+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&t>-34&&t<33){const d=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],t+f*Math.sin(l)+h*.812*Math.sin(d),u+h*.31,e+f*Math.cos(l)+h*.846*Math.cos(d),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function li(n,t,e,i){for(let r=-1;r<=1;r++)n.stone(Sn(Gl),t+Ft()*.35,i*.305,e+r*i*.48,i*.64,i*(.58+Ft()*.29),i*.66,1,Ft()*wt)}function U_(n){const t=new xu;for(let i=0;i<2;i++){const r=[];for(let s=0;s<4;s++){const o=[];for(let a=0;a<132;a++){const c=a*wt/66,l=108+i*69+s*24+Ft()*12,h=s===0?-6:s*(4+i*1.9+Math.sin(c*5+i)*1.74+Math.cos(9*c)*1.16)+Ft()*6;o.push(St(Math.cos(c)*l,h,Math.sin(c)*l+38+Math.max(0,Math.sin(c))**4*97-Math.max(0,-Math.sin(c))**6*46))}o.push(o[0]),r.push(o)}for(let s=0;s<3;s++)for(let o=0;o<132;o++){const[a,c,l,h]=[r[s][o],r[s+1][o],r[s+1][o+1],r[s][o+1]],u=i?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];t.add(a,c,l,Sn(u)),t.add(a,h,l,Sn(u))}}t.build(n,!1);const e=Et(n);e.box(9546298,0,-.522,30,479,.5,486);for(let i=0;i<300;i++){const r=Ft()*2*wt,s=88+Ft()*18;e.stone(Sn(Gl),s*Math.sin(r),3,s*Math.cos(r)*1.72+33+Math.max(0,Math.cos(r))**4*63,3+Ft()*3,4+Ft()*8,6,1,i)}e.finish(!1);for(let i=-75;i<155;i+=25){const r=Et(n);for(let s=0;s<7;s++){const o=i+Ft()*25;Math.abs(o-he)>7&&bn(r,35+Ft()*8,o,7+Ft()*10,s%2===0),Math.abs(o-he)>6&&bn(r,-50-Ft()*10,o,7+Ft()*11,s%2===1)}for(let s=0;s<3;s++){const o=i+s*8.1+2;o<55&&bn(r,-28-Ft()*4,o,10+Ft()*9,!0),(o<3||o>49&&Math.abs(o-he)>7)&&bn(r,21+Ft()*7,o,7+Ft()*9,!0),o>44&&o<141&&Math.abs(o-he)>7&&Math.abs(o-89)>10&&Math.abs(o-119)>11&&bn(r,o<60?-26.55:-6.55,o,8+Ft()*5,!0),o<-6&&bn(r,-23-Ft()*7,o,8+Ft()*8,s%2===0)}for(let s=0;s<13;s++){const o=i+Ft()*25;(o>38||o<0)&&li(r,17,o,.83+Ft()),(o<4||o>37&&o<58)&&li(r,-25,o,1.05+Ft()),o>36&&Math.abs(o-he)>6&&li(r,-4.35,o,.65+Ft()*.68)}r.finish()}for(let i=-55;i<128;i+=18){const r=new xu;for(let s=0;s<2900;s++){const o=i+Ft()*18,a=o>0&&s%2===0,c=(Ft()>.5?1:-1)*(1.63+Ft()**1.65*5.76),{x:l,z:h}=ie(o,a,c);if(Math.abs(l)<1.68||h>en&&Math.abs(l-ie(h+Math.min(.62,(h-en)*.021),"three").x)<1.8||Math.abs(l-5.45)<1.78||Math.abs(l-10.91)<1.73||l<-6.3&&Math.abs(h-he)<5.4||l<-19.8&&h>80||h>77.95&&h<102.14&&Math.abs(l+15.384)<.91||l<-5.8&&h>2&&h<24||!a&&o>0&&Math.abs(l-ie(o+o/65*3).x)<1.86)continue;const u=(.102+Ft()**2*.389)*Math.min(1,Math.abs(c)-1.25),f=Sn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let d=0;d<4;d++){const g=Ft()*wt*2,_=u*(.58+Ft()*.73),m=l+d*.067-.115,p=h+Ft()*.12;r.add(St(m-.044,-.278,p),St(m+.051,-.274,p-.033),St(m+.134*Math.sin(g),_-.273,p+.13*Math.cos(g)),f,1.68)}if(s%15===0){const d=u-.28;r.add(St(l-.016,-.27,h),St(l+.016,-.27,h),St(l,d,h),6058788),r.add(St(l-.082,d+.036,h),St(l+.075,d+.063,h),St(l,d-.024,h+.051),Sn([16758042,16767555,16770448,14765856]))}}r.build(n,!0)}}function N_(n){const t=Af(n,0,-.051,0,!0),e=2309476,i=.34,r=1.3,s=[-1,1].map(o=>{const a=Et(t,0,.8,o*.12);a.box(e,0,-.34,0,.213,.734,.176),a.box(le,0,-.51,0,.216,.046,.182),a.box(zt,.045,-.72,0,.309,.163,.154),a.finish();const c=Et(t,0,r,o*.245);c.box(e,i/2,0,0,i+.085,.157,.151),c.finish();const l=Et(c,i);return l.line(e,St(0,0,0),St(i,0,-o*.117),.136),l.box(Jt,i,0,-o*.117,.149,.147,.14),l.finish(),{side:o,leg:a,arm:c,elbow:l}});return t.finish(),(o,a)=>{const c=Math.min(a,Cl-a,3),l=$t(c/1.5,0,1),h=Math.sin((c<1.5?2:4)*wt*c/1.5),u=$t((c-.9)/.6,0,1),f=wt-.93,d=.496;t.position.x=Ji.lerp(4.99,o.x-d*Math.cos(f),l),t.position.z=Ji.lerp(2.346,o.z+d*Math.sin(f),l),t.rotation.y=wt-.93*u;const g=o.y-t.position.y-r,_=Math.acos($t(Math.hypot(d,g)/(2*i),0,1));for(const{side:m,leg:p,arm:E,elbow:M}of s)p.rotation.z=m*h*.34,E.rotation.z=Ji.lerp(-1.62-m*h*.24,Math.atan2(g,d)-_,u),M.rotation.z=Ji.lerp(1.04,2*_,u)}}function F_(n){const t=ie(Hn,"oil"),e=Et(n,t.x,0,t.z),i=1474161;e.box(11972e3,11,-.224,0,18.4,.332,33),e.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let u=-8;u<=8;u++)e.box(9799540,11,-.057,u*2,18.4,.01,.022);for(let u=0;u<19;u++)e.box(10130824,20,.74,u*2-19,.23,2.09,1.959),e.box(11445399,20,1.723,u*2-19,.332,.15,2),u%4===0&&bn(e,22.6,u*2-20,11+u%5,!0);e.cyl(Qe,7.62,1.017,0,.16,18.6,"z");for(let u=-1;u<=1;u++){const f=u*8.83;e.cyl(9471094,12,.27,f,3.51,.68,"y",24),e.cyl(16773072,12,6.11,f,3.23,11,"y",24),e.cyl(i,12,8.61,f,3.254,1.729,"y",24);for(const d of[1.38,3.57,6.32,11.54])e.torus(12433060,12,d,f,3.248,.04,"y");e.cyl(Bt,12,12,f,3.27,.84,"y",24,.191),e.cyl(ut,12,12.51,f,.61,.184);for(const d of[12.13,12.64])e.torus(Jt,12,d,f,3.123,.038,"y");for(let d=0;d<14;d++)e.cyl(Jt,12+Math.cos(d*wt/7)*3.123,12.14,f+Math.sin(d*wt/7)*3.123,.036,1.08);Re(e,"L 0"+(u+2),8.706,8.617,f,1.835,.934,-wt/2,"#126256"),e.cyl(Qe,8.51,1.017,f,.128,1.84,"x"),e.cyl(Jt,8.14,1.017,f,.221,.09,"x");for(const d of[-1,1])e.cyl(Bt,12+d*.353,6.329,f-3.424,.047,12.72);for(let d=0;d<33;d++)e.cyl(Bt,12,d*.374+.34,f-3.424,.032,.71,"x")}for(const u of[-4.24,4.24]){e.box(i,6.8,2.587,u,.199,5.36,.229),e.box(i,4.64,5.05,u,5.136,.227,.229),e.line(i,St(6.8,3.175,u),St(4.72,5.056,u),.16,.16);for(let f=0;f<8;f++)e.box(f%2?zt:Jt,6.8,.127+f*.208,u,.224,.209,.247);e.box(Bt,4.048,4.849,u,1.505,.12,.32),e.box(le,4.048,4.78,u,1.475,.053,.293)}e.box(3114872,4.77,5.31,0,5.93,.28,9.8),e.box(Qe,4.77,5.078,-4.858,5.918,.963,.13),Re(e,"L   •   ÉTOLAJ",4.77,5.09,-4.958,5.463,.784,wt,"#125549"),e.box(Qe,1.85,5.04,0,.146,.833,9.873),Re(e,"L   •   OLAJ",1.746,5.04,0,3.589,.674,-wt/2,"#125549"),e.box(9209986,5.49,.198,1,3.15,.534,1.695),e.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let u=0;u<8;u++)e.cyl(3233408,5.27+.126*u,.934,1,.468,.048,"x",12);e.cyl(Qe,6.87,1.017,1,.131,1.535,"x"),e.cyl(Bt,4.384,1.179,1,.187,.914,"x"),e.cyl(Jt,3.918,1.179,1,.249,.095,"x"),e.cyl(ut,4.67,1.56,1,.055,.728),e.torus(Ne,4.67,1.936,1,.206,.032,"y"),e.box(ut,5.73,.84,-1.495,.126,1.838,.12),e.box(Bt,5.73,1.437,-1.495,.669,.848,.429),e.box(dn,5.73,1.574,-1.725,.516,.232,.06);for(const u of[-.14,.14])e.cyl(u<0?Ne:Qe,5.73+u,1.292,-1.737,.069,.104,"z");const r=Et(e,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),e.box(ut,-2.3,.682,0,.099,1.84,.105),Xo(e,"L",-2.3,1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const u of[-1.2,1.2])e.box(Jt,2.567,-.09,u,1.611,.036,.144);e.box(11227951,0,3.65,29,37,7.83,12),e.box(4547957,0,7.79,29,38,.351,13.54);for(let u=-3;u<=3;u++){e.box(dn,u*5,4.4,22.93,4.316,3.89,.172);for(let f=-3;f<=3;f++)e.box(Bt,u*5+.61*f,4.4,22.817,.071,3.92,.089);e.box(Bt,u*5,4.4,22.812,4.423,.083,.091)}for(let u=0;u<22;u++){const f=-72+4.19*u;u%2===0&&bn(e,-9.89,f,10+Math.sin(u)*3,!0),li(e,-7.84,f,1.859),f<-19&&u%2===1&&bn(e,27,f,10.793,!0)}e.box(ut,3.829,.475,2.186,.078,1.071,.086),e.box(Bt,3.829,.019,2.186,.283,.1,.242),e.cyl(Jt,3.809,1.08,2.186,.143,.168,"x");const s=N_(e);Li(e,5.332,-.053,-2.2).rotation.y=-1.141,e.finish();const o=Array.from({length:18},(u,f)=>{const d=new we(new Vr(.084,.084,1,9),new $r({color:f%5===0?12749880:2961972}));return e.add(d),d}),a=St(0,1,0),c=Et(e);c.cyl(Bt,0,0,0,.136,.224,"x"),c.finish();let l=-1,h=0;return u=>{const{time:f,hose:d,tonnes:g}=gf(u);if(f===l&&(!f||u.car===h))return;l=f,h=u.car,r.scale.x=Math.max(.01,g/Sl);const _=f>0?u.car-Hn:0,m=St(3.889,1.179,1),p=St(3.618-1.868*d,1.08+.335*d,2.186+d*(_-1.186));c.position.copy(p),s(p,f);const E=m.clone().lerp(p,.5);E.y=-.42+.623*d,E.x-=.47*(1-d);const x=new Zu(m,E,p).getPoints(o.length);o.forEach((y,A)=>{const R=x[A],L=x[A+1];y.position.lerpVectors(R,L,.5),y.scale.y=R.distanceTo(L)+.018,y.quaternion.setFromUnitVectors(a,L.clone().sub(R).normalize())})}}function O_(n){const t=Et(n),e=Et(n),i=Li(e,0,-.84,0,!1),r=2373972,s=[-1,1].map(d=>{const g=Et(t,d*.102,.819,0);return g.box(r,0,-.34,0,.176,.731,.227),g.box(le,0,-.511,0,.18,.049,.23),g.box(zt,0,-.735,-.041,.173,.16,.318),g.finish()}),o=Et(t,0,.826,0);o.box(r,0,.112,0,.427,.364,.298),o.box(16738321,0,.309,0,.455,.553,.326),o.box(le,0,.181,0,.461,.061,.337);for(const d of[-.139,.139])o.box(le,d,.389,0,.048,.407,.337);o.cyl(13337922,0,.645,0,.085,.186),o.cyl(15246948,0,.792,0,.154,.273,"y",9),o.box(14323033,0,.771,-.144,.061,.067,.074);for(const d of[-.068,.068])o.box(zt,d,.82,-.136,.028,.032,.023);o.cyl(r,0,.941,0,.177,.154,"y",10,.78),o.cyl(r,0,.896,-.059,.197,.031);const a=Et(o,-.245,.476,0);a.line(r,St(0,0,0),St(-.056,-.315,-.076),.087),a.line(r,St(-.056,-.315,-.076),St(-.018,-.214,-.309),.074),a.box(Jt,-.019,-.209,-.307,.131,.142,.136),a.finish();const c=Et(o,.244,.492,0),l=.32;c.box(r,.16,0,0,.366,.165,.157),c.box(le,.203,0,0,.053,.173,.163),c.finish();const h=Et(c,l,0,0);h.box(r,.149,0,0,.376,.149,.152),h.box(Jt,l,0,0,.157,.14,.138),h.finish();const u=Et(h,l,0,0);u.cyl(ut,0,.273,0,.02,.865);const f=new we(new _i(.627,.461,.03),new Tn({color:16764185}));f.position.set(.314,.464,0),u.add(f);for(const d of[.66,.268])u.box(2106674,.313,d,0,.629,.038,.041);return u.finish(),o.finish(),t.finish(),(d,g,_,m)=>{const p=g.person.wagon,E=d.signalling||g.manual;if(e.visible=!!m&&(_||E),m&&e.visible)if(m.seated){const x=d.signalling||g.manual&&sr(d)?1:Ji.smoothstep(Math.abs(m.headX),1.12,2),y=d.signalling||g.manual?1:Math.sign(m.headX);e.position.set(y*(.664+.51*x),2.481+.136*x,3.255+.115*x).applyQuaternion(m.engine.quaternion).add(m.engine.position),e.rotation.set(0,m.engine.rotation.y,-y*.884*x,"YXZ"),i.rotation.y=d.dir>0||d.signalling?-wt/2:wt/2}else e.position.copy(m.pos),e.position.y=.712,e.rotation.set(0,m.yaw,0),i.rotation.y=wt/2;const M=!g.deployed;if(t.visible=_||!E,!!t.visible){if(u.visible=M&&sr(d),M){t.position.set(1.835,.573,5.205).applyQuaternion(p.quaternion).add(p.position),t.rotation.y=p.rotation.y;const{x,y,tilt:A}=u.visible?x_(zl(d),d.elapsed):{x:.13,y:-.581,tilt:0},R=Math.acos(Math.hypot(x,y)/(2*l));c.rotation.set(0,0,Math.atan2(y,x)-R),h.rotation.z=2*R,u.rotation.z=A-c.rotation.z-h.rotation.z}else{if(h.rotation.z=0,t.position.copy(g.person.pos),g.climb>0){const x=new D(1.835,0,5.205).applyQuaternion(p.quaternion).add(p.position);t.position.lerp(x,g.climb)}t.position.y=-.128+g.climb*.701,t.rotation.y=g.person.yaw,c.rotation.set(0,g.working?1.29:.15,g.working?-.44+.17*Math.sin(g.working*11):-wt*.475)}o.rotation.x=g.working?-.41:0,s.forEach((x,y)=>x.rotation.x=g.walking?Math.sin(d.elapsed*9+y*wt)*.49:0)}}}function B_(n){const t=Et(n,0,0,gi),e=10765609,i=14923654,r=3557976;t.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const a of[-1,1]){t.box(12564130,a*2.34,-.12,0,2.32,.164,20.6),t.box(Jt,a*1.99,-.031,0,.061,.008,20.6),t.box(7616289,a*3.5,2.83,0,.338,5.99,20.7),t.box(e,a*3.05,2.801,10.25,1.31,5.89,.31),t.box(i,a*2.434,2.592,10.422,.19,5.415,.167);for(let c=0;c<6;c++){const l=c*4-10;if(t.box(i,a*3.2,2.895,l,.331,5.97,.39),t.box(6903629,a*3.162,.418,l,.44,1.005,.5),c!==5){t.box(1455426,a*4.556,3.283,l+2,.168,2.838,2.97);for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)t.box(9682120,a*3.152,3.283+.92*u,l+2+.944*h,.06,.858,.879);t.box(i,a*3.12,1.833,l+2,.299,.119,3.19),t.box(Bt,a*2.284,5.54,l+2,.36,.185,2.4),t.box(16774353,a*2.284,5.419,l+2,.273,.074,2.28)}}for(let c=0;c<5;c++)t.box(c%2?zt:Jt,a*2.418,.16+c*.278,10.526,.217,.275,.123);t.box(r,a*1.89,6.531,0,4.04,.22,21.9,0,0,-a*.393),t.box(Bt,a*1.89,6.534,10.976,4.04,.295,.086,0,0,-a*.393);for(const c of[-10,-6,-2,2,6,10])a===1&&t.box(ut,0,5.843,c,6.98,.19,.173),t.line(ut,St(a*3.22,5.841,c),St(0,7.18,c),.138,.119),t.line(ut,St(a*2.17,5.83,c),St(0,7.06,c),.092,.086)}for(const a of[-1,1])t.profile(e,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,a*10.24,.333),t.box(1650489,0,5.196,10.478*a,5,.18,.216);t.box(e,0,2.81,-10.25,7.15,5.825,.324),Re(t,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Re(t,"D",0,3.55,-10.004,1.541,.711),t.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const a of[-1,1]){t.box(ut,a*.752,.477,-9.62,.149,1.089,.451),t.box(le,a*.842,1.013,-9.228,.57,.321,.035);for(const c of[-6.8,-4.1,3.2]){a===1&&t.box(Qe,2.73,.634,c,.707,1.302,1.874),a===1&&t.box(11302983,2.73,1.32,c,.861,.105,1.974);for(let l=0;l<4;l++)t.box(Bt,2.39,.312+l*.232,c+a*.431,.092,.045,.214)}}const s=new Ml(16770222,32,13);s.position.set(-1,5.11,2),t.add(s),t.finish();const o=[-1,1].map(a=>{const c=Et(t,0,0,10.725);c.box(Qe,0,2.59,0,2.38,5.23,.158);for(let l=0;l<9;l++)c.box(2380871,0,.34+.554*l,0,2.38,.036,.194);for(const l of[.148,2.6,5.067])c.box(ut,0,l,0,2.385,.084,.221);c.box(zt,-a*.964,1.427,0,.106,.452,.263);for(const l of[-1,1])c.box(9289674,l*.496,3.682,0,.93,.954,.214);return c.finish()});return a=>{const c=Oe(a)?a.phase==="cold"?a.running?a.air:0:a.phase==="done"?Math.max(0,1-a.timer/2.5):1:0;o.forEach((l,h)=>{const u=h?1:-1;l.rotation.y=u*c*Math.PI/2,l.position.set(u*(2.383-1.19*Math.cos(l.rotation.y)),0,10.725+1.19*Math.sin(c*Math.PI/2))})}}const _u=2383954,z_=3569512;function ka(n,t,e,i,r=!1){const s=Qr(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,wt*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*wt*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(zt,t,e,.014,i*1.144,.052,"z",32),n.torus(Bt,t,e,.043,i*1.037,.006),ts(n,s,t,e,.048,2*i,2*i);const o=Et(n,t,e,.052);return o.box(le,0,.338*i,0,.054*i,1.11*i,.003),o.cyl(6839376,0,0,.006,i*.127,.012,"z"),o.finish(!1)}function k_(n){const t=new Map;function e(y,A,R,L,w,b,P,B){const H=new we(new _i(b,P,B),new Tn({visible:!1}));H.position.set(R,L,w),y.add(H),t.set(H,A)}n.box(ut,-.731,2.511,1.639,.104,.625,.108),n.cyl(ut,-.731,2.673,1.765,.047,.352,"z");const i=Et(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let y=0;y<3;y++)i.box(15504922,0,0,0,.02,.46,.019,0,0,y*wt/3);i.cyl(ms,0,0,0,.049,.058,"z"),i.cyl(zt,0,.203,.051,.021,.14,"z"),i.finish(),e(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=Et(n,.603,2.554,1.958),s=new Ml(16772558,1.43,2.22,1.65);s.position.set(.61,3.633,2.692),n.add(s),r.box(_u,-.15,-.413,-.185,1.793,.811,.711),r.box(z_,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const o=Et(r,0,.206,-.287);o.rotation.x=-.36,o.box(_u,-.15,0,-.04,1.81,.412,.09),o.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let y=-5;y<=3;y++)for(const A of[-.172,.175])o.cyl(12227671,y*.19,A,.017,.009,.016,"z",6);for(const[y,A,R]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){o.box(1653560,y,A,.014,R,R,.023);for(const L of[-1,1])for(const w of[-1,1])o.cyl(14921059,y+L*(R/2-.016),A+w*(R/2-.016),.032,.011,.015,"z",6)}const a=ka(o,-.071,.005,.154,!0),c=ka(o,.231,.047,.092),l=ka(o,.457,.047,.092);for(const[y,A]of[le,Ne,Jt].entries()){const R=-.584+y*.105;o.cyl(zt,R,-.071,.02,.043,.03,"z"),o.cyl(A,R,-.071,.046,.036,.042,"z"),o.cyl(ut,R,.049,.016,.031,.022,"z"),o.line(ms,St(R,.046,.02),St(R,.105,.08),.013),o.stone(15315288,R,.106,.082,.022,.022,.022)}e(o,"Battery",-.584,-.071,.067,.096,.105,.079),e(o,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(y=>{const A=new we(new Jr(.027,16),new Tn);return A.position.set(y,-.071,.069),o.add(A),A.material.color});e(o,"Horn",-.375,-.07,.064,.109,.12,.08),o.box(zt,-.817,.026,.042,.116,.294,.083);for(const y of[-.085,.125])o.box(ut,-.817,y,.091,.143,.097,.07);for(let y=0;y<5;y++)o.box(zt,-.817,.094+y*.014,.128,.113,.008,.009);for(let y=0;y<20;y++)r.torus(zt,-.83+.041*Math.sin(y*.22),.045,-.118+y*.014,.021,.006);e(o,"Radio",-.817,.013,.106,.15,.315,.124),o.finish(!1),r.box(ut,.369,.035,.046,.234,.06,.331);for(let y=0;y<6;y++)r.box(le,.28,.071,.161-y*.045,.045,.004,.007);const u=Et(r,.392,.069,.047);u.box(zt,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),e(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const y of[-1,1])for(const A of[-1,1])r.cyl(Bt,-.395+y*.061,.06,.078+A*.061,.012,.018,"y",6),r.cyl(Bt,.369+y*.101,.071,.046+A*.143,.013,.018,"y",6);const f=Et(r,-.395,.064,.078);f.cyl(Ne,0,.066,0,.053,.117),f.box(Ne,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(ut,0,.16,0,.023,.019),f.finish(!1),e(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Bt,-.032,.038,.152,.258,.029,.146),r.box(zt,-.032,.055,.152,.21,.008,.039);const d=Et(r,-.032,.056,.152);d.cyl(ms,0,.063,0,.013,.118),d.stone(ms,0,.13,0,.031,.031,.031,1),d.finish(!1),e(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(le,.636,.048,.003,.185,.005,.278);const g=Qr(256,256,y=>{y.strokeStyle="#493a32",y.lineWidth=4,y.strokeRect(22,27,212,74),y.strokeRect(99,33,58,68),y.beginPath(),y.moveTo(100,34),y.lineTo(156,98),y.moveTo(156,34),y.lineTo(100,98),y.stroke(),y.beginPath(),y.roundRect(23,157,210,56,25),y.stroke();for(const A of[116,227])for(const R of[47,70,186,209])y.beginPath(),y.arc(R,A,11,0,wt*2),y.stroke()}),_=ts(r,g,.636,.053,.032,.153,.174,0,!0);_.rotation.x=-wt/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const m=Re(r,"07   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),p=Re(r,"08   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),E=Re(r,"09   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),M=Re(r,"10   T21",.636,.053,-.095,.151,.042,0,"","#162e32");return M.rotation.x=m.rotation.x=p.rotation.x=E.rotation.x=-wt/2,e(r,"Order",.635,.055,.003,.188,.042,.296),Re(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(v_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(t.keys()),keys:t,update(y){i.rotation.z+=Math.max(-.45,Math.min(.45,(y.parked?7.8:0)-i.rotation.z)),h[0].setHex(y.battery?16774574:7365455),h[1].setHex(y.starter?16755220:y.running?4582023:8006689),m.visible=y.job==="delivery",p.visible=y.job==="collection",E.visible=y.job==="shed",M.visible=y.job==="oil",s.intensity=y.battery?1.43:0,u.rotation.x=.81-y.power*.28,f.rotation.y=(y.brake-.6)*1.42,d.position.x=-.032-.081*y.dir,a.rotation.z=(.5-Math.abs(y.v)*.18)*1.52*wt,c.rotation.z=(.5-(5*y.air-1.5*y.pressure)/8)*1.52*wt,l.rotation.z=(.5-.48*y.pressure)*1.52*wt}}}const Ha=n=>n.job==="shed"&&n.phase==="approach",vu=n=>n.job==="shed"&&n.phase==="withdraw",Mu=n=>n.phase==="shove"||n.phase==="spot"&&n.heldRoad,H_=n=>n.job==="inbound"&&n.phase==="draw"||Me(n)&&n.phase==="withdraw",V_=n=>n.phase==="assemble"||n.phase==="stow"||n.job==="inbound"&&n.phase==="approach",G_=[{code:"D",at:-67,route:!1,direction:1,offset:2.42,clear:n=>Ha(n)&&ke(n).high<=-67},{code:"J3",at:en-4,route:!1,direction:1,offset:2.39,clear:n=>(Ha(n)||Mu(n)||V_(n))&&ke(n).high<=en-4},{code:"J",at:-3.9,route:!1,direction:1,offset:2.36,clear:n=>(Ha(n)||Mu(n))&&ke(n).high<=-3.9},{code:"T2",at:8.32,route:!1,direction:-1,offset:2.169,clear:n=>(vu(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&ke(n).low>=8.32},{code:"T3",at:bo,route:"three",direction:-1,offset:2.33,clear:n=>H_(n)&&ke(n).low>=bo||(n.phase==="arrival"||n.phase==="departure"&&n.timer>=21)&&n.electric-Os/2>=bo},{code:"W",at:26,route:!0,direction:-1,offset:2.38,clear:n=>Me(n)&&n.phase==="draw"&&ke(n).low>=26},{code:"S",at:-67,route:!1,direction:-1,offset:2.42,clear:n=>vu(n)&&ke(n).low>=-67}];function W_(n){const t=ie(n.at,n.route,-n.direction*n.offset);return{...t,yaw:t.yaw+(n.direction>0?Math.PI:0)}}const X_=[7361344,8544331,7689538,9728865,8938577],q_=[8615271,10917766,7366758,9799801,6445139,10914420],Rf=7882290,ys=ie(mi).z;function wo(n,t,e,i=Fr){const r=Math.hypot(e.x-t.x,e.z-t.z)+.003,s=Math.atan2(e.x-t.x,e.z-t.z),o=(t.x+e.x)/2,a=(t.z+e.z)/2;n.box(Rf,o,-.068,a,i*.83,.09,r,0,s),n.box(9670279,o,-.019,a,i,.036,r,0,s),n.box(13684176,o,.001,a,i*.7,.004,r,0,s)}function Ti(n,t,e,i,r,s=!1,o=!1,a=!1){const c=(r==null?void 0:r.route)??!1,l=o?[Gc]:a?[Ri[1]]:Ri,h=o?-1/0:a?pf+en-ys:ys;for(let u=e;u<i;u+=28){const f=Et(n),d=Math.min(i,u+28);for(let g=0;g<40;g++){const _=u+g*.7;if(_>=d)break;const m=ie(_,c,t),p=Math.abs(m.z-h)<4.25,E=(y,A,R,L,w,b)=>{const P=ie(_,c,t+A);f.box(y,P.x,R,P.z,L,w,b,0,m.yaw)};if(p)continue;const M=!c&&!t?l.find(y=>_>=y.start&&_<y.start+17):void 0,x=M?ie(_,M.route).x:0;if(!r||m.z>r.start+16.95){E(9732203,x/2,-.287,3.66+Math.abs(x),.23,.821),E(Sn(X_),x/2,-.169,2.63+Math.abs(x),.153,.239);for(const y of[-1,1])if(E(9929575,y*1.88+(y*x>0?x:0),-.318,.394,.131,.798),!s){const A=M&&_-M.start<Uo,R=y*Ge;E(A?4277831:5062968,R+x/2,-.097,(A?.77:.286)+Math.abs(x),.037,.167);for(const L of[-1,1])A&&L!==y||E(6641483,R+L*.099+(L*x>0?x:0),-.067,.046,.045,.057)}}if(!(r&&_-r.start<7))for(let y=0;y<(s?4:15);y++){const A=(Ft()-.5)*4.1,R=ie(_+(Ft()-.5)*.612,c,t+A);if(Math.abs(A)<1.28&&Math.abs(R.z-m.z)<.164)continue;const L=.037+Ft()*.073;f.stone(Sn(q_),R.x,-.172-Math.max(0,Math.abs(A)-1.512)*.208,R.z,L,L*.71,L*.93,0,Ft()*wt)}}for(const g of[-1,1]){const _=m=>ie(m,c,t+g*Ge);for(let m=u;m<d;m+=.5){const p=r??(t?void 0:l.find(E=>m>=E.start&&m<E.start+17));if(p&&g===(r?-p.side:p.side)){const E=m-p.start;if(E<Uo)continue;const M=fu(!!r,Sf),x=fu(!!r,Lr);if(E+.5>M&&E<x){E<M&&wo(f,_(m),_(p.start+M)),E+.5>x&&wo(f,_(p.start+x),_(m+.5));continue}}wo(f,_(m),_(Math.min(d,m+.5)))}}f.finish(!1)}}function Y_(n,t){for(const e of[!1,!0]){const i=t.start+No(e),r=e?-t.side:t.side,s=(o,a)=>ie(i+o,e&&t.route,r*a);for(let o=-5;o<5;o++){const a=c=>s(c*.4,-Ge+.131+(Math.abs(c)===5?.106:0));wo(n,a(o),a(o+1),.064)}}for(const e of f_()){const i=new ko(e.map(([r,s])=>new ht(r*t.side,-s)));for(const[r,s,o]of[[.081,-.11,Rf],[.032,-.029,13684176]]){const a=new Ns(i,{depth:r,bevelEnabled:!1});n.part(a,o,0,s,t.start+No(!1),1,1,1,-wt/2)}}}function Va(n,t){const e=Et(n);Y_(e,t);const i=t.side*1.79,r=t.start+1.04;e.box(5326907,i,.024,r,.68,.334,1.58),e.box(ut,i,.197,r,.7,.042,1.61);for(const g of[-1,1])e.box(Bt,i+.198*g,.225,r,.033,.021,1.56),e.box(ut,0,-.122,t.start+.94+g*.49,3.73,.09,.212);e.finish(),Ds(n,i,-.087,r,1.28,2.16);const s=Et(n,0,0,r);for(const g of[-.47,.37]){s.box(zt,t.side*.55,-.07,g,2.36,.044,.075);for(const _ of[-1,1])s.cyl(11308908,_*.54,-.046,g,.054,.028)}s.finish();const o=Et(n,i,.572,r);o.cyl(ut,0,-.216,0,.037,.519),o.box(zt,0,.014,0,.391,.388,.391);const a=Et(o,0,.014),c=Et(o,0,.014);for(const g of[-1,1])a.box(le,0,0,g*.202,.067,.291,.012),c.box(le,g*.202,0,0,.012,.291,.067);a.finish(),c.finish(),o.finish();const l=t.name==="I1"?Et(n,2.05,.45,1.05):null;if(l){const g=Et(n,2.05,0,1.05);g.box(ut,0,.118,0,.5,.57,1.04),g.cyl(zt,0,.45,0,.172,.37,"x");for(const _ of[.06,.25])g.box(Jt,0,_,0,.527,.074,1.052);g.box(ut,.52,.55,1.48,.071,1.49,.071),Xo(g,"I1",.52,1.384,1.48,.657,.423),g.finish(),l.cyl(Jt,0,.507,0,.042,1.081),l.cyl(zt,0,1.06,0,.059,.293),l.cyl(Ne,0,.311,0,.162,.16,"x"),l.finish()}const h=32,u=new qu(new _i,new $r,h*4);u.receiveShadow=!0,n.add(u);const f=new qe;let d=-1;return g=>{const _=u_(g,t);if(_===d)return;d=_,l&&(l.rotation.x=(_-.5)*1.74),a.rotation.z=c.rotation.x=t.side*wt*_/2,s.position.x=t.side*bf*(.5-_);let m=0;for(const p of[!1,!0]){let E=uu(t,p,0,_);for(let M=1;M<=h;M++){const x=uu(t,p,M*Uo/h,_),y=Math.hypot(x.x-E.x,x.z-E.z);f.rotation.y=Math.atan2(x.x-E.x,x.z-E.z);for(const A of[!1,!0])f.position.set((E.x+x.x)/2,A?-.011:-.063,(E.z+x.z)/2),f.scale.set((E.width+x.width)*(A?.5:.425),A?.03:.082,y+.004),f.updateMatrix(),u.setMatrixAt(m,f.matrix),u.setColorAt(m++,new ne(A?15066847:6373945));E=x}}u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere()}}function j_(n,t,e,i,r){const s=Et(n,t,0,e);s.rotation.y=i,s.box(10065297,0,.043,0,.57,.479,.51),s.cyl(ut,0,.451,0,.081,.663),s.box(zt,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])s.cyl(4014915,0,l,.094,.147,.17,"z",16),s.box(ut,0,l+.142,.169,.279,.024,.301,.113);Re(s,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),s.finish();const o=l=>{const h=new we(new Jr(.117,24),new Tn);return h.position.set(0,l,.187),s.add(h),h.material.color},a=o(1.08),c=o(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function K_(n){Ti(n,0,-115,191),Ti(n,10.91,-146,193,void 0,!0),Ti(n,0,0,Je,Ri[0]),Ti(n,0,en,cu,Ri[1]);const t=new hi;t.position.set(5.45,0,pf+en),t.rotation.y=wt,n.add(t),Ti(t,0,en,cu,Ri[1],!1,!1,!0),Ti(t,0,-244,218,void 0,!1,!1,!0);const e=Ri.map(c=>Va(n,c));e.push(Va(t,Ri[1]));const i=ie(Je),r=new hi;r.position.set(i.x,0,i.z),n.add(r),Ti(r,0,0,43,void 0,!1,!0),Ti(r,0,0,Hn-Je+16,Gc,!1,!0),e.push(Va(r,Gc));const s=Et(n);for(const c of[-18,0,5.45,10.91])for(const l of[-1,1]){const h=c+l*.754;s.box(ut,h,-.061,ys,.182,.09,8.6),s.box(12830400,h,.002,ys,.075,.011,8.6),s.box(zt,h-l*.082,.001,ys,.064,.006,8.62)}for(let c=-212;c<230;c+=26){for(const l of[3.057,13.624]){if(l<5&&(c>-28&&c<20||c<-67&&c>-100))continue;const h=l<5?1:-1,u=4024139;s.box(9539457,l,.148,c,.492,.772,.558);for(const f of[-1,1])s.box(u,l+f*.136,4,c,.062,7.5,.146);for(let f=1;f<14;f++)s.box(u,l,.29+f*.52,c,.039,.608,.047,0,0,f%2?.51:-.51);s.box(u,l+h*1.34,6.59,c,3.116,.08,.077),s.line(u,St(l,5.259,c),St(l+h*2.445,6.59,c),.046),s.cyl(zt,l+h*2.388,6.138,c,.071,.348),s.cyl(u,l+h*2.388,6.664,c,.041,1.79)}for(const l of[5.45,10.91]){s.box(5391927,l,5.78,c+13,.021,.019,26);for(let h=0;h<4;h++){const u=f=>6.63+.79*((f-2)/2)**2;s.line(ut,St(l,u(h),c+h*6.5),St(l,u(h+1),c+(h+1)*6.5),.012),s.box(Bt,l,2.89+u(h)/2,c+h*6.5,.011,u(h)-5.78,.011)}}}for(const c of[ie(Je+42),ie(Hn+15,"oil")]){const{x:l,z:h}=c;for(const u of[-1,1])s.box(zt,l+u*.73,.301,h,.151,1.33,.15),s.box(ut,l+u*.73,.24,h+.6,.151,1.71,.142,.812),s.cyl(zt,l+u*.73,.891,h-.23,.24,.29,"z"),s.box(le,l+u*.77,.784,h-.122,.548,.418,.027);s.box(Ne,l,.784,h,2.622,.419,.218)}s.finish();const o=Et(n,-2.66,0,-43);o.box(9142387,0,.497,0,.11,1.573,.11),Xo(o,"15",0,1.24,0,.67,.44),o.finish();const a=G_.map(c=>{const l=W_(c),h=j_(n,l.x,l.z,l.yaw,c.code);return u=>h(c.clear(u))});return c=>{e.forEach(l=>l(c)),a.forEach(l=>l(c))}}const qc=15840868,Cf=13060900,Fo=12080432,To=2255021,Ga=11182740;function Yc(n,t,e,i,r,s,o=le){n.box(o,t,e,i,r+.207,s+.212,.137),n.box(2639195,t,e,i+.087,r,s,.051),n.box(5334646,t-r*.236,e,i+.121,r*.42,s-.081,.016),n.box(o,t,e,i+.124,.057,s,.051),n.box(o,t,e+s*.184,i+.134,r,.054,.05),n.box(o,t,e-s*.5-.071,i+.073,r+.33,.131,.383)}function J_(n){const t=Et(n,21.7,0,21);t.rotation.y=-wt/2,t.box(11642522,0,.05,4,70,.59,8),t.box(le,0,.24,8,70,.27,.451);for(let e=-34;e<35;e+=2)t.box(8486521,e,.348,6.283,.018,.012,3.417);t.box(qc,0,4.032,0,23,8.01,8),t.box(11240035,0,.734,0,23.2,.839,8.198);for(const e of[4.04,7.876])t.box(le,0,e,0,23.33,.271,8.28);for(let e=-3;e<=3;e++)if(Yc(t,3.06*e,6,4,1.51,2.22),e%2===0){t.box(7684916,e*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])t.box(dn,e*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Yc(t,e*3.06,2.293,4,1.47,1.846,9916208);for(const e of[-1,1]){t.box(le,e*11.12,4.092,4.079,.523,7.78,.254),t.box(Cf,0,9.075,e*2.2,24.39,.206,5.04,e*.458);for(let i=-20;i<=20;i++)t.box(11420198,i*.581,9.149,e*2.2,.055,.123,5.09,e*.458);t.profile(qc,[[-4,0],[0,2.093],[4,0]],e*11.47,7.97,0,.08,0,wt/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])t.box(dn,e*11.523,r,i,.115,1.94,1.42);t.box(9782577,e*6.53,9.89,-.897,.743,2.29,.755),t.box(6567723,e*6.53,11.114,-.897,.9,.221,.903)}for(const e of[-8,-4,0,4,8])t.box(8796713,e,9.544,2.94,1.65,1.419,1.093),t.box(dn,e,9.595,3.498,1.33,1.108,.041),t.box(5254949,e,9.595,3.54,.09,1.105,.092),t.box(6437425,e,10.318,2.788,2.04,.16,1.862,.079);t.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const e of[-9.8,-6,-2.19,2.19,6,9.8])t.line(ut,St(e,2.65,4.1),St(e,3.621,5.727),.062),t.box(ut,e,3.664,5.06,.101,.096,2.03);Re(t,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const e of[-15,14,20]){t.box(Qe,e,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)t.box(Qe,e,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])t.box(ut,e+i*.931,.593,6.109,.09,.51,.451);t.box(9667702,e+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)t.stone(Sn([4618025,6787363,15751212]),e+1.717+Ft()*.535,1+Ft()*.249,5.75+Ft()*.523,.197,.161,.18)}for(const e of[-25,-13,13,25])t.cyl(Qe,e,2.62,7.142,.052,5.123),t.box(ut,e,5.123,7.142,.834,.14,.349),t.box(le,e,5.047,7.142,.713,.071,.281),t.box(To,e,2.921,7.13,.596,.661,.063),Re(t,"1",e,2.922,7.175,.528,.59,0,"#154879");t.finish()}function $_(n){for(let t=-3;t<6;t++){const e=Et(n,52+Ft()*14,0,t*31);e.rotation.y=-wt/2;const i=Sn([15061169,12235941,14604737]),r=4+Math.floor(Ft()*4);e.box(i,0,r*1.464,0,24.36,r*2.929,9.83),e.box(ut,0,r*2.928,0,24.58,.247,10.121);for(let o=0;o<r;o++)for(let a=-3;a<=3;a++){const c=1.485+o*2.93;e.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),e.box(le,a*3.176,c,5.01,.073,1.593,.091),e.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(e.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),e.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}e.finish(!1);const s=Et(n,28,0,t*26+5+(t===2?-3:0));s.rotation.y=-wt/2,s.box(Sn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const o of[-4,-1,2,5])Yc(s,o,2.15,3.54,1.388,1.916,8409660);for(const o of[-1,1])s.box(Cf,1,4.946,o*1.885,15.07,.182,4.122,o*.416);s.profile(qc,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,wt/2),s.box(Fo,4.781,5.65,.565,.918,2.04,.731),s.finish()}}function go(n,t,e,i){const r=Et(n,t,0,e);r.box(Fo,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let s=0;s<i;s++){const o=(s-i/2)*6+3;r.profile(Fo,[[-3,0],[2.98,2.73],[3,0]],o,7.79,0,14.017),r.box(8558240,o,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,o+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,o,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,o-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,o,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,o-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(Sn([12937797,11029801,11356714]),o-2.642+Ft()*5.24,6.797+Ft()*.954,c-.048*a,.396,.147,.087)}}for(const s of[-1,1]){const o=(i*3+.09)*s;for(let a=0;a<3;a++){r.box(dn,o,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,o,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,o+s*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,o+s*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,s*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let s=0;s<10;s++)r.cyl(10191466,(s/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function yu(n,t,e,i){const r=Et(n,t,0,e);for(let s=0;s<12;s++)r.cyl(s%2?14177330:16768954,0,i*(s+.5)/12,0,1.62-.056*s,i/12+.025,"y",16,1-.056/(1.62-.056*s));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function bu(n,t,e){const i=Et(n,t,0,e);for(let r=0;r<3;r++){const s=r*6-6;i.cyl(9009512,0,.25,s,2.756,.928,"y",20),i.cyl(le,0,5.489,s,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,s,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,s,.481,.25);for(const o of[1.042,5.693,10.356])i.torus(11311225,0,o,s,2.576,.04,"y");i.torus(Jt,0,11.39,s,2.403,.046,"y");for(let o=0;o<12;o++)i.cyl(Jt,Math.sin(o*wt/6)*2.403,10.881,s+Math.cos(o*wt/6)*2.401,.026,1.017);i.cyl(Jt,2.78,5.789,s,.113,11.81),i.cyl(Jt,1.415,11.675,s,.114,2.94,"x")}i.cyl(Qe,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Bt,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Bt,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function Z_(n){const t=ie(Wr).z,e=Et(n,-18,0,t);e.box(12103586,-4.809,.541,0,6.002,1.442,32),e.box(13878441,-4.835,1.307,0,6.08,.133,32);for(let s=-32;s<32;s++)e.box(s%2?Jt:zt,-1.792,1.238,.245+s*.5,.044,.224,.49);e.box(Fo,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){e.box(To,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),e.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),e.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let o=0;o<19;o++)e.box(ut,-7.501,7.48,s*(.418+o*.835),.081,2.453,.063);e.box(ut,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const o=s*6.669;if(e.box(s===0?2432800:2512248,-7.534,3.434,o,.228,4.144,4.394),e.box(To,-7.248,5.5,o,.466,.309,4.829),s!==-1&&s!==0)for(let a=0;a<3;a++)Hl(e,-5.8+a*1.223,1.39,o+2.122)}e.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),e.box(To,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const o=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);e.box(1394557,-2.718,4.27275,o,.157,3.3985,.17),e.box(1857418,-4.663,5.849,o,6.303,.222,.161,0,0,-.065),e.line(1856384,St(-2.741,4.296,o),St(-4.506,5.83,o),.082);for(let a=0;a<6;a++)e.box(a%2?Jt:zt,-2.718,1.4735+a*.2,o,.157,.2,.17)}for(const s of[-12,-6,0,6,12])e.box(ut,-4.165,5.981,s,.5,.09,1.76),e.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new Ml(16771519,11,8);i.position.set(-4.165,5.704,0),e.add(i),Re(e,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,wt,"#11518b"),Re(e,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,wt/2,"#144889");for(const s of[-1,1])e.box(Jt,2.161,.533,s*1.2,.137,1.63,.159),e.box(zt,2.164,.659,s*1.2,.173,.294,.191),e.box(Jt,2.176,-.238,s*1.2,1.02,.064,.16);Xo(e,"W",2.165,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),e.finish();const r=Et(n,-19.73,1.404,t);return r.box(Bt,0,0,0,.654,.039,1.903),r.finish(!1),r}function Q_(n){J_(n),$_(n),go(n,-38,41,4),go(n,-10.51,89,1),go(n,-36,-18,5),go(n,-7.5,147,1),yu(n,-11,104,30),yu(n,-39,51,38),bu(n,-11,119),bu(n,-34,6);const t=Z_(n),e=Et(n);for(let r=0;r<34;r++){const s=r*2-5;Math.abs(s-he)<7||(e.box(9602939,-24,.743,s,.213,2.018,1.977),e.box(Ga,-24,1.727,s,.32,.127,2.02),e.box(11249043,-24,.811,s-.98,.329,2.199,.182),r%5===0?bn(e,-23.204,s,12+Ft()*4,!0):r%3===0&&li(e,-23.177,s,1.516))}for(let r=0;r<23;r++){const s=r*2.92+27;s<39||s>57&&s<76||r%3===0&&bn(e,s<58?-25.63:-4.304,s,10+Ft()*6,!0)}const i=he+11.41;for(const r of[-1,1])for(let s=0;s<(r<0?11:5);s++){const o=-18+r*(3.35+s*2.16);e.box(8486e3,o,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)e.box(a===0?9340282:11775384,o+r*1.08,.008+a*.439,i,2.087,.428,.092);e.box(Ga,o+r*1.08,2.022,i,2.16,.084,.233),s>2&&s%3===0&&li(e,o,i-.94,1.26)}e.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)e.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);e.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const s=-12-r*2.75;e.box(Ga,-10.6,.752,s,.121,2.06,.121);for(let o=0;o<6;o++)e.box(5268044,-10.6,.028+o*.326,s-1.375,.023,.021,2.75);r%3===1&&bn(e,-13.8,s,10+Ft()*4,!0),r%4!==0&&li(e,-11.33,s,1.1+Ft()*.66)}for(let r=0;r<9;r++){const s=r%2?-16.5:-8.63;bn(e,s,-82-r*1.61,8.9+Ft()*4.2,!0),li(e,s*.87,-78-r*1.84,1.26)}e.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)e.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const s=ie(r,!0,-3.65);e.cyl(5661540,s.x,3.296,s.z,.073,7.1),e.line(Bt,St(s.x,6.81,s.z),St(s.x+1.21,7.44,s.z),.061),e.box(ut,s.x+1.45,7.451,s.z,.824,.138,.291),e.box(le,s.x+1.45,7.377,s.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const s=ie(r,!0,-6).x;r<79&&r!==22&&li(e,s,r,1.092)}return e.finish(),r=>{t.visible=r.door>.85,t.position.z=ie(r.car).z}}function tv(){const n=new lr,t=[],e=ks(n,Os,!0,t),i=1530780,r=1457770,s=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(le,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Bt,0,3.72,0,3.08,.21,13.37),n.box(ut,0,3.883,0,2.48,.17,12.54),n.box(zt,0,3.998,0,1.85,.19,4.43);for(let a=-10;a<=10;a++)n.box(Bt,0,4.119,a*.208,1.82,.073,.065);const o=[];for(const a of[-1,1]){const c=a*6.641;n.box(s,0,2.54,c,2.989,1.98,.087),n.box(r,0,2.969,c+a*.058,2.756,1.005,.092),n.box(r,0,3.535,c+a*.1,3.07,.094,.28),Re(n,"V 43",0,2.069,c+a*.052,.939,.354,a>0?0:wt,"#173a60");const l=[];for(const h of[-1,1]){n.box(dn,h*.671,2.97,c+a*.112,1.232,.809,.044),n.line(zt,St(h*.253,2.591,c+a*.14),St(h*.971,3.095,c+a*.14),.022);const u=h*1.521;n.box(r,u,3,a*5.85,.031,1,1.22),n.box(dn,h*1.546,3,a*5.85,.029,.846,1.075),n.box(r,u,2.592,a*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,a*4.592,.042,1.966,.872),n.box(dn,h*1.585,3,a*4.592,.04,.796,.66);for(const f of[-.54,.54])n.cyl(Bt,h*1.59,1.82,a*4.592+f,.024,1.57);for(const f of[.6,.905,1.21])n.box(Bt,1.41*h,f,a*4.592,.249,.068,.82)}for(const[h,u]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(ut,h,u,c+a*.083,.19,.25,"z",12);const f=new Tn,d=new we(new Jr(.138,12),f);d.position.set(h,u,c+a*.219),d.rotation.y=a>0?0:wt,n.add(d),l.push(f)}o.push(l);for(let h=-3;h<=3;h++){n.box(ut,1.527*a,3,h*1.095,.042,.946,.945);for(let u=0;u<7;u++)n.box(Bt,1.564*a,2.613+u*.123,h*1.095,.051,.053,.9)}Re(n,"V 43",a*1.544,1.815,0,1.17,.423,a*wt/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,a*.713,4.122,h,.088,.341);for(let u=0;u<4;u++)n.cyl(6566176,a*.713,4+u*.078,h,.139,.037)}n.box(ut,0,4.317,a*3.96,1.872,.094,2.039)}for(const a of[-1,1]){const c=a*.558;for(const l of[-1,1]){const h=St(c,5.05,3.96+l*1.497);n.line(Ne,St(c,4.367,3.96+l*.443),h,.055),n.line(Ne,h,St(c,5.66,3.96+l*.132),.048),n.cyl(Ne,0,5.05,3.96+l*1.497,.056,1.217,"x"),n.line(ut,St(c,4.39,-3.96+l*.309),St(c,4.48,-3.96-l*1.37),.053)}n.line(Bt,St(a*.96,5.727,3.96),St(a*1.2,5.54,3.96),.037)}return n.box(ut,0,5.717,3.96,1.984,.1,.29),n.box(zt,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:e,link:t[0],lights(a){o.forEach((c,l)=>c.forEach((h,u)=>h.color.setHex(l===1===a?16774583:u===2?3487289:15868177)))}}}function jc(n,t,e,i,r){const s=Et(n,t,e,i);for(let o=0;o<5;o++)for(let a=0;a<5;a++){const c=(o-2)*.405,l=.196+a*.378;if(r){const h=8.6+(o*3+a*2)%5*.145;s.cyl([9521190,11295018,8470564][(o+a)%3],c,l,0,.202,h,"z",10);for(const u of[-1,1])s.cyl(15251321,c,l,u*h/2,.172,.011,"z",10),s.cyl(13207891,c,l,u*(h/2+.009),.088,.011,"z",10)}else s.box((o+a)%2?14259527:16104307,c,l,0,.393,.361,8.8)}for(const o of[-3.24,3.24])s.box(ut,0,.963,o,2.071,1.971,.092),s.box(Bt,0,1.965,o,.481,.06,.174);return s.finish()}function ev(){const n=new lr,t=[],e=[],i=ks(n,Be,!1,t);n.box(9983530,0,1.338,0,2.744,.114,11.22);for(const r of[-1,1]){n.box(Qe,0,2.139,r*5.521,2.756,1.621,.171);for(let s=-2;s<=2;s++)n.box(ut,s*.574,2.144,r*5.622,.106,1.62,.082);n.box(Qe,r*1.378,1.339,0,.09,.328,11.21);for(const s of[-4.15,-2.13,0,2.13,4.15])n.box(Qe,r*1.303,2.041,s,.137,2.313,.159),n.box(Jt,r*1.303,3.185,s,.143,.11,.165);Re(n,"G32",r*1.456,1.29,3.052,1.272,.412,r*wt/2,"#123e35"),Vl(n,r,e)}return{m:n.finish(),wheels:i,link:t[0],handwheels:e,logs:jc(n,0,1.414,0,!0),boards:jc(n,0,1.414,0,!1)}}function nv(n,t){const e=ie(tr),i=Et(n,e.x,0,e.z),r=15693078,s=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){for(const u of[-2.81,6.51]){i.box(10328201,u,.189,h,.79,.712,.849),i.box(s,u,3.447,h,.403,5.815,.458);for(const f of[-1,1])i.line(s,St(u,5.103,h),St(u,6.44,h+f*1.74),.114)}i.box(s,1.853,6.62,h,9.8,.374,.488);for(let u=0;u<4;u++)i.box(u%2?zt:Jt,6.51,.66+u*.241,h,.431,.241,.502);Re(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?wt:0,"#13554c")}for(const h of[-2.81,6.51])i.box(s,h,6.407,0,.509,.359,22.72),i.box(Bt,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(ut,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,11.88])jc(i,4.402,-.069,h,!1);Li(i,5.94,-.09,6.23,!0).rotation.y=wt;const o=Et(i);for(const h of[-.624,.624])o.box(r,1.84,7.084,h,9.868,.71,.339);for(const h of[-2.81,6.51]){o.box(ut,h,6.88,0,.54,.36,2.33);for(const u of[-.87,.87])o.cyl(Bt,h,6.865,u,.183,.694,"x")}o.box(r,5.98,5.915,0,1.31,1.96,1.621),o.box(dn,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])o.box(r,5.329,6.041,h,.082,1.28,.079);const a=Et(o);a.box(ut,0,7.554,0,1.731,.282,1.958),a.cyl(r,0,7.967,0,.431,1.572,"z");const c=Et(a,0,7.43);for(const h of[-.508,.508])c.cyl(zt,h,-.5,0,.029,1);const l=Et(a);l.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let u=0;u<7;u++)l.box(u%2?Jt:zt,(u-3)*.184,-.17,h,.184,.192,.216);for(const h of[c,l,a,o,i])h.finish();return h=>{const u=h.job==="inbound",f=u?h.millTime:0,d=(M,x)=>{const y=$t((f-M)/x,0,1);return y*y*(3-2*y)},g=(h.tail-tr)*d(0,1.8)*(1-d(6,3.6));o.position.z=g;const _=d(3.4,2.5),m=d(6,3.6),p=d(9.7,3.3),E=1.414+2.15*_-3.32*p;l.position.y=E+2.26+2.08*(1-d(1.8,1.6)+d(13,2)),c.scale.y=7.43-l.position.y,a.position.x=4.31*m,t.logs.visible=u,t.boards.visible=!u,t.logs.position.set(a.position.x,E,f>0?g+tr-h.tail:0)}}function iv(n){const t=new Yx({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new xp,i=new yn(41,1,.092,390),r=new hi,s=new hi,o=new ko([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([I,ot])=>new ht(I,ot))),a=new Ns(o,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new Tn({color:1256242}),l=new Tn({color:16763441}),h=new we(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,s.add(h,new we(a,[l,c]));const u=new we(new xl(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(s,u),e.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function d(I){r.visible=!!I,I&&(r.position.set(I.x,0,I.z),s.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),s.rotation.y=Math.atan2(i.position.x-I.x,i.position.z-I.z))}const g=I_(e,t),_=A_(),m=k_(_.m),p=R_(),E=C_(),M=ev(),x=tv(),y=nv(e,M);e.add(M.m,x.m);const A=O_(e);Rr(E.m,Qi,"three",3.75);const R=_.hose.clone();R.position.z=Be/2,p.m.add(R),e.add(_.m,p.m,E.m),U_(e);const L=B_(e),w=F_(e),b=K_(e),P=Q_(e),B=D_(e),H=()=>{const I=innerWidth,ot=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(I*ot)))),t.setSize(I,ot,!1),i.aspect=I/ot,i.updateProjectionMatrix()};H(),window.addEventListener("resize",H);let j=0,G;function q(I){const ot=Pl(I);Rr(_.m,I.s,ot,2.93);const mt=Ce(I)?E:p,vt=Ce(I)?p:E,Gt=Ll(I);Rr(mt.m,I.car,Gt,3.75),vt.m.visible=!Kn(I),M.m.visible=Kn(I),x.m.visible=Kn(I),Kn(I)&&(Rr(M.m,I.tail,Bc(I),3.75),hs(M,I.tail,Bc(I)),Rr(x.m,I.electric,"main",4.04),hs(x,I.electric,"main"),x.lights(I.phase==="departure"&&I.timer<21),x.link.rotation.x=hu(I)?-Math.PI/2:0,M.handwheels.forEach(Y=>Y.rotation.x=I.tailBrake?0:7.78),M.link.position.x=I.paired?.14:0),y(I),Rr(vt.m,Qi,"three",3.75),hs(_,I.s,ot),hs(mt,I.car,Gt),hs(vt,Qi,"three");const Zt=G!==I.job||I.elapsed<=0||I.elapsed<j?1:I.elapsed-j;G=I.job,j=I.elapsed;const oe=(Y,tt,yt)=>Y+Ji.clamp(tt-Y,-Zt*yt,Zt*yt);_.link.rotation.x=oe(_.link.rotation.x,I.coupled?-Math.PI/2:0,5),_.hose.visible=I.coupled,p.tail.rotation.x=oe(p.tail.rotation.x,I.joined||I.paired?-Math.PI/2:0,5),vt.link.position.x=I.joined?.14:0,R.visible=I.joined||I.paired,mt.link.position.x=I.coupled||hu(I)?.14:0,vt.handwheels.forEach(Y=>Y.rotation.x=0),mt.handwheels.forEach(Y=>Y.rotation.x=oe(Y.rotation.x,I.handbrake?0:7.78,14)),p.door.position.z=-3.13*I.door,_.lights(I.battery),m.update(I),b(I),L(I),w(I),P(I),B(I);const re=Zn(I)?x.m:I.job==="outbound"&&I.phase==="done"?_.m:(I.phase==="done"||I.phase==="transfer")&&I.job!=="shed"?mt.m:_.m;g(re.position.x,re.position.z)}function $(I,ot,mt){_.doors.forEach((vt,Gt)=>{const Zt=Gt===0?-1:1,oe=I===Zt?ot:0,re=Ji.smoothstep(mt*Zt,1.08,1.35);_.panes[Gt].position.y=3.201-re*1.14,vt.position.set(-Zt*Math.min(1,oe*6)*.157,0,-1.11*oe)})}return{scene:e,renderer:t,camera:i,loco:_.m,car:p.m,tank:E.m,flat:M.m,worker:A,waypoint:d,controls:m,update:q,cabDoor:$}}function rv(n,t,e){const i=n.phase,r=Me(n),s=Oe(n),o=Ce(n),a=Tl(n),c={arrival:n.timer<19?"Electric freight arriving on 3":n.timer<23?"Detaching B17 and G32":"Wait for the electric to clear",departure:n.timer<19?"Electric approaching on 3":n.timer<23?"Coupling to B17":"Freight departing on 3",fetch:Dn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",stow:"Leave both wagons on track 3",dispatch:"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 2",request:n.job==="inbound"?"Receive B17 and G32 on 3":n.job==="outbound"?"Collect B17 and G32":o?"Track 2 → Oil depot L":s?"Shed → Track 2":r?"Warehouse W → Track 3":"Track 2 → Warehouse W",approach:Io(n)?n.coupled?"Release "+a+"’s handbrake":"Couple "+a:"Approach "+a,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Go(n)?"Stop clear of the road":r||n.job==="inbound"?"Pull clear of J3":"Pull clear of the points",setting:o||n.job==="inbound"?"Setting the works lead":r?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:o||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":Dn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:o?"Pull clear of the pump":s?"Return to the shed":r?"Pull the diesel clear of J3":"Pull clear of the platform",done:n.job==="inbound"?"G32 at F · B17 at W":n.job==="outbound"?"Electric freight departed":o?"T21 empty at depot L":s?"Diesel secured in the shed":r?"B17 and T21 on track 3":"B17 delivered to warehouse W"},l=i==="spot"&&!o&&!n.paired&&!He(n),h=!He(n)&&(i==="shove"||l);let u=Wo(n)&&!l?"Reopen the road":c[i];const f=(x,y,A)=>({objective:u,key:x,hint:y,metres:A});if(Zn(n))return f("KeyC",t.outside?"Cab view":"Watch track 3");if(i==="throw")return f("","Wait for the horizontal bar");if(i==="transfer"){const{time:x,tonnes:y}=gf(n);return u=x<3?"Connecting the hose":x>=15?"Stowing the hose":"Oil received · "+y.toFixed(1)+" / "+Sl+" t",f("KeyC",t.outside?"Cab view":"Watch the pump")}if(i==="done")return f("KeyO",s?"Shed record":r?"Departure record":"Delivery record");if(t.busy)return f("",t.seated?"Boarding":"Climbing down");if(i==="protect"||i==="setting")return f("",i==="protect"?"Wait for the road to clear":"Wait for the signal");const d=h?null:zs(n);if(e!=null&&e.returning&&t.seated)return f("","Flagman boarding");if(e!=null&&e.auto)return f("","Flagman at work");if(e!=null&&e.manual&&!Pn(n))return f("KeyT","Return to driver");if(n.signalling){const x=Math.max(0,Wn(n)-n.s);if(u=i==="fetch"?"Flagman · G32":"Flagman · T21",Dn(n)&&He(n))return f("KeyE","Step down to couple",0);if(n.flag==="stop"&&!He(n))return f("","Stopping",x);const y=Hc(n);return y==="stop"?f("Space","Signal stop",x):y==="slow"&&n.flag!=="slow"?f("KeyS","Signal slow",x):n.flag==="stop"?f("KeyW","Signal approach",x):f("",n.flag==="slow"?"Watch the buffer gap":i==="fetch"?"Approaching G32":"Approaching T21",x)}if(!t.seated){if(t.outside)return f("KeyC","Return to first person");const x=d??"ladder",y={points:"I1 lever",ladder:"cab ladder",gate:"crossing controls",reopen:"road release",couple:"coupling",join:i==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:"diesel coupling"};if(!t.near(x,n))return u="Walk to the "+y[x],f("KeyQ","Face "+y[x],t.distance(x,n));const A={points:"Set I1 for L",couple:"Couple "+a+" and connect air",release:"Release handbrake",reopen:r?"Reopen road and close gate":"Reopen road traffic",gate:r?"Stop road traffic":"Stop traffic and open gate",secure:"Set handbrake",split:"Uncouple the diesel",join:i==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:"Board the shunter"};return f("KeyE",A[x])}if(i==="cold"){if(!n.battery)return f("KeyY","Connect battery");if(n.starter)return f("","Cranking");if(!n.running)return f("KeyY","Start diesel");if(n.air<1)return f("","Building air · "+Math.floor(n.air*100)+"%")}if(i==="shutdown")return n.parked?f("KeyY",n.running?"Stop diesel":"Isolate battery"):f("KeyP","Set engine handbrake");if(n.parked)return f("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!He(n))return f("Space","Set at least 50% brake");if(i==="neck")return f("KeyR","Request the neck");if(i==="dispatch")return f("KeyR","Call electric locomotive");if(i==="request")return f("KeyR",n.job==="inbound"?"Admit inbound freight":r?"Request B17 release":"Radio for track 2");const g=Jn(n)&&Hc(n)==="stop",_=Math.abs(n.s-Wn(n)),m=n.v*(Wn(n)-n.s)>0,p=i==="approach"||Jn(n),E=m&&_<=r_(n)+Math.abs(n.v)*.46&&(!p||Math.abs(n.v)*3.6>3);if(!He(n)&&(!h&&lu(n)||d||g||E||h&&(_<1||n.s>=Wn(n))))return f(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-Wn(n)));if(d)return f("KeyE","Climb down");if(lu(n)&&i==="draw")return f("KeyR",r?"Request track 3":o||n.job==="inbound"?"Request works lead":"Request route to W");const M=Math.abs(n.s-Wn(n));if(zc(n)!==n.dir)return He(n)?f("KeyX",zc(n)===1?"Select reverse":"Select forward",M):f("Space","Stop to change direction",M);if(!n.power&&!n.v)return f("KeyW",n.dir===1?"Reverse slowly":"Apply power",M);if(n.brake===1)return f("","Braking",M);if(Math.abs(n.v)*3.6>kc(n)+.3&&n.brake<.5)return f("BracketRight","Ease down",M);if(i==="withdraw"&&!r&&!s&&M>16&&n.power===1)return f("","Pull clear",M);if(i==="approach"&&!Io(n)&&M<16)return f("","Close the buffer gap",M);if((i==="stage"||i==="withdraw"&&s)&&M<4)return f("","Watch the buffers",M);if(o&&i==="pump"&&M<4)return f("","Watch the pump",M);if((o||n.paired)&&i==="spot"&&M<3)return f("","Stop clear of the road",M);if(i==="spot"&&M<3)return f("","Watch the door mark",M);if(n.power<3&&M>16&&Math.abs(n.v)*3.6<10&&!n.brake)return f("KeyW","Increase power",M);if(Jn(n)&&M>11&&!t.external){if(!t.rear)return f("KeyF","Look back for flags",M);if(t.stance!==2)return f("LeftWindow","Lean out for flags",M)}return Jn(n)&&M<=11?f("","Watch the buffer gap",M):!t.external&&Math.abs(t.stance)<2&&n.dir===1&&n.coupled?f("KeyC","View leading wagon",M):!t.external&&t.rear!==(n.dir===1)?f("KeyF",t.rear?"Look ahead":"Look back",M):f("",i==="pump"?"Approaching pump L":i==="spot"?"Approaching the platform":i==="withdraw"?"Withdrawing":i==="assemble"?"Approaching T21":i==="fetch"?"Approaching G32":i==="mill"?"Approaching the crane":"Watch the clearance",M)}function sv(n){const t=Oe(n),e=t?-100:-60,i=(a,c)=>{const l=ie(a,c);return Kn(n)?{x:114+l.z*1.685,y:99+l.x*(l.x>0?6.35:3.14)}:Ce(n)?{x:95+l.z*1.371,y:105+l.x*(l.x>0?6:2.17)}:{x:t?184+l.z*1.69:145+l.z*2.12,y:94+l.x*(l.x>0?7.8:3)}},r=(a,c)=>{let l="";for(let h=e;h<=c;h++){const{x:u,y:f}=i(h,a);l+=(h===e?"M":"L")+u.toFixed(1)+" "+f.toFixed(1)}return l},s=(a,c,l,h)=>{const{x:u,y:f}=i(a,c),d=i(a-1,c),g=i(a+1,c),_=Math.atan2(g.y-d.y,g.x-d.x)*180/Math.PI;return`<rect fill="${l}" transform="translate(${u} ${f}) rotate(${_})" x="${-h/2}" y="-6" width="${h}" height="12" rx="2"/>`},o=Pl(n);if(Kn(n)){const a=Zn(n)||n.phase==="dispatch"||n.job==="outbound"&&n.phase==="done"?"main":o;return`<svg viewBox="0 0 408 165" role="img" aria-label="Through track 3, crossover to the neck and works lead to W and F">
    <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M227 16V150"/>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${r(!1,120)}${r(!0,167)}${r("oil",155)}${r("three",120)}${r("main",163)}"/>
      <path stroke="#116458" d="${r(a,a===!0||a==="main"?163:120)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="5" d="M265 30H303 M347 30H377"/>
    <text x="13" y="83">Neck</text><text x="78" y="82">J3</text><text x="118" y="120">J</text>
    <text x="287" y="86">Track 2</text><text x="316" y="155">Track 3</text>
    <text x="199" y="13">Road</text><text x="277" y="21">W</text><text x="311" y="63">I1</text><text x="356" y="21">F</text>
    ${s(n.s,o,"#bc3725",19)}
    ${s(n.car,Ll(n),"#7e3d21",20)}
    ${s(n.tail,Bc(n),"#c38121",20)}
    ${s(n.electric,"main","#175b9c",24)}
    </svg>`}if(Ce(n)){const a=o==="oil"?Hn+15:o?Je:96;return`<svg viewBox="0 0 408 162" role="img" aria-label="Track 2 to the works lead via J. Stop at W, then set I1 for oil depot L.">
      <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M188 15V156"/>
      <g stroke="#8d816f" stroke-width="4" fill="none">
        <path d="${r(!1,96)}${r(!0,Je+42)}${r("three",96)}${r("main",96)}${r("oil",Hn+15)}"/>
        <path stroke="#116458" d="${r(o,a)}"/>
      </g>
      <path stroke="#bf8839" stroke-width="5" d="M220 55H253 M358 15H382"/>
      <text x="19" y="88">Neck</text><text x="58" y="124">J3</text><text x="92" y="124">J</text>
      <text x="239" y="109">Track 2</text><text x="239" y="142">Track 3</text>
      <text x="146" y="34">Road</text><text x="228" y="45">W</text><text x="258" y="84">I1</text><text x="333" y="52">L · Oil depot</text>
      ${s(n.s,o,"#bc3725",15)}
      ${s(n.car,o,"#c38121",16)}
      ${s(Qi,"three","#7e3d21",16)}
      </svg>`}return`<svg viewBox="0 0 408 160" role="img" aria-label="Yard diagram. The current route is highlighted.">
    <g transform="translate(${t?12:0},0)"><path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="12" d="M286 9V150"/></g>
    <g stroke="#8d816f" stroke-width="4" fill="none">
      <path d="${r(!1,112)}${r(!0,116)}${r("three",112)}${r("main",112)}"/>
      <path stroke="#116458" d="${r(o,o===!0?116:112)}"/>
    </g>
    <path stroke="#bf8839" stroke-width="6" d="${t?"M322 29H381":"M319 29H388"}"/>
    ${t?'<rect x="21" y="81" width="42" height="26" stroke="#315454" fill="none" stroke-width="2"/><text x="26" y="72">Shed</text><text x="249" y="78">B17</text>':""}
    <g transform="translate(${t?52:0},0)"><text x="17" y="78">Neck</text><text x="85" y="76">J3</text><text x="140" y="115">J</text></g>
    <text x="329" y="116">Track 2</text><text x="329" y="155">Track 3</text>
    <text x="233" y="21">Road</text><text x="316" y="18">Warehouse</text>
    ${s(n.s,o,"#bc3725",23)}
    ${s(n.car,o,"#7e3d21",24)}
    ${s(Qi,"three","#c38121",24)}
  </svg>`}function ov(n){const t=Me(n),e=n.job==="inbound"?[["Radio for the electric freight on track 3",["request","arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop short and protect the crossing",["shove","protect"]],["Clear the road and release traffic",n.heldRoad?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:n.job==="outbound"?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple G32 and release its handbrake",["fetch"]],["Protect the crossing and radio for the neck",["returnGate","protect","neck"]],["Clear the road and release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for pickup and watch the freight leave",["dispatch","departure"]]]:Ce(n)?[["Request track 2 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Protect the road and open the gate",["shove","protect"]],["Clear the road and release traffic on foot",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:Oe(n)?[["Connect battery, start and charge air",["cold"]],["Radio for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 2, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",["shutdown"]]]:t?[["Request B17 and couple up",["request","approach"]],["Stop road traffic at the W cabinet",["returnGate","protect"]],["Cross and reopen the road on foot",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop for the road and open the gate",["shove","protect"]],["Reopen the road once the train clears",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]],i=n.phase==="done",r=i?e.length:Kn(n)?e.findIndex(([,c])=>c.includes(n.phase)):n.phase==="assemble"&&Dn(n)?5:Go(n)?2:n.phase==="spot"&&!n.heldRoad?5:e.findIndex(([,c])=>c.includes(n.phase)),s=e.map(([c],l)=>`<div class="entry ${r>l?"done":r===l?"active":""}"><strong>${c}</strong><span>${r>l?"✓":r===l?"Current":""}</span></div>`).join(""),o=n.job==="inbound"?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":n.job==="outbound"?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Ce(n)?"<strong>Track 2 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":Oe(n)?"<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":t?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=n.job==="inbound"?"G32 delivered to F and B17 to W.":n.job==="outbound"?"Electric departed with B17 and G32.":Ce(n)?"Depot L received 24 t. T21 empty, hose stowed.":Oe(n)?"B17 secured on track 2. Diesel shut down.":t?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.";return"<p>"+o+"</p>"+sv(n)+s+(i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:Kn(n)?"<p>Red diesel · Blue electric · Brown B17 · Gold G32</p>":"<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>")}const av=[["Board or work within reach","E"],["Face or inspect the next task","Q"],["Radio","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Crew role / assign wagon work","T / K"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,t])=>'<div class="entry"><span>'+n+"</span><strong>"+t+"</strong></div>").join("")+"<p>A and D follow the view. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class cv{constructor(){Yt(this,"muted",!1);Yt(this,"audio");Yt(this,"bus");Yt(this,"motor");Yt(this,"tremolo");Yt(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const t=this.audio=new AudioContext,e=this.bus=t.createGain();e.gain.value=.3,e.connect(t.destination);const i=this.gain=t.createGain();i.gain.value=0,i.connect(e);const r=this.motor=t.createOscillator();r.setPeriodicWave(t.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const s=t.createOscillator(),o=t.createGain();s.frequency.value=8.75,o.gain.value=.03,s.connect(o).connect(i.gain),this.tremolo=o,s.start()}update(t,e){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(e||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(t.running||t.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(t.starter?12+(1.7-t.starter)*6:31+t.power*5+Math.abs(t.v),r,.31),this.gain.gain.setTargetAtTime(t.running?.09+t.power*.014:t.starter?.106:0,r,.28)}tone(t,e=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const s=r.createOscillator(),o=r.createGain(),a=r.currentTime;s.type="triangle",s.frequency.value=t,o.gain.value=0,o.gain.linearRampToValueAtTime(i,a+.012),o.gain.setValueAtTime(i*.81,a+e*.63),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(this.bus),s.start(),s.stop(a+e)}}const Vt=n=>document.getElementById(n),Ue=(n,t)=>{n.textContent!==t&&(n.textContent=t)},xi=Vt("game"),Wl=Vt("loading");function lv(){try{return iv(xi)}catch(n){throw Wl.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const Le=lv(),Ee=new cv,N=Do();Le.update(N);const Oo=()=>new m_(Le.camera,Le.loco,Ce(N)?Le.tank:Le.car,Kn(N)?Le.flat:Ce(N)?Le.car:Le.tank,N);let Tt=Oo(),de=new Ef(Oo(),N);const wn=()=>de.view(Tt,N),Xl=()=>rv(N,wn(),de),In=new Set,We=Vt("panel"),qo=Vt("action"),Wa=Vt("primary"),oi=Vt("secondary");let Yo=0,ql=0,Ao=0,Kc=performance.now();function Pe(n,t=2.4){Ue(Vt("notice"),n),Yo=t}const Ro={delivery:{num:"07",name:"Deliver B17",desc:"Track 2 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 2 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 2 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup"}},Ci=n=>Ro[n].num,Jc=n=>"industry/order-"+Ci(n)+"/v1",Pf="industry/last-order";function fn(){try{localStorage.setItem(Pf,N.job),N.phase==="done"||N.phase==="request"&&!Oe(N)||N.phase==="cold"&&!Tt.seated&&!N.battery&&N.elapsed===0?localStorage.removeItem(Jc(N.job)):localStorage.setItem(Jc(N.job),JSON.stringify({sim:N,crew:de.save(),seated:Tt.seated,position:Tt.pos.toArray(),yaw:Tt.yaw,pitch:Tt.pitch,stance:Tt.stance}))}catch{}ql=N.elapsed}function Lf(n){try{const t=localStorage.getItem(Jc(n));if(!t)return;const e=JSON.parse(t),i={...Do(n),...e.sim};return i.job!==n||!Object.keys(Do()).every(r=>typeof i[r]==typeof N[r])||!["arrival","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...e,sim:i}}catch{return}}function gs(n,t=!0){er();const e=t?Lf(n):void 0;Object.assign(N,Do(n),e==null?void 0:e.sim),Ao=Yo=0,ql=N.elapsed,Le.update(N),Tt=Oo(),de=new Ef(Oo(),N),de.restore(e==null?void 0:e.crew),document.title="Industry · Order "+Ci(n),Ue(Vt("wagonCode"),Kn(N)?"B17 + G32":Tl(N)),Ue(Vt("orderNumber"),"Order "+Ci(n)),e&&(e.seated||!He(N)?Tt.board(N,!0):(Tt.pos.copy(Tt.destination("ladder",N)),Array.isArray(e.position)&&e.position.length===3&&e.position.every(Number.isFinite)&&Tt.pos.fromArray(e.position),Tt.fov=65),Number.isFinite(e.yaw)&&Number.isFinite(e.pitch)&&(Tt.yaw=e.yaw,Tt.pitch=e.pitch,Tt.seated&&[-2,-1,0,1,2].includes(e.stance)&&(Tt.stance=e.stance))),wn().update(0,N,In),Le.worker(N,de,wn().external,Tt),Le.cabDoor(Tt.side(N),Tt.doorOpen,N.signalling||de.manual&&sr(N)?2:Tt.headX),fn(),e&&(Le.renderer.render(Le.scene,Le.camera),If(),Mn("saved"))}function hv(){let n="delivery";try{const t=localStorage.getItem(Pf);(t==="collection"||t==="shed"||t==="oil"||t==="inbound"||t==="outbound")&&(n=t)}catch{}gs(n)}function er(){We.close(),In.clear(),Kc=performance.now(),Ee.update(N,!1)}function Mn(n){const t=N.phase==="done",e=Me(N),i="Order "+Ci(N.job),r={rules:"Yard rulebook",order:t?Oe(N)?"Shed record":e?"Departure record":"Delivery record":"Shunting order "+Ci(N.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Ci(N.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};Ue(Vt("heading"),r[n]);const s=Vt("content"),o=n==="jobs";if(We.classList.toggle("rules",n==="rules"),n==="rules"){s.replaceChildren();const c=document.createElement("a");c.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",c.target="_blank",c.rel="noopener",c.textContent="Illustrated rulebook (PDF)",s.append(c);for(const l of __.trim().split(/\n\n+/).slice(1)){const h=l.startsWith("## "),u=document.createElement(h?"h2":"p"),f=l.startsWith("Red above")?"red":l.startsWith("Vertical white")?"rail":l.startsWith("One yellow flag")?"flag":"";if(f){const d=document.createElement("span");d.className="swatch "+f,u.append(d)}u.append(l.replace(/^## /,"")),s.append(u)}}else if(o){s.innerHTML="";for(const c of Object.keys(Ro)){const l=document.createElement("button");l.className="choice";const h=c===N.job,u=h?t?"Complete":"Current":Lf(c)?"Resume":"Start",{name:f,desc:d}=Ro[c];l.innerHTML=`<strong>${Ci(c)} · ${f}</strong><b>${u}</b><span>${d}</span>`,l.onclick=()=>h?er():gs(c),s.append(l)}}else s.innerHTML=n==="controls"?av:n==="pause"?"<p>"+i+" · "+Xl().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":ov(N);const a=t&&n==="order"?Ro[N.job].next:void 0;Ue(Wa,n==="restart"?"Restart":n==="controls"||n==="rules"||o?"Close":a?a==="collection"?"Collect B17":"Start order "+Ci(a):t?"Return to yard":"Resume"),Wa.onclick=n==="restart"?()=>gs(N.job,!1):a?()=>gs(a):er,oi.hidden=!1,n==="rules"||n==="controls"?(Ue(oi,n==="rules"?"Controls":"Rulebook"),oi.onclick=()=>Mn(n==="rules"?"controls":"rules")):n==="restart"?(Ue(oi,"Cancel"),oi.onclick=er):n==="pause"||n==="saved"||o||t?(Ue(oi,"Restart order"),oi.onclick=t?()=>gs(N.job,!1):()=>Mn("restart")):(Ue(oi,n==="order"?"Controls":i),oi.onclick=()=>Mn(n==="order"?"controls":"order")),In.clear(),fn(),Ee.update(N,!0),Vt("tooltip").hidden=!0,We.open||We.showModal(),We.scrollTop=0,Wa.focus({preventScroll:!0})}We.oncancel=n=>{n.preventDefault(),er()};We.onclick=n=>{n.target===We&&!We.matches(":hover")&&er()};function $c(n){if(de.returning&&n)return Pe("Wait for the flagman to board.");Bl(N,n)?Ee.tone(122,.053,.09):Pe(N.parked?"Release the engine handbrake first.":N.phase==="request"?"Call by radio first.":N.handbrake&&N.coupled?"Release "+Tl(N)+"’s handbrake first.":"Wait for the route.")}function jo(n){if(Ee.start(),We.open){n==="KeyL"&&!We.classList.contains("rules")?Mn("rules"):n==="KeyJ"&&Vt("heading").textContent!=="Shunting jobs"?Mn("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&er();return}if(n==="KeyM"){Ee.muted=!Ee.muted,Ee.muted||Ee.start(),Vt("wave").setAttribute("d",Ee.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return Mn("pause");if(n==="KeyL")return Mn("rules");if(n==="KeyH")return Mn("controls");if(n==="KeyO")return Mn("order");if(wn().busy)return;if(n==="KeyC")return wn().toggle();if(n==="KeyJ")return Mn("jobs");if(N.phase==="done"||N.phase==="transfer"||N.phase==="throw"||Zn(N))return;const t=zs(N);if(de.available(N,Tt.seated)&&(n==="KeyT"||n==="KeyK")){(n==="KeyT"?de.swap(N):de.assign(N))?(In.clear(),fn()):Pe("Crew change unavailable.");return}if(N.signalling){if(n==="KeyF")return de.person.watchDriver();if(n==="KeyE"&&de.stepDown(N)){fn();return}["Space","KeyW","KeyS"].includes(n)&&(yf(N,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Ee.tone(488,.13):Pe("Wait for the driver to stop."));return}if(!(de.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))){if(!Tt.seated||de.manual){const e=wn();if(de.manual&&!Pn(N))return;const i=t??"ladder";if(n==="KeyQ")return e.face(i,N);if(n!=="KeyE")return;if(e.outside)return e.toggle();if(N.phase==="protect")return Pe("Wait for the road to clear.");if(!e.near(i,N))return Pe("Walk closer. Q faces the marker.");if(!t){e.board(N),fn();return}e.operate(N)&&(t==="reopen"&&Pe("Road traffic released."),Ee.tone(184,.18),Ee.tone(77,.32),fn());return}switch(n){case"KeyP":s_(N)?(Ee.tone(110),fn()):Pe(He(N)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!Oe(N)||!["cold","shutdown"].includes(N.phase))return Pe("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(N.phase==="cold"?!N.battery:!N.running))return Pe(N.phase==="cold"?N.battery?"Use the starter.":"Connect the battery first.":N.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":o_(N)?(Ee.tone(176),fn()):N.phase==="shutdown"&&!N.parked&&Pe("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":Ui(N,Math.round(N.brake*100+(n==="BracketRight"?20:-20))/100),Ee.tone(93,.069);return;case"KeyI":return Tt.toggleBuffers();case"KeyV":return Tt.togglePoints();case"KeyA":case"KeyD":return Tt.shift(Tt.viewSide(n==="KeyA"?-1:1),In.has("ShiftLeft")||In.has("ShiftRight"));case"KeyZ":return Tt.shift(0);case"LeftWindow":return Tt.shift(Tt.viewSide(-1),!0);case"RightWindow":return Tt.shift(Tt.viewSide(1),!0);case"KeyG":case"KeyE":if(!He(N))return Pe("Stop and set the brake to climb down.");if(N.phase==="setting")return Pe("Wait for the signal.");if(!Tt.canLeave(N))return Pe("Move the cab clear of the crossing.");Tt.leave(N),fn();return;case"KeyW":$c(N.power+1);return;case"KeyS":$c(N.power-1);return;case"Space":Ui(N),Ee.tone(82,.15);return;case"KeyX":Mf(N)?Ee.tone(146):Pe(He(N)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return Tt.turn();case"KeyB":Ee.tone(392,.74,.33),Ee.tone(311,.75,.32);return;case"KeyR":n_(N)?(Ee.tone(774,.14),Pe(Zn(N)?"Track 3 reserved for the electric. C for a lineside view.":N.phase==="approach"?Me(N)?"B17 released. Check the rear window.":Tt.rear?"Track 2 clear.":"Track 2 clear. Press F to look back.":N.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),fn()):Pe("Stop clear of the points before calling.");return}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>jo(n.dataset.key);qo.onclick=()=>jo(Xl().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLK]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||We.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(In.add(n.code),jo(n.code)))});window.addEventListener("keyup",n=>In.delete(n.code));window.addEventListener("blur",()=>{In.clear(),!We.open&&(N.power||N.v)&&Mn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!We.open&&N.phase!=="request"&&N.phase!=="done"&&Mn("pause")});window.addEventListener("pagehide",fn);const Su=new h0,Eu=new ht,Zi=Vt("tooltip");function Df(n){if(!Tt.seated||de.occupied||N.signalling||Tt.busy||Tt.external||Math.abs(Tt.headX)>1.29||We.open)return;Eu.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),Su.setFromCamera(Eu,Le.camera);const t=Su.intersectObjects(Le.controls.targets,!1)[0];return t&&Le.controls.keys.get(t.object)}let Ae;xi.onpointerdown=n=>{Ae||n.button!==0||We.open||(Ee.start(),xi.setPointerCapture(n.pointerId),Ae={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:Df(n),notch:N.power,brake:N.brake,moved:!1},Zi.hidden=!0)};xi.onpointermove=n=>{if(!Ae){const i=Df(n);xi.style.cursor=i?"pointer":"grab",Zi.hidden=!i,i&&(Ue(Zi,i+(i==="Power"||i==="Brake"?" · Drag":"")),Zi.style.left=Math.min(innerWidth-130,n.clientX)+"px",Zi.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==Ae.id||We.open)return;const t=n.clientY-Ae.start,e=Math.max(13,innerHeight*.027);if(Ae.control){if(Ae.moved||(Ae.moved=Math.abs(t)>4),Ae.moved&&Ae.control==="Power"){const i=$t(Ae.notch-Math.round(t/e),0,5);N.power!==i&&$c(i)}Ae.moved&&Ae.control==="Brake"&&Ui(N,Ae.brake+t/(4*e))}else wn().drag(n.clientX-Ae.x,n.clientY-Ae.y);Ae.x=n.clientX,Ae.y=n.clientY};xi.onpointerup=n=>{if((Ae==null?void 0:Ae.id)!==n.pointerId)return;const{control:t,moved:e}=Ae;Ae=void 0,!e&&t&&!We.open&&jo({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[t])};xi.onlostpointercapture=()=>{Ae=void 0};xi.onpointerleave=()=>{Zi.hidden=!0};xi.onwheel=n=>{wn().outside&&(wn().zoom=$t(wn().zoom+n.deltaY*.0012,.51,2.42))};const uv=qo.querySelector("b"),wu=qo.querySelector("kbd"),Zc=Vt("forward");Zc.onpointerdown=n=>{Zc.setPointerCapture(n.pointerId),In.add("KeyW")};Zc.onlostpointercapture=()=>In.delete("KeyW");const fv=Vt("turn");function If(){const{objective:n,key:t,hint:e,metres:i}=Xl(),r=N.phase==="done",s=wn(),o=Tt.seated&&!Tt.busy&&!r&&!de.manual&&N.phase!=="transfer"&&!Zn(N),a=o&&!N.signalling,c=(!Tt.seated||de.manual)&&!s.busy&&!s.outside&&!r;Vt("crew").hidden=!(!s.busy&&!r&&de.available(N,Tt.seated)&&!de.auto),Vt("assign").hidden=!Pn(N),Ue(Vt("swap"),de.manual||N.signalling?"T · Driver":"T · Flagman");const l=Vt("aspect");if(l.hidden=!sr(N)||de.deployed,!l.hidden){const f=zl(N);l.dataset.flag!==f&&(l.dataset.flag=f),Ue(l.querySelector("span"),g_[f])}Vt("flags").hidden=!N.signalling||Dn(N),Vt("park").setAttribute("aria-pressed",String(N.parked)),Vt("buffers").setAttribute("aria-pressed",String(Tt.buffers)),Ue(Vt("buffers"),Tt.buffers?"Cab":"Buffers"),Ue(Vt("objective"),n),Vt("distance").hidden=i===void 0,i!==void 0&&Ue(Vt("distance"),i.toFixed(i<10?1:0)+" m"),Vt("drive").hidden=!a||de.auto||["cold","shutdown"].includes(N.phase),Vt("instruments").hidden=!o,Vt("look").hidden=!a&&!N.signalling,Vt("windows").hidden=!a||Tt.external,Vt("groundhelp").hidden=Vt("walk").hidden=!c;const h=zs(N);Vt("inspect").hidden=de.auto||!c||!h||!s.near(h,N);const u=h??"ladder";if(Le.waypoint(c&&N.phase!=="throw"&&!de.auto&&(!de.manual||Pn(N))&&!s.near(u,N)?s.destination(u,N):void 0),Vt("notice").hidden=Yo<=0||Tt.busy,(!a||Tt.external||Math.abs(Tt.headX)>1.29)&&(Zi.hidden=!0),o){Ue(Vt("amount"),Math.round(100*N.brake)+"%"),Vt("points").setAttribute("aria-pressed",String(Tt.points)),Ue(Vt("points"),Tt.crossing?"Cab":Tt.points?"Frog":Rl(N)?"Points I1":ds(N)?"Points J3":"Points J");for(const[f,d]of["left","desk","right"].entries())Vt(d).setAttribute("aria-pressed",String(Math.sign(Tt.stance)===Tt.viewSide(f-1)));Ue(Vt("speed"),(Math.abs(N.v)*3.6).toFixed(1)),Ue(Vt("limit"),"Guide "+Number(kc(N).toFixed(1))+" km/h"),Vt("speed").classList.toggle("above",Math.abs(N.v)*3.6>kc(N)+.05),Ue(Vt("direction"),N.parked?"PARK":N.dir===1?"REV":"FWD"),Vt("power").style.width=N.power*20+"%",Vt("brake").style.width=Math.round(100*N.pressure)+"%",Vt("leave").hidden=!Tt.canLeave(N)||de.auto,Ue(fv,N.signalling?s.rear?"Look at driver":"Look at buffers":Tt.rear?"Look ahead":"Look back")}qo.disabled=!t,wu.hidden=!t,Ue(uv,e),Ue(wu,t==="BracketRight"?"]":t==="LeftWindow"?"A ×2":t.replace("Key",""))}function Uf(n){const t=$t((n-Kc)/1e3,0,.16);if(Kc=n,!We.open){Ao+=t;const e=N.phase,i=N.holds,r=N.penalty;for(;Ao>=_n;)h_(N),de.update(N,_n)&&(Ee.tone(184,.16),fn()),Ao-=_n;e!==N.phase&&((N.phase==="transfer"||N.phase==="done")&&(Tt.points=Tt.crossing=Tt.buffers=!1),N.phase==="done"&&(!Oe(N)&&!Ce(N)&&N.job!=="outbound"&&Pe("C · "+(Me(N)?"View departure pair":"View unloading"),7),Ee.tone(780,.21)),N.phase==="approach"&&N.job==="inbound"&&Pe("Electric clear. Collect both wagons on track 3."),(N.phase==="shove"||N.phase==="assemble"||N.phase==="stow")&&(Pe((Me(N)?"Track 3":Ce(N)||N.job==="inbound"?"Works lead":"Route W")+" set. Check the signal."),Ee.tone(780,.18)),N.phase==="pump"&&Pe("I1 set for L. Horizontal bar."),(N.phase==="spot"||N.phase==="neck")&&Pe("Road clear. Gate open."),fn()),r!==N.penalty?(Ee.tone(54,.35,.58),Pe((i===N.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(N.penalty-r)+" points",4)):i!==N.holds&&Pe("Movement limit reached. Brake applied."),N.phase!=="request"&&N.phase!=="done"&&N.elapsed-ql>1&&fn(),Yo-=t,Ee.update(N,!1),Le.update(N),wn().update(t,N,In),Le.worker(N,de,wn().external,Tt),Le.cabDoor(Tt.side(N),Tt.doorOpen,N.signalling||de.manual&&sr(N)?2:Tt.headX),If(),Le.renderer.render(Le.scene,Le.camera),Wl.hidden=!0,Vt("hud").hidden=!1}requestAnimationFrame(Uf)}hv();We.open&&(Wl.hidden=!0,Vt("hud").hidden=!1);requestAnimationFrame(Uf);
