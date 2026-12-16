var M0=Object.defineProperty;var w0=(n,e,t)=>e in n?M0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ze=(n,e,t)=>w0(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const S0={step:2.8},ri=(n,e=.1)=>S0.step+n+e,ms=ri(.3),Tn=2*ms,Jn=2*Tn,An=Jn+10.4,Ni=ri(1.04,.15),yl=1.05,bn=11.6,vt=12.4,Sn=(bn+vt)/2,E0=46,ar=106,Eo=50.5,_n=70,Vd=15,T0=ar-Sn,Ts=1.2,kt=1/60,A0=_n+bn/2+5.5,If=Eo-vt-Sn,ke=(n,e,t)=>Math.min(t,Math.max(e,n)),an=(29.5**2+9**2)/18,jt=-22;function Oh(n,e){const t=Math.acos(1-Math.abs(e)/(2*an));return{start:n,offset:e,arc:t*an,length:2*an*Math.sin(t)}}const Uf=Oh(0,-18),Io=Oh(jt,Tn),bo=Uf.arc*2,sn=125,Gn=208,zh=24,rn=167,Nf=188,As=198,qo=232,Rs=qo+15,Ff=Oh(0,10.4),Oi=151,Wi=14.6,Bh=39,Wd=22,gs=18,ja=26,Ja=jt+Io.length,cr=Io.length-2*Io.arc,Cs={north:{sign:-1,bypass:28,freight:104,fast:160},south:{sign:1,bypass:78,freight:137,fast:193}},bl=Io.length,Xd=Ff.length,Ml=2*Io.arc-bl;function R0(n,e,t){if(e==="one"||e==="two")return{x:(e==="one"?An:Jn)+t,z:n,yaw:0};const i=n+cr,{sign:r,bypass:o,freight:a,fast:s}=i<0?Cs.north:Cs.south,l=Math.abs(i),c=e==="loop"?o:a;let h=e==="loop"?0:Tn;if(l<=c)return{x:h+t,z:i,yaw:0};const d=e==="main"&&l>=s+Ml,u=d?s:c;d&&(h=Jn);const f=je(l-u-(d?Ml:0)+(d?0:jt),d?"grainCurve":"three",t);return{x:h+f.x,z:r*(u+f.z-(d?0:jt)),yaw:r*f.yaw}}const wl=n=>n+Math.sign(n)*Ml,ft=n=>n.job==="inbound"||n.job==="roundtrip"&&!n.returning,zi=n=>n.job==="outbound"||n.job==="roundtrip"&&n.returning;function je(n,e=!0,t=0){if(typeof e=="string"&&e!=="oil"&&e!=="three"&&e!=="grainCurve"&&e!=="grain")return R0(n,e,t);if(e==="oil"&&n>sn||e==="grain"&&n>rn){const d=e==="grain"?rn:sn,u=je(d),f=je(n-d,e==="grain"?"grainCurve":!0,t);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,o=0;const{start:a,offset:s,arc:l,length:c}=e==="three"?Io:e==="grainCurve"?Ff:Uf,h=n-a;if(e&&h>0)if(h>=2*l)i=s,r=a+c+h-2*l;else{const d=h>l,u=(d?2*l-h:h)/an,f=Math.sign(s)*an*(1-Math.cos(u)),m=an*Math.sin(u);i=d?s-f:f,r=a+(d?c-m:m),o=Math.sign(s)*u}return{x:i+t*Math.cos(o),z:r-t*Math.sin(o),yaw:o}}function C0(n,e,t){const i=je(n-t,e),r=je(n+t,e);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const gi=3.35,ot=je(_n).z,Ur=_n+8.3,ti=je(Ur).z,To=Ur+.5+bn/2,La=-14.68,mo=n=>ot+(n?13.6:-6.211),In=-84,P0=36,k0=34,pt=n=>n.job==="collection"||zi(n)||n.job==="grain",Dn=n=>n.coupled?Sn+vt/2+(n.paired?vt:0):bn/2,bt=n=>({low:n.s-bn/2,high:n.s+Dn(n)});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="180",L0=0,qd=1,D0=2,Of=1,zf=2,Ii=3,Xi=0,yn=1,pi=2,rr=0,Ao=1,Sl=2,Kd=3,Yd=4,I0=5,Tr=100,U0=101,N0=102,F0=103,O0=104,z0=200,B0=201,G0=202,H0=203,El=204,Tl=205,V0=206,W0=207,X0=208,q0=209,K0=210,Y0=211,j0=212,J0=213,Z0=214,Al=0,Rl=1,Cl=2,Uo=3,Pl=4,kl=5,Ll=6,Dl=7,fc=0,$0=1,Q0=2,or=0,em=1,tm=2,nm=3,im=4,rm=5,om=6,sm=7,Bf=300,No=301,Fo=302,Il=303,Ul=304,pc=306,Nl=1e3,Pr=1001,Fl=1002,zn=1003,am=1004,ta=1005,xi=1006,wc=1007,kr=1008,Si=1009,Gf=1010,Hf=1011,Ps=1012,Hh=1013,Nr=1014,vi=1015,Xs=1016,Vh=1017,Wh=1018,ks=1020,Vf=35902,Wf=35899,Xf=1021,qf=1022,oi=1023,Ls=1026,Ds=1027,Xh=1028,qh=1029,Kf=1030,Kh=1031,Yh=1033,Da=33776,Ia=33777,Ua=33778,Na=33779,Ol=35840,zl=35841,Bl=35842,Gl=35843,Hl=36196,Vl=37492,Wl=37496,Xl=37808,ql=37809,Kl=37810,Yl=37811,jl=37812,Jl=37813,Zl=37814,$l=37815,Ql=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,oh=36492,sh=36494,ah=36495,ch=36283,lh=36284,hh=36285,dh=36286,cm=3200,lm=3201,jh=0,hm=1,nr="",Ln="srgb",Oo="srgb-linear",Za="linear",At="srgb",Yr=7680,jd=519,dm=512,um=513,fm=514,Yf=515,pm=516,mm=517,gm=518,xm=519,Jd=35044,Zd="300 es",_i=2e3,$a=2001;class Ko{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $d=1234567;const xs=Math.PI/180,Is=180/Math.PI;function Gr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Jh(n,e){return(n%e+e)%e}function vm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function _m(n,e,t){return n!==e?(t-n)/(e-n):0}function vs(n,e,t){return(1-t)*n+t*e}function ym(n,e,t,i){return vs(n,e,1-Math.exp(-t*i))}function bm(n,e=1){return e-Math.abs(Jh(n,e*2)-e)}function Mm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Em(n,e){return n+Math.random()*(e-n)}function Tm(n){return n*(.5-Math.random())}function Am(n){n!==void 0&&($d=n);let e=$d+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(n){return n*xs}function Cm(n){return n*Is}function Pm(n){return(n&n-1)===0&&n!==0}function km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dm(n,e,t,i,r){const o=Math.cos,a=Math.sin,s=o(t/2),l=a(t/2),c=o((e+i)/2),h=a((e+i)/2),d=o((e-i)/2),u=a((e-i)/2),f=o((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(s*h,l*d,l*u,s*c);break;case"YZY":n.set(l*u,s*h,l*d,s*c);break;case"ZXZ":n.set(l*d,l*u,s*h,s*c);break;case"XZX":n.set(s*h,l*m,l*f,s*c);break;case"YXY":n.set(l*f,s*h,l*m,s*c);break;case"ZYZ":n.set(l*m,l*f,s*h,s*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function go(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const si={DEG2RAD:xs,RAD2DEG:Is,generateUUID:Gr,clamp:ht,euclideanModulo:Jh,mapLinear:vm,inverseLerp:_m,lerp:vs,damp:ym,pingpong:bm,smoothstep:Mm,smootherstep:wm,randInt:Sm,randFloat:Em,randFloatSpread:Tm,seededRandom:Am,degToRad:Rm,radToDeg:Cm,isPowerOfTwo:Pm,ceilPowerOfTwo:km,floorPowerOfTwo:Lm,setQuaternionFromProperEuler:Dm,normalize:gn,denormalize:go};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,a,s){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3];const u=o[a+0],f=o[a+1],m=o[a+2],x=o[a+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(s===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-s;const p=l*u+c*f+h*m+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),A=Math.atan2(R,p*v);g=Math.sin(g*A)/R,s=Math.sin(s*A)/R}const _=s*v;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-s){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,a){const s=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=o[a],u=o[a+1],f=o[a+2],m=o[a+3];return e[t]=s*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-s*f,e[t+2]=c*m+h*f+s*u-l*d,e[t+3]=h*m-s*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,a=e._order,s=Math.cos,l=Math.sin,c=s(i/2),h=s(r/2),d=s(o/2),u=l(i/2),f=l(r/2),m=l(o/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],a=t[1],s=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+s+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(a-r)*f}else if(i>s&&i>d){const f=2*Math.sqrt(1+i-s-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(o+c)/f}else if(s>d){const f=2*Math.sqrt(1+s-i-d);this._w=(o-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-s);this._w=(a-r)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,a=e._w,s=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*s+r*c-o*l,this._y=r*h+a*l+o*s-i*c,this._z=o*h+a*c+i*l-r*s,this._w=a*h-i*s-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,a=this._w;let s=a*e._w+i*e._x+r*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;const l=1-s*s;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,s),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,a=e.y,s=e.z,l=e.w,c=2*(a*r-s*i),h=2*(s*t-o*r),d=2*(o*i-a*t);return this.x=t+l*c+a*d-s*h,this.y=i+l*h+s*c-o*d,this.z=r+l*d+o*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,a=t.x,s=t.y,l=t.z;return this.x=r*l-o*s,this.y=o*a-i*l,this.z=i*s-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sc=new B,Qd=new Hr;class at{constructor(e,t,i,r,o,a,s,l,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,l,c)}set(e,t,i,r,o,a,s,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],y=r[4],_=r[7],R=r[2],A=r[5],I=r[8];return o[0]=a*x+s*v+l*R,o[3]=a*g+s*y+l*A,o[6]=a*p+s*_+l*I,o[1]=c*x+h*v+d*R,o[4]=c*g+h*y+d*A,o[7]=c*p+h*_+d*I,o[2]=u*x+f*v+m*R,o[5]=u*g+f*y+m*A,o[8]=u*p+f*_+m*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*s*c-i*o*h+i*s*l+r*o*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=h*a-s*c,u=s*l-h*o,f=c*o-a*l,m=t*d+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(r*c-h*i)*x,e[2]=(s*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*o-s*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,a,s){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*s)+a+e,-r*c,r*l,-r*(-c*a+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ec=new at;function jf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Im(){const n=Qa("canvas");return n.style.display="block",n}const eu={};function Us(n){n in eu||(eu[n]=!0,console.warn(n))}function Um(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const tu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){const n={enabled:!0,workingColorSpace:Oo,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===At&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=Ro(r.r),r.g=Ro(r.g),r.b=Ro(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===nr?Za:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Us("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Us("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oo]:{primaries:e,whitePoint:i,transfer:Za,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:At,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const gt=Nm();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let jr;class Fm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{jr===void 0&&(jr=Qa("canvas")),jr.width=e.width,jr.height=e.height;const r=jr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=jr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Bi(o[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Om=0;class Zh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(Tc(r[a].image)):o.push(Tc(r[a]))}else o=Tc(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function Tc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zm=0;const Ac=new B;class fn extends Ko{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,i=Pr,r=Pr,o=xi,a=kr,s=oi,l=Si,c=fn.DEFAULT_ANISOTROPY,h=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Gr(),this.name="",this.source=new Zh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nl:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nl:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Bf;fn.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,R=(p+1)/2,A=(h+u)/4,I=(d+x)/4,k=(m+g)/4;return y>_&&y>R?y<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(y),r=A/i,o=I/i):_>R?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=A/r,o=k/r):R<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(R),i=I/o,r=k/o),this.set(i,r,o,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bm extends Ko{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new fn(r);this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fr extends Bm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Jf extends fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gm extends fn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vr{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(o,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}const r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),ia.subVectors(this.max,ts),Jr.subVectors(e.a,ts),Zr.subVectors(e.b,ts),$r.subVectors(e.c,ts),ji.subVectors(Zr,Jr),Ji.subVectors($r,Zr),pr.subVectors(Jr,$r);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-pr.z,pr.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,pr.z,0,-pr.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-pr.y,pr.x,0];return!Rc(t,Jr,Zr,$r,ia)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,Jr,Zr,$r,ia))?!1:(ra.crossVectors(ji,Ji),t=[ra.x,ra.y,ra.z],Rc(t,Jr,Zr,$r,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ri=[new B,new B,new B,new B,new B,new B,new B,new B],$n=new B,na=new Vr,Jr=new B,Zr=new B,$r=new B,ji=new B,Ji=new B,pr=new B,ts=new B,ia=new B,ra=new B,mr=new B;function Rc(n,e,t,i,r){for(let o=0,a=n.length-3;o<=a;o+=3){mr.fromArray(n,o);const s=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}const Hm=new Vr,ns=new B,Cc=new B;class qs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);const t=ns.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ns,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(Cc)),this.expandByPoint(ns.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ci=new B,Pc=new B,oa=new B,Zi=new B,kc=new B,sa=new B,Lc=new B;class Zf{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pc.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Pc);const o=e.distanceTo(t)*.5,a=-this.direction.dot(oa),s=Zi.dot(this.direction),l=-Zi.dot(oa),c=Zi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-s,u=a*s-l,m=o*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*s)+u*(a*d+u+2*l)+c}else u=o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*o+s)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(a*o+s)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=a>0?-o:o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Pc).addScaledVector(oa,u),f}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,o=e.radius*e.radius;if(r>o)return null;const a=Math.sqrt(o-r),s=i-a,l=i+a;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,a,s,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(s=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(s=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,o){kc.subVectors(t,e),sa.subVectors(i,e),Lc.crossVectors(kc,sa);let a=this.direction.dot(Lc),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Zi.subVectors(this.origin,e);const l=s*this.direction.dot(sa.crossVectors(Zi,sa));if(l<0)return null;const c=s*this.direction.dot(kc.cross(Zi));if(c<0||l+c>a)return null;const h=-s*Zi.dot(Lc);return h<0?null:this.at(h/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g)}set(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=o,p[5]=a,p[9]=s,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Qr.setFromMatrixColumn(e,0).length(),o=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),s=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const u=a*h,f=a*d,m=s*h,x=s*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-s*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*s,t[4]=m*s-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-s,t[2]=f*s-m,t[6]=x+u*s,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*s,t[4]=-a*d,t[8]=m+f*s,t[1]=f+m*s,t[5]=a*h,t[9]=x-u*s,t[2]=-a*c,t[6]=s,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=s*h,x=s*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=s*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=s*l,x=s*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-s*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=s*l,x=s*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=s*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Wm)}lookAt(e,t,i){const r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),$i.crossVectors(i,Pn),$i.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),$i.crossVectors(i,Pn)),$i.normalize(),aa.crossVectors(Pn,$i),r[0]=$i.x,r[4]=aa.x,r[8]=Pn.x,r[1]=$i.y,r[5]=aa.y,r[9]=Pn.y,r[2]=$i.z,r[6]=aa.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],_=i[11],R=i[15],A=r[0],I=r[4],k=r[8],S=r[12],M=r[1],L=r[5],U=r[9],X=r[13],Z=r[2],Y=r[6],Q=r[10],te=r[14],ee=r[3],xe=r[7],me=r[11],we=r[15];return o[0]=a*A+s*M+l*Z+c*ee,o[4]=a*I+s*L+l*Y+c*xe,o[8]=a*k+s*U+l*Q+c*me,o[12]=a*S+s*X+l*te+c*we,o[1]=h*A+d*M+u*Z+f*ee,o[5]=h*I+d*L+u*Y+f*xe,o[9]=h*k+d*U+u*Q+f*me,o[13]=h*S+d*X+u*te+f*we,o[2]=m*A+x*M+g*Z+p*ee,o[6]=m*I+x*L+g*Y+p*xe,o[10]=m*k+x*U+g*Q+p*me,o[14]=m*S+x*X+g*te+p*we,o[3]=v*A+y*M+_*Z+R*ee,o[7]=v*I+y*L+_*Y+R*xe,o[11]=v*k+y*U+_*Q+R*me,o[15]=v*S+y*X+_*te+R*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],a=e[1],s=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+o*l*d-r*c*d-o*s*u+i*c*u+r*s*f-i*l*f)+x*(+t*l*f-t*c*u+o*a*u-r*a*f+r*c*h-o*l*h)+g*(+t*c*d-t*s*f-o*a*d+i*a*f+o*s*h-i*c*h)+p*(-r*s*h-t*l*d+t*s*u+r*a*d-i*a*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=d*g*c-x*u*c+x*l*f-s*g*f-d*l*p+s*u*p,y=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,_=h*x*c-m*d*c+m*s*f-a*x*f-h*s*p+a*d*p,R=m*d*l-h*x*l-m*s*u+a*x*u+h*s*g-a*d*g,A=t*v+i*y+r*_+o*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return e[0]=v*I,e[1]=(x*u*o-d*g*o-x*r*f+i*g*f+d*r*p-i*u*p)*I,e[2]=(s*g*o-x*l*o+x*r*c-i*g*c-s*r*p+i*l*p)*I,e[3]=(d*l*o-s*u*o-d*r*c+i*u*c+s*r*f-i*l*f)*I,e[4]=y*I,e[5]=(h*g*o-m*u*o+m*r*f-t*g*f-h*r*p+t*u*p)*I,e[6]=(m*l*o-a*g*o-m*r*c+t*g*c+a*r*p-t*l*p)*I,e[7]=(a*u*o-h*l*o+h*r*c-t*u*c-a*r*f+t*l*f)*I,e[8]=_*I,e[9]=(m*d*o-h*x*o-m*i*f+t*x*f+h*i*p-t*d*p)*I,e[10]=(a*x*o-m*s*o+m*i*c-t*x*c-a*i*p+t*s*p)*I,e[11]=(h*s*o-a*d*o-h*i*c+t*d*c+a*i*f-t*s*f)*I,e[12]=R*I,e[13]=(h*x*r-m*d*r+m*i*u-t*x*u-h*i*g+t*d*g)*I,e[14]=(m*s*r-a*x*r-m*i*l+t*x*l+a*i*g-t*s*g)*I,e[15]=(a*d*r-h*s*r+h*i*l-t*d*l-a*i*u+t*s*u)*I,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,a=e.x,s=e.y,l=e.z,c=o*a,h=o*s;return this.set(c*a+i,c*s-r*l,c*l+r*s,0,c*s+r*l,h*s+i,h*l-r*a,0,c*l-r*s,h*l+r*a,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,a=t._y,s=t._z,l=t._w,c=o+o,h=a+a,d=s+s,u=o*c,f=o*h,m=o*d,x=a*h,g=a*d,p=s*d,v=l*c,y=l*h,_=l*d,R=i.x,A=i.y,I=i.z;return r[0]=(1-(x+p))*R,r[1]=(f+_)*R,r[2]=(m-y)*R,r[3]=0,r[4]=(f-_)*A,r[5]=(1-(u+p))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(m+y)*I,r[9]=(g-v)*I,r[10]=(1-(u+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=Qr.set(r[0],r[1],r[2]).length();const a=Qr.set(r[4],r[5],r[6]).length(),s=Qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);const c=1/o,h=1/a,d=1/s;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),i.x=o,i.y=a,i.z=s,this}makePerspective(e,t,i,r,o,a,s=_i,l=!1){const c=this.elements,h=2*o/(t-e),d=2*o/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(l)m=o/(a-o),x=a*o/(a-o);else if(s===_i)m=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(s===$a)m=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,a,s=_i,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r);let m,x;if(l)m=1/(a-o),x=a/(a-o);else if(s===_i)m=-2/(a-o),x=-(a+o)/(a-o);else if(s===$a)m=-1/(a-o),x=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qr=new B,Qn=new Ct,Vm=new B(0,0,0),Wm=new B(1,1,1),$i=new B,aa=new B,Pn=new B,iu=new Ct,ru=new Hr;class Zn{constructor(e=0,t=0,i=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],a=r[4],s=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class $h{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xm=0;const ou=new B,eo=new Hr,Pi=new Ct,ca=new B,is=new B,qm=new B,Km=new Hr,su=new B(1,0,0),au=new B(0,1,0),cu=new B(0,0,1),lu={type:"added"},Ym={type:"removed"},to={type:"childadded",child:null},Dc={type:"childremoved",child:null};class $t extends Ko{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const e=new B,t=new Zn,i=new Hr,r=new B(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ca.copy(e):ca.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(is,ca,this.up):Pi.lookAt(ca,is,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(Pi),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,qm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];r.animations.push(o(e.animations,l))}}if(t){const s=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(s){const l=[];for(const c in s){const h=s[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}$t.DEFAULT_UP=new B(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ei=new B,ki=new B,Ic=new B,Li=new B,no=new B,io=new B,hu=new B,Uc=new B,Nc=new B,Fc=new B,Oc=new Rt,zc=new Rt,Bc=new Rt;class ni{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){ei.subVectors(r,t),ki.subVectors(i,t),Ic.subVectors(e,t);const a=ei.dot(ei),s=ei.dot(ki),l=ei.dot(Ic),c=ki.dot(ki),h=ki.dot(Ic),d=a*c-s*s;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-s*h)*u,m=(a*h-s*l)*u;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,r,o,a,s,l){return this.getBarycoord(e,t,i,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(s,Li.z),l)}static getInterpolatedAttribute(e,t,i,r,o,a){return Oc.setScalar(0),zc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,i),Bc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Oc,o.x),a.addScaledVector(zc,o.y),a.addScaledVector(Bc,o.z),a}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),ki.subVectors(e,t),ei.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ei.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return ni.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let a,s;no.subVectors(r,i),io.subVectors(o,i),Uc.subVectors(e,i);const l=no.dot(Uc),c=io.dot(Uc);if(l<=0&&c<=0)return t.copy(i);Nc.subVectors(e,r);const h=no.dot(Nc),d=io.dot(Nc);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(no,a);Fc.subVectors(e,o);const f=no.dot(Fc),m=io.dot(Fc);if(m>=0&&f<=m)return t.copy(o);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(i).addScaledVector(io,s);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return hu.subVectors(o,r),s=(d-h)/(d-h+(f-m)),t.copy(r).addScaledVector(hu,s);const p=1/(g+x+u);return a=x*p,s=u*p,t.copy(i).addScaledVector(no,a).addScaledVector(io,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},la={h:0,s:0,l:0};function Gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Jh(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=Gc(a,o,e+1/3),this.g=Gc(a,o,e),this.b=Gc(a,o,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){const i=$f[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return gt.workingToColorSpace(ln.copy(this),e),Math.round(ht(ln.r*255,0,255))*65536+Math.round(ht(ln.g*255,0,255))*256+Math.round(ht(ln.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(ln.copy(this),t);const i=ln.r,r=ln.g,o=ln.b,a=Math.max(i,r,o),s=Math.min(i,r,o);let l,c;const h=(s+a)/2;if(s===a)l=0,c=0;else{const d=a-s;switch(c=h<=.5?d/(a+s):d/(2-a-s),a){case i:l=(r-o)/d+(r<o?6:0);break;case r:l=(o-i)/d+2;break;case o:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ln){gt.workingToColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,r=ln.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(la);const i=vs(Qi.h,la.h,t),r=vs(Qi.s,la.s,t),o=vs(Qi.l,la.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new lt;lt.NAMES=$f;let jm=0;class Yo extends Ko{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ao,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ao&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==Tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Uo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const a=[];for(const s in o){const l=o[s];delete l.metadata,a.push(l)}return a}if(t){const o=r(e.textures),a=r(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends Yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new B,ha=new Te;let Jm=0;class ci{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jd,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=go(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=go(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=go(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=go(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=go(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),i=gn(i,this.array),r=gn(r,this.array),o=gn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jd&&(e.usage=this.usage),e}}class Qf extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ep extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Et extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zm=0;const Xn=new Ct,Hc=new $t,ro=new B,kn=new Vr,rs=new Vr,tn=new B;class Mn extends Ko{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jf(e)?ep:Qf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new at().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const s=t[o];rs.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(kn.min,rs.min),kn.expandByPoint(tn),tn.addVectors(kn.max,rs.max),kn.expandByPoint(tn)):(kn.expandByPoint(rs.min),kn.expandByPoint(rs.max))}kn.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)tn.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(tn));if(t)for(let o=0,a=t.length;o<a;o++){const s=t[o],l=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)tn.fromBufferAttribute(s,c),l&&(ro.fromBufferAttribute(e,c),tn.add(ro)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),s=[],l=[];for(let k=0;k<i.count;k++)s[k]=new B,l[k]=new B;const c=new B,h=new B,d=new B,u=new Te,f=new Te,m=new Te,x=new B,g=new B;function p(k,S,M){c.fromBufferAttribute(i,k),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),u.fromBufferAttribute(o,k),f.fromBufferAttribute(o,S),m.fromBufferAttribute(o,M),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),s[k].add(x),s[S].add(x),s[M].add(x),l[k].add(g),l[S].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let k=0,S=v.length;k<S;++k){const M=v[k],L=M.start,U=M.count;for(let X=L,Z=L+U;X<Z;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const y=new B,_=new B,R=new B,A=new B;function I(k){R.fromBufferAttribute(r,k),A.copy(R);const S=s[k];y.copy(S),y.sub(R.multiplyScalar(R.dot(S))).normalize(),_.crossVectors(A,S);const L=_.dot(l[k])<0?-1:1;a.setXYZW(k,y.x,y.y,y.z,L)}for(let k=0,S=v.length;k<S;++k){const M=v[k],L=M.start,U=M.count;for(let X=L,Z=L+U;X<Z;X+=3)I(e.getX(X+0)),I(e.getX(X+1)),I(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new B,o=new B,a=new B,s=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,o),d.subVectors(r,o),h.cross(d),s.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),s.add(h),l.add(h),c.add(h),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,o),d.subVectors(r,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(s,l){const c=s.array,h=s.itemSize,d=s.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){s.isInterleavedBufferAttribute?f=l[x]*s.data.stride+s.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new ci(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mn,i=this.index.array,r=this.attributes;for(const s in r){const l=r[s],c=e(l,i);t.setAttribute(s,c)}const o=this.morphAttributes;for(const s in o){const l=[],c=o[s];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let s=0,l=a.length;s<l;s++){const c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const du=new Ct,gr=new Zf,da=new qs,uu=new B,ua=new B,fa=new B,pa=new B,Vc=new B,ma=new B,fu=new B,ga=new B;class Dt extends $t{constructor(e=new Mn,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(o&&s){ma.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=s[l],d=o[l];h!==0&&(Vc.fromBufferAttribute(d,e),a?ma.addScaledVector(Vc,h):ma.addScaledVector(Vc.sub(t),h))}t.add(ma)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(o),gr.copy(e.ray).recast(e.near),!(da.containsPoint(gr.origin)===!1&&(gr.intersectSphere(da,uu)===null||gr.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(du.copy(o).invert(),gr.copy(e.ray).applyMatrix4(du),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,i){let r;const o=this.geometry,a=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(s.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,R=y;_<R;_+=3){const A=s.getX(_),I=s.getX(_+1),k=s.getX(_+2);r=xa(this,p,e,i,c,h,d,A,I,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(s.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=s.getX(g),y=s.getX(g+1),_=s.getX(g+2);r=xa(this,a,e,i,c,h,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,R=y;_<R;_+=3){const A=_,I=_+1,k=_+2;r=xa(this,p,e,i,c,h,d,A,I,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=g,y=g+1,_=g+2;r=xa(this,a,e,i,c,h,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function $m(n,e,t,i,r,o,a,s){let l;if(e.side===yn?l=i.intersectTriangle(a,o,r,!0,s):l=i.intersectTriangle(r,o,a,e.side===Xi,s),l===null)return null;ga.copy(s),ga.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:n}}function xa(n,e,t,i,r,o,a,s,l,c){n.getVertexPosition(s,ua),n.getVertexPosition(l,fa),n.getVertexPosition(c,pa);const h=$m(n,e,t,i,ua,fa,pa,fu);if(h){const d=new B;ni.getBarycoord(fu,ua,fa,pa,d),r&&(h.uv=ni.getInterpolatedAttribute(r,s,l,c,d,new Te)),o&&(h.uv1=ni.getInterpolatedAttribute(o,s,l,c,d,new Te)),a&&(h.normal=ni.getInterpolatedAttribute(a,s,l,c,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:s,b:l,c,normal:new B,materialIndex:0};ni.getNormal(ua,fa,pa,u.normal),h.face=u,h.barycoord=d}return h}class Yi extends Mn{constructor(e=1,t=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};const s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,o,0),m("z","y","x",1,-1,i,t,-e,a,o,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,o,4),m("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(d,2));function m(x,g,p,v,y,_,R,A,I,k,S){const M=_/I,L=R/k,U=_/2,X=R/2,Z=A/2,Y=I+1,Q=k+1;let te=0,ee=0;const xe=new B;for(let me=0;me<Q;me++){const we=me*L-X;for(let De=0;De<Y;De++){const Pe=De*M-U;xe[x]=Pe*v,xe[g]=we*y,xe[p]=Z,c.push(xe.x,xe.y,xe.z),xe[x]=0,xe[g]=0,xe[p]=A>0?1:-1,h.push(xe.x,xe.y,xe.z),d.push(De/I),d.push(1-me/k),te+=1}}for(let me=0;me<k;me++)for(let we=0;we<I;we++){const De=u+we+Y*me,Pe=u+we+Y*(me+1),ae=u+(we+1)+Y*(me+1),_e=u+(we+1)+Y*me;l.push(De,Pe,_e),l.push(Pe,ae,_e),ee+=6}s.addGroup(f,ee,S),f+=ee,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=zo(n[t]);for(const r in i)e[r]=i[r]}return e}function Qm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const e1={clone:zo,merge:xn};var t1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends Yo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t1,this.fragmentShader=n1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class np extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const er=new B,pu=new Te,mu=new Te;class En extends np{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,i,r,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oo=-90,so=1;class i1 extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new En(oo,so,e,t);r.layers=this.layers,this.add(r);const o=new En(oo,so,e,t);o.layers=this.layers,this.add(o);const a=new En(oo,so,e,t);a.layers=this.layers,this.add(a);const s=new En(oo,so,e,t);s.layers=this.layers,this.add(s);const l=new En(oo,so,e,t);l.layers=this.layers,this.add(l);const c=new En(oo,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,a,s,l]=t;for(const c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,s,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ip extends fn{constructor(e=[],t=No,i,r,o,a,s,l,c,h){super(e,t,i,r,o,a,s,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class r1 extends Fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ip(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yi(5,5,5),o=new qi({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:rr});o.uniforms.tEquirect.value=t;const a=new Dt(r,o),s=t.minFilter;return t.minFilter===kr&&(t.minFilter=xi),new i1(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(o)}}class yi extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o1={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,a=null;const s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Qh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=t}clone(){return new Qh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rp extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class s1 extends fn{constructor(e=null,t=1,i=1,r,o,a,s,l,c=zn,h=zn,d,u){super(null,a,s,l,c,h,r,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gu extends ci{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ao=new Ct,xu=new Ct,va=[],vu=new Vr,a1=new Ct,os=new Dt,ss=new qs;class ed extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,a1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),vu.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(vu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ao),ss.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(i),e.ray.intersectsSphere(ss)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,ao),xu.multiplyMatrices(i,ao),os.matrixWorld=xu,os.raycast(e,va);for(let a=0,s=va.length;a<s;a++){const l=va[a];l.instanceId=o,l.object=this,t.push(l)}va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new s1(new Float32Array(r*this.count),r,this.count,Xh,vi));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const s=this.geometry.morphTargetsRelative?1:1-a,l=r*e;o[l]=s,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xc=new B,c1=new B,l1=new at;class Mr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Xc.subVectors(i,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Xc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||l1.getNormalMatrix(e),r=this.coplanarPoint(Xc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new qs,h1=new Te(.5,.5),_a=new B;class td{constructor(e=new Mr,t=new Mr,i=new Mr,r=new Mr,o=new Mr,a=new Mr){this.planes=[e,t,i,r,o,a]}set(e,t,i,r,o,a){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(o),s[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const r=this.planes,o=e.elements,a=o[0],s=o[1],l=o[2],c=o[3],h=o[4],d=o[5],u=o[6],f=o[7],m=o[8],x=o[9],g=o[10],p=o[11],v=o[12],y=o[13],_=o[14],R=o[15];if(r[0].setComponents(c-a,f-h,p-m,R-v).normalize(),r[1].setComponents(c+a,f+h,p+m,R+v).normalize(),r[2].setComponents(c+s,f+d,p+x,R+y).normalize(),r[3].setComponents(c-s,f-d,p-x,R-y).normalize(),i)r[4].setComponents(l,u,g,_).normalize(),r[5].setComponents(c-l,f-u,p-g,R-_).normalize();else if(r[4].setComponents(c-l,f-u,p-g,R-_).normalize(),t===_i)r[5].setComponents(c+l,f+u,p+g,R+_).normalize();else if(t===$a)r[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);const t=h1.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(_a.x=r.normal.x>0?e.max.x:e.min.x,_a.y=r.normal.y>0?e.max.y:e.min.y,_a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class d1 extends fn{constructor(e,t,i,r,o,a,s,l,c){super(e,t,i,r,o,a,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class op extends fn{constructor(e,t,i=Nr,r,o,a,s=zn,l=zn,c,h=Ls,d=1){if(h!==Ls&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,o,a,s,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class sp extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wr extends Mn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],a=[],s=[],l=[],c=new B,h=new Te;a.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Or extends Mn{constructor(e=1,t=1,i=1,r=32,o=1,a=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:l};const c=this;r=Math.floor(r),o=Math.floor(o);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=i/2;let p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function v(){const _=new B,R=new B;let A=0;const I=(t-e)/i;for(let k=0;k<=o;k++){const S=[],M=k/o,L=M*(t-e)+e;for(let U=0;U<=r;U++){const X=U/r,Z=X*l+s,Y=Math.sin(Z),Q=Math.cos(Z);R.x=L*Y,R.y=-M*i+g,R.z=L*Q,d.push(R.x,R.y,R.z),_.set(Y,I,Q).normalize(),u.push(_.x,_.y,_.z),f.push(X,1-M),S.push(m++)}x.push(S)}for(let k=0;k<r;k++)for(let S=0;S<o;S++){const M=x[S][k],L=x[S+1][k],U=x[S+1][k+1],X=x[S][k+1];(e>0||S!==0)&&(h.push(M,L,X),A+=3),(t>0||S!==o-1)&&(h.push(L,U,X),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){const R=m,A=new Te,I=new B;let k=0;const S=_===!0?e:t,M=_===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const L=m;for(let U=0;U<=r;U++){const Z=U/r*l+s,Y=Math.cos(Z),Q=Math.sin(Z);I.x=S*Q,I.y=g*M,I.z=S*Y,d.push(I.x,I.y,I.z),u.push(0,M,0),A.x=Y*.5+.5,A.y=Q*.5*M+.5,f.push(A.x,A.y),m++}for(let U=0;U<r;U++){const X=R+U,Z=L+U;_===!0?h.push(Z,Z+1,X):h.push(Z+1,Z,X),k+=3}c.addGroup(p,k,_===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nd extends Mn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const o=[],a=[];s(r),c(i),h(),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(o.slice(),3)),this.setAttribute("uv",new Et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function s(v){const y=new B,_=new B,R=new B;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],_),f(t[A+2],R),l(y,_,R,v)}function l(v,y,_,R){const A=R+1,I=[];for(let k=0;k<=A;k++){I[k]=[];const S=v.clone().lerp(_,k/A),M=y.clone().lerp(_,k/A),L=A-k;for(let U=0;U<=L;U++)U===0&&k===A?I[k][U]=S:I[k][U]=S.clone().lerp(M,U/L)}for(let k=0;k<A;k++)for(let S=0;S<2*(A-k)-1;S++){const M=Math.floor(S/2);S%2===0?(u(I[k][M+1]),u(I[k+1][M]),u(I[k][M])):(u(I[k][M+1]),u(I[k+1][M+1]),u(I[k+1][M]))}}function c(v){const y=new B;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(v),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function h(){const v=new B;for(let y=0;y<o.length;y+=3){v.x=o[y+0],v.y=o[y+1],v.z=o[y+2];const _=g(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;a.push(_,1-R)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const y=a[v+0],_=a[v+2],R=a[v+4],A=Math.max(y,_,R),I=Math.min(y,_,R);A>.9&&I<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){o.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){const v=new B,y=new B,_=new B,R=new B,A=new Te,I=new Te,k=new Te;for(let S=0,M=0;S<o.length;S+=9,M+=6){v.set(o[S+0],o[S+1],o[S+2]),y.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),A.set(a[M+0],a[M+1]),I.set(a[M+2],a[M+3]),k.set(a[M+4],a[M+5]),R.copy(v).add(y).add(_).divideScalar(3);const L=g(R);x(A,M+0,v,L),x(I,M+2,y,L),x(k,M+4,_,L)}}function x(v,y,_,R){R<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nd(e.vertices,e.indices,e.radius,e.details)}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let s=0,l=o-1,c;for(;s<=l;)if(r=Math.floor(s+(l-s)/2),c=i[r]-a,c<0)s=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(o-1);const h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const a=this.getPoint(r),s=this.getPoint(o),l=t||(a.isVector2?new Te:new B);return l.copy(s).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],o=[],a=[],s=new B,l=new Ct;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new B)}o[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],s),a[0].crossVectors(r[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();const m=Math.acos(ht(r[f-1].dot(r[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(s,m))}a[f].crossVectors(r[f],o[f])}if(t===!0){let f=Math.acos(ht(o[0].dot(o[e]),-1,1));f/=e,r[0].dot(s.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class id extends Ti{constructor(e=0,t=0,i=1,r=1,o=0,a=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new Te){const i=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);const s=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class u1 extends id{constructor(e,t,i,r,o,a){super(e,t,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function rd(){let n=0,e=0,t=0,i=0;function r(o,a,s,l){n=o,e=s,t=-3*o+3*a-2*s-l,i=2*o-2*a+s+l}return{initCatmullRom:function(o,a,s,l,c){r(a,s,c*(s-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,s,l,c,h,d){let u=(a-o)/c-(s-o)/(c+h)+(s-a)/h,f=(s-a)/h-(l-a)/(h+d)+(l-s)/d;u*=h,f*=h,r(a,s,u,f)},calc:function(o){const a=o*o,s=a*o;return n+e*o+t*a+i*s}}}const ya=new B,qc=new rd,Kc=new rd,Yc=new rd;class f1 extends Ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,o=r.length,a=(o-(this.closed?0:1))*e;let s=Math.floor(a),l=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/o)+1)*o:l===0&&s===o-1&&(s=o-2,l=1);let c,h;this.closed||s>0?c=r[(s-1)%o]:(ya.subVectors(r[0],r[1]).add(r[0]),c=ya);const d=r[s%o],u=r[(s+1)%o];if(this.closed||s+2<o?h=r[(s+2)%o]:(ya.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),qc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),Kc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),Yc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Yc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(qc.calc(l),Kc.calc(l),Yc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _u(n,e,t,i,r){const o=(i-e)*.5,a=(r-t)*.5,s=n*n,l=n*s;return(2*t-2*i+o+a)*l+(-3*t+3*i-2*o-a)*s+o*n+t}function p1(n,e){const t=1-n;return t*t*e}function m1(n,e){return 2*(1-n)*n*e}function g1(n,e){return n*n*e}function _s(n,e,t,i){return p1(n,e)+m1(n,t)+g1(n,i)}function x1(n,e){const t=1-n;return t*t*t*e}function v1(n,e){const t=1-n;return 3*t*t*n*e}function _1(n,e){return 3*(1-n)*n*n*e}function y1(n,e){return n*n*n*e}function ys(n,e,t,i,r){return x1(n,e)+v1(n,t)+_1(n,i)+y1(n,r)}class ap extends Ti{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(ys(e,r.x,o.x,a.x,s.x),ys(e,r.y,o.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class b1 extends Ti{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(ys(e,r.x,o.x,a.x,s.x),ys(e,r.y,o.y,a.y,s.y),ys(e,r.z,o.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cp extends Ti{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class M1 extends Ti{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lp extends Ti{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(_s(e,r.x,o.x,a.x),_s(e,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hp extends Ti{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(_s(e,r.x,o.x,a.x),_s(e,r.y,o.y,a.y),_s(e,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dp extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const i=t,r=this.points,o=(r.length-1)*e,a=Math.floor(o),s=o-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(_u(s,l.x,c.x,h.x,d.x),_u(s,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Te().fromArray(r))}return this}}var uh=Object.freeze({__proto__:null,ArcCurve:u1,CatmullRomCurve3:f1,CubicBezierCurve:ap,CubicBezierCurve3:b1,EllipseCurve:id,LineCurve:cp,LineCurve3:M1,QuadraticBezierCurve:lp,QuadraticBezierCurve3:hp,SplineCurve:dp});class w1 extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const a=r[o]-i,s=this.curves[o],l=s.getLength(),c=l===0?0:1-a/l;return s.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const a=o[r],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(s);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new uh[r.type]().fromJSON(r))}return this}}class yu extends w1{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new cp(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const o=new lp(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,a){const s=new ap(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(o,a));return this.curves.push(s),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new dp(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,a){const s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,r,o,a),this}absarc(e,t,i,r,o,a){return this.absellipse(e,t,i,i,r,o,a),this}ellipse(e,t,i,r,o,a,s,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,o,a,s,l),this}absellipse(e,t,i,r,o,a,s,l){const c=new id(e,t,i,r,o,a,s,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mc extends yu{constructor(e){super(e),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new yu().fromJSON(r))}return this}}function S1(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let o=up(n,0,r,t,!0);const a=[];if(!o||o.next===o.prev)return a;let s,l,c;if(i&&(o=C1(n,e,o,t)),n.length>80*t){s=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){const f=n[u],m=n[u+1];f<s&&(s=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-s,d-l),c=c!==0?32767/c:0}return Ns(o,a,t,s,l,c,0),a}function up(n,e,t,i,r){let o;if(r===B1(n,e,t,i)>0)for(let a=e;a<t;a+=i)o=bu(a/i|0,n[a],n[a+1],o);else for(let a=t-i;a>=e;a-=i)o=bu(a/i|0,n[a],n[a+1],o);return o&&Bo(o,o.next)&&(Os(o),o=o.next),o}function zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bo(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ns(n,e,t,i,r,o,a){if(!n)return;!a&&o&&I1(n,i,r,o);let s=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(o?T1(n,i,r,o):E1(n)){e.push(l.i,n.i,c.i),Os(n),n=c.next,s=c.next;continue}if(n=c,n===s){a?a===1?(n=A1(zr(n),e),Ns(n,e,t,i,r,o,2)):a===2&&R1(n,e,t,i,r,o):Ns(zr(n),e,t,i,r,o,1);break}}}function E1(n){const e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;const r=e.x,o=t.x,a=i.x,s=e.y,l=t.y,c=i.y,h=Math.min(r,o,a),d=Math.min(s,l,c),u=Math.max(r,o,a),f=Math.max(s,l,c);let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ds(r,s,o,l,a,c,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T1(n,e,t,i){const r=n.prev,o=n,a=n.next;if(Gt(r,o,a)>=0)return!1;const s=r.x,l=o.x,c=a.x,h=r.y,d=o.y,u=a.y,f=Math.min(s,l,c),m=Math.min(h,d,u),x=Math.max(s,l,c),g=Math.max(h,d,u),p=fh(f,m,e,t,i),v=fh(x,g,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ds(s,h,l,d,c,u,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ds(s,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ds(s,h,l,d,c,u,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ds(s,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function A1(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Bo(i,r)&&pp(i,t,t.next,r)&&Fs(i,r)&&Fs(r,i)&&(e.push(i.i,t.i,r.i),Os(t),Os(t.next),t=n=r),t=t.next}while(t!==n);return zr(t)}function R1(n,e,t,i,r,o){let a=n;do{let s=a.next.next;for(;s!==a.prev;){if(a.i!==s.i&&F1(a,s)){let l=mp(a,s);a=zr(a,a.next),l=zr(l,l.next),Ns(a,e,t,i,r,o,0),Ns(l,e,t,i,r,o,0);return}s=s.next}a=a.next}while(a!==n)}function C1(n,e,t,i){const r=[];for(let o=0,a=e.length;o<a;o++){const s=e[o]*i,l=o<a-1?e[o+1]*i:n.length,c=up(n,s,l,i,!1);c===c.next&&(c.steiner=!0),r.push(N1(c))}r.sort(P1);for(let o=0;o<r.length;o++)t=k1(r[o],t);return t}function P1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function k1(n,e){const t=L1(n,e);if(!t)return e;const i=mp(t,n);return zr(i,i.next),zr(t,t.next)}function L1(n,e){let t=e;const i=n.x,r=n.y;let o=-1/0,a;if(Bo(n,t))return t;do{if(Bo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>o&&(o=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const s=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&fp(r<c?i:o,r,l,c,r<c?o:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Fs(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&D1(a,t)))&&(a=t,h=d)}t=t.next}while(t!==s);return a}function D1(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function I1(n,e,t,i){let r=n;do r.z===0&&(r.z=fh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,U1(r)}function U1(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let a=i,s=0;for(let c=0;c<t&&(s++,a=a.nextZ,!!a);c++);let l=t;for(;s>0||l>0&&a;)s!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,s--):(r=a,a=a.nextZ,l--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=a}o.nextZ=null,t*=2}while(e>1);return n}function fh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function N1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fp(n,e,t,i,r,o,a,s){return(r-a)*(e-s)>=(n-a)*(o-s)&&(n-a)*(i-s)>=(t-a)*(e-s)&&(t-a)*(o-s)>=(r-a)*(i-s)}function ds(n,e,t,i,r,o,a,s){return!(n===a&&e===s)&&fp(n,e,t,i,r,o,a,s)}function F1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!O1(n,e)&&(Fs(n,e)&&Fs(e,n)&&z1(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Bo(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bo(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){const r=Ma(Gt(n,e,t)),o=Ma(Gt(n,e,i)),a=Ma(Gt(t,i,n)),s=Ma(Gt(t,i,e));return!!(r!==o&&a!==s||r===0&&ba(n,t,e)||o===0&&ba(n,i,e)||a===0&&ba(t,n,i)||s===0&&ba(t,e,i))}function ba(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ma(n){return n>0?1:n<0?-1:0}function O1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fs(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function z1(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mp(n,e){const t=ph(n.i,n.x,n.y),i=ph(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function bu(n,e,t,i){const r=ph(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Os(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ph(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B1(n,e,t,i){let r=0;for(let o=e,a=t-i;o<t;o+=i)r+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return r}class G1{static triangulate(e,t,i=2){return S1(e,t,i)}}class Mo{static area(e){const t=e.length;let i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return Mo.area(e)<0}static triangulateShape(e,t){const i=[],r=[],o=[];Mu(e),wu(i,e);let a=e.length;t.forEach(Mu);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,wu(i,t[l]);const s=G1.triangulate(i,r);for(let l=0;l<s.length;l+=3)o.push(s.slice(l,l+3));return o}}function Mu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ks extends Mn{constructor(e=new mc([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],o=[];for(let s=0,l=e.length;s<l;s++){const c=e[s];a(c)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(o,2)),this.computeVertexNormals();function a(s){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:H1;let y,_=!1,R,A,I,k;p&&(y=p.getSpacedPoints(h),_=!0,u=!1,R=p.computeFrenetFrames(h,!1),A=new B,I=new B,k=new B),u||(g=0,f=0,m=0,x=0);const S=s.extractPoints(c);let M=S.shape;const L=S.holes;if(!Mo.isClockWise(M)){M=M.reverse();for(let $=0,q=L.length;$<q;$++){const P=L[$];Mo.isClockWise(P)&&(L[$]=P.reverse())}}function X($){const P=10000000000000001e-36;let E=$[0];for(let F=1;F<=$.length;F++){const z=F%$.length,H=$[z],re=H.x-E.x,de=H.y-E.y,w=re*re+de*de,b=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(E.x),Math.abs(E.y)),V=P*b*b;if(w<=V){$.splice(z,1),F--;continue}E=H}}X(M),L.forEach(X);const Z=L.length,Y=M;for(let $=0;$<Z;$++){const q=L[$];M=M.concat(q)}function Q($,q,P){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(q,P)}const te=M.length;function ee($,q,P){let E,F,z;const H=$.x-q.x,re=$.y-q.y,de=P.x-$.x,w=P.y-$.y,b=H*H+re*re,V=H*w-re*de;if(Math.abs(V)>Number.EPSILON){const J=Math.sqrt(b),fe=Math.sqrt(de*de+w*w),he=q.x-re/J,Ke=q.y+H/J,Ae=P.x-w/fe,Ve=P.y+de/fe,We=((Ae-he)*w-(Ve-Ke)*de)/(H*w-re*de);E=he+H*We-$.x,F=Ke+re*We-$.y;const ye=E*E+F*F;if(ye<=2)return new Te(E,F);z=Math.sqrt(ye/2)}else{let J=!1;H>Number.EPSILON?de>Number.EPSILON&&(J=!0):H<-Number.EPSILON?de<-Number.EPSILON&&(J=!0):Math.sign(re)===Math.sign(w)&&(J=!0),J?(E=-re,F=H,z=Math.sqrt(b)):(E=H,F=re,z=Math.sqrt(b/2))}return new Te(E/z,F/z)}const xe=[];for(let $=0,q=Y.length,P=q-1,E=$+1;$<q;$++,P++,E++)P===q&&(P=0),E===q&&(E=0),xe[$]=ee(Y[$],Y[P],Y[E]);const me=[];let we,De=xe.concat();for(let $=0,q=Z;$<q;$++){const P=L[$];we=[];for(let E=0,F=P.length,z=F-1,H=E+1;E<F;E++,z++,H++)z===F&&(z=0),H===F&&(H=0),we[E]=ee(P[E],P[z],P[H]);me.push(we),De=De.concat(we)}let Pe;if(g===0)Pe=Mo.triangulateShape(Y,L);else{const $=[],q=[];for(let P=0;P<g;P++){const E=P/g,F=f*Math.cos(E*Math.PI/2),z=m*Math.sin(E*Math.PI/2)+x;for(let H=0,re=Y.length;H<re;H++){const de=Q(Y[H],xe[H],z);oe(de.x,de.y,-F),E===0&&$.push(de)}for(let H=0,re=Z;H<re;H++){const de=L[H];we=me[H];const w=[];for(let b=0,V=de.length;b<V;b++){const J=Q(de[b],we[b],z);oe(J.x,J.y,-F),E===0&&w.push(J)}E===0&&q.push(w)}}Pe=Mo.triangulateShape($,q)}const ae=Pe.length,_e=m+x;for(let $=0;$<te;$++){const q=u?Q(M[$],De[$],_e):M[$];_?(I.copy(R.normals[0]).multiplyScalar(q.x),A.copy(R.binormals[0]).multiplyScalar(q.y),k.copy(y[0]).add(I).add(A),oe(k.x,k.y,k.z)):oe(q.x,q.y,0)}for(let $=1;$<=h;$++)for(let q=0;q<te;q++){const P=u?Q(M[q],De[q],_e):M[q];_?(I.copy(R.normals[$]).multiplyScalar(P.x),A.copy(R.binormals[$]).multiplyScalar(P.y),k.copy(y[$]).add(I).add(A),oe(k.x,k.y,k.z)):oe(P.x,P.y,d/h*$)}for(let $=g-1;$>=0;$--){const q=$/g,P=f*Math.cos(q*Math.PI/2),E=m*Math.sin(q*Math.PI/2)+x;for(let F=0,z=Y.length;F<z;F++){const H=Q(Y[F],xe[F],E);oe(H.x,H.y,d+P)}for(let F=0,z=L.length;F<z;F++){const H=L[F];we=me[F];for(let re=0,de=H.length;re<de;re++){const w=Q(H[re],we[re],E);_?oe(w.x,w.y+y[h-1].y,y[h-1].x+P):oe(w.x,w.y,d+P)}}}N(),O();function N(){const $=r.length/3;if(u){let q=0,P=te*q;for(let E=0;E<ae;E++){const F=Pe[E];D(F[2]+P,F[1]+P,F[0]+P)}q=h+g*2,P=te*q;for(let E=0;E<ae;E++){const F=Pe[E];D(F[0]+P,F[1]+P,F[2]+P)}}else{for(let q=0;q<ae;q++){const P=Pe[q];D(P[2],P[1],P[0])}for(let q=0;q<ae;q++){const P=Pe[q];D(P[0]+te*h,P[1]+te*h,P[2]+te*h)}}i.addGroup($,r.length/3-$,0)}function O(){const $=r.length/3;let q=0;j(Y,q),q+=Y.length;for(let P=0,E=L.length;P<E;P++){const F=L[P];j(F,q),q+=F.length}i.addGroup($,r.length/3-$,1)}function j($,q){let P=$.length;for(;--P>=0;){const E=P;let F=P-1;F<0&&(F=$.length-1);for(let z=0,H=h+g*2;z<H;z++){const re=te*z,de=te*(z+1),w=q+E+re,b=q+F+re,V=q+F+de,J=q+E+de;ie(w,b,V,J)}}}function oe($,q,P){l.push($),l.push(q),l.push(P)}function D($,q,P){le($),le(q),le(P);const E=r.length/3,F=v.generateTopUV(i,r,E-3,E-2,E-1);C(F[0]),C(F[1]),C(F[2])}function ie($,q,P,E){le($),le(q),le(E),le(q),le(P),le(E);const F=r.length/3,z=v.generateSideWallUV(i,r,F-6,F-3,F-2,F-1);C(z[0]),C(z[1]),C(z[3]),C(z[1]),C(z[2]),C(z[3])}function le($){r.push(l[$*3+0]),r.push(l[$*3+1]),r.push(l[$*3+2])}function C($){o.push($.x),o.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return V1(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,a=e.shapes.length;o<a;o++){const s=t[e.shapes[o]];i.push(s)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new uh[r.type]().fromJSON(r)),new Ks(i,e.options)}}const H1={generateTopUV:function(n,e,t,i,r){const o=e[t*3],a=e[t*3+1],s=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new Te(o,a),new Te(s,l),new Te(c,h)]},generateSideWallUV:function(n,e,t,i,r,o){const a=e[t*3],s=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(s-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(u,1-m),new Te(x,1-p)]:[new Te(s,1-l),new Te(h,1-d),new Te(f,1-m),new Te(g,1-p)]}};function V1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class od extends nd{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new od(e.radius,e.detail)}}class Ys extends Mn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,a=t/2,s=Math.floor(i),l=Math.floor(r),c=s+1,h=l+1,d=e/s,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let y=0;y<c;y++){const _=y*d-o;m.push(_,-v,0),x.push(0,0,1),g.push(y/s),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<s;v++){const y=v+c*p,_=v+c*(p+1),R=v+1+c*(p+1),A=v+1+c*p;f.push(y,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class sd extends Mn{constructor(e=.5,t=1,i=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const s=[],l=[],c=[],h=[];let d=e;const u=(t-e)/r,f=new B,m=new Te;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const p=o+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<r;x++){const g=x*(i+1);for(let p=0;p<i;p++){const v=p+g,y=v,_=v+i+1,R=v+i+2,A=v+1;s.push(y,_,A),s.push(_,R,A)}}this.setIndex(s),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sd(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ad extends Mn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+s,Math.PI);let c=0;const h=[],d=new B,u=new B,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const v=[],y=p/i;let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const A=R/t;d.x=-e*Math.cos(r+A*o)*Math.sin(a+y*s),d.y=e*Math.cos(a+y*s),d.z=e*Math.sin(r+A*o)*Math.sin(a+y*s),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(A+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const y=h[p][v+1],_=h[p][v],R=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(y,_,A),(p!==i-1||l<Math.PI)&&f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ad(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cd extends Mn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const a=[],s=[],l=[],c=[],h=new B,d=new B,u=new B;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){const x=m/r*o,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),s.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){const x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,v=(r+1)*f+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class W1 extends Yo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new lt(16777215),this.specular=new lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jo extends Yo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class X1 extends Yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q1 extends Yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ld extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class K1 extends ld{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jc=new Ct,Su=new B,Eu=new B;class gp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new td,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Su.setFromMatrixPosition(e.matrixWorld),t.position.copy(Su),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Tu=new Ct,as=new B,Jc=new B;class Y1 extends gp{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),as.setFromMatrixPosition(e.matrixWorld),i.position.copy(as),Jc.copy(i.position),Jc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Jc),i.updateMatrixWorld(),r.makeTranslation(-as.x,-as.y,-as.z),Tu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu,i.coordinateSystem,i.reversedDepth)}}class hd extends ld{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Y1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xp extends np{constructor(e=-1,t=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,a=i+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class j1 extends gp{constructor(){super(new xp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class J1 extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new j1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Z1 extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Au=new Ct;class vp{constructor(e,t,i=0,r=1/0){this.ray=new Zf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new $h,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Au.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(e,t=!0,i=[]){return mh(e,this,i,t),i.sort(Ru),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)mh(e[r],this,i,t);return i.sort(Ru),i}}function Ru(n,e){return n.distance-e.distance}function mh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let a=0,s=o.length;a<s;a++)mh(o[a],e,t,!0)}}function Cu(n,e,t,i){const r=$1(i);switch(t){case Xf:return n*e;case Xh:return n*e/r.components*r.byteLength;case qh:return n*e/r.components*r.byteLength;case Kf:return n*e*2/r.components*r.byteLength;case Kh:return n*e*2/r.components*r.byteLength;case qf:return n*e*3/r.components*r.byteLength;case oi:return n*e*4/r.components*r.byteLength;case Yh:return n*e*4/r.components*r.byteLength;case Da:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(n,16)*Math.max(e,8)/4;case Ol:case Bl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oh:case sh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ch:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hh:case dh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $1(n){switch(n){case Si:case Gf:return{byteLength:1,components:1};case Ps:case Hf:case Xs:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case Nr:case Hh:case vi:return{byteLength:4,components:1};case Vf:case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _p(){let n=null,e=!1,t=null,i=null;function r(o,a){t(o,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Q1(n){const e=new WeakMap;function t(s,l){const c=s.array,h=s.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),s.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:r,remove:o,update:a}}var eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,$g=`struct PhysicalMaterial {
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
}`,Qg=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,Gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e2=`uniform sampler2D t2D;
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,s2=`#if DEPTH_PACKING == 3200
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
}`,a2=`#define DISTANCE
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
}`,c2=`#define DISTANCE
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`uniform float scale;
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
}`,u2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#define LAMBERT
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,_2=`#define NORMAL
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
}`,y2=`#define NORMAL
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
}`,b2=`#define PHONG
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
}`,M2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
}`,E2=`#define TOON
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
}`,T2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,k2=`uniform float rotation;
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
}`,L2=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:eg,alphahash_pars_fragment:tg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:rg,alphatest_pars_fragment:og,aomap_fragment:sg,aomap_pars_fragment:ag,batching_pars_vertex:cg,batching_vertex:lg,begin_vertex:hg,beginnormal_vertex:dg,bsdfs:ug,iridescence_fragment:fg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:_g,color_pars_fragment:yg,color_pars_vertex:bg,color_vertex:Mg,common:wg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Pg,colorspace_pars_fragment:kg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ig,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Ng,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:zg,fog_pars_fragment:Bg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Yg,lights_phong_fragment:jg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Zg,lights_physical_pars_fragment:$g,lights_fragment_begin:Qg,lights_fragment_maps:ex,lights_fragment_end:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ox,map_fragment:sx,map_pars_fragment:ax,map_particle_fragment:cx,map_particle_pars_fragment:lx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:dx,morphinstance_vertex:ux,morphcolor_vertex:fx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:vx,normal_pars_fragment:_x,normal_pars_vertex:yx,normal_vertex:bx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:kx,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:zx,skinning_pars_vertex:Bx,skinning_vertex:Gx,skinnormal_vertex:Hx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Kx,transmission_pars_fragment:Yx,uv_pars_fragment:jx,uv_pars_vertex:Jx,uv_vertex:Zx,worldpos_vertex:$x,background_vert:Qx,background_frag:e2,backgroundCube_vert:t2,backgroundCube_frag:n2,cube_vert:i2,cube_frag:r2,depth_vert:o2,depth_frag:s2,distanceRGBA_vert:a2,distanceRGBA_frag:c2,equirect_vert:l2,equirect_frag:h2,linedashed_vert:d2,linedashed_frag:u2,meshbasic_vert:f2,meshbasic_frag:p2,meshlambert_vert:m2,meshlambert_frag:g2,meshmatcap_vert:x2,meshmatcap_frag:v2,meshnormal_vert:_2,meshnormal_frag:y2,meshphong_vert:b2,meshphong_frag:M2,meshphysical_vert:w2,meshphysical_frag:S2,meshtoon_vert:E2,meshtoon_frag:T2,points_vert:A2,points_frag:R2,shadow_vert:C2,shadow_frag:P2,sprite_vert:k2,sprite_frag:L2},Le={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},fi={basic:{uniforms:xn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:xn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:xn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:xn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:xn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:xn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:xn([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:xn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:xn([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:xn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:xn([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:xn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:xn([Le.lights,Le.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};fi.physical={uniforms:xn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const wa={r:0,b:0,g:0},vr=new Zn,D2=new Ct;function I2(n,e,t,i,r,o,a){const s=new lt(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1;const R=m(y);R===null?p(s,l):R&&R.isColor&&(p(R,1),_=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){const R=m(_);R&&(R.isCubeTexture||R.mapping===pc)?(h===void 0&&(h=new Dt(new Yi(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:zo(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),vr.copy(_.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(vr)),h.material.toneMapped=gt.getTransfer(R.colorSpace)!==At,(d!==R||u!==R.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Dt(new Ys(2,2),new qi({name:"BackgroundMaterial",uniforms:zo(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(R.colorSpace)!==At,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=R,u=R.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(wa,tp(n)),i.buffers.color.setClear(wa.r,wa.g,wa.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,_=1){s.set(y),l=_,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(s,l)},render:x,addToRenderList:g,dispose:v}}function U2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let o=r,a=!1;function s(M,L,U,X,Z){let Y=!1;const Q=d(X,U,L);o!==Q&&(o=Q,c(o.object)),Y=f(M,X,U,Z),Y&&m(M,X,U,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,_(M,L,U,X),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function d(M,L,U){const X=U.wireframe===!0;let Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let Y=Z[L.id];Y===void 0&&(Y={},Z[L.id]=Y);let Q=Y[X];return Q===void 0&&(Q=u(l()),Y[X]=Q),Q}function u(M){const L=[],U=[],X=[];for(let Z=0;Z<t;Z++)L[Z]=0,U[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:X,object:M,attributes:{},index:null}}function f(M,L,U,X){const Z=o.attributes,Y=L.attributes;let Q=0;const te=U.getAttributes();for(const ee in te)if(te[ee].location>=0){const me=Z[ee];let we=Y[ee];if(we===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(we=M.instanceColor)),me===void 0||me.attribute!==we||we&&me.data!==we.data)return!0;Q++}return o.attributesNum!==Q||o.index!==X}function m(M,L,U,X){const Z={},Y=L.attributes;let Q=0;const te=U.getAttributes();for(const ee in te)if(te[ee].location>=0){let me=Y[ee];me===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));const we={};we.attribute=me,me&&me.data&&(we.data=me.data),Z[ee]=we,Q++}o.attributes=Z,o.attributesNum=Q,o.index=X}function x(){const M=o.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){const U=o.newAttributes,X=o.enabledAttributes,Z=o.attributeDivisors;U[M]=1,X[M]===0&&(n.enableVertexAttribArray(M),X[M]=1),Z[M]!==L&&(n.vertexAttribDivisor(M,L),Z[M]=L)}function v(){const M=o.newAttributes,L=o.enabledAttributes;for(let U=0,X=L.length;U<X;U++)L[U]!==M[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function y(M,L,U,X,Z,Y,Q){Q===!0?n.vertexAttribIPointer(M,L,U,Z,Y):n.vertexAttribPointer(M,L,U,X,Z,Y)}function _(M,L,U,X){x();const Z=X.attributes,Y=U.getAttributes(),Q=L.defaultAttributeValues;for(const te in Y){const ee=Y[te];if(ee.location>=0){let xe=Z[te];if(xe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),xe!==void 0){const me=xe.normalized,we=xe.itemSize,De=e.get(xe);if(De===void 0)continue;const Pe=De.buffer,ae=De.type,_e=De.bytesPerElement,N=ae===n.INT||ae===n.UNSIGNED_INT||xe.gpuType===Hh;if(xe.isInterleavedBufferAttribute){const O=xe.data,j=O.stride,oe=xe.offset;if(O.isInstancedInterleavedBuffer){for(let D=0;D<ee.locationSize;D++)p(ee.location+D,O.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let D=0;D<ee.locationSize;D++)g(ee.location+D);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let D=0;D<ee.locationSize;D++)y(ee.location+D,we/ee.locationSize,ae,me,j*_e,(oe+we/ee.locationSize*D)*_e,N)}else{if(xe.isInstancedBufferAttribute){for(let O=0;O<ee.locationSize;O++)p(ee.location+O,xe.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let O=0;O<ee.locationSize;O++)g(ee.location+O);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let O=0;O<ee.locationSize;O++)y(ee.location+O,we/ee.locationSize,ae,me,we*_e,we/ee.locationSize*O*_e,N)}}else if(Q!==void 0){const me=Q[te];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(ee.location,me);break;case 3:n.vertexAttrib3fv(ee.location,me);break;case 4:n.vertexAttrib4fv(ee.location,me);break;default:n.vertexAttrib1fv(ee.location,me)}}}}v()}function R(){k();for(const M in i){const L=i[M];for(const U in L){const X=L[U];for(const Z in X)h(X[Z].object),delete X[Z];delete L[U]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const L=i[M.id];for(const U in L){const X=L[U];for(const Z in X)h(X[Z].object),delete X[Z];delete L[U]}delete i[M.id]}function I(M){for(const L in i){const U=i[L];if(U[M.id]===void 0)continue;const X=U[M.id];for(const Z in X)h(X[Z].object),delete X[Z];delete U[M.id]}}function k(){S(),a=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:k,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function N2(n,e,t){let i;function r(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function s(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function F2(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==oi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(I){const k=I===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Si&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==vi&&!k)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function O2(n){const e=this;let t=null,i=0,r=!1,o=!1;const a=new Mr,s=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||o&&!g)o?h(null):c();else{const v=o?0:i,y=v*4;let _=p.clippingState||null;l.value=_,_=h(m,u,y,f);for(let R=0;R!==y;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,v=u.matrixWorldInverse;s.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,s),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function z2(n){let e=new WeakMap;function t(a,s){return s===Il?a.mapping=No:s===Ul&&(a.mapping=Fo),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Il||s===Ul)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new r1(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const wo=4,Pu=[.125,.215,.35,.446,.526,.582],Ar=20,Zc=new xp,ku=new lt;let $c=null,Qc=0,el=0,tl=!1;const wr=(1+Math.sqrt(5))/2,co=1/wr,Lu=[new B(-wr,co,0),new B(wr,co,0),new B(-co,0,wr),new B(co,0,wr),new B(0,wr,-co),new B(0,wr,co),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],B2=new B;class Du{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:a=256,position:s=B2}=o;$c=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($c,Qc,el),this._renderer.xr.enabled=tl,e.scissorTest=!1,Sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===No||e.mapping===Fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Xs,format:oi,colorSpace:Oo,depthBuffer:!1},r=Iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G2(o)),this._blurMaterial=H2(o,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,i,r,o){const l=new En(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ku),d.toneMapping=or,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new Hn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Dt(new Yi,x);let p=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(ku),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[y],o.y,o.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[y],o.z)):(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[y]));const R=this._cubeSize;Sa(r,_*R,y>2?R:0,R,R),d.setRenderTarget(r),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===No||e.mapping===Fo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;const l=this._cubeSize;Sa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Lu[(r-o-1)%Lu.length];this._blur(e,o-1,o,a,s)}t.autoClear=i}_blur(e,t,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",o),this._halfBlur(a,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,a,s){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Dt(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Ar-1),x=o/m,g=isFinite(o)?1+Math.floor(h*x):Ar;g>Ar&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ar}`);const p=[];let v=0;for(let I=0;I<Ar;++I){const k=I/x,S=Math.exp(-k*k/2);p.push(S),I===0?v+=S:I<g&&(v+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;const _=this._sizeLods[r],R=3*_*(r>y-wo?r-y+wo:0),A=4*(this._cubeSize-_);Sa(t,R,A,3*_,2*_),l.setRenderTarget(t),l.render(d,Zc)}}function G2(n){const e=[],t=[],i=[];let r=n;const o=n-wo+1+Pu.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);t.push(s);let l=1/s;a>n-wo?l=Pu[a-n+wo-1]:a===0&&(l=0),i.push(l);const c=1/(s-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){const I=A%3*2/3-1,k=A>2?0:-1,S=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];v.set(S,x*m*A),y.set(u,g*m*A);const M=[A,A,A,A,A,A];_.set(M,p*m*A)}const R=new Mn;R.setAttribute("position",new ci(v,x)),R.setAttribute("uv",new ci(y,g)),R.setAttribute("faceIndex",new ci(_,p)),e.push(R),r>wo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Iu(n,e,t){const i=new Fr(n,e,t);return i.texture.mapping=pc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H2(n,e,t){const i=new Float32Array(Ar),r=new B(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dd(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Uu(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Nu(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function V2(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Il||l===Ul,h=l===No||l===Fo;if(c||h){let d=e.get(s);const u=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new Du(n)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{const f=s.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Du(n)),d=c?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function r(s){let l=0;const c=6;for(let h=0;h<c;h++)s[h]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function W2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Us("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function X2(n,e,t,i){const r={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete r[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const R=v[y+0],A=v[y+1],I=v[y+2];u.push(R,A,A,I,I,R)}}else if(m!==void 0){const v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const R=y+0,A=y+1,I=y+2;u.push(R,A,A,I,I,R)}}else return;const g=new(jf(u)?ep:Qf)(u,1);g.version=x;const p=o.get(d);p&&e.remove(p),o.set(d,g)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:s,update:l,getWireframeAttribute:h}}function q2(n,e,t){let i;function r(u){i=u}let o,a;function s(u){o=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*a),t.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,u*a,m),t.update(f,i,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function K2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Y2(n,e,t){const i=new WeakMap,r=new Rt;function o(a,s,l){const c=a.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(s);if(u===void 0||u.count!==d){let M=function(){k.dispose(),i.delete(s),s.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],y=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let R=s.attributes.position.count*_,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const I=new Float32Array(R*A*4*d),k=new Jf(I,R,A,d);k.type=vi,k.needsUpdate=!0;const S=_*4;for(let L=0;L<d;L++){const U=p[L],X=v[L],Z=y[L],Y=R*A*4*L;for(let Q=0;Q<U.count;Q++){const te=Q*S;m===!0&&(r.fromBufferAttribute(U,Q),I[Y+te+0]=r.x,I[Y+te+1]=r.y,I[Y+te+2]=r.z,I[Y+te+3]=0),x===!0&&(r.fromBufferAttribute(X,Q),I[Y+te+4]=r.x,I[Y+te+5]=r.y,I[Y+te+6]=r.z,I[Y+te+7]=0),g===!0&&(r.fromBufferAttribute(Z,Q),I[Y+te+8]=r.x,I[Y+te+9]=r.y,I[Y+te+10]=r.z,I[Y+te+11]=Z.itemSize===4?r.w:1)}}u={count:d,texture:k,size:new Te(R,A)},i.set(s,u),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=s.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function j2(n,e,t,i){let r=new WeakMap;function o(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const yp=new fn,Fu=new op(1,1),bp=new Jf,Mp=new Gm,wp=new ip,Ou=[],zu=[],Bu=new Float32Array(16),Gu=new Float32Array(9),Hu=new Float32Array(4);function Jo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=Ou[r];if(o===void 0&&(o=new Float32Array(r),Ou[r]=o),e!==0){i.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,n[a].toArray(o,s)}return o}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=zu[e];t===void 0&&(t=new Int32Array(e),zu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function $2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function ev(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Hu.set(i),n.uniformMatrix2fv(this.addr,!1,Hu),en(t,i)}}function tv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Gu.set(i),n.uniformMatrix3fv(this.addr,!1,Gu),en(t,i)}}function nv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Bu.set(i),n.uniformMatrix4fv(this.addr,!1,Bu),en(t,i)}}function iv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function av(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function dv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(Fu.compareFunction=Yf,o=Fu):o=yp,t.setTexture2D(e||o,r)}function uv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mp,r)}function fv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||wp,r)}function pv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||bp,r)}function mv(n){switch(n){case 5126:return J2;case 35664:return Z2;case 35665:return $2;case 35666:return Q2;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return sv;case 5125:return av;case 36294:return cv;case 36295:return lv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(n,e){n.uniform1fv(this.addr,e)}function xv(n,e){const t=Jo(e,this.size,2);n.uniform2fv(this.addr,t)}function vv(n,e){const t=Jo(e,this.size,3);n.uniform3fv(this.addr,t)}function _v(n,e){const t=Jo(e,this.size,4);n.uniform4fv(this.addr,t)}function yv(n,e){const t=Jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bv(n,e){const t=Jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mv(n,e){const t=Jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wv(n,e){n.uniform1iv(this.addr,e)}function Sv(n,e){n.uniform2iv(this.addr,e)}function Ev(n,e){n.uniform3iv(this.addr,e)}function Tv(n,e){n.uniform4iv(this.addr,e)}function Av(n,e){n.uniform1uiv(this.addr,e)}function Rv(n,e){n.uniform2uiv(this.addr,e)}function Cv(n,e){n.uniform3uiv(this.addr,e)}function Pv(n,e){n.uniform4uiv(this.addr,e)}function kv(n,e,t){const i=this.cache,r=e.length,o=gc(t,r);Qt(i,o)||(n.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yp,o[a])}function Lv(n,e,t){const i=this.cache,r=e.length,o=gc(t,r);Qt(i,o)||(n.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mp,o[a])}function Dv(n,e,t){const i=this.cache,r=e.length,o=gc(t,r);Qt(i,o)||(n.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||wp,o[a])}function Iv(n,e,t){const i=this.cache,r=e.length,o=gc(t,r);Qt(i,o)||(n.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||bp,o[a])}function Uv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return bv;case 35676:return Mv;case 5124:case 35670:return wv;case 35667:case 35671:return Sv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Iv}}class Nv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}}class Fv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}}class Ov{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(e,t[s.id],i)}}}const nl=/(\w+)(\])?(\[|\.)?/g;function Vu(n,e){n.seq.push(e),n.map[e.id]=e}function zv(n,e,t){const i=n.name,r=i.length;for(nl.lastIndex=0;;){const o=nl.exec(i),a=nl.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){Vu(t,c===void 0?new Nv(s,n,e):new Fv(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new Ov(s),Vu(t,d)),t=d}}}class Fa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);zv(o,a,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,a=t.length;o!==a;++o){const s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Wu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Bv=37297;let Gv=0;function Hv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const Xu=new at;function Vv(n){gt._getMatrix(Xu,gt.workingColorSpace,n);const e=`mat3( ${Xu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Za:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Hv(n.getShaderSource(e),s)}else return o}function Wv(n,e){const t=Vv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xv(n,e){let t;switch(e){case em:t="Linear";break;case tm:t="Reinhard";break;case nm:t="Cineon";break;case im:t="ACESFilmic";break;case om:t="AgX";break;case sm:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ea=new B;function qv(){gt.getLuminanceCoefficients(Ea);const n=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Yv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),a=o.name;let s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:s}}return t}function us(n){return n!==""}function Ku(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(Jv,$v)}const Zv=new Map;function $v(n,e){let t=ct[e];if(t===void 0){const i=Zv.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}const Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(Qv,e_)}function e_(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Ju(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function t_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case No:case Fo:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fo:e="ENVMAP_MODE_REFRACTION";break}return e}function r_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fc:e="ENVMAP_BLENDING_MULTIPLY";break;case $0:e="ENVMAP_BLENDING_MIX";break;case Q0:e="ENVMAP_BLENDING_ADD";break}return e}function o_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function s_(n,e,t,i){const r=n.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const l=t_(t),c=n_(t),h=i_(t),d=r_(t),u=o_(t),f=Kv(t),m=Yv(o),x=r.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(us).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(us).join(`
`),p.length>0&&(p+=`
`)):(g=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==or?"#define TONE_MAPPING":"",t.toneMapping!==or?ct.tonemapping_pars_fragment:"",t.toneMapping!==or?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Wv("linearToOutputTexel",t.outputColorSpace),qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),a=gh(a),a=Ku(a,t),a=Yu(a,t),s=gh(s),s=Ku(s,t),s=Yu(s,t),a=ju(a),s=ju(s),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+g+a,_=v+p+s,R=Wu(r,r.VERTEX_SHADER,y),A=Wu(r,r.FRAGMENT_SHADER,_);r.attachShader(x,R),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(L){if(n.debug.checkShaderErrors){const U=r.getProgramInfoLog(x)||"",X=r.getShaderInfoLog(R)||"",Z=r.getShaderInfoLog(A)||"",Y=U.trim(),Q=X.trim(),te=Z.trim();let ee=!0,xe=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,R,A);else{const me=qu(r,R,"vertex"),we=qu(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+me+`
`+we)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Q===""||te==="")&&(xe=!1);xe&&(L.diagnostics={runnable:ee,programLog:Y,vertexShader:{log:Q,prefix:g},fragmentShader:{log:te,prefix:p}})}r.deleteShader(R),r.deleteShader(A),k=new Fa(r,x),S=jv(r,x)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Bv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}let a_=0;class c_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new l_(e),t.set(e,i)),i}}class l_{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}}function h_(n,e,t,i,r,o,a){const s=new $h,l=new c_,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,U,X){const Z=U.fog,Y=X.geometry,Q=S.isMeshStandardMaterial?U.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||Q),ee=te&&te.mapping===pc?te.image.height:null,xe=m[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,we=me!==void 0?me.length:0;let De=0;Y.morphAttributes.position!==void 0&&(De=1),Y.morphAttributes.normal!==void 0&&(De=2),Y.morphAttributes.color!==void 0&&(De=3);let Pe,ae,_e,N;if(xe){const wt=fi[xe];Pe=wt.vertexShader,ae=wt.fragmentShader}else Pe=S.vertexShader,ae=S.fragmentShader,l.update(S),_e=l.getVertexShaderID(S),N=l.getFragmentShaderID(S);const O=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),oe=X.isInstancedMesh===!0,D=X.isBatchedMesh===!0,ie=!!S.map,le=!!S.matcap,C=!!te,$=!!S.aoMap,q=!!S.lightMap,P=!!S.bumpMap,E=!!S.normalMap,F=!!S.displacementMap,z=!!S.emissiveMap,H=!!S.metalnessMap,re=!!S.roughnessMap,de=S.anisotropy>0,w=S.clearcoat>0,b=S.dispersion>0,V=S.iridescence>0,J=S.sheen>0,fe=S.transmission>0,he=de&&!!S.anisotropyMap,Ke=w&&!!S.clearcoatMap,Ae=w&&!!S.clearcoatNormalMap,Ve=w&&!!S.clearcoatRoughnessMap,We=V&&!!S.iridescenceMap,ye=V&&!!S.iridescenceThicknessMap,Fe=J&&!!S.sheenColorMap,et=J&&!!S.sheenRoughnessMap,Ye=!!S.specularMap,Ue=!!S.specularColorMap,st=!!S.specularIntensityMap,G=fe&&!!S.transmissionMap,Se=fe&&!!S.thicknessMap,Ce=!!S.gradientMap,Be=!!S.alphaMap,be=S.alphaTest>0,pe=!!S.alphaHash,Xe=!!S.extensions;let it=or;S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(it=n.toneMapping);const It={shaderID:xe,shaderType:S.type,shaderName:S.name,vertexShader:Pe,fragmentShader:ae,defines:S.defines,customVertexShaderID:_e,customFragmentShaderID:N,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:D,batchingColor:D&&X._colorsTexture!==null,instancing:oe,instancingColor:oe&&X.instanceColor!==null,instancingMorph:oe&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Oo,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:le,envMap:C,envMapMode:C&&te.mapping,envMapCubeUVHeight:ee,aoMap:$,lightMap:q,bumpMap:P,normalMap:E,displacementMap:u&&F,emissiveMap:z,normalMapObjectSpace:E&&S.normalMapType===hm,normalMapTangentSpace:E&&S.normalMapType===jh,metalnessMap:H,roughnessMap:re,anisotropy:de,anisotropyMap:he,clearcoat:w,clearcoatMap:Ke,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Ve,dispersion:b,iridescence:V,iridescenceMap:We,iridescenceThicknessMap:ye,sheen:J,sheenColorMap:Fe,sheenRoughnessMap:et,specularMap:Ye,specularColorMap:Ue,specularIntensityMap:st,transmission:fe,transmissionMap:G,thicknessMap:Se,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===Ao&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:be,alphaHash:pe,combine:S.combine,mapUv:ie&&x(S.map.channel),aoMapUv:$&&x(S.aoMap.channel),lightMapUv:q&&x(S.lightMap.channel),bumpMapUv:P&&x(S.bumpMap.channel),normalMapUv:E&&x(S.normalMap.channel),displacementMapUv:F&&x(S.displacementMap.channel),emissiveMapUv:z&&x(S.emissiveMap.channel),metalnessMapUv:H&&x(S.metalnessMap.channel),roughnessMapUv:re&&x(S.roughnessMap.channel),anisotropyMapUv:he&&x(S.anisotropyMap.channel),clearcoatMapUv:Ke&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(S.sheenRoughnessMap.channel),specularMapUv:Ye&&x(S.specularMap.channel),specularColorMapUv:Ue&&x(S.specularColorMap.channel),specularIntensityMapUv:st&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:Se&&x(S.thicknessMap.channel),alphaMapUv:Be&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(E||de),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Y.attributes.uv&&(ie||Be),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:X.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:De,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===At,decodeVideoTextureEmissive:z&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pi,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&S.extensions.multiDraw===!0||D)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),M.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),S.push(s.mask)}function _(S){const M=m[S.type];let L;if(M){const U=fi[M];L=e1.clone(U.uniforms)}else L=S.uniforms;return L}function R(S,M){let L;for(let U=0,X=h.length;U<X;U++){const Z=h[U];if(Z.cacheKey===M){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new s_(n,M,S,o),h.push(L)),L}function A(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:k}}function d_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let s=n.get(a);return s===void 0&&(s={},n.set(a,s)),s}function i(a){n.delete(a)}function r(a,s,l){n.get(a)[s]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function u_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $u(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function a(d,u,f,m,x,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function s(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||u_),i.length>1&&i.sort(u||Zu),r.length>1&&r.sort(u||Zu)}function h(){for(let d=e,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:s,unshift:l,finish:h,sort:c}}function f_(){let n=new WeakMap;function e(i,r){const o=n.get(i);let a;return o===void 0?(a=new $u,n.set(i,[a])):r>=o.length?(a=new $u,o.push(a)):a=o[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function p_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new lt};break;case"SpotLight":t={position:new B,direction:new B,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function m_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let g_=0;function x_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function v_(n){const e=new p_,t=m_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,o=new Ct,a=new Ct;function s(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,R=0,A=0,I=0;c.sort(x_);for(let S=0,M=c.length;S<M;S++){const L=c[S],U=L.color,X=L.intensity,Z=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*X,d+=U.g*X,u+=U.b*X;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(L.sh.coefficients[Q],X);I++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const te=L.shadow,ee=t.get(L);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,i.directionalShadow[f]=ee,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=L.shadow.matrix,v++}i.directional[f]=Q,f++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(U).multiplyScalar(X),Q.distance=Z,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,i.spot[x]=Q;const te=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,te.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=te.matrix,L.castShadow){const ee=t.get(L);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=Y,_++}x++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(U).multiplyScalar(X),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=Q,g++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const te=L.shadow,ee=t.get(L);ee.shadowIntensity=te.intensity,ee.shadowBias=te.bias,ee.shadowNormalBias=te.normalBias,ee.shadowRadius=te.radius,ee.shadowMapSize=te.mapSize,ee.shadowCameraNear=te.camera.near,ee.shadowCameraFar=te.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=L.shadow.matrix,y++}i.point[m]=Q,m++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(X),Q.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[p]=Q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const k=i.hash;(k.directionalLength!==f||k.pointLength!==m||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==v||k.numPointShadows!==y||k.numSpotShadows!==_||k.numSpotMaps!==R||k.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,k.directionalLength=f,k.pointLength=m,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=v,k.numPointShadows=y,k.numSpotShadows=_,k.numSpotMaps=R,k.numLightProbes=I,i.version=g_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(y.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:s,setupView:l,state:i}}function Qu(n){const e=new v_(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function a(h){i.push(h)}function s(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function __(n){let e=new WeakMap;function t(r,o=0){const a=e.get(r);let s;return a===void 0?(s=new Qu(n),e.set(r,[s])):o>=a.length?(s=new Qu(n),a.push(s)):s=a[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b_=`uniform sampler2D shadow_pass;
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
}`;function M_(n,e,t){let i=new td;const r=new Te,o=new Te,a=new Rt,s=new X1({depthPacking:lm}),l=new q1,c={},h=t.maxTextureSize,d={[Xi]:yn,[yn]:Xi,[pi]:pi},u=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:y_,fragmentShader:b_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Mn;m.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Dt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(A,I,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(rr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const X=p!==Ii&&this.type===Ii,Z=p===Ii&&this.type!==Ii;for(let Y=0,Q=A.length;Y<Q;Y++){const te=A[Y],ee=te.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);const xe=ee.getFrameExtents();if(r.multiply(xe),o.copy(ee.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/xe.x),r.x=o.x*xe.x,ee.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/xe.y),r.y=o.y*xe.y,ee.mapSize.y=o.y)),ee.map===null||X===!0||Z===!0){const we=this.type!==Ii?{minFilter:zn,magFilter:zn}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Fr(r.x,r.y,we),ee.map.texture.name=te.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();const me=ee.getViewportCount();for(let we=0;we<me;we++){const De=ee.getViewport(we);a.set(o.x*De.x,o.y*De.y,o.x*De.z,o.y*De.w),U.viewport(a),ee.updateMatrices(te,we),i=ee.getFrustum(),_(I,k,ee.camera,te,this.type)}ee.isPointLightShadow!==!0&&this.type===Ii&&v(ee,k),ee.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,L)};function v(A,I){const k=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fr(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,k,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,k,f,x,null)}function y(A,I,k,S){let M=null;const L=k.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=k.isPointLight===!0?l:s,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const U=M.uuid,X=I.uuid;let Z=c[U];Z===void 0&&(Z={},c[U]=Z);let Y=Z[X];Y===void 0&&(Y=M.clone(),Z[X]=Y,I.addEventListener("dispose",R)),M=Y}if(M.visible=I.visible,M.wireframe=I.wireframe,S===Ii?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:d[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,k.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=k}return M}function _(A,I,k,S,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld);const X=e.update(A),Z=A.material;if(Array.isArray(Z)){const Y=X.groups;for(let Q=0,te=Y.length;Q<te;Q++){const ee=Y[Q],xe=Z[ee.materialIndex];if(xe&&xe.visible){const me=y(A,xe,S,M);A.onBeforeShadow(n,A,I,k,X,me,ee),n.renderBufferDirect(k,null,X,me,A,ee),A.onAfterShadow(n,A,I,k,X,me,ee)}}}else if(Z.visible){const Y=y(A,Z,S,M);A.onBeforeShadow(n,A,I,k,X,Y,null),n.renderBufferDirect(k,null,X,Y,A,null),A.onAfterShadow(n,A,I,k,X,Y,null)}}const U=A.children;for(let X=0,Z=U.length;X<Z;X++)_(U[X],I,k,S,M)}function R(A){A.target.removeEventListener("dispose",R);for(const k in c){const S=c[k],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const w_={[Al]:Rl,[Cl]:Ll,[Pl]:Dl,[Uo]:kl,[Rl]:Al,[Ll]:Cl,[Dl]:Pl,[kl]:Uo};function S_(n,e){function t(){let G=!1;const Se=new Rt;let Ce=null;const Be=new Rt(0,0,0,0);return{setMask:function(be){Ce!==be&&!G&&(n.colorMask(be,be,be,be),Ce=be)},setLocked:function(be){G=be},setClear:function(be,pe,Xe,it,It){It===!0&&(be*=it,pe*=it,Xe*=it),Se.set(be,pe,Xe,it),Be.equals(Se)===!1&&(n.clearColor(be,pe,Xe,it),Be.copy(Se))},reset:function(){G=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let G=!1,Se=!1,Ce=null,Be=null,be=null;return{setReversed:function(pe){if(Se!==pe){const Xe=e.get("EXT_clip_control");pe?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Se=pe;const it=be;be=null,this.setClear(it)}},getReversed:function(){return Se},setTest:function(pe){pe?O(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(pe){Ce!==pe&&!G&&(n.depthMask(pe),Ce=pe)},setFunc:function(pe){if(Se&&(pe=w_[pe]),Be!==pe){switch(pe){case Al:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Uo:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=pe}},setLocked:function(pe){G=pe},setClear:function(pe){be!==pe&&(Se&&(pe=1-pe),n.clearDepth(pe),be=pe)},reset:function(){G=!1,Ce=null,Be=null,be=null,Se=!1}}}function r(){let G=!1,Se=null,Ce=null,Be=null,be=null,pe=null,Xe=null,it=null,It=null;return{setTest:function(wt){G||(wt?O(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(wt){Se!==wt&&!G&&(n.stencilMask(wt),Se=wt)},setFunc:function(wt,Ai,hi){(Ce!==wt||Be!==Ai||be!==hi)&&(n.stencilFunc(wt,Ai,hi),Ce=wt,Be=Ai,be=hi)},setOp:function(wt,Ai,hi){(pe!==wt||Xe!==Ai||it!==hi)&&(n.stencilOp(wt,Ai,hi),pe=wt,Xe=Ai,it=hi)},setLocked:function(wt){G=wt},setClear:function(wt){It!==wt&&(n.clearStencil(wt),It=wt)},reset:function(){G=!1,Se=null,Ce=null,Be=null,be=null,pe=null,Xe=null,it=null,It=null}}}const o=new t,a=new i,s=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,R=null,A=null,I=new lt(0,0,0),k=0,S=!1,M=null,L=null,U=null,X=null,Z=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,te=0;const ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Q=te>=1):ee.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Q=te>=2);let xe=null,me={};const we=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),Pe=new Rt().fromArray(we),ae=new Rt().fromArray(De);function _e(G,Se,Ce,Be){const be=new Uint8Array(4),pe=n.createTexture();n.bindTexture(G,pe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<Ce;Xe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(Se+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return pe}const N={};N[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),O(n.DEPTH_TEST),a.setFunc(Uo),P(!1),E(qd),O(n.CULL_FACE),$(rr);function O(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function j(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function oe(G,Se){return d[G]!==Se?(n.bindFramebuffer(G,Se),d[G]=Se,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Se),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function D(G,Se){let Ce=f,Be=!1;if(G){Ce=u.get(Se),Ce===void 0&&(Ce=[],u.set(Se,Ce));const be=G.textures;if(Ce.length!==be.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Xe=be.length;pe<Xe;pe++)Ce[pe]=n.COLOR_ATTACHMENT0+pe;Ce.length=be.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function ie(G){return m!==G?(n.useProgram(G),m=G,!0):!1}const le={[Tr]:n.FUNC_ADD,[U0]:n.FUNC_SUBTRACT,[N0]:n.FUNC_REVERSE_SUBTRACT};le[F0]=n.MIN,le[O0]=n.MAX;const C={[z0]:n.ZERO,[B0]:n.ONE,[G0]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[K0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[V0]:n.DST_ALPHA,[H0]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[q0]:n.ONE_MINUS_DST_COLOR,[W0]:n.ONE_MINUS_DST_ALPHA,[Y0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[J0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(G,Se,Ce,Be,be,pe,Xe,it,It,wt){if(G===rr){x===!0&&(j(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),G!==I0){if(G!==g||wt!==S){if((p!==Tr||_!==Tr)&&(n.blendEquation(n.FUNC_ADD),p=Tr,_=Tr),wt)switch(G){case Ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFunc(n.ONE,n.ONE);break;case Kd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,R=null,A=null,I.set(0,0,0),k=0,g=G,S=wt}return}be=be||Se,pe=pe||Ce,Xe=Xe||Be,(Se!==p||be!==_)&&(n.blendEquationSeparate(le[Se],le[be]),p=Se,_=be),(Ce!==v||Be!==y||pe!==R||Xe!==A)&&(n.blendFuncSeparate(C[Ce],C[Be],C[pe],C[Xe]),v=Ce,y=Be,R=pe,A=Xe),(it.equals(I)===!1||It!==k)&&(n.blendColor(it.r,it.g,it.b,It),I.copy(it),k=It),g=G,S=!1}function q(G,Se){G.side===pi?j(n.CULL_FACE):O(n.CULL_FACE);let Ce=G.side===yn;Se&&(Ce=!Ce),P(Ce),G.blending===Ao&&G.transparent===!1?$(rr):$(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const Be=G.stencilWrite;s.setTest(Be),Be&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),z(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function P(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function E(G){G!==L0?(O(n.CULL_FACE),G!==L&&(G===qd?n.cullFace(n.BACK):G===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),L=G}function F(G){G!==U&&(Q&&n.lineWidth(G),U=G)}function z(G,Se,Ce){G?(O(n.POLYGON_OFFSET_FILL),(X!==Se||Z!==Ce)&&(n.polygonOffset(Se,Ce),X=Se,Z=Ce)):j(n.POLYGON_OFFSET_FILL)}function H(G){G?O(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function re(G){G===void 0&&(G=n.TEXTURE0+Y-1),xe!==G&&(n.activeTexture(G),xe=G)}function de(G,Se,Ce){Ce===void 0&&(xe===null?Ce=n.TEXTURE0+Y-1:Ce=xe);let Be=me[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},me[Ce]=Be),(Be.type!==G||Be.texture!==Se)&&(xe!==Ce&&(n.activeTexture(Ce),xe=Ce),n.bindTexture(G,Se||N[G]),Be.type=G,Be.texture=Se)}function w(){const G=me[xe];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(G){Pe.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Pe.copy(G))}function et(G){ae.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function Ye(G,Se){let Ce=c.get(Se);Ce===void 0&&(Ce=new WeakMap,c.set(Se,Ce));let Be=Ce.get(G);Be===void 0&&(Be=n.getUniformBlockIndex(Se,G.name),Ce.set(G,Be))}function Ue(G,Se){const Be=c.get(Se).get(G);l.get(Se)!==Be&&(n.uniformBlockBinding(Se,Be,G.__bindingPointIndex),l.set(Se,Be))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},xe=null,me={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,R=null,A=null,I=new lt(0,0,0),k=0,S=!1,M=null,L=null,U=null,X=null,Z=null,Pe.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:O,disable:j,bindFramebuffer:oe,drawBuffers:D,useProgram:ie,setBlending:$,setMaterial:q,setFlipSided:P,setCullFace:E,setLineWidth:F,setPolygonOffset:z,setScissorTest:H,activeTexture:re,bindTexture:de,unbindTexture:w,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:We,texImage3D:ye,updateUBOMapping:Ye,uniformBlockBinding:Ue,texStorage2D:Ae,texStorage3D:Ve,texSubImage2D:J,texSubImage3D:fe,compressedTexSubImage2D:he,compressedTexSubImage3D:Ke,scissor:Fe,viewport:et,reset:st}}function E_(n,e,t,i,r,o,a){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,b){return f?new OffscreenCanvas(w,b):Qa("canvas")}function x(w,b,V){let J=1;const fe=de(w);if((fe.width>V||fe.height>V)&&(J=V/Math.max(fe.width,fe.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const he=Math.floor(J*fe.width),Ke=Math.floor(J*fe.height);d===void 0&&(d=m(he,Ke));const Ae=b?m(he,Ke):d;return Ae.width=he,Ae.height=Ke,Ae.getContext("2d").drawImage(w,0,0,he,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+he+"x"+Ke+")."),Ae}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(w,b,V,J,fe=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he=b;if(b===n.RED&&(V===n.FLOAT&&(he=n.R32F),V===n.HALF_FLOAT&&(he=n.R16F),V===n.UNSIGNED_BYTE&&(he=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(he=n.R8UI),V===n.UNSIGNED_SHORT&&(he=n.R16UI),V===n.UNSIGNED_INT&&(he=n.R32UI),V===n.BYTE&&(he=n.R8I),V===n.SHORT&&(he=n.R16I),V===n.INT&&(he=n.R32I)),b===n.RG&&(V===n.FLOAT&&(he=n.RG32F),V===n.HALF_FLOAT&&(he=n.RG16F),V===n.UNSIGNED_BYTE&&(he=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(he=n.RG8UI),V===n.UNSIGNED_SHORT&&(he=n.RG16UI),V===n.UNSIGNED_INT&&(he=n.RG32UI),V===n.BYTE&&(he=n.RG8I),V===n.SHORT&&(he=n.RG16I),V===n.INT&&(he=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(he=n.RGB8UI),V===n.UNSIGNED_SHORT&&(he=n.RGB16UI),V===n.UNSIGNED_INT&&(he=n.RGB32UI),V===n.BYTE&&(he=n.RGB8I),V===n.SHORT&&(he=n.RGB16I),V===n.INT&&(he=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),V===n.UNSIGNED_INT&&(he=n.RGBA32UI),V===n.BYTE&&(he=n.RGBA8I),V===n.SHORT&&(he=n.RGBA16I),V===n.INT&&(he=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),b===n.RGBA){const Ke=fe?Za:gt.getTransfer(J);V===n.FLOAT&&(he=n.RGBA32F),V===n.HALF_FLOAT&&(he=n.RGBA16F),V===n.UNSIGNED_BYTE&&(he=Ke===At?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(w,b){let V;return w?b===null||b===Nr||b===ks?V=n.DEPTH24_STENCIL8:b===vi?V=n.DEPTH32F_STENCIL8:b===Ps&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Nr||b===ks?V=n.DEPTH_COMPONENT24:b===vi?V=n.DEPTH_COMPONENT32F:b===Ps&&(V=n.DEPTH_COMPONENT16),V}function R(w,b){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==zn&&w.minFilter!==xi?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function A(w){const b=w.target;b.removeEventListener("dispose",A),k(b),b.isVideoTexture&&h.delete(b)}function I(w){const b=w.target;b.removeEventListener("dispose",I),M(b)}function k(w){const b=i.get(w);if(b.__webglInit===void 0)return;const V=w.source,J=u.get(V);if(J){const fe=J[b.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(w),Object.keys(J).length===0&&u.delete(V)}i.remove(w)}function S(w){const b=i.get(w);n.deleteTexture(b.__webglTexture);const V=w.source,J=u.get(V);delete J[b.__cacheKey],a.memory.textures--}function M(w){const b=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let fe=0;fe<b.__webglFramebuffer[J].length;fe++)n.deleteFramebuffer(b.__webglFramebuffer[J][fe]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=w.textures;for(let J=0,fe=V.length;J<fe;J++){const he=i.get(V[J]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(V[J])}i.remove(w)}let L=0;function U(){L=0}function X(){const w=L;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),L+=1,w}function Z(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Y(w,b){const V=i.get(w);if(w.isVideoTexture&&H(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(V,w,b);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function Q(w,b){const V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){N(V,w,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function te(w,b){const V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){N(V,w,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function ee(w,b){const V=i.get(w);if(w.version>0&&V.__version!==w.version){O(V,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const xe={[Nl]:n.REPEAT,[Pr]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},me={[zn]:n.NEAREST,[am]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[wc]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},we={[dm]:n.NEVER,[xm]:n.ALWAYS,[um]:n.LESS,[Yf]:n.LEQUAL,[fm]:n.EQUAL,[gm]:n.GEQUAL,[pm]:n.GREATER,[mm]:n.NOTEQUAL};function De(w,b){if(b.type===vi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===xi||b.magFilter===wc||b.magFilter===ta||b.magFilter===kr||b.minFilter===xi||b.minFilter===wc||b.minFilter===ta||b.minFilter===kr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,xe[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,xe[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,xe[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,me[b.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,me[b.minFilter]),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,we[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==ta&&b.minFilter!==kr||b.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(w,b){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));const J=b.source;let fe=u.get(J);fe===void 0&&(fe={},u.set(J,fe));const he=Z(b);if(he!==w.__cacheKey){fe[he]===void 0&&(fe[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),fe[he].usedTimes++;const Ke=fe[w.__cacheKey];Ke!==void 0&&(fe[w.__cacheKey].usedTimes--,Ke.usedTimes===0&&S(b)),w.__cacheKey=he,w.__webglTexture=fe[he].texture}return V}function ae(w,b,V){return Math.floor(Math.floor(w/V)/b)}function _e(w,b,V,J){const he=w.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,J,b.data);else{he.sort((ye,Fe)=>ye.start-Fe.start);let Ke=0;for(let ye=1;ye<he.length;ye++){const Fe=he[Ke],et=he[ye],Ye=Fe.start+Fe.count,Ue=ae(et.start,b.width,4),st=ae(Fe.start,b.width,4);et.start<=Ye+1&&Ue===st&&ae(et.start+et.count-1,b.width,4)===Ue?Fe.count=Math.max(Fe.count,et.start+et.count-Fe.start):(++Ke,he[Ke]=et)}he.length=Ke+1;const Ae=n.getParameter(n.UNPACK_ROW_LENGTH),Ve=n.getParameter(n.UNPACK_SKIP_PIXELS),We=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let ye=0,Fe=he.length;ye<Fe;ye++){const et=he[ye],Ye=Math.floor(et.start/4),Ue=Math.ceil(et.count/4),st=Ye%b.width,G=Math.floor(Ye/b.width),Se=Ue,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,st,G,Se,Ce,V,J,b.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),n.pixelStorei(n.UNPACK_SKIP_ROWS,We)}}function N(w,b,V){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);const fe=Pe(w,b),he=b.source;t.bindTexture(J,w.__webglTexture,n.TEXTURE0+V);const Ke=i.get(he);if(he.version!==Ke.__version||fe===!0){t.activeTexture(n.TEXTURE0+V);const Ae=gt.getPrimaries(gt.workingColorSpace),Ve=b.colorSpace===nr?null:gt.getPrimaries(b.colorSpace),We=b.colorSpace===nr||Ae===Ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ye=x(b.image,!1,r.maxTextureSize);ye=re(b,ye);const Fe=o.convert(b.format,b.colorSpace),et=o.convert(b.type);let Ye=y(b.internalFormat,Fe,et,b.colorSpace,b.isVideoTexture);De(J,b);let Ue;const st=b.mipmaps,G=b.isVideoTexture!==!0,Se=Ke.__version===void 0||fe===!0,Ce=he.dataReady,Be=R(b,ye);if(b.isDepthTexture)Ye=_(b.format===Ds,b.type),Se&&(G?t.texStorage2D(n.TEXTURE_2D,1,Ye,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Fe,et,null));else if(b.isDataTexture)if(st.length>0){G&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,Ye,st[0].width,st[0].height);for(let be=0,pe=st.length;be<pe;be++)Ue=st[be],G?Ce&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Fe,et,Ue.data):t.texImage2D(n.TEXTURE_2D,be,Ye,Ue.width,Ue.height,0,Fe,et,Ue.data);b.generateMipmaps=!1}else G?(Se&&t.texStorage2D(n.TEXTURE_2D,Be,Ye,ye.width,ye.height),Ce&&_e(b,ye,Fe,et)):t.texImage2D(n.TEXTURE_2D,0,Ye,ye.width,ye.height,0,Fe,et,ye.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ye,st[0].width,st[0].height,ye.depth);for(let be=0,pe=st.length;be<pe;be++)if(Ue=st[be],b.format!==oi)if(Fe!==null)if(G){if(Ce)if(b.layerUpdates.size>0){const Xe=Cu(Ue.width,Ue.height,b.format,b.type);for(const it of b.layerUpdates){const It=Ue.data.subarray(it*Xe/Ue.data.BYTES_PER_ELEMENT,(it+1)*Xe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,it,Ue.width,Ue.height,1,Fe,It)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,ye.depth,Fe,Ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,Ye,Ue.width,Ue.height,ye.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,Ue.width,Ue.height,ye.depth,Fe,et,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,Ye,Ue.width,Ue.height,ye.depth,0,Fe,et,Ue.data)}else{G&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,Ye,st[0].width,st[0].height);for(let be=0,pe=st.length;be<pe;be++)Ue=st[be],b.format!==oi?Fe!==null?G?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Fe,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,be,Ye,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Ce&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ue.width,Ue.height,Fe,et,Ue.data):t.texImage2D(n.TEXTURE_2D,be,Ye,Ue.width,Ue.height,0,Fe,et,Ue.data)}else if(b.isDataArrayTexture)if(G){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ye,ye.width,ye.height,ye.depth),Ce)if(b.layerUpdates.size>0){const be=Cu(ye.width,ye.height,b.format,b.type);for(const pe of b.layerUpdates){const Xe=ye.data.subarray(pe*be/ye.data.BYTES_PER_ELEMENT,(pe+1)*be/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,ye.width,ye.height,1,Fe,et,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Fe,et,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ye,ye.width,ye.height,ye.depth,0,Fe,et,ye.data);else if(b.isData3DTexture)G?(Se&&t.texStorage3D(n.TEXTURE_3D,Be,Ye,ye.width,ye.height,ye.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Fe,et,ye.data)):t.texImage3D(n.TEXTURE_3D,0,Ye,ye.width,ye.height,ye.depth,0,Fe,et,ye.data);else if(b.isFramebufferTexture){if(Se)if(G)t.texStorage2D(n.TEXTURE_2D,Be,Ye,ye.width,ye.height);else{let be=ye.width,pe=ye.height;for(let Xe=0;Xe<Be;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,Ye,be,pe,0,Fe,et,null),be>>=1,pe>>=1}}else if(st.length>0){if(G&&Se){const be=de(st[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ye,be.width,be.height)}for(let be=0,pe=st.length;be<pe;be++)Ue=st[be],G?Ce&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Fe,et,Ue):t.texImage2D(n.TEXTURE_2D,be,Ye,Fe,et,Ue);b.generateMipmaps=!1}else if(G){if(Se){const be=de(ye);t.texStorage2D(n.TEXTURE_2D,Be,Ye,be.width,be.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,et,ye)}else t.texImage2D(n.TEXTURE_2D,0,Ye,Fe,et,ye);g(b)&&p(J),Ke.__version=he.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function O(w,b,V){if(b.image.length!==6)return;const J=Pe(w,b),fe=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+V);const he=i.get(fe);if(fe.version!==he.__version||J===!0){t.activeTexture(n.TEXTURE0+V);const Ke=gt.getPrimaries(gt.workingColorSpace),Ae=b.colorSpace===nr?null:gt.getPrimaries(b.colorSpace),Ve=b.colorSpace===nr||Ke===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const We=b.isCompressedTexture||b.image[0].isCompressedTexture,ye=b.image[0]&&b.image[0].isDataTexture,Fe=[];for(let pe=0;pe<6;pe++)!We&&!ye?Fe[pe]=x(b.image[pe],!0,r.maxCubemapSize):Fe[pe]=ye?b.image[pe].image:b.image[pe],Fe[pe]=re(b,Fe[pe]);const et=Fe[0],Ye=o.convert(b.format,b.colorSpace),Ue=o.convert(b.type),st=y(b.internalFormat,Ye,Ue,b.colorSpace),G=b.isVideoTexture!==!0,Se=he.__version===void 0||J===!0,Ce=fe.dataReady;let Be=R(b,et);De(n.TEXTURE_CUBE_MAP,b);let be;if(We){G&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,st,et.width,et.height);for(let pe=0;pe<6;pe++){be=Fe[pe].mipmaps;for(let Xe=0;Xe<be.length;Xe++){const it=be[Xe];b.format!==oi?Ye!==null?G?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,it.width,it.height,Ye,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,0,0,it.width,it.height,Ye,Ue,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe,st,it.width,it.height,0,Ye,Ue,it.data)}}}else{if(be=b.mipmaps,G&&Se){be.length>0&&Be++;const pe=de(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,st,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ye){G?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Fe[pe].width,Fe[pe].height,Ye,Ue,Fe[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,st,Fe[pe].width,Fe[pe].height,0,Ye,Ue,Fe[pe].data);for(let Xe=0;Xe<be.length;Xe++){const It=be[Xe].image[pe].image;G?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,It.width,It.height,Ye,Ue,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,st,It.width,It.height,0,Ye,Ue,It.data)}}else{G?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ye,Ue,Fe[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,st,Ye,Ue,Fe[pe]);for(let Xe=0;Xe<be.length;Xe++){const it=be[Xe];G?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,0,0,Ye,Ue,it.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Xe+1,st,Ye,Ue,it.image[pe])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),he.__version=fe.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function j(w,b,V,J,fe,he){const Ke=o.convert(V.format,V.colorSpace),Ae=o.convert(V.type),Ve=y(V.internalFormat,Ke,Ae,V.colorSpace),We=i.get(b),ye=i.get(V);if(ye.__renderTarget=b,!We.__hasExternalTextures){const Fe=Math.max(1,b.width>>he),et=Math.max(1,b.height>>he);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,he,Ve,Fe,et,b.depth,0,Ke,Ae,null):t.texImage2D(fe,he,Ve,Fe,et,0,Ke,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,fe,ye.__webglTexture,0,F(b)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,fe,ye.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(w,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer){const J=b.depthTexture,fe=J&&J.isDepthTexture?J.type:null,he=_(b.stencilBuffer,fe),Ke=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=F(b);z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,he,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ke,n.RENDERBUFFER,w)}else{const J=b.textures;for(let fe=0;fe<J.length;fe++){const he=J[fe],Ke=o.convert(he.format,he.colorSpace),Ae=o.convert(he.type),Ve=y(he.internalFormat,Ke,Ae,he.colorSpace),We=F(b);V&&z(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ve,b.width,b.height):z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ve,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ve,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function D(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);const fe=J.__webglTexture,he=F(b);if(b.depthTexture.format===Ls)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(b.depthTexture.format===Ds)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ie(w){const b=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",fe)};J.addEventListener("dispose",fe),b.__depthDisposeCallback=fe}b.__boundDepthTexture=J}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=w.texture.mipmaps;J&&J.length>0?D(b.__webglFramebuffer[0],w):D(b.__webglFramebuffer,w)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[J],w,!1);else{const fe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,he)}}else{const J=w.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,w,!1);else{const fe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(w,b,V){const J=i.get(w);b!==void 0&&j(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ie(w)}function C(w){const b=w.texture,V=i.get(w),J=i.get(b);w.addEventListener("dispose",I);const fe=w.textures,he=w.isWebGLCubeRenderTarget===!0,Ke=fe.length>1;if(Ke||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Ae]=[];for(let Ve=0;Ve<b.mipmaps.length;Ve++)V.__webglFramebuffer[Ae][Ve]=n.createFramebuffer()}else V.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)V.__webglFramebuffer[Ae]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ke)for(let Ae=0,Ve=fe.length;Ae<Ve;Ae++){const We=i.get(fe[Ae]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&z(w)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ae=0;Ae<fe.length;Ae++){const Ve=fe[Ae];V.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae]);const We=o.convert(Ve.format,Ve.colorSpace),ye=o.convert(Ve.type),Fe=y(Ve.internalFormat,We,ye,Ve.colorSpace,w.isXRRenderTarget===!0),et=F(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ve=0;Ve<b.mipmaps.length;Ve++)j(V.__webglFramebuffer[Ae][Ve],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ve);else j(V.__webglFramebuffer[Ae],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let Ae=0,Ve=fe.length;Ae<Ve;Ae++){const We=fe[Ae],ye=i.get(We);let Fe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Fe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ye.__webglTexture),De(Fe,We),j(V.__webglFramebuffer,w,We,n.COLOR_ATTACHMENT0+Ae,Fe,0),g(We)&&p(Fe)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ae=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,J.__webglTexture),De(Ae,b),b.mipmaps&&b.mipmaps.length>0)for(let Ve=0;Ve<b.mipmaps.length;Ve++)j(V.__webglFramebuffer[Ve],w,b,n.COLOR_ATTACHMENT0,Ae,Ve);else j(V.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,Ae,0);g(b)&&p(Ae),t.unbindTexture()}w.depthBuffer&&ie(w)}function $(w){const b=w.textures;for(let V=0,J=b.length;V<J;V++){const fe=b[V];if(g(fe)){const he=v(w),Ke=i.get(fe).__webglTexture;t.bindTexture(he,Ke),p(he),t.unbindTexture()}}}const q=[],P=[];function E(w){if(w.samples>0){if(z(w)===!1){const b=w.textures,V=w.width,J=w.height;let fe=n.COLOR_BUFFER_BIT;const he=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ke=i.get(w),Ae=b.length>1;if(Ae)for(let We=0;We<b.length;We++)t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer);const Ve=w.texture.mipmaps;Ve&&Ve.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let We=0;We<b.length;We++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[We]);const ye=i.get(b[We]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,V,J,0,0,V,J,fe,n.NEAREST),l===!0&&(q.length=0,P.length=0,q.push(n.COLOR_ATTACHMENT0+We),w.depthBuffer&&w.resolveDepthBuffer===!1&&(q.push(he),P.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let We=0;We<b.length;We++){t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[We]);const ye=i.get(b[We]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+We,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function F(w){return Math.min(r.maxSamples,w.samples)}function z(w){const b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(w){const b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function re(w,b){const V=w.colorSpace,J=w.format,fe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==Oo&&V!==nr&&(gt.getTransfer(V)===At?(J!==oi||fe!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function de(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=te,this.setTextureCube=ee,this.rebindTextures=le,this.setupRenderTarget=C,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=E,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=j,this.useMultisampledRTT=z}function T_(n,e){function t(i,r=nr){let o;const a=gt.getTransfer(r);if(i===Si)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gf)return n.BYTE;if(i===Hf)return n.SHORT;if(i===Ps)return n.UNSIGNED_SHORT;if(i===Hh)return n.INT;if(i===Nr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Xs)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===qf)return n.RGB;if(i===oi)return n.RGBA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===qh)return n.RED_INTEGER;if(i===Kf)return n.RG;if(i===Kh)return n.RG_INTEGER;if(i===Yh)return n.RGBA_INTEGER;if(i===Da||i===Ia||i===Ua||i===Na)if(a===At)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Da)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Da)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===zl||i===Bl||i===Gl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ol)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Vl||i===Wl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Hl||i===Vl)return a===At?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Wl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xl||i===ql||i===Kl||i===Yl||i===jl||i===Jl||i===Zl||i===$l||i===Ql||i===eh||i===th||i===nh||i===ih||i===rh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eh)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===th)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nh)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ih)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rh)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oh||i===sh||i===ah)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===oh)return a===At?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ch||i===lh||i===hh||i===dh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===ch)return o.COMPRESSED_RED_RGTC1_EXT;if(i===lh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new sp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qi({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends Ko{constructor(e,t){super();const i=this;let r=null,o=1,a=null,s="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new C_,p={},v=t.getContextAttributes();let y=null,_=null;const R=[],A=[],I=new Te;let k=null;const S=new En;S.viewport=new Rt;const M=new En;M.viewport=new Rt;const L=[S,M],U=new Z1;let X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let O=R[N];return O===void 0&&(O=new Wc,R[N]=O),O.getTargetRaySpace()},this.getControllerGrip=function(N){let O=R[N];return O===void 0&&(O=new Wc,R[N]=O),O.getGripSpace()},this.getHand=function(N){let O=R[N];return O===void 0&&(O=new Wc,R[N]=O),O.getHandSpace()};function Y(N){const O=A.indexOf(N.inputSource);if(O===-1)return;const j=R[O];j!==void 0&&(j.update(N.inputSource,N.frame,c||a),j.dispatchEvent({type:N.type,data:N.inputSource}))}function Q(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",te);for(let N=0;N<R.length;N++){const O=A[N];O!==null&&(A[N]=null,R[N].disconnect(O))}X=null,Z=null,g.reset();for(const N in p)delete p[N];e.setRenderTarget(y),f=null,u=null,d=null,r=null,_=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){o=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,oe=null,D=null;v.depth&&(D=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?Ds:Ls,oe=v.stencil?ks:Nr);const ie={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(ie),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Fr(u.textureWidth,u.textureHeight,{format:oi,type:Si,depthTexture:new op(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Fr(f.framebufferWidth,f.framebufferHeight,{format:oi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(N){for(let O=0;O<N.removed.length;O++){const j=N.removed[O],oe=A.indexOf(j);oe>=0&&(A[oe]=null,R[oe].disconnect(j))}for(let O=0;O<N.added.length;O++){const j=N.added[O];let oe=A.indexOf(j);if(oe===-1){for(let ie=0;ie<R.length;ie++)if(ie>=A.length){A.push(j),oe=ie;break}else if(A[ie]===null){A[ie]=j,oe=ie;break}if(oe===-1)break}const D=R[oe];D&&D.connect(j)}}const ee=new B,xe=new B;function me(N,O,j){ee.setFromMatrixPosition(O.matrixWorld),xe.setFromMatrixPosition(j.matrixWorld);const oe=ee.distanceTo(xe),D=O.projectionMatrix.elements,ie=j.projectionMatrix.elements,le=D[14]/(D[10]-1),C=D[14]/(D[10]+1),$=(D[9]+1)/D[5],q=(D[9]-1)/D[5],P=(D[8]-1)/D[0],E=(ie[8]+1)/ie[0],F=le*P,z=le*E,H=oe/(-P+E),re=H*-P;if(O.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(re),N.translateZ(H),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),D[10]===-1)N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const de=le+H,w=C+H,b=F-re,V=z+(oe-re),J=$*C/w*de,fe=q*C/w*de;N.projectionMatrix.makePerspective(b,V,J,fe,de,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function we(N,O){O===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(O.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let O=N.near,j=N.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(j=g.depthFar)),U.near=M.near=S.near=O,U.far=M.far=S.far=j,(X!==U.near||Z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,Z=U.far),U.layers.mask=N.layers.mask|6,S.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;const oe=N.parent,D=U.cameras;we(U,oe);for(let ie=0;ie<D.length;ie++)we(D[ie],oe);D.length===2?me(U,S,M):U.projectionMatrix.copy(S.projectionMatrix),De(N,U,oe)};function De(N,O,j){j===null?N.matrix.copy(O.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(O.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(O.projectionMatrix),N.projectionMatrixInverse.copy(O.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Is*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(N){return p[N]};let Pe=null;function ae(N,O){if(h=O.getViewerPose(c||a),m=O,h!==null){const j=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let oe=!1;j.length!==U.cameras.length&&(U.cameras.length=0,oe=!0);for(let C=0;C<j.length;C++){const $=j[C];let q=null;if(f!==null)q=f.getViewport($);else{const E=d.getViewSubImage(u,$);q=E.viewport,C===0&&(e.setRenderTargetTextures(_,E.colorTexture,E.depthStencilTexture),e.setRenderTarget(_))}let P=L[C];P===void 0&&(P=new En,P.layers.enable(C),P.viewport=new Rt,L[C]=P),P.matrix.fromArray($.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray($.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(q.x,q.y,q.width,q.height),C===0&&(U.matrix.copy(P.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),oe===!0&&U.cameras.push(P)}const D=r.enabledFeatures;if(D&&D.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const C=d.getDepthInformation(j[0]);C&&C.isValid&&C.texture&&g.init(C,r.renderState)}if(D&&D.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<j.length;C++){const $=j[C].camera;if($){let q=p[$];q||(q=new sp,p[$]=q);const P=d.getCameraImage($);q.sourceTexture=P}}}}for(let j=0;j<R.length;j++){const oe=A[j],D=R[j];oe!==null&&D!==void 0&&D.update(oe,O,c||a)}Pe&&Pe(N,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}const _e=new _p;_e.setAnimationLoop(ae),this.setAnimationLoop=function(N){Pe=N},this.dispose=function(){}}}const _r=new Zn,k_=new Ct;function L_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tp(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,_r.copy(_),_r.x*=-1,_r.y*=-1,_r.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),g.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(_r)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function D_(n,e,t,i){let r={},o={},a=[];const s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=r[v.id];_===void 0&&(m(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",g));const R=y.program;i.updateUBOMapping(v,R);const A=e.render.frame;o[v.id]!==A&&(u(v),o[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const _=n.createBuffer(),R=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=r[v.id],_=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,I=_.length;A<I;A++){const k=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=k.length;S<M;S++){const L=k[S];if(f(L,A,S,R)===!0){const U=L.__offset,X=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let Y=0;Y<X.length;Y++){const Q=X[Y],te=x(Q);typeof Q=="number"||typeof Q=="boolean"?(L.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,U+Z,L.__data)):Q.isMatrix3?(L.__data[0]=Q.elements[0],L.__data[1]=Q.elements[1],L.__data[2]=Q.elements[2],L.__data[3]=0,L.__data[4]=Q.elements[3],L.__data[5]=Q.elements[4],L.__data[6]=Q.elements[5],L.__data[7]=0,L.__data[8]=Q.elements[6],L.__data[9]=Q.elements[7],L.__data[10]=Q.elements[8],L.__data[11]=0):(Q.toArray(L.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,_,R){const A=v.value,I=y+"_"+_;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{const k=R[I];if(typeof A=="number"||typeof A=="boolean"){if(k!==A)return R[I]=A,!0}else if(k.equals(A)===!1)return k.copy(A),!0}return!1}function m(v){const y=v.uniforms;let _=0;const R=16;for(let I=0,k=y.length;I<k;I++){const S=Array.isArray(y[I])?y[I]:[y[I]];for(let M=0,L=S.length;M<L;M++){const U=S[M],X=Array.isArray(U.value)?U.value:[U.value];for(let Z=0,Y=X.length;Z<Y;Z++){const Q=X[Z],te=x(Q),ee=_%R,xe=ee%te.boundary,me=ee+xe;_+=xe,me!==0&&R-me<te.storage&&(_+=R-me),U.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=te.storage}}}const A=_%R;return A>0&&(_+=R-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},o={}}return{bind:l,update:c,dispose:p}}class Sp{constructor(e={}){const{canvas:t=Im(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let R=!1;this._outputColorSpace=Ln;let A=0,I=0,k=null,S=-1,M=null;const L=new Rt,U=new Rt;let X=null;const Z=new lt(0);let Y=0,Q=t.width,te=t.height,ee=1,xe=null,me=null;const we=new Rt(0,0,Q,te),De=new Rt(0,0,Q,te);let Pe=!1;const ae=new td;let _e=!1,N=!1;const O=new Ct,j=new B,oe=new Rt,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function le(){return k===null?ee:1}let C=i;function $(T,W){return t.getContext(T,W)}try{const T={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gh}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",be,!1),C===null){const W="webgl2";if(C=$(W,T),C===null)throw $(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let q,P,E,F,z,H,re,de,w,b,V,J,fe,he,Ke,Ae,Ve,We,ye,Fe,et,Ye,Ue,st;function G(){q=new W2(C),q.init(),Ye=new T_(C,q),P=new F2(C,q,e,Ye),E=new S_(C,q),P.reversedDepthBuffer&&u&&E.buffers.depth.setReversed(!0),F=new K2(C),z=new d_,H=new E_(C,q,E,z,P,Ye,F),re=new z2(_),de=new V2(_),w=new Q1(C),Ue=new U2(C,w),b=new X2(C,w,F,Ue),V=new j2(C,b,w,F),ye=new Y2(C,P,H),Ae=new O2(z),J=new h_(_,re,de,q,P,Ue,Ae),fe=new L_(_,z),he=new f_,Ke=new __(q),We=new I2(_,re,de,E,V,f,l),Ve=new M_(_,V,P),st=new D_(C,F,P,E),Fe=new N2(C,q,F),et=new q2(C,q,F),F.programs=J.programs,_.capabilities=P,_.extensions=q,_.properties=z,_.renderLists=he,_.shadowMap=Ve,_.state=E,_.info=F}G();const Se=new P_(_,C);this.xr=Se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(Q,te,!1))},this.getSize=function(T){return T.set(Q,te)},this.setSize=function(T,W,ne=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,te=W,t.width=Math.floor(T*ee),t.height=Math.floor(W*ee),ne===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Q*ee,te*ee).floor()},this.setDrawingBufferSize=function(T,W,ne){Q=T,te=W,ee=ne,t.width=Math.floor(T*ne),t.height=Math.floor(W*ne),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,W,ne,se){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,W,ne,se),E.viewport(L.copy(we).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,W,ne,se){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,W,ne,se),E.scissor(U.copy(De).multiplyScalar(ee).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(T){E.setScissorTest(Pe=T)},this.setOpaqueSort=function(T){xe=T},this.setTransparentSort=function(T){me=T},this.getClearColor=function(T){return T.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,ne=!0){let se=0;if(T){let K=!1;if(k!==null){const Me=k.texture.format;K=Me===Yh||Me===Kh||Me===qh}if(K){const Me=k.texture.type,Ne=Me===Si||Me===Nr||Me===Ps||Me===ks||Me===Vh||Me===Wh,Ge=We.getClearColor(),Oe=We.getClearAlpha(),Qe=Ge.r,tt=Ge.g,Ze=Ge.b;Ne?(m[0]=Qe,m[1]=tt,m[2]=Ze,m[3]=Oe,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Qe,x[1]=tt,x[2]=Ze,x[3]=Oe,C.clearBufferiv(C.COLOR,0,x))}else se|=C.COLOR_BUFFER_BIT}W&&(se|=C.DEPTH_BUFFER_BIT),ne&&(se|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",be,!1),We.dispose(),he.dispose(),Ke.dispose(),z.dispose(),re.dispose(),de.dispose(),V.dispose(),Ue.dispose(),st.dispose(),J.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",hi),Se.removeEventListener("sessionend",Fd),ur.stop()};function Ce(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const T=F.autoReset,W=Ve.enabled,ne=Ve.autoUpdate,se=Ve.needsUpdate,K=Ve.type;G(),F.autoReset=T,Ve.enabled=W,Ve.autoUpdate=ne,Ve.needsUpdate=se,Ve.type=K}function be(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){const W=T.target;W.removeEventListener("dispose",pe),Xe(W)}function Xe(T){it(T),z.remove(T)}function it(T){const W=z.get(T).programs;W!==void 0&&(W.forEach(function(ne){J.releaseProgram(ne)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,ne,se,K,Me){W===null&&(W=D);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Ge=g0(T,W,ne,se,K);E.setMaterial(se,Ne);let Oe=ne.index,Qe=1;if(se.wireframe===!0){if(Oe=b.getWireframeAttribute(ne),Oe===void 0)return;Qe=2}const tt=ne.drawRange,Ze=ne.attributes.position;let dt=tt.start*Qe,Tt=(tt.start+tt.count)*Qe;Me!==null&&(dt=Math.max(dt,Me.start*Qe),Tt=Math.min(Tt,(Me.start+Me.count)*Qe)),Oe!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,Oe.count)):Ze!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ze.count));const Ht=Tt-dt;if(Ht<0||Ht===1/0)return;Ue.setup(K,se,Ge,ne,Oe);let Nt,Pt=Fe;if(Oe!==null&&(Nt=w.get(Oe),Pt=et,Pt.setIndex(Nt)),K.isMesh)se.wireframe===!0?(E.setLineWidth(se.wireframeLinewidth*le()),Pt.setMode(C.LINES)):Pt.setMode(C.TRIANGLES);else if(K.isLine){let $e=se.linewidth;$e===void 0&&($e=1),E.setLineWidth($e*le()),K.isLineSegments?Pt.setMode(C.LINES):K.isLineLoop?Pt.setMode(C.LINE_LOOP):Pt.setMode(C.LINE_STRIP)}else K.isPoints?Pt.setMode(C.POINTS):K.isSprite&&Pt.setMode(C.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Us("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Pt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $e=K._multiDrawStarts,Ot=K._multiDrawCounts,mt=K._multiDrawCount,Rn=Oe?w.get(Oe).bytesPerElement:1,Kr=z.get(se).currentProgram.getUniforms();for(let Cn=0;Cn<mt;Cn++)Kr.setValue(C,"_gl_DrawID",Cn),Pt.render($e[Cn]/Rn,Ot[Cn])}else if(K.isInstancedMesh)Pt.renderInstances(dt,Ht,K.count);else if(ne.isInstancedBufferGeometry){const $e=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ot=Math.min(ne.instanceCount,$e);Pt.renderInstances(dt,Ht,Ot)}else Pt.render(dt,Ht)};function It(T,W,ne){T.transparent===!0&&T.side===pi&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,ea(T,W,ne),T.side=Xi,T.needsUpdate=!0,ea(T,W,ne),T.side=pi):ea(T,W,ne)}this.compile=function(T,W,ne=null){ne===null&&(ne=T),p=Ke.get(ne),p.init(W),y.push(p),ne.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),T!==ne&&T.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const se=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Me=K.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){const Ge=Me[Ne];It(Ge,ne,K),se.add(Ge)}else It(Me,ne,K),se.add(Me)}),p=y.pop(),se},this.compileAsync=function(T,W,ne=null){const se=this.compile(T,W,ne);return new Promise(K=>{function Me(){if(se.forEach(function(Ne){z.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){K(T);return}setTimeout(Me,10)}q.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let wt=null;function Ai(T){wt&&wt(T)}function hi(){ur.stop()}function Fd(){ur.start()}const ur=new _p;ur.setAnimationLoop(Ai),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(T){wt=T,Se.setAnimationLoop(T),T===null?ur.stop():ur.start()},Se.addEventListener("sessionstart",hi),Se.addEventListener("sessionend",Fd),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(W),W=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,W,k),p=Ke.get(T,y.length),p.init(W),y.push(p),O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ae.setFromProjectionMatrix(O,_i,W.reversedDepth),N=this.localClippingEnabled,_e=Ae.init(this.clippingPlanes,N),g=he.get(T,v.length),g.init(),v.push(g),Se.enabled===!0&&Se.isPresenting===!0){const Me=_.xr.getDepthSensingMesh();Me!==null&&bc(Me,W,-1/0,_.sortObjects)}bc(T,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(xe,me),ie=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,ie&&We.addToRenderList(g,T),this.info.render.frame++,_e===!0&&Ae.beginShadows();const ne=p.state.shadowsArray;Ve.render(ne,T,W),_e===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=g.opaque,K=g.transmissive;if(p.setupLights(),W.isArrayCamera){const Me=W.cameras;if(K.length>0)for(let Ne=0,Ge=Me.length;Ne<Ge;Ne++){const Oe=Me[Ne];zd(se,K,T,Oe)}ie&&We.render(T);for(let Ne=0,Ge=Me.length;Ne<Ge;Ne++){const Oe=Me[Ne];Od(g,T,Oe,Oe.viewport)}}else K.length>0&&zd(se,K,T,W),ie&&We.render(T),Od(g,T,W);k!==null&&I===0&&(H.updateMultisampleRenderTarget(k),H.updateRenderTargetMipmap(k)),T.isScene===!0&&T.onAfterRender(_,T,W),Ue.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],_e===!0&&Ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function bc(T,W,ne,se){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ae.intersectsSprite(T)){se&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);const Ne=V.update(T),Ge=T.material;Ge.visible&&g.push(T,Ne,Ge,ne,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ae.intersectsObject(T))){const Ne=V.update(T),Ge=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(Ge)){const Oe=Ne.groups;for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const Ze=Oe[Qe],dt=Ge[Ze.materialIndex];dt&&dt.visible&&g.push(T,Ne,dt,ne,oe.z,Ze)}}else Ge.visible&&g.push(T,Ne,Ge,ne,oe.z,null)}}const Me=T.children;for(let Ne=0,Ge=Me.length;Ne<Ge;Ne++)bc(Me[Ne],W,ne,se)}function Od(T,W,ne,se){const K=T.opaque,Me=T.transmissive,Ne=T.transparent;p.setupLightsView(ne),_e===!0&&Ae.setGlobalState(_.clippingPlanes,ne),se&&E.viewport(L.copy(se)),K.length>0&&Qs(K,W,ne),Me.length>0&&Qs(Me,W,ne),Ne.length>0&&Qs(Ne,W,ne),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function zd(T,W,ne,se){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Fr(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Xs:Si,minFilter:kr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const Me=p.state.transmissionRenderTarget[se.id],Ne=se.viewport||L;Me.setSize(Ne.z*_.transmissionResolutionScale,Ne.w*_.transmissionResolutionScale);const Ge=_.getRenderTarget(),Oe=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(Me),_.getClearColor(Z),Y=_.getClearAlpha(),Y<1&&_.setClearColor(16777215,.5),_.clear(),ie&&We.render(ne);const tt=_.toneMapping;_.toneMapping=or;const Ze=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),_e===!0&&Ae.setGlobalState(_.clippingPlanes,se),Qs(T,ne,se),H.updateMultisampleRenderTarget(Me),H.updateRenderTargetMipmap(Me),q.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Tt=0,Ht=W.length;Tt<Ht;Tt++){const Nt=W[Tt],Pt=Nt.object,$e=Nt.geometry,Ot=Nt.material,mt=Nt.group;if(Ot.side===pi&&Pt.layers.test(se.layers)){const Rn=Ot.side;Ot.side=yn,Ot.needsUpdate=!0,Bd(Pt,ne,se,$e,Ot,mt),Ot.side=Rn,Ot.needsUpdate=!0,dt=!0}}dt===!0&&(H.updateMultisampleRenderTarget(Me),H.updateRenderTargetMipmap(Me))}_.setRenderTarget(Ge,Oe,Qe),_.setClearColor(Z,Y),Ze!==void 0&&(se.viewport=Ze),_.toneMapping=tt}function Qs(T,W,ne){const se=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Me=T.length;K<Me;K++){const Ne=T[K],Ge=Ne.object,Oe=Ne.geometry,Qe=Ne.group;let tt=Ne.material;tt.allowOverride===!0&&se!==null&&(tt=se),Ge.layers.test(ne.layers)&&Bd(Ge,W,ne,Oe,tt,Qe)}}function Bd(T,W,ne,se,K,Me){T.onBeforeRender(_,W,ne,se,K,Me),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(_,W,ne,se,T,Me),K.transparent===!0&&K.side===pi&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,_.renderBufferDirect(ne,W,se,K,T,Me),K.side=Xi,K.needsUpdate=!0,_.renderBufferDirect(ne,W,se,K,T,Me),K.side=pi):_.renderBufferDirect(ne,W,se,K,T,Me),T.onAfterRender(_,W,ne,se,K,Me)}function ea(T,W,ne){W.isScene!==!0&&(W=D);const se=z.get(T),K=p.state.lights,Me=p.state.shadowsArray,Ne=K.state.version,Ge=J.getParameters(T,K.state,Me,W,ne),Oe=J.getProgramCacheKey(Ge);let Qe=se.programs;se.environment=T.isMeshStandardMaterial?W.environment:null,se.fog=W.fog,se.envMap=(T.isMeshStandardMaterial?de:re).get(T.envMap||se.environment),se.envMapRotation=se.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Qe===void 0&&(T.addEventListener("dispose",pe),Qe=new Map,se.programs=Qe);let tt=Qe.get(Oe);if(tt!==void 0){if(se.currentProgram===tt&&se.lightsStateVersion===Ne)return Hd(T,Ge),tt}else Ge.uniforms=J.getUniforms(T),T.onBeforeCompile(Ge,_),tt=J.acquireProgram(Ge,Oe),Qe.set(Oe,tt),se.uniforms=Ge.uniforms;const Ze=se.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ze.clippingPlanes=Ae.uniform),Hd(T,Ge),se.needsLights=v0(T),se.lightsStateVersion=Ne,se.needsLights&&(Ze.ambientLightColor.value=K.state.ambient,Ze.lightProbe.value=K.state.probe,Ze.directionalLights.value=K.state.directional,Ze.directionalLightShadows.value=K.state.directionalShadow,Ze.spotLights.value=K.state.spot,Ze.spotLightShadows.value=K.state.spotShadow,Ze.rectAreaLights.value=K.state.rectArea,Ze.ltc_1.value=K.state.rectAreaLTC1,Ze.ltc_2.value=K.state.rectAreaLTC2,Ze.pointLights.value=K.state.point,Ze.pointLightShadows.value=K.state.pointShadow,Ze.hemisphereLights.value=K.state.hemi,Ze.directionalShadowMap.value=K.state.directionalShadowMap,Ze.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ze.spotShadowMap.value=K.state.spotShadowMap,Ze.spotLightMatrix.value=K.state.spotLightMatrix,Ze.spotLightMap.value=K.state.spotLightMap,Ze.pointShadowMap.value=K.state.pointShadowMap,Ze.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=tt,se.uniformsList=null,tt}function Gd(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=Fa.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Hd(T,W){const ne=z.get(T);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function g0(T,W,ne,se,K){W.isScene!==!0&&(W=D),H.resetTextureUnits();const Me=W.fog,Ne=se.isMeshStandardMaterial?W.environment:null,Ge=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Oo,Oe=(se.isMeshStandardMaterial?de:re).get(se.envMap||Ne),Qe=se.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ze=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,Tt=!!ne.morphAttributes.color;let Ht=or;se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ht=_.toneMapping);const Nt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pt=Nt!==void 0?Nt.length:0,$e=z.get(se),Ot=p.state.lights;if(_e===!0&&(N===!0||T!==M)){const mn=T===M&&se.id===S;Ae.setState(se,T,mn)}let mt=!1;se.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Ot.state.version||$e.outputColorSpace!==Ge||K.isBatchedMesh&&$e.batching===!1||!K.isBatchedMesh&&$e.batching===!0||K.isBatchedMesh&&$e.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&$e.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&$e.instancing===!1||!K.isInstancedMesh&&$e.instancing===!0||K.isSkinnedMesh&&$e.skinning===!1||!K.isSkinnedMesh&&$e.skinning===!0||K.isInstancedMesh&&$e.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$e.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&$e.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&$e.instancingMorph===!1&&K.morphTexture!==null||$e.envMap!==Oe||se.fog===!0&&$e.fog!==Me||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ae.numPlanes||$e.numIntersection!==Ae.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==tt||$e.morphTargets!==Ze||$e.morphNormals!==dt||$e.morphColors!==Tt||$e.toneMapping!==Ht||$e.morphTargetsCount!==Pt)&&(mt=!0):(mt=!0,$e.__version=se.version);let Rn=$e.currentProgram;mt===!0&&(Rn=ea(se,W,K));let Kr=!1,Cn=!1,es=!1;const zt=Rn.getUniforms(),Vn=$e.uniforms;if(E.useProgram(Rn.program)&&(Kr=!0,Cn=!0,es=!0),se.id!==S&&(S=se.id,Cn=!0),Kr||M!==T){E.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),zt.setValue(C,"projectionMatrix",T.projectionMatrix),zt.setValue(C,"viewMatrix",T.matrixWorldInverse);const wn=zt.map.cameraPosition;wn!==void 0&&wn.setValue(C,j.setFromMatrixPosition(T.matrixWorld)),P.logarithmicDepthBuffer&&zt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&zt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Cn=!0,es=!0)}if(K.isSkinnedMesh){zt.setOptional(C,K,"bindMatrix"),zt.setOptional(C,K,"bindMatrixInverse");const mn=K.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),zt.setValue(C,"boneTexture",mn.boneTexture,H))}K.isBatchedMesh&&(zt.setOptional(C,K,"batchingTexture"),zt.setValue(C,"batchingTexture",K._matricesTexture,H),zt.setOptional(C,K,"batchingIdTexture"),zt.setValue(C,"batchingIdTexture",K._indirectTexture,H),zt.setOptional(C,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(C,"batchingColorTexture",K._colorsTexture,H));const Wn=ne.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ye.update(K,ne,Rn),(Cn||$e.receiveShadow!==K.receiveShadow)&&($e.receiveShadow=K.receiveShadow,zt.setValue(C,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Vn.envMap.value=Oe,Vn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&W.environment!==null&&(Vn.envMapIntensity.value=W.environmentIntensity),Cn&&(zt.setValue(C,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&x0(Vn,es),Me&&se.fog===!0&&fe.refreshFogUniforms(Vn,Me),fe.refreshMaterialUniforms(Vn,se,ee,te,p.state.transmissionRenderTarget[T.id]),Fa.upload(C,Gd($e),Vn,H)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Fa.upload(C,Gd($e),Vn,H),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&zt.setValue(C,"center",K.center),zt.setValue(C,"modelViewMatrix",K.modelViewMatrix),zt.setValue(C,"normalMatrix",K.normalMatrix),zt.setValue(C,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const mn=se.uniformsGroups;for(let wn=0,Mc=mn.length;wn<Mc;wn++){const fr=mn[wn];st.update(fr,Rn),st.bind(fr,Rn)}}return Rn}function x0(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function v0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,W,ne){const se=z.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),z.get(T.texture).__webglTexture=W,z.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ne,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const ne=z.get(T);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0};const _0=C.createFramebuffer();this.setRenderTarget=function(T,W=0,ne=0){k=T,A=W,I=ne;let se=!0,K=null,Me=!1,Ne=!1;if(T){const Oe=z.get(T);if(Oe.__useDefaultFramebuffer!==void 0)E.bindFramebuffer(C.FRAMEBUFFER,null),se=!1;else if(Oe.__webglFramebuffer===void 0)H.setupRenderTarget(T);else if(Oe.__hasExternalTextures)H.rebindTextures(T,z.get(T.texture).__webglTexture,z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ze=T.depthTexture;if(Oe.__boundDepthTexture!==Ze){if(Ze!==null&&z.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(T)}}const Qe=T.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);const tt=z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(tt[W])?K=tt[W][ne]:K=tt[W],Me=!0):T.samples>0&&H.useMultisampledRTT(T)===!1?K=z.get(T).__webglMultisampledFramebuffer:Array.isArray(tt)?K=tt[ne]:K=tt,L.copy(T.viewport),U.copy(T.scissor),X=T.scissorTest}else L.copy(we).multiplyScalar(ee).floor(),U.copy(De).multiplyScalar(ee).floor(),X=Pe;if(ne!==0&&(K=_0),E.bindFramebuffer(C.FRAMEBUFFER,K)&&se&&E.drawBuffers(T,K),E.viewport(L),E.scissor(U),E.setScissorTest(X),Me){const Oe=z.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,ne)}else if(Ne){const Oe=W;for(let Qe=0;Qe<T.textures.length;Qe++){const tt=z.get(T.textures[Qe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,ne,Oe)}}else if(T!==null&&ne!==0){const Oe=z.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,ne)}S=-1},this.readRenderTargetPixels=function(T,W,ne,se,K,Me,Ne,Ge=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){E.bindFramebuffer(C.FRAMEBUFFER,Oe);try{const Qe=T.textures[Ge],tt=Qe.format,Ze=Qe.type;if(!P.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-se&&ne>=0&&ne<=T.height-K&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ge),C.readPixels(W,ne,se,K,Ye.convert(tt),Ye.convert(Ze),Me))}finally{const Qe=k!==null?z.get(k).__webglFramebuffer:null;E.bindFramebuffer(C.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(T,W,ne,se,K,Me,Ne,Ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(W>=0&&W<=T.width-se&&ne>=0&&ne<=T.height-K){E.bindFramebuffer(C.FRAMEBUFFER,Oe);const Qe=T.textures[Ge],tt=Qe.format,Ze=Qe.type;if(!P.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.bufferData(C.PIXEL_PACK_BUFFER,Me.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ge),C.readPixels(W,ne,se,K,Ye.convert(tt),Ye.convert(Ze),0);const Tt=k!==null?z.get(k).__webglFramebuffer:null;E.bindFramebuffer(C.FRAMEBUFFER,Tt);const Ht=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Um(C,Ht,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Me),C.deleteBuffer(dt),C.deleteSync(Ht),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,ne=0){const se=Math.pow(2,-ne),K=Math.floor(T.image.width*se),Me=Math.floor(T.image.height*se),Ne=W!==null?W.x:0,Ge=W!==null?W.y:0;H.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,ne,0,0,Ne,Ge,K,Me),E.unbindTexture()};const y0=C.createFramebuffer(),b0=C.createFramebuffer();this.copyTextureToTexture=function(T,W,ne=null,se=null,K=0,Me=null){Me===null&&(K!==0?(Us("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Me=K,K=0):Me=0);let Ne,Ge,Oe,Qe,tt,Ze,dt,Tt,Ht;const Nt=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Ge=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Qe=ne.min.x,tt=ne.min.y,Ze=ne.isBox3?ne.min.z:0;else{const Wn=Math.pow(2,-K);Ne=Math.floor(Nt.width*Wn),Ge=Math.floor(Nt.height*Wn),T.isDataArrayTexture?Oe=Nt.depth:T.isData3DTexture?Oe=Math.floor(Nt.depth*Wn):Oe=1,Qe=0,tt=0,Ze=0}se!==null?(dt=se.x,Tt=se.y,Ht=se.z):(dt=0,Tt=0,Ht=0);const Pt=Ye.convert(W.format),$e=Ye.convert(W.type);let Ot;W.isData3DTexture?(H.setTexture3D(W,0),Ot=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(H.setTexture2DArray(W,0),Ot=C.TEXTURE_2D_ARRAY):(H.setTexture2D(W,0),Ot=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);const mt=C.getParameter(C.UNPACK_ROW_LENGTH),Rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Kr=C.getParameter(C.UNPACK_SKIP_PIXELS),Cn=C.getParameter(C.UNPACK_SKIP_ROWS),es=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Nt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,tt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ze);const zt=T.isDataArrayTexture||T.isData3DTexture,Vn=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const Wn=z.get(T),mn=z.get(W),wn=z.get(Wn.__renderTarget),Mc=z.get(mn.__renderTarget);E.bindFramebuffer(C.READ_FRAMEBUFFER,wn.__webglFramebuffer),E.bindFramebuffer(C.DRAW_FRAMEBUFFER,Mc.__webglFramebuffer);for(let fr=0;fr<Oe;fr++)zt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,z.get(T).__webglTexture,K,Ze+fr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,z.get(W).__webglTexture,Me,Ht+fr)),C.blitFramebuffer(Qe,tt,Ne,Ge,dt,Tt,Ne,Ge,C.DEPTH_BUFFER_BIT,C.NEAREST);E.bindFramebuffer(C.READ_FRAMEBUFFER,null),E.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||z.has(T)){const Wn=z.get(T),mn=z.get(W);E.bindFramebuffer(C.READ_FRAMEBUFFER,y0),E.bindFramebuffer(C.DRAW_FRAMEBUFFER,b0);for(let wn=0;wn<Oe;wn++)zt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wn.__webglTexture,K,Ze+wn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wn.__webglTexture,K),Vn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mn.__webglTexture,Me,Ht+wn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,mn.__webglTexture,Me),K!==0?C.blitFramebuffer(Qe,tt,Ne,Ge,dt,Tt,Ne,Ge,C.COLOR_BUFFER_BIT,C.NEAREST):Vn?C.copyTexSubImage3D(Ot,Me,dt,Tt,Ht+wn,Qe,tt,Ne,Ge):C.copyTexSubImage2D(Ot,Me,dt,Tt,Qe,tt,Ne,Ge);E.bindFramebuffer(C.READ_FRAMEBUFFER,null),E.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Vn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(Ot,Me,dt,Tt,Ht,Ne,Ge,Oe,Pt,$e,Nt.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(Ot,Me,dt,Tt,Ht,Ne,Ge,Oe,Pt,Nt.data):C.texSubImage3D(Ot,Me,dt,Tt,Ht,Ne,Ge,Oe,Pt,$e,Nt):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Me,dt,Tt,Ne,Ge,Pt,$e,Nt.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Me,dt,Tt,Nt.width,Nt.height,Pt,Nt.data):C.texSubImage2D(C.TEXTURE_2D,Me,dt,Tt,Ne,Ge,Pt,$e,Nt);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Kr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Cn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,es),Me===0&&W.generateMipmaps&&C.generateMipmap(Ot),E.unbindTexture()},this.initRenderTarget=function(T){z.get(T).__webglFramebuffer===void 0&&H.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?H.setTextureCube(T,0):T.isData3DTexture?H.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?H.setTexture2DArray(T,0):H.setTexture2D(T,0),E.unbindTexture()},this.resetState=function(){A=0,I=0,k=null,E.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const Co=32,zs=60,ud=9,Lr=20,I_=19,xh=17.6,U_=Lr*2+ud,Ep=n=>n%2===0?"two":"one";function Xr(n){if(!n.service)return;const e=Ep(n.service-1),t=e==="one"?-1:1,i=n.serviceTime,r=i<Lr?-1:1,o=ke((r<0?Lr-i:i-Lr-ud)/Lr,0,1),a=I_+r*t*271*o*o;return{path:e,z:a,sign:t,docked:o===0,holding:Math.abs(a-ot)<xh+6||(ot-a)*t>0&&(ot-a)*t<xh+102}}const fd=n=>n.phase==="arrival"||n.phase==="departure"||n.phase==="runround",lr=n=>fd(n)&&!!n.service,pd=n=>{const e=Xr(n);return e?e.holding:n.phase==="arrival"?je(n.tail+vt/2,"main").z>ot-5.5:n.job!=="roundtrip"?!1:n.phase==="runround"?n.electric>-18:n.phase==="departure"&&(n.exchangeDone?je(n.car-vt/2,"relief").z<ot+5.5:je(n.electric+Wi/2,"relief").z>ot-5.5)},vh=[10,6,5];function pn(n,e=!1){if(e?!pd(n)||n.warning<2.8:!n.heldRoad||n.timer<2.8)return!1;const t=e?0:-18,i=e?An:-18;return n.traffic.every((r,o)=>r<t-4.8-vh[o]/2||r>i+4.8+vh[o]/2)}function N_(n){if(n.service){const i=Xr(n),r=(ot-i.z)*i.sign-xh;(r>9||r<0||pn(n,!0))&&(n.serviceTime+=kt),n.serviceTime>=U_&&(n.service=0,n.serviceTime=0)}else!fd(n)&&n.elapsed>=n.booked&&n.phase!=="done"&&(n.service=1+Math.round((n.booked-Co)/zs),n.booked+=zs);const e=pd(n);n.warning=e?n.warning+kt:0;const t=[7.2,-8.5,7.2];for(let i=0;i<3;i++){const r=t[i],o=n.traffic[i],a=Math.sign(r),s=o+a*vh[i]/2,l=i!==1&&n.traffic[i===0?2:0]-o>0&&n.traffic[i===0?2:0]-o<10,c=d=>{const u=(d-s)*a;return u>5.8&&u<7};if(l||e&&c(a>0?-18:An)||n.heldRoad&&c(-18))continue;const h=o+r*kt;n.traffic[i]=h>96?-102:h<-104?89:h}}const md=-78,_h=125,Oa=245,Tp=-225,So=(vt+Wi)/2,ec=n=>n.phase==="runround"?"loop":(n.phase==="departure"||n.phase==="dispatch"||n.phase==="done")&&n.job!=="inbound"&&(n.job==="roundtrip"||!n.exchangeDone)?"relief":"main",Ap=n=>n.job==="roundtrip"||(n.job==="inbound"?n.phase==="request"||n.phase==="arrival":n.phase==="departure"&&!lr(n)),F_=n=>n.phase==="runround"||n.phase==="departure"&&(n.job==="roundtrip"?n.exchangeDone:!n.exchangeDone);function O_(n){const e=wl(md),t=wl(_h),i=ke((n.timer-2)/31,0,1);if(n.electric>42&&n.electric<50&&!pn(n,!0)){n.timer-=kt;return}n.electric=e+(t-e)*i*i*(3-2*i),n.timer>=36&&(n.phase="departure",n.timer=0,n.electric=_h)}const il=n=>n.job==="shed"&&n.phase==="approach",ef=n=>n.job==="shed"&&n.phase==="withdraw",tf=n=>n.phase==="clearLoop"||n.phase==="shove"||n.phase==="spot"&&n.heldRoad,z_=n=>ft(n)&&n.phase==="draw"||pt(n)&&n.phase==="withdraw",B_=n=>n.phase==="assemble"||n.phase==="stow"||ft(n)&&n.phase==="approach",nf=(n,e)=>n.phase==="runround"&&!lr(n)&&n.timer>=1.7&&n.electric+cr+Wi/2<=e,Rp=[{code:"D",at:-67,route:!1,direction:1,offset:ri(.32),clear:n=>il(n)&&bt(n).high<=-67},{code:"J3",at:jt-4,route:!1,direction:1,offset:ri(.3,.36),clear:n=>nf(n,jt-4)||(il(n)||tf(n)||B_(n))&&bt(n).high<=jt-4},{code:"J",at:-3.9,route:!1,direction:1,offset:ri(.3,.36),clear:n=>nf(n,-3.9)||(il(n)||tf(n))&&bt(n).high<=-3.9},{code:"T4",at:Wd,route:!1,direction:-1,offset:ms,clear:n=>(ef(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&bt(n).low>=Wd},{code:"T3",at:gs,route:"three",direction:-1,offset:ms+.055,clear:n=>z_(n)&&bt(n).low>=gs||(n.phase==="arrival"||n.phase==="departure"&&n.job!=="roundtrip")&&n.exchangeDone&&n.electric-Wi/2>=gs},{code:"W",at:ja,route:!0,direction:-1,offset:ri(.3,.45),clear:n=>pt(n)&&n.phase==="draw"&&bt(n).low>=ja},{code:"S",at:-67,route:!1,direction:-1,offset:ms,clear:n=>ef(n)&&bt(n).low>=-67}];function G_(n){const e=je(n.at,n.route,-n.direction*n.offset);return{...e,yaw:e.yaw+(n.direction>0?Math.PI:0)}}function za(n="delivery"){const e=n==="collection"||n==="outbound",t=n==="inbound"||n==="roundtrip",i=n==="shed";return{job:n,returning:!1,service:0,serviceTime:0,booked:Co,warning:0,bays:0,s:n==="grain"?140:t?-49:i?In:e?86.5:28,car:n==="grain"?Nf:t?Oa+So:i?k0:e?ar:E0,tail:t?Oa+So+vt:Oi,paired:t,tailBrake:n==="outbound",electric:t?Oa:Tp,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:t,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flagControl:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!t,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function H_(n,e){const t={...za(n),...e};if(e.booked===void 0&&t.elapsed>Co&&(t.booked=Co+Math.ceil((t.elapsed-Co)/zs)*zs),e.electricCoupled===void 0&&Gi(t)&&(t.exchangeDone=Yt(t)&&t.timer>=21,t.electricCoupled=ft(t)?t.phase==="request"||t.phase==="arrival"&&!t.exchangeDone:t.phase==="done"||t.exchangeDone,(Yt(t)||ft(t)&&t.phase==="request")&&(t.handbrake=!t.electricCoupled)),e.shedDoors===void 0&&xt(t)&&(t.phase!=="cold"||t.battery)&&(t.shedDoors=1),e.worksGate===void 0&&Ei(t)){const i=bt(t).low<Ur+.5&&bt(t).high>Ur-.5;(t.heldRoad&&t.phase!=="protect"||i)&&(t.worksGate=1)}return t}const Ut=n=>n.job==="oil",Lt=n=>n.job==="grain",li=n=>zi(n)||Lt(n),gd=n=>Lt(n)&&(n.phase==="hatch"||n.phase==="filling"||n.bays===2),xd=n=>bt(n).high<=rn-4,rf=2.75,vd=.55,Cp=16,Ba=11,xc=n=>n===0?rf:-rf,tc=n=>Math.abs(n.car+xc(n.bays)-qo)<=vd;function Pp(n){const e=n.phase==="filling"?n.timer:0,t=(i,r)=>ke(Math.min(e-i,Ba-i-e)/r,0,1);return{lid:t(0,1),spout:t(1,1),flow:e>=2&&e<Ba-2,tonnes:Cp*(n.bays+ke((e-2)/(Ba-4),0,1))}}const bs=n=>Lt(n)?"H43":Ut(n)?"T21":"B17",_d=n=>Math.abs(n.car-Gn)<=Ts,kp=n=>Ut(n)&&["pump","withdraw","transfer","done"].includes(n.phase),yd=n=>Lt(n)&&!qr(n)&&n.s>115||Ut(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),bd=18;function Lp(n){const e=Ut(n)?n.phase==="done"?bd:n.phase==="transfer"?n.timer:0:0;return{time:e,hose:ke(Math.min((e-1.5)/1.5,(16.5-e)/1.5),0,1),tonnes:zh*ke((e-3)/12,0,1)}}const xt=n=>n.job==="shed",Gi=n=>ft(n)||zi(n),Yt=fd,Yn=n=>n.job==="roundtrip"&&n.returning,bi=n=>Yn(n)&&n.phase==="departure",yh=31,vc=n=>bt(n).low>=ja+1&&bt(n).high<=_n-5.5,qr=n=>ft(n)?["approach","draw","setting"].includes(n.phase):pt(n)&&(Yn(n)?["assemble","stow","withdraw","bypass"]:["assemble","stow","withdraw","dispatch","departure","done"]).includes(n.phase),fs=n=>pt(n)||ft(n)&&!Ei(n),Ei=n=>xt(n)?!1:pt(n)?!qr(n):["shove","protect","spot","mill","withdraw","processing","done"].includes(n.phase)||yd(n),js=n=>gd(n)&&Ei(n)?"grain":kp(n)?"oil":qr(n)?"three":Ei(n),Md=n=>Yn(n)&&["clearLoop","dispatch","runround","departure","done"].includes(n.phase)?"relief":Yt(n)||ft(n)&&n.phase==="request"||li(n)&&n.phase==="done"?"main":js(n),bh=n=>n.paired?Md(n):!0,Un=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,jn=n=>n.phase==="fetch"?Math.abs(n.car+vt-n.tail)<1e-4:Dp(n),V_=n=>Math.abs(n.tail-Oi)<=2.4,wd=n=>n.phase==="mill"&&V_(n),_c=n=>Yn(n)?n.car-vt/2>=gs&&n.tail+vt/2+Wi+cr<=ot-5.75:bt(n).low-(Wi-bn)>=gs&&bt(n).high<=ot-5.5-cr,nt=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,Bs=n=>Math.abs(n.s+Sn-n.car)<1e-4,Dp=n=>Math.abs(n.car+vt-Eo)<1e-4,Sd=n=>Math.abs(n.car-ar)<=Ts,Go=n=>!n.gateMotion&&(n.phase!=="request"||xt(n))&&(!xt(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["processing","bypass","runround","arrival","dispatch","departure","line","throw","filling","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),yc=n=>n.car-vt/2>=32&&bt(n).high<=ot-5.5,Ip=n=>bt(n).low>=In-9.17&&bt(n).high<=In+9.9,Hi=n=>pt(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,Br=n=>n.heldRoad&&(Hi(n)?bt(n).high<=_n-5.5:n.phase==="spot"&&bt(n).low>=_n+5.5&&bt(n).high<=sn-1),nc=n=>bt(n).low>=Ur+.5,Js=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function Ho(n,e=!1){return n.gateMotion?null:xt(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&Ip(n)&&n.shedDoors===1?"closeShed":null:e&&n.phase==="returnGate"&&nc(n)&&n.worksGate===0||n.phase==="protect"&&pn(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Hi(n)?Br(n):Js(n)&&nc(n))?"closeWorks":null}function W_(n){const e=xt(n),t=e?"shedDoors":"worksGate",i=n.gateMotion;n[t]=ke(n[t]+i*kt/(e?2.6:2.25),0,1),!(n[t]>0&&n[t]<1)&&(n.gateMotion=0,!(i>0)&&(e?(n.phase="done",n.timer=0):Ut(n)?n.phase="line":ft(n)&&(n.phase="mill")))}const ic=n=>pt(n)||ft(n)?jt:0,Ed=n=>bt(n).high<=ic(n)-4&&bt(n).low>=-67,Td=n=>bt(n).low>=0&&bt(n).high<=_n-5.5,Ad=n=>Ut(n)?bt(n).high<=n.car-vt/2-10:xt(n)?Ip(n):pt(n)?Ed(n):bt(n).high<=n.car-vt/2-3;function Kt(n){switch(n.phase){case"clearI2":return rn-7-Dn(n);case"hatch":case"filling":return qo-xc(n.bays)-Sn;case"stage":return P0;case"clearLoop":return 41;case"stow":return Yn(n)?26-Sn:Bh-Sn;case"request":case"approach":return n.car-Sn;case"returnGate":return To+3;case"neck":case"draw":case"setting":if(Hi(n)){const e=_n-8-Dn(n);return n.phase==="neck"?Math.max(e,ja+bn/2+1):e}return Math.max(-59,ic(n)-10-Dn(n));case"protect":return pt(n)?To+3:_n-13-Dn(n);case"shove":return _n-13-Dn(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(Ut(n)||n.paired)?To+4:T0;case"assemble":return If;case"fetch":return n.tail-vt-Sn;case"mill":return Oi-vt-Sn;case"pump":return Gn-Sn;case"withdraw":return Ut(n)?Gn-27:xt(n)?In:pt(n)?jt-13:87;default:return n.s}}function Ga(n){return n.phase==="clearI2"?-1:n.phase==="clearLoop"?n.s>Kt(n)?-1:1:n.phase==="hatch"?n.s>Kt(n)+vd?-1:1:xt(n)&&n.phase==="withdraw"?n.s<In?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>Kt(n)+Ts?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&pt(n)?-1:1}function cs(n){return n.phase==="clearLoop"&&vc(n)||n.phase==="clearI2"&&xd(n)||n.phase==="hatch"&&tc(n)||Br(n)||Js(n)&&nc(n)||n.phase==="stage"&&yc(n)||n.phase==="stow"&&_c(n)||n.phase==="draw"&&!n.heldRoad&&Ed(n)||n.phase==="shove"&&Td(n)||n.phase==="spot"&&!n.heldRoad&&Sd(n)||n.phase==="pump"&&_d(n)||wd(n)||Un(n)&&jn(n)||n.phase==="withdraw"&&Ad(n)}function of(n){if(!nt(n)||n.parked||!n.running||n.air<1||n.gateMotion||xt(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="hatch"&&tc(n))n.phase="filling",n.timer=0,ai(n);else if(n.phase==="request"&&ft(n)||n.phase==="dispatch"){if(n.phase==="dispatch"&&Yn(n)){if(!vc(n))return!1;n.phase="runround",n.electric=wl(md)}else n.phase=n.phase==="dispatch"?"departure":"arrival";n.timer=0}else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(pn(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&bt(n).high<=_n-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&Ed(n))n.phase="setting",n.timer=0;else return!1;return!0}function Up(n){return!nt(n)||!Go(n)?!1:(n.dir*=-1,!0)}function Rd(n,e){var t;return!Go(n)||e>0&&((t=n.overrun)==null?void 0:t.direction)===n.dir?!1:(n.power=ke(Math.round(e),0,5),n.power&&(n.brake=0),!0)}function ai(n,e=1){var t;n.brake=((t=n.overrun)==null?void 0:t.direction)===n.dir?1:ke(e,0,1),n.brake&&(n.power=0)}function X_(n,e=!1){if(!nt(n)||n.gateMotion||n.overrun)return!1;const t=Ho(n,e),i=Vi(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(Br(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="clearI2"&&xd(n)||n.phase==="line"&&Ut(n)&&!n.heldRoad&&n.car+vt/2<sn)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&Bs(n))n.coupled?(n.handbrake=!1,n.phase=Lt(n)?"clearI2":xt(n)?"stage":zi(n)?"fetch":pt(n)?"returnGate":"draw"):n.coupled=!0;else if(wd(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&jn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&Td(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&yc(n)||n.phase==="stow"&&_c(n)||n.phase==="spot"&&Sd(n)&&!Ut(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&_d(n)||n.phase==="assemble"&&Dp(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function Mh(n){const e=Math.abs(n.s-Kt(n));return Un(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:ke(3+(e-6)*.61,3,Vd):Go(n)?n.phase==="withdraw"&&!pt(n)&&!xt(n)?6:ke(2.5+(e-4)*.55,2.5,Vd):0}function Np(n,e=!1){const t=n.coupled?n.paired?2:1:0;return e?1.9+.58*t:1.35+.43*t}const Fp=n=>n.coupled?n.paired||n.bays>0?1.02:1.34:1.65;function q_(n){const e=n.brake*n.air-n.pressure,t=kt/Np(n,e<0);n.pressure+=ke(e,-t,t)}function wh(n){return Op(Math.abs(n.v),Fp(n),n.pressure,Np(n))}function Op(n,e,t,i){const r=Math.min((1-t)*i,Math.sqrt((t*i)**2+2*i*n/e)-t*i),o=Math.max(0,n-e*(t*r+.5*r*r/i));return n*r-e*(t*r*r/2+r**3/(6*i))+o**2/(2*e)}function K_(n){return n.gateMotion||xt(n)&&!n.shedDoors||!nt(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")?!1:(ai(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function Y_(n){if(!n.parked||!nt(n)||!xt(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=0);else return!1;return!0}function Vo(n){if(n.overrun||n.joined&&n.coupled)return null;if(n.phase==="approach"&&!n.coupled)return{name:bs(n),gap:Kt(n)-n.s};if(n.phase==="clearLoop")return{name:"Track 4",gap:vc(n)?0:Math.abs(Kt(n)-n.s)};if(n.phase==="withdraw"&&!n.coupled)return{name:xt(n)?"Shed":pt(n)?"J3":Ut(n)?"L":"W",gap:Ad(n)?0:Math.abs(Kt(n)-n.s)};if(!n.coupled)return null;const e=bt(n).high;return Un(n)?{name:n.phase==="fetch"?"G32":"T21",gap:Kt(n)-n.s}:n.phase==="clearI2"?{name:"I2",gap:Math.max(0,e-rn+4)}:n.phase==="hatch"?{name:"M · "+(n.bays+1),gap:Math.max(0,Math.abs(n.s-Kt(n))-vd)}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Oi)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-Gn)-Ts)}:Hi(n)?{name:"Road",gap:Math.max(0,e-_n+5.5)}:n.phase==="draw"?{name:ic(n)===jt?"J3":"J",gap:Math.max(0,e-ic(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,Kt(n)-n.s)}:n.phase==="spot"?n.paired||Ut(n)?{name:"Gate",gap:Math.max(0,To-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-ar)-Ts)}:n.phase==="stow"?{name:"Track 3",gap:_c(n)?0:Math.abs(Kt(n)-n.s)}:n.phase==="stage"?{name:"Track 4",gap:yc(n)?0:Math.abs(Kt(n)-n.s)}:null}function Ha(n){if(!Un(n)){const t=Vo(n);return!t||t.gap<=1e-6?"stop":t.gap<=11+wh(n)?"slow":"approach"}const e=Kt(n)-n.s;return jn(n)||e<=.35&&n.v>.15?"stop":e<=11?"slow":"approach"}function Cd(n){return n.signalling?n.flag:Ha(n)}function j_(n,e){if(!n.signalling||e!=="stop"&&(!Go(n)||Un(n)&&jn(n)||n.phase==="approach"&&Bs(n)||n.overrun))return!1;if(e==="stop")ai(n);else if(Un(n)&&n.dir<0&&!Up(n)||!Rd(n,e==="slow"?1:4))return!1;return n.flagControl=!0,n.flag=e,!0}const Ta=n=>n.electricCoupled;function Vi(n){return!Yt(n)||n.phase==="runround"||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function J_(n){if(lr(n)){n.timer=0;return}if(n.phase==="runround"){O_(n);return}const e=n.phase==="arrival",t=bi(n),i=t?n.tail+So:(e?Bh:n.car)-So;if(Vi(n)&&(n.timer=19),t&&n.exchangeDone&&n.timer>23&&n.electric<ot&&!pn(n,!0)&&(n.timer=23),n.timer<19){const r=e?Oa:t?_h:Tp,o=n.timer/19,a=t?o*o*(3-2*o):o<.75?o/.875:1-(1-o)**2/.4375;if((e||t)&&n.electric<92&&n.electric>84&&!pn(n,!0)){n.timer-=kt;return}n.electric=r+(i-r)*a}else if(n.timer<=23)n.electric=i;else if(e&&n.job==="roundtrip"){const r=ke((n.timer-23)/16,0,1);n.electric=i+(md-i)*r*r*(3-2*r)}else n.electric+=(t?1:-1)*Math.min(14,(n.timer-23)*1.44)*kt;(e?n.timer<=23:n.timer>23)&&(t?(n.tail=n.electric-So,n.car=n.tail-vt):(n.car=n.electric+So,n.tail=n.car+vt)),n.timer>23&&(t?n.car>256:e&&n.job==="roundtrip"?n.timer>=39:n.electric<-240)&&(n.phase=e?"approach":"done",n.timer=0)}function Z_(n){const e=bn/2,t=-68+e,i=_n-5.5-Dn(n)+1,r=ot-5.5+1-Dn(n)-(qr(n)?cr:0),o=In-9.17+e,a=n.worksGate===1||n.gateMotion?A0-1:To,s=(gd(n)?Rs:As)-.4-Dn(n),l=n.car-Sn;switch(n.phase){case"request":return xt(n)?[o,l]:[n.s,n.s];case"returnGate":return[a,s];case"neck":return[t,s];case"protect":return pt(n)?[a,s]:[t,Ur-.5-Dn(n)];case"approach":return[xt(n)?o:pt(n)?a:t,l];case"draw":return[t,pt(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?s:i:r];case"clearLoop":case"shove":return[t,i];case"spot":return[n.heldRoad?t:a,ft(n)&&!n.paired?n.tail-vt-Sn:sn-1-Dn(n)];case"stage":case"stow":return[t,r];case"clearI2":case"hatch":case"mill":return[a,s];case"assemble":return[t,If];case"fetch":return[a,Kt(n)];case"pump":return[a,Gn+14.6-Dn(n)];case"withdraw":return[xt(n)?o:pt(n)?t:Ut(n)?sn+e:a,l];default:return[n.s,n.s]}}function sf(n,e,t){const i=Math.abs(e)*3.6;t||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function $_(n,e){const t=n.dir,i=t>0?bt(n).high:bt(n).low,r=h=>t*(h-i)>=-1e-8&&t*(e-n.s+i-h)>1e-8,o=Ei(n)?!0:js(n);for(const h of Rp)if(!(h.direction!==t||!r(h.at))&&!(h.at>0&&o!==h.route)&&!(h.code==="J"&&o==="three")&&!h.clear(n))return{at:h.at,reason:"Passed "+h.code+" at red",points:30,space:3.5};const a=Ei(n),l=(a?_n:ot-(qr(n)?cr:0))-t*5.5;if(r(l)&&(!a||!pn(n)))return{at:l,reason:"Entered an unprotected crossing",points:40,space:1};const c=Ur-t*.5;return a&&n.worksGate<1&&r(c)?{at:c,reason:"Hit the closed works gate",points:50,space:0}:null}function Q_(n){if(n.phase!=="done"&&(n.phase!=="request"||xt(n))&&(n.elapsed+=kt),n.timer+=kt,N_(n),n.phase==="done")return;if(q_(n),Yt(n)){J_(n);return}if(n.phase==="processing"){n.door=ke(Math.min(n.timer,yh-n.timer)*.55,0,1),n.timer>=yh&&(n.returning=!0,n.phase="approach",n.door=n.timer=0,n.exchangeDone=!1);return}if(n.phase==="bypass"&&n.timer>=2.2&&(n.phase="clearLoop"),n.phase==="clearLoop"&&nt(n)&&vc(n)&&!n.overrun){n.phase="dispatch",n.timer=0;return}ft(n)&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+kt)),n.gateMotion&&W_(n);const e=pt(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase=Lt(n)?"hatch":"pump"),n.phase==="filling"){n.timer>=Ba&&(n.bays++,n.phase=n.bays===2?"returnGate":"hatch",n.timer=0);return}if(n.phase==="transfer"){n.timer>=bd&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=li(n)?"stow":e?"assemble":"shove"),n.phase==="protect"&&pn(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-kt),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+kt/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+kt*.46)),!n.overrun&&Ad(n)&&nt(n))){n.phase=n.job==="roundtrip"?n.returning?"bypass":"processing":Ut(n)?"transfer":xt(n)?"shutdown":li(n)?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flagControl&&n.flag!=="stop"&&Go(n)&&!n.overrun){const u=n.flag==="slow"?2.35:12;Math.abs(n.v)*3.6>u+.13?ai(n,n.flag==="slow"?.78:.25):Math.abs(n.v)*3.6<u-.09?Rd(n,n.flag==="slow"?1:4):(n.power=0,ai(n,0))}const t=n.coupled&&(n.paired||n.bays>0),i=Math.abs(n.v),r=n.power===1?.165/(1+i*2.1):.31*(n.power-1),o=Go(n)&&n.power?r*(n.power===1?1:t?.53:n.coupled?.71:1):0,a=.049+.009*i+.008*i*i+n.pressure*Fp(n),s=Math.max(0,i+(o-a)*kt);n.v=s===0?0:s*n.dir;const[l,c]=Z_(n),h=n.s+n.v*kt,d=n.v&&!n.overrun?$_(n,h):null;if(n.s=h,d){const u=d.at-(n.dir>0?Dn(n):-bn/2);n.overrun={direction:n.dir,limit:u,space:d.space},n.incident=d.reason,n.violations++,n.penalty+=d.points,sf(n,n.v,!1),ai(n)}if(n.overrun&&n.overrun.direction===n.dir){const u=ke(n.overrun.limit+n.dir*n.overrun.space,l,c);(n.s-u)*n.dir>=0&&(n.s=u,n.v=0)}else if(n.s<l-1e-8||n.s>c+1e-8){const u=n.dir===1&&(n.phase==="approach"||Un(n)||n.phase==="withdraw");sf(n,n.v,u),n.s=ke(n.s,l,c),n.v=0,ai(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+Sn),n.paired&&(n.tail=n.car+vt),n.signalling&&(n.overrun||n.v===0&&n.brake===1||Un(n)&&jn(n))&&(n.flag="stop")}function af(n,e,t,i){if((t.z-ot)*(i.z-ot)<0&&!pn(e))return null;const r=new B,o=.045,a=(u,f)=>{const m=Math.ceil(u.distanceTo(f)/.08);for(let x=1;x<=m;x++)if(!n.walkable(r.lerpVectors(u,f,x/m),e,o))return!1;return!0};if(!n.walkable(i,e))return null;if(a(t,i))return[i];const s=.42,c=[{p:t,key:0,distance:0,score:0}],h=new Map([[0,0]]),d=[-1,0,1].flatMap(u=>[-1,0,1].filter(f=>f||u).map(f=>({x:u,z:f,cost:Math.hypot(u,f)*s})));for(;c.length&&h.size<14e3;){let u=0;for(let m=1;m<c.length;m++)c[m].score<c[u].score&&(u=m);const f=c[u];if(c[u]=c[c.length-1],c.pop(),f.distance===h.get(f.key)){if(f.p.distanceTo(i)<s*1.5&&a(f.p,i)){const m=[i];for(let x=f;x.prev;x=x.prev)a(x.prev.p,m[0])||m.unshift(x.p);return m}for(const m of d){const x=f.key+m.x+1024*m.z,g=f.distance+m.cost;if((h.get(x)??1/0)<=g+1e-6)continue;const p=f.p.clone();p.x+=m.x*s,p.z+=m.z*s,!(!n.walkable(p,e,o)||!a(f.p,p))&&(h.set(x,g),c.push({p,key:x,distance:g,score:g+1.14*p.distanceTo(i),prev:f}))}}}return null}const Fn=[-1,1],rl=n=>n==="engine"?bn:n==="electric"?Wi:vt,sr=n=>n/2-.995,zp=-4.69,Bp=2.3,Gs=1.862,Gp=.573,Hp=2.39,rc=1.609,Sh=.302,cf=(n,e)=>n.vehicle===e.vehicle&&n.side===e.side&&n.end===e.end,Bt=.752,oc=6,Vp=.18,Po=.076,Ir=[{start:0,side:-1,route:!0,name:"J"},{start:jt,side:1,route:"three",name:"J3"}],mi={...Ir[0],name:"I1"},xo={start:0,side:1,route:"grainCurve",name:"I2"},Wo=Math.sqrt(4*an*Bt),Fi=n=>n?an*Math.asin(Wo/(an+Bt)):Wo;function Wp(n,e){if(e.name==="I2")return Lt(n)&&n.phase==="throw"?ke(n.timer/1.6,0,1):Number(gd(n));if(e.name==="I1")return n.job==="oil"&&n.phase==="throw"?ke(n.timer/1.6,0,1):Number(kp(n));if(n.phase==="bypass"){const r=ke((n.timer-.38)/1.42,0,1);return e.route==="three"?1-r:r}if(n.job==="roundtrip"&&n.returning&&["runround","departure","done"].includes(n.phase))return+(e.route===!0&&n.phase==="runround")*(1-ke(n.timer/1.6,0,1));const t=n.phase==="setting",i=ke((n.timer-.38)/1.42,0,1);return e.route==="three"?n.phase==="dispatch"||n.phase==="departure"||li(n)&&n.phase==="done"?0:t?pt(n)?i:ft(n)?1-i:0:Number(qr(n)):t?pt(n)?1-i:i:Number(Ei(n))}function lf(n,e,t,i){const r=e?-n.side:n.side,o=je(n.start+t,e&&n.route,r*Bt),a=Po*(.145+.855*ke(t/3.6,0,1)),s=e?1-i:i,l=je(n.start+t,n.route,r*Bt).x,h=Math.max(0,(Po+a)/2-Math.abs(l-r*Bt))+Vp*s*(1-t/oc)**2;return{x:o.x-r*h,z:o.z,width:a}}const Xp=-1.2,vo=1.45,hf=(n,e)=>n?an*Math.asin((Wo+e)/(an+Bt)):Wo+e,ol=n=>an-Math.sqrt((an+Bt)**2-(Wo+n)**2);function ey(){const n=Po/2,e=.144,t=c=>Math.sqrt((an+Bt)**2-(an-c)**2)-Wo,i=t(Bt-e),r=t(Bt+Po),o=[Xp,i,0,.48,.94,vo],a=[-1,1].map(c=>{const h=d=>o.map(u=>{const f=ol(u),m=c===1?Math.max(Bt,f+e):Math.min(f,Bt-e),x=Math.max(0,u-.94)*.22;return[m+c*x+d,u]});return[...h(-n),...h(n).reverse()]}),s=t(Bt-Po+.018),l=[[Bt-n,s],[Bt-n,vo],[Bt+n,vo],[Bt+n,r]];for(const c of[.75,1.1,vo])l.push([ol(c)-n,c]);for(const c of[vo,1.1,.75,r,s])l.push([ol(c)+n,c]);return[...a,l]}const Aa=Math.PI,qn=(n,e,t)=>new B(n,e,t);function Pd(n){if(n.gateMotion||n.overrun)return null;if(Yt(n))return Vi(n);const e=Ho(n);return e||(n.phase==="line"||n.phase==="clearI2"&&xd(n)?"points":n.phase==="pump"&&_d(n)?n.handbrake?"split":"secure":Br(n)?"reopen":n.phase==="fetch"&&jn(n)?n.paired?"releaseTail":"join":wd(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&_c(n)||n.phase==="stage"&&yc(n)?n.handbrake?"split":"secure":n.phase==="approach"&&Bs(n)?n.coupled?"release":"couple":n.phase==="shove"&&Td(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&jn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&Sd(n)?n.handbrake?"split":"secure":null)}const lo=.738,ty=1.12,ny=2.02,hn=n=>n*n*(3-2*n),Xt=(n,e,t,i)=>qn(e,t,i).applyQuaternion(n.quaternion).add(n.position),Jt=1.84,sl=qn(-8.7,Jt,8),ps=qn(0,1,0),df=(n,e)=>new Hr().setFromRotationMatrix(new Ct().lookAt(n,e,ps));function iy(n){const e=Math.abs(n.v);if(!e)return 0;const t=js(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=s=>{const l=Math.abs(i-s);if(l>4.6)return 0;const c=(l-2.93)/.41;return(1-2*c*c)*Math.exp(-c*c)};let a=o(jt)+o(jt+Fi(t==="three"));return t==="three"?a+=o(Ja-cr)+o(Ja-cr-Fi(!0)):a+=o(0)+o(Fi(!!t)),(t===!0||t==="grain")&&Ei(n)&&(a+=o(rn)+o(rn+Fi(t==="grain"))),(t===!0||t==="oil"||t==="grain")&&(a+=o(sn)+o(sn+Fi(t==="oil"))),r*.0015*Math.min(2,(e/4.2)**2)+a*.0032*Math.min(1.5,e/3)}class ry{constructor(e,t,i,r,o,a){ze(this,"seated",!1);ze(this,"outside",!1);ze(this,"pos",sl.clone());ze(this,"yaw",0);ze(this,"pitch",0);ze(this,"fov",65);ze(this,"isFlagman",!1);ze(this,"corner",{vehicle:"wagon",side:1,end:1});ze(this,"orbit",0);ze(this,"elevation",0);ze(this,"zoom",1);ze(this,"headX",lo);ze(this,"stance",0);ze(this,"hold",0);ze(this,"centering",!1);ze(this,"inspect",!1);ze(this,"lift",0);ze(this,"points",!1);ze(this,"crossing",!1);ze(this,"buffers",!1);ze(this,"doorTravel",3);ze(this,"boarding",!1);ze(this,"path",[]);ze(this,"stage",0);ze(this,"from",sl.clone());ze(this,"rot",new Hr);ze(this,"previousFov",65);ze(this,"age",0);ze(this,"facingRear",!1);this.camera=e,this.engine=t,this.wagon=i,this.tank=r,this.electric=a,ft(o)?(this.pos.set(2.54,Jt,-36),this.look(this.pos,Xt(this.engine,0,2.09,2.22))):xt(o)?(this.pos.set(-2.48,Jt,In+6.15),this.look(this.pos,qn(-1.41,1.97,In+10.52)),this.fov=67):Lt(o)?(this.pos.set(-15.47,Jt,je(140).z+9),this.look(this.pos,Xt(this.engine,.53,2.14,2.32)),this.fov=65):pt(o)?(this.pos.set(-14.99,Jt,ot+22),this.look(this.pos,Xt(this.engine,.45,2.21,2.25)),this.fov=63):this.look(sl,Xt(this.engine,.25,1.948,1.9))}get stepCar(){return this[this.corner.vehicle]??this.wagon}stepPoint(e=this.corner,t=!1){const i=this[e.vehicle]??this.wagon;return Xt(i,e.side*(t?Hp:Gs),Jt,e.end*sr(rl(e.vehicle)))}defaultStep(e){const t=!e.coupled&&(e.phase==="withdraw"||e.phase==="shutdown"||e.phase==="cold"||e.phase==="done"||e.phase==="transfer");return{vehicle:t?"engine":e.paired?"tank":"wagon",end:t?-1:1,side:this.corner.side}}ascendStep(e){const t=this.stepEye();this.inspect=!1,this.lift=0,this.enqueue(t,t.clone().add(qn(-Math.sin(e),-.24,-Math.cos(e))),73,.49),this.pos.copy(this.stepPoint()),this.fov=67}nearestStep(e,t=1.06){var r;if(!nt(e)||this.busy||!this.isFlagman)return;let i;for(const o of["engine","wagon","tank","electric"])if((r=this[o])!=null&&r.visible&&!(o!=="engine"&&(Yt(e)&&!Vi(e)||ft(e)&&e.phase==="request")))for(const a of Fn)for(const s of Fn){const l={vehicle:o,side:a,end:s},c=this.pos.distanceTo(this.stepPoint(l,!0));c<t&&this.walkable(this.stepPoint(l,!0),e)&&(i=l,t=c)}return i}stepEye(){const{vehicle:e,side:t,end:i}=this.corner;return Xt(this.stepCar,t*1.99,Gp+1.621,i*(sr(rl(e))+.192))}get doorOpen(){const e=this.doorTravel;return this.boarding?hn(ke((e-.55)*2,0,1))*hn(ke((2.34-e)*2.9,0,1)):hn(ke(e*6,0,1))*hn(ke((.97-e)*2.9,0,1))}restorePosition(e,t){this.pos.fromArray(e);const i=5.45;t&&this.pos.z>=Ja&&this.pos.x>i&&(this.pos.x+=Tn-i)}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(e,t){const i=new Zn().setFromQuaternion(df(e,t),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(e,t,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:e,rotation:df(e,t),fov:i,time:r}),this.pos.copy(e),this.look(e,t),this.fov=i}side(e){return this.isFlagman?this.corner.side:ft(e)||Ei(e)||qr(e)?1:-1}workHere(e){if(e.phase==="returnGate"&&!e.overrun&&this.near("openWorks",e)){const t=Ho(e,!0);if(t)return t}return Pd(e)}destinationNow(e){const t=this.workHere(e);return!this.isFlagman&&e.phase==="returnGate"&&e.s>100&&this.pos.z>=this.destination("ladder",e).z-1.4?"ladder":this.nextStop(t??(this.isFlagman?"step":"ladder"),e)}nextStop(e,t){const i=this.pos.z;return pt(t)&&(t.phase==="draw"||t.phase==="neck")&&t.s<6&&(e==="closeWorks"&&i<18.8||e==="ladder"&&i>21.2)?"bend":pn(t)&&(e==="ladder"&&t.phase==="spot"&&i>ot-6.8&&this.destination("ladder",t).z<ot-7||e==="closeWorks"&&pt(t)&&i<ot-9.2)?"path":e}destination(e,t){if(e==="step")return this.stepPoint(this.nearestStep(t)??this.defaultStep(t),!0);if(e==="bend")return qn(2.56,Jt,20);if(e==="path")return qn(-15.66,Jt,ot-8);const i=this.side(t);if(e==="points")return qn(-18+Ni-.71,Jt,je(Lt(t)?rn:sn).z-.42);if(e==="ladder")return Xt(this.engine,i*2.56,Jt,gi);if(e==="openShed"||e==="closeShed")return qn(-2.36,Jt,In+9.16);if(e==="openWorks"||e==="closeWorks"){const c=pt(t)===(e==="openWorks");return qn(-15.38,Jt,ti+(c?1:-1)*1.57)}if(e==="holdRoad"||e==="reopen"){const c=pt(t)!==(e==="reopen");return qn(-15.54,Jt,mo(c)+(c?1:-1)*1.72)}if(e==="couple"&&bi(t)){const c=this.pos.x-this.tank.position.x;return Xt(this.tank,(Math.abs(c)<3.25&&Math.abs(c)>1.7?Math.sign(c):i)*2.48,Jt,6.2)}const r=e==="secureTail"||e==="releaseTail",o=r?this.tank:this.wagon,a=this.pos.clone().sub(o.position).applyAxisAngle(ps,-o.rotation.y).x,s=Math.abs(a)<3.25&&Math.abs(a)>1.7?Math.sign(a):i;if(r)return Xt(this.tank,s*2.48,Jt,-4.69);const l=e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69;return Xt(this.wagon,s*2.48,Jt,l)}distance(e,t){const i=this.destination(e,t);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(e,t){return!this.seated&&!this.busy&&this.distance(e,t)<(e==="ladder"?1.37:1.12)}face(e,t){this.outside=!1,this.inspect=!1;const i=this.destination(e,t);if(this.near(e,t)){if(e==="path"||e==="bend")return;e==="openShed"||e==="closeShed"?i.set(-2.49,1.43,In+10):e==="openWorks"||e==="closeWorks"?i.set(-14.65,1.32,ti):e==="holdRoad"||e==="reopen"?i.set(La,1.238,mo(pt(t)!==(e==="reopen"))):e==="points"?i.set(-18+Ni,.85,je(Lt(t)?rn:sn).z+1.05):e==="step"?i.copy(this.stepPoint(this.nearestStep(t)??this.defaultStep(t))).setY(1.15):e==="ladder"?i.copy(Xt(this.engine,this.side(t)*1.44,1.63,gi)):(this.inspect=e==="splitTail"||e==="join"||e==="split"||e==="couple",i.copy(Xt(e==="secureTail"||e==="releaseTail"||e==="couple"&&bi(t)?this.tank:this.wagon,this.side(t)*(this.inspect?0:1.55),1.04,e==="join"||e==="splitTail"||e==="couple"&&bi(t)?6.2:e==="couple"||e==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(ps,.32):this.pos,i)}operate(e){const t=this.workHere(e);return!!t&&!(this.isFlagman&&e.signalling)&&!this.external&&this.near(t,e)&&X_(e,t==="openWorks")}board(e,t=!1){if(!t&&(e.gateMotion||Ho(e)&&xt(e)||this.isFlagman||!this.near("ladder",e)||this.external||!nt(e)))return;const i=this.side(e),r=this.engine,o=(a,s,l=gi)=>Xt(r,a*i,s,l);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=lo,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(e.phase)&&Ga(e)===1,!t){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,Jt),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const a=Xt(r,lo,3.49,3.087);this.enqueue(a,Xt(r,lo,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?Aa:0,this.pitch=this.facingRear?-.084:-.243}canLeave(e){const t=this.destination("ladder",e);return nt(e)&&e.phase!=="transfer"&&e.phase!=="filling"&&e.phase!=="setting"&&Math.abs(t.z-ot)>5.66&&(Math.abs(t.x-La)>.58||Math.abs(t.z-mo(!0))>.48&&Math.abs(t.z-mo(!1))>.48)}leave(e){if(!this.seated||this.busy||!this.canLeave(e))return;const t=this.side(e),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,e,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,a,s=gi)=>Xt(i,o*t,a,s);(Math.abs(this.headX)>1.25||t*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=lo,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",e),r(1.407,1.26),65,.637)}descendStep(){const e=this.pos.clone(),t=Xt(this.stepCar,0,1.04,this.corner.end*rl(this.corner.vehicle)/2);this.enqueue(e,t,67,.52),this.look(e.clone().addScaledVector(ps,.32),t)}shift(e,t=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.centering=e*this.stance<0,this.stance=e===0||this.centering?0:e*(t||this.stance*e>0?2:1),e===0&&(this.yaw=0,this.pitch=-.243)}viewSide(e){return this.rear?-e:e}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){this.outside=!1;const{side:e,end:t,vehicle:i}=this.corner,r=i==="engine"&&t<0;if(this.rear===r){this.yaw=r?e*.156:e*(Aa-.156),this.pitch=-.289;return}this.look(this.stepEye(),Xt(this.engine,e*1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:Aa,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(e,t){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=e*.006,this.elevation=ke(this.elevation+t*.005,-1.11,1.11)):(this.yaw-=e*.0047,this.pitch=ke(this.pitch-t*.0047,-1.34,1.29)))}update(e,t,i){this.doorTravel+=e;const r=this.camera,o=h=>Number(i.has(h)),a=o("ArrowRight")-o("ArrowLeft"),s=o("ArrowDown")-o("ArrowUp");(a||s)&&this.drag(a*375*e,s*315*e);let l=this.fov;if(this.busy){const h=this.path[0];this.stage+=e;const d=hn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,d),r.quaternion.slerpQuaternions(this.rot,h.rotation,d),l=this.previousFov*(1-d)+d*h.fov,d===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(this.isFlagman&&t.signalling&&!this.outside)r.position.copy(this.stepEye()),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),l=73;else if(this.buffers){const h=this.rear?1:-1,d=t.coupled&&this.rear,u=d?t.paired?this.tank:this.wagon:this.engine,f=Math.sign(this.headX)||1,m=h*(d?6.2:5.8);r.position.copy(Xt(u,f*2.11,2.38,m-h*.59)),r.lookAt(Xt(u,.24*f,.94,m+h*.32)),l=69}else if(this.points&&yd(t)){const h=je(Lt(t)?rn:sn),d=h.z+(this.crossing?Fi(!1):0),u=h.x+(this.crossing?Lt(t)?.752:-.752:0);r.position.set(u+(this.crossing?0:1.56),3.5,d-(this.crossing?2.24:3.21)),r.lookAt(u,0,d+(this.crossing?0:1.38)),l=this.crossing?46:52}else if(this.crossing){const h=(fs(t)?jt:0)+Fi(!1),d=fs(t)?.752:-.752;r.position.set(d,3.42,h-2.24),r.lookAt(d,0,h),l=46}else if(this.points){const h=fs(t)?jt:0;r.position.set(fs(t)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),l=48}else if(this.outside&&lr(t)){const h=Xr(t),{x:d,z:u}=je(h.z,h.path),f=this.orbit-1.05,m=30*this.zoom;r.position.set(d+Math.sin(f)*m,13.5+this.elevation*6,u+Math.cos(f)*m),r.lookAt(d,1.8,u),l=48}else if(this.outside&&Yt(t)){const{x:h,z:d}=je(t.electric,ec(t)),u=this.zoom*25.5,f=ft(t)?1-hn(ke((t.timer-21)/4,0,1)):hn(ke((t.timer-16)/6,0,1)),m=ke(d+f*(t.job==="roundtrip"&&t.returning?-4:4),-231,237),x=hn(ke(Math.max((m-51)/31,(-m-22)/26),0,1)),g=this.orbit+(t.phase==="departure"?-.56+.26*x:-2.586-.26*x);r.position.set(h+Math.sin(g)*u,7.34+x*11+this.elevation*5,m+Math.cos(g)*u),r.lookAt(h,2.5,m),l=37+5*x}else if(this.outside&&ft(t)&&(t.phase==="processing"&&t.timer<16||t.phase==="mill"&&t.tail>=Oi-12||t.millTime>0&&t.millTime<15)){const h=this.orbit-.75,d=16*this.zoom,u=this.tank.position;r.position.set(u.x+Math.sin(h)*d,7.6+this.elevation*5,u.z+Math.cos(h)*d),r.lookAt(u.x+1.36,2.73,u.z),l=51}else if(this.outside&&Ut(t)&&(t.phase==="transfer"||t.phase==="done")){const h=je(Gn,"oil"),d=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*d,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*d),r.lookAt(h.x+2.88,1.87,h.z+.29),l=57}else if(this.outside&&(t.phase==="processing"||t.phase==="done"&&(t.job==="delivery"||ft(t)))){const h=je(t.car).z,d=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*d,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*d),r.lookAt(-20.834,2.545,h),l=64}else if(this.outside&&xt(t)&&this.engine.position.z<-69){const h=ke(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),l=57}else if(this.outside){const h=(t.phase==="done"&&!li(t)?this.wagon:this.engine).position.clone();t.phase==="done"&&!li(t)&&h.lerp(this.tank.position,.5),t.coupled&&h.lerp(t.paired?this.tank.position:this.wagon.position,.48);const d=t.phase==="fetch"?hn(ke((t.s-96)/29,0,1)):t.phase==="assemble"?hn(ke((t.s+13)/28,0,1)):0;d&&h.lerp(this.tank.position,.44*d),h.y=1.77;const u=Ei(t)?hn(ke((h.z+26)/36,0,1)):0,f=hn(ke((h.z-56)/30,0,1)),m=Lt(t)&&t.coupled?hn(ke((t.car-rn-14)/41,0,1)):0;if(m){const y=this.wagon.position.clone();y.y=3.66,y.z+=ke((je(qo,"grain").z-y.z)*.48,-2.5,2.5),h.lerp(y,m)}const x=this.orbit-1.19-2.84*u+.61*f-.18*d-1.69*m,g=ke(.356+.284*u+.352*f+.09*d+.32*Math.sin(u*Aa)-.482*m+this.elevation,.052,1.47),p=(t.phase==="done"?24:t.coupled?(t.paired?30:20.45)+u*5.2+f*2.6+7.5*d-15.35*m:15.81+u*3.5)*this.zoom*Math.max(1,1.49/r.aspect),v=p*Math.cos(g);r.position.set(h.x+v*Math.sin(x),h.y+p*Math.sin(g),h.z+v*Math.cos(x)),r.lookAt(h),l=51}else if(this.seated){const h=this.viewSide(o("KeyD")-o("KeyA"));this.hold=h&&!this.centering?this.hold+e:0,this.hold>.42&&(this.stance=h*2);const d=this.stance===0?lo:Math.sign(this.stance)*(Math.abs(this.stance)===1?ty:ny);this.headX+=ke((d-this.headX)*(1-Math.exp(-12*e)),-e*5.4,e*5.4);const u=hn(ke((Math.abs(this.headX)-.8)/.5,0,1)),f=hn(ke((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Xt(this.engine,this.headX,3.49-f*.29+iy(t),3.087+u*.29)),r.rotation.set(this.pitch-f*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),l+=f*8}else{const h=o("KeyW")-o("KeyS"),d=o("KeyD")-o("KeyA");if((h||d)&&!t.gateMotion){this.inspect=!1,this.age+=e;const u=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,f=qn(d,0,-h).applyAxisAngle(ps,this.yaw).normalize().multiplyScalar(e*u),m=Math.max(1,Math.ceil(f.length()/.14));for(let x=0;x<m;x++)for(const g of["x","z"]){const p=this.pos.clone();p[g]+=f[g]/m,this.walkable(p,t)&&(this.pos[g]=p[g])}this.pos.y=Jt+.032*Math.sin(this.age*12)}this.lift+=ke((this.inspect?1:0)-this.lift,-e*4,e*4),r.position.copy(this.pos),r.position.y+=hn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const c=Math.min(99,l*Math.max(1,(l<40?1.62:1.41)/r.aspect));Math.abs(c-r.fov)>.004&&(r.fov=c,r.updateProjectionMatrix())}walkable(e,t,i=0){if(Math.abs(e.z-ot)<4.74&&(!pn(t)||Math.abs(e.x+18)>3.64)||e.x>Tn+3.65||e.x<(e.z>122?-39.5:-22.42)||e.z>253||Math.abs(e.z-ti-.06)<.6&&e.x<-3.7&&(Math.abs(e.x+18)>3.05||t.worksGate<1)||Math.abs(e.z-In-10.63)<.36&&Math.abs(e.x)<5&&(Math.abs(e.x)>2.74||t.shedDoors<1)||e.z<-95.4||e.z<-73.5&&Math.abs(e.x)>3.02&&Math.abs(e.x)<3.91||e.z<-11.8&&e.x<-10.25||e.z>82&&e.z<122&&e.x<-20.64||e.z>80&&e.x>-14.36&&e.x<-6.67&&e.z<162||e.z>180&&(e.x<-38.7||e.x>-33.29&&e.x<-20.72)||e.z>209&&e.z<245&&e.x<-10.19&&e.x>-24)return!1;for(const r of[!1,!0])if(Math.abs(e.x-La)<.57&&Math.abs(e.z-mo(r))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(r=>{if(!r||!r.visible)return!1;const o=e.x-r.position.x,a=e.z-r.position.z,s=Math.cos(r.rotation.y),l=Math.sin(r.rotation.y);return Math.abs(o*s-a*l)<2.04+i&&Math.abs(a*s+o*l)<i+(r===this.electric?7.56:r===this.engine?6.08:6.46)})}}function Ms(n){if(!nt(n)||n.overrun)return null;const e=Pd(n);return Hi(n)&&Br(n)||e&&!Ho(n)&&e!=="holdRoad"&&e!=="reopen"?e:null}const Eh=n=>!!Vo(n),oy={approach:"Approach",slow:"Slow",stop:"Stop"};class uf{constructor(e,t){ze(this,"moved",!1);ze(this,"manual",!1);ze(this,"auto",!1);ze(this,"deployed",!0);ze(this,"working",0);ze(this,"walking",!1);ze(this,"initialized",!1);ze(this,"returning",!1);ze(this,"climb",0);ze(this,"facing",0);ze(this,"chosen",!1);ze(this,"crossing");ze(this,"path",[]);ze(this,"walkingTo");ze(this,"retry",0);ze(this,"blocked",!1);this.person=e,e.fov=67,e.isFlagman=!0,t&&this.init(t)}get changingSide(){return!!this.crossing}watch(e,t){const i=this.person.corner.side,r=e.signalling?this.person.yaw:i*((e.v||e.dir)>0?Math.PI-.14:.07),o=Math.atan2(Math.sin(r-this.facing),Math.cos(r-this.facing));this.facing+=Math.sign(o)*Math.min(Math.abs(o),t*6.5)}init(e){if(this.initialized)return;const t=this.person;this.initialized=!0,this.watch(e,1),ft(e)&&["request","arrival"].includes(e.phase)?t.pos.set(Tn+2.48,Jt,je(Bh,"main").z-5):e.coupled&&!e.joined&&e.phase!=="approach"?(this.deployed=!1,t.corner=t.defaultStep(e),this.climb=1,t.pos.copy(t.stepPoint())):t.pos.copy(t.destination("couple",e)),t.yaw=Math.PI/2}showingFlag(e){return this.deployed?e.phase==="approach"&&!!Vo(e)&&!this.occupied&&!this.walking&&this.person.near("couple",e):Eh(e)||e.signalling&&e.flagControl}forgetPath(){this.walkingTo=void 0,this.path=[],this.retry=0}walkTo(e,t,i){const r=this.person;if(r.pos.distanceTo(t)<.04)return!0;(!this.walkingTo||t.distanceTo(this.walkingTo)>.04)&&(this.walkingTo=t,this.path=af(r,e,r.pos,t)??[],this.retry=1);const o=this.path[0];if(!o)return this.retry-=i,this.retry<=0&&this.forgetPath(),(this.auto||this.crossing)&&(this.blocked=!0,this.auto=!1,this.crossing=void 0),this.returning=!1,!1;const a=o.clone().sub(r.pos),s=a.length();r.yaw=Math.atan2(-a.x,-a.z);const l=r.pos.clone().addScaledVector(a.normalize(),Math.min(i*2.35,s));return r.walkable(l,e)?(r.pos.copy(l),this.walking=!0,s<=i*2.35+1e-4&&this.path.shift(),!1):(this.forgetPath(),!1)}get occupied(){return this.manual||this.auto}view(e,t){return t.signalling||this.manual?this.person:e}swap(e){this.init(e);const t=this.person;this.moved=!0;const i=!(this.manual||e.signalling);return this.auto=!1,this.working=0,this.walking=!1,this.forgetPath(),i&&(this.crossing=void 0),e.flagControl=!1,i&&!this.deployed&&(t.yaw=this.facing,t.pitch=-.25,t.outside=!1,e.flag=e.brake||!e.v&&!e.power?"stop":Cd(e)),this.manual=i&&this.deployed,e.signalling=i&&!this.deployed,this.returning=!!this.crossing||!i&&this.needsStep(e),!0}clearsDeparture(e){var r;const t=Vi(e);if(t!=="split"&&t!=="release"||this.deployed&&!this.climb&&!this.changingSide)return!0;const i=((r=this.crossing)==null?void 0:r.vehicle)??this.person.corner.vehicle;return i==="engine"||t==="split"&&i!=="electric"}canLand(e){const t=this.person;return nt(e)&&!t.busy&&(!Yt(e)||!!Vi(e)||t.stepCar===t.engine)&&t.walkable(t.stepPoint(t.corner,!0),e)}stepDown(e){if(this.init(e),!e.signalling||this.deployed||!this.canLand(e))return!1;const t=this.person;return e.signalling=e.flagControl=!1,this.deployed=this.manual=!0,this.chosen=!1,this.climb=0,t.pos.copy(t.stepPoint(t.corner,!0)),t.outside=!1,t.descendStep(),!0}board(e){const t=this.person,i=t.nearestStep(e);return!this.manual||!i||this.changingSide||this.climb>0||t.outside?!1:(t.corner=i,this.chosen=!0,this.deployed=this.manual=!1,this.climb=1,this.watch(e,1),t.ascendStep(this.facing),e.signalling=!0,e.flagControl=!1,e.flag="stop",!0)}changeSide(e){this.init(e);const t=this.person;if(!nt(e)||this.auto||this.changingSide||t.busy||e.gateMotion||Yt(e)&&!Vi(e))return!1;const i=this.deployed?t.nearestStep(e)??t.defaultStep(e):t.corner,r={...i,side:i.side===1?-1:1},o=this.deployed?t.pos:t.stepPoint(i,!0),a=t.stepPoint(r,!0);if(!this.deployed&&!this.canLand(e))return!1;const s=af(t,e,o,a);return s?(this.walkingTo=a,this.path=s,this.crossing=r,this.chosen||(this.chosen=this.deployed),this.moved=!0,this.manual||(this.manual=e.signalling),e.signalling=e.flagControl=!1,this.deployed=this.returning=!0,t.outside=!1,!0):!1}assign(e){return this.init(e),!Ms(e)||this.auto||this.changingSide||this.person.busy||!this.deployed&&!this.canLand(e)?!1:(this.manual=e.signalling=e.flagControl=!1,this.moved=!0,this.deployed=this.auto=!0,this.working=0,this.chosen=!1,this.forgetPath(),!0)}needsStep(e){return!this.deployed||this.occupied||this.person.busy||e.gateMotion||!nt(e)?!1:e.phase==="withdraw"?!li(e):e.phase==="returnGate"?!0:e.coupled&&!Pd(e)&&!e.joined&&e.phase!=="approach"}update(e,t){this.walking=!1,this.init(e);const i=this.person;if(this.returning=!1,i.busy)return!1;if(!this.deployed){i.pos.copy(i.stepPoint()),this.watch(e,t);const s=e.phase==="withdraw"&&i.corner.vehicle!=="engine"||e.phase==="processing"&&!this.chosen||ft(e)&&e.phase==="spot"&&!e.paired&&i.corner.vehicle==="tank";if(e.signalling||!nt(e)||!s&&(this.chosen||!e.coupled||cf(i.corner,i.defaultStep(e))))return!1;this.deployed=!0,this.chosen=!1,this.forgetPath()}const r=!!this.crossing||this.needsStep(e),o=this.crossing??i.defaultStep(e),a=r&&cf(o,i.corner)&&!this.walkingTo;if(this.climb>0&&(!a||this.climb===1))return this.climb=Math.max(0,this.climb-t*2),i.pos.lerpVectors(i.stepPoint(i.corner,!0),i.stepPoint(),this.climb),i.yaw=i.stepCar.rotation.y+i.corner.side*Math.PI/2,this.returning=r,!1;if(this.auto){if(e.gateMotion)return!1;const s=Ms(e);if(!s)return this.auto=!1,!1;const l=i.nextStop(s,e);if(!this.walkTo(e,i.destination(l,e),t)||s!==l||(i.face(s,e),this.working+=t,this.working<1.32))return!1;this.working=0;const c=i.operate(e);return this.auto=c&&(!!Ms(e)||!!e.gateMotion),this.returning=c&&this.needsStep(e),c}if(r){this.returning=!0;const s=i.stepPoint(o,!0);(this.climb>0||this.walkTo(e,s,t))&&(i.corner=o,this.forgetPath(),this.climb=Math.min(1,this.climb+t*2),i.pos.lerpVectors(s,i.stepPoint(),this.climb),this.climb===1&&(this.watch(e,1),this.returning=this.deployed=!1,this.crossing=void 0,this.manual&&(this.manual=!1,e.signalling=!0,e.flag="stop",i.yaw=this.facing,i.pitch=-.25)))}else!this.manual&&(e.phase==="approach"&&!e.coupled||e.phase==="processing"||e.phase==="withdraw"&&li(e))&&this.walkTo(e,i.destination("couple",e),t)&&(i.yaw=i.wagon.rotation.y);return!1}save(){const e=this.person;return{corner:e.corner,chosen:this.chosen,crossing:this.crossing,working:this.working,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch}}restore(e){var t;!e||((t=e.pos)==null?void 0:t.length)!==3||![...e.pos,e.yaw,e.pitch].every(Number.isFinite)||e.climb===void 0&&!e.manual&&!e.auto||(this.initialized=!0,Number.isFinite(e.facing)&&(this.facing=e.facing),this.moved=!0,this.person.corner=e.corner??{vehicle:e.tailStep?"tank":"wagon",side:1,end:1},this.chosen=!!e.chosen,this.crossing=e.crossing,this.working=e.working??0,this.climb=e.climb??0,this.returning=!!e.returning,this.person.restorePosition(e.pos,!e.corner),this.person.yaw=e.yaw,this.person.pitch=e.pitch,this.manual=!!e.manual,this.auto=!!e.auto,this.deployed=!!e.deployed)}}function sy(n,e){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(e*3.7),y:-.305,tilt:-.38};const t=e*3.95;return{x:.38+.238*Math.cos(t),y:.238*Math.sin(t),tilt:0}}const Th=`# Yard rulebook

Edition 11 · Orders 07–14 and open shifts. These rules apply only to the game. The last two sections cover custom yards.

## Station and timetable

Press O for the order, live plan and passenger timetable. With the shed on the left, the station is at the top and the works lead curves down. Green shows the current route.

Count from the station building. Through tracks 1 and 2 flank the island. Trains keep right, towards the shed end on 1 and towards the road end on 2. Receive and assemble freight on 3. Use 4 for staging, shunting and running around a train on 3. Crossovers at both ends connect the freight tracks to the main lines.

A passenger train is due on 2 at 0:32 on the shift clock, then on 1 at 1:32. Trains alternate every minute and stop for nine seconds. If a passenger train is already running, the station holds the electric freight until it clears. Later passenger trains wait for the reserved freight movement. You only operate the works crossing.

## Movement signals

Read the head facing you on the right in your direction of travel. Ignore the back of a head. An arrow points to the track the head governs. Any left-side exception must have an arrow.

Red above means stop. White below permits the ordered shunt up to the next limit. A dark head gives no permission. R calls the station when stopped. Check the route before moving.

J and J3 guard the points from the neck. Coming back, use T4 on track 4, T3 on track 3 and W on the works lead. From the industries, ignore T4 even when you can see its white light. D faces departures from the shed. S guards entry to the shed.

Place each signal on its own approach, clear of the switch and visible before the first shared rails. Never put a head where two routes could claim it. Use a track arrow between adjacent lines.

## Points and stopping

Vertical white bar means straight. Horizontal means diverging. A turning bar means wait. V cycles through the blades, crossing nose and cab. The station sets both ends of the crossover to track 3. Local levers I1 and I2 swing across the track as the blades move.

Keep the leading buffers short of a closed route. To reverse, draw the last wagon clear of the points and stop before S. Call with R. Clear J in 07 and 10, or J3 in 08, 11, 12, 13 and 14. A longer train needs more room. The distance prompt suggests a stopping place.

W marks the warehouse door, L the oil pump, F the timber crane and M the grain spout. B17, T21, G32 and H43 identify wagons. A floating gold arrow marks a walking destination. Q faces it.

## Speed and scoring

The 15 board gives the yard speed in km/h. Guide shows a suggested speed for the move. You control the throttle and brakes. A change in the guide speed does not slow the train.

Use W and S to change power. Notch 1 gives a crawl. Drag the red lever or use [ and ] to change braking by 20 percentage points. Space requests full brake. W releases the service brake and adds power. The percentage shows the handle setting. The red bar and cab needle show actual cylinder pressure. With the diesel alone, full application takes about 1.4 seconds and release takes 1.9. With two wagons allow 2.2 and 3.1 seconds. Brake early and watch the gauge. Use X to reverse at rest.

Each job starts at 100. Passing a red movement signal costs 30 points. Entering an unprotected crossing costs 40. Hitting the shut works gate costs 50. The leading buffers count, even at a crawl. After an emergency stop press X, ease back clear with W, brake and correct the route.

Buffer contact or a forced stop above 3 km/h also costs two points for each excess km/h, with the total rounded up. Speed alone costs nothing. Press O at the end for incidents and score.

## Road crossing and works gate

The red-edged cross marks the road. Flashing red lamps stop road traffic. Dark lamps release it. The station controls the separate crossing across tracks 1–4.

Look for the white X below the rail lights. Upper red means stop while the road is open or clearing. Lower green means traffic is held and the crossing is clear. Check the gate and your route separately.

Stop short and climb down. On the way out you can walk to the cabinet straight away or board and draw up short of the gate first. Press E at the approach cabinet marked W. Wait for green, then walk to the yellow handwheel on the gatepost. Press E once to open both leaves. From the works side you can also open the gate first. The road stays open until you use the cabinet. Check for green before crossing. In 08, 12, 13 and 14 call for the neck with R before passing signal W.

Entering the works in 07, 10, 11 and 14, stop once the last buffer clears the road. Press E at the far cabinet to release traffic. If the diesel still straddles the gate, move it clear. Press E at the wheel to shut the gate.

Leaving in 08, 12, 13 and 14, stop with the last wagon clear of the road. Keep traffic stopped. Press T to switch to the signaller on the last wagon and E to climb down. Walk back across the road and press E at the wheel to shut the gate. Return to the station-side cabinet and press E to release traffic. T returns to the driver. You can also press K from the cab to assign both tasks, or do them as driver.

## One flag, three signals

Hold the rail with the hand nearest the vehicle and signal ahead with the free hand. One yellow flag carries all three commands. Circle it to approach. Sweep it sideways below shoulder height to slow. Hold it still above your head to stop.

Watch for the first flag beside the standing wagon. After coupling, the signaller normally rides the far wagon, facing the direction of travel. Press F in the cab and hold A or D to lean out on that side. At F, W and L a raised flag means the load is in position. At M check the hatch number. On the return, Stop at Road means the last buffers are clear. Watch again for Stop at J3. A flag grants no route authority.

## Working as a pair

T switches between the driver and flagman at any time, including in motion or during a walk. Both keep their positions. The train keeps its power and brake settings until the next command. A and D follow the cab view. Press the opposite key to come back to the desk. Release and press again to cross the cab.

For ground work, stop with power off and at least 50% brake. Press E to climb down. Either crew member can use Q to face the next task, walk there and press E within reach. Couple before releasing the brake. Secure before detaching. K assigns the indicated wagon work, local lever, return crossing or electric handover to the flagman. T takes over the walk.

Every wagon and locomotive has four corner steps. As flagman, walk beside a step and press G to board. At rest use G or E to step down. Press U to walk around the stopped train to the matching step on the other side. Leave room beyond the buffers. Wait for the flagman to board before applying power.

On the step, F looks between the driver and the track. With the driver in the cab, use W for approach, S for slow and Space for stop. X changes direction at rest. After a final delivery the flagman can ride the long hood of the light diesel. During an electric pickup the flagman stays by the wagons for the handover.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

P toggles the diesel handbrake when stopped. In 09 walk to the yellow chain beside the doors and press E to open them. Board and press Y for the battery and again for the starter. Wait for air, then release P. Move B17 into the staging area on track 4. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate. Climb down and press E at the chain to close the shed.

## Oil depot L

In 10 take T21 from track 4 via the neck. Open the works gate and cross. Stop clear of the gate and short of I1. Release traffic, close the gate, then set I1 with E at the lever or send the flagman with K. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Freight on track 3 and timber yard F

The electric waits for the crew. Either member can walk to the fittings and press E. Clear the departing stock before the last action. K delegates both actions.

In 11 board the diesel and call with R. Use C to watch track 3. Set B17’s brake and detach the electric. Once it leaves, couple the diesel to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing and open the gate. Push through, release the road and close the gate.

Leave I1 straight. Follow the flag on G32 to the crane at F. Secure G32 and split it from B17. Wait for the signaller to walk back to B17. Pull B17 to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W and push up to G32 at F. K sends the signaller to couple and release G32’s brake. Walk to the cabinet or board and draw up. Hold the road, open the gate and call for the neck. Draw both wagons out. Close the gate, reopen the road, clear J3 and request track 3.

Fit the entire train between T3 and the road with room for the electric. Secure the pair and detach. Pull the diesel clear of J3. Stop and call with R. Couple the electric to B17, then release B17’s brake. Each order has its own save.

## Grain elevator M

In 13 start under the timber crane. Board the diesel, press R and push straight through I2 to the empty hopper H43. Couple and release its handbrake. Pull back until the flagman gives Stop at I2. With the whole wagon clear of I2, stop and set the brake. Press T, then E to step down. Face the lever with Q, walk to it and press E. Return to the driver with T. Alternatively, press K from the cab. Wait for the horizontal bar.

Push up the branch to M. Use C to see the two orange hatch covers. Creep in notch 1. At Stop · M · 1, stop with at least 50% brake and press R to load 16 t of wheat. The spout moves only vertically. Once it lifts and the lid closes, advance about 5.5 m. Stop at M · 2 and press R again. If you miss a hatch, stop and use X to ease back.

After the second fill, pull the 32 t load back through I2 and I1. Stop short of the gate. Hold traffic, open the gate and request the neck. Once the hopper clears the road, shut the gate and release traffic. Clear J3, request track 3 and leave H43 between T3 and the road with room for the electric.

Secure H43, detach and withdraw the diesel clear of J3. Call for pickup with R. Couple the electric and release H43’s handbrake, or assign both actions with K. The job ends when the train leaves.

## Order 14 · Turn the freight around

Board the diesel. Call with R. The electric arrives from the road end on 1 and crosses to 3. Secure B17 and detach the electric. It waits beyond the crossover at the shed end. Deliver G32 to F and B17 to W as in 11. Pull the diesel clear and stop. Press C to watch the loads change.

Collect the same wagons as in 12. Bring the six return pallets and the sawn boards back to 3. Stop as soon as both wagons are past T3, leaving room for the electric between G32 and the road. Secure B17, detach and draw the diesel clear of J3.

Wait for the points. Reverse and park the entire diesel on the works lead between signal W and the road. Leave the crossing open to traffic. Press R and use C to watch the electric pass the wagons on 4, cross back to 3 and reverse onto G32.

Couple the electric to G32 at the road end, then walk back to release B17’s brake at the shed end. Use K to assign both actions. The train returns towards its origin on track 2.

## Loading gauge

Use the same clearance for every vehicle and the signaller’s full flag sweep. Measure from the vehicle centreline above rail level. Allow 2.80 m on each side for the step, handrail, rider and flag. Keep 4.85 m clear overhead. On wired tracks reserve another passage up to 5.78 m for the collector, 1.30 m either side of centre.

Reversing leaves the rider on the same side. Sweep this outline along the line between the bogies, including both overhanging ends, on every route through curves and points. Keep signs, levers, posts, structures and open gates outside the full sweep.

## Yard editor

Choose Editor or press J and choose Yard editor. H lists the editor controls. Example opens Sajó industrial sidings with three tasks. New starts a blank plan. Keep a copy with Save JSON before replacing a yard. Undo works until you leave the editor. Open JSON loads a whole layout with all its task definitions. A shift in progress saves separately in this browser.

Track takes two clicks on one row. Draw from an existing end to extend it. Rows are 18 m apart. Choose Switch, direction and side, then click a track. The curve runs 59 m to the adjacent row. It connects to an existing straight there or adds a siding. Use a second connection to make a loop. Road takes two clicks. Crossing a straight creates a road control. Gate adds a separate manual gate across a clear straight. Gates start closed.

Choose Industry or Platform and click the track at the loading point. Use Select to drag a site, gate or vehicle. In Tasks, place one diesel and any wagons. Touching buffers start coupled. Select a vehicle to set its load, work and destination. A shared group ID requires exactly those wagons in one cut, in any order. With no goals, shunt freely.

## Open shifts

Press H for the key list. O shows the order. Each wagon has its own list of operations. Work different wagons in any sequence. Use W and S for power, [ and ] for 20% brake steps and Space for full brake. Stop with power off and at least 50% brake before changing direction with X or working equipment. The arrow beside X shows travel on the plan.

T switches crew members at any time. Each keeps their own location. At rest, E climbs down and sets full brake. Walk with WASD, hold Shift to run, drag or use arrows to look. The plan shows the active walker in yellow.

On foot, face a fitting and press E for the action shown below the view. To find a handwheel, select its vehicle. Select ↔ between two vehicles to mark their joint. Route buttons mark a lever, gate or cabinet. Use Q to face the mark. Walk there and press Q again to line up the view.

As driver, board at either cab ladder. As flagman, board any corner step. Use E, or G if there is another action nearby. Power requires a driver aboard, handbrakes released on the moving vehicles and the other person clear of the line.

In Four hoppers, stop road traffic at R3 before moving. Press T to take the flagman, E to climb down and Q to face the yellow R3 cabinet. Walk past H4 and press E at the cabinet. The red-edged crosses face the road. Their two red lamps flash alternately when the road is held. Check for the lower green light above the small white X facing the train. The upper red light means stop.

Reopen the road after the last vehicle clears. Use either gate post to open or close a gate. Clear the gate before closing it. A road cabinet controls only the crossing. While aboard, you can also operate points, gates and crossings from the panel or plan.

On a switch indicator, a vertical bar means straight and a horizontal bar means diverging. The plan shows the curved route in green when selected. An occupied switch stays locked. One control sets both ends of a crossover.

Select a vehicle and a loading point or track position, then press K or Send flagman. You can also pick a vehicle and click a site or spot on the plan. Use Buffer contact to watch the leading end or Clear to watch the rear at a switch. A flagman on foot must board a step before taking a new assignment. Wait for the flagman to reach the chosen wagon.

V centres the view on the flagman. Scroll to zoom. Press V again to return to your previous view. A circle means approach, a low sweep means slow and a raised flag means stop. You control power and braking.

For a site or spot, the flagman first calls the nearest obstruction or switch that would send you the wrong way. The distance then runs from the leading buffers to the stopping point. For H4 to G, hold R3, keep P1 straight and stop short of P2 if it is straight. Set P2 diverging towards M. The distance now refers to H4 under the spout. Check route means there is no direct move to the target in this direction. Plan a reversal or choose an intermediate spot.

C changes view. F looks back. A and D lean in the cab. Z centres the view. U sends the flagman to the opposite step at rest. M toggles the plan. Tab toggles the crew panel. Esc pauses. L opens these rules.

Uncouple by hand. On foot, press E at a yellow wheel to set a handbrake on each group you plan to leave behind. Face the touching buffers and press E to uncouple. The diesel has a yellow handwheel beside each ladder and a wheel you can click in the cab.

Couple by hand. Bring buffers together at up to 3 km/h. Stop and climb down. Face the joint and press E. Coupling leaves the brakes as you set them. Use E at each applied handwheel on the moving train before driving away.

Hard contact costs two points per started km/h above 3. Hitting a track limit costs 30 points and entering an unprotected crossing costs 40.

Stop within 1.25 m of a loading point and press R. The elevator fills hoppers. The warehouse handles boxcars, the crane handles timber wagons and the oil depot handles tank wagons. Each transfer takes six seconds. Finish stopped with every required load, destination and group in place, goal wagons detached from the diesel and roads open.
`;function qp(n,e){const t=new yi,i=new yi,r=new mc([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([d,u])=>new Te(d,u))),o=new Ks(r,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),a=new Hn({color:1256242}),s=new Hn({color:16763441}),l=new Dt(o,a);l.scale.set(1.23,1.11,.85),l.position.y=-.048,i.add(l,new Dt(o,[s,a]));const c=new Dt(new sd(.349,.392,32),s);c.rotation.x=-Math.PI/2,c.position.y=.028,t.add(i,c),n.add(t);const h=window.matchMedia("(prefers-reduced-motion: reduce)");return function(u,f=0){t.visible=!!u,u&&(t.position.set(u.x,0,u.z),i.position.y=f+.474+(h.matches?0:.119*Math.sin(performance.now()*.004)),i.rotation.y=Math.atan2(e.position.x-u.x,e.position.z-u.z))}}const ge=Math.PI,kd=B,ce=3421760,Re=2106669,Ee=9016217,ir=12503496,He=16759067,Je=16772552,yt=14103842,ff=15087392,Wt=2376792,ay=1190965,Vt=1271901,cy=new jo({side:Xi}),al=new Map;function ls(n,e){return al.has(n)||al.set(n,e()),al.get(n)}const Ah=new Yi,ly=new kd(0,1,0),tr=new $t,cl=new kd,ue=(n,e,t)=>new kd(n,e,t);class hr extends yi{constructor(){super(...arguments);ze(this,"batches",new Map)}push(t,i){let r=this.batches.get(t.uuid);r||this.batches.set(t.uuid,r={geom:t,transforms:[],colors:[]}),tr.updateMatrix(),r.transforms.push(...tr.matrix.elements),r.colors.push(i)}part(t,i,r,o,a,s=1,l=1,c=1,h=0,d=0,u=0){tr.position.set(r,o,a),tr.scale.set(s,l,c),tr.rotation.set(h,d,u,"YXZ"),this.push(t,i)}box(t,i,r,o,a,s,l,c=0,h=0,d=0){this.part(Ah,t,i,r,o,a,s,l,c,h,d)}cyl(t,i,r,o,a,s,l="y",c=12,h=1){const d=ls("c"+c+":"+h,()=>{const u=new Or(h,1,1,c,1).toNonIndexed();return u.computeVertexNormals(),u});this.part(d,t,i,r,o,a,s,a,l==="z"?ge/2:0,0,l==="x"?ge/2:0)}stone(t,i,r,o,a,s,l,c=0,h=0){this.part(ls("f"+c,()=>{const d=new od(1,c);return d.computeVertexNormals(),d}),t,i,r,o,a,s,l,0,h)}line(t,i,r,o,a=0){cl.subVectors(r,i);const s=cl.length();s<1e-4||(tr.position.lerpVectors(i,r,.5),tr.scale.set(o,s,a||o),tr.quaternion.setFromUnitVectors(ly,cl.normalize()),this.push(a?Ah:ls("rail",()=>new Or(1,1,1,8)),t))}torus(t,i,r,o,a,s,l="z"){this.part(ls("t"+a+":"+s,()=>new cd(a,s,6,20)),t,i,r,o,1,1,1,l==="y"?ge/2:0,l==="x"?ge/2:0)}profile(t,i,r,o,a,s,l=0,c=0){const h="profile"+JSON.stringify(i)+s+":"+l,d=ls(h,()=>{const u=new mc(i.map(([f,m])=>new Te(f,m)));return new Ks(u,{depth:s,bevelEnabled:!!l,bevelThickness:l,bevelSize:l,bevelSegments:1}).translate(0,0,-s/2)});this.part(d,t,r,o,a,1,1,1,0,c)}finish(t=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const a=new ed(i,cy,o.length);a.instanceMatrix.array.set(r),o.forEach((s,l)=>a.setColorAt(l,hy.setHex(s))),a.castShadow=t,a.receiveShadow=!0,this.add(a)}return this.batches.clear(),this}}const hy=new lt;function ve(n,e=0,t=0,i=0){const r=new hr;return r.position.set(e,t,i),n.add(r),r}function ll(n,e,t,i,r,o,a,s,l=0){const c=new Dt(Ah,typeof e=="number"?new jo({color:e}):e);return c.position.set(t,i,r),c.scale.set(o,a,s),c.rotation.y=l,n.add(c),c}function Zo(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new d1(i);return r.colorSpace=Ln,r.anisotropy=4,r}const dy=new Ys(1,1);function $o(n,e,t,i,r,o,a,s=0,l=!1){const c={map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new Dt(dy,l?new jo(c):new Hn(c));return h.position.set(t,i,r),h.scale.set(o,a,1),h.rotation.y=s,h.receiveShadow=!0,n.add(h),h}const hl=new Map;function Mt(n,e,t,i,r,o,a,s=0,l="#123640",c="#fff4dd"){const h=[e,l,c,o/a].join("|"),d=Math.min(512,Math.round(128*o/a));return hl.has(h)||hl.set(h,Zo(d,128,u=>{l&&(u.fillStyle=l,u.fillRect(0,0,d,128)),u.fillStyle=c,u.textAlign="center",u.textBaseline="middle",u.font="bold 88px Helvetica, Arial, sans-serif",u.fillText(e,d/2,69,d*.916)})),$o(n,hl.get(h),t,i,r,o,a,s,!0)}function dr(n,e,t,i,r,o,a,s="#fff6e8",l="#241912"){for(const c of[-1,1]){n.box(ce,t+c*(o+.02)/2,i,r,.02,a+.04,.2),n.box(ce,t,i+c*(a+.02)/2,r,o,.02,.2);const h=Mt(n,e,t,i,r+c*.1,o,a,c===1?0:ge,s,l);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1,h.castShadow=!0}}let uy;const fy=()=>uy??(uy=Zo(128,128,n=>{const e=n.createRadialGradient(64,64,1,64,64,64);e.addColorStop(0,"rgba(29,20,26,.79)"),e.addColorStop(.55,"rgba(35,23,33,.5)"),e.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function Hs(n,e,t,i,r,o,a=1){const s=$o(n,fy(),e,t,i,r,o);return s.rotation.x=-ge/2,s.material.opacity=a,s}let dl=783;const Ie=()=>(dl=Math.imul(1664525,dl)+1013904223>>>0,dl/4294967296),Bn=n=>n[Math.floor(Ie()*n.length)];function Kp(n,e,t,i,r=!1){const o=ve(n,e,t,i),a=2309476,s=r?16740886:a;if(r)for(const l of[-1,1])o.box(Je,.145,1.188,l*.136,.024,.469,.048);return o.box(s,0,1.097,0,.295,.668,.421),o.box(r?Je:ce,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?a:He,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?a:He,.027,1.685,0,.208,.039),o}function On(n,e,t,i,r=!1){const o=Kp(n,e,t,i,r),a=2309476;for(const s of[-1,1])o.box(Re,.046,.083,s*.128,.309,.169,.151),o.box(a,0,.474,s*.122,.212,.693,.182,0,0,s*.068),o.box(Je,0,.296,s*.121,.221,.047,.191),o.box(a,-.024,1.131,s*.258,.159,.431,.145,0,0,-.128),o.box(a,.09,.864,s*.257,.35,.15,.14,0,0,-.4),o.box(He,.263,.82,s*.253,.138,.143,.128);return o.finish()}function py(n){const e=ve(n),t=[],i=[],r=[],o=1334162,a=16758312,s=1455180;for(const l of[-1,1]){const c=ve(e,0,0,l*8.8);c.box(ce,0,.91,0,2.52,.65,16.95);for(const h of[-6,6]){c.box(Re,0,.58,h,2.21,.64,3.2);for(const d of[-1,1]){const u=ve(c,0,.442,h+d);for(const f of[-1,1])u.cyl(Ee,f*.757,0,0,.44,.15,"x",16),u.cyl(ce,f*1.094,0,0,.331,.16,"x"),u.box(Ee,f*1.181,0,0,.031,.083,.329);r.push(u.finish(!1))}}c.box(o,0,1.33,0,2.95,.62,17.12),c.box(Je,0,2.67,0,2.96,2.23,17.08),c.box(yt,0,1.76,0,2.974,.146,17.13),c.box(s,0,2.83,0,2.982,1.09,17.12),c.box(Ee,0,3.87,0,2.88,.25,17.13),c.box(ce,0,4.09,0,2.23,.21,5.46);for(let h=-6;h<=6;h++)c.box(Ee,0,4.2,h*.355,2.29,.052,.116);c.box(Re,0,2.36,-l*8.567,2.324,2.72,.415),c.box(a,0,2.36,l*8.572,2.914,2.38,.123),c.box(s,0,2.902,l*8.655,2.808,1.265,.083),c.box(Re,0,1.01,l*8.688,1.011,.31,.21),Mt(c,"GÖMÖRI",0,3.42,l*8.711,1.496,.256,l>0?0:ge,"#142131","#ffce4f");for(const h of[-1,1]){c.box(Wt,h*.668,2.82,l*8.71,1.205,.854,.04),c.cyl(l>0?Je:yt,h*1.045,1.862,l*8.676,.165,.099,"z");for(const d of[-7.77,-6.52,-3.22,-1.61,0,1.61,3.22,6.52,7.77])c.box(d===1.61||d===-3.22?6718357:Wt,h*1.499,2.84,d,.027,.885,Math.abs(d)>4?1.12:1.48),c.box(Re,h*1.517,3.02,d,.015,.039,Math.abs(d)>4?1.12:1.48);Mt(c,"2",h*1.5,2.034,-3.53,.31,.334,h*ge/2,"#145b92");for(const d of[-4.91,4.91]){c.box(Re,h*1.511,2.39,d,.055,2.493,1.586);const u=ve(c,h*1.489,1.207,d);u.box(Ee,h*.727,-.414,0,1.464,.096,1.602,0,0,-h*.46);for(let f=0;f<4;f++)u.box(f%2?ce:a,h*(.173+f*.354),-.16-f*.163,0,.369,.061,1.59);i.push({tread:u.finish(),side:h});for(const f of[-1,1]){const m=ve(c,h*1.553,0,d);m.box(yt,0,2.389,0,.068,2.425,.734),m.box(Wt,h*.039,2.827,0,.02,.89,.55),m.box(a,h*.065,1.989,f*-.185,.036,.078,.176),t.push({door:m.finish(),side:h,dir:f,z:d})}}}if(l<0){for(const h of[-1,1]){const d=h*.52;c.line(yt,ue(d,4.23,1),ue(d,5.081,-.57),.067),c.line(yt,ue(d,5.081,-.57),ue(d,5.697,1.31),.055)}c.box(Re,0,5.71,1.31,2.1,.106,.221)}c.finish()}return e.finish(),l=>{const c=Xr(l);if(e.visible=!!c,!c)return;e.position.set(c.sign>0?Jn:An,0,c.z),e.rotation.y=c.sign>0?0:ge;const h=ke(Math.min(l.serviceTime-Lr,Lr+ud-l.serviceTime)*1.4,0,1);for(const{door:d,side:u,dir:f,z:m}of t)d.position.z=m+f*(.385+(u>0?.699*h:0));for(const{tread:d,side:u}of i)d.visible=u>0&&h>0,d.scale.x=h;for(const d of r)d.rotation.x=c.sign*c.z/.442}}function my(n){const e=ve(n,(Jn+An)/2,0,19);e.box(11181708,0,.006,0,4.59,.69,71),e.box(14338998,0,.372,0,4.67,.11,71);for(const t of[-1,1]){e.box(16762966,t*1.949,.438,0,.115,.018,70.88);for(let i=-34;i<=34;i+=2)e.box(Je,t*2.332,.263,i,.042,.279,1.86);e.box(3369840,t*.92,4.426,0,2.018,.128,30,0,0,t*.157),e.box(1524568,t*1.91,4.502,0,.075,.285,30.12);for(const i of[-12,0,12])e.line(Vt,ue(0,3.079,i),ue(t*1.833,4.371,i),.104),e.box(16777197,t*1.17,4.237,i+2,.15,.067,2.574);for(const i of[-27,27])e.box(ce,t*.88,3.045,i,1.841,.101,.094),dr(e,t>0?"1":"2",t*1.19,2.555,i,.687,.699,"#134677","#fff7d4");Mt(e,"GÖMÖRI",t*.078,2.34,0,4.36,.752,t*ge/2,"#154879")}for(const t of[-27,-12,0,12,27])e.box(Vt,0,2.328,t,.124,3.881,.174),e.box(Re,0,.64,t,.292,.429,.331),Math.abs(t)>20&&e.box(Je,0,4.184,t,.359,.234,1.216);for(const t of[-8,8]){e.box(12740653,0,.949,t,.94,.112,3.461),e.box(12277284,0,1.15,t,.105,.631,3.461);for(const i of[-1,1])e.box(ce,0,.637,t+i*1.263,.67,.48,.077)}for(const[t,i]of[[-1,6],[1.06,11],[-.88,-14],[.55,-20],[.98,-12.6]])On(e,t,.425,i).rotation.y=t<0?ge:0;e.finish()}function Yp(n,e){n.background=new lt(10476287),n.fog=new Qh(12641535,.005),n.add(new K1(14741247,16763582,1.39));const t=new J1(16773333,3.77);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-12e-5,t.shadow.normalBias=.023,n.add(t,t.target),e.shadowMap.enabled=!0,e.shadowMap.type=zf;const i=new Dt(new ad(385,32,18),new qi({side:yn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=ve(i);for(let o=0;o<28;o++){const a=Ie()*ge*2,s=23+Ie()*67,l=Math.cos(a)*224,c=Math.sin(a)*224;for(let h=0;h<13;h++){const d=h/13-.5,u=4+Ie()*9*(1-Math.abs(d)*1.82);r.stone(16776181,l+d*Math.sin(a)*58,s+u*.57,c-d*Math.cos(a)*58,u*1.39,u*.89,u,1,h)}}return r.finish(!1),(o,a)=>{i.position.set(o,0,a);const s=Math.round(o*2)/2,l=Math.round(a*2)/2;t.position.set(s-49,68,l-42),t.target.position.set(s,0,l)}}class Rh{constructor(){ze(this,"p",[]);ze(this,"colors",[])}add(e,t,i,r,o=1){const a=new lt(r);this.p.push(...e.toArray(),...t.toArray(),...i.toArray()),this.colors.push(...a.toArray(),...a.toArray(),...a.multiplyScalar(o).toArray())}build(e,t){const i=new Mn;i.setAttribute("position",new Et(this.p,3)),i.setAttribute("color",new Et(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:pi},o=new Dt(i,t?new jo(r):new Hn(r));o.receiveShadow=t,e.add(o)}}const Ld=[7840039,6327317,9023525,10008351,4487457,3372832];function nn(n,e,t,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,e,i*.24,t,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,e,i*.484,t,o*.927,i*.291,o*.958,1);const a=r?10:8;for(let s=0;s<a;s++){const l=s/a,c=s*2.39,h=r?(.9-.37*l)*o:o*(l<.64?.71:.82),d=i*(r?.289+l*.663:.515+l*.293),u=r?.41*o:o*(1-l*.86);if(n.stone(Bn(s<3?[4284707,3626786,5270818]:Ld),e+u*Math.sin(c),d,t+u*Math.cos(c),h,h*(r?2.31:1.035),h,1,c),i>8&&e>-34&&e<33){const f=c+.788;n.stone(s<3?5669153:[7970849,10141218,8760856,11386661][s%4],e+u*Math.sin(c)+h*.812*Math.sin(f),d+h*.31,t+u*Math.cos(c)+h*.846*Math.cos(f),h*.55,h*(r?1.34:.741),h*.533,0,c)}}}function un(n,e,t,i){for(let r=-1;r<=1;r++)n.stone(Bn(Ld),e+Ie()*.35,i*.305,t+r*i*.48,i*.64,i*(.58+Ie()*.29),i*.66,1,Ie()*ge)}function gy(n){const e=new Rh;for(let r=0;r<2;r++){const o=[];for(let a=0;a<4;a++){const s=[];for(let l=0;l<132;l++){const c=l*ge/66,h=108+r*69+a*24+Ie()*12,d=a===0?-6:a*(4+r*1.9+Math.sin(c*5+r)*1.74+Math.cos(9*c)*1.16)+Ie()*6;s.push(ue(Math.cos(c)*h,d,Math.sin(c)*h+38+Math.max(0,Math.sin(c))**4*145-Math.max(0,-Math.sin(c))**6*163))}s.push(s[0]),o.push(s)}for(let a=0;a<3;a++)for(let s=0;s<132;s++){const[l,c,h,d]=[o[a][s],o[a+1][s],o[a+1][s+1],o[a][s+1]],u=r?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];e.add(l,c,h,Bn(u)),e.add(l,d,h,Bn(u))}}e.build(n,!1);const t=ve(n);t.box(9546298,0,-.522,30,479,.5,650);for(let r=0;r<300;r++){const o=Ie()*2*ge,a=88+Ie()*18,s=a*Math.sin(o);t.stone(Bn(Ld),s>-10&&s<34?s<5?-11:35:Math.cos(o)>0&&s<-24?Math.min(-48,s):s,3,a*Math.cos(o)*1.72+33+Math.max(0,Math.cos(o))**4*98,3+Ie()*3,4+Ie()*8,6,1,r)}t.finish(!1);for(let r=-75;r<155;r+=25){const o=ve(n);for(let a=0;a<7;a++){const s=r+Ie()*25;Math.abs(s-ot)>7&&nn(o,35+Ie()*8,s,7+Ie()*10,a%2===0),Math.abs(s-ot)>6&&nn(o,-50-Ie()*10,s,7+Ie()*11,a%2===1)}for(let a=0;a<3;a++){const s=r+a*8.1+2;s<55&&nn(o,-28-Ie()*4,s,10+Ie()*9,!0),(s<3||s>49&&Math.abs(s-ot)>7)&&nn(o,31+Ie()*7,s,7+Ie()*9,!0),s>44&&s<141&&Math.abs(s-ot)>7&&Math.abs(s-89)>10&&Math.abs(s-119)>11&&nn(o,s<60?-26.55:-6.55,s,8+Ie()*5,!0),s<-6&&nn(o,-23-Ie()*7,s,8+Ie()*8,a%2===0)}for(let a=0;a<13;a++){const s=r+Ie()*25;(s>38||s<0)&&un(o,29.2,s,.83+Ie()),(s<4||s>37&&s<58)&&un(o,-25,s,1.05+Ie()),s>36&&Math.abs(s-ot)>6&&un(o,-4.35,s,.65+Ie()*.68)}o.finish()}const i=ve(n);for(let r=0;r<15;r++){const o=181+r*5.2;nn(i,33+Ie()*6,o,9+Ie()*8,r%2===0),un(i,29.2,o,1.2+Ie())}for(let r=0;r<6;r++)un(i,-8.7,172+r*2.1,1.26);for(let r=0;r<4;r++)nn(i,-25,161+4.68*r,9+r*1.81,!0);i.finish();for(let r=-55;r<248;r+=18){const o=new Rh;for(let a=0;a<2900;a++){const s=r+Ie()*18,l=s>0&&a%2===0,c=(Ie()>.5?1:-1)*(1.63+Ie()**1.65*5.76),{x:h,z:d}=je(s,l&&s>rn?"grain":l,c);if(s>149&&(h<-15&&d<197||h<-9.24&&d>203||h<-6&&d<167||h<-1.7&&d>241||h<-4&&Math.abs(h-je(d+5.1,"grain").x)<2.2||s>191&&h>-1.8)||Math.abs(h)<1.68||d>jt&&Math.abs(h-je(d+Math.min(.62,(d-jt)*.021),"three").x)<1.8||Math.abs(h-Tn)<1.78||Math.abs(h-Jn)<1.73||h<-6.3&&Math.abs(d-ot)<5.4||h<-19.8&&d>80||d>77.95&&d<102.14&&Math.abs(h+15.384)<.91||h<-5.8&&d>2&&d<24||!l&&s>0&&Math.abs(h-je(s+s/65*3).x)<1.86)continue;const u=(.102+Ie()**2*.389)*Math.min(1,Math.abs(c)-1.25);jp(o,h,d,u,a%15===0)}o.build(n,!0)}}function jp(n,e,t,i,r){const o=Bn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let a=0;a<4;a++){const s=Ie()*ge*2,l=i*(.58+Ie()*.73),c=e+a*.067-.115,h=t+Ie()*.12;n.add(ue(c-.044,-.278,h),ue(c+.051,-.274,h-.033),ue(c+.134*Math.sin(s),l-.273,h+.13*Math.cos(s)),o,1.68)}if(r){const a=i-.28;n.add(ue(e-.016,-.27,t),ue(e+.016,-.27,t),ue(e,a,t),6058788),n.add(ue(e-.082,a+.036,t),ue(e+.075,a+.063,t),ue(e,a-.024,t+.051),Bn([16758042,16767555,16770448,14765856]))}}function xy(n){const e=Kp(n,0,-.051,0,!0),t=2309476,i=.34,r=1.3,o=[-1,1].map(a=>{const s=ve(e,0,.8,a*.12);s.box(t,0,-.34,0,.213,.734,.176),s.box(Je,0,-.51,0,.216,.046,.182),s.box(Re,.045,-.72,0,.309,.163,.154),s.finish();const l=ve(e,0,r,a*.245);l.box(t,i/2,0,0,i+.085,.157,.151),l.finish();const c=ve(l,i);return c.line(t,ue(0,0,0),ue(i,0,-a*.117),.136),c.box(He,i,0,-a*.117,.149,.147,.14),c.finish(),{side:a,leg:s,arm:l,elbow:c}});return e.finish(),(a,s)=>{const l=Math.min(s,bd-s,3),c=ke(l/1.5,0,1),h=Math.sin((l<1.5?2:4)*ge*l/1.5),d=ke((l-.9)/.6,0,1),u=ge-.93,f=.496;e.position.x=si.lerp(4.99,a.x-f*Math.cos(u),c),e.position.z=si.lerp(2.346,a.z+f*Math.sin(u),c),e.rotation.y=ge-.93*d;const m=a.y-e.position.y-r,x=Math.acos(ke(Math.hypot(f,m)/(2*i),0,1));for(const{side:g,leg:p,arm:v,elbow:y}of o)p.rotation.z=g*h*.34,v.rotation.z=si.lerp(-1.62-g*h*.24,Math.atan2(m,f)-x,d),y.rotation.z=si.lerp(1.04,2*x,d)}}function vy(n){const e=je(Gn,"oil"),t=ve(n,e.x,0,e.z),i=1474161;t.box(11972e3,8.6,-.224,0,13.6,.332,33),t.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let d=-8;d<=8;d++)t.box(9799540,8.6,-.057,d*2,13.6,.01,.022);for(let d=0;d<19;d++)t.box(10130824,14.88,.74,d*2-19,.23,2.09,1.959),t.box(11445399,14.88,1.723,d*2-19,.332,.15,2);t.cyl(Vt,7.62,1.017,0,.16,18.6,"z");for(let d=-1;d<=1;d++){const u=d*8.83;t.cyl(9471094,11.13,.27,u,3.51,.68,"y",24),t.cyl(16773072,11.13,6.11,u,3.23,11,"y",24),t.cyl(i,11.13,8.61,u,3.254,1.729,"y",24);for(const f of[1.38,3.57,6.32,11.54])t.torus(12433060,11.13,f,u,3.248,.04,"y");t.cyl(Ee,11.13,12,u,3.27,.84,"y",24,.191),t.cyl(ce,11.13,12.51,u,.61,.184);for(const f of[12.13,12.64])t.torus(He,11.13,f,u,3.123,.038,"y");for(let f=0;f<14;f++)t.cyl(He,11.13+Math.cos(f*ge/7)*3.123,12.14,u+Math.sin(f*ge/7)*3.123,.036,1.08);Mt(t,"L 0"+(d+2),7.836,8.617,u,1.835,.934,-ge/2,"#126256"),t.cyl(Vt,8.075,1.017,u,.128,.97,"x"),t.cyl(He,7.967,1.017,u,.221,.09,"x");for(const f of[-1,1])t.cyl(Ee,11.13+f*.353,6.329,u-3.424,.047,12.72);for(let f=0;f<33;f++)t.cyl(Ee,11.13,f*.374+.34,u-3.424,.032,.71,"x")}for(const d of[-4.24,4.24]){t.box(i,6.8,2.777,d,.199,5.74,.229),t.box(i,4.64,5.48,d,5.136,.227,.229),t.line(i,ue(6.8,3.175,d),ue(4.72,5.486,d),.16,.16);for(let u=0;u<8;u++)t.box(u%2?Re:He,6.8,.127+u*.208,d,.224,.209,.247);t.box(Ee,4.048,5.279,d,1.505,.12,.32),t.box(Je,4.048,5.21,d,1.475,.053,.293)}t.box(3114872,4.77,5.74,0,5.93,.28,9.8),t.box(Vt,4.77,5.508,-4.858,5.918,.963,.13),Mt(t,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,ge,"#125549"),t.box(Vt,1.85,5.47,0,.146,.833,9.873),Mt(t,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-ge/2,"#125549"),t.box(9209986,5.49,.198,1,3.15,.534,1.695),t.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let d=0;d<8;d++)t.cyl(3233408,5.27+.126*d,.934,1,.468,.048,"x",12);t.cyl(Vt,6.87,1.017,1,.131,1.535,"x"),t.cyl(Ee,4.384,1.179,1,.187,.914,"x"),t.cyl(He,3.918,1.179,1,.249,.095,"x"),t.cyl(ce,4.67,1.56,1,.055,.728),t.torus(yt,4.67,1.936,1,.206,.032,"y"),t.box(ce,5.73,.84,-1.495,.126,1.838,.12),t.box(Ee,5.73,1.437,-1.495,.669,.848,.429),t.box(Wt,5.73,1.574,-1.725,.516,.232,.06);for(const d of[-.14,.14])t.cyl(d<0?yt:Vt,5.73+d,1.292,-1.737,.069,.104,"z");const r=ve(t,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),t.box(ce,-ri(.52),.682,0,.099,1.84,.105),dr(t,"L",-ri(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const d of[-1.2,1.2])t.box(He,2.567,-.09,d,1.611,.036,.144);t.box(11227951,-8,3.65,29,37,7.83,12),t.box(4547957,-8,7.79,29,38,.351,13.54);for(let d=-3;d<=3;d++){t.box(Wt,d*5-8,4.4,22.93,4.316,3.89,.172);for(let u=-3;u<=3;u++)t.box(Ee,d*5-8+.61*u,4.4,22.817,.071,3.92,.089);t.box(Ee,d*5-8,4.4,22.812,4.423,.083,.091)}for(let d=0;d<22;d++){const u=-72+4.19*d;d%2===0&&nn(t,-9.89,u,10+Math.sin(d)*3,!0),un(t,-7.84,u,1.859)}t.box(ce,3.829,.475,2.186,.078,1.071,.086),t.box(Ee,3.829,.019,2.186,.283,.1,.242),t.cyl(He,3.809,1.08,2.186,.143,.168,"x");const o=xy(t);On(t,5.332,-.053,-2.2).rotation.y=-1.141,t.finish();const a=Array.from({length:18},(d,u)=>{const f=new Dt(new Or(.084,.084,1,9),new jo({color:u%5===0?12749880:2961972}));return t.add(f),f}),s=ue(0,1,0),l=ve(t);l.cyl(Ee,0,0,0,.136,.224,"x"),l.finish();let c=-1,h=0;return d=>{const{time:u,hose:f,tonnes:m}=Lp(d);if(u===c&&(!u||d.car===h))return;c=u,h=d.car,r.scale.x=Math.max(.01,m/zh);const x=u>0?d.car-Gn:0,g=ue(3.889,1.179,1),p=ue(3.618-1.868*f,1.08+.335*f,2.186+f*(x-1.186));l.position.copy(p),o(p,u);const v=g.clone().lerp(p,.5);v.y=-.42+.623*f,v.x-=.47*(1-f);const _=new hp(g,v,p).getPoints(a.length);a.forEach((R,A)=>{const I=_[A],k=_[A+1];R.position.lerpVectors(I,k,.5),R.scale.y=I.distanceTo(k)+.018,R.quaternion.setFromUnitVectors(s,k.clone().sub(I).normalize())})}}const sc=ue(0,1,0),yr=.34;function pf(n,e){const t=ve(n),i=ve(n),r=ve(n);t.name=e+" shoulder",i.name=e+" elbow",r.name=e+" glove",t.box(2373972,0,yr/2,0,.165,yr+.057,.162),t.box(Je,0,.215,0,.171,.054,.168),i.box(2373972,0,yr/2,0,.149,yr+.064,.153),r.box(He,0,0,0,.154,.145,.148),t.finish(),i.finish(),r.finish();const o=ue(0,0,0);return(a,s,l)=>{o.subVectors(s,a);const c=Math.min(o.length(),2*yr);return o.normalize(),r.position.copy(a).addScaledVector(o,c),l.addScaledVector(o,-o.dot(l)).normalize(),i.position.copy(a).addScaledVector(o,c/2).addScaledVector(l,Math.sqrt(Math.max(0,yr*yr-c*c/4))),t.position.copy(a),t.quaternion.setFromUnitVectors(sc,o.subVectors(i.position,a).normalize()),i.quaternion.setFromUnitVectors(sc,o.subVectors(r.position,i.position).normalize()),r.position}}function Ch(n,e=!0){const t=ve(n),i=2373972,r=[-1,1].map(d=>{const u=ve(t,d*.102,.819,0);return u.box(i,0,-.34,0,.176,.731,.227),u.box(Je,0,-.511,0,.18,.049,.23),u.box(Re,0,-.735,-.041,.173,.16,.318),u.finish()}),o=ve(t,0,.826,0);if(o.box(i,0,.112,0,.427,.364,.298),o.box(e?16738321:i,0,.309,0,.455,.553,.326),o.box(Je,0,.181,0,.461,.061,.337),e)for(const d of[-.139,.139])o.box(Je,d,.389,0,.048,.407,.337);o.cyl(13337922,0,.645,0,.085,.186);const a=ve(o,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const d of[-.068,.068])a.box(Re,d,.15,-.136,.028,.032,.023);a.cyl(e?i:He,0,.271,0,.177,.154,"y",10,.78),a.cyl(e?i:He,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const s=pf(t,"Grip"),l=pf(t,"Flag"),c=ve(t);c.cyl(ce,0,.273,0,.02,.865);const h=new Dt(new Yi(.475,.461,.03),new Hn({color:16764185}));h.position.set(.238,.464,0),c.add(h);for(const d of[.66,.268])c.box(2106674,.238,d,0,.478,.038,.041);return c.finish(),c.scale.setScalar(.78),o.rotation.order="YXZ",o.finish(),t.finish(),d=>{const{pos:u,visible:f,sign:m,elapsed:x,side:g,end:p,climb:v,yaw:y,facing:_,walking:R,working:A,watch:I}=d;if(t.visible=f,!f)return;c.visible=!!m,o.position.x=v*.08;const k=R?Math.sin(x*9):0;t.position.copy(u).setY(-.128+(Gp+.128)*v);const S=M=>ue(M,.49,0).applyQuaternion(o.quaternion).add(o.position);if(a.rotation.x=I?-.2:A?-.42:0,v||c.visible){const M=v?-Math.cos(_)*p:-p,L=M<0?-1:1,U=si.smoothstep(Math.abs(M),0,.98),X=L*U;t.scale.set(g,1,p),t.rotation.y=y,o.rotation.set(0,ge/2+1.42*X,0),a.rotation.y=.155*X,r.forEach((O,j)=>{O.position.set((j?1:-1)*.079*X,.819,(j?-1:1)*(.112-U*.039)),O.rotation.set(v<1&&j===1?-.45*Math.sin(v*ge):0,ge/2+1.19*X,0,"YXZ")});const Z=1.42*U,Y=ue(Math.sin(Z),0,L*Math.cos(Z)),Q=ue(-Math.cos(Z),0,L*Math.sin(Z)),te=v?ue(rc-Gs-(1-v)*.52,1.14+(1-v)*.41,Sh*X):ue(-.3,.693,.09*L),ee=S(L*.246),xe=O=>ue(-.36,-1,O*L*.8);s(ee,te,xe(-1));const me=m?sy(m,x):{x:.15,y:-.625,tilt:0},we=S(-L*.246),De=si.smoothstep(U,0,.87),Pe=c.visible?.37:.14,ae=me.y,_e=ue(0,1.316+ae,0).addScaledVector(Y,.319+me.x*.49).addScaledVector(Q,Pe),N=Y.clone().multiplyScalar(.19).addScaledVector(sc,-Pe).addScaledVector(Q,ae);De<1&&(_e.lerp(ue(0,te.y,0).addScaledVector(Q,Gs-rc+(1-v)*.52),1-De),N.lerp(xe(1),1-De)),c.position.copy(l(we,_e,N)),c.scale.x=.78*(.06+.94*De),c.rotation.set(0,-.54*X,me.tilt*.32*U,"YXZ")}else{t.scale.set(1,1,1),t.rotation.y=y,a.rotation.y=0,o.rotation.set(A?-.41:0,0,0),r.forEach((L,U)=>{L.position.set(U?.102:-.102,.819,0),L.rotation.set((U?-1:1)*k*.49,0,0)});const M=A?.57+Math.sin(A*11)*.043:0;for(const L of[-1,1]){const U=S(L*.248),X=ue(L*.306,.692+.05*k**2+M*.53,-.06-L*k*.235-M);(L>0?s:l)(U,X,ue(L*.43,-.5,1))}}}}function _y(n){const e=Ch(n),t=ve(n),i=On(t,0,-.84,0,!1);return(r,o,a,s)=>{const l=o.person.stepCar,c=r.signalling||o.manual;if(t.visible=!!s&&(a||c),s&&t.visible)if(s.seated){const x=r.signalling||o.manual&&Eh(r)?1:si.smoothstep(Math.abs(s.headX),1.12,2),g=c?o.person.corner.side:Math.sign(s.headX);t.position.set(g*(.664+.44*x),2.481+.136*x,3.255+.115*x).applyQuaternion(s.engine.quaternion).add(s.engine.position),t.rotation.set(0,s.engine.rotation.y,-g*.884*x,"YXZ"),i.rotation.y=r.dir>0||r.signalling?-ge/2:ge/2}else t.position.copy(s.pos),t.position.y=.712,t.rotation.set(0,s.yaw,0),i.rotation.y=ge/2;const h=!o.deployed,d=o.person,u=h?1:o.climb,f=u?d.corner.side:Math.sign(d.pos.clone().sub(d.wagon.position).applyAxisAngle(sc,-d.wagon.rotation.y).x)||d.corner.side,m=o.showingFlag(r)?Cd(r):void 0;e({pos:h?d.stepPoint():d.pos,visible:a||!c,sign:m,elapsed:r.elapsed,side:f,end:d.corner.end,climb:u,yaw:u?l.rotation.y:m?d.wagon.rotation.y:d.yaw,facing:o.facing,walking:o.walking,working:o.working,watch:h&&Eh(r)})}}function yy(n){const e=ve(n,0,0,In),t=10765609,i=14923654,r=3557976;e.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const l of[-1,1]){e.box(12564130,l*2.34,-.12,0,2.32,.164,20.6),e.box(He,l*1.99,-.031,0,.061,.008,20.6),e.box(7616289,l*3.195,2.83,0,.338,5.99,20.7),e.box(t,l*3.199,2.801,10.25,.365,5.89,.31),e.box(Ee,l*3.087,2.62,10.624,.276,5.29,.24),e.box(i,l*3.065,2.592,10.422,.19,5.415,.167);for(let c=0;c<6;c++){const h=c*4-10;if(e.box(i,l*3.2,2.895,h,.331,5.97,.39),e.box(6903629,l*3.162,.418,h,.44,1.005,.5),c!==5){e.box(1455426,l*3.287,3.283,h+2,.168,2.838,2.97);for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)e.box(9682120,l*3.152,3.283+.92*u,h+2+.944*d,.06,.858,.879);e.box(i,l*3.12,1.833,h+2,.299,.119,3.19),e.box(Ee,l*2.284,5.54,h+2,.36,.185,2.4),e.box(16774353,l*2.284,5.419,h+2,.273,.074,2.28)}}for(let c=0;c<5;c++)e.box(c%2?Re:He,l*3.027,.16+c*.278,10.526,.217,.275,.123);e.box(r,l*1.89,6.531,0,4.04,.22,21.9,0,0,-l*.393),e.box(Ee,l*1.89,6.534,10.976,4.04,.295,.086,0,0,-l*.393);for(const c of[-10,-6,-2,2,6,10])l===1&&e.box(ce,0,5.843,c,6.98,.19,.173),e.line(ce,ue(l*3.22,5.841,c),ue(0,7.18,c),.138,.119),e.line(ce,ue(l*2.17,5.83,c),ue(0,7.06,c),.092,.086)}for(const l of[-1,1])e.profile(t,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,l*10.24,.333),e.box(1650489,0,5.196,10.478*l,5,.18,.216);e.box(t,0,2.81,-10.25,6.704,5.825,.324),Mt(e,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Mt(e,"D",0,3.55,-10.004,1.541,.711),e.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const l of[-1,1]){e.box(ce,l*.752,.477,-9.62,.149,1.089,.451),e.box(Je,l*.842,1.013,-9.228,.57,.321,.035);for(const c of[-6.8,-4.1,3.2]){l===1&&e.box(Vt,2.977,.634,c,.211,1.302,1.874),l===1&&e.box(11302983,2.977,1.32,c,.251,.105,1.974);for(let h=0;h<4;h++)e.box(Ee,2.865,.312+h*.232,c+l*.431,.092,.045,.214)}}e.cyl(ce,0,5.196,9.895,.065,5.94,"x"),e.cyl(He,-2.92,5.196,9.895,.245,.136,"x"),e.box(ce,-2.942,3.1,10.116,.272,4.26,.09);for(const l of[-1,1])e.cyl(Ee,-2.925+.085*l,3.118,9.87,.018,4.1);e.torus(He,-2.925,1.04,9.87,.085,.023);const o=ve(e,-2.876,1.54,9.87);o.cyl(He,0,0,0,.056,.424);for(const l of[-1,1])o.cyl(Re,0,l*.19,0,.065,.042);o.finish();const a=new hd(16770222,32,13);a.position.set(-1,5.11,2),e.add(a),e.finish();const s=[-1,1].map(l=>{const c=ve(e,0,0,10.725);c.box(Vt,0,2.59,0,3.06,5.23,.158);for(let h=0;h<9;h++)c.box(2380871,0,.34+.554*h,0,3.06,.036,.194);for(const h of[.148,2.6,5.067])c.box(ce,0,h,0,3.065,.084,.221);c.box(Re,-l*1.304,1.427,0,.106,.452,.263);for(const h of[-1,1])c.box(9289674,h*.496,3.682,0,.93,.954,.214);return c.finish()});return l=>{const c=l.shedDoors;o.position.y=1.54-.29*Math.sin(c*Math.PI*6)**2,s.forEach((h,d)=>{const u=d?1:-1;h.rotation.y=u*c*Math.PI/2,h.position.set(u*(3.063-1.53*Math.cos(h.rotation.y)),0,10.725+1.53*Math.sin(c*Math.PI/2))})}}const mf=2383954,by=3569512;function ul(n,e,t,i,r=!1){const o=Zo(384,384,s=>{s.translate(192,192),s.fillStyle="#171e23",s.beginPath(),s.arc(0,0,192,0,ge*2),s.fill(),s.strokeStyle="#fef9df",s.lineWidth=3,s.fillStyle="#fff9ee",s.textAlign="center",s.textBaseline="middle",s.font="bold 36px Arial";for(let l=0;l<=40;l++){const c=(l/40-.5)*ge*1.52,h=Math.sin(c),d=-Math.cos(c),u=l%5?164:152;s.beginPath(),s.moveTo(h*u,d*u),s.lineTo(h*180,d*180),s.stroke(),l%10===0&&s.fillText(String(l/(r?2:5)),h*123,d*123)}s.font="22px Arial",s.fillStyle="#ffdeb9",s.fillText(r?"km/h":"bar",0,72)});n.cyl(Re,e,t,.014,i*1.144,.052,"z",32),n.torus(Ee,e,t,.043,i*1.037,.006),$o(n,o,e,t,.048,2*i,2*i);const a=ve(n,e,t,.052);return a.box(Je,0,.338*i,0,.054*i,1.11*i,.003),a.cyl(6839376,0,0,.006,i*.127,.012,"z"),a.finish(!1)}function Jp(n){const e=new Map;function t(v,y,_,R,A,I,k,S){const M=new Dt(new Yi(I,k,S),new Hn({visible:!1}));M.position.set(_,R,A),v.add(M),e.set(M,y)}n.box(ce,-.731,2.511,1.639,.104,.625,.108),n.cyl(ce,-.731,2.673,1.765,.047,.352,"z");const i=ve(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let v=0;v<3;v++)i.box(15504922,0,0,0,.02,.46,.019,0,0,v*ge/3);i.cyl(ir,0,0,0,.049,.058,"z"),i.cyl(Re,0,.203,.051,.021,.14,"z"),i.finish(),t(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=ve(n,.603,2.554,1.958),o=new hd(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(mf,-.15,-.413,-.185,1.793,.811,.711),r.box(by,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const a=ve(r,0,.206,-.287);a.rotation.x=-.36,a.box(mf,-.15,0,-.04,1.81,.412,.09),a.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let v=-5;v<=3;v++)for(const y of[-.172,.175])a.cyl(12227671,v*.19,y,.017,.009,.016,"z",6);for(const[v,y,_]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){a.box(1653560,v,y,.014,_,_,.023);for(const R of[-1,1])for(const A of[-1,1])a.cyl(14921059,v+R*(_/2-.016),y+A*(_/2-.016),.032,.011,.015,"z",6)}const s=ul(a,-.071,.005,.154,!0),l=ul(a,.231,.047,.092),c=ul(a,.457,.047,.092);for(const[v,y]of[Je,yt,He].entries()){const _=-.584+v*.105;a.cyl(Re,_,-.071,.02,.043,.03,"z"),a.cyl(y,_,-.071,.046,.036,.042,"z"),a.cyl(ce,_,.049,.016,.031,.022,"z"),a.line(ir,ue(_,.046,.02),ue(_,.105,.08),.013),a.stone(15315288,_,.106,.082,.022,.022,.022)}t(a,"Battery",-.584,-.071,.067,.096,.105,.079),t(a,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(v=>{const y=new Dt(new Wr(.027,16),new Hn);return y.position.set(v,-.071,.069),a.add(y),y.material.color});t(a,"Horn",-.375,-.07,.064,.109,.12,.08),a.box(Re,-.817,.026,.042,.116,.294,.083);for(const v of[-.085,.125])a.box(ce,-.817,v,.091,.143,.097,.07);for(let v=0;v<5;v++)a.box(Re,-.817,.094+v*.014,.128,.113,.008,.009);for(let v=0;v<20;v++)r.torus(Re,-.83+.041*Math.sin(v*.22),.045,-.118+v*.014,.021,.006);t(a,"Radio",-.817,.013,.106,.15,.315,.124),a.finish(!1),r.box(ce,.369,.035,.046,.234,.06,.331);for(let v=0;v<6;v++)r.box(Je,.28,.071,.161-v*.045,.045,.004,.007);const d=ve(r,.392,.069,.047);d.box(Re,0,.06,0,.075,.132,.077),d.box(2499626,.019,.138,0,.223,.066,.073),d.box(5459272,.019,.17,0,.195,.007,.056),d.finish(!1),t(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const v of[-1,1])for(const y of[-1,1])r.cyl(Ee,-.395+v*.061,.06,.078+y*.061,.012,.018,"y",6),r.cyl(Ee,.369+v*.101,.071,.046+y*.143,.013,.018,"y",6);const u=ve(r,-.395,.064,.078);u.cyl(yt,0,.066,0,.053,.117),u.box(yt,-.082,.127,0,.219,.047,.079),u.box(16732976,-.189,.123,0,.055,.067,.08),u.cyl(ce,0,.16,0,.023,.019),u.finish(!1),t(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Ee,-.032,.038,.152,.258,.029,.146),r.box(Re,-.032,.055,.152,.21,.008,.039);const f=ve(r,-.032,.056,.152);f.cyl(ir,0,.063,0,.013,.118),f.stone(ir,0,.13,0,.031,.031,.031,1),f.finish(!1),t(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(Je,.636,.048,.003,.185,.005,.278);const m=Zo(256,256,v=>{v.strokeStyle="#493a32",v.lineWidth=4,v.strokeRect(22,27,212,74),v.strokeRect(99,33,58,68),v.beginPath(),v.moveTo(100,34),v.lineTo(156,98),v.moveTo(156,34),v.lineTo(100,98),v.stroke(),v.beginPath(),v.roundRect(23,157,210,56,25),v.stroke();for(const y of[116,227])for(const _ of[47,70,186,209])v.beginPath(),v.arc(_,y,11,0,ge*2),v.stroke()}),x=$o(r,m,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-ge/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const g=Object.entries({delivery:"07   B17",collection:"08   B17",shed:"09   B17",oil:"10   T21",inbound:"11   B17 + G32",outbound:"12   B17 + G32",grain:"13   H43",roundtrip:"14   B17 + G32"}).map(([v,y])=>{const _=Mt(r,y,.636,.053,-.095,.151,.042,0,"","#162e32");return _.rotation.x=-ge/2,{job:v,sheet:_}});return t(r,"Order",.635,.055,.003,.188,.042,.296),Mt(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(ay,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(e.keys()),keys:e,update(v){i.rotation.z+=Math.max(-.45,Math.min(.45,(v.parked?7.8:0)-i.rotation.z)),h[0].setHex(v.battery?16774574:7365455),h[1].setHex(v.starter?16755220:v.running?4582023:8006689);for(const{job:y,sheet:_}of g)_.visible=y===v.job;o.intensity=v.battery?1.43:0,d.rotation.x=.81-v.power*.28,u.rotation.y=(v.brake-.6)*1.42,f.position.x=-.032-.081*v.dir,s.rotation.z=(.5-Math.abs(v.v)*.18)*1.52*ge,l.rotation.z=(.5-Math.max(0,5*v.air-1.5*v.pressure)/8)*1.52*ge,c.rotation.z=(.5-.48*v.pressure)*1.52*ge}}}const My=[7361344,8544331,7689538,9728865,8938577],wy=[8615271,10917766,7366758,9799801,6445139,10914420],Zp=7882290,Va=je(_n).z;function Wa(n,e,t,i=Po){const r=Math.hypot(t.x-e.x,t.z-e.z)+.003,o=Math.atan2(t.x-e.x,t.z-e.z),a=(e.x+t.x)/2,s=(e.z+t.z)/2;n.box(Zp,a,-.068,s,i*.83,.09,r,0,o),n.box(9670279,a,-.019,s,i,.036,r,0,o),n.box(13684176,a,.001,s,i*.7,.004,r,0,o)}function Nn(n,e,t,i,r,o=!1,a,s=!1){const l=(r==null?void 0:r.route)??!1,c=s?[]:a?[a]:Ir,h=a?-1/0:Va;for(let d=t;d<i;d+=28){const u=ve(n),f=Math.min(i,d+28);for(let m=0;m<40;m++){const x=d+m*.7;if(x>=f)break;const g=je(x,l,e),p=Math.abs(g.z-h)<4.25,v=(R,A,I,k,S,M)=>{const L=je(x,l,e+A);u.box(R,L.x,I,L.z,k,S,M,0,g.yaw)};if(p)continue;const y=!l&&!e?c.find(R=>x>=R.start&&x<R.start+17):void 0,_=y?je(x,y.route).x:0;if(s||!r||g.z>r.start+16.95){v(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),v(Bn(My),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const R of[-1,1])if(v(9929575,R*1.88+(R*_>0?_:0),-.318,.394,.131,.798),!o){const A=y&&x-y.start<oc,I=R*Bt;v(A?4277831:5062968,I+_/2,-.097,(A?.77:.286)+Math.abs(_),.037,.167);for(const k of[-1,1])A&&k!==R||v(6641483,I+k*.099+(k*_>0?_:0),-.067,.046,.045,.057)}}if(!(!s&&r&&x-r.start<7))for(let R=0;R<(o?4:15);R++){const A=(Ie()-.5)*4.1,I=je(x+(Ie()-.5)*.612,l,e+A);if(Math.abs(A)<1.28&&Math.abs(I.z-g.z)<.164)continue;const k=.037+Ie()*.073;u.stone(Bn(wy),I.x,-.172-Math.max(0,Math.abs(A)-1.512)*.208,I.z,k,k*.71,k*.93,0,Ie()*ge)}}for(const m of[-1,1]){const x=g=>je(g,l,e+m*Bt);for(let g=d;g<f;g+=.5){const p=s?void 0:r??(e?void 0:c.find(v=>g>=v.start&&g<v.start+17));if(p&&m===(r?-p.side:p.side)){const v=g-p.start;if(v<oc)continue;const y=hf(!!r,Xp),_=hf(!!r,vo);if(v+.5>y&&v<_){v<y&&Wa(u,x(g),x(p.start+y)),v+.5>_&&Wa(u,x(p.start+_),x(g+.5));continue}}Wa(u,x(g),x(Math.min(f,g+.5)))}}u.finish(!1)}}function Sy(n,e){for(const t of[!1,!0]){const i=e.start+Fi(t),r=t?-e.side:e.side,o=(a,s)=>je(i+a,t&&e.route,r*s);for(let a=-5;a<5;a++){const s=l=>o(l*.4,-Bt+.131+(Math.abs(l)===5?.106:0));Wa(n,s(a),s(a+1),.064)}}for(const t of ey()){const i=new mc(t.map(([r,o])=>new Te(r*e.side,-o)));for(const[r,o,a]of[[.081,-.11,Zp],[.032,-.029,13684176]]){const s=new Ks(i,{depth:r,bevelEnabled:!1});n.part(s,a,0,o,e.start+Fi(!1),1,1,1,-ge/2)}}}function Vs(n,e,{far:t=!1,set:i,lever:r}={}){const o=ve(n);Sy(o,e);const a=t?e===Ir[1]&&n.scale.x>0?-3.78:-3.2:e.name==="J3"?-3.76:-ri(.35,.65),s=e.start+1.04,l=t?e.start-8.75:s;t&&(o.box(ce,a,-.08,(s+l)/2,.076,.064,s-l),o.box(Ee,a,.005,l,.304,.267,1.83)),o.box(5326907,a,.024,l,.482,.334,1.58),o.box(ce,a,.197,l,.492,.042,1.61);for(const v of[-1,1])o.box(Ee,a+.198*v,.225,l,.033,.021,1.56),o.box(ce,(a+1.45)/2,-.122,e.start+.94+v*.49,1.45-a,.09,.212);o.finish(),Hs(n,a,-.087,l,1.28,2.16);const c=ve(n,0,0,s);for(const v of[-.47,.37]){c.box(Re,(a+.75)/2,-.07,v,.75-a,.044,.075);for(const y of[-1,1])c.cyl(11308908,y*.54,-.046,v,.054,.028)}const h=ve(n,a,.572,l);h.cyl(ce,0,-.216,0,.037,.519),h.box(Re,0,.014,0,.391,.388,.391);const d=ve(h,0,.014),u=ve(h,0,.014);for(const v of[-1,1])d.box(Je,0,0,v*.202,.067,.291,.012),u.box(Je,v*.202,0,0,.012,.291,.067);d.finish(),u.finish(),h.finish();const f=r?ve(n,Ni,.45,yl):null;if(r&&f){const v=ve(n,Ni,0,yl);v.name=r+" stand",v.box(9603191,0,-.19,0,1.22,.26,.8),v.box(ce,0,.118,0,1.04,.57,.5),v.cyl(Re,0,.45,0,.172,.51,"z"),v.cyl(Ee,0,.45,0,.088,.54,"z"),v.cyl(Re,0,.45,0,.054,.57,"z",6);for(const _ of[-1,1])for(const R of[-1,1])v.cyl(Ee,R*.39,.413,_*.163,.043,.044,"y",6);for(const _ of[.06,.25])v.box(He,0,_,0,1.052,.074,.527);v.box(ce,.52,.55,1.48,.071,1.68,.071),v.box(9603191,.52,-.12,1.48,.26,.31,.26);const y=ve(v,.52,1.384,1.48);y.scale.set(n.scale.x,1,n.scale.z),dr(y,r,0,0,0,.657,.423),y.finish(),v.box(5783602,-Ni/2,-.183,0,Ni,.122,.248),v.box(ce,-.55,-.051,0,.24,.13,.21),v.finish(),c.box(Re,Ni/2,-.068,0,Ni,.05,.094),c.box(ce,.52,-.065,-.05,.115,.05,.93),f.cyl(He,0,.507,0,.042,1.081),f.cyl(Re,0,1.06,0,.059,.293),f.cyl(yt,0,.311,0,.162,.16,"z"),f.name=r+" lever",f.finish()}c.finish();const m=32,x=new ed(new Yi,new jo,m*4);x.receiveShadow=!0,n.add(x);const g=new $t;let p=-1;return v=>{const y=typeof v=="number"?v:i?i(v):Wp(v,e);if(y===p)return;p=y,f&&(f.rotation.z=e.side*(y-.5)*1.74),d.rotation.z=u.rotation.x=e.side*ge*y/2,c.position.x=e.side*Vp*(.5-y);let _=0;for(const R of[!1,!0]){let A=lf(e,R,0,y);for(let I=1;I<=m;I++){const k=lf(e,R,I*oc/m,y),S=Math.hypot(k.x-A.x,k.z-A.z);g.rotation.y=Math.atan2(k.x-A.x,k.z-A.z);for(const M of[!1,!0])g.position.set((A.x+k.x)/2,M?-.011:-.063,(A.z+k.z)/2),g.scale.set((A.width+k.width)*(M?.5:.425),M?.03:.082,S+.004),g.updateMatrix(),x.setMatrixAt(_,g.matrix),x.setColorAt(_++,new lt(M?15066847:6373945));A=k}}x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere()}}function Ey(n,e,t,i){if(Nn(n,0,0,e,mi,!1,mi,t),!t)return Nn(n,0,0,17,void 0,!1,mi),Vs(n,mi,{lever:i})}function gf(n,e,t,i){Nn(n,e,t,i,void 0,!0,mi,!0)}function Ty(n,e,t,i,r){const o=ve(n,e,0,t);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(ce,0,.451,0,.081,.663),o.box(Re,0,.914,0,.462,.787,.197);for(const c of[.743,1.08])o.cyl(4014915,0,c,.094,.147,.17,"z",16),o.box(ce,0,c+.142,.169,.279,.024,.301,.113);if(r==="T4"||r==="T3"){o.box(ce,0,1.385,0,.067,.225,.064),o.box(Re,0,1.59,0,.483,.348,.086),o.box(Je,.022,1.59,.05,.369,.054,.019);for(const c of[-1,1])o.box(Je,-.13,1.59+c*.057,.052,.185,.052,.022,0,0,c*.72)}Mt(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const a=c=>{const h=new Dt(new Wr(.117,24),new Hn);return h.position.set(0,c,.187),o.add(h),h.material.color},s=a(1.08),l=a(.743);return c=>{s.setHex(c?4528153:16719890),l.setHex(c?16776417:2107436)}}function Ay(n){const e=[],t=new Map,i=ve(n);function r(a,s,l,c,h,d=!1){const u=c===Xd,f=u?An-Jn:Tn,m=u?xo:Ir[1],x=Math.asin(c/(2*an))*an;for(const g of[!1,!0]){const p=g?-1:1,v=a+(g?f:0),y=s+(g?c*l:0),_=new yi;_.scale.set(p,1,l*p),_.position.set(v,0,y-m.start*l*p),n.add(_);const R=d&&!g;if(Nn(_,0,m.start,m.start+x,m,!0,m,R),!R){Nn(_,0,m.start,m.start+17,void 0,!0,m),e.push(Vs(_,m,{far:!0,set:h}));const I=y+17*l*p;t.has(v)||t.set(v,[]),t.get(v).push([Math.min(y,I),Math.max(y,I)])}const A=I=>{const k=je(m.start+x*I/12,m.route);return ue(v+k.x*p,5.78,y+(k.z-m.start)*l*p)};for(let I=0;I<12;I++)i.line(ce,A(I),A(I+1),.008)}}for(const{sign:a,bypass:s,freight:l,fast:c}of Object.values(Cs)){r(0,a*s,a,bl,d=>d.phase==="runround"&&!lr(d)?si.smoothstep(d.timer,0,1.7)*(1-si.smoothstep(d.timer,33,35)):0);const h=d=>!lr(d)&&(a===1?d.phase==="arrival"&&!d.exchangeDone||d.phase==="departure"&&d.job==="roundtrip":d.phase==="departure"&&d.job!=="roundtrip"||d.phase==="arrival"&&d.exchangeDone&&d.job!=="roundtrip");r(Tn,a*l,a,bl,d=>Number(h(d)),!0),r(Jn,a*c,a,Xd,d=>Number(h(d)&&(a===1?d.phase==="arrival":d.exchangeDone)))}r(0,jt,1,Ja-jt,a=>Wp(a,Ir[1]));const o=Ir[0];Nn(n,0,0,17,void 0,!1,o),t.get(0).push([0,17]),e.push(Vs(n,o));for(const[a,s,l]of[[0,-115,192],[Tn,-104,Cs.south.freight],[Jn,-273,304],[An,-273,304]]){let c=s;for(const[h,d]of t.get(a).sort((u,f)=>u[0]-f[0]))h>c&&Nn(n,a,c,h,void 0,a!==0,!1,!0),c=d;Nn(n,a,c,l,void 0,a!==0,!1,!0)}return i.finish(!1),e}function Ry(n){const e=[-272,-239,-206,-173,-140,-107,-74,-44,-10,26,57,87,118,150,182,214,246,278,304],t=3695686;for(const[i,r]of e.entries()){const o=r>120?3.26:r===26?-11.8:r<-69?-5.4:-4.38,a=An+3.7;for(const s of[o,a]){n.box(9539457,s,.15,r,.46,.82,.5);for(const l of[-1,1])n.box(t,s+l*.155,3.85,r,.074,7.28,.164);for(let l=1;l<14;l++)n.box(t,s,.32+l*.51,r,.042,.62,.05,0,0,l%2?.55:-.55)}for(const s of[6.92,7.46])n.box(t,(o+a)/2,s,r,a-o+.47,.086,.15);for(let s=0;s<32;s++)n.box(t,o+(a-o)*(s+.5)/32,7.19,r,1.127,.049,.064,0,0,s%2?.501:-.501);for(const[s,l,c]of[[0,-69,119],[Tn,-104,Cs.south.freight],[Jn,-272,304],[An,-272,304]]){r>=l&&r<=c&&(n.cyl(Re,s,6.62,r,.083,.45),n.cyl(t,s,6.14,r,.03,.644),n.box(t,s,5.946,r,1.12,.048,.066));const h=Math.max(r,l),d=Math.min(e[i+1]??r,c);if(!(d<=h)){n.box(5391927,s,5.78,(h+d)/2,.021,.019,d-h);for(let u=0;u<4;u++){const f=x=>ue(s,6.13+.1*(x-2)**2,h+(d-h)*x/4),m=f(u);n.line(ce,m,f(u+1),.013),n.line(ce,m,ue(s,5.79,m.z),.01)}}}}}function Cy(n){const e=Ay(n);Nn(n,0,0,sn,Ir[0]);const t=je(sn),i=new yi;i.position.set(t.x,0,t.z),n.add(i),Nn(i,0,0,rn-sn,void 0,!1,mi),Nn(i,0,0,Gn-sn+16,mi,!1,mi),e.push(Vs(i,mi,{lever:mi.name}));const r=je(rn),o=new yi;o.position.set(r.x,0,r.z),n.add(o),Nn(o,0,0,As+1-rn,void 0,!1,xo),Nn(o,0,0,Rs+1-rn,xo,!1,xo),e.push(Vs(o,xo,{lever:xo.name}));const a=ve(n);for(const c of[-18,0,Tn,Jn,An])for(const h of[-1,1]){const d=c+h*.754;a.box(ce,d,-.061,Va,.182,.09,8.6),a.box(12830400,d,.002,Va,.075,.011,8.6),a.box(Re,d-h*.082,.001,Va,.064,.006,8.62)}Ry(a);for(const c of[je(190,!1),je(As),je(Gn+15,"oil"),je(Rs,"grain")]){const{x:h,z:d}=c;for(const u of[-1,1]){a.box(Re,h+u*.73,.301,d,.151,1.33,.15);const f=h+u*.73;a.line(ce,ue(f,.805,d),ue(f,.066,d+1.18),.151,.142),a.box(Re,f,.038,d+.6,.182,.112,1.41),a.cyl(Re,h+u*.73,.891,d-.23,.24,.29,"z"),a.box(Je,h+u*.77,.784,d-.122,.548,.418,.027)}a.box(yt,h,.784,d,2.622,.419,.218)}a.finish();const s=ve(n,-ri(.36),0,-43);s.box(9142387,0,.497,0,.11,1.573,.11),dr(s,"15",0,1.24,0,.67,.44),s.finish();const l=Rp.map(c=>{const h=G_(c),d=Ty(n,h.x,h.z,h.yaw,c.code);return u=>d(c.clear(u))});return c=>{e.forEach(h=>h(c)),l.forEach(h=>h(c))}}function ac(n,e,t,i,r){const o=i+.038;n.cyl(4278096,e,t,.139,o,.142,"z",16),n.box(Re,e,t+o,.253,o*2.05,.032,.295,.083);const a=new Dt(new Wr(i,20),new Hn);return a.name=r,a.position.set(e,t,.215),n.add(a),a.material.color}function Ph(n,e,t,i,r=!1){const o=ve(n,e,r?.54:0,t);o.name="Rail repeater",o.rotation.y=i>0?ge:0,r?(o.box(ce,0,2.08,-.14,.1,1.28,.17),o.box(ce,0,2.36,-.4,.14,.124,.64)):(o.box(9866624,0,.029,0,.44,.54,.4),o.cyl(ce,0,1.27,0,.068,2.48),o.cyl(Re,0,.329,0,.135,.068)),o.box(Je,0,2.58,0,.556,1.095,.175),o.box(Re,0,2.58,.082,.538,1.038,.112),o.box(ce,0,2.58,-.131,.534,1.027,.113),o.box(Re,0,1.662,0,.452,.52,.16);for(const l of[-1,1])o.box(Je,0,1.662,.093+l*.003,.062,.49,.024,0,0,l*.63);const a=ac(o,0,2.81,.17,"Rail red"),s=ac(o,0,2.35,.17,"Rail green");return o.finish(),l=>{a.setHex(l?4791062:16720662),s.setHex(l?1179509:1060643)}}function $p(n,e,t,i){const r=ve(n,e,0,t);r.name="Road signal",r.rotation.y=i*ge/2,r.box(9866624,0,-.045,0,.42,.41,.42),r.cyl(ce,0,1.43,0,.064,2.83),r.cyl(Re,0,.192,0,.13,.072);for(const s of[-1,1]){const l=.107+s*.018;r.box(yt,0,2.68,l,.247,1.845,.064,0,0,s*.59),r.box(Je,0,2.68,l+.034,.158,1.721,.012,0,0,s*.59)}r.cyl(ce,0,2.68,.17,.034,.026,"z",6),r.box(ce,0,1.537,0,.86,.508,.213),r.box(Re,0,1.537,.1,.831,.478,.065);const o=ac(r,-.203,1.537,.134,"Road left"),a=ac(r,.203,1.537,.134,"Road right");return r.finish(),(s,l)=>{const c=Math.floor(l*2.5)%2;o.setHex(s&&c===0?16719891:4397851),a.setHex(s&&c===1?16719891:4397851)}}function Qp(n,e,t,i,r){const o=ve(n,e,0,t);o.name=i+" cabinet",o.box(9800572,0,-.082,0,.899,.412,.578),o.box(ce,0,.201,0,.75,.17,.417),o.box(r?7571330:15046934,0,.919,0,.77,1.317,.43),o.box(ce,0,1.59,0,.827,.052,.49);for(const a of r?[r]:[-1,1]){const s=ve(o,0,0,0);s.rotation.y=a>0?0:ge,s.box(ce,0,.925,.216,.715,1.206,.024),s.box(r?7571330:He,0,.925,.23,.686,1.174,.026),s.box(2110776,0,1.239,.252,.562,.389,.042);for(const l of[-1,1])s.cyl(Ee,l*.136,1.238,.28,.096,.038,"z"),s.cyl(l<0?yt:2332514,l*.136,1.238,.316,.076,.057,"z"),s.cyl(Ee,-.348,.912+l*.408,.248,.019,.146);s.box(Re,0,.824,.251,.582,.322,.038),Mt(s,i,0,.824,.274,.545,.288,0,"#fff6e8","#241912");for(const l of[.427,.493,.559])s.box(ce,0,l,.249,.417,.027,.031,.3);s.finish()}o.finish()}const ho=1974567,Xa=3618104,Py=Zo(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let e=-1;e<5;e++)for(const t of[-1,1])n.beginPath(),n.moveTo(384+t*(e*147+10),-10),n.lineTo(384+t*(e*147+140),202),n.stroke()}),e0=new Hn({color:16774342}),ky=Zo(128,128,n=>{const e=n.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fffefa"),e.addColorStop(.3,"#ffca6399"),e.addColorStop(1,"#ff9b2600"),n.fillStyle=e,n.fillRect(0,0,128,128)}),fl=new W1({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function Qo(n,e,t=!1,i){Ly(n,e);const r=e/2-.63;n.box(ce,0,1.14,0,2.64,.34,r*2),n.box(Re,0,.86,0,1.16,.5,r*1.9);const o=[],a=t?e>bn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const s of a){const l=ve(n,0,.46,s);l.cyl(ce,0,0,0,.098,2.2,"x");for(const c of[-1,1]){l.cyl(ir,c*.748,0,0,.46,.14,"x",32),l.cyl(ce,c*.685,0,0,.489,.035,"x",32),l.cyl(Re,c*.825,0,0,.418,.04,"x",32),l.cyl(4735298,c*.849,0,0,.335,.05,"x",24),l.cyl(Ee,c*.887,0,0,.165,.14,"x",16),l.box(11903346,c*.883,.278,0,.02,.077,.038),n.box(Xa,c*1.06,.665,s,.19,.37,1.3),n.box(Re,c*1.06,.49,s,.32,.41,.43),n.box(5460308,c*1.23,.48,s,.048,.33,.34),n.cyl(Xa,c*1.27,.48,s,.115,.06,"x",8);for(const h of[-1,1]){n.box(ce,c*1.12,.55,s+h*.255,.1,.46,.065);for(let d=0;d<5;d++)n.cyl(d%2?ce:6116688,c*1.087,.788+d*.046,s+h*.41,.139,.035,"y",10)}}o.push({axle:l.finish(),offset:s}),Hs(n,0,-.082,s,4.7,2,.7)}for(const s of[-1,1]){n.box(Xa,s*1.32,1.2,0,.12,.23,r*2),n.box(t?10102813:ce,0,.91,s*(r-.087),2.8,.73,.17),t&&$o(n,Py,0,.914,s*(r+.003),2.8,.715,s>0?0:ge,!0);for(const c of[-1,1]){const h=c*.88;n.box(Re,h,1.02,s*(r+.05),.42,.41,.11);for(const d of[-.155,.155])for(const u of[.875,1.165])n.cyl(Ee,h+d,u,s*(r+.119),.026,.032,"z",6);n.cyl(ce,h,1.02,s*(r+.205),.17,.26,"z",16),n.cyl(Ee,h,1.02,s*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,s*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,s*(r+.62),.262,.022,"z",24)}n.box(ce,0,.988,s*(r+.063),.33,.38,.13),n.cyl(Ee,0,.99,s*(r+.2),.097,.22,"z"),n.torus(Re,0,.988,s*(r+.317),.094,.047,"x");const l=ve(n,0,.983,s*(r+.317));l.torus(Ee,0,-.153,0,.074,.026),l.cyl(ce,0,-.312,0,.048,.247);for(let c=0;c<5;c++)l.cyl(Ee,0,-.234-c*.035,0,.049,.012);l.torus(5392706,0,-.505,0,.102,.037),l.cyl(15248698,0,-.311,.082,.019,.252,"z"),l.finish(),!t||s===1?i==null||i.push(l):l.name="Hood coupling";for(let c=0;c<8;c++){const h=ge*c/8;n.cyl(Re,.394+.087*Math.sin(h),.937-c*.065,s*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(yt,.393,.918,s*(r+.12),.22,.055,.09)}return Hs(n,0,-.086,0,5.2,e*1.32),o}function xf(n,e,t,i,r){n.cyl(Re,e,t,i,.173,.18,"z",24),n.cyl(Ee,e,t,i+r*.098,.146,.035,"z",24);const o=new Dt(new Wr(.118,28),e0);o.position.set(e,t,i+r*.12),o.rotation.y=r>0?0:ge,n.add(o);const a=$o(n,ky,e,t,i+r*.128,.64,.64,o.rotation.y);return a.material.blending=Sl,a}function t0(n="D  07"){const e=[],t=new hr,i=Qo(t,bn,!0,e);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Ee,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(Xa,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const h of[-.84,.84])t.box(ce,c*1.404,.65,h,.035,.725,.063);for(const h of[-2.92,2.92])t.box(ce,c*1.08,.69,h,.21,.244,2.48)}const r=ve(t,0,1.5*(1-.59),0);r.scale.set(.63,.59,1),r.profile(yt,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),r.box(11675162,0,2.23,-4.575,1.54,1.106,.037),r.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)r.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);r.box(yt,0,2.236,-4.668,.06,1.06,.052);const o=[xf(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const h of[-1,1])o.push(xf(t,h*.568,1.67,c*5.037,c));for(let h=0;h<6;h++){const d=-3.996+h*.954;r.box(8855833,c*.984,2.22,d,.03,1.3,.927),r.box(h%2?ff:14035997,c*1.002,2.22,d,.03,1.279,.902);for(const u of[1.8,2.58])r.box(7086363,c*1.03,u,d-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(r.box(7412758,c*1.021,f,d,.016,.054,.625),r.box(15417895,c*1.044,f+.025,d,.059,.034,.67,0,0,c*.26))}r.box(7282972,c*1.039,2.1,d+.377,.036,.194,.026),r.box(10494233,0,3.105,d,1.435,.016,.025)}r.box(Je,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(Je,c*.685,1.866,4.527,.04,.123,.96);for(const h of[-4.37,-3.41,-2.45,-1.49,-.53,.43])r.cyl(7020826,c*1.026,2.7,h,.025,.042,"x",6),r.cyl(7020826,c*1.026,1.7,h,.025,.042,"x",6),r.box(15877158,c*.736,3.098,h+.21,.019,.013,.91);for(const h of[-3.84,-1.17,.525])r.torus(ce,c*.535,3.114,h,.068,.019,"x");for(const h of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(He,c*1.411,1.972,h,.027,1.051);t.line(He,ue(c*1.411,2.49,-5.04),ue(c*1.411,2.49,1.21),.03),t.line(He,ue(c*1.411,2.49,4.03),ue(c*1.411,2.49,4.974),.03);for(const h of[gi-.298,gi+.298]){t.box(ce,c*1.45,.902,h,.087,1.21,.051),t.cyl(He,c*1.532,2.33,h,.023,1.81);for(const d of[1.48,3.222])t.cyl(He,c*1.471,d,h,.026,.165,"x")}for(const h of[.35,.712,1.073,1.439])t.box(ce,c*1.423,h,gi,.142,.067,.566),t.box(He,c*1.498,h+.008,gi,.015,.046,.566)}r.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(ce,-.385,3.82,.892,.106,.264),t.cyl(Re,-.385,3.96,.892,.163,.048);const a=[],s=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const h=2.685+c*1.352;t.box(yt,0,2.06,h,2.895,1.084,.113),t.box(8725787,0,2.593,h,2.87,.071,.141),t.box(yt,0,3.923,h,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(yt,u,3.18,h,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(ho,0,u,h,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(ho,u,3.214,h,.052,1.16,.149);for(const f of[-1,1])t.box(ho,u*.977,3.214+f*.538,h,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}ll(t,fl,0,3.214,h,2.54,1.11,.007),t.line(Re,ue(.938,3.795,h-.092),ue(1.194,3.106,h-.092),.015),t.line(Re,ue(1.075,3.459,h-.104),ue(1.222,2.86,h-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(ho,u,f,h,1.22,.045,.13);for(const f of[-.601,.601])t.box(ho,u+f,3.215,h,.039,1.16,.131);ll(t,fl,u,3.214,h,1.195,1.134,.007),t.line(Re,ue(u+.225,3.796,h+c*.082),ue(u+.481,3.131,h+c*.082),.013),t.line(Re,ue(u+.437,3.483,h+c*.089),ue(u+.514,2.855,h+c*.089),.016)}t.box(yt,c*1.399,2.055,2.114,.105,1.09,1.477);const d=ve(t);d.box(yt,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(yt,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(yt,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,m=u<3?t:d;for(const g of[2.62,3.785])m.box(ho,c*1.396,g,u,.122,.048,f);const x=ll(m,fl,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(x)}d.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),d.box(ff,c*1.484,2.065,3.35,.025,1.014,.893),d.box(ce,c*1.509,2.423,3.702,.062,.047,.203),a.push(d.finish()),Mt(t,n,c*1.458,2.245,2.112,.696,.214,c*ge/2,"#351e18")}t.profile(Je,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(ce,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const l=ve(t,.398,.499,bn/2);for(let c=0;c<12;c++){const h=d=>ue(0,.14*(d/6-1)**2-.108,(d-6)*.091);l.line(Re,h(c),h(c+1),.036)}return l.cyl(15049524,0,-.108,0,.055,.12,"z"),l.finish(),{m:t.finish(),wheels:i,link:e[0],hose:l,doors:a,panes:s,lights:c=>{e0.color.setHex(c?16774342:5395545),o.forEach(h=>h.visible=c)}}}const kh=10044970,qa=6893344;function vf(n,e){const t=ve(n,e*1.52,2.54);t.box(qa,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)t.box(i%2?12080177:kh,e*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])t.box(7418913,e*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])t.box(7615778,e*.096,0,i,.077,2.34,.125);for(const i of[-1,1])t.box(8470568,e*.111,0,0,.073,.114,3.62,i*.665);return t.box(ce,e*.178,-.481,1.401,.056,.36,.045),t.finish()}function Dd(n,e,t,i){n.box(12219715,e,t+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,e+r*.528,t+.46,i+o,.047,.79,.092),n.box(15051107,e+o,t+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,e+r*.552,t+o,i,.056,.098,1),n.box(16764297,e,t+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,e+r*.429,t+.048,i,.112,.096,1)}function Zs(n,e,t,i=zp){const r=ve(n,e*1.55,1.043,i);r.torus(He,0,0,0,.225,.025,"x");for(let o=0;o<3;o++)r.box(He,0,0,0,.035,.45,.021,o*ge/3);r.cyl(Ee,0,0,0,.04,.064,"x"),r.cyl(Re,e*.044,.192,0,.022,.098,"x"),n.cyl(ce,e*1.433,1.043,i,.061,.202,"x"),t.push(r.finish())}function Ly(n,e){for(const t of Fn)for(const i of Fn){const r=sr(e)*i;n.box(ce,t*1.68,.51,r,.554,.089,.687),n.box(He,t*1.959,.51,r,.029,.081,.685);for(const o of Fn){const a=r+o*.275;n.line(ce,ue(t*1.33,1.144,a),ue(t*1.79,.502,a),.047)}for(let o=0;o<8;o++)n.box(Ee,t*1.716,.565,r-.259+o*.073,.421,.016,.024);for(const o of Fn){const a=r+o*Sh;n.box(ce,t*1.434,1.932,a,.09,1.355,.096),n.cyl(He,t*rc,1.949,a,.029,1.278);for(const s of[1.33,2.561])n.cyl(He,t*1.543,s,a,.028,.17,"x")}n.cyl(He,t*rc,1.713,r,.029,2*Sh,"z")}}function n0(n="B17"){const e=[],t=[],i=new hr,r=Qo(i,vt,!1,e);i.box(8802872,0,1.334,0,2.933,.109,11.17);const o=vf(i,-1),a=vf(i,1),s=ve(i);for(const c of[-1,1]){i.box(kh,0,2.543,c*5.543,2.876,2.438,.102),i.box(qa,0,3.83,c*5.55,2.42,.222,.11);for(const h of[-1.338,-.53,.53,1.338])i.box(qa,h,2.565,c*5.598,.118,2.4,.1);for(const h of[-1,1]){for(let d=0;d<13;d++)i.box(d%2?kh:10373675,c*1.412,1.458+d*.184,h*3.516,.109,.18,4.07);for(let d=0;d<5;d++)i.box(qa,c*1.478,2.536,h*(1.506+d*1.013),.081,2.467,.092)}for(const h of[1.36,3.766])i.box(6763043,c*1.495,h,0,.122,.114,11.186);Mt(i,n,c*1.563,2.965,4.541,1.269,.514,c*ge/2,"#673125"),Mt(i,"21 55   150  0417-8",c*1.559,1.74,4.541,1.69,.193,c*ge/2,"#673125"),Zs(i,c,t);for(const h of[-1,1])for(let d=0;d<2;d++)(c<0||h<0||d>0)&&Dd(s,c*.649,1.394,h*(2.281+d*1.234))}const l=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];i.profile(10067620,l,0,3.783,0,11.357);for(let c=-5;c<=5;c++)i.profile(7502210,l,0,3.801,c*1.125,.045);return{m:i.finish(),wheels:r,door:o,otherDoor:a,crates:s.finish(),handwheels:t,link:e[0],tail:e[1]}}function i0(n="T21"){const e=new hr,t=[],i=Qo(e,vt,!1,t),r=[];e.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const o of[-1,1]){e.part(new Or(.897,1.316,.56,16),16043150,0,2.635,o*4.559,1,1,1,o*ge/2),e.cyl(16768678,0,2.635,o*4.64,.898,.656,"z",16),e.torus(15253642,0,2.635,o*3.39,1.305,.037),e.box(ce,o*1.106,1.528,0,.114,.421,7.222);for(const a of[-.332,.332])e.cyl(Ee,o*1.435,2.557,a,.027,3.2),e.line(Ee,ue(o*1.435,4.15,a),ue(o*.66,4.56,a),.03);for(let a=0;a<11;a++)e.box(Ee,o*1.45,1.213+a*.282,0,.054,.043,.701);for(const a of[-1,1])e.cyl(Ee,o*.659,4.295,a,.035,.831),e.box(Ee,0,4.697,a,1.344,.057,.056);e.box(Ee,o*.658,4.7,0,.052,.041,2),Zs(e,o,r),e.cyl(Ee,o*1.34,1.415,1,.105,.562,"x"),e.cyl(ce,o*1.615,1.415,1,.158,.091,"x"),e.cyl(He,o*1.667,1.415,1,.108,.038,"x"),Mt(e,n,o*1.325,2.63,1.882,.87,.373,o*ge/2,"#4a4841")}return e.box(ce,0,3.973,0,1.389,.091,2.049),e.cyl(11046508,0,4.088,0,.392,.177),{m:e.finish(),link:t[0],wheels:i,handwheels:r}}function uo(n,e,t,i){const r=C0(e,t,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function hs(n,e,t){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const a=je(e+o,t),s=a.x-n.m.position.x,l=a.z-n.m.position.z;r.position.set(s*Math.cos(i)-l*Math.sin(i),.46,l*Math.cos(i)+s*Math.sin(i)),r.rotation.set(e/.46,a.yaw-i,0,"YXZ")}}function r0(n){const e=n===0,t=n===1,i=e?1341877:t?2262135:14109474,r=new hr,o=[10,6,4.2][n],a=e||t?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,a),e){r.box(Je,0,2.168,0,o,1.59,a),r.box(14071680,-.67,3,0,3,.21,1.82);for(let s=0;s<8;s++)for(const l of[-1,1])r.box(Wt,s*1.205-4.2,2.188,l*1.17,1.127,1.09,.051),r.box(ce,s*1.205-4.2,2.429,l*1.2,1.123,.029,.024);for(const s of[-2.51,3.686])r.box(ce,s,1.673,1.213,1.016,2.369,.066)}else if(t){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const s of[-1,1])r.box(Wt,2.017,1.97,s*1.156,1.396,.741,.037)}else r.box(Wt,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const s of[-1,1]){(e||t)&&r.box(Wt,o/2,e?2.122:1.987,.542*s,.071,e?1.192:.726,1.03),r.box(Je,o/2,.883,.632*s,.055,.157,.314),r.box(yt,-o/2,.929,.589*s,.045,.167,.262);for(const l of[-1,1]){const c=n===2?.319:.466,h=l*o*.318;r.cyl(Re,h,c,s*a*.447,c,.285,"z",16),r.cyl(Ee,h,c,s*(a*.447+.155),c*.6,.061,"z",12)}}return r.box(ce,o/2,.529,0,.162,.142,a+.032),Hs(r,0,.009,0,o*1.423,a*1.5),r.finish()}function Dy(n){const e=ve(n);e.box(He,0,.5,0,1.963,.712,1.03),e.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])e.cyl(Re,r*.663,.297,o*.469,.293,.18,"z",16),e.cyl(ce,r*.663,.297,o*.571,.162,.073,"z"),e.box(ce,r*.639,1.458,o*.436,.062,1.479,.063);e.box(ce,1.021,1.023,r*.359,.134,2.046,.104),e.box(Re,1.572,.175,r*.285,1.138,.058,.141)}e.box(ce,0,2.165,0,1.553,.09,1.112),e.box(3157813,-.396,1.129,0,.124,.652,.672),e.box(Re,.433,1.024,0,.351,.25,.809),e.cyl(Ee,.308,1.256,0,.037,.346),e.torus(Re,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){e.box(16773090,.786,2.066,r*.411,.09,.163,.18),e.box(13383457,-.968,.862,r*.353,.033,.091,.15),e.box(16563218,-.248,.481,r*.529,.814,.425,.034),e.cyl(Ee,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)e.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}Hs(e,0,-.019,0,3.27,1.893,.89),On(e,-.111,.592,0).scale.set(.845,.84,.845);const i=ve(n);return Dd(i,0,0,0),i.finish(),e.finish(),{m:e,load:i}}const Ka=-18+3.347;function Iy(n,e,t){const i=e!==-18,r=!i&&t<0,o=e-t*(i?ms:3.39),a=r?Ph(n,Ka,ti+.71,t,!0):Ph(n,o,ot-t*5.78,t);return s=>a(pn(s,i))}function Uy(n){const e=[-18,0,Tn,Jn,An].flatMap(l=>[-1,1].map(c=>Iy(n,l,c))),t=ve(n);t.box(5657944,0,-.152,ot,232,.275,8.416);for(let l=-25;l<=25;l++){const c=l*4.14;(c<-20||c>-15&&c<-2||c>An+2)&&t.box(Je,c,-.009,ot,2,.009,.1)}for(const l of[-1,1]){for(const c of[-62,65])t.box(11971473,c,-.118,ot+l*4.96,77,.39,1.45),t.box(Je,c,-.011,ot+l*3.93,77,.018,.11);t.box(Ee,-18+3.347*l,1.44,ti,.31,3.46,.312);for(let c=0;c<6;c++)t.box(c%2?He:Re,-18+3.347*l,.071+c*.244,ti,.334,.236,.345)}for(const l of[-1,1])t.box(ce,Ka,.594,ti+l*.503,.118,1.45,.09),t.cyl(ce,Ka,1.31,ti+l*.514,.067,.125,"z");const i=[-1,1].map(l=>{const c=ve(n,Ka,1.31,ti+l*.54);c.torus(He,0,0,0,.304,.036);for(const h of[0,ge/3,2*ge/3])c.box(He,0,0,0,.56,.036,.035,0,0,h);return c.cyl(ce,0,0,0,.092,.17,"z"),c.cyl(Re,0,.272,l*.107,.039,.224,"z"),c.finish()}),r=[-1,1].map(l=>{const c=ve(n);c.box(Vt,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)c.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return c.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-l*.746),c.finish()});for(const l of[-1,1])Qp(n,La,mo(l===1),"W",l);On(t,-14.582,-.196,ot-8.354,!0).rotation.y=2.421,On(t,-21.452,1.383,je(ar).z+3.289,!0).rotation.y=1.951,On(t,17.76,.362,14.82,!0).rotation.y=ge;for(let l=0;l<3;l++){const c=-26.3-l*.89,h=ot+5.51+Ie()*.31,d=On(t,c,.084,h,l%2===1);d.rotation.y=1.35+Ie()*.33}t.box(2120092,-27.4,2.61,ot+5.836,5.161,.164,1.903);for(const l of[-29.6,-25.2])t.box(ce,l,1.298,ot+6.577,.093,2.465,.107);t.finish();const o=[0,1,2].map(l=>{const c=r0(l);return n.add(c),c.position.z=ot+(l===1?-2:2),l===1&&(c.rotation.y=ge),c}),a=[-18,Tn].map(l=>[-1,1].map(c=>{const h=l<0?l+c*4.244:c>0?An+4.3:-4.3;return $p(n,h,ot-c*4.78,c)})),s=Dy(n);return l=>{for(const g of e)g(l);for(const g of i)g.rotation.z=l.worksGate*ge*4;r.forEach((g,p)=>g.position.set(-18+(p?1:-1)*(1.644+l.worksGate*3.35),0,ti-.28)),o.forEach((g,p)=>{g.position.x=l.traffic[p]});const c=pd(l);a.forEach((g,p)=>g.forEach((v,y)=>v(p?c:l.heldRoad||!y&&c,l.elapsed)));const h=l.phase==="processing"&&l.timer>15,d=l.phase==="processing"?h?6.2-ke((l.timer-16)/2,0,6.2):ke((l.timer-2)/2,0,6.2):l.phase==="done"&&(l.job==="delivery"||l.job==="inbound")?l.timer:0,u=ke(d/3,0,1),f=ke((d-3.2)/3,0,1),m=l.door?je(l.car).z:je(ar).z,x=-23.513+4.226*(u-f);s.m.position.set(x,1.402,m),s.load.visible=l.door>0,s.load.position.set(-17.597-4.226*f,1.394+.22*ke((d-2.92)/.28,0,1),m)}}const Lh=15840868,o0=13060900,cc=12080432,Ya=2255021,pl=11182740;function Dh(n,e,t,i,r,o,a=Je){n.box(a,e,t,i,r+.207,o+.212,.137),n.box(2639195,e,t,i+.087,r,o,.051),n.box(5334646,e-r*.236,t,i+.121,r*.42,o-.081,.016),n.box(a,e,t,i+.124,.057,o,.051),n.box(a,e,t+o*.184,i+.134,r,.054,.05),n.box(a,e,t-o*.5-.071,i+.073,r+.33,.131,.383)}function Ny(n){const e=ve(n,An+11.36,0,21);e.rotation.y=-ge/2,e.box(11642522,0,.05,4,70,.59,8),e.box(Je,0,.24,8,70,.27,.451);for(let t=-34;t<35;t+=2)e.box(8486521,t,.348,6.283,.018,.012,3.417);e.box(Lh,0,4.032,0,23,8.01,8),e.box(11240035,0,.734,0,23.2,.839,8.198);for(const t of[4.04,7.876])e.box(Je,0,t,0,23.33,.271,8.28);for(let t=-3;t<=3;t++)if(Dh(e,3.06*t,6,4,1.51,2.22),t%2===0){e.box(7684916,t*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])e.box(Wt,t*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Dh(e,t*3.06,2.293,4,1.47,1.846,9916208);for(const t of[-1,1]){e.box(Je,t*11.12,4.092,4.079,.523,7.78,.254),e.box(o0,0,9.075,t*2.2,24.39,.206,5.04,t*.458);for(let i=-20;i<=20;i++)e.box(11420198,i*.581,9.149,t*2.2,.055,.123,5.09,t*.458);e.profile(Lh,[[-4,0],[0,2.093],[4,0]],t*11.47,7.97,0,.08,0,ge/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])e.box(Wt,t*11.523,r,i,.115,1.94,1.42);e.box(9782577,t*6.53,9.89,-.897,.743,2.29,.755),e.box(6567723,t*6.53,11.114,-.897,.9,.221,.903)}for(const t of[-8,-4,0,4,8])e.box(8796713,t,9.544,2.94,1.65,1.419,1.093),e.box(Wt,t,9.595,3.498,1.33,1.108,.041),e.box(5254949,t,9.595,3.54,.09,1.105,.092),e.box(6437425,t,10.318,2.788,2.04,.16,1.862,.079);e.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const t of[-9.8,-6,-2.19,2.19,6,9.8])e.line(ce,ue(t,2.65,4.1),ue(t,3.621,5.727),.062),e.box(ce,t,3.664,5.06,.101,.096,2.03);Mt(e,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const t of[-15,14,20]){e.box(Vt,t,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)e.box(Vt,t,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])e.box(ce,t+i*.931,.593,6.109,.09,.51,.451);e.box(9667702,t+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)e.stone(Bn([4618025,6787363,15751212]),t+1.717+Ie()*.535,1+Ie()*.249,5.75+Ie()*.523,.197,.161,.18)}for(const t of[-25,-13,13,25])e.cyl(Vt,t,2.62,7.142,.052,5.123),e.box(ce,t,5.123,7.142,.834,.14,.349),e.box(Je,t,5.047,7.142,.713,.071,.281),e.box(Ya,t,2.921,7.13,.596,.661,.063),Mt(e,"1",t,2.922,7.175,.528,.59,0,"#154879");e.finish()}function Fy(n){for(let e=-3;e<6;e++){const t=ve(n,52+Ie()*14,0,e*31);t.rotation.y=-ge/2;const i=Bn([15061169,12235941,14604737]),r=4+Math.floor(Ie()*4);t.box(i,0,r*1.464,0,24.36,r*2.929,9.83),t.box(ce,0,r*2.928,0,24.58,.247,10.121);for(let a=0;a<r;a++)for(let s=-3;s<=3;s++){const l=1.485+a*2.93;t.box(5464171,s*3.176,l,4.94,1.724,1.581,.071),t.box(Je,s*3.176,l,5.01,.073,1.593,.091),t.box(16773326,s*3.176,l-.832,5.04,1.915,.139,.18),Math.abs(s)===2&&(t.box(12291670,s*3.176,l-1.169,5.435,2.825,.181,1.289),t.box(14658414,s*3.176,l-.676,6.026,2.811,.87,.112))}t.finish(!1);const o=ve(n,43,0,e*26+5+(e===2?-3:0));o.rotation.y=-ge/2,o.box(Bn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const a of[-4,-1,2,5])Dh(o,a,2.15,3.54,1.388,1.916,8409660);for(const a of[-1,1])o.box(o0,1,4.946,a*1.885,15.07,.182,4.122,a*.416);o.profile(Lh,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,ge/2),o.box(cc,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function Ra(n,e,t,i){const r=ve(n,e,0,t);r.box(cc,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const a=(o-i/2)*6+3;r.profile(cc,[[-3,0],[2.98,2.73],[3,0]],a,7.79,0,14.017),r.box(8558240,a,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,a+2.976,9.195,0,.147,2.329,13.838);for(const s of[-1,1]){const l=7.08*s;r.box(2704981,a,4.753,l,4.912,3.646,.121);for(let c=0;c<9;c++)r.box(5854295,a-2.44+c*.608,4.753,l+.096*s,.061,3.721,.046);for(let c=0;c<6;c++)r.box(6443592,a,2.949+c*.727,l+.09*s,4.998,.055,.061);r.box(10306599,a-2.84,4.051,l,.418,8.325,.478);for(let c=0;c<28;c++)r.box(Bn([12937797,11029801,11356714]),a-2.642+Ie()*5.24,6.797+Ie()*.954,l-.048*s,.396,.147,.087)}}for(const o of[-1,1]){const a=(i*3+.09)*o;for(let s=0;s<3;s++){r.box(Wt,a,4.8,s*4.5-4.5,.078,3.612,4.065),r.box(8993575,a,4.131,s*4.5-6.67,.361,8.494,.321);for(let l=0;l<5;l++)r.box(6443592,a+o*.047,4.8,s*4.5-6.1+l*.8,.056,3.641,.052)}for(let s=0;s<4;s++)r.box(7693133,a+o*.063,3.5+s*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function _f(n,e,t,i){const r=ve(n,e,0,t);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function yf(n,e,t){const i=ve(n,e,0,t);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(Je,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const a of[1.042,5.693,10.356])i.torus(11311225,0,a,o,2.576,.04,"y");i.torus(He,0,11.39,o,2.403,.046,"y");for(let a=0;a<12;a++)i.cyl(He,Math.sin(a*ge/6)*2.403,10.881,o+Math.cos(a*ge/6)*2.401,.026,1.017);i.cyl(He,2.78,5.789,o,.113,11.81),i.cyl(He,1.415,11.675,o,.114,2.94,"x")}i.cyl(Vt,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Ee,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Ee,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function Oy(n){const e=je(ar).z,t=ve(n,-18,0,e);t.box(12103586,-5.409,.541,0,4.802,1.442,32),t.box(13878441,-5.435,1.307,0,4.88,.133,32);for(let a=-32;a<32;a++)t.box(a%2?He:Re,-2.992,1.238,.245+a*.5,.044,.224,.49);t.box(cc,-14.648,4.59,0,14.02,9.612,34);for(const a of[-1,1]){t.box(Ya,-14.668+a*3.6,10.139,0,7.424,.211,34.613,0,0,-a*.205),t.box(10043175,-7.542,5.303,a*6.163,.384,8.11,.55),t.box(2444377,-7.609,7.507,a*8,.126,2.332,15.36);for(let s=0;s<19;s++)t.box(ce,-7.501,7.48,a*(.418+s*.835),.081,2.453,.063);t.box(ce,-7.479,7.54,a*8,.075,.085,15.6)}for(let a=-2;a<=2;a++){const s=a*6.669;if(t.box(a===0?2432800:2512248,-7.534,3.434,s,.228,4.144,4.394),t.box(Ya,-7.248,5.5,s,.466,.309,4.829),a!==-1&&a!==0)for(let l=0;l<3;l++)Dd(t,-6.26+l*1.223,1.39,s+2.122)}t.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),t.box(Ya,-1.31,5.931,0,.205,.486,33);for(let a=-3;a<=3;a++){const s=a*4.981+2.137+(a===-1?-2.4:a===0?1.68:0);t.box(1394557,-3.328,4.27275,s,.157,3.3985,.17),t.box(1857418,-4.663,5.849,s,6.303,.222,.161,0,0,-.065),t.line(1856384,ue(-3.328,4.296,s),ue(-4.506,5.83,s),.082);for(let l=0;l<6;l++)t.box(l%2?He:Re,-3.328,1.4735+l*.2,s,.157,.2,.17)}for(const a of[-12,-6,0,6,12])t.box(ce,-4.165,5.981,a,.5,.09,1.76),t.box(16777195,-4.165,5.924,a,.429,.061,1.669);const i=new hd(16771519,11,8);i.position.set(-4.165,5.704,0),t.add(i),Mt(t,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,ge,"#11518b"),Mt(t,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,ge/2,"#144889");const r=ri(.49,.22);for(const a of[-1,1])t.box(He,r,.533,a*1.2,.137,1.63,.159),t.box(Re,r,.659,a*1.2,.173,.294,.191),t.box(He,r,-.238,a*1.2,1.02,.064,.16);dr(t,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),t.finish();const o=ve(n,-20.24,1.404,e);return o.box(Ee,0,0,0,1.723,.039,1.903),o.finish(!1),o}function zy(n){Ny(n),my(n),Fy(n),Ra(n,-38,41,4),Ra(n,-10.51,89,1),Ra(n,-36,-18,5),Ra(n,-7.5,147,1),_f(n,-11,104,30),_f(n,-39,51,38),yf(n,-11,119),yf(n,-34,6);const e=Oy(n),t=ve(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-ot)<7||(t.box(9602939,-24,.743,o,.213,2.018,1.977),t.box(pl,-24,1.727,o,.32,.127,2.02),t.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?nn(t,-23.204,o,12+Ie()*4,!0):r%3===0&&un(t,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&nn(t,o<58?-25.63:-5.77,o,10+Ie()*6,!0)}const i=ti+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const a=-18+r*(3.35+o*2.16);t.box(8486e3,a,.88,i,.164,2.32,.215);for(let s=0;s<5;s++)t.box(s===0?9340282:11775384,a+r*1.08,.008+s*.439,i,2.087,.428,.092);t.box(pl,a+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&un(t,a,i-.94,1.26)}t.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)t.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);t.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;t.box(pl,-10.6,.752,o,.121,2.06,.121);for(let a=0;a<6;a++)t.box(5268044,-10.6,.028+a*.326,o-1.375,.023,.021,2.75);r%3===1&&nn(t,-13.8,o,10+Ie()*4,!0),r%4!==0&&un(t,-11.33,o,1.1+Ie()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;nn(t,o,-82-r*1.61,8.9+Ie()*4.2,!0),un(t,o*.87,-78-r*1.84,1.26)}t.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)t.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=je(r,!0,-3.65);t.cyl(5661540,o.x,3.296,o.z,.073,7.1),t.line(Ee,ue(o.x,6.81,o.z),ue(o.x+1.21,7.44,o.z),.061),t.box(ce,o.x+1.45,7.451,o.z,.824,.138,.291),t.box(Je,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=je(r,!0,-6).x;r<79&&r!==22&&un(t,o,r,1.092)}return t.finish(),r=>{e.visible=r.door>.85,e.position.z=je(r.car).z}}const By=556708,ml=1088193,on=1394535,Sr=15897369;function s0(n="H43"){const e=new hr,t=[],i=[],r=Qo(e,vt,!1,t);e.box(By,0,2.86,0,2.77,1.67,9.83),e.box(on,0,2.074,0,2.9,.14,9.94),e.box(Je,0,3.34,0,2.8,.21,9.86),e.box(ml,0,3.7,0,2.96,.14,10),e.box(ir,0,3.91,0,1.6,.31,9.94);const o=new Or(1,.29,1,4,1).rotateY(ge/4).toNonIndexed();o.computeVertexNormals();for(const s of[-1,1]){e.part(o,ml,0,1.635,s*2.46,1.96,.862,3.44),e.box(ce,0,1.252,s*2.46,.86,.18,1.57),e.box(ir,s*1.096,3.906,0,.716,.11,9.93,0,0,-s*.346),e.box(Ee,s*1.255,1.452,0,.102,.115,10.94);for(let l=-4;l<=4;l++){const c=l*1.211;e.box(ml,s*1.408,2.877,c,.111,1.587,.082),l%2===0&&e.line(on,ue(s*1.36,2.03,c),ue(s*1.27,1.37,c),.064)}for(const l of[-1,1])e.line(on,ue(s*1.17,2.26,l*4.89),ue(s*1.17,1.4,l*5.46),.077),e.cyl(He,s*1.29,1.911,l*5.45,.034,1.25);e.cyl(He,0,2.49,s*5.45,.034,2.58,"x"),Mt(e,n,s*1.409,2.724,-1.815,.98,.46,s*ge/2,"#124360");for(let l=0;l<3;l++)e.box(Je,s*1.399,2.71-l*.102,-4.225,.021,.045,.712-l*.145);Zs(e,s,i),e.cyl(Ee,s*.345,2.9,-5.209,.033,3.17),e.line(Ee,ue(s*.345,4.475,-5.209),ue(s*.345,4.087,-4.88),.034)}for(let s=0;s<10;s++)e.cyl(Ee,0,1.56+s*.3,-5.209,.03,.7,"x");const a=[0,1].map(s=>{const l=xc(s);e.box(on,0,4.105,l,1.48,.103,1.916),e.box(Re,0,4.161,l,1.25,.024,1.74);for(const d of[-1,1])e.box(ce,d*.708,4.123,l-Math.sign(l)*1.01,.05,.064,4.032);const c=ve(e,0,4.24,l);c.box(Sr,0,0,0,1.535,.108,1.973);for(const d of[-.826,0,.826])c.box(He,0,.066,d,1.472,.057,.068);for(const d of[-1,1])Mt(e,String(s+1),d*1.401,2.855,Math.sign(l)*3.025,.433,.433,d*ge/2,"#ffbf25","#14364c");return Mt(c,String(s+1),0,.062,Math.sign(l)*.427,.49,.51,0,"#ffca30","#1a3644").rotation.set(-ge/2,0,ge/2,"XYZ"),c.finish()});return{m:e.finish(),wheels:r,handwheels:i,link:t[0],lids:a}}function Gy(n,e){const t=je(qo,"grain"),i=ve(n,t.x,0,t.z);i.box(12103319,-8.3,-.248,0,13.09,.379,32);for(let a=-1;a<=1;a++){const s=a*8.14,l=-10.32;i.cyl(9799800,l,.464,s,3.92,1.044,"y",24),i.cyl(15588023,l,8.73,s,3.67,15.56,"y",24),i.cyl(Sr,l,12.79,s,3.706,2.22,"y",24),i.cyl(on,l,16.52,s,3.79,.287,"y",24),i.cyl(ir,l,17.44,s,3.79,1.61,"y",24,.14),i.cyl(ce,l,18.431,s,.508,.413);for(const c of[1.43,5.36,9.29,15.74])i.torus(Ee,l,c,s,3.677,.048,"y");Mt(i,"M 0"+(a+2),l+3.75,12.8,s,2.6,1.16,ge/2,"#f29319","#173e5b");for(const c of[-1,1]){const h=s+c*.365;i.cyl(Ee,l+3.917,8.829,h,.038,16.75),i.line(Ee,ue(l+3.917,17.19,h),ue(l,18.64,h),.039)}for(let c=0;c<43;c++)i.cyl(Ee,l+3.917,c*.382+.79,s,.024,.81,"z")}i.box(on,-10.32,18.929,0,1.851,.51,19.1),i.box(Ee,-10.32,19.38,0,.81,.46,19.02);for(const a of[-1,1]){for(const s of[19.68,20.12])i.box(He,-10.32+a*.87,s,0,.061,.059,19.13);for(let s=-6;s<=6;s++)i.box(He,-10.32+a*.87,19.637,s*1.55,.058,1.064,.058)}i.box(14726770,-4.818,9.706,9.24,2.904,19.602,4.2),i.box(Sr,-4.818,19.91,9.24,4.266,3.624,5.017),i.box(on,-4.818,21.83,9.24,4.691,.28,5.342),i.box(Wt,-2.655,20.374,9.24,.098,1.484,4.472),i.box(on,-8,19.064,9.24,4.71,.796,1.409);for(let a=0;a<6;a++)i.box(Wt,-3.338,2.01+a*2.736,9.24,.092,1.201,1.816);for(const a of[-2.318,2.318]){for(const s of[-5.67,-3.34])i.box(Ee,s,.206,a,.728,.58,.792),i.box(on,s,5.34,a,.263,9.846,.288);i.box(on,-2.382,7.61,a,7.69,.38,.28),i.line(on,ue(-3.34,5.15,a),ue(-.49,7.61,a),.132),i.line(on,ue(-5.67,6.01,a),ue(-3.34,3.79,a),.113),i.line(on,ue(-5.67,3.79,a),ue(-3.34,6.01,a),.113),i.box(Sr,-2.34,9.97,a,7.824,.327,.216);for(let s=-4;s<=1;s++)i.line(Je,ue(s-1,7.79,a),ue(s,9.929,a),.067)}i.box(on,-2.358,10.23,0,8.054,.247,5.21),i.box(on,1.303,8.834,0,.211,2.285,4.985),Mt(i,"M · MAGTÁR",1.427,8.867,0,4.747,1.66,ge/2,"#164667"),i.line(Ee,ue(-4.77,15.53,7.64),ue(-.015,10.24,0),.311),i.box(Sr,0,8.629,0,2.062,2.86,2.066),i.cyl(Sr,0,6.674,0,.512,1.124,"y",12,1.994),i.cyl(Ee,0,5.964,0,.48,.843);const r=ve(i,0,0,0);r.cyl(ce,0,5.526,0,.383,1.115);for(let a=0;a<5;a++)r.cyl(Ee,0,5.029+a*.142,0,.414,.048);r.cyl(He,0,5.004,0,.462,.129),r.finish();const o=ve(i);o.cyl(15970875,0,4.42,0,.185,.517,"y",9,1.22);for(let a=0;a<11;a++)o.stone(16768642,.239*Math.cos(a*2.2),4.234+.034*a,.239*Math.sin(a*2.2),.053,.061,.054);o.finish(),i.box(Sr,-4.99,1.452,-5.584,3.285,3.046,4.746),i.box(Wt,-3.32,1.87,-5.584,.125,1.352,4.37);for(let a=-2;a<=2;a++)i.box(Je,-3.23,1.872,-5.584+a*.898,.086,1.428,.059);i.box(on,-4.957,3.042,-5.584,3.817,.235,5.214),i.box(on,-3.182,.532,-1.132,.424,1.179,.71),i.box(Ee,-3.182,1.171,-1.132,.53,.149,.847),On(i,-3.872,-.047,-1.18,!0).rotation.y=ge/2,i.box(ce,-3.46,1.344,-10.3,.107,3.104,.11),dr(i,"M",-3.46,2.698,-10.3,.91,.91),i.box(11051669,-9,-.237,17.997,29,.205,5.16);for(let a=0;a<15;a++){const s=-22+a*1.94;i.box(9472889,s,.58,20.8,1.886,1.66,.112),i.box(11973796,s-.97,.685,20.8,.132,1.907,.165),a%2===1&&nn(i,s,23.2,9.1+a%5*1.33,!0),un(i,s,19.877,.8+a%4*.18)}for(let a=0;a<12;a++){const s=-46+2.35*a;un(i,a<5?2.91:4.64,s,.91+.265*(a%3)),a<6&&a%2===1&&nn(i,2.92,s,10.3+a*.72,!0)}for(let a=0;a<7;a++)un(i,-7.3,-19.4-a*1.65,1.12);for(const a of[-14,14])i.cyl(ce,-5.14,3.862,a,.092,8.16),i.line(ce,ue(-5.14,7.826,a),ue(-3.06,8.409,a),.064),i.box(Ee,-2.858,8.402,a,1.27,.176,.508),i.box(Je,-2.854,8.306,a,1.085,.066,.429);return i.finish(),a=>{const s=Pp(a);r.position.y=-s.spout*.34,o.visible=s.flow,o.rotation.y=a.timer*9,e.lids.forEach((l,c)=>{const h=xc(c);l.position.z=h-(c===a.bays?Math.sign(h)*2.011*s.lid:0)})}}function Hy(){const n=new hr,e=[],t=Qo(n,Wi,!0,e),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(Je,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Ee,0,3.72,0,3.08,.21,13.37),n.box(ce,0,3.883,0,2.48,.17,12.54),n.box(Re,0,3.998,0,1.85,.19,4.43);for(let s=-10;s<=10;s++)n.box(Ee,0,4.119,s*.208,1.82,.073,.065);const a=[];for(const s of[-1,1]){const l=s*6.641;n.box(o,0,2.54,l,2.989,1.98,.087),n.box(r,0,2.969,l+s*.058,2.756,1.005,.092),n.box(r,0,3.535,l+s*.1,3.07,.094,.28),Mt(n,"V 43",0,2.069,l+s*.052,.939,.354,s>0?0:ge,"#173a60");const c=[];for(const h of[-1,1]){n.box(Wt,h*.671,2.97,l+s*.112,1.232,.809,.044),n.line(Re,ue(h*.253,2.591,l+s*.14),ue(h*.971,3.095,l+s*.14),.022);const d=h*1.521;n.box(r,d,3,s*5.85,.031,1,1.22),n.box(Wt,h*1.546,3,s*5.85,.029,.846,1.075),n.box(r,d,2.592,s*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,s*4.592,.042,1.966,.872),n.box(Wt,h*1.585,3,s*4.592,.04,.796,.66);for(const u of[-.54,.54])n.cyl(Ee,h*1.59,1.82,s*4.592+u,.024,1.57);for(const u of[.6,.905,1.21])n.box(Ee,1.41*h,u,s*4.592,.249,.068,.82)}for(const[h,d]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(ce,h,d,l+s*.083,.19,.25,"z",12);const u=new Hn,f=new Dt(new Wr(.138,12),u);f.position.set(h,d,l+s*.219),f.rotation.y=s>0?0:ge,n.add(f),c.push(u)}a.push(c);for(let h=-3;h<=3;h++){n.box(ce,1.527*s,3,h*1.095,.042,.946,.945);for(let d=0;d<7;d++)n.box(Ee,1.564*s,2.613+d*.123,h*1.095,.051,.053,.9)}Mt(n,"V 43",s*1.544,1.815,0,1.17,.423,s*ge/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,s*.713,4.122,h,.088,.341);for(let d=0;d<4;d++)n.cyl(6566176,s*.713,4+d*.078,h,.139,.037)}n.box(ce,0,4.317,s*3.96,1.872,.094,2.039)}for(const s of[-1,1]){const l=s*.558;for(const c of[-1,1]){const h=ue(l,5.05,3.96+c*1.497);n.line(yt,ue(l,4.367,3.96+c*.443),h,.055),n.line(yt,h,ue(l,5.66,3.96+c*.132),.048),n.cyl(yt,0,5.05,3.96+c*1.497,.056,1.217,"x"),n.line(ce,ue(l,4.39,-3.96+c*.309),ue(l,4.48,-3.96-c*1.37),.053)}n.line(Ee,ue(s*.96,5.727,3.96),ue(s*1.2,5.54,3.96),.037)}return n.box(ce,0,5.717,3.96,1.984,.1,.29),n.box(Re,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:t,link:e[0],back:n.getObjectByName("Hood coupling"),lights(s){a.forEach((l,c)=>l.forEach((h,d)=>h.color.setHex(c===1===s?16774583:d===2?3487289:15868177)))}}}function Ih(n,e,t,i,r){const o=ve(n,e,t,i);for(let a=0;a<5;a++)for(let s=0;s<5;s++){const l=(a-2)*.405,c=.196+s*.378;if(r){const h=8.6+(a*3+s*2)%5*.145;o.cyl([9521190,11295018,8470564][(a+s)%3],l,c,0,.202,h,"z",10);for(const d of[-1,1])o.cyl(15251321,l,c,d*h/2,.172,.011,"z",10),o.cyl(13207891,l,c,d*(h/2+.009),.088,.011,"z",10)}else o.box((a+s)%2?14259527:16104307,l,c,0,.393,.361,8.8)}for(const a of[-3.24,3.24])o.box(ce,0,.963,a,2.071,1.971,.092),o.box(Ee,0,1.965,a,.481,.06,.174);return o.finish()}function a0(n="G32"){const e=new hr,t=[],i=[],r=Qo(e,vt,!1,t);e.box(9983530,0,1.338,0,2.744,.114,11.22);for(const o of[-1,1]){e.box(Vt,0,2.139,o*5.521,2.756,1.621,.171);for(let a=-2;a<=2;a++)e.box(ce,a*.574,2.144,o*5.622,.106,1.62,.082);e.box(Vt,o*1.378,1.339,0,.09,.328,11.21);for(const a of[-4.15,-2.13,0,2.13,4.15])e.box(Vt,o*1.303,2.041,a,.137,2.313,.159),e.box(He,o*1.303,3.185,a,.143,.11,.165);Mt(e,n,o*1.456,1.29,3.052,1.272,.412,o*ge/2,"#123e35"),Zs(e,o,i)}return{m:e.finish(),wheels:r,link:t[0],back:t[1],handwheels:i,logs:Ih(e,0,1.414,0,!0),boards:Ih(e,0,1.414,0,!1)}}function Vy(n,e){const t=je(Oi),i=ve(n,t.x,0,t.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){h<0&&i.box(o,-4.84,6.62,h,4.305,.374,.488);for(const d of[h<0?-6.75:-3.32,6.51]){i.box(10328201,d,.189,h,.79,.712,.849),i.box(o,d,3.447,h,.403,5.815,.458);for(const u of[-1,1])i.line(o,ue(d,5.103,h),ue(d,6.44,h+u*1.74),.114)}i.box(o,1.56,6.62,h,10.42,.374,.488);for(let d=0;d<4;d++)i.box(d%2?Re:He,6.51,.66+d*.241,h,.431,.241,.502);Mt(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?ge:0,"#13554c")}for(const h of[-3.32,6.51])i.box(o,h,6.407,0,.509,.359,22.72),i.box(Ee,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(ce,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,10.21])Ih(i,4.402,-.069,h,!1);On(i,5.94,-.09,6.23,!0).rotation.y=ge;const a=ve(i);for(const h of[-.624,.624])a.box(r,1.58,7.084,h,10.45,.71,.339);for(const h of[-3.32,6.51]){a.box(ce,h,6.88,0,.54,.36,2.33);for(const d of[-.87,.87])a.cyl(Ee,h,6.865,d,.183,.694,"x")}a.box(r,5.98,5.915,0,1.31,1.96,1.621),a.box(Wt,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])a.box(r,5.329,6.041,h,.082,1.28,.079);const s=ve(a);s.box(ce,0,7.554,0,1.731,.282,1.958),s.cyl(r,0,7.967,0,.431,1.572,"z");const l=ve(s,0,7.43);for(const h of[-.508,.508])l.cyl(Re,h,-.5,0,.029,1);const c=ve(s);c.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let d=0;d<7;d++)c.box(d%2?He:Re,(d-3)*.184,-.17,h,.184,.192,.216);for(const h of[l,c,s,a,i])h.finish();return h=>{const d=h.phase==="processing",u=ft(h),f=d?Math.max(0,15-h.timer*.6):u?h.millTime:0,m=(R,A)=>{const I=ke((f-R)/A,0,1);return I*I*(3-2*I)},x=(h.tail-Oi)*m(0,1.8)*(1-m(6,3.6));a.position.z=x;const g=m(3.4,2.5),p=m(6,3.6),v=m(9.7,3.3),y=1.414+2.15*g-3.32*v;c.position.y=y+2.26+2.08*(1-m(1.8,1.6)+m(13,2)),l.scale.y=7.43-c.position.y,s.position.x=4.31*p,e.logs.visible=u&&!d,e.boards.visible=!e.logs.visible,(e.logs.visible?e.logs:e.boards).position.set(s.position.x,y,f>0?x+Oi-h.tail:0)}}function Wy(n){const e=new Sp({canvas:n,antialias:!0,powerPreference:"high-performance"}),t=new rp,i=new En(41,1,.092,390),r=qp(t,i),o=Yp(t,e),a=t0(),s=Jp(a.m),l=n0(),c=i0(),h=s0(),d=Gy(t,h);t.add(h.m);const u=a0(),f=Hy(),m=Vy(t,u);t.add(u.m,f.m);const x=_y(t);uo(c.m,Eo,"three",3.75);const g=a.hose.clone();g.position.z=vt/2,l.m.add(g),t.add(a.m,l.m,c.m),gy(t);const p=yy(t),v=vy(t),y=Cy(t),_=py(t),R=zy(t),A=Uy(t),I=()=>{const U=innerWidth,X=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(U*X)))),e.setSize(U,X,!1),i.aspect=U/X,i.updateProjectionMatrix()};I(),window.addEventListener("resize",I);let k=0,S;function M(U){const X=js(U);uo(a.m,U.s,X,2.93);const Z=Lt(U)?h:Ut(U)?c:l,Y=Ut(U)?l:c,Q=Md(U);if(uo(Z.m,U.car,Q,3.75),h.m.visible=Lt(U),l.m.visible=!Lt(U),c.m.visible=!Gi(U)&&!Lt(U),u.m.visible=Gi(U),f.m.visible=Ap(U),Gi(U)&&(uo(u.m,U.tail,bh(U),3.75),hs(u,U.tail,bh(U)),u.handwheels.forEach(me=>me.rotation.x=U.tailBrake?0:7.78),u.link.position.x=U.paired?.14:0),f.m.visible){const me=ec(U);uo(f.m,U.electric,me,4.04),hs(f,U.electric,me),f.lights(F_(U)),f.link.rotation.x=Ta(U)&&!bi(U)?-Math.PI/2:0,f.back.position.x=Ta(U)&&bi(U)?.14:0,u.back.rotation.x=Ta(U)&&bi(U)?-Math.PI/2:0}m(U),d(U),uo(Y.m,Eo,"three",3.75),hs(a,U.s,X),hs(Z,U.car,Q),hs(Y,Eo,"three");const te=S!==U.job||U.elapsed<=0||U.elapsed<k?1:U.elapsed-k;S=U.job,k=U.elapsed;const ee=(me,we,De)=>me+si.clamp(we-me,-te*De,te*De);if(a.link.rotation.x=ee(a.link.rotation.x,U.coupled?-Math.PI/2:0,5),a.hose.visible=U.coupled,l.tail.rotation.x=ee(l.tail.rotation.x,U.joined||U.paired?-Math.PI/2:0,5),Y.link.position.x=U.joined?.14:0,g.visible=U.joined||U.paired,Z.link.position.x=U.coupled||Ta(U)&&!bi(U)?.14:0,Y.handwheels.forEach(me=>me.rotation.x=0),Z.handwheels.forEach(me=>me.rotation.x=ee(me.rotation.x,U.handbrake?0:7.78,14)),l.door.position.z=-3.13*U.door,a.lights(U.battery),s.update(U),y(U),p(U),v(U),R(U),A(U),_(U),lr(U)){const me=Xr(U),we=je(me.z,me.path);o(we.x,we.z);return}const xe=Yt(U)?f.m:li(U)&&U.phase==="done"?a.m:(U.phase==="done"||U.phase==="transfer")&&U.job!=="shed"?Z.m:a.m;o(xe.position.x,xe.position.z)}function L(U,X,Z){a.doors.forEach((Y,Q)=>{const te=Q===0?-1:1,ee=U===te?X:0,xe=si.smoothstep(Z*te,1.08,1.35);a.panes[Q].position.y=3.201-xe*1.14,Y.position.set(-te*Math.min(1,ee*6)*.157,0,-1.11*ee)})}return{scene:t,renderer:e,camera:i,loco:a.m,car:l.m,hopper:h.m,tank:c.m,flat:u.m,electric:f.m,worker:x,waypoint:r,controls:s,update:M,cabDoor:L}}function wi(n,e){const t=je(n,e);return{x:222+t.z*1.02,y:106-t.x*(t.x>0?3.65:2.48)}}function di(n,e,t){let i="";for(let r=e;r<=t;r++){const{x:o,y:a}=wi(r,n);i+=(r===e?"M":"L")+o.toFixed(1)+" "+a.toFixed(1)}return i}const Xy=n=>n==="main"||n==="relief"?269:n==="loop"?126:n==="three"?137:n==="oil"?Gn+15:n==="grain"?Rs:n?As:190,qy=di(!1,-97,190)+di("one",-210,268)+di("two",-210,268)+di("main",-210,266)+di("loop",-70,120)+di("three",jt,16)+di(!0,0,As)+di("oil",sn,Gn+15)+di("grain",rn,Rs),gl=wi(In,!1),bf=wi(ot,!1).x;function Ca(n,e,t,i,r=!1){const{x:o,y:a}=wi(n,e);return`<path d="M${o-12} ${a+i*12}h24" stroke="#b57929" stroke-width="5"/><text x="${r?o+25:o}" y="${a+i*(r?12:25)+4}">${t}</text>`}const Ky=Ca(ar,!0,"W",1)+Ca(Oi,!0,"F",-1)+Ca(Gn,"oil","L",1)+Ca(qo,"grain","M",-1);function fo(n,e,t,i){const{x:r,y:o}=wi(n,e),a=wi(n-1,e),s=wi(n+1,e);if(r<-12||r>512)return"";const l=Math.atan2(s.y-a.y,s.x-a.x)*180/Math.PI,c=i*1.02-.7;return`<rect fill="${t}" transform="translate(${r} ${o}) rotate(${l})" x="${-c/2}" y="-5.5" width="${c}" height="11" rx="2"/>`}function c0(n){const e=js(n),t=Yt(n)||n.phase==="dispatch"||li(n)&&n.phase==="done"||ft(n)&&n.phase==="request"?ec(n):e,i=Xr(n),r=t==="main"||t==="relief"?-210:t==="loop"?-78:-97,o=Ut(n),a=Lt(n),s="#803d21",l="#ca8417";return`<svg style="font-size:13px" viewBox="0 0 510 232" role="img" aria-label="Tracks 1 and 2 flank the island. Freight tracks 3 and 4 connect at both ends. Shed left, works below. Current route in green." text-anchor="middle">
 <path d="M${bf} 15V181" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <rect x="205" y="33" width="77" height="15" rx="3" fill="#dec89f"/>
 <text x="244" y="45">Island</text>
 <g stroke="#948670" stroke-width="3.6" fill="none">
   <path d="${qy}"/>
   <path stroke="#116458" d="${di(t,r,Xy(t))}"/>
   <rect x="${gl.x-14}" y="${gl.y-9}" width="28" height="18" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="175" y="13">← 1</text><text x="171" y="51">2 →</text>
 <text x="321" y="75">Track 3</text><text x="369" y="101">Track 4</text>
 <text x="${gl.x}" y="131">Shed</text><text x="169" y="143">Neck</text>
 <text x="201" y="127">J3</text><text x="222" y="127">J</text>
 <text x="${bf+23}" y="13">Road</text><text x="${wi(sn,!0).x}" y="138">I1</text><text x="${wi(rn,!0).x}" y="173">I2</text>
 <text x="${wi(Nf,!0).x+20}" y="165">Storage</text>
 ${i?fo(i.z,i.path,"#177898",35):""}
 ${Ky}
 ${fo(n.s,e,"#bc3725",bn)}
 ${fo(n.car,Md(n),a?"#1686aa":o?l:s,vt)}
 ${Gi(n)?fo(n.tail,bh(n),l,vt):a?"":fo(Eo,"three",o?s:l,vt)}
 ${Ap(n)?fo(n.electric,ec(n),"#163b81",Wi):""}
 </svg>`}function Yy(n,e,t,i=!0){var S;const r=n.phase,o=pt(n),a=xt(n),s=Ut(n),l=Lt(n),c=bs(n),h={processing:"Loading B17 and G32",bypass:"Setting the works lead",clearLoop:"Move the diesel past W signal",runround:n.timer<33?"Electric running around on 4":"Electric changing ends",arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:Yn(n)?n.exchangeDone?"Return freight leaving on 2":"Electric backing onto G32":n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:jn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",clearI2:cs(n)?"Set I2 for the elevator":"Pull H43 clear of I2",hatch:"Align hatch "+(n.bays+1)+" at elevator M",filling:"Loading hatch "+(n.bays+1),stow:Yn(n)?"Leave room beyond G32":l?"Leave H43 on track 3":"Leave both wagons on track 3",dispatch:Yn(n)?"Call for the run-around":"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:l?"Setting I2 for M":"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 4",request:l?"Collect H43 beyond I2":ft(n)?"Receive B17 and G32 on 3":zi(n)?"Collect B17 and G32":s?"Track 4 → Oil depot L":a?"Shed → Track 4":o?"Warehouse W → Track 3":"Track 4 → Warehouse W",approach:Bs(n)?n.coupled?"Release "+c+"’s handbrake":"Couple "+c:"Approach "+c,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Hi(n)?"Stop clear of the road":o||ft(n)?"Pull clear of J3":"Pull clear of the points",setting:s||ft(n)?"Setting the works lead":o?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:s||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":jn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Pull clear of the pump":a?"Return to the shed":o?"Pull the diesel clear of J3":"Pull clear of the platform",done:Yn(n)?"B17 and G32 departed on 2":l?"H43 departed · 32 t of wheat":ft(n)?"G32 at F · B17 at W":zi(n)?"Electric freight departed":s?"T21 empty at depot L":a?"Diesel secured in the shed":o?"B17 and T21 on track 3":"B17 delivered to warehouse W"},d=r==="spot"&&!s&&!n.paired&&!nt(n),u=r==="spot"&&(n.heldRoad||Js(n))&&!nc(n),f=r==="returnGate"&&e.seated&&n.s>To+4,m=f||!nt(n)&&(r==="shove"||d||u);let x=Br(n)&&!d?"Reopen the road":h[r];f&&(x="Draw up short of the gate"),u&&(!nt(n)||!n.heldRoad)&&(x="Move clear of the works gate");const g=Ho(n);g&&nt(n)&&(x={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[g]);const p=(M,L,U)=>({objective:x,key:M,hint:L,metres:U});if(e.busy)return p("",e.isFlagman?n.signalling?"Boarding step":"Stepping down":e.seated?"Boarding":"Climbing down");if(t!=null&&t.changingSide)return p("","Walking around the train");if(n.gateMotion){const M=n.gateMotion>0;x=(M?"Opening ":"Closing ")+(a?"shed doors":"works gate");const L=a?n.shedDoors:n.worksGate;return p("",Math.round(100*(M?L:1-L))+"%")}if(n.overrun&&e.seated)return x=n.incident,n.v!==0?n.overrun.direction===n.dir?p("","Emergency braking"):p("Space","Brake once clear"):n.overrun.direction===n.dir?p("KeyX","Reverse to clear the limit"):p("KeyW","Move back clear");if(r==="processing")return x=n.timer<15?"Unloading B17 at W":"Loading the return freight",p("KeyC",(e.outside?"Cab view":"Watch loading")+" · "+Math.ceil(yh-n.timer)+" s");if(r==="bypass")return p("","Wait for J3 and J");if(Yt(n)){if(lr(n))return x="Waiting for passenger train",p("KeyC",e.outside?"Cab view":"Follow passenger train");const M=Vi(n);if(t!=null&&t.manual&&!M)return p("KeyT","Return to driver");if(!M)return p("KeyC",e.outside?"Cab view":"Follow electric");if(x={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to "+(bi(n)?"G32":c),release:"Release "+c+"’s handbrake"}[M],t&&!t.clearsDeparture(n)&&!n.signalling)return p("KeyT","Step off the departing train");if(e.seated)return t!=null&&t.auto?p("","Flagman at work"):p("KeyK","Send flagman · T to take over")}if(r==="throw")return p("","Wait for the horizontal bar");if(r==="filling"){const M=Pp(n);return x="Hatch "+(n.bays+1)+" · "+M.tonnes.toFixed(1)+" / "+2*Cp+" t",p("KeyC",e.outside?"Cab view":"Watch the spout")}if(r==="transfer"){const{time:M,tonnes:L}=Lp(n);return x=M<3?"Connecting the hose":M>=15?"Stowing the hose":"Oil received · "+L.toFixed(1)+" / "+zh+" t",p("KeyC",e.outside?"Cab view":"Watch the pump")}if(r==="done")return p("KeyO",a?"Shed record":o?"Departure record":"Delivery record");if(r==="protect"&&!pn(n)||r==="setting")return p("",r==="protect"?"Wait for crossing green":"Wait for the signal");const v=m?null:e.workHere(n);if(t!=null&&t.returning&&e.seated)return p("",t.walking?"Flagman walking to the step":"Flagman boarding");if(t!=null&&t.auto)return p("","Flagman at work");if(n.signalling){if(nt(n)&&v)return p("KeyE",v==="points"?"Step down at "+(l?"I2":"I1"):Hi(n)?"Step down at the crossing":"Step down to work");if(!i)return p("KeyT","Return to driver");if(!Un(n)){if(r==="cold"||r==="shutdown"||n.parked)return p("KeyT","Return to driver");if(r==="hatch"&&tc(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(nt(n)&&(r==="request"||r==="dispatch"||r==="neck"||r==="draw"&&cs(n)))return p("KeyR","Call station");if(nt(n)&&Ga(n)!==n.dir)return p("KeyX","Change direction");const U=(S=Vo(n))==null?void 0:S.gap;return n.v&&(cs(n)||v||U!==void 0&&U<=wh(n))?p("Space","Signal stop",U):U!==void 0&&Ha(n)==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",U):!n.power&&!n.v?p("KeyW","Signal approach",U):p("KeyT","Return to driver",U)}const M=Math.max(0,Kt(n)-n.s);if(x=r==="fetch"?"Flagman · G32":"Flagman · T21",jn(n)&&nt(n))return p("KeyE","Step down to couple",0);if(n.flag==="stop"&&!nt(n))return p("","Stopping",M);const L=Ha(n);return L==="stop"?p("Space","Signal stop",M):L==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",M):n.flag==="stop"?p("KeyW","Signal approach",M):p("",n.flag==="slow"?"Watch the buffer gap":r==="fetch"?"Approaching G32":"Approaching T21",M)}if(!e.seated){if(e.outside)return p("KeyC","Return to first person");if(e.isFlagman&&!v){if(e.nearestStep(n))return p("KeyG","Board corner step");if(!nt(n)||r==="request"||r==="dispatch")return p("KeyT","Return to driver")}const M=e.destinationNow(n);if(M==="path"||M==="bend")return x=M==="bend"?"Follow the curve":o?"Walk to the crossing path":"Walk back across the road",p("KeyQ","Face the path",e.distance(M,n));const L={step:"corner step",points:l?"I2 lever":"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:r==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:Yt(n)?"electric coupling":"diesel coupling"};if(!e.near(M,n))return x="Walk to the "+L[M],p("KeyQ","Face "+L[M],e.distance(M,n));const U={step:"Board corner step",points:l?"Set I2 for M":"Set I1 for L",couple:"Couple "+(bi(n)?"G32":c)+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:Yt(n)?"Uncouple the electric":"Uncouple the diesel",join:r==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:r==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return p("KeyE",U[M])}if(Hi(n)&&Br(n)&&nt(n))return p("KeyT","Work from the last wagon");if(r==="fetch"&&jn(n)&&nt(n))return p("KeyK","Send flagman to G32");if(g&&nt(n))return p("KeyE","Climb down");if(r==="cold"){if(!n.battery)return p("KeyY","Connect battery");if(n.starter)return p("","Cranking");if(!n.running)return p("KeyY","Start diesel");if(n.air<1)return p("","Building air · "+Math.floor(n.air*100)+"%")}if(r==="shutdown")return n.parked?p("KeyY",n.running?"Stop diesel":"Isolate battery"):p("KeyP","Set engine handbrake");if(n.parked)return p("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!nt(n))return p("Space","Set at least 50% brake");if(r==="hatch"&&tc(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(r==="neck"&&nt(n))return p("KeyR","Request the neck");if(r==="dispatch")return p("KeyR",Yn(n)?"Clear the electric via 4":"Call electric locomotive");if(r==="request")return p("KeyR",ft(n)?"Admit inbound freight":o?"Request "+c+" release":"Radio for track 4");const y=Un(n)&&Ha(n)==="stop",_=Math.abs(n.s-Kt(n)),R=n.v*(Kt(n)-n.s)>0,A=r==="approach"||Un(n),I=R&&_<=wh(n)+Math.abs(n.v)*.46&&(!A||Math.abs(n.v)*3.6>3);if(!nt(n)&&(!m&&cs(n)||v||y||I||m&&(_<1||n.v!==0&&(n.s-Kt(n))*n.v>0)))return p(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-Kt(n)));if(v==="points"&&t&&nt(n))return p("KeyT","Work "+(l?"I2":"I1")+" as flagman");if(v)return p("KeyE","Climb down");if(cs(n)&&r==="draw")return p("KeyR",o?"Request track 3":s||ft(n)?"Request works lead":"Request route to W");const k=Math.abs(n.s-Kt(n));if(Ga(n)!==n.dir)return nt(n)?p("KeyX",Ga(n)===1?"Select reverse":"Select forward",k):p("Space","Stop to change direction",k);if(!n.power&&!n.v)return p("KeyW",n.dir===1?"Reverse slowly":"Apply power",k);if(n.brake===1)return p("","Braking",k);if(Math.abs(n.v)*3.6>Mh(n)+.3&&n.brake<.5)return p("BracketRight","Ease down",k);if(r==="withdraw"&&!o&&!a&&k>16&&n.power===1)return p("","Pull clear",k);if(r==="approach"&&!Bs(n)&&k<16)return p("","Close the buffer gap",k);if((r==="stage"||r==="withdraw"&&a)&&k<4)return p("","Watch the buffers",k);if(r==="hatch"&&k<10)return p("","Creep to the spout",k);if(s&&r==="pump"&&k<4)return p("","Watch the pump",k);if((s||n.paired)&&r==="spot"&&k<3)return p("","Stop clear of the road",k);if(r==="spot"&&k<3)return p("","Watch the door mark",k);if(n.power<3&&k>16&&Math.abs(n.v)*3.6<10&&!n.brake)return p("KeyW","Increase power",k);if(Un(n)&&k>11&&!e.external){if(!e.rear)return p("KeyF","Look back for flags",k);const M=(t==null?void 0:t.person.corner.side)??1;if(e.stance!==M*2)return p(M>0?"LeftWindow":"RightWindow","Lean out for flags",k)}return Un(n)&&k<=11?p("","Watch the buffer gap",k):!e.external&&Math.abs(e.stance)<2&&n.dir===1&&n.coupled?p("KeyC","View leading wagon",k):!e.external&&e.rear!==(n.dir===1)?p("KeyF",e.rear?"Look ahead":"Look back",k):p("",r==="pump"?"Approaching pump L":r==="spot"?"Approaching the platform":r==="withdraw"?"Withdrawing":r==="assemble"?"Approaching T21":r==="fetch"?"Approaching G32":r==="mill"?"Approaching the crane":"Watch the clearance",k)}function jy(n){const e=pt(n),t=Lt(n)?[["Couple H43 on the storage track and release its handbrake",["request","approach"]],["Pull clear of I2 and set the lever for M",["clearI2","throw"]],["Stop under the spout. Radio to fill hatch 1",n.bays===0?["hatch","filling"]:[]],["Advance 5.5 m. Stop and radio to fill hatch 2",n.bays===1?["hatch","filling"]:[]],["Draw up to the gate. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Cross, close the gate and release traffic",n.heldRoad?["draw"]:[]],["Pull clear of J3 and request track 3",n.heldRoad?[]:["draw","setting"]],["Secure H43 between T3 and the road, then detach",["stow"]],["Withdraw clear of J3 and call for pickup",["withdraw","dispatch"]],["Couple the electric and release H43",["departure"]]]:ft(n)?[["Radio for the electric freight on track 3",["request"]],["Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||Js(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:zi(n)?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Couple the electric and release B17",["departure"]]]:Ut(n)?[["Request track 4 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:xt(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 4, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:e?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]];n.job==="roundtrip"&&(n.returning?(t.splice(-4,4,["Leave B17 and G32 at the T3 end, with room for the electric beyond G32",["stow"]],["Withdraw clear of J3 and wait for the works lead",["withdraw","bypass"]],["Park the diesel past W, short of the road",["clearLoop"]],["Radio for the run-around via track 4",["dispatch","runround"]],["Couple the electric to G32 and release B17 for track 2",["departure"]]),t.unshift(["Received B17 and G32 on 3 and exchanged both loads at F and W",[]])):t.push(["Wait for sawn boards and six return pallets",["processing"]],["Collect B17 and G32 for the return via track 2",[]]));const i=n.phase==="done",r=i?t.length:Gi(n)||Lt(n)?t.findIndex(([,m])=>m.includes(n.phase)):n.phase==="assemble"&&jn(n)?5:Hi(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:t.findIndex(([,m])=>m.includes(n.phase)),o=t.map(([m],x)=>`<div class="entry ${r>x?"done":r===x?"active":""}"><strong>${m}</strong><span>${r>x?"✓":r===x?"Current":""}</span></div>`).join(""),a=n.job==="roundtrip"?"<strong>1 → 3 → F and W → 3 → 2</strong><br>Deliver logs and packaging. Collect boards and six pallets. The electric runs around on 4.":Lt(n)?"<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.":ft(n)?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":zi(n)?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Ut(n)?"<strong>Track 4 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":xt(n)?"<strong>Engine shed → Track 4 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":e?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 4</strong><br>B17 · 8 pallets of packaging · Warehouse W",s=Yn(n)?"B17 and G32 returned with the same electric via track 2.":Lt(n)?"Electric departed with H43 carrying 32 t of wheat.":ft(n)?"G32 delivered to F and B17 to W.":zi(n)?"Electric departed with B17 and G32.":Ut(n)?"Depot L received 24 t. T21 empty, hose stowed.":xt(n)?"B17 secured on track 4. Diesel shut down and shed closed.":e?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.",l=i?`<p>${s} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:"<p>"+a+"</p>",c=Lt(n)?"Red diesel · Turquoise H43 · Blue electric · Green route":Gi(n)?"Red diesel · Blue electric · Brown B17 · Gold G32":"Red diesel · Brown B17 · Gold T21 · Green route",h=Xr(n),d=m=>Math.floor(m/60)+":"+String(Math.floor(m%60)).padStart(2,"0"),u=(n.booked-Co)/zs,f=i?"":"<p>Shift "+d(n.elapsed)+" · "+(h?"Passenger "+(h.docked?"at platform ":"on ")+(h.path==="one"?"1":"2")+" · ":"")+"Next passenger "+d(n.booked)+" on "+(Ep(u)==="one"?"1":"2")+(n.booked<=n.elapsed?" · held":"")+"</p>";return l+c0(n)+f+o+(i?"":"<p>"+c+"</p>")}const Jy=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio for a route or a hopper fill","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Switch driver and flagman at any time","T"],["Send flagman to the current task","K"],["Change riding side at rest","U"],["Board nearest corner step / step down","G"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,e])=>'<div class="entry"><span>'+n+"</span><strong>"+e+"</strong></div>").join("")+"<p>A and D follow the view. Press the opposite key to return to the desk. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. The gauge follows cylinder pressure. Allow time for it to build or release. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class l0{constructor(){ze(this,"muted",!1);ze(this,"audio");ze(this,"bus");ze(this,"motor");ze(this,"tremolo");ze(this,"gain")}close(){var e;(e=this.audio)==null||e.close()}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=.3,t.connect(e.destination);const i=this.gain=e.createGain();i.gain.value=0,i.connect(t);const r=this.motor=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=e.createOscillator(),a=e.createGain();o.frequency.value=8.75,a.gain.value=.03,o.connect(a).connect(i.gain),this.tremolo=a,o.start()}update(e,t){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(t||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(e.running||e.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(e.starter?12+(1.7-e.starter)*6:31+e.power*5+Math.abs(e.v),r,.31),this.gain.gain.setTargetAtTime(e.running?.09+e.power*.014:e.starter?.106:0,r,.28)}tone(e,t=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),a=r.createGain(),s=r.currentTime;o.type="triangle",o.frequency.value=e,a.gain.value=0,a.gain.linearRampToValueAtTime(i,s+.012),a.gain.setValueAtTime(i*.81,s+t*.63),a.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(a).connect(this.bus),o.start(),o.stop(s+t)}}function Zy(){const n=D=>document.getElementById(D),e=(D,ie)=>{D.textContent!==ie&&(D.textContent=ie)},t=n("game"),i=n("loading");function r(){try{return Wy(t)}catch(D){throw i.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",D}}const o=r(),a=new l0,s=za();o.update(s);const l=()=>new ry(o.camera,o.loco,Lt(s)?o.hopper:Ut(s)?o.tank:o.car,Gi(s)?o.flat:Ut(s)?o.car:o.tank,s,o.electric);let c=l(),h=new uf(l(),s);const d=()=>h.view(c,s),u=()=>Yy(s,d(),h,c.seated&&!c.busy),f=new Set,m=n("panel"),x=n("action"),g=n("primary"),p=n("secondary");let v=0,y=0,_=0,R=performance.now();function A(D,ie=2.4){e(n("notice"),D),v=ie}const I={delivery:{num:"07",name:"Deliver B17",desc:"Track 4 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 4 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 4 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup",next:"grain"},grain:{num:"13",name:"Load the grain hopper",desc:"Storage → Grain elevator M → Track 3 · 32 t of wheat",next:"roundtrip"},roundtrip:{num:"14",name:"Turn the freight around",desc:"Receive on 3 · Serve F and W · Run around via 4 · Return on 2"}},k=D=>I[D].num,S=D=>"industry/order-"+k(D)+"/v1",M="industry/last-order";function L(){try{localStorage.setItem(M,s.job),s.phase==="done"||s.phase==="request"&&!xt(s)&&!h.manual&&!s.signalling&&!c.seated&&!h.changingSide&&!h.moved||s.phase==="cold"&&!c.seated&&!s.battery&&!h.moved&&s.elapsed===0?localStorage.removeItem(S(s.job)):localStorage.setItem(S(s.job),JSON.stringify({sim:s,crew:h.save(),seated:c.seated,position:c.pos.toArray(),yaw:c.yaw,pitch:c.pitch,stance:c.stance}))}catch{}y=s.elapsed}function U(D){try{const ie=localStorage.getItem(S(D));if(!ie)return;const le=JSON.parse(ie),C=H_(D,le.sim);return C.job!==D||!Object.keys(za()).every($=>typeof C[$]==typeof s[$])||!["arrival","processing","bypass","clearLoop","runround","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","clearI2","hatch","filling","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(C.phase)||!Array.isArray(C.traffic)||C.traffic.length!==3||!C.traffic.every(Number.isFinite)?void 0:{...le,sim:C}}catch{return}}function X(D,ie=!0){var C;Y();const le=ie?U(D):void 0;Object.assign(s,za(D),le==null?void 0:le.sim),_=v=0,y=s.elapsed,o.update(s),c=l(),h=new uf(l(),s),h.restore(le==null?void 0:le.crew),document.title="Industry · Order "+k(D),e(n("wagonCode"),Gi(s)?"B17 + G32":bs(s)),e(n("orderNumber"),"Order "+k(D)),le&&(le.seated||!nt(s)?c.board(s,!0):(c.pos.copy(c.destination("ladder",s)),Array.isArray(le.position)&&le.position.length===3&&le.position.every(Number.isFinite)&&c.restorePosition(le.position,!((C=le.crew)!=null&&C.corner)),c.fov=65),Number.isFinite(le.yaw)&&Number.isFinite(le.pitch)&&(c.yaw=le.yaw,c.pitch=le.pitch,c.seated&&[-2,-1,0,1,2].includes(le.stance)&&(c.stance=le.stance))),d().update(0,s,f),o.worker(s,h,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===h.person&&c.seated?h.person.corner.side*2:c.headX),L(),le&&(o.renderer.render(o.scene,o.camera),j(),Q("saved"))}function Z(){let D="delivery";try{const ie=localStorage.getItem(M);ie&&Object.hasOwn(I,ie)&&(D=ie)}catch{}X(D)}function Y(){m.close(),f.clear(),R=performance.now(),a.update(s,!1)}function Q(D){const ie=s.phase==="done",le=pt(s),C="Order "+k(s.job),$={rules:"Yard rulebook",order:ie?xt(s)?"Shed record":le?"Departure record":"Delivery record":"Shunting order "+k(s.job),controls:"Controls",pause:"Paused",restart:"Restart order "+k(s.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};e(n("heading"),$[D]);const q=n("content"),P=D==="jobs";if(m.classList.toggle("rules",D==="rules"),D==="rules"){q.replaceChildren();const F=document.createElement("a");F.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",F.target="_blank",F.rel="noopener",F.textContent="Illustrated rulebook (PDF)",q.append(F),q.insertAdjacentHTML("beforeend",c0(s));for(const z of Th.trim().split(/\n\n+/).slice(1)){const H=z.startsWith("## "),re=document.createElement(H?"h2":"p"),de=z.startsWith("Red above")?"red":z.startsWith("Vertical white")?"rail":z.startsWith("One yellow flag")?"flag":"";if(de){const w=document.createElement("span");w.className="swatch "+de,re.append(w)}re.append(z.replace(/^## /,"")),q.append(re)}}else if(P){q.innerHTML="";const F=document.createElement("button");F.className="choice",F.innerHTML="<strong>Yard editor</strong><b>Open</b><span>Draw a layout or drive an open shift</span>",F.onclick=()=>n("yards").click(),q.append(F);for(const z of Object.keys(I)){const H=document.createElement("button");H.className="choice";const re=z===s.job,de=re?ie?"Complete":"Current":U(z)?"Resume":"Start",{name:w,desc:b}=I[z];H.innerHTML=`<strong>${k(z)} · ${w}</strong><b>${de}</b><span>${b}</span>`,H.onclick=()=>re?Y():X(z),q.append(H)}}else q.innerHTML=D==="controls"?Jy:D==="pause"?"<p>"+C+" · "+u().objective+"</p>":D==="restart"?"<p>This clears your progress on "+C+".</p>":jy(s);const E=ie&&D==="order"?I[s.job].next:void 0;e(g,D==="restart"?"Restart":D==="controls"||D==="rules"||P?"Close":E?E==="collection"?"Collect B17":"Start order "+k(E):ie?"Return to yard":"Resume"),g.onclick=D==="restart"?()=>X(s.job,!1):E?()=>X(E):Y,p.hidden=!1,D==="rules"||D==="controls"?(e(p,D==="rules"?"Controls":"Rulebook"),p.onclick=()=>Q(D==="rules"?"controls":"rules")):D==="restart"?(e(p,"Cancel"),p.onclick=Y):D==="pause"||D==="saved"||P||ie?(e(p,"Restart order"),p.onclick=ie?()=>X(s.job,!1):()=>Q("restart")):(e(p,D==="order"?"Controls":C),p.onclick=()=>Q(D==="order"?"controls":"order")),f.clear(),L(),a.update(s,!0),n("tooltip").hidden=!0,m.open||m.showModal(),m.scrollTop=0,g.focus({preventScroll:!0})}m.oncancel=D=>{D.preventDefault(),Y()},m.onclick=D=>{D.target===m&&!m.matches(":hover")&&Y()};function te(D){var ie;if(((ie=s.overrun)==null?void 0:ie.direction)===s.dir&&D)return A("Reverse and move back clear first.");if((h.returning||h.changingSide||h.person.busy)&&D)return A("Wait for the flagman to board.");Rd(s,D)?a.tone(122,.053,.09):A(s.parked?"Release the engine handbrake first.":s.phase==="request"?"Call by radio first.":s.handbrake&&s.coupled?"Release "+bs(s)+"’s handbrake first.":"Wait for the route.")}function ee(D){if(a.start(),m.open){D==="KeyL"&&!m.classList.contains("rules")?Q("rules"):D==="KeyJ"&&n("heading").textContent!=="Shunting jobs"?Q("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(D)&&Y();return}if(D==="KeyM"){a.muted=!a.muted,a.muted||a.start(),n("wave").setAttribute("d",a.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(D==="Escape")return Q("pause");if(D==="KeyL")return Q("rules");if(D==="KeyH")return Q("controls");if(D==="KeyO")return Q("order");if(D==="KeyT"){h.swap(s),f.clear(),Pe=void 0,v=0,L();return}if(d().busy)return;if(D==="KeyC")return d().toggle();if(D==="KeyJ")return Q("jobs");if(s.phase==="done")return;if(D==="KeyU"){h.changeSide(s)?(f.clear(),L()):A(nt(s)?"No clear path around the train.":"Stop and set the brake first.");return}if(D==="KeyK"){h.assign(s)?(f.clear(),L()):A("No work to assign here.");return}if(h.changingSide&&D!=="Space")return;const ie=d().workHere(s);if(s.signalling){if(D==="KeyF")return h.person.watchDriver();if(D==="KeyE"||D==="KeyG"){h.stepDown(s)?(f.clear(),L()):A(nt(s)?"Move the step clear of the obstruction.":"Stop and set the brake first.");return}if(D==="Space"||D==="KeyW"||D==="KeyS"){if(!c.seated||c.busy)return A("The driver must be in the cab.");j_(s,D==="Space"?"stop":D==="KeyS"?"slow":"approach")?a.tone(488,.13):A("Check the route and brakes.");return}if(!c.seated||c.busy||D!=="KeyX"&&D!=="KeyR")return}if(h.manual&&D==="Space"&&c.seated){ai(s);return}if(h.manual&&D==="KeyR"&&c.seated&&!c.busy&&of(s)){a.tone(774,.14),L();return}if(!(h.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow","Space"].includes(D))){if(!c.seated||h.manual){const le=d(),C=le.destinationNow(s);if(D==="KeyQ")return le.face(C,s);if(D!=="KeyE"&&D!=="KeyG")return;if(le.outside)return le.toggle();if(h.manual&&(D==="KeyG"||!ie&&le.nearestStep(s))){h.board(s)?(f.clear(),L()):A("Stand beside a step on a stopped vehicle.");return}if(D!=="KeyE")return;if(!h.manual&&ie&&!xt(s)&&le.near("ladder",s)&&!le.near(ie,s)){le.board(s),L();return}if(s.gateMotion||C==="path"||C==="bend")return;if(s.phase==="protect"&&!pn(s))return A("Wait for crossing green.");if(!le.near(C,s))return A("Walk closer. Q faces the marker.");if(C==="step")return A("Stand closer to a corner step.");if(C==="ladder"){le.board(s),L();return}if(ie&&!h.clearsDeparture(s))return A("Step down from the departing train first.");ie&&le.operate(s)&&(ie==="reopen"&&A("Road traffic released."),s.gateMotion&&le.face(ie,s),a.tone(184,.18),a.tone(77,.32),L());return}if(!(Yt(s)&&!["KeyE","KeyG","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(D))&&!(s.phase==="transfer"||s.phase==="filling"||s.phase==="throw"))switch(D){case"KeyP":K_(s)?(a.tone(110),L()):A(nt(s)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!xt(s)||!["cold","shutdown"].includes(s.phase))return A("Use the shed for start and shutdown.");if(D==="BatterySwitch"!=(s.phase==="cold"?!s.battery:!s.running))return A(s.phase==="cold"?s.battery?"Use the starter.":"Connect the battery first.":s.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":Y_(s)?(a.tone(176),L()):s.phase==="shutdown"&&!s.parked&&A("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":ai(s,Math.round(s.brake*100+(D==="BracketRight"?20:-20))/100),a.tone(93,.069);return;case"KeyI":return c.toggleBuffers();case"KeyV":return c.togglePoints();case"KeyA":case"KeyD":return c.shift(c.viewSide(D==="KeyA"?-1:1),f.has("ShiftLeft")||f.has("ShiftRight"));case"KeyZ":return c.shift(0);case"LeftWindow":return c.shift(c.viewSide(-1),!0);case"RightWindow":return c.shift(c.viewSide(1),!0);case"KeyG":case"KeyE":if(!nt(s))return A("Stop and set the brake to climb down.");if(s.phase==="setting")return A("Wait for the signal.");if(!c.canLeave(s))return A("Move the cab clear of the crossing.");c.leave(s),L();return;case"KeyW":te(s.power+1);return;case"KeyS":te(s.power-1);return;case"Space":ai(s),a.tone(82,.15);return;case"KeyX":Up(s)?a.tone(146):A(nt(s)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return c.turn();case"KeyB":a.tone(392,.74,.33),a.tone(311,.75,.32);return;case"KeyR":{const le=s.phase==="hatch";of(s)?(a.tone(774,.14),A(s.phase==="runround"?"Track 4 reserved. C to follow the electric.":le?"Spout lowering. Keep the brake set.":Yt(s)?"Track 3 reserved for the electric. C for a lineside view.":s.phase==="approach"?pt(s)?bs(s)+" released. Check the rear window.":c.rear?"Track 4 clear.":"Track 4 clear. Press F to look back.":s.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),L()):A(s.phase==="hatch"?"Align the hatch under the spout and stop with at least 50% brake.":"Stop clear of the points before calling.");return}}}}for(const D of document.querySelectorAll("[data-key]"))D.onclick=()=>ee(D.dataset.key);x.onclick=()=>ee(u().key),window.addEventListener("keydown",D=>{D.altKey||D.ctrlKey||D.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLKU]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(D.code)||m.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(D.code)||(D.preventDefault(),!D.repeat&&(f.add(D.code),ee(D.code)))}),window.addEventListener("keyup",D=>f.delete(D.code)),window.addEventListener("blur",()=>{f.clear(),!m.open&&(s.power||s.v)&&Q("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!m.open&&s.phase!=="request"&&s.phase!=="done"&&Q("pause")}),window.addEventListener("pagehide",L);const xe=new vp,me=new Te,we=n("tooltip");function De(D){if(!c.seated||h.occupied||s.signalling||c.busy||c.external||Math.abs(c.headX)>1.29||m.open)return;me.set(2*D.clientX/innerWidth-1,1-2*D.clientY/innerHeight),xe.setFromCamera(me,o.camera);const ie=xe.intersectObjects(o.controls.targets,!1)[0];return ie&&o.controls.keys.get(ie.object)}let Pe;t.onpointerdown=D=>{Pe||D.button!==0||m.open||(a.start(),t.setPointerCapture(D.pointerId),Pe={id:D.pointerId,x:D.clientX,y:D.clientY,start:D.clientY,control:De(D),notch:s.power,brake:s.brake,moved:!1},we.hidden=!0)},t.onpointermove=D=>{if(!Pe){const C=De(D);t.style.cursor=C?"pointer":"grab",we.hidden=!C,C&&(e(we,C+(C==="Power"||C==="Brake"?" · Drag":"")),we.style.left=Math.min(innerWidth-130,D.clientX)+"px",we.style.top=Math.min(innerHeight-52,D.clientY)+"px");return}if(D.pointerId!==Pe.id||m.open)return;const ie=D.clientY-Pe.start,le=Math.max(13,innerHeight*.027);if(Pe.control){if(Pe.moved||(Pe.moved=Math.abs(ie)>4),Pe.moved&&Pe.control==="Power"){const C=ke(Pe.notch-Math.round(ie/le),0,5);s.power!==C&&te(C)}Pe.moved&&Pe.control==="Brake"&&ai(s,Pe.brake+ie/(4*le))}else d().drag(D.clientX-Pe.x,D.clientY-Pe.y);Pe.x=D.clientX,Pe.y=D.clientY},t.onpointerup=D=>{if((Pe==null?void 0:Pe.id)!==D.pointerId)return;const{control:ie,moved:le}=Pe;Pe=void 0,!le&&ie&&!m.open&&ee({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[ie])},t.onlostpointercapture=()=>{Pe=void 0},t.onpointerleave=()=>{we.hidden=!0},t.onwheel=D=>{d().outside&&(d().zoom=ke(d().zoom+D.deltaY*.0012,.51,2.42))};const ae=x.querySelector("b"),_e=x.querySelector("kbd"),N=n("forward");N.onpointerdown=D=>{N.setPointerCapture(D.pointerId),f.add("KeyW")},N.onlostpointercapture=()=>f.delete("KeyW");const O=n("turn");function j(){const{objective:D,key:ie,hint:le,metres:C}=u(),$=s.phase==="done",q=d(),P=c.seated&&!c.busy&&!$&&!h.manual&&s.phase!=="processing"&&s.phase!=="transfer"&&s.phase!=="filling"&&!Yt(s),E=P&&!s.signalling,F=!h.changingSide&&(!c.seated||h.manual)&&!q.busy&&!q.outside&&!$&&!s.gateMotion&&!(s.phase==="protect"&&!pn(s)),z=h.showingFlag(s);n("crew").hidden=!1;const H=h.manual||s.signalling,re=h.manual&&q.nearestStep(s);n("assign").hidden=!Ms(s)||h.auto||h.changingSide||h.person.busy,n("flank").hidden=$||!nt(s)||h.changingSide||h.auto||h.person.busy||s.gateMotion!==0||Yt(s)&&!Vi(s)||h.deployed&&!re,n("step").hidden=$||!H||q.busy||h.changingSide||!nt(s)||!re&&!s.signalling,e(n("step"),s.signalling?"G · Step down":"G · Board step"),e(n("swap"),H?"T · Driver":"T · Flagman");const de=n("aspect");if(de.hidden=!z,!de.hidden){const J=Cd(s);de.dataset.flag!==J&&(de.dataset.flag=J),e(de.querySelector("span"),oy[J]+(s.signalling||!Vo(s)?"":" · "+Vo(s).name))}n("flags").hidden=!s.signalling||!c.seated||c.busy||$||Yt(s)||!!Ms(s)||s.phase==="filling"||s.phase==="throw",n("park").setAttribute("aria-pressed",String(s.parked)),n("buffers").setAttribute("aria-pressed",String(c.buffers)),e(n("buffers"),c.buffers?"Cab":"Buffers"),e(n("objective"),D);const w=n("crossing");if(w.hidden=!(s.heldRoad||s.phase==="returnGate"||s.phase==="shove"||Js(s)),!w.hidden){const J=pn(s);w.classList.toggle("clear",J);const fe=s.gateMotion?s.gateMotion>0?"opening":"closing":s.worksGate?"open":"closed";e(w,(J?"Crossing green":s.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+fe)}n("distance").hidden=C===void 0,C!==void 0&&e(n("distance"),C.toFixed(C<10?1:0)+" m"),n("drive").hidden=!E||h.auto||["cold","shutdown"].includes(s.phase),n("instruments").hidden=!P,n("look").hidden=!E&&!s.signalling,n("points").hidden=n("buffers").hidden=!E,n("leave").hidden=!E||!c.canLeave(s)||h.auto,s.signalling&&!P&&e(O,"Change view"),n("windows").hidden=!E||c.external,n("groundhelp").hidden=n("walk").hidden=!F;const b=d().workHere(s);n("inspect").hidden=h.auto||!F||!b||!q.near(b,s);const V=q.destinationNow(s);if(o.waypoint(F&&s.phase!=="throw"&&!h.auto&&!q.near(V,s)&&(V!=="step"||nt(s)&&s.phase!=="request"&&s.phase!=="dispatch")?q.destination(V,s):void 0),n("notice").hidden=v<=0||c.busy,(!E||c.external||Math.abs(c.headX)>1.29)&&(we.hidden=!0),P){e(n("amount"),Math.round(100*s.brake)+"%"),n("points").setAttribute("aria-pressed",String(c.points)),e(n("points"),c.crossing?"Cab":c.points?"Frog":yd(s)?Lt(s)?"Points I2":"Points I1":fs(s)?"Points J3":"Points J");for(const[fe,he]of["left","desk","right"].entries())n(he).setAttribute("aria-pressed",String(Math.sign(c.stance)===c.viewSide(fe-1)));e(n("speed"),(Math.abs(s.v)*3.6).toFixed(1)),e(n("limit"),"Guide "+Number(Mh(s).toFixed(1))+" km/h"),n("speed").classList.toggle("above",Math.abs(s.v)*3.6>Mh(s)+.05),e(n("direction"),s.parked?"PARK":s.dir===1?"REV":"FWD"),n("power").style.width=s.power*20+"%",n("brake").style.width=Math.round(100*s.pressure)+"%";const J=q.corner.vehicle==="engine"&&q.corner.end<0?q.rear:!q.rear;e(O,s.signalling?J?"Look along track":"Look at driver":c.rear?"Look ahead":"Look back")}x.disabled=!ie,_e.hidden=!ie,e(ae,le),e(_e,ie==="BracketRight"?"]":ie==="LeftWindow"?"A ×2":ie==="RightWindow"?"D ×2":ie.replace("Key",""))}function oe(D){const ie=ke((D-R)/1e3,0,.16);if(R=D,!m.open){_+=ie;const le=s.phase,C=s.holds,$=s.violations,q=s.penalty;for(;_>=kt;)Q_(s),h.update(s,kt)&&(a.tone(184,.16),L()),_-=kt;h.blocked&&(A("Flagman blocked. Press T to take over."),h.blocked=!1),le!==s.phase&&((s.phase==="transfer"||s.phase==="done")&&(c.points=c.crossing=c.buffers=!1),s.phase==="done"&&(!xt(s)&&!Ut(s)&&!li(s)&&A("C · "+(pt(s)?"View departure pair":"View unloading"),7),a.tone(780,.21)),s.phase==="approach"&&le==="processing"&&A("Loads ready. Collect B17, then G32."),s.phase==="clearLoop"&&A("Works lead set. Move the diesel clear of track 4."),s.phase==="approach"&&ft(s)&&A("Electric clear. Collect both wagons on track 3."),(s.phase==="shove"||s.phase==="assemble"||s.phase==="stow")&&(A((pt(s)?"Track 3":Ut(s)||ft(s)?"Works lead":"Route W")+" set. Check the signal."),a.tone(780,.18)),s.phase==="hatch"&&A(s.bays?"16 t loaded. Advance to hatch 2.":"I2 set for M. Stop at hatch 1."),s.phase==="returnGate"&&Lt(s)&&A("32 t loaded. Spout clear."),s.phase==="pump"&&A("I1 set for L. Horizontal bar."),le==="protect"&&(s.phase==="spot"||s.phase==="neck")&&A("Crossing clear. Gate open."),L()),q!==s.penalty?(a.tone(54,.35,.58),A((s.violations!==$?s.incident:C===s.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(s.penalty-q)+" points",4)):C!==s.holds&&A("Movement limit reached. Brake applied."),s.phase!=="done"&&s.elapsed-y>1&&L(),v-=ie,a.update(s,!1),o.update(s);const P=d()===c?h.person:c;P.busy&&P.update(ie,s,new Set),d().update(ie,s,h.changingSide&&h.manual?new Set:f),o.worker(s,h,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===h.person&&c.seated?h.person.corner.side*2:c.headX),j(),o.renderer.render(o.scene,o.camera),i.hidden=!0,n("hud").hidden=!1}requestAnimationFrame(oe)}Z(),m.open&&(i.hidden=!0,n("hud").hidden=!1),requestAnimationFrame(oe)}const $y=1,Qy="Sajó industrial sidings",eb=[{id:"A",start:0,end:282,y:0},{id:"B",start:145,end:269,y:-18},{id:"M",start:224,end:254,y:18}],tb=[{id:"P1",from:"A",to:"B",at:86,dir:1},{id:"P2",from:"A",to:"M",at:165,dir:1}],nb=[{id:"R1",x:12,y:-42,x2:284,y2:-42},{id:"R2",x:13,y:42,x2:281,y2:42},{id:"R3",x:76,y:-42,x2:76,y2:42}],ib=[{id:"1",kind:"platform",rail:"A",x:36,side:-1},{id:"W",kind:"warehouse",rail:"B",x:241,side:-1},{id:"L",kind:"oil",rail:"A",x:209,side:-1},{id:"F",kind:"timber",rail:"A",x:254,side:-1},{id:"G",kind:"grain",rail:"M",x:234,side:1}],rb=[{name:"Four hoppers, two spaces",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"H1",kind:"hopper",rail:"A",x:26,loaded:!1},{id:"H2",kind:"hopper",rail:"A",x:38.4,loaded:!1},{id:"H3",kind:"hopper",rail:"A",x:50.8,loaded:!1},{id:"H4",kind:"hopper",rail:"A",x:63.2,loaded:!1}],goals:[{car:"H1",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H2",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H3",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H4",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"}]},{name:"Warehouse delivery",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"B17",kind:"box",rail:"A",x:26,loaded:!0}],goals:[{car:"B17",work:[{site:"W",action:"unload"}],rail:"B",x:241,loaded:!1}]},{name:"Timber and oil exchange",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"T21",kind:"tank",rail:"A",x:26,loaded:!0},{id:"G32",kind:"flat",rail:"A",x:38.4,loaded:!0}],goals:[{car:"G32",work:[{site:"F",action:"unload"},{site:"F",action:"load"}],rail:"B",loaded:!0,group:"Out"},{car:"T21",work:[{site:"L",action:"unload"}],rail:"B",loaded:!1,group:"Out"}]}],ob={version:$y,name:Qy,tracks:eb,switches:tb,roads:nb,sites:ib,tasks:rb},Dr=18,ko=59,Lo={grain:"Grain elevator",warehouse:"Warehouse",timber:"Timber crane",oil:"Oil depot",platform:"Platform"},lc={diesel:"Diesel",hopper:"Grain hopper",box:"Boxcar",flat:"Timber wagon",tank:"Tank wagon"},Xo={grain:"hopper",warehouse:"box",timber:"flat",oil:"tank",platform:null},ut=n=>n.kind==="diesel"?bn:vt;function rt(n,e){const t=n.find(i=>i.id===e);if(!t)throw Error("Unknown reference “"+e+"”.");return t}function ii(n,e){const t=rt(n.tracks,e.from),i=rt(n.tracks,e.to),r=e.dir===1;return[{rail:r?t:i,x:r?e.at:e.at-ko,dir:1},{rail:r?i:t,x:r?e.at+ko:e.at,dir:-1}].map(o=>({...o,stub:o.x===(o.dir===1?o.rail.end:o.rail.start)}))}function $s(n,e){const t=n.tracks.find(s=>s.id===e.rail);if(t)return{x:e.x,y:t.y,yaw:0};const[i,r]=ii(n,rt(n.switches,e.rail)),o=Math.sign(r.rail.y-i.rail.y),a=je(e.x,!0);return{x:i.x+a.z,y:i.rail.y-o*a.x,yaw:o*a.yaw}}const Ki=(n,e)=>{const t=$s(n,e);return{x:-t.y,z:t.x,yaw:t.yaw}};function Id(n){return n.roads.flatMap(e=>n.tracks.filter(t=>e.x===e.x2&&t.start<e.x&&e.x<t.end&&t.y>=Math.min(e.y,e.y2)&&t.y<=Math.max(e.y,e.y2)).map(t=>({rail:t.id,x:e.x,id:e.id})))}function Rr(n,e){let t=1;for(;n.some(i=>i.id===e+t);)t++;return e+t}const ui=n=>[...n.tracks,...n.switches,...n.sites,...n.roads,...n.gates??[]];function Mf(){return{version:1,name:"New yard",tracks:[],switches:[],roads:[],sites:[],tasks:[{name:"Open shift",stock:[],goals:[]}]}}function sb(n,e,t,i,r,o){const a=e.y+r*Dr,s=t+i*ko;let l=n.tracks.find(h=>h.y===a&&s>=h.start&&s<=h.end);l||(l={id:Rr(ui(n),"T"),start:Math.min(s,s+i*o),end:Math.max(s,s+i*o),y:a},n.tracks.push(l));const c={id:Rr(ui(n),"P"),from:e.id,to:l.id,at:t,dir:i};return n.switches.push(c),c.id}function Do(n,e){const t=rt(n.tracks,e.rail).y,i=e.kind==="platform"?6:13;return{x:e.x,y:t+e.side*(3+i/2),w:e.kind==="platform"?34:20,h:i}}const hc=n=>n.kind==="platform"?[]:n.kind==="grain"?["load"]:["load","unload"];function wf(n,e){const t=[],i=c=>{t.includes(c)||t.push(c)},r=n.switches.flatMap(c=>ii(n,c).map(h=>({...h,sw:c})));n.tracks.length||i("Draw a track to begin.");for(const c of n.tracks){c.end-c.start<14&&i(c.id+" needs at least 14 m of straight track.");for(const h of n.tracks)c!==h&&Math.abs(c.y-h.y)<Dr&&c.end>=h.start-2&&h.end>=c.start-2&&i(c.id+" overlaps "+h.id+". Keep tracks one row apart.")}for(const c of n.switches){const[h,d]=ii(n,c);Math.abs(h.rail.y-d.rail.y)!==Dr&&i(c.id+" connects adjacent rows only.");for(const u of n.tracks)u.y>Math.min(h.rail.y,d.rail.y)&&u.y<Math.max(h.rail.y,d.rail.y)&&u.end>=h.x&&u.start<=d.x&&i(u.id+" fouls "+c.id+".");for(const u of n.switches){if(c===u)continue;const[f,m]=ii(n,u);Math.min(f.rail.y,m.rail.y)===Math.min(h.rail.y,d.rail.y)&&f.x<d.x&&m.x>h.x&&i(c.id+" overlaps "+u.id+".")}}for(const c of r){const h=c.rail;(c.x<h.start||c.x>h.end||(c.dir===1?c.x-h.start:h.end-c.x)<6||!c.stub&&(c.dir===1?h.end-c.x:c.x-h.start)<19)&&i(c.sw.id+" needs 6 m behind the points and 19 m ahead on "+h.id+".");for(const d of r)c!==d&&h===d.rail&&Math.abs(c.x-d.x)<(c.dir*(d.x-c.x)>0&&d.dir!==c.dir?38:22)&&i(c.sw.id+" is too close to "+d.sw.id+".")}const o=(c,h=0)=>r.some(d=>d.rail.id===c.rail&&!d.stub&&(c.x-d.x)*d.dir>=-h-2&&(c.x-d.x)*d.dir<=h+22),a=Id(n);for(const c of n.roads){(c.x!==c.x2&&c.y!==c.y2||Math.hypot(c.x-c.x2,c.y-c.y2)<4)&&i(c.id+" needs a straight road of at least 4 m."),c.y===c.y2&&n.tracks.some(h=>Math.abs(h.y-c.y)<6&&Math.max(c.x,c.x2)>h.start&&Math.min(c.x,c.x2)<h.end)&&i(c.id+" runs along a track.");for(const h of n.switches){const[d,u]=ii(n,h);Math.max(c.x,c.x2)>d.x-4&&Math.min(c.x,c.x2)<u.x+4&&Math.max(c.y,c.y2)>Math.min(d.rail.y,u.rail.y)-5&&Math.min(c.y,c.y2)<Math.max(d.rail.y,u.rail.y)+5&&i(c.id+" crosses the curve at "+h.id+".")}}for(const c of n.sites){const h=rt(n.tracks,c.rail),d=Do(n,c);(c.x-d.w/2<h.start||c.x+d.w/2>h.end||o(c,d.w/2))&&i(c.id+" needs "+d.w+" m of clear straight track.");for(const u of n.sites)if(c!==u){const f=Do(n,u);Math.abs(d.x-f.x)<(d.w+f.w)/2+1&&Math.abs(d.y-f.y)<(d.h+f.h)/2+1&&i(c.id+" overlaps "+u.id+".")}for(const u of n.switches){const[f,m]=ii(n,u);d.y>Math.min(f.rail.y,m.rail.y)&&d.y<Math.max(f.rail.y,m.rail.y)&&d.x+d.w/2>f.x-2&&d.x-d.w/2<m.x+2&&i(c.id+" sits inside "+u.id+". Flip its side.")}for(const u of n.roads)Math.max(u.x,u.x2)>d.x-d.w/2-3&&Math.min(u.x,u.x2)<d.x+d.w/2+3&&Math.min(u.y,u.y2)<d.y+d.h/2+3&&Math.max(u.y,u.y2)>d.y-d.h/2-3&&i(c.id+" overlaps road "+u.id+".")}for(const c of n.gates??[]){const h=rt(n.tracks,c.rail),d=(u,f)=>u.rail===c.rail&&Math.abs(u.x-c.x)<f;(c.x<h.start+4||c.x>h.end-4||o(c,4)||a.some(u=>d(u,8))||n.sites.some(u=>d(u,Do(n,u).w/2+4))||n.gates.some(u=>u!==c&&d(u,8)))&&i(c.id+" needs clear straight track away from points, roads, gates and sites.");for(const u of e.stock)d(u,ut(u)/2+1)&&i("Move "+u.id+" clear of gate "+c.id+".")}const s=e.stock.filter(c=>c.kind==="diesel");s.length!==1&&i("Place one diesel for this task.");const l=new Set(s.map(c=>c.rail));for(let c=0;c<n.switches.length;c++)for(const h of n.switches)(l.has(h.from)||l.has(h.to))&&(l.add(h.from),l.add(h.to));for(const c of e.stock){const h=rt(n.tracks,c.rail);!l.has(h.id)&&s.length&&i("Connect "+c.rail+" to the diesel."),(c.x-ut(c)/2<h.start||c.x+ut(c)/2>h.end||o(c,ut(c)/2)||a.some(d=>c.rail===d.rail&&Math.abs(c.x-d.x)<ut(c)/2+4))&&i("Move "+c.id+" clear of track ends, crossings and points.");for(const d of e.stock)d!==c&&d.rail===c.rail&&Math.abs(d.x-c.x)<(ut(c)+ut(d))/2-.001&&i(c.id+" overlaps "+d.id+".")}for(const c of e.goals){const h=rt(e.stock,c.car);let d=h.loaded;const u=f=>n.sites.some(m=>l.has(m.rail)&&Xo[m.kind]===h.kind&&hc(m).includes(f?"load":"unload"));for(const f of c.work){const m=rt(n.sites,f.site);(Xo[m.kind]!==h.kind||!hc(m).includes(f.action))&&i(h.id+" cannot "+f.action+" at "+m.id+"."),d===(f.action==="load")&&!u(!d)&&i(h.id+" is already "+(d?"loaded":"empty")+" before "+m.id+"."),d=f.action==="load",l.has(m.rail)||i("Connect "+m.id+" to the diesel.")}if(c.rail&&!l.has(c.rail)&&i("Connect destination "+c.rail+" to the diesel."),c.rail){const f=rt(n.tracks,c.rail),m=e.goals.filter(x=>x.rail===f.id).reduce((x,g)=>x+ut(rt(e.stock,g.car)),0);m>f.end-f.start+.001&&i("Final vehicles need "+Math.round(m*10)/10+" m on "+f.id+".")}if(c.rail&&c.x!==void 0){const f=rt(n.tracks,c.rail);(c.x<f.start+ut(h)/2||c.x>f.end-ut(h)/2)&&i(h.id+" cannot fit at its final position.")}c.loaded!==void 0&&c.loaded!==d&&!u(c.loaded)&&i("Check the final load for "+h.id+"."),h.kind==="diesel"&&c.group&&i("Only wagons can form a parked group."),c.group&&e.goals.some(f=>f.group===c.group&&f.rail&&c.rail&&f.rail!==c.rail)&&i("Set the same track for group "+c.group+".")}return t}function vn(n,e){if(!n)throw Error(e)}function Sf(n){return typeof n=="string"&&n.trim().length>0&&n.length<=60}function h0(n){return typeof n=="string"&&/^[\p{L}\d][\p{L}\d_-]{0,9}$/u.test(n)}function br(n){return Number.isFinite(n)&&Math.abs(n)<=1e3}function Di(n,e){vn(Array.isArray(n)&&n.length<=e&&n.every(t=>t&&typeof t=="object"&&!Array.isArray(t)),"Invalid list. Maximum "+e+" entries.")}function xl(n){vn(n.every(h0)&&new Set(n).size===n.length,"Use distinct IDs of 1–10 letters or digits. Dashes and underscores are allowed after the first character.")}function dc(n){vn(n.length<1e6,"Choose a yard JSON under 1 MB.");const e=JSON.parse(n);if(vn((e==null?void 0:e.version)===1&&Sf(e.name),"Expected a version 1 yard with a name."),Di(e.tracks,40),Di(e.switches,48),Di(e.roads,64),Di(e.sites,40),e.gates!==void 0){Di(e.gates,40);for(const i of e.gates)rt(e.tracks,i.rail),vn(br(i.x),"Invalid gate "+i.id+".")}Di(e.tasks,32),vn(e.tasks.length,"Include at least one task."),xl(ui(e).map(i=>i.id));let t=0;for(const i of e.tracks)vn([i.start,i.end,i.y].every(br)&&i.end>i.start,"Invalid track "+i.id+". Use metres between −1000 and 1000."),t+=i.end-i.start;vn(t<6e3,"Keep the total straight track under 6 km.");for(const i of e.switches)rt(e.tracks,i.from),rt(e.tracks,i.to),vn(i.from!==i.to&&br(i.at)&&[1,-1].includes(i.dir),"Invalid switch "+i.id+".");for(const i of e.roads)vn([i.x,i.y,i.x2,i.y2].every(br),"Invalid road "+i.id+".");for(const i of e.sites)rt(e.tracks,i.rail),vn(br(i.x)&&[1,-1].includes(i.side)&&typeof i.kind=="string"&&Object.hasOwn(Lo,i.kind),"Invalid site "+i.id+".");for(const i of e.tasks){vn(Sf(i.name),"Give the task a name of up to 60 characters."),Di(i.stock,32),Di(i.goals,32),xl(i.stock.map(r=>r.id)),xl(i.goals.map(r=>r.car));for(const r of i.stock)rt(e.tracks,r.rail),vn(br(r.x)&&typeof r.loaded=="boolean"&&typeof r.kind=="string"&&Object.hasOwn(lc,r.kind)&&!(r.kind==="diesel"&&r.loaded),"Invalid vehicle "+r.id+".");for(const r of i.goals){rt(i.stock,r.car),r.rail!==void 0&&rt(e.tracks,r.rail),vn((r.x===void 0||r.rail&&br(r.x))&&(r.group===void 0||h0(r.group))&&(r.loaded===void 0||typeof r.loaded=="boolean"),"Invalid final state for "+r.car+"."),Di(r.work,32);for(const o of r.work)rt(e.sites,o.site),vn(["load","unload"].includes(o.action),"Expected load or unload at "+o.site+".")}}return e}const vl=n=>JSON.stringify(n,null,2)+`
`,ws="industry/yard/v1",d0=(n,e)=>{var r;const t=JSON.stringify([n.tracks,n.switches,n.roads,n.sites,n.tasks[e],...(r=n.gates)!=null&&r.length?[n.gates]:[]]);let i=2166136261;for(const o of t)i=Math.imul(i^o.charCodeAt(0),16777619);return ws+"/shift/"+(i>>>0).toString(36)},St=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),Ud={diesel:"#ce4129",hopper:"#18779c",box:"#a6472e",flat:"#207563",tank:"#cc8922"},ab={grain:"#d58b24",warehouse:"#ac5238",timber:"#33785f",oil:"#28728a",platform:"#5c6d6a"};function uc(n){const e=n.tracks.flatMap(s=>[s.start,s.end]).concat(n.roads.flatMap(s=>[s.x,s.x2])),t=n.tracks.map(s=>s.y).concat(n.roads.flatMap(s=>[s.y,s.y2]));if(!e.length)return{x:120,y:0,w:280,h:126};const i=Math.min(...e),r=Math.max(...e),o=Math.min(...t),a=Math.max(...t);return{x:(i+r)/2,y:(o+a)/2,w:Math.max(105,r-i+37),h:Math.max(70,a-o+46)}}function cb(n){const{x:e,y:t,w:i,h:r}=uc(n);return[e-i/2,t-r/2,i,r].join(" ")}function lb(n){const e=Math.min(...n.tracks.map(o=>o.start))-18,t=Math.max(...n.tracks.map(o=>o.end))+12,i=Math.min(...n.tracks.map(o=>o.y))-17,r=Math.max(...n.tracks.map(o=>o.y))+17;return[e,i,t-e,r-i].join(" ")}function _o(n,e,t,i="#183c40",r=6.1){const o=Math.max(8,n.length*r*.42+3);return'<g transform="translate('+e+" "+t+')"><rect x="'+-o/2+'" y="'+-r/2+'" width="'+o+'" height="'+r+'" rx="1.3" fill="'+i+'"/><text font-size="'+r*.6+'" fill="white" y=".34em">'+St(n)+"</text></g>"}function hb(n,e,t=!1){const i=$s(n,e),r=ut(e),o=e.kind==="diesel"?'<rect x=".8" y="-1.78" width="3" height="3.56" rx=".3" fill="#fff6d8"/><path d="M-4 -1.5v3m1-3v3" stroke="#fef8e5" stroke-width=".5"/>':e.loaded?'<path d="M-4 -1h8v2h-8z" fill="#ffce65"/>':'<path d="M-4 0h8" stroke="white" stroke-width=".4" stroke-dasharray="1 .5"/>';return'<g data-unit="'+e.id+'" transform="translate('+i.x+" "+i.y+") rotate("+-i.yaw*180/Math.PI+')">'+(t?'<rect x="-6.6" y="-3.1" width="13.2" height="6.2" rx="1.2" fill="#ffca37"/>':"")+'<rect x="'+(-r/2+.2)+'" y="-2.1" width="'+(r-.4)+'" height="4.2" rx=".78" fill="'+Ud[e.kind]+'" stroke="#172f34" stroke-width=".36"/>'+o+_o(e.id,0,5.65,t?"#a83d1f":"#28464a",5.1)+"</g>"}function Ss(n,e=!1){return'<path d="'+n+'" fill="none" stroke="'+(e?"#71cb99":"#d1c9b4")+'" stroke-width="4.25"/><path d="'+n+'" fill="none" stroke="#98856f" stroke-dasharray=".48 .96" stroke-width="3.3"/><path d="'+n+'" stroke="'+(e?"#076b49":"#3b4c51")+'" fill="none" stroke-width="2.17"/><path d="'+n+'" stroke="'+(e?"#9ae3a4":"#dad4bf")+'" fill="none" stroke-width="1.07"/><path d="'+n+'" fill="none" stroke="transparent" stroke-width="6"/>'}function db(n,e,t,i){return"M"+n+" "+e+"c"+[t*.42,0,t*.58,i,t,i].join(" ")}function ub(n){switch(n){case"grain":return'<g fill="#fbf0c7" stroke="#77462d" stroke-width=".3"><circle cx="-5" cy="0" r="2.3"/><circle cx="0" cy="0" r="2.3"/><circle cx="5" cy="0" r="2.3"/></g>';case"oil":return'<g fill="#e1f1ef"><circle cx="-4.3" r="3.5"/><circle cx="4.3" r="3.5"/></g>';case"platform":return'<path stroke="#fff3c9" stroke-width=".6" d="M-16 1.8h32M-16 -1.8h32"/>';case"warehouse":return'<path fill="none" stroke="#f1b283" stroke-width=".8" d="M-8 4v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8"/>';case"timber":return'<path stroke="#fbbb66" stroke-width="1.5" d="M-8 0h16m-16 2.5h16M-8 -2.5h16"/>'}}function Uh(n,e,t="",i="",r){let o="",a="",s="",l="",c="";const h=(u,f)=>'<g data-piece="'+u+'" '+(t===u?'class="picked"':"")+">"+f+"</g>";for(const u of n.roads){const f="M"+u.x+" "+u.y+"L"+u.x2+" "+u.y2;l+=h(u.id,'<path d="'+f+'" stroke="#858e89" stroke-width="7"/><path d="'+f+'" stroke="#fff4cc" stroke-width=".47" stroke-dasharray="3.4 2"/>')}for(const u of n.tracks){o+=h(u.id,Ss("M"+u.start+" "+u.y+"H"+u.end)),a+=h(u.id,_o(u.id,u.start-6,u.y));for(const f of[u.start,u.end])n.switches.some(m=>ii(n,m).some(x=>x.rail===u&&f===x.x&&x.stub))||(o+=h(u.id,'<path d="M'+f+" "+(u.y-2.3)+'v4.6" stroke="#bc432d" stroke-width="1.4"/>'))}for(const u of n.switches){const[f,m]=ii(n,u),x=Array.from({length:31},(p,v)=>{const y=$s(n,{rail:u.id,x:v*bo/30});return(v?"L":"M")+y.x+" "+y.y}).join(""),g=r==null?void 0:r.s.points.includes(u.id);o+=h(u.id,Ss(x,g));for(const p of[f,m])if(!p.stub){const v=p.rail.y<(p===f?m:f).rail.y?-1:1;a+=h(u.id,'<circle cx="'+p.x+'" cy="'+p.rail.y+'" r="1.36" stroke="#ffda6a" stroke-width=".59" fill="'+(g?"#087950":"#213e41")+'"/>'+_o(u.id+(r?g?" ↗":" ┃":""),p.x,p.rail.y+v*6,g?"#12714e":"#805529"))}}for(const u of n.sites){const f=Do(n,u);s+=h(u.id,'<g transform="translate('+f.x+" "+f.y+')"><rect x="'+-f.w/2+'" y="'+-f.h/2+'" width="'+f.w+'" height="'+f.h+'" rx="1" stroke="white" stroke-width=".5" fill="'+ab[u.kind]+'"/>'+ub(u.kind)+_o(u.id,0,0,"#213d3f",5.3)+'</g><path stroke="#db8521" stroke-width=".83" d="M'+u.x+" "+(rt(n.tracks,u.rail).y-2.7)+'v5.4"/>')}for(const u of Id(n))a+=h(u.id,_o(u.id,u.x,rt(n.tracks,u.rail).y-6,r!=null&&r.s.closed.includes(u.id)?"#167e4b":"#b33d27",5.6));for(const u of n.gates??[]){const f=rt(n.tracks,u.rail).y,m=r==null?void 0:r.s.openGates.includes(u.id);a+=h(u.id,'<g transform="translate('+u.x+" "+f+')"><path stroke="#233638" stroke-width="2" d="'+(m?"M0 -4h4M0 4h4":"M0 -4v8")+'"/><path stroke="#ffebac" stroke-width="1.3" stroke-dasharray="1 1" d="'+(m?"M0 -4h4M0 4h4":"M0 -4v8")+'"/>'+_o(u.id,0,-7,m?"#167e4b":"#b33d27",5.6)+"</g>")}for(const u of(r==null?void 0:r.s.stock)??e.stock)c+=hb(n,u,u.id===i);let d="";if(r){const u=r.s.command,f=u.target==="site"?rt(n.sites,u.id):u.target==="track"?{rail:u.id,x:u.x}:void 0;f&&(d='<path pointer-events="none" fill="#ffcc3e" stroke="#294044" stroke-width=".58" d="M'+f.x+" "+(rt(n.tracks,f.rail).y-2.9)+'l-3 -4h1.65v-3h2.7v3h1.65z"/>')}if(r)for(const u of["driver","flagman"]){const f=r.s.crew[u];if(!f)continue;const m=u===r.s.crew.active?"#ffca31":"#fff";d+='<g pointer-events="none" transform="translate('+f.z+" "+-f.x+") rotate("+(180-f.yaw*180/Math.PI)+')" stroke="#102f33" stroke-width=".52" fill="'+m+'"><path d="M0 -1.4L4.8 0 0 1.4Z"/><circle r="1.8"/></g>'}return l+s+o+a+c+d}const Ef=(n,e)=>"M"+n.x+" "+n.y+" L"+e.x+" "+e.y,_t=n=>document.getElementById(n),qe=(n,e,t="",i="")=>'<button type="button" data-act="'+n+'" class="'+t+'" title="'+St(i||e)+'">'+e+"</button>",Er=(n,e,t,i="text")=>"<label>"+e+'<input data-field="'+n+'" type="'+i+'" value="'+St(t)+'" '+(i==="number"?'min="-1000" max="1000" step="0.1"':'maxlength="60"')+"></label>",fb=(n,e,t)=>'<option value="'+St(n)+'"'+(t===n?" selected":"")+">"+St(e)+"</option>",Zt=(n,e,t,i)=>"<label>"+e+'<select data-field="'+n+'">'+t.map(([r,o])=>fb(r,o,i)).join("")+"</select></label>",Ui=(n,e)=>'<div class="pair">'+n+e+"</div>",dn=n=>Math.round(n*10)/10+" m",Cr=(n,e,t="Close",i)=>{const r=document.createElement("dialog");r.className="yardDialog",r.innerHTML='<div class="head"><h1>'+St(n)+'</h1><button aria-label="Close">×</button></div>'+e+"<footer>"+(i?"<button>Cancel</button>":"")+'<button class="gold">'+t+"</button></footer>";for(const a of r.querySelectorAll("button"))a.onclick=()=>r.close();const o=r.querySelector(".gold");return o.onclick=()=>{r.close(),i==null||i()},r.onclose=()=>r.remove(),document.body.append(r),r.setAttribute("aria-label",n),r.showModal(),r},pb='<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M5 3v22M11 3v22M11 15C12 9 22 9 22 3M11 24C14 14 27 14 27 3M2 6h12M2 12h10M2 19h10M2 24h10M16 8l5 8M21 5l5 5"/></svg>';function Mi(n,e,t=!0){return"<section><h2>"+n+"</h2><dl>"+e.map(([i,r])=>"<div><dt>"+(t?i.split(" ").map(a=>"<kbd>"+St(a)+"</kbd>").join(" "):St(i))+"</dt><dd>"+St(r)+"</dd></div>").join("")+"</dl></section>"}const Nh={};function Ft(n,e,t){return Nh[n]=e,[{BracketLeft:"[",BracketRight:"]",Escape:"Esc"}[n]??n.replace(/^Key/,""),t]}const Tf=Mi("Aboard",[Ft("KeyE","use","Climb down at a stop"),Ft("KeyW","up","Release brake and add power"),Ft("KeyS","down","Reduce power"),Ft("BracketLeft","less","Reduce brake by 20%"),Ft("BracketRight","more","Increase brake by 20%"),Ft("Space","stop","Cut power and brake fully"),Ft("KeyX","reverse","Reverse at a stop"),Ft("KeyR","service","Load or unload at a site")]),Af=Mi("On foot",[["W A S D","Walk"],["Shift","Hold to run"],["← ↑ ↓ →","Look around"],Ft("KeyQ","face","Face the marked target"),["E","Use a switch, cabinet or gate"],["E","Apply or release a handbrake"],["E","Couple or uncouple at buffers"],["E","Board at a ladder or step"],Ft("KeyG","board","Board directly or climb down")]),mb=Mi("Crew and view",[Ft("KeyT","swap","Switch driver and flagman"),Ft("KeyK","send","Send flagman to selected move"),Ft("KeyU","side","Change riding side at a stop"),Ft("KeyV","zoom","Zoom to flagman or return"),Ft("KeyC","view","Change camera"),Ft("KeyF","turn","Look the other way"),Ft("KeyA","window:-1","Lean left in the cab"),Ft("KeyD","window:1","Lean right in the cab"),Ft("KeyZ","window:0","Return to the desk")]),gb=Mi("Panels",[Ft("KeyO","order","View order and progress"),Ft("KeyM","map","Show or hide plan"),Ft("Tab","crew","Show or hide crew panel"),Ft("KeyL","rules","Yard rulebook"),Ft("KeyH","help","Show or hide controls"),Ft("Escape","pause","Pause or close panel")]),xb=Mi("Working by hand",[["Use E","Face the wheel or joint. Check the action below the view."],["Uncouple","Brake the wagons staying behind, then work the joint."],["Couple","Touch at up to 3 km/h. Couple, then release the handbrake."],["Points","Vertical bar for straight. Horizontal bar for diverging."],["Crossing","Hold the road at the cabinet. Check the lower green light."]],!1),vb=Mi("Mouse and plan",[["Drag","Look around or orbit outside."],["Scroll","Zoom outside or in flag view."],["On foot","Mark a wheel, joint or control. Use Q to face it."],["Aboard","Pick a wagon and destination. Use Route to set points and crossings."],["Flag","Circle means approach, low sweep means slow, raised means stop."]],!1);function u0(n,e){const t=n?Th.slice(Th.indexOf("## Yard editor")).trim().split(/\n\n+/).map(o=>o.startsWith("## ")?"<h2>"+St(o.slice(3))+"</h2>":"<p>"+St(o)+"</p>").join(""):'<div class="keyGuide">'+(e?Af+Tf:Tf+Af)+mb+xb+vb+gb+"</div>",i=Cr(n?"Yard rulebook":"Open shift controls",t),r=document.createElement("button");r.textContent=n?"Controls · H":"Yard rulebook · L",i.querySelector("footer").prepend(r),r.onclick=()=>{i.close(),u0(!n,e)},i.onkeydown=o=>{o.ctrlKey||o.metaKey||o.altKey||!["KeyH","KeyL"].includes(o.code)||(o.stopPropagation(),!o.repeat&&(o.code==="KeyL"===n?i.close():r.click()))}}function _b(){const n=Cr("Yard editor",'<div class="keyGuide editGuide">'+Mi("Keyboard",[["Esc","Cancel the current tool"],["Delete","Remove selection"],["Ctrl/⌘ Z","Undo"],["Ctrl/⌘ Shift Z","Redo"],["H","Show or hide controls"]])+Mi("Select and move",[["Click","Edit a selected item."],["Drag","Move a vehicle, gate or site."],["Empty space","Drag to pan across the plan."],["Scroll","Zoom at the pointer."]],!1)+Mi("Layout",[["Track","Pick both ends on one row. Start at an existing end to extend it."],["Switch","Choose a side and direction. Click a track to branch or join the next row."],["Road","Pick both ends. Cross a straight track to add a crossing."],["Gate","Click a straight for a manual gate."],["Industry","Choose a function and click its loading point. Platforms snap the same way."]],!1)+Mi("Tasks and saves",[["Vehicle","Place one diesel and any wagons. Touching buffers start coupled."],["Tasks","Set a vehicle’s load, operations and destination. Leave goals empty for free shunting."],["Group","Give wagons a shared ID to finish coupled."],["Save JSON","Export the layout and all starting tasks. Shift progress saves in this browser."],["Start shift","Press H in the shift for driving and ground controls."]],!1)+"</div>");n.onkeydown=e=>{e.code!=="KeyH"||e.ctrlKey||e.altKey||e.metaKey||(e.stopPropagation(),e.repeat||n.close())}}const yo=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function Rf(n,e){const t=e.sight??e,i=e.kind==="step"?.57:e.kind==="point"?.9:e.kind==="road"?1.24:1.04;return{yaw:Math.atan2(n.x-t.x,n.z-t.z),pitch:Math.atan2(i-1.69,yo(n,t))}}function Es(n,e,t=0){const i=e.kind==="diesel"?2.93:3.75,r=s=>Ki(n.map,n.net.offset(e,t+s,n.s.points)),o=r(-i),a=r(i);return{x:(o.x+a.x)/2,z:(o.z+a.z)/2,yaw:Math.atan2(a.x-o.x,a.z-o.z)}}function po(n,e,t){const i=Math.cos(n.yaw),r=Math.sin(n.yaw);return{x:n.x+e*i+t*r,z:n.z+t*i-e*r}}function f0(n,e,t){const i=n.x-e.x,r=n.z-e.z,o=Math.cos(e.yaw),a=Math.sin(e.yaw);return Math.abs(i*o-r*a)<2&&Math.abs(i*a+r*o)<t/2+.35}function Cf(n,e=0){const t=n.s.crew.flagman;return t?n.train.some(i=>{const r=n.unit(i);return f0(t,Es(n,r,e),ut(r))}):!1}function Ws(n){const{perch:e}=n.s.crew;if(e)return e;const{command:t,dir:i}=n.s,r=t.target==="couple",o=t.target==="clear",a=r||o?r===(i===1)?n.train.at(-1):n.train[0]:t.car,s=a===n.engine.id?o?-i:i:n.train.indexOf(a)<n.train.indexOf(n.engine.id)?-1:1;return{id:a,end:s>0?1:-1}}function Nd(n,e,t){const{x:i,z:r}=Ki(n.map,e);return{cabinet:{x:i+t*3.94,z:r+t*5.58},rail:{x:i+t*3.36,z:r+t*4.7},road:{x:i-t*4.92,z:r+t*4.54}}}function Fh(n){const e=[];for(const t of n.net.nodes){if(t.stub)continue;const i=n.net.nodes.find(r=>r.id===t.id&&r!==t);e.push({kind:"point",id:t.id,x:-t.rail.y+Ni*Math.sign(i.rail.y-t.rail.y),z:t.x+yl*t.dir,label:t.id+(n.s.points.includes(t.id)?" · Set straight":" · Set diverging")})}for(const t of Fn){for(const i of n.net.crossings)e.push({kind:"road",id:i.id,...Nd(n,i,t).cabinet,label:i.id+(n.s.closed.includes(i.id)?" · Open road":" · Hold road")});for(const i of n.map.gates??[])e.push({kind:"gate",id:i.id,side:t,x:Ki(n.map,i).x+t*3.6,z:i.x,label:i.id+(n.s.openGates.includes(i.id)?" · Close gate":" · Open gate")})}return e}class yb{constructor(e){ze(this,"moving",!1);ze(this,"lots");ze(this,"posts");ze(this,"limits");this.g=e,this.lots=e.map.sites.map(i=>Do(e.map,i)),this.posts=Fh(e).map(i=>({x:i.x,z:i.z,radius:i.kind==="road"?.76:.57}));for(const i of e.net.crossings)for(const r of Fn){const{rail:o,road:a}=Nd(e,i,r);this.posts.push({...o,radius:.49},{...a,radius:.49})}const t=e.map.tracks.map(i=>-i.y);this.limits={left:Math.min(...t)-25,right:Math.max(...t)+25,low:Math.min(...e.map.tracks.map(i=>i.start))-15,high:Math.max(...e.map.tracks.map(i=>i.end))+15}}get crew(){return this.g.s.crew}get walker(){return this.crew[this.crew.active]}get driver(){return this.crew.active==="driver"}get role(){return this.driver?"Driver":"Flagman"}select(e){this.moving=!1,this.crew.active=e}returnTo(){return this.driver?{kind:"cab",id:this.g.engine.id}:{kind:"step",id:Ws(this.g).id}}dismount(e=-1,t){const i=this.g,r=i.s;if(r.v)return"Stop before climbing down.";if(this.walker)return"";i.brake();const{id:o,end:a}=Ws(i),s=this.driver?i.engine:i.unit(o),l=Es(i,s),c=Hp*(this.driver?e:r.side),h=!this.driver&&t||po(l,c,this.driver?gi:a*sr(ut(s))),d=i.guidance(),[u,f]=d.ahead.stop.split(" "),m=i.held(i.train);let x=this.returnTo();return m?x={kind:"brake",id:m}:d.point?x={kind:"point",id:d.point}:u==="Road"?x={kind:"road",id:f}:u==="Gate"&&(x={kind:"gate",id:f}),this.crew[this.crew.active]={x:h.x,z:h.z,yaw:l.yaw+(r.dir===1?Math.PI:0),pitch:-.14,aim:x},this.role+" · On foot"}steer(e,t){const i=this.walker;i&&(i.yaw+=e,i.pitch=ke(i.pitch+t,-1.36,1.24))}walk(e,t,i,r=!1){const o=this.walker,a=this.g;if(this.moving=!1,!o||!(t||i))return;const s=(r?5.6:2.85)*e,l=Math.ceil(s/.1);if(!l)return;const c=s/(l*Math.hypot(t,i)),h=(i*Math.cos(o.yaw)-t*Math.sin(o.yaw))*c,d=(-i*Math.sin(o.yaw)-t*Math.cos(o.yaw))*c,u=a.s.stock.map(v=>({p:Es(a,v),len:ut(v)})),f=(a.map.gates??[]).filter(v=>!a.s.openGates.includes(v.id)).map(v=>Ki(a.map,v)),m=this.limits,x=v=>v.x<m.left||v.x>m.right||v.z<m.low||v.z>m.high||this.posts.some(y=>yo(y,v)<y.radius&&yo(y,v)<=yo(y,o))||u.some(y=>f0(v,y.p,y.len))||this.lots.some(y=>Math.abs(v.x+y.y)<y.h/2+.24&&Math.abs(v.z-y.x)<y.w/2+.24)||f.some(y=>Math.abs(v.x-y.x)<3.55&&Math.abs(v.z-y.z)<.34),{x:g,z:p}=o;for(let v=0;v<l;v++)x({x:o.x+h,z:o.z+d})?x({x:o.x+h,z:o.z})?x({x:o.x,z:o.z+d})||(o.z+=d):o.x+=h:(o.x+=h,o.z+=d);this.moving=yo({x:g,z:p},o)>.001}places(){const e=this.g,t=e.s,i=Fh(e);for(const r of t.cuts){const o=e.net.limit(t.stock,r,t.points,t.closed,1,t.openGates);for(const[a,s]of r.entries()){const l=e.unit(s),c=Es(e,l),h=r[a+1]??(o.distance<=.02?o.contact:"");for(const d of Fn){if(this.driver&&l===e.engine&&i.push({kind:"cab",id:s,side:d,label:"Board cab",...po(c,d*1.62,gi)}),!this.driver)for(const u of Fn)i.push({kind:"step",id:s,side:d,end:u,label:"Board "+s,...po(c,d*Gs,u*sr(ut(l)))});i.push({kind:"brake",id:s,side:d,label:(t.handbrakes.includes(s)?"Release ":"Apply ")+s+" brake",...po(c,d*1.55,l===e.engine?Bp:zp)}),h&&i.push({kind:"joint",id:s,side:d,label:(r[a+1]?"Uncouple ":"Couple ")+s+" / "+h,...po(c,d*1.98,ut(l)/2),sight:po(c,d*.88,ut(l)/2)})}}}return i}choices(){const e=this.walker;if(!e)return{};const t=this.places().map(c=>({...c,distance:yo(c,e)})).sort((c,h)=>c.distance-h.distance),i=e.aim??this.returnTo(),r=t.find(c=>c.kind===i.kind&&c.id===i.id),o=t.filter(c=>c.distance<=(c.kind==="brake"?2.35:c.kind==="joint"?1.85:2.1)),a=o.find(c=>c.kind==="step"||c.kind==="cab");let s=o.find(c=>c===r)??o.at(0),l=.67;for(const c of o){const{yaw:h,pitch:d}=Rf(e,c),f=Math.cos(e.yaw-h)*Math.cos(e.pitch)*Math.cos(d)+Math.sin(e.pitch)*Math.sin(d)+(c===r?.014:0)-.008*c.distance;f>l&&(l=f,s=c)}return{primary:s,board:a,target:r,multiple:o.length>1}}face(){const e=this.walker,t=this.choices().target;!e||!t||Object.assign(e,Rf(e,t.distance>1.85?{...t,sight:void 0}:t))}aim(e,t){const i=this.walker;if(!i)return"";i.aim={kind:e,id:t};const r=this.choices().target;return r?(r.distance<=2.1&&this.face(),r.label+" · Q to face"):(i.aim=this.returnTo(),"No nearby connection.")}use(e="primary"){var h;const t=this.walker,i=this.g;if(!t)return"";const r=this.choices()[e];if(!r)return"Move closer to the equipment or a step.";if(i.s.v)return"Stop the train first.";if(r.kind==="cab"||r.kind==="step")return r.kind==="step"&&(this.crew.perch={id:r.id,end:r.end},i.s.side=r.side),delete this.crew[this.crew.active],this.moving=!1,this.role+" · Aboard "+r.id;if(i.free)return i.free;const{kind:o,id:a}=r,s=()=>{switch(o){case"road":return i.s.closed.includes(a);case"gate":return i.s.openGates.includes(a);case"point":return i.s.points.includes(a);case"brake":return i.s.handbrakes.includes(a);case"joint":return i.s.cuts.length}},l=s();let c="";if(o==="joint"){const d=i.cut(a),u=d.indexOf(a)+1;c=u<d.length?i.split(u,d):i.join(1,d)}else o==="brake"?c=i.handbrake(a):o==="road"?c=i.road(a):o==="point"?c=i.points(a):o==="gate"&&(c=i.gate(a));return((h=t.aim)==null?void 0:h.kind)===o&&t.aim.id===a&&s()!==l&&(t.aim=this.returnTo()),c}}const Kn=1e-7,Pa=(n,e)=>{for(const t of n.spans){const i=(e.x-t.start)*n.dir;if(e.rail===t.rail&&i>=-Kn&&i<=t.length+Kn)return t.offset+i}return 1/0};function bb(n,e){const t=n.spans.find(i=>i.offset+i.length>e+Kn)??n.spans.at(-1);return{rail:t.rail,x:t.start+n.dir*(Math.min(e,n.distance)-t.offset)}}class Mb{constructor(e){ze(this,"crossings");ze(this,"nodes");ze(this,"links");this.map=e,this.nodes=e.switches.flatMap(t=>ii(e,t).map(i=>({...i,id:t.id}))),this.crossings=Id(e),this.links=e.switches.filter(t=>ii(e,t).every(i=>i.stub)).map(t=>t.id)}trace(e,t,i){const r=[];let{rail:o,x:a}=e,s=0;const l=c=>{r.push({rail:o,start:a,offset:s,length:c}),s+=c};for(let c=0;c<=2*this.nodes.length+1;c++){const h=this.map.tracks.find(m=>m.id===o);if(!h){const m=this.nodes.find(x=>x.id===o&&x.dir===-t);l(t===1?bo-a:a),o=m.rail.id,a=m.x;continue}let d=t===1?h.end-a:a-h.start,u,f="Buffers · "+h.id;for(const m of this.nodes){if(m.rail!==h)continue;const x=t*(m.x-a);if(x<-Kn||x>d+Kn||x<=Kn&&m.dir!==t)continue;const g=i.includes(m.id);t===m.dir&&(g||m.stub)?(d=Math.max(0,x),u=g?m.id:void 0,f=m.id):t!==m.dir&&g&&!m.stub&&x-22<d&&(d=Math.max(0,x-22.2),u=void 0,f=m.id)}if(l(Math.max(0,d)),!u)return{spans:r,distance:s,dir:t,stop:f};o=u,a=t===1?0:bo}throw Error("Unbounded route.")}offset(e,t,i){return bb(this.trace(e,t<0?-1:1,i),Math.abs(t))}occupied(e,t){return t.find(i=>i.rail===e.id||this.nodes.some(r=>{if(r.id!==e.id||r.rail.id!==i.rail)return!1;const o=(i.x-r.x)*r.dir;return o>-ut(i)/2+.001&&o<22+ut(i)/2}))}parked(e){const t=this.map.tracks.find(i=>i.id===e.rail);return!!t&&e.x>=t.start+ut(e)/2-Kn&&e.x<=t.end-ut(e)/2+Kn&&!this.map.switches.some(i=>this.occupied(i,[e]))}clearance(e,t,i,r){let o=1/0;for(const a of this.nodes){if(a.id!==t||(r.includes(t)?i===a.dir:a.stub))continue;const s=a.x+i*((a.dir===i?22:0)+ut(e)/2+.8),l=this.pathDistance(e,{rail:a.rail.id,x:s},r);Number.isFinite(l)&&Math.abs(l)<Math.abs(o)&&(o=l)}return Number.isFinite(o)?i*Math.max(0,o*i):1/0}pathDistance(e,t,i){for(const r of[1,-1]){const o=Pa(this.trace(e,r,i),t);if(isFinite(o))return o*r}return 1/0}nextChange(e,t,i,r){const o=new Map,a=(d,u)=>d&&{...d,distance:d.distance+u},s=d=>this.nodes.find(u=>u.id===d&&u.dir!==i),l=(d,u,f)=>{let m,x=1/0;for(const y of this.nodes){if(y===f||y.rail.id!==d)continue;const _=(y.x-u)*i;_<-Kn||_<=Kn&&y.dir!==i||_>=x||(m=y,x=_)}const g=(t.x-u)*i;if(d===t.rail&&g>=-Kn&&g<=x+Kn)return m&&m.dir!==i&&!m.stub&&r.includes(m.id)&&g>x-22.2?{id:m.id,diverging:!1,distance:x-22.2}:null;if(!m)return;if(o.has(m))return a(o.get(m),x);const p=r.includes(m.id);let v;for(const y of[p,!p]){if(y?m.dir!==i:m.stub)continue;const _=y?s(m.id):m,R=l(_.rail.id,_.x,_);if(R!==void 0){v=y===p?a(R,y?bo:0):{id:m.id,diverging:y,distance:m.dir===i?-.8:-22.2};break}}return o.set(m,v),a(v,x)},c=this.nodes.find(d=>d.id===e.rail&&d.dir!==i),h=c?a(l(c.rail.id,c.x,c),i===1?bo-e.x:e.x):l(e.rail,e.x);if(h)return{...h,distance:Math.max(0,h.distance-ut(e)/2)}}limit(e,t,i,r,o,a=[]){const s=rt(e,o===1?t.at(-1):t[0]),l=this.trace(s,o,i);let c=l.distance,h=l.stop,d="";for(const u of e)if(!t.includes(u.id)){const f=Pa(l,u)-ut(u)/2;f<c&&(c=f,h=d=u.id)}for(const u of this.crossings)if(!r.includes(u.id)){const f=Pa(l,u)-4.7;f<c&&(h="Road "+u.id,c=f,d="")}for(const u of this.map.gates??[]){if(a.includes(u.id))continue;const f=Pa(l,u)-1;f<c&&(h="Gate "+u.id,c=f,d="")}return{distance:Math.max(0,c-ut(s)/2),stop:h,contact:d,lead:s}}}const _l=1.25;function wb(n){const e=structuredClone(n.stock).sort((s,l)=>s.rail.localeCompare(l.rail)||s.x-l.x),t=[];let i;for(const s of e)i&&i.rail===s.rail&&Math.abs(s.x-i.x-(ut(s)+ut(i))/2)<.001?t.at(-1).push(s.id):t.push([s.id]),i=s;const r=e.find(s=>s.kind==="diesel"),o=t.find(s=>s.includes(r.id)),a=n.goals.find(s=>s.work.length&&o.includes(s.car));return{stock:e,cuts:t,points:[],closed:[],openGates:[],handbrakes:t.filter(s=>s!==o).map(s=>s[0]),crew:{active:"driver"},elapsed:0,power:0,brake:1,pressure:1,dir:1,v:0,penalty:0,travel:0,history:[],side:-1,finished:!1,command:a?{car:a.car,target:"site",id:a.work[0].site}:{car:r.id,target:"couple",id:""}}}class Sb{constructor(e,t,i){ze(this,"net");ze(this,"s");ze(this,"message","");var r,o,a;if(this.map=e,this.task=t,this.net=new Mb(e),this.s=i?JSON.parse(i):wb(t),i||(this.s.points=[...this.net.links]),i){if(this.s.stock.length!==t.stock.length||this.s.cuts.flat().length!==t.stock.length||new Set(this.s.cuts.flat()).size!==t.stock.length)throw Error("Invalid save.");for(const s of t.stock)$s(e,this.unit(s.id)),this.cut(s.id);(r=this.s).crew??(r.crew={active:"driver"}),(o=this.s).openGates??(o.openGates=[]),(a=this.s).handbrakes??(a.handbrakes=this.s.cuts.filter(s=>s!==this.train).map(s=>s[0])),this.s.crew.perch&&this.unit(this.s.crew.perch.id),this.guidance()}}unit(e){return rt(this.s.stock,e)}cut(e){const t=this.s.cuts.find(i=>i.includes(e));if(!t)throw Error("No consist for "+e);return t}get engine(){return this.s.stock.find(e=>e.kind==="diesel")}get train(){return this.cut(this.engine.id)}get stopped(){return!this.s.v&&!this.s.power&&this.s.pressure>=.49&&this.s.brake>=.5}get free(){return this.stopped?this.s.service?"Wait for the crew to finish.":"":"Stop with power off and at least 50% brake."}limit(e=this.s.dir){const t=this.s;return this.net.limit(t.stock,this.train,t.points,t.closed,e,t.openGates)}points(e){if(this.free)return this.free;if(this.net.links.includes(e))return e+" joins two track ends. No switch to throw.";const t=this.s,i=rt(this.map.switches,e),r=this.net.occupied(i,t.stock);return r?r.id+" must clear "+e+".":(t.points=t.points.includes(e)?t.points.filter(o=>o!==e):[...t.points,e],e+" · "+(t.points.includes(e)?"Diverging":"Straight"))}road(e){if(this.free)return this.free;const t=this.s;return t.closed.includes(e)?this.net.crossings.some(r=>r.id===e&&t.stock.some(o=>o.rail===r.rail&&Math.abs(o.x-r.x)<ut(o)/2+4.5))?"Clear the whole crossing first.":(t.closed=t.closed.filter(r=>r!==e),e+" · Road open"):(t.closed.push(e),e+" · Road held")}gate(e){if(this.free)return this.free;const t=this.s,i=rt(this.map.gates??[],e);if(t.openGates.includes(e)){if(t.stock.some(o=>o.rail===i.rail&&Math.abs(o.x-i.x)<ut(o)/2+.95))return"Clear the gate first.";const r=-rt(this.map.tracks,i.rail).y;return[t.crew.flagman,t.crew.driver].some(o=>o&&Math.abs(o.x-r)<3.25&&Math.abs(o.z-i.x)<.45)?"Step clear of the gate.":(t.openGates=t.openGates.filter(o=>o!==e),e+" · Gate closed")}return t.openGates.push(e),e+" · Gate open"}held(e){return e.find(t=>this.s.handbrakes.includes(t))}handbrake(e){if(this.free)return this.free;const t=this.cut(e);return this.s.handbrakes.includes(e)?t!==this.train&&!this.held(t.filter(i=>i!==e))?"Keep a handbrake on until coupled to the diesel.":(this.s.handbrakes=this.s.handbrakes.filter(i=>i!==e),e+" · Handbrake released"):(this.s.handbrakes.push(e),e+" · Handbrake applied")}split(e,t=this.train){if(this.free)return this.free;if(e<=0||e>=t.length)return"Select a joint.";const i=t[e-1],r=t[e];for(const o of[t.slice(0,e),t.slice(e)]){if(o.includes(this.engine.id)||this.held(o))continue;return"Apply a handbrake on "+(o.includes(r)?r:i)+" first."}return this.s.cuts.push(t.splice(e)),this.train.includes(this.s.command.car)||(this.s.command={car:this.engine.id,target:"couple",id:""}),"Uncoupled "+i+" / "+r}join(e=this.s.dir,t=this.train){if(this.free)return this.free;const i=this.s,{contact:r,distance:o}=this.net.limit(i.stock,t,i.points,i.closed,e,i.openGates);if(!r||o>.02)return"Bring the buffers into contact.";const a=this.cut(r);if(a===this.train)return this.join(e===1?-1:1,a);o>0&&t===this.train&&this.move(e*o),i.cuts=i.cuts.filter(l=>l!==a),e===1?t.push(...a):t.unshift(...a);const s=this.held(t);return"Coupled "+r+(s?" · Handbrake on "+s:" · Handbrake off")}available(){const e=[];for(const t of this.s.stock)for(const i of this.map.sites){if(t.rail!==i.rail||Math.abs(t.x-i.x)>_l||Xo[i.kind]!==t.kind)continue;const r=t.loaded?"unload":"load";hc(i).includes(r)&&e.push({car:t.id,site:i.id,action:r})}return e}start(e){if(this.free)return this.free;const t=this.available().find(i=>!e||e.site===i.site&&e.car===i.car&&e.action===i.action);return t?(this.s.service={...t,time:0},t.car+" · "+t.action+" at "+t.site):"Align a compatible wagon within 1.25 m of the site."}progress(e){let t=0;for(const c of this.s.history){const h=e.work[t];h&&c.car===e.car&&c.action===h.action&&c.site===h.site&&t++}const i=this.unit(e.car),r=this.cut(i.id),o=!e.group||this.task.goals.filter(c=>c.group===e.group).every(c=>r.includes(c.car))&&r.every(c=>this.task.goals.some(h=>h.group===e.group&&h.car===c)),a=e.loaded===void 0||e.loaded===i.loaded,s=i.kind==="diesel"||r!==this.train,l=(!e.rail||e.rail===i.rail&&this.net.parked(i))&&(e.x===void 0||Math.abs(e.x-i.x)<=_l);return{count:t,grouped:o,detached:s,load:a,place:l,done:l&&s&&a&&o&&t===e.work.length}}get complete(){return!!this.task.goals.length&&!this.free&&!this.s.closed.length&&this.task.goals.every(e=>this.progress(e).done)}guidance(){const e=this.s,t=e.command,i=this.unit(t.car),r=e.dir,o=this.limit();let a,s=o.distance,l=o.stop,c=1/0,h=t.id;if(t.target==="couple")c=o.contact?o.distance*r:1/0,h=o.contact?"Couple · "+o.contact:"Buffer contact",!o.contact&&o.stop.startsWith("Buffers · ")&&(l="No wagon ahead",s=0);else if(t.target==="clear"){const y=this.unit(r===1?this.train[0]:this.train.at(-1));c=this.net.clearance(y,t.id,r,e.points),h="Clear "+t.id,Number.isFinite(c)||(l="Check route",s=0)}else{const y=t.target==="site"?rt(this.map.sites,t.id):{rail:t.id,x:t.x};if(c=this.net.pathDistance(i,y,e.points),h=i.id+" → "+t.id+(t.target==="track"?" · "+t.x+" m":""),!Number.isFinite(c)){const _=this.net.nextChange(o.lead,y,r,e.points);_?_.distance<=s+.001&&(a=_.id,l="Set "+_.id+(_.diverging?" diverging":" straight"),s=Math.min(s,_.distance)):(l="Check route",s=0)}}const d=Number.isFinite(c)?c*r:1/0,u=d>s+.04,f=u?s:d,m=Math.abs(e.v),x=this.train.length-1,g=(t.target==="couple"&&!u?.015:.36)+m*.24+Op(m,1.65/(1+.28*x),e.pressure,1.35+.43*x),p=g+6+m*1.3,v=f<=g?"stop":f<=p?"slow":"approach";return{label:h,flag:v,delta:c,blocked:u,distance:f,point:a,reason:u?l:d<-_l?"Reverse":"",ahead:o}}throttle(e){if(this.s.service)return"Wait for the crew to finish.";if(e>0){if(this.s.crew.driver)return"Board the diesel at the cab ladder.";const t=this.held(this.train);if(t)return"Release the handbrake on "+t+".";if(Cf(this))return"Move the flagman clear of the train.";this.s.brake=0}return this.s.power=ke(this.s.power+e,0,5),""}brake(e=1){this.s.brake=ke(e,0,1),this.s.power=0}reverse(){return this.free?this.free:(this.s.dir=this.s.dir===1?-1:1,"")}move(e){const t=this.s;for(const i of this.train){const r=this.unit(i);Object.assign(r,this.net.offset(r,e,t.points))}t.travel+=e}tick(){const e=this.s;if(e.finished)return;e.elapsed+=kt;const t=this.train.length-1,i=kt/(e.pressure<e.brake?1.35+.43*t:1.9+.58*t);if(e.pressure+=ke(e.brake-e.pressure,-i,i),e.service){if(e.service.time+=kt,e.service.time>=6){const{car:h,action:d,site:u}=e.service;this.unit(h).loaded=d==="load",e.history.push({car:h,action:d,site:u}),this.message=h+" · "+(d==="load"?"Loaded":"Unloaded")+" at "+u,delete e.service}return}if(!e.v&&!e.power)return;const r=Math.abs(e.v),o=e.power===1?.165/(1+r*2.1):.31*Math.max(e.power-1,0)/(1+.36*t),a=.049+.009*r+.008*r*r+e.pressure*1.65/(1+.28*t),s=Math.max(0,r+(o-a)*kt),l=this.limit(),c=Math.min(s*kt,l.distance);if(c&&Cf(this,c*e.dir)){this.brake(),e.v=0,this.message="Move the flagman clear of the train.";return}if(c&&this.move(c*e.dir),e.v=s*e.dir,s&&s*kt>=l.distance){const h=l.contact?Math.ceil(Math.max(0,s*3.6-3))*2:l.stop.startsWith("Road ")?40:30;e.penalty+=h,this.message=l.stop+(h?" · −"+h+" points":" · Buffers together"),e.v=0,this.brake()}}}function Eb(n,e,t,i){t+=i*.38;for(const r of[-1,1]){const o=e+r*.73;n.box(Re,o,.3,t,.15,1.33,.15),n.line(ce,ue(o,.805,t),ue(o,.066,t+i*1.18),.151,.142),n.box(Re,o,.038,t+i*.6,.182,.112,1.41),n.cyl(Re,o,.891,t-i*.23,.24,.29,"z"),n.box(Je,o,.784,t-i*.122,.548,.418,.027)}n.box(yt,e,.784,t,2.622,.419,.218)}function p0(n,e,t,i,r="#fff1d1",o="#172f34"){n.box(ce,t,.86,i,.076,2.08,.076);const a=ve(n,t,2.06,i);a.scale.set(n.scale.x,1,n.scale.z),dr(a,e,0,0,0,1.05,.61,r,o),a.finish()}function Tb(n,e,t){const i=Ki(t.map,e),r=ve(n,i.x,0,i.z);r.scale.x=-e.side;const o=2315648,a=16097834,s=e.kind==="warehouse"||e.kind==="platform",l=e.kind==="platform"?"#126987":"#ffcc3c";p0(r,e.id,3.65,e.kind==="platform"?14:-8.9,l,e.kind==="platform"?"#ffffff":"#21241d");const c=ve(r),h=(d,u,f,m,x,g)=>{const p=Mt(r,d,u,f,0,m,x,-ge/2,g);p.scale.x*=r.scale.x};if(s){const d=e.kind==="platform",u=d?.65:1.366,f=d?6:10,m=d?34:20;r.box(11971479,3+f/2,u/2-.15,0,f,u+.3,m),r.box(14338476,3+f/2,u,0,f+.04,.13,m),r.box(He,3.35,u+.071,0,.14,.01,m),r.box(o,5.8,5.48,0,5.77,.27,m-.3);for(let x=-m/2+2;x<m/2;x+=5.4)r.box(o,6.87,2.87,x,.168,5.22,.165),r.box(o,5.52,5.17,x,4.51,.24,.165),r.line(o,ue(6.86,3.71,x),ue(4.21,5.14,x),.152,.152),r.box(16774077,4.59,5.084,x,1.63,.126,.29);if(d){for(const x of[-10,-4,7]){r.box(Vt,5,1.09,x,.72,.152,2.91),r.box(Vt,5.36,1.411,x,.108,.61,2.91);for(const g of[-1,1])r.box(ce,5,.86,x+g,.26,.59,.1);On(r,4.45,u+.067,x+2.28).rotation.y=ge}h(e.id,2.866,5.486,2.47,.77,"#135d7b")}else{r.box(11292721,11.85,3.37,0,6.11,7.02,19.7),r.box(ce,11.84,6.98,0,6.45,.235,20),r.box(Re,8.75,3.11,0,.13,3.44,4.58);for(const x of[-1,1]){r.box(o,8.71,3.115,x*4.465,.14,3.49,4.25);for(let g=0;g<7;g++)r.box(Wt,8.73,5.934,x*(g*1.337+.76),.2,.82,1.198);for(let g=0;g<8;g++)r.box(g%2?14390091:12814407,5.37,u+.459+Math.floor(g/4)*.8,x*(4+g%4*1.15),1.03,.774,1.09)}c.box(a,0,1.83,0,1.3,.77,1);for(const x of[-1,1])c.box(ce,0,1.44,x*.332,1.62,.117,.105);c.box(a,1.58,1.861,0,1.21,.954,1.36),c.box(ce,.9,2.5,0,.177,2.3,1.1),c.box(ce,1.51,3.63,0,1.36,.13,1.36);for(const x of[-1,1])for(const g of[1.27,1.86])c.cyl(Re,g,1.62,x*.66,.27,.24,"z")}}else if(r.box(12563611,9,-.24,0,12,.35,19.9),e.kind==="grain"){for(const d of[-4.05,4.05]){r.cyl(Je,10.1,7.24,d,3.71,14.52,"y",18),r.cyl(a,10.1,11,d,3.747,2.24,"y",18),r.cyl(Ee,10.1,15.23,d,3.813,1.51,"y",18,.164);for(const u of[1.65,6,9.58,14.5])r.torus(ce,10.1,u,d,3.741,.059,"y");for(const u of[-1,1])r.box(Ee,6.21,7.51,d+u*.39,.086,15,.075);for(let u=0;u<36;u++)r.box(Ee,6.19,.3+u*.41,d,.08,.078,.8);r.line(Ee,ue(10,15.7,d),ue(0,9.21,0),.31)}r.box(o,4.21,5.15,0,1.33,10.53,2.77),r.box(o,2.37,9.91,0,7.75,.382,3.3),r.box(a,0,8.36,0,2.2,2.95,2.27),r.cyl(a,0,6.42,0,.48,1.2,"y",12,2.18),c.cyl(ce,0,5.45,0,.35,1.02);for(let d=0;d<5;d++)c.cyl(Ee,0,5.04+.156*d,0,.41,.06);c.cyl(He,0,4.96,0,.43,.094)}else if(e.kind==="oil"){for(const d of[-4.41,4.41]){r.cyl(Je,10,4.31,d,3.8,8.87,"y",24);for(const u of[2.14,6.61])r.cyl(Vt,10,u,d,3.83,.94,"y",24);r.torus(Ee,10,9.38,d,3.72,.044,"y");for(let u=0;u<18;u++)r.cyl(ce,10+3.72*Math.cos(u*ge/9),8.97,d+3.72*Math.sin(u*ge/9),.037,.89);r.line(Ee,ue(6.85,.58,d),ue(4.38,.58,0),.135)}r.box(Vt,4.38,.68,0,2.61,1.41,1.78),r.torus(yt,3.03,1.1,0,.36,.046,"x"),c.line(Re,ue(3.3,.78,0),ue(1.22,1.4,0),.08)}else{for(const d of[-3.46,4.41]){for(const u of[-7.45,7.45])r.box(a,d,4,u,.43,8.33,.446);r.box(a,d,8.09,0,.652,.74,16.07)}r.box(o,1,8.65,0,10.94,.917,1.531);for(const d of[-2.5,2.5])c.box(Re,0,5.83,d,.057,4.88,.055);c.box(a,0,3.791,0,.843,.309,6.78);for(let d=0;d<4;d++)for(let u=0;u<6;u++)r.box(u%2?15176515:16366183,7.36+.47*u,.13+d*.364,0,.451,.349,11.12)}if(e.kind!=="platform"){const d=e.kind==="warehouse"?5.49:6.91;On(r,4.13,e.kind==="warehouse"?1.434:-.063,d,!0).rotation.y=ge;for(const u of[-1,1])r.box(He,2.18,-.109,u*1.25,1.39,.053,.14);e.kind!=="oil"&&h(e.id+" · "+Lo[e.kind],e.kind==="warehouse"?2.86:e.kind==="timber"?-4.53:-1.527,e.kind==="warehouse"?5.49:e.kind==="timber"?8.62:8.87,4.96,.76,"#145556")}return c.finish(),r.finish(),()=>{const d=t.s.service,u=(d==null?void 0:d.site)===e.id,f=u?d.time/6:0,m=Math.sin(ge*f);c.visible=e.kind==="grain"||e.kind==="timber"||!!u,e.kind==="warehouse"&&(c.position.x=2.02+3.85*((d==null?void 0:d.action)==="load"?1-f:f)),e.kind==="grain"&&(c.position.y=-.855*m),e.kind==="timber"&&(c.position.y=.65*m),u&&(c.position.z=t.unit(d.car).x-e.x)}}function Ab(n,e){const t=e.map,i=uc(t),r=ve(n),o=ve(n);r.box(9546298,-i.y,-.45,i.x,i.h+950,.54,i.w+950),r.finish(!1);for(const f of[-1,1])for(let m=0;m<i.w+140;m+=6){const x=-i.y+f*(i.h/2+Ie()*10),g=i.x-i.w/2-70+m;if(Ie()<.78&&nn(o,x,g,7+Ie()*8,Ie()<.59),un(o,x-f*2,g,1.1+Ie()),m%36===0){const p=8+Ie()*13;o.box(m%72?14987892:15784110,x+f*23,p/2,g,13,p,27),o.box(12080177,x+f*23,p,g,13.6,.75,27.6);for(let v=2;v<p-1;v+=3.1)for(let y=-4;y<=4;y++)o.box(Wt,x+f*16.46,v,g+y*2.794,.11,1.58,1.283)}}for(const f of[-1,1])for(let m=0;m<i.h+90;m+=4)nn(o,-i.y-i.h/2-45+m,i.x+f*(i.w/2+Ie()*12),6+Ie()*11,Ie()<.38);const a=t.roads.map(f=>({x:(f.x+f.x2)/2,y:(f.y+f.y2)/2,w:Math.abs(f.x-f.x2)+8,h:Math.abs(f.y-f.y2)+8}));a.push(...t.sites.map(f=>Do(t,f)));for(const f of e.net.crossings)a.push({x:f.x,y:-Ki(t,f).x,w:13.6,h:12});for(const f of t.switches){const[m,x]=ii(t,f);a.push({x:(m.x+x.x)/2,y:(m.rail.y+x.rail.y)/2,w:66,h:29})}const s=(f,m,x)=>!a.some(g=>Math.abs(g.x-f)<g.w/2+x&&Math.abs(g.y-m)<g.h/2+x),l=(f,m,x)=>s(f,m,x)&&!t.tracks.some(g=>Math.abs(g.y-m)<3+x&&f>=g.start-3-x&&f<=g.end+3+x);for(const f of t.tracks)for(const m of[-1,1])for(let x=f.start+6;x<f.end;x+=7){const g=-(f.y+m*(10+Ie()*3));l(x,-g,3.4)&&(m===-1&&Ie()<.65&&nn(o,g,x,7+Ie()*9,!0),Ie()<.65&&un(o,g+m,x,1+Ie()*1.2))}for(const f of t.roads)if(f.y===f.y2){let m=!1;for(let x=Math.min(f.x,f.x2)+12;x<Math.max(f.x,f.x2)-7;x+=27){const g=f.y<=i.y?1:-1,p=-f.y+g*5;if(!l(x,-p,.55)||(o.cyl(ce,p,3.27,x,.085,6.87),o.box(ce,p-g*.9,6.67,x,1.94,.11,.12),o.box(Je,p-g*1.81,6.57,x,.95,.18,.35),m||!l(x+8,f.y-g*11,6.6)))continue;m=!0,o.box(9868423,p+g*3,-.24,x+8,8,.31,14);const v=r0(f.y<=i.y?0:1);v.position.set(p+g*2,-.08,x+8),v.rotation.y=ge/2,n.add(v)}}const c=new Rh,h=Math.min(72,Math.round(39e3/t.tracks.reduce((f,m)=>f+m.end-m.start,0)));for(const f of t.tracks)for(let m=0;m<(f.end-f.start)*h;m++){const x=f.start+Ie()*(f.end-f.start),g=(m%2?1:-1)*(1.85+Ie()**1.6*5.7),p=-f.y+g;if(!s(x,-p,.27))continue;const v=(.22+.37*Ie()**2)*Math.min(1,Math.abs(g)-1.15);jp(c,p,x,v,m%14===0)}c.build(n,!0);const d=t.sites.map(f=>Tb(n,f,e));for(const f of t.switches){const m=e.net.nodes.filter(x=>x.id===f.id);for(const x of m){const g=ve(n,-x.rail.y,0,x.x),p=m.find(y=>y!==x);g.scale.set(Math.sign(p.rail.y-x.rail.y),1,x.dir);const v=Ey(g,bo/2,x.stub,f.id);if(v){let y=+e.s.points.includes(f.id),_=e.s.elapsed;d.push(()=>{const R=(e.s.elapsed-_)/.55,A=+e.s.points.includes(f.id)-y;y+=Math.max(-R,Math.min(R,A)),v(y),_=e.s.elapsed})}g.finish()}}for(const f of t.tracks){const m=e.net.nodes.filter(g=>g.rail===f);let x=f.start;for(const g of m.filter(p=>!p.stub).sort((p,v)=>p.x-v.x))gf(n,-f.y,x,g.x-(g.dir===1?0:17)),x=g.x+(g.dir===1?17:0);gf(n,-f.y,x,f.end);for(const g of[-1,1]){const p=g===1?f.end:f.start;m.some(v=>v.stub&&v.x===p)||(Eb(r,-f.y,p,g),p0(r,f.id,-f.y+3.77,p,"#124a59","#fff4cd"))}}for(const f of t.roads){const m=f.x!==f.x2,x=Math.hypot(f.x-f.x2,f.y-f.y2),g=ve(n,-(f.y+f.y2)/2,m?-.071:-.064,(f.x+f.x2)/2);m||(g.rotation.y=ge/2),g.box(7764601,0,-.16,0,7.4,.32,x);for(let p=-x/2+2;p<x/2-1;p+=5)g.box(Je,0,.008,p,.109,.01,2.26);for(const p of[-1,1])g.box(12564908,3.58*p,.011,0,.22,.088,x);g.finish()}const u=Fh(e);for(const f of u){if(f.kind!=="gate")continue;const m=f.side,x=ve(n,f.x,0,f.z);x.box(ce,0,.93,0,.16,2.04,.16),x.box(He,0,1.12,0,.32,.53,.35);for(const y of[-1,1])x.cyl(Re,0,1.12,y*.2,.098,.1,"z");dr(x,f.id,0,2.16,0,.91,.43);const g=ve(x),p=-m*1.78;for(const y of[.42,1.42]){g.box(yt,p,y,0,3.54,.16,.12);for(let _=0;_<4;_++)g.box(Je,-m*(.38+.87*_),y,0,.39,.162,.125)}for(const y of[-m*.18,-m*3.45])g.box(ce,y,.9,0,.099,1.08,.098);g.line(ce,ue(-m*.18,.5,0),ue(-m*3.45,1.34,0),.082),g.finish(),x.finish();const v=()=>e.s.openGates.includes(f.id)?m*ge/2:0;g.rotation.y=v(),d.push(()=>{g.rotation.y+=Math.max(-.103,Math.min(.103,v()-g.rotation.y))})}for(const f of e.net.crossings){const m=Ki(t,f).x;r.box(5460819,m,-.073,f.x,5.9,.108,7.7);for(let x=-3;x<=3;x++){const g=f.x+x*1.1;r.box(7368553,m,-.034,g,2*(Bt-.115),.056,1.085);for(const p of Fn)r.box(7433833,m+p*(Bt+1.111),-.034,g,2.12,.056,1.085),r.box(Re,m+p*(Bt-.08),-.031,g,.07,.032,1.1)}for(const x of Fn){const{rail:g,road:p,cabinet:v}=Nd(e,f,x),y=Ph(n,g.x,g.z,-x),_=$p(n,p.x,p.z,-x);Qp(n,v.x,v.z,f.id),r.box(Je,p.x-x*.58,-.056,f.x+x*1.76,.3,.013,3.26),d.push(()=>{const R=e.s.closed.includes(f.id);y(R),_(R,e.s.elapsed)})}}return r.finish(),o.finish(),()=>d.forEach(f=>f())}const Rb=ue(0,1,0);function Cb(n,e,t){const i=e.s,r=new rp,o=new En(51,1,.075,410),a=new Sp({canvas:n,antialias:!0}),s=Yp(r,a),l=Ab(r,e),c=t0(e.engine.id),h=Jp(c.m),d=[];for(const ae of Fn)Zs(c.m,ae,d,Bp);c.m.finish();const u=On(c.m,0,1.74,3.17,!1),f=Ch(r),m=Ch(r,!1),x=qp(r,o),g=new Map,p=i.stock.map(ae=>{const _e=ae.kind==="box"?n0(ae.id):null,N=ae.kind==="hopper"?s0(ae.id):null,O=ae.kind==="flat"?a0(ae.id):null,j=_e??N??O??(ae.kind==="diesel"?c:i0(ae.id)),oe=j.m;g.set(ae.id,oe),r.add(oe);const D=ae.kind==="diesel"?oe.getObjectByName("Hood coupling"):j.link,ie="handwheels"in j?j.handwheels:d;let le=!0;return C=>{var de;const $=w=>Ki(e.map,e.net.offset(ae,w,i.points)),{x:q,z:P,yaw:E}=Es(e,ae);oe.position.set(q,0,P),oe.rotation.y=E;for(const{axle:w,offset:b}of j.wheels){const V=$(b),J=V.x-oe.position.x,fe=V.z-oe.position.z;w.position.set(J*Math.cos(E)-fe*Math.sin(E),.46,fe*Math.cos(E)+J*Math.sin(E)),w.rotation.set((e.train.includes(ae.id)?i.travel:0)/.46,V.yaw-E,0,"YXZ")}const F=e.cut(ae.id),z=(w,b,V)=>{const J=w.rotation.x;w.rotation.x=le?b:J+ke(b-J,-C*V,C*V)};z(D,F.indexOf(ae.id)>0?ge/2:0,5);for(const w of ie)z(w,i.handbrakes.includes(ae.id)?0:7.78,10);le=!1;const H=((de=i.service)==null?void 0:de.car)===ae.id?i.service:null,re=H?Math.min(1,H.time,6-H.time):0;if(_e){_e.crates.visible=ae.loaded;const w=H?rt(e.map.sites,H.site).side:0;_e.door.position.z=w===1?-3.13*re:0,_e.otherDoor.position.z=w===-1?-3.13*re:0}if(N)for(const[w,b]of N.lids.entries())b.position.z=(w===0?1:-1)*(2.75-1.99*re);if(O){const w=i.history.some(b=>b.car===ae.id&&b.action==="load");O.logs.visible=ae.loaded&&!w,O.boards.visible=ae.loaded&&w}}}),v=new ResizeObserver(()=>{const ae=n.clientWidth,_e=n.clientHeight;!ae||!_e||(a.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/(ae*_e)))),a.setSize(ae,_e,!1),o.aspect=ae/_e,o.updateProjectionMatrix())});v.observe(n);const y=(ae,_e,N,O)=>{const j=g.get(ae.id);return ue(_e,N,O).applyQuaternion(j.quaternion).add(j.position)};let _=0,R=!1,A=1,I=30,k=.34,S=-2.33,M=ge,L=-.21,U=.69,X=.69;const Z=ue(0,0,0);let Y,Q=i.dir===1?ge:0,te=1;const ee=[];function xe(ae,_e){function N(D,ie){const le=D.end*sr(ut(D.car)),C=ie.end*sr(ut(ie.car)),$=e.net.pathDistance(D.car,ie.car,i.points)+C-le;if(Number.isFinite($)){const q=Math.ceil(Math.abs($)/3);for(let P=0;P<q;P++){const E=Ki(e.map,e.net.offset(D.car,le+$*P/q,i.points));ee.push(ue(E.x+D.side*2.39*Math.cos(E.yaw),0,E.z-D.side*2.39*Math.sin(E.yaw)))}}ee.push(y(ie.car,ie.side*2.39,0,C))}if(ae.side===_e.side){N(ae,_e);return}const O=[1,-1].map(D=>{const ie=e.unit(D>0?e.train.at(-1):e.train[0]),le=Math.abs(e.net.pathDistance(ae.car,ie,i.points))+Math.abs(e.net.pathDistance(ie,_e.car,i.points))+(e.limit(D).contact&&e.limit(D).distance<2?1e4:0);return{car:ie,end:D,score:le}}),{car:j,end:oe}=O.sort((D,ie)=>D.score-ie.score)[0];N(ae,{car:j,end:oe,side:ae.side});for(const D of[ae.side,_e.side])ee.push(y(j,D*2.39,0,oe*(ut(j)/2+1.3)));N({car:j,end:oe,side:_e.side},_e)}const me=(ae,_e)=>{const{id:N,end:O}=Ws(e),j=e.unit(N),oe=g.get(N),D=i.crew.flagman;if(D)return ee.length=0,Y=void 0,te=0,Z.set(D.x,0,D.z),f({pos:Z,side:i.side,end:O,visible:R||_!==2,elapsed:i.elapsed,yaw:D.yaw,walking:!t.driver&&t.moving,climb:0,facing:0}),j;const ie=O*sr(ut(j)),le=y(j,i.side*Gs,0,ie);if((Y==null?void 0:Y.car)!==j||Y.end!==O||Y.side!==i.side){const E={car:j,side:i.side,end:O===1?1:-1};Y?xe(Y,E):te===0&&Z.copy(y(j,i.side*2.39,0,ie)),Y=E}const C=ee[0];let $=!1;if(C){te=Math.max(0,te-ae*3);const E=Z.distanceTo(C);E<.07?ee.shift():te||($=!0,Z.lerp(C,Math.min(1,ae*3.6/E)))}else te=Math.min(1,te+ae*3),te===1?Z.copy(le):Z.lerp(le,Math.min(1,ae*8));const q=C?Math.atan2(Z.x-C.x,Z.z-C.z):oe.rotation.y,P=(i.dir>0?ge:0)-Q;return Q+=ke(P,-ae*5.9,ae*5.9),f({pos:Z,side:i.side,end:O,visible:R||_!==2,elapsed:i.elapsed,yaw:te?oe.rotation.y:q,walking:$,climb:te,facing:Q,sign:te===1&&e.train.includes(N)?_e:void 0,watch:!0}),j};function we(ae,_e,N){var ie;for(const le of p)le(ae);l();const O=t.walker,j=i.crew.driver;u.visible=(R||_!==1)&&!j,m({pos:j?ue(j.x,0,j.z):Z,side:-1,end:1,visible:!!j&&(R||_!==1),elapsed:i.elapsed,yaw:(j==null?void 0:j.yaw)??0,walking:t.driver&&t.moving,climb:0,facing:0}),u.rotation.y=i.dir===1?-ge/2:ge/2,h.update({...i,running:!0,air:1,starter:0,battery:!0,parked:i.handbrakes.includes(e.engine.id)}),c.lights(!0),c.hose.visible=e.train.at(-1)!==e.engine.id;const oe=me(ae,_e);let D=c.m.position;if(R){const{end:le}=Ws(e),C=((ie=i.crew.flagman)==null?void 0:ie.yaw)??g.get(oe.id).rotation.y,$=i.crew.flagman?0:i.side,q=i.crew.flagman?1:-le;D=Z;const P=ue($*.82,1.04,q*4.95).applyAxisAngle(Rb,C),E=Z.clone().setY(1.04+te*.89);o.position.copy(E).add(P),o.lookAt(E)}else if(_===0||_===3)_===0&&O?D=ue(O.x,0,O.z):_===3?D=g.get(oe.id).position:D=y(e.engine,0,0,e.train.length>1?e.train.indexOf(e.engine.id)<e.train.length/2?5:-5:0),o.position.set(Math.sin(S)*Math.cos(k)*I,Math.sin(k)*I,Math.cos(S)*Math.cos(k)*I).add(D),o.lookAt(D.x,1.48,D.z);else if(O)D=o.position.set(O.x,1.69,O.z),o.rotation.set(O.pitch,O.yaw,0,"YXZ");else if(_===1){X+=(U-X)*(1-Math.exp(-10*ae));const le=ke((Math.abs(X)-.77)/1.24,0,1);for(const[C,$]of c.panes.entries())$.position.y=3.201-ke((C?1:-1)*X-.9,0,1)*1.15;o.position.copy(y(e.engine,X,3.49-.29*le,3.087+le*.29)),o.rotation.set(L,c.m.rotation.y+M,0,"YXZ")}else D=Z,o.position.copy(Z).setY(1.69+.573*te),o.rotation.set(L,g.get(oe.id).rotation.y+M,0,"YXZ");o.fov=R?38*A/ke(o.aspect,.65,1):_===1||_===2?68:48,o.updateProjectionMatrix(),x(!R&&N&&N.distance>2.1?ue(N.x,0,N.z):void 0,(N==null?void 0:N.kind)==="gate"?2.04:(N==null?void 0:N.kind)==="road"||(N==null?void 0:N.kind)==="point"?1.62:1.32),s(D.x,D.z),a.render(r,o)}let De,Pe;return n.onpointerdown=ae=>{n.setPointerCapture(ae.pointerId),De={x:ae.clientX,y:ae.clientY,moved:!1}},n.onpointermove=ae=>{if(!De||R)return;const _e=ae.clientX-De.x,N=ae.clientY-De.y;if(!(!De.moved&&Math.hypot(_e,N)<3))if(De={x:ae.clientX,y:ae.clientY,moved:!0},_===1||_===2){if(t.walker)return t.steer(-_e*.005,-N*.005);M-=_e*.005,L=ke(L-N*.005,-1.38,1.2)}else S-=_e*.006,k=ke(k+N*.006,.095,1.56)},n.onpointerup=ae=>{if(!R&&_===1&&!t.walker&&De&&!De.moved){const _e=new vp,N=n.getBoundingClientRect();_e.setFromCamera(new Te((ae.clientX-N.left)*2/N.width-1,1-(ae.clientY-N.top)*2/N.height),o);const O=_e.intersectObjects(h.targets,!1)[0],j=O&&h.keys.get(O.object);j&&(Pe==null||Pe(j))}De=void 0},n.onwheel=ae=>{if(ae.preventDefault(),R){A=ke(A*Math.exp(ae.deltaY*.0015),.61,1.92);return}I=ke(I*Math.exp(ae.deltaY*.0015),5,135)},{view:we,setLever(ae){Pe=ae},camera(ae){R=!1,(ae===1||ae===2)&&t.select(ae===1?"driver":"flagman"),_=ae,M=i.dir>0?ge:0,L=-.18,ae===3&&(I=13,k=.28,S=i.side*1.31),ae===0&&(I=t.walker?8:30,k=.34,S=-2.33)},get mode(){return _},get watching(){return R},watchFlag(){return R=!R,A=1,R},dismount(){const ae=ee.length?te&&Z.distanceTo(ee[0])<1.5?ee[0]:Z:void 0;return t.dismount(Math.abs(U)>1&&U>0?1:-1,ae)},get walking(){return!i.crew.flagman&&(!!ee.length||te<1)},window(ae){if(_!==1)return;const _e=ae*(Math.cos(M)<0?-1:1);U=ae===0||U*_e<-1?.69:_e*2.02},flip(){if(t.walker)return t.steer(ge,0);M+=ge,L=-.18},dispose(){v.disconnect(),r.traverse(ae=>{var _e;if(ae instanceof ed&&ae.dispose(),ae instanceof Dt){ae.geometry.dispose();for(const N of[ae.material].flat())(_e=N.map)==null||_e.dispose(),N.dispose()}}),a.dispose()}}}const Pf=["External","Driver","Flagman","Wagon"];function Pb(n,e,t,i){const r=n.tasks[e],o=d0(n,e);let a;try{a=new Sb(n,r,t)}catch{return Cr("Unreadable shift","<p>The saved progress could not be loaded. Start again from the task positions?</p>","Restart",()=>{localStorage.removeItem(o),_t("launch").querySelector("button").click()}),!1}const s=new yb(a),l=new Set,c=a.s,h=document.createElement("div");h.id="openShift",h.innerHTML='<div class="yardTop">'+qe("exit","‹ Editor")+'<div class="name"><small>'+St(n.name)+"</small><strong>"+St(r.name)+'</strong></div><span class="stretch"></span>'+qe("order","Order · O")+qe("map","Plan · M")+qe("crew","Crew")+qe("mute","Sound")+qe("help","?","mini","Controls (H)")+qe("pause","Ⅱ","mini","Pause")+'</div><div class="workbench"><section id="driving"><div id="stage"><canvas aria-label="Open shift. Drag to look around." id="custom"></canvas><div id="cameraButtons">'+Pf.map((N,O)=>qe("cam:"+O,N)).join("")+qe("zoom","Flagman zoom · V","","Watch the flagman (V)")+'</div><div id="status" role="status" hidden></div><div id="readout"></div><div id="throttle">'+qe("reverse","X · →")+qe("down","−","mini","Reduce power")+qe("up","+","mini","Increase power")+qe("less","[","mini","Reduce brake")+qe("stop","Brake","stopKey","Space")+qe("more","]","mini","Increase brake")+'</div><div id="footPad"><span>WASD · Walk<br>Shift · Run</span>'+["A","W","S","D"].map(N=>'<button data-walk="Key'+N+'" aria-label="Walk '+N+'">'+N+"</button>").join("")+'</div></div><div id="actions"></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="'+lb(n)+'"></svg><span id="planNote"></span></div></section><aside id="crewPanel"><div id="flag"></div><div id="team"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>',document.body.append(h);const d=_t("custom");let u;try{u=Cb(d,a,s)}catch(N){throw h.remove(),N}const f=new l0,m=new AbortController,x=m.signal;let g=performance.now(),p=0,v=0,y=0,_=0,R=0;const A=N=>h.querySelector('[data-act="'+N+'"]'),I=N=>{if(!N)return;const O=_t("status");O.hidden=!1,O.textContent=N,R=performance.now()+2800};function k(){try{c.finished?localStorage.removeItem(o):localStorage.setItem(o,JSON.stringify(c))}catch{I("Browser storage full. This shift could not be saved.")}v=c.elapsed+2}function S(){k(),m.abort(),cancelAnimationFrame(_),f.close(),u.dispose(),h.remove(),i()}function M(){k(),Cr("Shift paused","<p>"+St(r.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+' s</p><div class="controls">'+qe("restart","Restart shift","remove")+qe("exit","Return to editor","pale")+"</div>","Resume");const N=document.querySelector("dialog[open]");N.querySelector('[data-act="exit"]').onclick=()=>{N.close(),S()},N.querySelector('[data-act="restart"]').onclick=()=>{N.close(),Cr("Restart shift?","<p>Clear progress for this task and restore its starting positions?</p>","Restart",()=>{c.finished=!0,S(),_t("launch").querySelector("button").click()})}}function L(){const N=r.goals.map(O=>{const j=a.progress(O),oe=(D,ie)=>'<div class="criterion '+(ie?"met":"")+'">'+(ie?"✓":"○")+" &nbsp;"+St(D)+"</div>";return"<h3>"+O.car+" · "+lc[a.unit(O.car).kind]+"</h3>"+O.work.map((D,ie)=>oe((D.action==="load"?"Load":"Unload")+" at "+D.site,ie<j.count)).join("")+(O.rail?oe("Finish on "+O.rail+(O.x!==void 0?" at "+dn(O.x):""),j.place):"")+(O.loaded!==void 0?oe(O.loaded?"Loaded":"Empty",j.load):"")+(O.group?oe("Coupled group "+O.group,j.grouped):"")+(a.unit(O.car).kind!=="diesel"?oe("Detached and secured",j.detached):"")}).join("");Cr(r.name,"<p>"+St(n.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+" s · "+c.penalty+' penalty points</p><svg class="orderPlan" viewBox="'+cb(n)+'">'+Uh(n,r,"",c.command.car,a)+"</svg>"+(N?"<p>Finish stopped with the road open. Work in any order across wagons.</p>"+N:"<p>No fixed goals. Use E at the handwheels and couplings on foot.</p>")+(c.history.length?"<h3>Completed work</h3>"+c.history.map(O=>"<div>"+O.car+" · "+O.action+" · "+O.site+"</div>").join(""):""))}function U(N){l.clear(),u.camera(N),X()}function X(){const N=A("zoom");h.classList.toggle("watchFlag",u.watching),N.classList.toggle("active",u.watching),N.setAttribute("aria-pressed",String(u.watching)),Pf.forEach((O,j)=>A("cam:"+j).classList.toggle("active",!u.watching&&j===u.mode))}function Z(){_t("live").innerHTML=Uh(n,r,"",c.command.car,a),y=c.elapsed+.13}function Y(N,O){const j=_t(N);j.dataset.mark!==O&&(j.innerHTML=O,j.dataset.mark=O)}function Q(N=c.command.car,O=c.command.target+":"+c.command.id){const j=a.train.map(le=>[le,le]),oe=a.unit(N),D=[...n.sites.filter(le=>Xo[le.kind]===oe.kind).map(le=>["site:"+le.id,le.id+" · "+Lo[le.kind]]),["couple:","Buffer contact"],...n.tracks.map(le=>["track:"+le.id,"Spot on "+le.id]),...n.switches.filter(le=>!a.net.links.includes(le.id)).map(le=>["clear:"+le.id,"Clear "+le.id])];D.some(le=>le[0]===O)||(O=D[0][0]);let ie="";if(O.startsWith("track:")){const le=rt(n.tracks,O.slice(6));ie=Er("place","Centre on "+le.id+" (m)",c.command.target==="track"&&c.command.id===le.id?c.command.x:Math.round((le.start+le.end)/2),"number")}_t("team").innerHTML="<h3>Flagman</h3>"+Ui(Zt("car","Vehicle",j,N),Zt("target","Move to",D,O))+ie+'<div class="controls">'+qe("send","Send flagman","pale")+qe("side","Other side","pale","Change side at rest (U)")+"</div>"}const te=N=>h.querySelector('[data-field="'+N+'"]').value;h.onchange=N=>{const O=N.target.dataset.field;(O==="car"||O==="target")&&Q(te("car"),te("target"))};const ee=N=>{if(a.free)return a.free;if(N.target==="track"){const O=rt(n.tracks,N.id);if(!Number.isFinite(N.x)||N.x<O.start||N.x>O.end)return"Enter a position between "+O.start+" and "+O.end+" m."}return c.crew.flagman?"Board a step before sending the flagman.":(delete c.crew.perch,c.command=N,Q(),"Flagman · "+a.guidance().label)};function xe(N,O){const{primary:j,board:oe,target:D}=O,ie=s.walker;h.classList.toggle("onFoot",!!ie),h.classList.toggle("aiming",!!O.multiple&&!u.watching&&(u.mode===1||u.mode===2));const le=qe("swap","T · "+(s.driver?"Flagman":"Driver"),"swap"),C="<strong>"+s.role+"</strong>";if(ie){const $=D&&(D.kind==="joint"||D.kind==="brake")?" "+D.kind:"",q=D?qe("face","Q · Face "+D.id+$+" · "+Math.ceil(D.distance)+" m","face","Face "+D.id+$):qe("return","Find train","face");Y("actions",C+le+'<div class="options">'+(j?qe("use","E · "+j.label,"gold"):D?'<span class="toward">'+St(D.label)+"</span>":"")+(oe&&oe!==j?qe("board","G · "+oe.label):"")+"</div>"+q)}else{const[$,q]=N.stop.split(" "),P=a.held(a.train),E=$==="Road"||$==="Gate",F=P?"Handbrake on "+P:c.crew.driver?"Driver on foot":!c.v&&E?qe(($==="Road"?"road:":"gate:")+q,q+($==="Road"?" · Hold road":" · Open gate"),"gold"):!c.v&&N.contact&&N.distance<=.02?"Climb down to couple "+N.contact:"";Y("actions",C+le+(c.v?"":qe("use","E · Climb down"))+'<span class="stretch"></span>'+F)}}function me(N=s.choices()){const O=a.guidance(),j=c.service,oe=O.ahead;xe(oe,N);const D=c.crew.flagman?"On foot":a.train.includes(Ws(a).id)?u.walking?"Walking":O.flag==="stop"?"Stop":O.flag==="slow"?"Slow":"Approach":"Off train",ie=j?j.car+" · "+j.action+" · "+Math.ceil(6-j.time)+" s":O.label,le=O.blocked?dn(O.distance):(O.delta<-.05?"← ":O.delta>.05?"→ ":"")+dn(Math.abs(O.delta)),C=O.point?"Stop short · "+O.reason:O.reason||"Limit · "+oe.stop+" · "+dn(oe.distance);Y("flag",'<div class="reading"><b>⚑ '+D+"</b><span>"+St(le)+"</span></div><strong>"+St(ie)+"</strong><div>"+St(C)+"</div>"),Y("readout",'<div class="speed">'+(Math.abs(c.v)*3.6).toFixed(1)+" <span>km/h</span></div><div><small>Power "+c.power+'</small><i><em style="width:'+c.power*20+'%"></em></i></div><div><small>Cylinder '+Math.round(c.pressure*100)+'%</small><i><em style="background:#f78756;width:'+c.pressure*100+'%"></em></i></div>'),A("reverse").textContent="X · "+(c.dir===1?"REV →":"← FWD"),A("stop").textContent="Brake "+Math.round(c.brake*100)+"%",Y("controls","<h3>Route"+(s.walker?" · Mark a control":"")+'</h3><div class="routes">'+n.switches.filter(F=>!a.net.links.includes(F.id)).map(F=>{const z=c.points.includes(F.id),H=a.net.occupied(F,c.stock);return qe("point:"+F.id,"<b>"+F.id+"</b> "+(z?"↗ "+F.to:"┃ "+F.from)+(H?" · "+H.id:""),z?"lined":"",H?"Locked by "+H.id:"Switch "+F.from+" / "+F.to)}).join("")+(n.gates??[]).map(F=>qe("gate:"+F.id,F.id+(c.openGates.includes(F.id)?" · Close gate":" · Open gate"),c.openGates.includes(F.id)?"lined":"")).join("")+[...new Set(a.net.crossings.map(F=>F.id))].map(F=>qe("road:"+F,F+(c.closed.includes(F)?" · Open road":" · Hold road"),c.closed.includes(F)?"lined":"")).join("")+"</div>");const $=F=>'<div class="cut">'+F.map((z,H)=>(H>0&&s.walker?qe("markJoint:"+F[H-1],"↔","joint","Mark joint "+F[H-1]+" / "+z):"")+'<button data-act="watch:'+z+'" title="'+(a.unit(z).loaded?"Loaded":"Empty")+(c.handbrakes.includes(z)?" · Handbrake on":"")+'" class="chip" style="background:'+Ud[a.unit(z).kind]+'">'+z+(a.unit(z).loaded?" •":"")+(c.handbrakes.includes(z)?" · Brake":"")+"</button>").join("")+"</div>",q=c.cuts.filter(F=>F!==a.train),P=s.walker?[1,-1]:[];Y("stock",(s.walker?"<h3>Mark a brake or joint</h3>"+qe("return",s.driver?"Find cab ladder":"Find step","pale"):"<h3>Consist</h3>")+$(a.train)+P.map(F=>{const z=a.limit(F);return z.contact&&z.distance<=.02?qe("markJoint:"+(F===1?a.train.at(-1):z.contact),"Find joint · "+z.contact,"gold"):""}).join("")+(q.length?"<h3>Secured</h3>"+q.map($).join(""):"")),Y("ops",j?"<p>"+St(ie)+"</p>":a.available().map((F,z)=>qe("service:"+z,(F.action==="load"?"Load ":"Unload ")+F.car+" at "+F.site+(z===0?" · R":""),"gold")).join(""));const E=r.goals.filter(F=>a.progress(F).done).length;Y("record",a.complete?qe("finish","Finish shift","gold"):qe("order",r.goals.length?E+" / "+r.goals.length+" goals · View order":"Free shunt · View record","pale")+(E&&E===r.goals.length&&c.closed.length?"<p>Reopen the road to finish.</p>":""))}function we(N){const O=c.cuts.length,j=c.crew.active==="flagman",oe=s.walker?s.use(N):u.dismount();if(!c.v){s.walker||l.clear();const D=j?2:1;(u.watching||u.mode!==D)&&U(D)}return c.cuts.length!==O&&Q(),oe}function De(N){f.start();const[O,j]=N.split(":");let oe="";switch(O){case"exit":S();return;case"pause":M();return;case"mute":f.muted=!f.muted,A("mute").textContent=f.muted?"Muted":"Sound";break;case"order":L();return;case"help":case"rules":u0(O==="rules",!!s.walker);return;case"zoom":u.watchFlag(),X();break;case"crew":h.classList.toggle("noCrew");break;case"map":h.classList.toggle("noMap");break;case"cam":U(Number(j));break;case"swap":U(s.driver?2:1);break;case"use":case"board":oe=we(O==="board"?"board":"primary");break;case"hand":!s.walker&&s.driver&&(oe=a.handbrake(a.engine.id));break;case"return":{const D=s.returnTo();oe=s.aim(D.kind,D.id);break}case"face":s.walker&&((u.watching||u.mode!==1&&u.mode!==2)&&U(s.driver?1:2),s.face());break;case"view":U(s.walker?u.mode===0?s.driver?1:2:0:(u.mode+1)%4);break;case"turn":u.flip();break;case"window":u.window(Number(j));break;case"side":a.free?oe=a.free:c.crew.flagman?oe="Walk around the train to change sides.":c.side=c.side===1?-1:1;break;case"point":oe=s.walker?s.aim("point",j):a.points(j);break;case"road":oe=s.walker?s.aim("road",j):a.road(j);break;case"gate":oe=s.walker?s.aim("gate",j):a.gate(j);break;case"watch":if(s.walker){oe=s.aim("brake",j);break}if(a.train.includes(j))Q(j),h.classList.remove("noCrew"),_t("crewPanel").scrollTop=0,oe="Choose a move for "+j;else{const D=a.unit(j),ie=$s(n,D);oe=j+" · "+D.rail+" · "+dn(ie.x)+(D.loaded?" · Loaded":" · Empty")}break;case"send":{const[D,ie]=te("target").split(":");oe=ee({car:te("car"),target:D,id:ie,x:D==="track"?Number(te("place")):void 0});break}case"markJoint":s.walker&&(oe=s.aim("joint",j));break;case"service":oe=a.start(a.available()[Number(j||0)]);break;case"up":oe=u.walking?"Wait for the flagman to board.":a.throttle(1);break;case"down":oe=a.throttle(-1);break;case"stop":a.brake();break;case"less":case"more":a.brake(ke(Math.round(c.brake*5)+(O==="more"?1:-1),0,5)/5);break;case"reverse":oe=a.reverse();break;case"finish":if(!a.complete)break;c.finished=!0,k(),Cr("Shift complete","<p>"+St(r.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+" s</p><p>"+c.history.length+" operations · "+c.penalty+" penalty points · Score "+Math.max(0,100-c.penalty)+"/100</p>","Return to editor"),document.querySelector("dialog[open]").addEventListener("close",S,{once:!0});return}oe&&I(oe),me(),Z()}u.setLever(N=>{if(N==="Horn"){f.start(),f.tone(220,.5);return}const O={Brake:"stop",Power:"up",Reverser:"reverse",Order:"order",Radio:"service",Handbrake:"hand"}[N];O&&De(O)});const Pe=h.querySelector("#live");function ae(N){var D;const O=(D=N.target.closest("[data-piece]"))==null?void 0:D.dataset.piece,j=n.tracks.find(ie=>ie.id===O);if(!j)return;const oe=new DOMPoint(N.clientX,N.clientY).matrixTransform(Pe.getScreenCTM().inverse());return{rail:j.id,x:ke(Math.round(oe.x),j.start,j.end)}}Pe.onpointerdown=()=>{y=c.elapsed+.5},Pe.onpointermove=N=>{const O=ae(N);_t("planNote").textContent=O?te("car")+" → "+O.rail+" · "+dn(O.x):""},Pe.onpointerleave=()=>{_t("planNote").textContent=""},h.onclick=N=>{var ie,le,C,$;const O=N.target,j=(ie=O.closest("[data-act]"))==null?void 0:ie.dataset.act;if(j){De(j);return}const oe=(le=O.closest("[data-piece]"))==null?void 0:le.dataset.piece,D=(C=O.closest("[data-unit]"))==null?void 0:C.dataset.unit;if(D)De("watch:"+D);else if(oe){if(n.switches.some(q=>q.id===oe))De("point:"+oe);else if(($=n.gates)!=null&&$.some(q=>q.id===oe))De("gate:"+oe);else if(a.net.crossings.some(q=>q.id===oe))De("road:"+oe);else if(n.tracks.some(q=>q.id===oe)){const q=ae(N);q&&I(ee({car:te("car"),target:"track",id:q.rail,x:q.x}))}else if(n.sites.some(q=>q.id===oe)){const q=rt(n.sites,oe),P=[te("car"),...a.train].find(E=>a.unit(E).kind===Xo[q.kind]);P?(Q(P,"site:"+q.id),De("send")):I("No compatible wagon in the consist.")}}},window.addEventListener("keydown",N=>{if(!(document.querySelector("dialog[open]")||/INPUT|SELECT/.test(N.target.tagName)||N.altKey||N.metaKey||N.ctrlKey)){if(s.walker&&/^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(N.code)){N.preventDefault(),N.repeat||l.add(N.code);return}Nh[N.code]&&(N.preventDefault(),N.repeat||De(Nh[N.code]))}},{signal:x}),window.addEventListener("keyup",N=>l.delete(N.code),{signal:x});for(const N of h.querySelectorAll("[data-walk]"))N.onpointerdown=O=>{N.setPointerCapture(O.pointerId),l.add(N.dataset.walk)},N.onlostpointercapture=()=>l.delete(N.dataset.walk);window.addEventListener("pagehide",k,{signal:x}),window.addEventListener("blur",()=>{l.clear(),(c.power||c.v)&&!document.querySelector("dialog[open]")&&M()},{signal:x});function _e(N){const O=!!document.querySelector("dialog[open]"),j=ke((N-g)/1e3,0,.1);if(g=N,O&&l.clear(),!O){if(s.walker){const D=(ie,le)=>+l.has(ie)-+l.has(le);s.steer(D("ArrowLeft","ArrowRight")*j*2.2,D("ArrowUp","ArrowDown")*j*1.65),s.walk(j,D("KeyW","KeyS"),D("KeyD","KeyA"),l.has("ShiftLeft")||l.has("ShiftRight"))}for(p+=j;p>=kt;)a.tick(),p-=kt;const oe=s.choices();u.view(j,a.guidance().flag,oe.target),a.message&&(I(a.message),a.message=""),N>R&&(_t("status").hidden=!0),y<c.elapsed&&Z(),me(oe),v<=c.elapsed&&k()}f.update({...c,running:!0,starter:0},O),_=requestAnimationFrame(_e)}return Q(),U(s.walker||!s.driver?s.driver?1:2:0),Z(),me(),_=requestAnimationFrame(_e),t&&(u.view(0,a.guidance().flag,s.choices().target),M()),!0}const kf={select:["Select","M5 3l14 11-6 1 4 6-3 1-4-6-4 4z"],track:["Track","M2 8h20M2 16h20M5 5v14M12 5v14M19 5v14"],switch:["Switch","M2 17h20M2 17C14 17 12 6 22 6M5 14v6M16 14v6M15 5l4 6"],road:["Road","M2 6h20M2 18h20M2 12h4m4 0h4m4 0h4"],gate:["Gate","M3 5v15M21 5v15M3 8h18v9H3M3 17l9-9 9 9"],platform:["Platform","M3 6h18v3H3zM6 9v8m12-8v8M2 17h20v3H2z"],industry:["Industry","M2 20V9l6 4V9l6 4V9l3 2V4h3l2 16zM6 16h2m3 0h2m3 0h2"],car:["Vehicle","M2 5h20v11H2zM8 6v10M16 6v10M4 16v3h3v-3m10 0v3h3v-3"]},Lf={select:"Click to edit. Drag a site, gate or vehicle to move it. Drag empty space to pan.",track:"Pick two ends on one row. Extend a track by drawing from its end.",switch:"Click a track to branch off. A second track one row away connects automatically.",road:"Pick two ends. Roads snap to a grid or an existing road. Cross a straight track to add a crossing.",gate:"Click a straight track to add a manual gate. It starts closed.",platform:"Click a track to attach a 34 m platform.",industry:"Choose a function, then click its loading point on a track.",car:"Click a track for the vehicle centre. Click near a buffer to snap onto that cut."},ka=n=>Object.entries(n),Df=[["-1","Above"],["1","Below"]],kb=n=>Math.round(n*10)/10,m0=()=>dc(JSON.stringify(ob));function Lb(){try{const n=localStorage.getItem(ws);if(n)return dc(n)}catch{}return m0()}function Db(){document.title="Industry · Yard editor";let n=Lb(),e=0;try{e=ke(Number(localStorage.getItem(ws+"/index"))||0,0,n.tasks.length-1)}catch{}let t="select",i="",r="",o,a="layout",s=1,l=1,c=74,h="grain",d="hopper",u=uc(n),f=1;const m=[],x=[],g=()=>n.tasks[e],p=()=>{i=r="",t="select",o=void 0},v=document.createElement("div");document.body.append(v),v.id="editor",v.innerHTML='<div class="yardTop">'+qe("home","‹ Jobs")+'<span class="brand">'+pb+'Yard editor</span><input aria-label="Yard name" maxlength="60" data-field="name" id="yardName"><span class="stretch"></span>'+qe("new","New")+qe("example","Example")+qe("import","Open JSON")+qe("export","Save JSON")+qe("help","?","mini","Editor help (H)")+'<input id="upload" type="file" accept="application/json,.json" hidden></div><div class="workbench"><section id="drawing"><div id="toolbar">'+Object.entries(kf).map(([P,[E,F]])=>'<button data-act="tool:'+P+'"><svg viewBox="0 0 24 24"><path d="'+F+'"/></svg>'+E+"</button>").join("")+'<span class="stretch"></span>'+qe("undo","↶","mini","Undo")+qe("redo","↷","mini","Redo")+'</div><div id="sheet"><svg id="map" aria-label="Yard plan"><defs><pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6V0H6" stroke="#bccdc1" stroke-width=".17" fill="none"/></pattern><pattern id="rows" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18" stroke="#9caea1" stroke-width=".4"/></pattern></defs><rect x="-4000" y="-3000" width="8000" height="6000" fill="url(#grid)"/><rect x="-4000" y="-2988" width="8000" height="6000" fill="url(#rows)"/><g id="art"></g><g id="ghost" pointer-events="none" opacity=".7"></g></svg><div class="mapTools">'+qe("out","−","mini","Zoom out")+qe("fit","Fit")+qe("in","+","mini","Zoom in")+'</div><div id="mapNote" hidden></div><div id="ruler"></div></div><div id="strip"><span id="hint"></span><span id="coords"></span></div></section><aside><div class="tabs">'+qe("layout","Layout")+qe("tasks","Tasks")+'</div><div id="inspector"></div><div id="launch"></div></aside></div>';const y=v.querySelector("#map"),_=(P="")=>{_t("mapNote").textContent=P,_t("mapNote").hidden=!P},R=()=>{const P=y.clientWidth/Math.max(y.clientHeight,1),E=Math.max(u.w,u.h*P)/f,F=E/P;y.setAttribute("viewBox",[u.x-E/2,u.y-F/2,E,F].join(" "));const z=[1,2,5,10,20,50,100,200,500].find(H=>H*y.clientWidth/E>=56)??500;_t("ruler").style.width=z*y.clientWidth/E+"px",_t("ruler").textContent=z+" m"};new ResizeObserver(R).observe(y);const I=()=>{u=uc(n),f=1,R()},k=()=>JSON.stringify({m:n,n:e});function S(){try{localStorage.setItem(ws,vl(n)),localStorage.setItem(ws+"/index",String(e))}catch{_("Browser storage unavailable. Use Save JSON to keep changes.")}}function M(P){const E=JSON.parse(P);n=E.m,e=E.n,p(),I(),S(),ae()}function L(P){const E=k();_();try{P(),n=dc(vl(n))}catch(F){const z=JSON.parse(E);n=z.m,e=z.n,p(),ae(),_(F.message);return}k()!==E&&(m.push(E),m.length>70&&m.shift(),x.length=0,S()),ae()}function U(P){L(()=>{n=P,e=0,a="layout",p()}),I()}const X=()=>n.tracks.map(P=>[P.id,P.id]),Z=(P,E,F)=>Er(P,E,F,"number");function Y(){const P=()=>Zt("side","Side",Df,String(s));switch(t){case"switch":return Ui(Zt("dir","Branches",[["1","Right →"],["-1","← Left"]],String(l)),P())+Z("length","New siding length (m)",c)+"<p>The curve runs 59 m. Allow 6 m behind the points. Extend either end in Select.</p>";case"platform":return P();case"industry":return Zt("facility","Site",ka(Lo).filter(E=>E[0]!=="platform"),h)+P();case"car":return Zt("kind","Vehicle",ka(lc),d)+"<p>Touching buffers couple at the start. Use Tasks to edit loads and destinations.</p>";default:return""}}function Q(P){return Ui(Zt("rail","Track",X(),P.rail),Z("x","Centre (m)",P.x))}function te(){const P=rt(ui(n),i);let E=Er("id","ID",P.id);return"start"in P?E+=Ui(Z("start","Left end (m)",P.start),Z("end","Right end (m)",P.end))+Z("y","Row (m)",P.y)+"<p>"+dn(P.end-P.start)+" · "+Math.floor((P.end-P.start)/12.4)+" wagon lengths before clearances</p>":"at"in P?E+=Ui(Zt("from","From",X(),P.from),Zt("to","To",X(),P.to))+Z("at","First toe (m)",P.at)+Zt("dir","Direction",[["1","Right"],["-1","Left"]],String(P.dir))+"<p>Second toe at "+dn(P.at+P.dir*ko)+". Both ends use the same control.</p>":"side"in P?E+=Zt("kind","Function",ka(Lo),P.kind)+Q(P)+Zt("side","Side",Df,String(P.side)):"rail"in P?E+=Q(P):E+=Ui(Z("x","From X",P.x),Z("y","From Y",P.y))+Ui(Z("x2","To X",P.x2),Z("y2","To Y",P.y2)),E+qe("remove","Delete "+St(P.id),"remove")}const ee=P=>n.sites.filter(E=>Xo[E.kind]===P.kind);function xe(P,E){let F=Ui(Er("unit","Vehicle ID",P.id),Zt("vehicle","Type",ka(lc),P.kind))+Q(P);const z=[["0","Empty"],["1","Loaded"]];if(P.kind!=="diesel"&&(F+=Zt("loaded","Start load",z,P.loaded?"1":"0")),F+="<hr><h3>Work at industries</h3>",P.kind!=="diesel"){const H=ee(P);for(const[re,de]of((E==null?void 0:E.work)??[]).entries()){const w=rt(n.sites,de.site);F+='<div class="op">'+Zt("action:"+re,"Operation",hc(w).map(b=>[b,b]),de.action)+Zt("site:"+re,"At",H.map(b=>[b.id,b.id]),de.site)+qe("drop:"+re,"×","mini","Remove operation")+"</div>"}F+=H.length?qe("work","+ Add operation","pale"):"<p>Add a compatible industry on the plan.</p>"}else F+="<p>The diesel can have a parking position.</p>";return F+="<h3>Final state</h3>"+Zt("goalRail","Destination",[["","Any track"],...X()],(E==null?void 0:E.rail)??""),E!=null&&E.rail&&(F+=Er("goalX","Centre (m) · blank for anywhere",E.x??"","number")),P.kind!=="diesel"&&(F+=Ui(Zt("goalLoad","End load",[["","Either"],...z],(E==null?void 0:E.loaded)===void 0?"":String(+E.loaded)),Er("group","Coupled group",(E==null?void 0:E.group)??""))+"<p>Use the same group ID to require wagons coupled together in any order. Goal wagons finish detached from the diesel.</p>"),F+(E?qe("resetGoal","Clear goal","pale"):"")+qe("removeUnit","Remove "+St(P.id),"remove")}function me(){const P=g(),E=Zt("index","Active task",n.tasks.map((F,z)=>[String(z),F.name]),String(e));return a==="layout"?E:E+'<div class="controls">'+qe("addTask","+ New")+qe("copy","Duplicate")+(n.tasks.length>1?qe("delTask","Delete","remove"):"")+"</div>"+Er("taskName","Task name",P.name)}const we=(P,E,F,z="")=>'<button class="item" data-act="'+P+'"><strong>'+(z?'<i style="background:'+z+'"></i>':"")+St(E)+"</strong><span>"+St(F)+"</span></button>";function De(){var P;return t!=="select"?"<h2>"+kf[t][0]+"</h2><p>"+Lf[t]+"</p>"+Y()+qe("cancel","Done","pale"):i||r?qe("cancel","‹ "+(r?"Vehicles":"Layout"),"back")+"<h2>"+St(i||r)+"</h2>"+(i?te():xe(rt(g().stock,r),g().goals.find(E=>E.car===r))):a==="tasks"?me()+"<h3>Initial positions and goals</h3>"+g().stock.map(E=>{const F=g().goals.find(z=>z.car===E.id);return we("unit:"+E.id,E.id,[E.rail+" · "+dn(E.x),...(F==null?void 0:F.work.map(z=>z.action+" "+z.site))??[],F==null?void 0:F.rail].filter(Boolean).join(" → "),Ud[E.kind])}).join("")+qe("tool:car","+ Place vehicle","pale")+"<p>Select a vehicle to set its starting load, work and final state. Leave goals empty for free shunting.</p>":me()+"<h3>Tracks</h3>"+n.tracks.map(E=>we("piece:"+E.id,E.id,dn(E.end-E.start))).join("")+(n.tracks.length?"":qe("tool:track","+ Draw track","pale"))+"<h3>Switches</h3>"+n.switches.map(E=>we("piece:"+E.id,E.id,E.from+" → "+E.to)).join("")+((P=n.gates)!=null&&P.length?"<h3>Gates</h3>"+n.gates.map(E=>we("piece:"+E.id,E.id,E.rail+" · "+dn(E.x))).join(""):"")+"<h3>Sites</h3>"+n.sites.map(E=>we("piece:"+E.id,E.id,Lo[E.kind]+" · "+E.rail)).join("")+"<h3>Roads</h3>"+n.roads.map(E=>we("piece:"+E.id,E.id,dn(Math.hypot(E.x2-E.x,E.y2-E.y)))).join("")}function Pe(){try{return localStorage.getItem(d0(n,e))??""}catch{return""}}function ae(){_t("ghost").replaceChildren(),_t("yardName").value=n.name,_t("art").innerHTML=Uh(n,g(),i,r),_t("hint").textContent=o?"Pick the second end. Esc cancels.":Lf[t];for(const E of v.querySelectorAll("#toolbar button,.tabs button"))E.classList.toggle("active",E.dataset.act===a||E.dataset.act==="tool:"+t),E.dataset.act==="undo"&&(E.disabled=!m.length),E.dataset.act==="redo"&&(E.disabled=!x.length);y.style.cursor=t==="select"?"grab":"crosshair",_t("inspector").innerHTML=De();const P=wf(n,g());_t("launch").innerHTML=(P.length?'<p class="error">'+P.slice(0,2).map(St).join("<br>")+"</p>":"<small>"+St(g().name)+"</small>")+'<button class="gold" data-act="run" '+(P.length?"disabled":"")+">"+(Pe()?"Resume shift":g().goals.length?"Start shift":"Free shunt")+"  →</button>"}function _e(P="",E=""){p(),i=P,r=E,a=E?"tasks":"layout",_t("inspector").scrollTop=0}function N(P,E){rt(ui(n),P).id=E;for(const F of n.switches)F.from===P&&(F.from=E),F.to===P&&(F.to=E);for(const F of[...n.sites,...n.gates??[]])F.rail===P&&(F.rail=E);for(const F of n.tasks){for(const z of F.stock)z.rail===P&&(z.rail=E);for(const z of F.goals){z.rail===P&&(z.rail=E);for(const H of z.work)H.site===P&&(H.site=E)}}i=E}function O(P){let E=P.goals.find(F=>F.car===r);return E||(E={car:r,work:[]},P.goals.push(E)),E}v.onchange=P=>{const E=P.target,F=E.dataset.field;if(!F)return;const z=E.value.trim(),H=Number(z),re=g();if(F==="index"){e=H,p(),S(),ae();return}L(()=>{if(F==="name")n.name=z;else if(F==="taskName")re.name=z;else if(t!=="select")F==="dir"&&(l=H),F==="side"&&(s=H),F==="length"&&(c=ke(H,14,500)),F==="kind"&&(d=z),F==="facility"&&(h=z);else if(i){const de=rt(ui(n),i);F==="id"?N(i,z):Object.assign(de,{[F]:["rail","to","from","kind"].includes(F)?z:H})}else if(r){const de=rt(re.stock,r);if(F==="unit"){for(const w of re.goals)w.car===r&&(w.car=z);de.id=r=z}else if(F==="vehicle")de.kind=z,de.loaded=!1,re.goals=re.goals.filter(w=>w.car!==r);else if(F==="rail")de.rail=z;else if(F==="x")de.x=H;else if(F==="loaded")de.loaded=!!H;else{const w=O(re),b=Number(F.split(":")[1]);F==="goalRail"&&(w.rail=z||void 0,delete w.x),F==="goalX"&&(w.x=z?H:void 0),F==="group"&&(w.group=z||void 0),F==="goalLoad"&&(w.loaded=z?!!H:void 0),F.startsWith("action:")&&(w.work[b].action=z),F.startsWith("site:")&&(w.work[b].site=z)}}})};const j=_t("upload");j.onchange=async()=>{var E;const P=(E=j.files)==null?void 0:E[0];if(j.value="",!!P)try{if(P.size>1e6)throw Error("Choose a JSON file under 1 MB.");U(dc(await P.text()))}catch(F){_("Could not open file. "+F.message)}};function oe(P){const[E,F]=P.split(":"),z=g();switch(_(),E){case"home":location.search="";return;case"help":_b();return;case"new":U(Mf()),t="track",ae();return;case"example":U(m0());return;case"import":j.click();return;case"export":{const H=document.createElement("a");H.href=URL.createObjectURL(new Blob([vl(n)],{type:"application/json"})),H.download=n.name.replace(/[^\p{L}\d-]+/gu,"-")+".json",H.click(),setTimeout(()=>URL.revokeObjectURL(H.href),3e3);return}case"in":case"out":f=ke(f*(E==="in"?1.25:.8),.3,10),R();return;case"fit":I();return;case"undo":case"redo":{const H=E==="undo"?m:x,re=E==="undo"?x:m;H.length&&(re.push(k()),M(H.pop()));return}case"tool":p(),t=F,t==="car"&&!z.stock.some(H=>H.kind==="diesel")&&(d="diesel"),a=t==="car"?"tasks":"layout";break;case"cancel":p();break;case"layout":case"tasks":a=E,p();break;case"unit":_e("",F);break;case"piece":_e(F);break;case"remove":L(()=>{var H;if(n.tracks.some(re=>re.id===i)&&(n.switches.some(re=>re.from===i||re.to===i)||(H=n.gates)!=null&&H.some(re=>re.rail===i)||n.sites.some(re=>re.rail===i)||n.tasks.some(re=>re.stock.some(de=>de.rail===i)||re.goals.some(de=>de.rail===i))))throw Error("Move or delete connections, gates, sites and vehicle references to "+i+" first.");if(n.tasks.some(re=>re.goals.some(de=>de.work.some(w=>w.site===i))))throw Error("Remove the operations at "+i+" from Tasks first.");for(const re of[n.tracks,n.sites,n.switches,n.roads,n.gates??[]]){const de=re.findIndex(w=>w.id===i);de>=0&&re.splice(de,1)}p()});return;case"removeUnit":L(()=>{z.stock=z.stock.filter(H=>H.id!==r),z.goals=z.goals.filter(H=>H.car!==r),p()});return;case"resetGoal":L(()=>{z.goals=z.goals.filter(H=>H.car!==r)});return;case"drop":L(()=>{O(z).work.splice(+F,1)});return;case"work":L(()=>{const H=rt(z.stock,r),re=O(z),de=ee(H)[0],w=re.work.length?re.work.at(-1).action==="load":H.loaded;re.work.push({site:de.id,action:w&&de.kind!=="grain"?"unload":"load"})});return;case"copy":case"addTask":L(()=>{const H=E==="copy"?structuredClone(z):Mf().tasks[0];H.name=E==="copy"?z.name.slice(0,54)+" copy":"Task "+(n.tasks.length+1),e=n.tasks.push(H)-1});return;case"delTask":L(()=>{n.tasks.splice(e,1),e=Math.max(0,e-1)});return;case"run":{if(wf(n,z).length)return;const H=Pe();S();try{Pb(n,e,H,()=>{v.hidden=!1,ae()})&&(v.hidden=!0)}catch(re){_("Could not start shift. "+re.message)}return}}_t("inspector").scrollTop=0,ae()}v.onclick=P=>{var F;const E=(F=P.target.closest("[data-act]"))==null?void 0:F.dataset.act;E&&oe(E)},window.addEventListener("keydown",P=>{var E;v.hidden||document.querySelector("dialog[open]")||/INPUT|SELECT/.test((E=P.target)==null?void 0:E.tagName)||(P.code==="KeyH"&&!P.repeat&&!P.metaKey&&!P.ctrlKey&&!P.altKey&&oe("help"),P.code==="Escape"&&oe("cancel"),(P.metaKey||P.ctrlKey)&&P.code==="KeyZ"&&(P.preventDefault(),oe(P.shiftKey?"redo":"undo")),P.code==="Delete"&&(i&&oe("remove"),r&&oe("removeUnit")))});const D=P=>{const E=new DOMPoint(P.clientX,P.clientY).matrixTransform(y.getScreenCTM().inverse());return{x:E.x,y:E.y}},ie=(P,E)=>{let F=Math.round(P.x),z=Dr*Math.round(P.y/Dr);if(t==="road"){z=Math.round(P.y/3)*3;for(const re of n.roads)re.x===re.x2&&Math.abs(F-re.x)<3?F=re.x:re.y===re.y2&&Math.abs(z-re.y)<3&&(z=re.y)}o&&(t==="road"&&Math.abs(o.y-z)>Math.abs(o.x-F)?F=o.x:z=o.y);const H=n.tracks.filter(re=>F>=re.start-2&&F<=re.end+2&&Math.abs(P.y-re.y)<=7).sort((re,de)=>Math.abs(re.y-P.y)-Math.abs(de.y-P.y))[0];if(H&&t!=="road"){if(o||(z=H.y),t==="track")for(const re of[H.start,H.end])Math.abs(re-F)<=3&&(F=re);if(t==="car"||E){const re=E?ut(E)/2:d==="diesel"?5.8:6.2;let de=1/0;for(const w of g().stock.filter(b=>b!==E&&b.rail===H.id))for(const b of[1,-1]){const V=w.x+b*(re+ut(w)/2),J=Math.abs(V-P.x);J<de&&J<=5.5&&(F=kb(V),de=J)}}}return{x:F,y:z,rail:H}};function le(P,E,F){const{x:z,y:H,rail:re}=ie(P);if(t==="select"){F?_e("",F):E?_e(E):re?_e(re.id):p(),ae();return}if(t==="road"||t==="track"){if(!o){o={x:z,y:H},ae(),C(P);return}const de=o;if(Math.abs(z-de.x)+Math.abs(H-de.y)<(t==="road"?4:14)){_("Move the second end farther away.");return}L(()=>{if(t==="road")n.roads.push({id:Rr(ui(n),"R"),x:de.x,y:de.y,x2:z,y2:H});else{const w=Math.min(de.x,z),b=Math.max(de.x,z),V=n.tracks.find(J=>J.y===H&&(J.start===b||J.end===w));V?(V.start=Math.min(w,V.start),V.end=Math.max(b,V.end)):n.tracks.push({id:Rr(ui(n),"T"),start:w,end:b,y:H})}o=void 0});return}if(!re){_("Click near the centre of a straight track.");return}L(()=>{if(t==="switch"){const de=sb(n,re,z,l,s,c);_e(de)}else if(t==="gate"){const de=Rr(ui(n),"K");n.gates??(n.gates=[]),n.gates.push({id:de,rail:re.id,x:z}),_e(de)}else if(t==="car"){const de=Rr(g().stock,{diesel:"D",box:"B",tank:"T",flat:"G",hopper:"H"}[d]);g().stock.push({id:de,rail:re.id,x:z,kind:d,loaded:!1}),d==="diesel"&&(d="hopper")}else{const de=t==="platform"?"platform":h,w=Rr(ui(n),{grain:"M",platform:"S",warehouse:"W",oil:"L",timber:"F"}[de]);n.sites.push({id:w,kind:de,rail:re.id,x:z,side:s}),_e(w)}})}function C(P){const{x:E,y:F,rail:z}=ie(P);_t("coords").textContent=(z&&t!=="road"?z.id+" · ":"")+dn(E)+" / "+dn(F)+(o?" · "+dn(Math.hypot(E-o.x,F-o.y)):"");let H="";if(t==="track"||t==="road")H=o?t==="track"?Ss(Ef(o,{x:E,y:F}),!0):'<path d="'+Ef(o,{x:E,y:F})+'" stroke="#39585c" stroke-width="7"/>':'<circle cx="'+E+'" cy="'+F+'" r="2" fill="#ce4328"/>';else if(z&&t!=="select")if(t==="switch"){const re=E+l*ko,de=F+s*Dr;H=Ss(db(E,F,l*ko,s*Dr),!0),n.tracks.some(w=>w.y===de&&re>=w.start&&re<=w.end)||(H+=Ss("M"+re+" "+de+"h"+l*c,!0))}else if(t==="gate")H='<path stroke="#11745d" stroke-width="1.7" d="M'+E+" "+(F-4)+'v8"/>';else{const re=t==="car"?12:t==="platform"?34:20,de=t==="car"?4:t==="platform"?6:13,w=t==="car"?F:F+s*(3+de/2);H='<rect x="'+(E-re/2)+'" y="'+(w-de/2)+'" width="'+re+'" height="'+de+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}_t("ghost").innerHTML=H}let $;const q=(P,E,F=!1)=>{const z=D(P),H=E.piece,re="loaded"in H,{rail:de,x:w}=ie({x:z.x-E.dx,y:z.y-E.dy},re?H:void 0),b=_t("ghost");if(b.replaceChildren(),!de){_t("coords").textContent="Drop on a straight track",F&&_("Move cancelled. Drop on a straight track.");return}if(F)L(()=>{H.x=w,H.rail=de.id,re?_e("",H.id):_e(H.id)});else{const V=re?ut(H):"side"in H?H.kind==="platform"?34:20:1.7,J=re?4:"side"in H?H.kind==="platform"?6:13:8,fe=de.y+("side"in H?H.side*(3+J/2):0);_t("coords").textContent=H.id+" → "+de.id+" · "+dn(w),b.innerHTML='<rect x="'+(w-V/2)+'" y="'+(fe-J/2)+'" width="'+V+'" height="'+J+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}};y.onpointerdown=P=>{var w,b,V;const E=P.target,F=D(P),z=(w=E.closest("[data-piece]"))==null?void 0:w.dataset.piece,H=(b=E.closest("[data-unit]"))==null?void 0:b.dataset.unit,re=t==="select"?H?g().stock.find(J=>J.id===H):n.sites.find(J=>J.id===z)??((V=n.gates)==null?void 0:V.find(J=>J.id===z)):void 0,de=re?{piece:re,dx:F.x-re.x,dy:F.y-rt(n.tracks,re.rail).y}:void 0;$={x:P.clientX,y:P.clientY,cx:u.x,cy:u.y,drag:!1,hit:z,unit:H,move:de},y.setPointerCapture(P.pointerId)},y.onpointermove=P=>{if($){const E=P.clientX-$.x,F=P.clientY-$.y;if(Math.hypot(E,F)>4&&($.drag=!0),$.drag){if($.move){q(P,$.move);return}const z=y.viewBox.baseVal.width/y.clientWidth;u.x=$.cx-E*z,u.y=$.cy-F*z,R()}}else C(D(P))},y.onpointerup=P=>{$&&!$.drag?(_(),le(D(P),$.hit,$.unit)):$!=null&&$.move&&q(P,$.move,!0),$=void 0},y.onpointercancel=()=>{$=void 0,_t("ghost").replaceChildren()},y.onpointerleave=()=>_t("ghost").replaceChildren(),y.onwheel=P=>{P.preventDefault();const E=D(P);f=ke(f*Math.exp(-P.deltaY*.002),.3,10),R();const F=D(P);u.x+=E.x-F.x,u.y+=E.y-F.y,R()},ae(),I()}new URLSearchParams(location.search).has("yard")?(document.body.replaceChildren(),document.body.className="yards",Db()):(Zy(),document.getElementById("yards").onclick=()=>{location.search="?yard"});
