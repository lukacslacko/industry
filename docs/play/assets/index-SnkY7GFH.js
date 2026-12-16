var $p=Object.defineProperty;var Qp=(n,e,t)=>e in n?$p(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var He=(n,e,t)=>Qp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const e0={step:2.8},ti=(n,e=.1)=>e0.step+n+e,cs=ti(.3),vn=2*cs,Kn=2*vn,xn=Kn+10.4,lo=ti(1.04,.15),bn=11.6,xt=12.4,Tn=(bn+xt)/2,t0=46,nr=106,go=50.5,_n=70,Ld=15,n0=nr-Tn,vs=1.2,Lt=1/60,i0=_n+bn/2+5.5,vf=go-xt-Tn,Ue=(n,e,t)=>Math.min(t,Math.max(e,n)),sn=(29.5**2+9**2)/18,Yt=-22;function Ch(n,e){const t=Math.acos(1-Math.abs(e)/(2*sn));return{start:n,offset:e,arc:t*sn,length:2*sn*Math.sin(t)}}const _f=Ch(0,-18),Eo=Ch(Yt,vn),Oa=_f.arc*2,on=125,zn=208,Ph=24,nn=167,yf=188,_s=198,Fo=232,ys=Fo+15,bf=Ch(0,10.4),Li=151,Fi=14.6,Lh=39,kd=22,ls=18,Ba=26,za=Yt+Eo.length,ir=Eo.length-2*Eo.arc,bs={north:{sign:-1,bypass:28,freight:104,fast:160},south:{sign:1,bypass:78,freight:137,fast:193}},ml=Eo.length,Dd=bf.length,gl=2*Eo.arc-ml;function r0(n,e,t){if(e==="one"||e==="two")return{x:(e==="one"?xn:Kn)+t,z:n,yaw:0};const i=n+ir,{sign:r,bypass:o,freight:a,fast:s}=i<0?bs.north:bs.south,l=Math.abs(i),c=e==="loop"?o:a;let h=e==="loop"?0:vn;if(l<=c)return{x:h+t,z:i,yaw:0};const d=e==="main"&&l>=s+gl,u=d?s:c;d&&(h=Kn);const f=Ye(l-u-(d?gl:0)+(d?0:Yt),d?"grainCurve":"three",t);return{x:h+f.x,z:r*(u+f.z-(d?0:Yt)),yaw:r*f.yaw}}const xl=n=>n+Math.sign(n)*gl,ut=n=>n.job==="inbound"||n.job==="roundtrip"&&!n.returning,ki=n=>n.job==="outbound"||n.job==="roundtrip"&&n.returning;function Ye(n,e=!0,t=0){if(typeof e=="string"&&e!=="oil"&&e!=="three"&&e!=="grainCurve"&&e!=="grain")return r0(n,e,t);if(e==="oil"&&n>on||e==="grain"&&n>nn){const d=e==="grain"?nn:on,u=Ye(d),f=Ye(n-d,e==="grain"?"grainCurve":!0,t);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,o=0;const{start:a,offset:s,arc:l,length:c}=e==="three"?Eo:e==="grainCurve"?bf:_f,h=n-a;if(e&&h>0)if(h>=2*l)i=s,r=a+c+h-2*l;else{const d=h>l,u=(d?2*l-h:h)/sn,f=Math.sign(s)*sn*(1-Math.cos(u)),m=sn*Math.sin(u);i=d?s-f:f,r=a+(d?c-m:m),o=Math.sign(s)*u}return{x:i+t*Math.cos(o),z:r-t*Math.sin(o),yaw:o}}function o0(n,e,t){const i=Ye(n-t,e),r=Ye(n+t,e);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const $i=3.35,rt=Ye(_n).z,Ar=_n+8.3,$n=Ye(Ar).z,xo=Ar+.5+bn/2,ba=-14.68,so=n=>rt+(n?13.6:-6.211),In=-84,s0=36,a0=34,ft=n=>n.job==="collection"||ki(n)||n.job==="grain",Dn=n=>n.coupled?Tn+xt/2+(n.paired?xt:0):bn/2,_t=n=>({low:n.s-bn/2,high:n.s+Dn(n)});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kh="180",c0=0,Id=1,l0=2,Mf=1,Sf=2,Ti=3,Oi=0,yn=1,hi=2,er=0,vo=1,vl=2,Ud=3,Nd=4,h0=5,yr=100,d0=101,u0=102,f0=103,p0=104,m0=200,g0=201,x0=202,v0=203,_l=204,yl=205,_0=206,y0=207,b0=208,M0=209,S0=210,w0=211,E0=212,T0=213,A0=214,bl=0,Ml=1,Sl=2,To=3,wl=4,El=5,Tl=6,Al=7,sc=0,R0=1,C0=2,tr=0,P0=1,L0=2,k0=3,D0=4,I0=5,U0=6,N0=7,wf=300,Ao=301,Ro=302,Rl=303,Cl=304,ac=306,Pl=1e3,Mr=1001,Ll=1002,On=1003,F0=1004,Xs=1005,di=1006,xc=1007,Sr=1008,xi=1009,Ef=1010,Tf=1011,Ms=1012,Dh=1013,Rr=1014,ui=1015,Us=1016,Ih=1017,Uh=1018,Ss=1020,Af=35902,Rf=35899,Cf=1021,Pf=1022,ni=1023,ws=1026,Es=1027,Nh=1028,Fh=1029,Lf=1030,Oh=1031,Bh=1033,Ma=33776,Sa=33777,wa=33778,Ea=33779,kl=35840,Dl=35841,Il=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,zl=37809,Hl=37810,Gl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,Kl=37816,Yl=37817,jl=37818,Jl=37819,Zl=37820,$l=37821,Ql=36492,eh=36494,th=36495,nh=36283,ih=36284,rh=36285,oh=36286,O0=3200,B0=3201,zh=0,z0=1,Ji="",kn="srgb",Co="srgb-linear",Ha="linear",Tt="srgb",zr=7680,Fd=519,H0=512,G0=513,V0=514,kf=515,W0=516,X0=517,q0=518,K0=519,Od=35044,Bd="300 es",fi=2e3,Ga=2001;class Oo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zd=1234567;const hs=Math.PI/180,Ts=180/Math.PI;function Dr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Hh(n,e){return(n%e+e)%e}function Y0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function j0(n,e,t){return n!==e?(t-n)/(e-n):0}function ds(n,e,t){return(1-t)*n+t*e}function J0(n,e,t,i){return ds(n,e,1-Math.exp(-t*i))}function Z0(n,e=1){return e-Math.abs(Hh(n,e*2)-e)}function $0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Q0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function em(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tm(n,e){return n+Math.random()*(e-n)}function nm(n){return n*(.5-Math.random())}function im(n){n!==void 0&&(zd=n);let e=zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rm(n){return n*hs}function om(n){return n*Ts}function sm(n){return(n&n-1)===0&&n!==0}function am(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lm(n,e,t,i,r){const o=Math.cos,a=Math.sin,s=o(t/2),l=a(t/2),c=o((e+i)/2),h=a((e+i)/2),d=o((e-i)/2),u=a((e-i)/2),f=o((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(s*h,l*d,l*u,s*c);break;case"YZY":n.set(l*u,s*h,l*d,s*c);break;case"ZXZ":n.set(l*d,l*u,s*h,s*c);break;case"XZX":n.set(s*h,l*m,l*f,s*c);break;case"YXY":n.set(l*f,s*h,l*m,s*c);break;case"ZYZ":n.set(l*m,l*f,s*h,s*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ao(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ii={DEG2RAD:hs,RAD2DEG:Ts,generateUUID:Dr,clamp:lt,euclideanModulo:Hh,mapLinear:Y0,inverseLerp:j0,lerp:ds,damp:J0,pingpong:Z0,smoothstep:$0,smootherstep:Q0,randInt:em,randFloat:tm,randFloatSpread:nm,seededRandom:im,degToRad:rm,radToDeg:om,isPowerOfTwo:sm,ceilPowerOfTwo:am,floorPowerOfTwo:cm,setQuaternionFromProperEuler:lm,normalize:pn,denormalize:ao};class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ir{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,a,s){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3];const u=o[a+0],f=o[a+1],m=o[a+2],x=o[a+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(s===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-s;const p=l*u+c*f+h*m+d*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),T=Math.atan2(C,p*v);g=Math.sin(g*T)/C,s=Math.sin(s*T)/C}const _=s*v;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-s){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,a){const s=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=o[a],u=o[a+1],f=o[a+2],m=o[a+3];return e[t]=s*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-s*f,e[t+2]=c*m+h*f+s*u-l*d,e[t+3]=h*m-s*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,a=e._order,s=Math.cos,l=Math.sin,c=s(i/2),h=s(r/2),d=s(o/2),u=l(i/2),f=l(r/2),m=l(o/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],a=t[1],s=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+s+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(a-r)*f}else if(i>s&&i>d){const f=2*Math.sqrt(1+i-s-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(o+c)/f}else if(s>d){const f=2*Math.sqrt(1+s-i-d);this._w=(o-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-s);this._w=(a-r)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,a=e._w,s=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*s+r*c-o*l,this._y=r*h+a*l+o*s-i*c,this._z=o*h+a*c+i*l-r*s,this._w=a*h-i*s-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,a=this._w;let s=a*e._w+i*e._x+r*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;const l=1-s*s;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,s),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,a=e.y,s=e.z,l=e.w,c=2*(a*r-s*i),h=2*(s*t-o*r),d=2*(o*i-a*t);return this.x=t+l*c+a*d-s*h,this.y=i+l*h+s*c-o*d,this.z=r+l*d+o*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,a=t.x,s=t.y,l=t.z;return this.x=r*l-o*s,this.y=o*a-i*l,this.z=i*s-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vc=new O,Hd=new Ir;class st{constructor(e,t,i,r,o,a,s,l,c){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,l,c)}set(e,t,i,r,o,a,s,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=o,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],M=r[4],_=r[7],C=r[2],T=r[5],L=r[8];return o[0]=a*x+s*v+l*C,o[3]=a*g+s*M+l*T,o[6]=a*p+s*_+l*L,o[1]=c*x+h*v+d*C,o[4]=c*g+h*M+d*T,o[7]=c*p+h*_+d*L,o[2]=u*x+f*v+m*C,o[5]=u*g+f*M+m*T,o[8]=u*p+f*_+m*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*s*c-i*o*h+i*s*l+r*o*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=h*a-s*c,u=s*l-h*o,f=c*o-a*l,m=t*d+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(r*c-h*i)*x,e[2]=(s*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*o-s*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,a,s){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*a+c*s)+a+e,-r*c,r*l,-r*(-c*a+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _c=new st;function Df(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){const n=Va("canvas");return n.style.display="block",n}const Gd={};function As(n){n in Gd||(Gd[n]=!0,console.warn(n))}function dm(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Vd=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){const n={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Tt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(r.r=_o(r.r),r.g=_o(r.g),r.b=_o(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ji?Ha:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Co]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),n}const mt=um();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hr;class fm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Va("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Va("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Di(o[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let pm=0;class Gh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(yc(r[a].image)):o.push(yc(r[a]))}else o=yc(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mm=0;const bc=new O;class dn extends Oo{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=Mr,r=Mr,o=di,a=Sr,s=ni,l=xi,c=dn.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Dr(),this.name="",this.source=new Gh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pl:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pl:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=wf;dn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(f+1)/2,C=(p+1)/2,T=(h+u)/4,L=(d+x)/4,k=(m+g)/4;return M>_&&M>C?M<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(M),r=T/i,o=L/i):_>C?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=T/r,o=k/r):C<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(C),i=L/o,r=k/o),this.set(i,r,o,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gm extends Oo{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new dn(r);this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Gh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cr extends gm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class If extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xm extends dn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(o,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Ks.subVectors(this.max,qo),Gr.subVectors(e.a,qo),Vr.subVectors(e.b,qo),Wr.subVectors(e.c,qo),Hi.subVectors(Vr,Gr),Gi.subVectors(Wr,Vr),lr.subVectors(Gr,Wr);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-lr.z,lr.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,lr.z,0,-lr.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-lr.y,lr.x,0];return!Mc(t,Gr,Vr,Wr,Ks)||(t=[1,0,0,0,1,0,0,0,1],!Mc(t,Gr,Vr,Wr,Ks))?!1:(Ys.crossVectors(Hi,Gi),t=[Ys.x,Ys.y,Ys.z],Mc(t,Gr,Vr,Wr,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const bi=[new O,new O,new O,new O,new O,new O,new O,new O],jn=new O,qs=new Ur,Gr=new O,Vr=new O,Wr=new O,Hi=new O,Gi=new O,lr=new O,qo=new O,Ks=new O,Ys=new O,hr=new O;function Mc(n,e,t,i,r){for(let o=0,a=n.length-3;o<=a;o+=3){hr.fromArray(n,o);const s=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),h=i.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}const vm=new Ur,Ko=new O,Sc=new O;class Ns{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):vm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const t=Ko.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Sc)),this.expandByPoint(Ko.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mi=new O,wc=new O,js=new O,Vi=new O,Ec=new O,Js=new O,Tc=new O;class Uf{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){wc.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(wc);const o=e.distanceTo(t)*.5,a=-this.direction.dot(js),s=Vi.dot(this.direction),l=-Vi.dot(js),c=Vi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*l-s,u=a*s-l,m=o*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*s)+u*(a*d+u+2*l)+c}else u=o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*o+s)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(a*o+s)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=a>0?-o:o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(wc).addScaledVector(js,u),f}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,o=e.radius*e.radius;if(r>o)return null;const a=Math.sqrt(o-r),s=i-a,l=i+a;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,a,s,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(s=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(s=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,o){Ec.subVectors(t,e),Js.subVectors(i,e),Tc.crossVectors(Ec,Js);let a=this.direction.dot(Tc),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Vi.subVectors(this.origin,e);const l=s*this.direction.dot(Js.crossVectors(Vi,Js));if(l<0)return null;const c=s*this.direction.dot(Ec.cross(Vi));if(c<0||l+c>a)return null;const h=-s*Vi.dot(Tc);return h<0?null:this.at(h/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g)}set(e,t,i,r,o,a,s,l,c,h,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=o,p[5]=a,p[9]=s,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Xr.setFromMatrixColumn(e,0).length(),o=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),s=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const u=a*h,f=a*d,m=s*h,x=s*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-s*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*s,t[4]=m*s-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-s,t[2]=f*s-m,t[6]=x+u*s,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*s,t[4]=-a*d,t[8]=m+f*s,t[1]=f+m*s,t[5]=a*h,t[9]=x-u*s,t[2]=-a*c,t[6]=s,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=s*h,x=s*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=s*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=s*l,x=s*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-s*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,m=s*l,x=s*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=s*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,ym)}lookAt(e,t,i){const r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Wi.crossVectors(i,Pn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Wi.crossVectors(i,Pn)),Wi.normalize(),Zs.crossVectors(Pn,Wi),r[0]=Wi.x,r[4]=Zs.x,r[8]=Pn.x,r[1]=Wi.y,r[5]=Zs.y,r[9]=Pn.y,r[2]=Wi.z,r[6]=Zs.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],M=i[7],_=i[11],C=i[15],T=r[0],L=r[4],k=r[8],S=r[12],y=r[1],P=r[5],N=r[9],Y=r[13],ie=r[2],te=r[6],ne=r[10],se=r[14],$=r[3],X=r[7],le=r[11],F=r[15];return o[0]=a*T+s*y+l*ie+c*$,o[4]=a*L+s*P+l*te+c*X,o[8]=a*k+s*N+l*ne+c*le,o[12]=a*S+s*Y+l*se+c*F,o[1]=h*T+d*y+u*ie+f*$,o[5]=h*L+d*P+u*te+f*X,o[9]=h*k+d*N+u*ne+f*le,o[13]=h*S+d*Y+u*se+f*F,o[2]=m*T+x*y+g*ie+p*$,o[6]=m*L+x*P+g*te+p*X,o[10]=m*k+x*N+g*ne+p*le,o[14]=m*S+x*Y+g*se+p*F,o[3]=v*T+M*y+_*ie+C*$,o[7]=v*L+M*P+_*te+C*X,o[11]=v*k+M*N+_*ne+C*le,o[15]=v*S+M*Y+_*se+C*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],a=e[1],s=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+o*l*d-r*c*d-o*s*u+i*c*u+r*s*f-i*l*f)+x*(+t*l*f-t*c*u+o*a*u-r*a*f+r*c*h-o*l*h)+g*(+t*c*d-t*s*f-o*a*d+i*a*f+o*s*h-i*c*h)+p*(-r*s*h-t*l*d+t*s*u+r*a*d-i*a*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=d*g*c-x*u*c+x*l*f-s*g*f-d*l*p+s*u*p,M=m*u*c-h*g*c-m*l*f+a*g*f+h*l*p-a*u*p,_=h*x*c-m*d*c+m*s*f-a*x*f-h*s*p+a*d*p,C=m*d*l-h*x*l-m*s*u+a*x*u+h*s*g-a*d*g,T=t*v+i*M+r*_+o*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/T;return e[0]=v*L,e[1]=(x*u*o-d*g*o-x*r*f+i*g*f+d*r*p-i*u*p)*L,e[2]=(s*g*o-x*l*o+x*r*c-i*g*c-s*r*p+i*l*p)*L,e[3]=(d*l*o-s*u*o-d*r*c+i*u*c+s*r*f-i*l*f)*L,e[4]=M*L,e[5]=(h*g*o-m*u*o+m*r*f-t*g*f-h*r*p+t*u*p)*L,e[6]=(m*l*o-a*g*o-m*r*c+t*g*c+a*r*p-t*l*p)*L,e[7]=(a*u*o-h*l*o+h*r*c-t*u*c-a*r*f+t*l*f)*L,e[8]=_*L,e[9]=(m*d*o-h*x*o-m*i*f+t*x*f+h*i*p-t*d*p)*L,e[10]=(a*x*o-m*s*o+m*i*c-t*x*c-a*i*p+t*s*p)*L,e[11]=(h*s*o-a*d*o-h*i*c+t*d*c+a*i*f-t*s*f)*L,e[12]=C*L,e[13]=(h*x*r-m*d*r+m*i*u-t*x*u-h*i*g+t*d*g)*L,e[14]=(m*s*r-a*x*r-m*i*l+t*x*l+a*i*g-t*s*g)*L,e[15]=(a*d*r-h*s*r+h*i*l-t*d*l-a*i*u+t*s*u)*L,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,a=e.x,s=e.y,l=e.z,c=o*a,h=o*s;return this.set(c*a+i,c*s-r*l,c*l+r*s,0,c*s+r*l,h*s+i,h*l-r*a,0,c*l-r*s,h*l+r*a,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,a=t._y,s=t._z,l=t._w,c=o+o,h=a+a,d=s+s,u=o*c,f=o*h,m=o*d,x=a*h,g=a*d,p=s*d,v=l*c,M=l*h,_=l*d,C=i.x,T=i.y,L=i.z;return r[0]=(1-(x+p))*C,r[1]=(f+_)*C,r[2]=(m-M)*C,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(u+p))*T,r[6]=(g+v)*T,r[7]=0,r[8]=(m+M)*L,r[9]=(g-v)*L,r[10]=(1-(u+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=Xr.set(r[0],r[1],r[2]).length();const a=Xr.set(r[4],r[5],r[6]).length(),s=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const c=1/o,h=1/a,d=1/s;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),i.x=o,i.y=a,i.z=s,this}makePerspective(e,t,i,r,o,a,s=fi,l=!1){const c=this.elements,h=2*o/(t-e),d=2*o/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(l)m=o/(a-o),x=a*o/(a-o);else if(s===fi)m=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(s===Ga)m=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,a,s=fi,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r);let m,x;if(l)m=1/(a-o),x=a/(a-o);else if(s===fi)m=-2/(a-o),x=-(a+o)/(a-o);else if(s===Ga)m=-1/(a-o),x=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Xr=new O,Jn=new Rt,_m=new O(0,0,0),ym=new O(1,1,1),Wi=new O,Zs=new O,Pn=new O,Xd=new Rt,qd=new Ir;class Yn{constructor(e=0,t=0,i=0,r=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],a=r[4],s=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bm=0;const Kd=new O,qr=new Ir,Si=new Rt,$s=new O,Yo=new O,Mm=new O,Sm=new Ir,Yd=new O(1,0,0),jd=new O(0,1,0),Jd=new O(0,0,1),Zd={type:"added"},wm={type:"removed"},Kr={type:"childadded",child:null},Ac={type:"childremoved",child:null};class Zt extends Oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new O,t=new Yn,i=new Ir,r=new O(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new st}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Jd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$s.copy(e):$s.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Yo,$s,this.up):Si.lookAt($s,Yo,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(Si),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(o(e.materials,this.material[l]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];r.animations.push(o(e.animations,l))}}if(t){const s=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(s){const l=[];for(const c in s){const h=s[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Zt.DEFAULT_UP=new O(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new O,wi=new O,Rc=new O,Ei=new O,Yr=new O,jr=new O,$d=new O,Cc=new O,Pc=new O,Lc=new O,kc=new At,Dc=new At,Ic=new At;class Qn{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Zn.subVectors(r,t),wi.subVectors(i,t),Rc.subVectors(e,t);const a=Zn.dot(Zn),s=Zn.dot(wi),l=Zn.dot(Rc),c=wi.dot(wi),h=wi.dot(Rc),d=a*c-s*s;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-s*h)*u,m=(a*h-s*l)*u;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,r,o,a,s,l){return this.getBarycoord(e,t,i,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(s,Ei.z),l)}static getInterpolatedAttribute(e,t,i,r,o,a){return kc.setScalar(0),Dc.setScalar(0),Ic.setScalar(0),kc.fromBufferAttribute(e,t),Dc.fromBufferAttribute(e,i),Ic.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(kc,o.x),a.addScaledVector(Dc,o.y),a.addScaledVector(Ic,o.z),a}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),wi.subVectors(e,t),Zn.cross(wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let a,s;Yr.subVectors(r,i),jr.subVectors(o,i),Cc.subVectors(e,i);const l=Yr.dot(Cc),c=jr.dot(Cc);if(l<=0&&c<=0)return t.copy(i);Pc.subVectors(e,r);const h=Yr.dot(Pc),d=jr.dot(Pc);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Yr,a);Lc.subVectors(e,o);const f=Yr.dot(Lc),m=jr.dot(Lc);if(m>=0&&f<=m)return t.copy(o);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(i).addScaledVector(jr,s);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return $d.subVectors(o,r),s=(d-h)/(d-h+(f-m)),t.copy(r).addScaledVector($d,s);const p=1/(g+x+u);return a=x*p,s=u*p,t.copy(i).addScaledVector(Yr,a).addScaledVector(jr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ct{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=Hh(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=Uc(a,o,e+1/3),this.g=Uc(a,o,e),this.b=Uc(a,o,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=kn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){const i=Nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return mt.workingToColorSpace(cn.copy(this),e),Math.round(lt(cn.r*255,0,255))*65536+Math.round(lt(cn.g*255,0,255))*256+Math.round(lt(cn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(cn.copy(this),t);const i=cn.r,r=cn.g,o=cn.b,a=Math.max(i,r,o),s=Math.min(i,r,o);let l,c;const h=(s+a)/2;if(s===a)l=0,c=0;else{const d=a-s;switch(c=h<=.5?d/(a+s):d/(2-a-s),a){case i:l=(r-o)/d+(r<o?6:0);break;case r:l=(o-i)/d+2;break;case o:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=kn){mt.workingToColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,r=cn.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Qs);const i=ds(Xi.h,Qs.h,t),r=ds(Xi.s,Qs.s,t),o=ds(Xi.l,Qs.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new ct;ct.NAMES=Nf;let Em=0;class Bo extends Oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=vo,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vo&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_l&&(i.blendSrc=this.blendSrc),this.blendDst!==yl&&(i.blendDst=this.blendDst),this.blendEquation!==yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const a=[];for(const s in o){const l=o[s];delete l.metadata,a.push(l)}return a}if(t){const o=r(e.textures),a=r(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Mn extends Bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new O,ea=new Ae;let Tm=0;class oi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Od,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ao(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),o=pn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Od&&(e.usage=this.usage),e}}class Ff extends oi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Of extends oi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class wt extends oi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Am=0;const Vn=new Rt,Nc=new Zt,Jr=new O,Ln=new Ur,jo=new Ur,en=new O;class Sn extends Oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Of:Ff)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new st().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const s=t[o];jo.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(Ln.min,jo.min),Ln.expandByPoint(en),en.addVectors(Ln.max,jo.max),Ln.expandByPoint(en)):(Ln.expandByPoint(jo.min),Ln.expandByPoint(jo.max))}Ln.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)en.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(en));if(t)for(let o=0,a=t.length;o<a;o++){const s=t[o],l=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)en.fromBufferAttribute(s,c),l&&(Jr.fromBufferAttribute(e,c),en.add(Jr)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),s=[],l=[];for(let k=0;k<i.count;k++)s[k]=new O,l[k]=new O;const c=new O,h=new O,d=new O,u=new Ae,f=new Ae,m=new Ae,x=new O,g=new O;function p(k,S,y){c.fromBufferAttribute(i,k),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,y),u.fromBufferAttribute(o,k),f.fromBufferAttribute(o,S),m.fromBufferAttribute(o,y),h.sub(c),d.sub(c),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),s[k].add(x),s[S].add(x),s[y].add(x),l[k].add(g),l[S].add(g),l[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let k=0,S=v.length;k<S;++k){const y=v[k],P=y.start,N=y.count;for(let Y=P,ie=P+N;Y<ie;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const M=new O,_=new O,C=new O,T=new O;function L(k){C.fromBufferAttribute(r,k),T.copy(C);const S=s[k];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,P)}for(let k=0,S=v.length;k<S;++k){const y=v[k],P=y.start,N=y.count;for(let Y=P,ie=P+N;Y<ie;Y+=3)L(e.getX(Y+0)),L(e.getX(Y+1)),L(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new O,o=new O,a=new O,s=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,o),d.subVectors(r,o),h.cross(d),s.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),s.add(h),l.add(h),c.add(h),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,o),d.subVectors(r,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(s,l){const c=s.array,h=s.itemSize,d=s.normalized,u=new c.constructor(l.length*h);let f=0,m=0;for(let x=0,g=l.length;x<g;x++){s.isInterleavedBufferAttribute?f=l[x]*s.data.stride+s.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new oi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,r=this.attributes;for(const s in r){const l=r[s],c=e(l,i);t.setAttribute(s,c)}const o=this.morphAttributes;for(const s in o){const l=[],c=o[s];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let s=0,l=a.length;s<l;s++){const c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qd=new Rt,dr=new Uf,ta=new Ns,eu=new O,na=new O,ia=new O,ra=new O,Fc=new O,oa=new O,tu=new O,sa=new O;class St extends Zt{constructor(e=new Sn,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(o&&s){oa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=s[l],d=o[l];h!==0&&(Fc.fromBufferAttribute(d,e),a?oa.addScaledVector(Fc,h):oa.addScaledVector(Fc.sub(t),h))}t.add(oa)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(o),dr.copy(e.ray).recast(e.near),!(ta.containsPoint(dr.origin)===!1&&(dr.intersectSphere(ta,eu)===null||dr.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(Qd.copy(o).invert(),dr.copy(e.ray).applyMatrix4(Qd),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let r;const o=this.geometry,a=this.material,s=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(s.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,C=M;_<C;_+=3){const T=s.getX(_),L=s.getX(_+1),k=s.getX(_+2);r=aa(this,p,e,i,c,h,d,T,L,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(s.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=s.getX(g),M=s.getX(g+1),_=s.getX(g+2);r=aa(this,a,e,i,c,h,d,v,M,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,C=M;_<C;_+=3){const T=_,L=_+1,k=_+2;r=aa(this,p,e,i,c,h,d,T,L,k),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=g,M=g+1,_=g+2;r=aa(this,a,e,i,c,h,d,v,M,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Rm(n,e,t,i,r,o,a,s){let l;if(e.side===yn?l=i.intersectTriangle(a,o,r,!0,s):l=i.intersectTriangle(r,o,a,e.side===Oi,s),l===null)return null;sa.copy(s),sa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(sa);return c<t.near||c>t.far?null:{distance:c,point:sa.clone(),object:n}}function aa(n,e,t,i,r,o,a,s,l,c){n.getVertexPosition(s,na),n.getVertexPosition(l,ia),n.getVertexPosition(c,ra);const h=Rm(n,e,t,i,na,ia,ra,tu);if(h){const d=new O;Qn.getBarycoord(tu,na,ia,ra,d),r&&(h.uv=Qn.getInterpolatedAttribute(r,s,l,c,d,new Ae)),o&&(h.uv1=Qn.getInterpolatedAttribute(o,s,l,c,d,new Ae)),a&&(h.normal=Qn.getInterpolatedAttribute(a,s,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:s,b:l,c,normal:new O,materialIndex:0};Qn.getNormal(na,ia,ra,u.normal),h.face=u,h.barycoord=d}return h}class zi extends Sn{constructor(e=1,t=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};const s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,o,0),m("z","y","x",1,-1,i,t,-e,a,o,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,o,4),m("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(d,2));function m(x,g,p,v,M,_,C,T,L,k,S){const y=_/L,P=C/k,N=_/2,Y=C/2,ie=T/2,te=L+1,ne=k+1;let se=0,$=0;const X=new O;for(let le=0;le<ne;le++){const F=le*P-Y;for(let J=0;J<te;J++){const q=J*y-N;X[x]=q*v,X[g]=F*M,X[p]=ie,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),d.push(J/L),d.push(1-le/k),se+=1}}for(let le=0;le<k;le++)for(let F=0;F<L;F++){const J=u+F+te*le,q=u+F+te*(le+1),me=u+(F+1)+te*(le+1),de=u+(F+1)+te*le;l.push(J,q,de),l.push(q,me,de),$+=6}s.addGroup(f,$,S),f+=$,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Po(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function mn(n){const e={};for(let t=0;t<n.length;t++){const i=Po(n[t]);for(const r in i)e[r]=i[r]}return e}function Cm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Pm={clone:Po,merge:mn};var Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends Bo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class zf extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new O,nu=new Ae,iu=new Ae;class An extends zf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,nu,iu),t.subVectors(iu,nu)}setViewOffset(e,t,i,r,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,$r=1;class Dm extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Zr,$r,e,t);r.layers=this.layers,this.add(r);const o=new An(Zr,$r,e,t);o.layers=this.layers,this.add(o);const a=new An(Zr,$r,e,t);a.layers=this.layers,this.add(a);const s=new An(Zr,$r,e,t);s.layers=this.layers,this.add(s);const l=new An(Zr,$r,e,t);l.layers=this.layers,this.add(l);const c=new An(Zr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,a,s,l]=t;for(const c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,s,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Hf extends dn{constructor(e=[],t=Ao,i,r,o,a,s,l,c,h){super(e,t,i,r,o,a,s,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Im extends Cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),o=new Bi({name:"CubemapFromEquirect",uniforms:Po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:er});o.uniforms.tEquirect.value=t;const a=new St(r,o),s=t.minFilter;return t.minFilter===Sr&&(t.minFilter=di),new Dm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(o)}}class pi extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,a=null;const s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Wh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=t}clone(){return new Wh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Nm extends dn{constructor(e=null,t=1,i=1,r,o,a,s,l,c=On,h=On,d,u){super(null,a,s,l,c,h,r,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ru extends oi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qr=new Rt,ou=new Rt,ca=[],su=new Ur,Fm=new Rt,Jo=new St,Zo=new Ns;class Xh extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ru(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Fm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),su.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(su)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qr),Zo.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Qr),ou.multiplyMatrices(i,Qr),Jo.matrixWorld=ou,Jo.raycast(e,ca);for(let a=0,s=ca.length;a<s;a++){const l=ca[a];l.instanceId=o,l.object=this,t.push(l)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nm(new Float32Array(r*this.count),r,this.count,Nh,ui));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const s=this.geometry.morphTargetsRelative?1:1-a,l=r*e;o[l]=s,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bc=new O,Om=new O,Bm=new st;class gr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Bc.subVectors(i,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Bc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bm.getNormalMatrix(e),r=this.coplanarPoint(Bc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ur=new Ns,zm=new Ae(.5,.5),la=new O;class qh{constructor(e=new gr,t=new gr,i=new gr,r=new gr,o=new gr,a=new gr){this.planes=[e,t,i,r,o,a]}set(e,t,i,r,o,a){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(o),s[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi,i=!1){const r=this.planes,o=e.elements,a=o[0],s=o[1],l=o[2],c=o[3],h=o[4],d=o[5],u=o[6],f=o[7],m=o[8],x=o[9],g=o[10],p=o[11],v=o[12],M=o[13],_=o[14],C=o[15];if(r[0].setComponents(c-a,f-h,p-m,C-v).normalize(),r[1].setComponents(c+a,f+h,p+m,C+v).normalize(),r[2].setComponents(c+s,f+d,p+x,C+M).normalize(),r[3].setComponents(c-s,f-d,p-x,C-M).normalize(),i)r[4].setComponents(l,u,g,_).normalize(),r[5].setComponents(c-l,f-u,p-g,C-_).normalize();else if(r[4].setComponents(c-l,f-u,p-g,C-_).normalize(),t===fi)r[5].setComponents(c+l,f+u,p+g,C+_).normalize();else if(t===Ga)r[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);const t=zm.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(la.x=r.normal.x>0?e.max.x:e.min.x,la.y=r.normal.y>0?e.max.y:e.min.y,la.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hm extends dn{constructor(e,t,i,r,o,a,s,l,c){super(e,t,i,r,o,a,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vf extends dn{constructor(e,t,i=Rr,r,o,a,s=On,l=On,c,h=ws,d=1){if(h!==ws&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,o,a,s,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Wf extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Nr extends Sn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],a=[],s=[],l=[],c=new O,h=new Ae;a.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(s,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Pr extends Sn{constructor(e=1,t=1,i=1,r=32,o=1,a=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:l};const c=this;r=Math.floor(r),o=Math.floor(o);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=i/2;let p=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(f,2));function v(){const _=new O,C=new O;let T=0;const L=(t-e)/i;for(let k=0;k<=o;k++){const S=[],y=k/o,P=y*(t-e)+e;for(let N=0;N<=r;N++){const Y=N/r,ie=Y*l+s,te=Math.sin(ie),ne=Math.cos(ie);C.x=P*te,C.y=-y*i+g,C.z=P*ne,d.push(C.x,C.y,C.z),_.set(te,L,ne).normalize(),u.push(_.x,_.y,_.z),f.push(Y,1-y),S.push(m++)}x.push(S)}for(let k=0;k<r;k++)for(let S=0;S<o;S++){const y=x[S][k],P=x[S+1][k],N=x[S+1][k+1],Y=x[S][k+1];(e>0||S!==0)&&(h.push(y,P,Y),T+=3),(t>0||S!==o-1)&&(h.push(P,N,Y),T+=3)}c.addGroup(p,T,0),p+=T}function M(_){const C=m,T=new Ae,L=new O;let k=0;const S=_===!0?e:t,y=_===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,g*y,0),u.push(0,y,0),f.push(.5,.5),m++;const P=m;for(let N=0;N<=r;N++){const ie=N/r*l+s,te=Math.cos(ie),ne=Math.sin(ie);L.x=S*ne,L.y=g*y,L.z=S*te,d.push(L.x,L.y,L.z),u.push(0,y,0),T.x=te*.5+.5,T.y=ne*.5*y+.5,f.push(T.x,T.y),m++}for(let N=0;N<r;N++){const Y=C+N,ie=P+N;_===!0?h.push(ie,ie+1,Y):h.push(ie+1,ie,Y),k+=3}c.addGroup(p,k,_===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Kh extends Sn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const o=[],a=[];s(r),c(i),h(),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(o.slice(),3)),this.setAttribute("uv",new wt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function s(v){const M=new O,_=new O,C=new O;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],_),f(t[T+2],C),l(M,_,C,v)}function l(v,M,_,C){const T=C+1,L=[];for(let k=0;k<=T;k++){L[k]=[];const S=v.clone().lerp(_,k/T),y=M.clone().lerp(_,k/T),P=T-k;for(let N=0;N<=P;N++)N===0&&k===T?L[k][N]=S:L[k][N]=S.clone().lerp(y,N/P)}for(let k=0;k<T;k++)for(let S=0;S<2*(T-k)-1;S++){const y=Math.floor(S/2);S%2===0?(u(L[k][y+1]),u(L[k+1][y]),u(L[k][y])):(u(L[k][y+1]),u(L[k+1][y+1]),u(L[k+1][y]))}}function c(v){const M=new O;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(v),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const v=new O;for(let M=0;M<o.length;M+=3){v.x=o[M+0],v.y=o[M+1],v.z=o[M+2];const _=g(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;a.push(_,1-C)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const M=a[v+0],_=a[v+2],C=a[v+4],T=Math.max(M,_,C),L=Math.min(M,_,C);T>.9&&L<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function u(v){o.push(v.x,v.y,v.z)}function f(v,M){const _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){const v=new O,M=new O,_=new O,C=new O,T=new Ae,L=new Ae,k=new Ae;for(let S=0,y=0;S<o.length;S+=9,y+=6){v.set(o[S+0],o[S+1],o[S+2]),M.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),T.set(a[y+0],a[y+1]),L.set(a[y+2],a[y+3]),k.set(a[y+4],a[y+5]),C.copy(v).add(M).add(_).divideScalar(3);const P=g(C);x(T,y+0,v,P),x(L,y+2,M,P),x(k,y+4,_,P)}}function x(v,M,_,C){C<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kh(e.vertices,e.indices,e.radius,e.details)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let s=0,l=o-1,c;for(;s<=l;)if(r=Math.floor(s+(l-s)/2),c=i[r]-a,c<0)s=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(o-1);const h=i[r],u=i[r+1]-h,f=(a-h)/u;return(r+f)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const a=this.getPoint(r),s=this.getPoint(o),l=t||(a.isVector2?new Ae:new O);return l.copy(s).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new O,r=[],o=[],a=[],s=new O,l=new Rt;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new O)}o[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],s),a[0].crossVectors(r[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();const m=Math.acos(lt(r[f-1].dot(r[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(s,m))}a[f].crossVectors(r[f],o[f])}if(t===!0){let f=Math.acos(lt(o[0].dot(o[e]),-1,1));f/=e,r[0].dot(s.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Yh extends _i{constructor(e=0,t=0,i=1,r=1,o=0,a=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new Ae){const i=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);const s=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Gm extends Yh{constructor(e,t,i,r,o,a){super(e,t,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jh(){let n=0,e=0,t=0,i=0;function r(o,a,s,l){n=o,e=s,t=-3*o+3*a-2*s-l,i=2*o-2*a+s+l}return{initCatmullRom:function(o,a,s,l,c){r(a,s,c*(s-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,s,l,c,h,d){let u=(a-o)/c-(s-o)/(c+h)+(s-a)/h,f=(s-a)/h-(l-a)/(h+d)+(l-s)/d;u*=h,f*=h,r(a,s,u,f)},calc:function(o){const a=o*o,s=a*o;return n+e*o+t*a+i*s}}}const ha=new O,zc=new jh,Hc=new jh,Gc=new jh;class Vm extends _i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){const i=t,r=this.points,o=r.length,a=(o-(this.closed?0:1))*e;let s=Math.floor(a),l=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/o)+1)*o:l===0&&s===o-1&&(s=o-2,l=1);let c,h;this.closed||s>0?c=r[(s-1)%o]:(ha.subVectors(r[0],r[1]).add(r[0]),c=ha);const d=r[s%o],u=r[(s+1)%o];if(this.closed||s+2<o?h=r[(s+2)%o]:(ha.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=ha),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),zc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),Hc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),Gc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Gc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(zc.calc(l),Hc.calc(l),Gc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function au(n,e,t,i,r){const o=(i-e)*.5,a=(r-t)*.5,s=n*n,l=n*s;return(2*t-2*i+o+a)*l+(-3*t+3*i-2*o-a)*s+o*n+t}function Wm(n,e){const t=1-n;return t*t*e}function Xm(n,e){return 2*(1-n)*n*e}function qm(n,e){return n*n*e}function us(n,e,t,i){return Wm(n,e)+Xm(n,t)+qm(n,i)}function Km(n,e){const t=1-n;return t*t*t*e}function Ym(n,e){const t=1-n;return 3*t*t*n*e}function jm(n,e){return 3*(1-n)*n*n*e}function Jm(n,e){return n*n*n*e}function fs(n,e,t,i,r){return Km(n,e)+Ym(n,t)+jm(n,i)+Jm(n,r)}class Xf extends _i{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(fs(e,r.x,o.x,a.x,s.x),fs(e,r.y,o.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Zm extends _i{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(fs(e,r.x,o.x,a.x,s.x),fs(e,r.y,o.y,a.y,s.y),fs(e,r.z,o.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qf extends _i{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $m extends _i{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends _i{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(us(e,r.x,o.x,a.x),us(e,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yf extends _i{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(us(e,r.x,o.x,a.x),us(e,r.y,o.y,a.y),us(e,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,r=this.points,o=(r.length-1)*e,a=Math.floor(o),s=o-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(au(s,l.x,c.x,h.x,d.x),au(s,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var sh=Object.freeze({__proto__:null,ArcCurve:Gm,CatmullRomCurve3:Vm,CubicBezierCurve:Xf,CubicBezierCurve3:Zm,EllipseCurve:Yh,LineCurve:qf,LineCurve3:$m,QuadraticBezierCurve:Kf,QuadraticBezierCurve3:Yf,SplineCurve:jf});class Qm extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const a=r[o]-i,s=this.curves[o],l=s.getLength(),c=l===0?0:1-a/l;return s.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const a=o[r],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(s);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new sh[r.type]().fromJSON(r))}return this}}class cu extends Qm{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new qf(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const o=new Kf(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,a){const s=new Xf(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r),new Ae(o,a));return this.curves.push(s),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new jf(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,a){const s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,r,o,a),this}absarc(e,t,i,r,o,a){return this.absellipse(e,t,i,i,r,o,a),this}ellipse(e,t,i,r,o,a,s,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,o,a,s,l),this}absellipse(e,t,i,r,o,a,s,l){const c=new Yh(e,t,i,r,o,a,s,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cc extends cu{constructor(e){super(e),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new cu().fromJSON(r))}return this}}function e1(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let o=Jf(n,0,r,t,!0);const a=[];if(!o||o.next===o.prev)return a;let s,l,c;if(i&&(o=o1(n,e,o,t)),n.length>80*t){s=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<r;u+=t){const f=n[u],m=n[u+1];f<s&&(s=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-s,d-l),c=c!==0?32767/c:0}return Rs(o,a,t,s,l,c,0),a}function Jf(n,e,t,i,r){let o;if(r===g1(n,e,t,i)>0)for(let a=e;a<t;a+=i)o=lu(a/i|0,n[a],n[a+1],o);else for(let a=t-i;a>=e;a-=i)o=lu(a/i|0,n[a],n[a+1],o);return o&&Lo(o,o.next)&&(Ps(o),o=o.next),o}function Lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Lo(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ps(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Rs(n,e,t,i,r,o,a){if(!n)return;!a&&o&&h1(n,i,r,o);let s=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(o?n1(n,i,r,o):t1(n)){e.push(l.i,n.i,c.i),Ps(n),n=c.next,s=c.next;continue}if(n=c,n===s){a?a===1?(n=i1(Lr(n),e),Rs(n,e,t,i,r,o,2)):a===2&&r1(n,e,t,i,r,o):Rs(Lr(n),e,t,i,r,o,1);break}}}function t1(n){const e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;const r=e.x,o=t.x,a=i.x,s=e.y,l=t.y,c=i.y,h=Math.min(r,o,a),d=Math.min(s,l,c),u=Math.max(r,o,a),f=Math.max(s,l,c);let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&ns(r,s,o,l,a,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function n1(n,e,t,i){const r=n.prev,o=n,a=n.next;if(Bt(r,o,a)>=0)return!1;const s=r.x,l=o.x,c=a.x,h=r.y,d=o.y,u=a.y,f=Math.min(s,l,c),m=Math.min(h,d,u),x=Math.max(s,l,c),g=Math.max(h,d,u),p=ah(f,m,e,t,i),v=ah(x,g,e,t,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ns(s,h,l,d,c,u,M.x,M.y)&&Bt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ns(s,h,l,d,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ns(s,h,l,d,c,u,M.x,M.y)&&Bt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ns(s,h,l,d,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function i1(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Lo(i,r)&&$f(i,t,t.next,r)&&Cs(i,r)&&Cs(r,i)&&(e.push(i.i,t.i,r.i),Ps(t),Ps(t.next),t=n=r),t=t.next}while(t!==n);return Lr(t)}function r1(n,e,t,i,r,o){let a=n;do{let s=a.next.next;for(;s!==a.prev;){if(a.i!==s.i&&f1(a,s)){let l=Qf(a,s);a=Lr(a,a.next),l=Lr(l,l.next),Rs(a,e,t,i,r,o,0),Rs(l,e,t,i,r,o,0);return}s=s.next}a=a.next}while(a!==n)}function o1(n,e,t,i){const r=[];for(let o=0,a=e.length;o<a;o++){const s=e[o]*i,l=o<a-1?e[o+1]*i:n.length,c=Jf(n,s,l,i,!1);c===c.next&&(c.steiner=!0),r.push(u1(c))}r.sort(s1);for(let o=0;o<r.length;o++)t=a1(r[o],t);return t}function s1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function a1(n,e){const t=c1(n,e);if(!t)return e;const i=Qf(t,n);return Lr(i,i.next),Lr(t,t.next)}function c1(n,e){let t=e;const i=n.x,r=n.y;let o=-1/0,a;if(Lo(n,t))return t;do{if(Lo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>o&&(o=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const s=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Zf(r<c?i:o,r,l,c,r<c?o:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Cs(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&l1(a,t)))&&(a=t,h=d)}t=t.next}while(t!==s);return a}function l1(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function h1(n,e,t,i){let r=n;do r.z===0&&(r.z=ah(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,d1(r)}function d1(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let a=i,s=0;for(let c=0;c<t&&(s++,a=a.nextZ,!!a);c++);let l=t;for(;s>0||l>0&&a;)s!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,s--):(r=a,a=a.nextZ,l--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=a}o.nextZ=null,t*=2}while(e>1);return n}function ah(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function u1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zf(n,e,t,i,r,o,a,s){return(r-a)*(e-s)>=(n-a)*(o-s)&&(n-a)*(i-s)>=(t-a)*(e-s)&&(t-a)*(o-s)>=(r-a)*(i-s)}function ns(n,e,t,i,r,o,a,s){return!(n===a&&e===s)&&Zf(n,e,t,i,r,o,a,s)}function f1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!p1(n,e)&&(Cs(n,e)&&Cs(e,n)&&m1(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Lo(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Lo(n,e){return n.x===e.x&&n.y===e.y}function $f(n,e,t,i){const r=ua(Bt(n,e,t)),o=ua(Bt(n,e,i)),a=ua(Bt(t,i,n)),s=ua(Bt(t,i,e));return!!(r!==o&&a!==s||r===0&&da(n,t,e)||o===0&&da(n,i,e)||a===0&&da(t,n,i)||s===0&&da(t,e,i))}function da(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ua(n){return n>0?1:n<0?-1:0}function p1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Cs(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function m1(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Qf(n,e){const t=ch(n.i,n.x,n.y),i=ch(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function lu(n,e,t,i){const r=ch(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ch(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g1(n,e,t,i){let r=0;for(let o=e,a=t-i;o<t;o+=i)r+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return r}class x1{static triangulate(e,t,i=2){return e1(e,t,i)}}class ho{static area(e){const t=e.length;let i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return ho.area(e)<0}static triangulateShape(e,t){const i=[],r=[],o=[];hu(e),du(i,e);let a=e.length;t.forEach(hu);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,du(i,t[l]);const s=x1.triangulate(i,r);for(let l=0;l<s.length;l+=3)o.push(s.slice(l,l+3));return o}}function hu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function du(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Fs extends Sn{constructor(e=new cc([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],o=[];for(let s=0,l=e.length;s<l;s++){const c=e[s];a(c)}this.setAttribute("position",new wt(r,3)),this.setAttribute("uv",new wt(o,2)),this.computeVertexNormals();function a(s){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:v1;let M,_=!1,C,T,L,k;p&&(M=p.getSpacedPoints(h),_=!0,u=!1,C=p.computeFrenetFrames(h,!1),T=new O,L=new O,k=new O),u||(g=0,f=0,m=0,x=0);const S=s.extractPoints(c);let y=S.shape;const P=S.holes;if(!ho.isClockWise(y)){y=y.reverse();for(let j=0,Z=P.length;j<Z;j++){const R=P[j];ho.isClockWise(R)&&(P[j]=R.reverse())}}function Y(j){const R=10000000000000001e-36;let D=j[0];for(let U=1;U<=j.length;U++){const z=U%j.length,G=j[z],ce=G.x-D.x,ge=G.y-D.y,w=ce*ce+ge*ge,b=Math.max(Math.abs(G.x),Math.abs(G.y),Math.abs(D.x),Math.abs(D.y)),H=R*b*b;if(w<=H){j.splice(z,1),U--;continue}D=G}}Y(y),P.forEach(Y);const ie=P.length,te=y;for(let j=0;j<ie;j++){const Z=P[j];y=y.concat(Z)}function ne(j,Z,R){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,R)}const se=y.length;function $(j,Z,R){let D,U,z;const G=j.x-Z.x,ce=j.y-Z.y,ge=R.x-j.x,w=R.y-j.y,b=G*G+ce*ce,H=G*w-ce*ge;if(Math.abs(H)>Number.EPSILON){const ee=Math.sqrt(b),ve=Math.sqrt(ge*ge+w*w),ae=Z.x-ce/ee,Xe=Z.y+G/ee,Re=R.x-w/ve,Ge=R.y+ge/ve,Ve=((Re-ae)*w-(Ge-Xe)*ge)/(G*w-ce*ge);D=ae+G*Ve-j.x,U=Xe+ce*Ve-j.y;const Se=D*D+U*U;if(Se<=2)return new Ae(D,U);z=Math.sqrt(Se/2)}else{let ee=!1;G>Number.EPSILON?ge>Number.EPSILON&&(ee=!0):G<-Number.EPSILON?ge<-Number.EPSILON&&(ee=!0):Math.sign(ce)===Math.sign(w)&&(ee=!0),ee?(D=-ce,U=G,z=Math.sqrt(b)):(D=G,U=ce,z=Math.sqrt(b/2))}return new Ae(D/z,U/z)}const X=[];for(let j=0,Z=te.length,R=Z-1,D=j+1;j<Z;j++,R++,D++)R===Z&&(R=0),D===Z&&(D=0),X[j]=$(te[j],te[R],te[D]);const le=[];let F,J=X.concat();for(let j=0,Z=ie;j<Z;j++){const R=P[j];F=[];for(let D=0,U=R.length,z=U-1,G=D+1;D<U;D++,z++,G++)z===U&&(z=0),G===U&&(G=0),F[D]=$(R[D],R[z],R[G]);le.push(F),J=J.concat(F)}let q;if(g===0)q=ho.triangulateShape(te,P);else{const j=[],Z=[];for(let R=0;R<g;R++){const D=R/g,U=f*Math.cos(D*Math.PI/2),z=m*Math.sin(D*Math.PI/2)+x;for(let G=0,ce=te.length;G<ce;G++){const ge=ne(te[G],X[G],z);_e(ge.x,ge.y,-U),D===0&&j.push(ge)}for(let G=0,ce=ie;G<ce;G++){const ge=P[G];F=le[G];const w=[];for(let b=0,H=ge.length;b<H;b++){const ee=ne(ge[b],F[b],z);_e(ee.x,ee.y,-U),D===0&&w.push(ee)}D===0&&Z.push(w)}}q=ho.triangulateShape(j,Z)}const me=q.length,de=m+x;for(let j=0;j<se;j++){const Z=u?ne(y[j],J[j],de):y[j];_?(L.copy(C.normals[0]).multiplyScalar(Z.x),T.copy(C.binormals[0]).multiplyScalar(Z.y),k.copy(M[0]).add(L).add(T),_e(k.x,k.y,k.z)):_e(Z.x,Z.y,0)}for(let j=1;j<=h;j++)for(let Z=0;Z<se;Z++){const R=u?ne(y[Z],J[Z],de):y[Z];_?(L.copy(C.normals[j]).multiplyScalar(R.x),T.copy(C.binormals[j]).multiplyScalar(R.y),k.copy(M[j]).add(L).add(T),_e(k.x,k.y,k.z)):_e(R.x,R.y,d/h*j)}for(let j=g-1;j>=0;j--){const Z=j/g,R=f*Math.cos(Z*Math.PI/2),D=m*Math.sin(Z*Math.PI/2)+x;for(let U=0,z=te.length;U<z;U++){const G=ne(te[U],X[U],D);_e(G.x,G.y,d+R)}for(let U=0,z=P.length;U<z;U++){const G=P[U];F=le[U];for(let ce=0,ge=G.length;ce<ge;ce++){const w=ne(G[ce],F[ce],D);_?_e(w.x,w.y+M[h-1].y,M[h-1].x+R):_e(w.x,w.y,d+R)}}}V(),Q();function V(){const j=r.length/3;if(u){let Z=0,R=se*Z;for(let D=0;D<me;D++){const U=q[D];I(U[2]+R,U[1]+R,U[0]+R)}Z=h+g*2,R=se*Z;for(let D=0;D<me;D++){const U=q[D];I(U[0]+R,U[1]+R,U[2]+R)}}else{for(let Z=0;Z<me;Z++){const R=q[Z];I(R[2],R[1],R[0])}for(let Z=0;Z<me;Z++){const R=q[Z];I(R[0]+se*h,R[1]+se*h,R[2]+se*h)}}i.addGroup(j,r.length/3-j,0)}function Q(){const j=r.length/3;let Z=0;ue(te,Z),Z+=te.length;for(let R=0,D=P.length;R<D;R++){const U=P[R];ue(U,Z),Z+=U.length}i.addGroup(j,r.length/3-j,1)}function ue(j,Z){let R=j.length;for(;--R>=0;){const D=R;let U=R-1;U<0&&(U=j.length-1);for(let z=0,G=h+g*2;z<G;z++){const ce=se*z,ge=se*(z+1),w=Z+D+ce,b=Z+U+ce,H=Z+U+ge,ee=Z+D+ge;pe(w,b,H,ee)}}}function _e(j,Z,R){l.push(j),l.push(Z),l.push(R)}function I(j,Z,R){be(j),be(Z),be(R);const D=r.length/3,U=v.generateTopUV(i,r,D-3,D-2,D-1);A(U[0]),A(U[1]),A(U[2])}function pe(j,Z,R,D){be(j),be(Z),be(D),be(Z),be(R),be(D);const U=r.length/3,z=v.generateSideWallUV(i,r,U-6,U-3,U-2,U-1);A(z[0]),A(z[1]),A(z[3]),A(z[1]),A(z[2]),A(z[3])}function be(j){r.push(l[j*3+0]),r.push(l[j*3+1]),r.push(l[j*3+2])}function A(j){o.push(j.x),o.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return _1(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,a=e.shapes.length;o<a;o++){const s=t[e.shapes[o]];i.push(s)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new sh[r.type]().fromJSON(r)),new Fs(i,e.options)}}const v1={generateTopUV:function(n,e,t,i,r){const o=e[t*3],a=e[t*3+1],s=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new Ae(o,a),new Ae(s,l),new Ae(c,h)]},generateSideWallUV:function(n,e,t,i,r,o){const a=e[t*3],s=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(s-h)<Math.abs(a-c)?[new Ae(a,1-l),new Ae(c,1-d),new Ae(u,1-m),new Ae(x,1-p)]:[new Ae(s,1-l),new Ae(h,1-d),new Ae(f,1-m),new Ae(g,1-p)]}};function _1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Jh extends Kh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jh(e.radius,e.detail)}}class Os extends Sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,a=t/2,s=Math.floor(i),l=Math.floor(r),c=s+1,h=l+1,d=e/s,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let M=0;M<c;M++){const _=M*d-o;m.push(_,-v,0),x.push(0,0,1),g.push(M/s),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<s;v++){const M=v+c*p,_=v+c*(p+1),C=v+1+c*(p+1),T=v+1+c*p;f.push(M,_,T),f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zh extends Sn{constructor(e=.5,t=1,i=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const s=[],l=[],c=[],h=[];let d=e;const u=(t-e)/r,f=new O,m=new Ae;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const p=o+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<r;x++){const g=x*(i+1);for(let p=0;p<i;p++){const v=p+g,M=v,_=v+i+1,C=v+i+2,T=v+1;s.push(M,_,T),s.push(_,C,T)}}this.setIndex(s),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bs extends Sn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+s,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const v=[],M=p/i;let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){const T=C/t;d.x=-e*Math.cos(r+T*o)*Math.sin(a+M*s),d.y=e*Math.cos(a+M*s),d.z=e*Math.sin(r+T*o)*Math.sin(a+M*s),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+_,1-M),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const M=h[p][v+1],_=h[p][v],C=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(M,_,T),(p!==i-1||l<Math.PI)&&f.push(_,C,T)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $h extends Sn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const a=[],s=[],l=[],c=[],h=new O,d=new O,u=new O;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){const x=m/r*o,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),s.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){const x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,v=(r+1)*f+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new wt(s,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class y1 extends Bo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ct(16777215),this.specular=new ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zo extends Bo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class b1 extends Bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class M1 extends Bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qh extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class S1 extends Qh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Vc=new Rt,uu=new O,fu=new O;class ep{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qh,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pu=new Rt,$o=new O,Wc=new O;class w1 extends ep{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),$o.setFromMatrixPosition(e.matrixWorld),i.position.copy($o),Wc.copy(i.position),Wc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Wc),i.updateMatrixWorld(),r.makeTranslation(-$o.x,-$o.y,-$o.z),pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,i.coordinateSystem,i.reversedDepth)}}class ed extends Qh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new w1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tp extends zf{constructor(e=-1,t=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,a=i+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class E1 extends ep{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T1 extends Qh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new E1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class A1 extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const mu=new Rt;class np{constructor(e,t,i=0,r=1/0){this.ray=new Uf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Vh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,i=[]){return lh(e,this,i,t),i.sort(gu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)lh(e[r],this,i,t);return i.sort(gu),i}}function gu(n,e){return n.distance-e.distance}function lh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let a=0,s=o.length;a<s;a++)lh(o[a],e,t,!0)}}function xu(n,e,t,i){const r=R1(i);switch(t){case Cf:return n*e;case Nh:return n*e/r.components*r.byteLength;case Fh:return n*e/r.components*r.byteLength;case Lf:return n*e*2/r.components*r.byteLength;case Oh:return n*e*2/r.components*r.byteLength;case Pf:return n*e*3/r.components*r.byteLength;case ni:return n*e*4/r.components*r.byteLength;case Bh:return n*e*4/r.components*r.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case kl:case Il:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ql:case eh:case th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R1(n){switch(n){case xi:case Ef:return{byteLength:1,components:1};case Ms:case Tf:case Us:return{byteLength:2,components:1};case Ih:case Uh:return{byteLength:2,components:4};case Rr:case Dh:case ui:return{byteLength:4,components:1};case Af:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ip(){let n=null,e=!1,t=null,i=null;function r(o,a){t(o,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function C1(n){const e=new WeakMap;function t(s,l){const c=s.array,h=s.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),s.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function a(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:r,remove:o,update:a}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Rg=`struct PhysicalMaterial {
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
}`,Cg=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`#include <common>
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
}`,Nx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,$x=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,e2=`#define STANDARD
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
}`,t2=`#define TOON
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
}`,n2=`#define TOON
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
}`,i2=`uniform float size;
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
}`,r2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,s2=`uniform vec3 color;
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
}`,a2=`uniform float rotation;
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
}`,c2=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:P1,alphahash_pars_fragment:L1,alphamap_fragment:k1,alphamap_pars_fragment:D1,alphatest_fragment:I1,alphatest_pars_fragment:U1,aomap_fragment:N1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:H1,bsdfs:G1,iridescence_fragment:V1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:Y1,color_fragment:j1,color_pars_fragment:J1,color_pars_vertex:Z1,color_vertex:$1,common:Q1,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:rg,emissivemap_pars_fragment:og,colorspace_fragment:sg,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:vg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:bg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Ug,map_fragment:Ng,map_pars_fragment:Fg,map_particle_fragment:Og,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Kg,normal_fragment_maps:Yg,normal_pars_fragment:jg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:rx,premultiplied_alpha_fragment:ox,project_vertex:sx,dithering_fragment:ax,dithering_pars_fragment:cx,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:vx,specularmap_fragment:_x,specularmap_pars_fragment:yx,tonemapping_fragment:bx,tonemapping_pars_fragment:Mx,transmission_fragment:Sx,transmission_pars_fragment:wx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Px,backgroundCube_vert:Lx,backgroundCube_frag:kx,cube_vert:Dx,cube_frag:Ix,depth_vert:Ux,depth_frag:Nx,distanceRGBA_vert:Fx,distanceRGBA_frag:Ox,equirect_vert:Bx,equirect_frag:zx,linedashed_vert:Hx,linedashed_frag:Gx,meshbasic_vert:Vx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Kx,meshmatcap_frag:Yx,meshnormal_vert:jx,meshnormal_frag:Jx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Qx,meshphysical_frag:e2,meshtoon_vert:t2,meshtoon_frag:n2,points_vert:i2,points_frag:r2,shadow_vert:o2,shadow_frag:s2,sprite_vert:a2,sprite_frag:c2},ke={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},li={basic:{uniforms:mn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:mn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:mn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:mn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:mn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new ct(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:mn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:mn([ke.points,ke.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:mn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:mn([ke.common,ke.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:mn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:mn([ke.sprite,ke.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:mn([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:mn([ke.lights,ke.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};li.physical={uniforms:mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const fa={r:0,b:0,g:0},fr=new Yn,l2=new Rt;function h2(n,e,t,i,r,o,a){const s=new ct(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1;const C=m(M);C===null?p(s,l):C&&C.isColor&&(p(C,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){const C=m(_);C&&(C.isCubeTexture||C.mapping===ac)?(h===void 0&&(h=new St(new zi(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Po(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fr.copy(_.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(fr)),h.material.toneMapped=mt.getTransfer(C.colorSpace)!==Tt,(d!==C||u!==C.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=C,u=C.version,f=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new St(new Os(2,2),new Bi({name:"BackgroundMaterial",uniforms:Po(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=mt.getTransfer(C.colorSpace)!==Tt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||u!==C.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=C,u=C.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(fa,Bf(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,_=1){s.set(M),l=_,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(s,l)},render:x,addToRenderList:g,dispose:v}}function d2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let o=r,a=!1;function s(y,P,N,Y,ie){let te=!1;const ne=d(Y,N,P);o!==ne&&(o=ne,c(o.object)),te=f(y,Y,N,ie),te&&m(y,Y,N,ie),ie!==null&&e.update(ie,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,_(y,P,N,Y),ie!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function d(y,P,N){const Y=N.wireframe===!0;let ie=i[y.id];ie===void 0&&(ie={},i[y.id]=ie);let te=ie[P.id];te===void 0&&(te={},ie[P.id]=te);let ne=te[Y];return ne===void 0&&(ne=u(l()),te[Y]=ne),ne}function u(y){const P=[],N=[],Y=[];for(let ie=0;ie<t;ie++)P[ie]=0,N[ie]=0,Y[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:Y,object:y,attributes:{},index:null}}function f(y,P,N,Y){const ie=o.attributes,te=P.attributes;let ne=0;const se=N.getAttributes();for(const $ in se)if(se[$].location>=0){const le=ie[$];let F=te[$];if(F===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),le===void 0||le.attribute!==F||F&&le.data!==F.data)return!0;ne++}return o.attributesNum!==ne||o.index!==Y}function m(y,P,N,Y){const ie={},te=P.attributes;let ne=0;const se=N.getAttributes();for(const $ in se)if(se[$].location>=0){let le=te[$];le===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));const F={};F.attribute=le,le&&le.data&&(F.data=le.data),ie[$]=F,ne++}o.attributes=ie,o.attributesNum=ne,o.index=Y}function x(){const y=o.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const N=o.newAttributes,Y=o.enabledAttributes,ie=o.attributeDivisors;N[y]=1,Y[y]===0&&(n.enableVertexAttribArray(y),Y[y]=1),ie[y]!==P&&(n.vertexAttribDivisor(y,P),ie[y]=P)}function v(){const y=o.newAttributes,P=o.enabledAttributes;for(let N=0,Y=P.length;N<Y;N++)P[N]!==y[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(y,P,N,Y,ie,te,ne){ne===!0?n.vertexAttribIPointer(y,P,N,ie,te):n.vertexAttribPointer(y,P,N,Y,ie,te)}function _(y,P,N,Y){x();const ie=Y.attributes,te=N.getAttributes(),ne=P.defaultAttributeValues;for(const se in te){const $=te[se];if($.location>=0){let X=ie[se];if(X===void 0&&(se==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),se==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){const le=X.normalized,F=X.itemSize,J=e.get(X);if(J===void 0)continue;const q=J.buffer,me=J.type,de=J.bytesPerElement,V=me===n.INT||me===n.UNSIGNED_INT||X.gpuType===Dh;if(X.isInterleavedBufferAttribute){const Q=X.data,ue=Q.stride,_e=X.offset;if(Q.isInstancedInterleavedBuffer){for(let I=0;I<$.locationSize;I++)p($.location+I,Q.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let I=0;I<$.locationSize;I++)g($.location+I);n.bindBuffer(n.ARRAY_BUFFER,q);for(let I=0;I<$.locationSize;I++)M($.location+I,F/$.locationSize,me,le,ue*de,(_e+F/$.locationSize*I)*de,V)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<$.locationSize;Q++)p($.location+Q,X.meshPerAttribute);y.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<$.locationSize;Q++)g($.location+Q);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Q=0;Q<$.locationSize;Q++)M($.location+Q,F/$.locationSize,me,le,F*de,F/$.locationSize*Q*de,V)}}else if(ne!==void 0){const le=ne[se];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv($.location,le);break;case 3:n.vertexAttrib3fv($.location,le);break;case 4:n.vertexAttrib4fv($.location,le);break;default:n.vertexAttrib1fv($.location,le)}}}}v()}function C(){k();for(const y in i){const P=i[y];for(const N in P){const Y=P[N];for(const ie in Y)h(Y[ie].object),delete Y[ie];delete P[N]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const N in P){const Y=P[N];for(const ie in Y)h(Y[ie].object),delete Y[ie];delete P[N]}delete i[y.id]}function L(y){for(const P in i){const N=i[P];if(N[y.id]===void 0)continue;const Y=N[y.id];for(const ie in Y)h(Y[ie].object),delete Y[ie];delete N[y.id]}}function k(){S(),a=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:k,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function u2(n,e,t){let i;function r(c){i=c}function o(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function s(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function f2(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(L){return!(L!==ni&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(L){const k=L===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==xi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==ui&&!k)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:T}}function p2(n){const e=this;let t=null,i=0,r=!1,o=!1;const a=new gr,s=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||o&&!g)o?h(null):c();else{const v=o?0:i,M=v*4;let _=p.clippingState||null;l.value=_,_=h(m,u,M,f);for(let C=0;C!==M;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=f+x*4,v=u.matrixWorldInverse;s.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(d[M]).applyMatrix4(v,s),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function m2(n){let e=new WeakMap;function t(a,s){return s===Rl?a.mapping=Ao:s===Cl&&(a.mapping=Ro),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Rl||s===Cl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Im(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const uo=4,vu=[.125,.215,.35,.446,.526,.582],br=20,Xc=new tp,_u=new ct;let qc=null,Kc=0,Yc=0,jc=!1;const xr=(1+Math.sqrt(5))/2,eo=1/xr,yu=[new O(-xr,eo,0),new O(xr,eo,0),new O(-eo,0,xr),new O(eo,0,xr),new O(0,xr,-eo),new O(0,xr,eo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],g2=new O;class bu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:a=256,position:s=g2}=o;qc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Kc,Yc),this._renderer.xr.enabled=jc,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ao||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:Us,format:ni,colorSpace:Co,depthBuffer:!1},r=Mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x2(o)),this._blurMaterial=v2(o,e,t)}return r}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Xc)}_sceneToCubeUV(e,t,i,r,o){const l=new An(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(_u),d.toneMapping=tr,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new Mn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new St(new zi,x);let p=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(_u),p=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[M],o.y,o.z)):_===1?(l.up.set(0,0,c[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[M],o.z)):(l.up.set(0,c[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[M]));const C=this._cubeSize;pa(r,_*C,M>2?C:0,C,C),d.setRenderTarget(r),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ao||e.mapping===Ro;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;const l=this._cubeSize;pa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Xc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=yu[(r-o-1)%yu.length];this._blur(e,o-1,o,a,s)}t.autoClear=i}_blur(e,t,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",o),this._halfBlur(a,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,a,s){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new St(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*br-1),x=o/m,g=isFinite(o)?1+Math.floor(h*x):br;g>br&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${br}`);const p=[];let v=0;for(let L=0;L<br;++L){const k=L/x,S=Math.exp(-k*k/2);p.push(S),L===0?v+=S:L<g&&(v+=2*S)}for(let L=0;L<p.length;L++)p[L]=p[L]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const _=this._sizeLods[r],C=3*_*(r>M-uo?r-M+uo:0),T=4*(this._cubeSize-_);pa(t,C,T,3*_,2*_),l.setRenderTarget(t),l.render(d,Xc)}}function x2(n){const e=[],t=[],i=[];let r=n;const o=n-uo+1+vu.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);t.push(s);let l=1/s;a>n-uo?l=vu[a-n+uo-1]:a===0&&(l=0),i.push(l);const c=1/(s-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),M=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){const L=T%3*2/3-1,k=T>2?0:-1,S=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];v.set(S,x*m*T),M.set(u,g*m*T);const y=[T,T,T,T,T,T];_.set(y,p*m*T)}const C=new Sn;C.setAttribute("position",new oi(v,x)),C.setAttribute("uv",new oi(M,g)),C.setAttribute("faceIndex",new oi(_,p)),e.push(C),r>uo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Mu(n,e,t){const i=new Cr(n,e,t);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function v2(n,e,t){const i=new Float32Array(br),r=new O(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:td(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Su(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function wu(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function _2(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const l=s.mapping,c=l===Rl||l===Cl,h=l===Ao||l===Ro;if(c||h){let d=e.get(s);const u=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new bu(n)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{const f=s.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new bu(n)),d=c?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function r(s){let l=0;const c=6;for(let h=0;h<c;h++)s[h]!==void 0&&l++;return l===c}function o(s){const l=s.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function y2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function b2(n,e,t,i){const r={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete r[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){const C=v[M+0],T=v[M+1],L=v[M+2];u.push(C,T,T,L,L,C)}}else if(m!==void 0){const v=m.array;x=m.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const C=M+0,T=M+1,L=M+2;u.push(C,T,T,L,L,C)}}else return;const g=new(Df(u)?Of:Ff)(u,1);g.version=x;const p=o.get(d);p&&e.remove(p),o.set(d,g)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:s,update:l,getWireframeAttribute:h}}function M2(n,e,t){let i;function r(u){i=u}let o,a;function s(u){o=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,o,u*a),t.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,u*a,m),t.update(f,i,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function S2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function w2(n,e,t){const i=new WeakMap,r=new At;function o(a,s,l){const c=a.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(s);if(u===void 0||u.count!==d){let y=function(){k.dispose(),i.delete(s),s.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let C=s.attributes.position.count*_,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const L=new Float32Array(C*T*4*d),k=new If(L,C,T,d);k.type=ui,k.needsUpdate=!0;const S=_*4;for(let P=0;P<d;P++){const N=p[P],Y=v[P],ie=M[P],te=C*T*4*P;for(let ne=0;ne<N.count;ne++){const se=ne*S;m===!0&&(r.fromBufferAttribute(N,ne),L[te+se+0]=r.x,L[te+se+1]=r.y,L[te+se+2]=r.z,L[te+se+3]=0),x===!0&&(r.fromBufferAttribute(Y,ne),L[te+se+4]=r.x,L[te+se+5]=r.y,L[te+se+6]=r.z,L[te+se+7]=0),g===!0&&(r.fromBufferAttribute(ie,ne),L[te+se+8]=r.x,L[te+se+9]=r.y,L[te+se+10]=r.z,L[te+se+11]=ie.itemSize===4?r.w:1)}}u={count:d,texture:k,size:new Ae(C,T)},i.set(s,u),s.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=s.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function E2(n,e,t,i){let r=new WeakMap;function o(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const rp=new dn,Eu=new Vf(1,1),op=new If,sp=new xm,ap=new Hf,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Ho(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=Tu[r];if(o===void 0&&(o=new Float32Array(r),Tu[r]=o),e!==0){i.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,n[a].toArray(o,s)}return o}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lc(n,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function R2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function C2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function P2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),Qt(t,i)}}function L2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),Qt(t,i)}}function k2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Ru.set(i),n.uniformMatrix4fv(this.addr,!1,Ru),Qt(t,i)}}function D2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function I2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function U2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function N2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function F2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function O2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function B2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function H2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=kf,o=Eu):o=rp,t.setTexture2D(e||o,r)}function G2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sp,r)}function V2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ap,r)}function W2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||op,r)}function X2(n){switch(n){case 5126:return T2;case 35664:return A2;case 35665:return R2;case 35666:return C2;case 35674:return P2;case 35675:return L2;case 35676:return k2;case 5124:case 35670:return D2;case 35667:case 35671:return I2;case 35668:case 35672:return U2;case 35669:case 35673:return N2;case 5125:return F2;case 36294:return O2;case 36295:return B2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return W2}}function q2(n,e){n.uniform1fv(this.addr,e)}function K2(n,e){const t=Ho(e,this.size,2);n.uniform2fv(this.addr,t)}function Y2(n,e){const t=Ho(e,this.size,3);n.uniform3fv(this.addr,t)}function j2(n,e){const t=Ho(e,this.size,4);n.uniform4fv(this.addr,t)}function J2(n,e){const t=Ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z2(n,e){const t=Ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $2(n,e){const t=Ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Q2(n,e){n.uniform1iv(this.addr,e)}function ev(n,e){n.uniform2iv(this.addr,e)}function tv(n,e){n.uniform3iv(this.addr,e)}function nv(n,e){n.uniform4iv(this.addr,e)}function iv(n,e){n.uniform1uiv(this.addr,e)}function rv(n,e){n.uniform2uiv(this.addr,e)}function ov(n,e){n.uniform3uiv(this.addr,e)}function sv(n,e){n.uniform4uiv(this.addr,e)}function av(n,e,t){const i=this.cache,r=e.length,o=lc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||rp,o[a])}function cv(n,e,t){const i=this.cache,r=e.length,o=lc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||sp,o[a])}function lv(n,e,t){const i=this.cache,r=e.length,o=lc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ap,o[a])}function hv(n,e,t){const i=this.cache,r=e.length,o=lc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||op,o[a])}function dv(n){switch(n){case 5126:return q2;case 35664:return K2;case 35665:return Y2;case 35666:return j2;case 35674:return J2;case 35675:return Z2;case 35676:return $2;case 5124:case 35670:return Q2;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return rv;case 36295:return ov;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}class uv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X2(t.type)}}class fv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}}class pv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(e,t[s.id],i)}}}const Jc=/(\w+)(\])?(\[|\.)?/g;function Lu(n,e){n.seq.push(e),n.map[e.id]=e}function mv(n,e,t){const i=n.name,r=i.length;for(Jc.lastIndex=0;;){const o=Jc.exec(i),a=Jc.lastIndex;let s=o[1];const l=o[2]==="]",c=o[3];if(l&&(s=s|0),c===void 0||c==="["&&a+2===r){Lu(t,c===void 0?new uv(s,n,e):new fv(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new pv(s),Lu(t,d)),t=d}}}class Ta{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);mv(o,a,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,a=t.length;o!==a;++o){const s=t[o],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ku(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gv=37297;let xv=0;function vv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const Du=new st;function _v(n){mt._getMatrix(Du,mt.workingColorSpace,n);const e=`mat3( ${Du.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Iu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+vv(n.getShaderSource(e),s)}else return o}function yv(n,e){const t=_v(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(n,e){let t;switch(e){case P0:t="Linear";break;case L0:t="Reinhard";break;case k0:t="Cineon";break;case D0:t="ACESFilmic";break;case U0:t="AgX";break;case N0:t="Neutral";break;case I0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ma=new O;function Mv(){mt.getLuminanceCoefficients(ma);const n=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function wv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ev(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),a=o.name;let s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:s}}return t}function is(n){return n!==""}function Uu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(Tv,Rv)}const Av=new Map;function Rv(n,e){let t=at[e];if(t===void 0){const i=Av.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hh(t)}const Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(Cv,Pv)}function Pv(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Ou(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Lv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function kv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ao:case Ro:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function Iv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case R0:e="ENVMAP_BLENDING_MIX";break;case C0:e="ENVMAP_BLENDING_ADD";break}return e}function Uv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Nv(n,e,t,i){const r=n.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const l=Lv(t),c=kv(t),h=Dv(t),d=Iv(t),u=Uv(t),f=Sv(t),m=wv(o),x=r.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(is).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(is).join(`
`),p.length>0&&(p+=`
`)):(g=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),p=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?at.tonemapping_pars_fragment:"",t.toneMapping!==tr?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),Mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(is).join(`
`)),a=hh(a),a=Uu(a,t),a=Nu(a,t),s=hh(s),s=Uu(s,t),s=Nu(s,t),a=Fu(a),s=Fu(s),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+g+a,_=v+p+s,C=ku(r,r.VERTEX_SHADER,M),T=ku(r,r.FRAGMENT_SHADER,_);r.attachShader(x,C),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function L(P){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",Y=r.getShaderInfoLog(C)||"",ie=r.getShaderInfoLog(T)||"",te=N.trim(),ne=Y.trim(),se=ie.trim();let $=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,C,T);else{const le=Iu(r,C,"vertex"),F=Iu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+te+`
`+le+`
`+F)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(ne===""||se==="")&&(X=!1);X&&(P.diagnostics={runnable:$,programLog:te,vertexShader:{log:ne,prefix:g},fragmentShader:{log:se,prefix:p}})}r.deleteShader(C),r.deleteShader(T),k=new Ta(r,x),S=Ev(r,x)}let k;this.getUniforms=function(){return k===void 0&&L(this),k};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,gv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}let Fv=0;class Ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Bv(e),t.set(e,i)),i}}class Bv{constructor(e){this.id=Fv++,this.code=e,this.usedTimes=0}}function zv(n,e,t,i,r,o,a){const s=new Vh,l=new Ov,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,P,N,Y){const ie=N.fog,te=Y.geometry,ne=S.isMeshStandardMaterial?N.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||ne),$=se&&se.mapping===ac?se.image.height:null,X=m[S.type];S.precision!==null&&(f=r.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const le=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,F=le!==void 0?le.length:0;let J=0;te.morphAttributes.position!==void 0&&(J=1),te.morphAttributes.normal!==void 0&&(J=2),te.morphAttributes.color!==void 0&&(J=3);let q,me,de,V;if(X){const bt=li[X];q=bt.vertexShader,me=bt.fragmentShader}else q=S.vertexShader,me=S.fragmentShader,l.update(S),de=l.getVertexShaderID(S),V=l.getFragmentShaderID(S);const Q=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),_e=Y.isInstancedMesh===!0,I=Y.isBatchedMesh===!0,pe=!!S.map,be=!!S.matcap,A=!!se,j=!!S.aoMap,Z=!!S.lightMap,R=!!S.bumpMap,D=!!S.normalMap,U=!!S.displacementMap,z=!!S.emissiveMap,G=!!S.metalnessMap,ce=!!S.roughnessMap,ge=S.anisotropy>0,w=S.clearcoat>0,b=S.dispersion>0,H=S.iridescence>0,ee=S.sheen>0,ve=S.transmission>0,ae=ge&&!!S.anisotropyMap,Xe=w&&!!S.clearcoatMap,Re=w&&!!S.clearcoatNormalMap,Ge=w&&!!S.clearcoatRoughnessMap,Ve=H&&!!S.iridescenceMap,Se=H&&!!S.iridescenceThicknessMap,Fe=ee&&!!S.sheenColorMap,et=ee&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,Ie=!!S.specularColorMap,ot=!!S.specularIntensityMap,B=ve&&!!S.transmissionMap,Te=ve&&!!S.thicknessMap,Pe=!!S.gradientMap,Be=!!S.alphaMap,we=S.alphaTest>0,xe=!!S.alphaHash,We=!!S.extensions;let it=tr;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(it=n.toneMapping);const Dt={shaderID:X,shaderType:S.type,shaderName:S.name,vertexShader:q,fragmentShader:me,defines:S.defines,customVertexShaderID:de,customFragmentShaderID:V,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:I,batchingColor:I&&Y._colorsTexture!==null,instancing:_e,instancingColor:_e&&Y.instanceColor!==null,instancingMorph:_e&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Co,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:be,envMap:A,envMapMode:A&&se.mapping,envMapCubeUVHeight:$,aoMap:j,lightMap:Z,bumpMap:R,normalMap:D,displacementMap:u&&U,emissiveMap:z,normalMapObjectSpace:D&&S.normalMapType===z0,normalMapTangentSpace:D&&S.normalMapType===zh,metalnessMap:G,roughnessMap:ce,anisotropy:ge,anisotropyMap:ae,clearcoat:w,clearcoatMap:Xe,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ge,dispersion:b,iridescence:H,iridescenceMap:Ve,iridescenceThicknessMap:Se,sheen:ee,sheenColorMap:Fe,sheenRoughnessMap:et,specularMap:Ke,specularColorMap:Ie,specularIntensityMap:ot,transmission:ve,transmissionMap:B,thicknessMap:Te,gradientMap:Pe,opaque:S.transparent===!1&&S.blending===vo&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:we,alphaHash:xe,combine:S.combine,mapUv:pe&&x(S.map.channel),aoMapUv:j&&x(S.aoMap.channel),lightMapUv:Z&&x(S.lightMap.channel),bumpMapUv:R&&x(S.bumpMap.channel),normalMapUv:D&&x(S.normalMap.channel),displacementMapUv:U&&x(S.displacementMap.channel),emissiveMapUv:z&&x(S.emissiveMap.channel),metalnessMapUv:G&&x(S.metalnessMap.channel),roughnessMapUv:ce&&x(S.roughnessMap.channel),anisotropyMapUv:ae&&x(S.anisotropyMap.channel),clearcoatMapUv:Xe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:Ie&&x(S.specularColorMap.channel),specularIntensityMapUv:ot&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:Te&&x(S.thicknessMap.channel),alphaMapUv:Be&&x(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(D||ge),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!te.attributes.uv&&(pe||Be),fog:!!ie,useFog:S.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:Y.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===Tt,decodeVideoTextureEmissive:z&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===Tt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===hi,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||I)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function v(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){s.disableAll(),y.supportsVertexTextures&&s.enable(0),y.instancing&&s.enable(1),y.instancingColor&&s.enable(2),y.instancingMorph&&s.enable(3),y.matcap&&s.enable(4),y.envMap&&s.enable(5),y.normalMapObjectSpace&&s.enable(6),y.normalMapTangentSpace&&s.enable(7),y.clearcoat&&s.enable(8),y.iridescence&&s.enable(9),y.alphaTest&&s.enable(10),y.vertexColors&&s.enable(11),y.vertexAlphas&&s.enable(12),y.vertexUv1s&&s.enable(13),y.vertexUv2s&&s.enable(14),y.vertexUv3s&&s.enable(15),y.vertexTangents&&s.enable(16),y.anisotropy&&s.enable(17),y.alphaHash&&s.enable(18),y.batching&&s.enable(19),y.dispersion&&s.enable(20),y.batchingColor&&s.enable(21),y.gradientMap&&s.enable(22),S.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),S.push(s.mask)}function _(S){const y=m[S.type];let P;if(y){const N=li[y];P=Pm.clone(N.uniforms)}else P=S.uniforms;return P}function C(S,y){let P;for(let N=0,Y=h.length;N<Y;N++){const ie=h[N];if(ie.cacheKey===y){P=ie,++P.usedTimes;break}}return P===void 0&&(P=new Nv(n,y,S,o),h.push(P)),P}function T(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:T,releaseShaderCache:L,programs:h,dispose:k}}function Hv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let s=n.get(a);return s===void 0&&(s={},n.set(a,s)),s}function i(a){n.delete(a)}function r(a,s,l){n.get(a)[s]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function Gv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zu(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function a(d,u,f,m,x,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function s(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Gv),i.length>1&&i.sort(u||Bu),r.length>1&&r.sort(u||Bu)}function h(){for(let d=e,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:s,unshift:l,finish:h,sort:c}}function Vv(){let n=new WeakMap;function e(i,r){const o=n.get(i);let a;return o===void 0?(a=new zu,n.set(i,[a])):r>=o.length?(a=new zu,o.push(a)):a=o[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ct};break;case"SpotLight":t={position:new O,direction:new O,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Xv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let qv=0;function Kv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Yv(n){const e=new Wv,t=Xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const r=new O,o=new Rt,a=new Rt;function s(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,M=0,_=0,C=0,T=0,L=0;c.sort(Kv);for(let S=0,y=c.length;S<y;S++){const P=c[S],N=P.color,Y=P.intensity,ie=P.distance,te=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*Y,d+=N.g*Y,u+=N.b*Y;else if(P.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(P.sh.coefficients[ne],Y);L++}else if(P.isDirectionalLight){const ne=e.get(P);if(ne.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const se=P.shadow,$=t.get(P);$.shadowIntensity=se.intensity,$.shadowBias=se.bias,$.shadowNormalBias=se.normalBias,$.shadowRadius=se.radius,$.shadowMapSize=se.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=te,i.directionalShadowMatrix[f]=P.shadow.matrix,v++}i.directional[f]=ne,f++}else if(P.isSpotLight){const ne=e.get(P);ne.position.setFromMatrixPosition(P.matrixWorld),ne.color.copy(N).multiplyScalar(Y),ne.distance=ie,ne.coneCos=Math.cos(P.angle),ne.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ne.decay=P.decay,i.spot[x]=ne;const se=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,se.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[x]=se.matrix,P.castShadow){const $=t.get(P);$.shadowIntensity=se.intensity,$.shadowBias=se.bias,$.shadowNormalBias=se.normalBias,$.shadowRadius=se.radius,$.shadowMapSize=se.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=te,_++}x++}else if(P.isRectAreaLight){const ne=e.get(P);ne.color.copy(N).multiplyScalar(Y),ne.halfWidth.set(P.width*.5,0,0),ne.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=ne,g++}else if(P.isPointLight){const ne=e.get(P);if(ne.color.copy(P.color).multiplyScalar(P.intensity),ne.distance=P.distance,ne.decay=P.decay,P.castShadow){const se=P.shadow,$=t.get(P);$.shadowIntensity=se.intensity,$.shadowBias=se.bias,$.shadowNormalBias=se.normalBias,$.shadowRadius=se.radius,$.shadowMapSize=se.mapSize,$.shadowCameraNear=se.camera.near,$.shadowCameraFar=se.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=te,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=ne,m++}else if(P.isHemisphereLight){const ne=e.get(P);ne.skyColor.copy(P.color).multiplyScalar(Y),ne.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[p]=ne,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const k=i.hash;(k.directionalLength!==f||k.pointLength!==m||k.spotLength!==x||k.rectAreaLength!==g||k.hemiLength!==p||k.numDirectionalShadows!==v||k.numPointShadows!==M||k.numSpotShadows!==_||k.numSpotMaps!==C||k.numLightProbes!==L)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=L,k.directionalLength=f,k.pointLength=m,k.spotLength=x,k.rectAreaLength=g,k.hemiLength=p,k.numDirectionalShadows=v,k.numPointShadows=M,k.numSpotShadows=_,k.numSpotMaps=C,k.numLightProbes=L,i.version=qv++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const M=c[p];if(M.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(M.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(M.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:s,setupView:l,state:i}}function Hu(n){const e=new Yv(n),t=[],i=[];function r(h){c.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function a(h){i.push(h)}function s(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:l,pushLight:o,pushShadow:a}}function jv(n){let e=new WeakMap;function t(r,o=0){const a=e.get(r);let s;return a===void 0?(s=new Hu(n),e.set(r,[s])):o>=a.length?(s=new Hu(n),a.push(s)):s=a[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`;function $v(n,e,t){let i=new qh;const r=new Ae,o=new Ae,a=new At,s=new b1({depthPacking:B0}),l=new M1,c={},h=t.maxTextureSize,d={[Oi]:yn,[yn]:Oi,[hi]:hi},u=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:Jv,fragmentShader:Zv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Sn;m.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new St(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let p=this.type;this.render=function(T,L,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const Y=p!==Ti&&this.type===Ti,ie=p===Ti&&this.type!==Ti;for(let te=0,ne=T.length;te<ne;te++){const se=T[te],$=se.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const X=$.getFrameExtents();if(r.multiply(X),o.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/X.x),r.x=o.x*X.x,$.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/X.y),r.y=o.y*X.y,$.mapSize.y=o.y)),$.map===null||Y===!0||ie===!0){const F=this.type!==Ti?{minFilter:On,magFilter:On}:{};$.map!==null&&$.map.dispose(),$.map=new Cr(r.x,r.y,F),$.map.texture.name=se.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const le=$.getViewportCount();for(let F=0;F<le;F++){const J=$.getViewport(F);a.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),N.viewport(a),$.updateMatrices(se,F),i=$.getFrustum(),_(L,k,$.camera,se,this.type)}$.isPointLightShadow!==!0&&this.type===Ti&&v($,k),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,y,P)};function v(T,L){const k=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cr(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(L,null,k,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(L,null,k,f,x,null)}function M(T,L,k,S){let y=null;const P=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)y=P;else if(y=k.isPointLight===!0?l:s,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const N=y.uuid,Y=L.uuid;let ie=c[N];ie===void 0&&(ie={},c[N]=ie);let te=ie[Y];te===void 0&&(te=y.clone(),ie[Y]=te,L.addEventListener("dispose",C)),y=te}if(y.visible=L.visible,y.wireframe=L.wireframe,S===Ti?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:d[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,k.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=k}return y}function _(T,L,k,S,y){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);const Y=e.update(T),ie=T.material;if(Array.isArray(ie)){const te=Y.groups;for(let ne=0,se=te.length;ne<se;ne++){const $=te[ne],X=ie[$.materialIndex];if(X&&X.visible){const le=M(T,X,S,y);T.onBeforeShadow(n,T,L,k,Y,le,$),n.renderBufferDirect(k,null,Y,le,T,$),T.onAfterShadow(n,T,L,k,Y,le,$)}}}else if(ie.visible){const te=M(T,ie,S,y);T.onBeforeShadow(n,T,L,k,Y,te,null),n.renderBufferDirect(k,null,Y,te,T,null),T.onAfterShadow(n,T,L,k,Y,te,null)}}const N=T.children;for(let Y=0,ie=N.length;Y<ie;Y++)_(N[Y],L,k,S,y)}function C(T){T.target.removeEventListener("dispose",C);for(const k in c){const S=c[k],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Qv={[bl]:Ml,[Sl]:Tl,[wl]:Al,[To]:El,[Ml]:bl,[Tl]:Sl,[Al]:wl,[El]:To};function e_(n,e){function t(){let B=!1;const Te=new At;let Pe=null;const Be=new At(0,0,0,0);return{setMask:function(we){Pe!==we&&!B&&(n.colorMask(we,we,we,we),Pe=we)},setLocked:function(we){B=we},setClear:function(we,xe,We,it,Dt){Dt===!0&&(we*=it,xe*=it,We*=it),Te.set(we,xe,We,it),Be.equals(Te)===!1&&(n.clearColor(we,xe,We,it),Be.copy(Te))},reset:function(){B=!1,Pe=null,Be.set(-1,0,0,0)}}}function i(){let B=!1,Te=!1,Pe=null,Be=null,we=null;return{setReversed:function(xe){if(Te!==xe){const We=e.get("EXT_clip_control");xe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Te=xe;const it=we;we=null,this.setClear(it)}},getReversed:function(){return Te},setTest:function(xe){xe?Q(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(xe){Pe!==xe&&!B&&(n.depthMask(xe),Pe=xe)},setFunc:function(xe){if(Te&&(xe=Qv[xe]),Be!==xe){switch(xe){case bl:n.depthFunc(n.NEVER);break;case Ml:n.depthFunc(n.ALWAYS);break;case Sl:n.depthFunc(n.LESS);break;case To:n.depthFunc(n.LEQUAL);break;case wl:n.depthFunc(n.EQUAL);break;case El:n.depthFunc(n.GEQUAL);break;case Tl:n.depthFunc(n.GREATER);break;case Al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=xe}},setLocked:function(xe){B=xe},setClear:function(xe){we!==xe&&(Te&&(xe=1-xe),n.clearDepth(xe),we=xe)},reset:function(){B=!1,Pe=null,Be=null,we=null,Te=!1}}}function r(){let B=!1,Te=null,Pe=null,Be=null,we=null,xe=null,We=null,it=null,Dt=null;return{setTest:function(bt){B||(bt?Q(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(bt){Te!==bt&&!B&&(n.stencilMask(bt),Te=bt)},setFunc:function(bt,yi,ai){(Pe!==bt||Be!==yi||we!==ai)&&(n.stencilFunc(bt,yi,ai),Pe=bt,Be=yi,we=ai)},setOp:function(bt,yi,ai){(xe!==bt||We!==yi||it!==ai)&&(n.stencilOp(bt,yi,ai),xe=bt,We=yi,it=ai)},setLocked:function(bt){B=bt},setClear:function(bt){Dt!==bt&&(n.clearStencil(bt),Dt=bt)},reset:function(){B=!1,Te=null,Pe=null,Be=null,we=null,xe=null,We=null,it=null,Dt=null}}}const o=new t,a=new i,s=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,M=null,_=null,C=null,T=null,L=new ct(0,0,0),k=0,S=!1,y=null,P=null,N=null,Y=null,ie=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,se=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),ne=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ne=se>=2);let X=null,le={};const F=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),q=new At().fromArray(F),me=new At().fromArray(J);function de(B,Te,Pe,Be){const we=new Uint8Array(4),xe=n.createTexture();n.bindTexture(B,xe),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Pe;We++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Te+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return xe}const V={};V[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),Q(n.DEPTH_TEST),a.setFunc(To),R(!1),D(Id),Q(n.CULL_FACE),j(er);function Q(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ue(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function _e(B,Te){return d[B]!==Te?(n.bindFramebuffer(B,Te),d[B]=Te,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Te),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function I(B,Te){let Pe=f,Be=!1;if(B){Pe=u.get(Te),Pe===void 0&&(Pe=[],u.set(Te,Pe));const we=B.textures;if(Pe.length!==we.length||Pe[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,We=we.length;xe<We;xe++)Pe[xe]=n.COLOR_ATTACHMENT0+xe;Pe.length=we.length,Be=!0}}else Pe[0]!==n.BACK&&(Pe[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Pe)}function pe(B){return m!==B?(n.useProgram(B),m=B,!0):!1}const be={[yr]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[u0]:n.FUNC_REVERSE_SUBTRACT};be[f0]=n.MIN,be[p0]=n.MAX;const A={[m0]:n.ZERO,[g0]:n.ONE,[x0]:n.SRC_COLOR,[_l]:n.SRC_ALPHA,[S0]:n.SRC_ALPHA_SATURATE,[b0]:n.DST_COLOR,[_0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[yl]:n.ONE_MINUS_SRC_ALPHA,[M0]:n.ONE_MINUS_DST_COLOR,[y0]:n.ONE_MINUS_DST_ALPHA,[w0]:n.CONSTANT_COLOR,[E0]:n.ONE_MINUS_CONSTANT_COLOR,[T0]:n.CONSTANT_ALPHA,[A0]:n.ONE_MINUS_CONSTANT_ALPHA};function j(B,Te,Pe,Be,we,xe,We,it,Dt,bt){if(B===er){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(Q(n.BLEND),x=!0),B!==h0){if(B!==g||bt!==S){if((p!==yr||_!==yr)&&(n.blendEquation(n.FUNC_ADD),p=yr,_=yr),bt)switch(B){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFunc(n.ONE,n.ONE);break;case Ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,M=null,C=null,T=null,L.set(0,0,0),k=0,g=B,S=bt}return}we=we||Te,xe=xe||Pe,We=We||Be,(Te!==p||we!==_)&&(n.blendEquationSeparate(be[Te],be[we]),p=Te,_=we),(Pe!==v||Be!==M||xe!==C||We!==T)&&(n.blendFuncSeparate(A[Pe],A[Be],A[xe],A[We]),v=Pe,M=Be,C=xe,T=We),(it.equals(L)===!1||Dt!==k)&&(n.blendColor(it.r,it.g,it.b,Dt),L.copy(it),k=Dt),g=B,S=!1}function Z(B,Te){B.side===hi?ue(n.CULL_FACE):Q(n.CULL_FACE);let Pe=B.side===yn;Te&&(Pe=!Pe),R(Pe),B.blending===vo&&B.transparent===!1?j(er):j(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),o.setMask(B.colorWrite);const Be=B.stencilWrite;s.setTest(Be),Be&&(s.setMask(B.stencilWriteMask),s.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),s.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),z(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function R(B){y!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),y=B)}function D(B){B!==c0?(Q(n.CULL_FACE),B!==P&&(B===Id?n.cullFace(n.BACK):B===l0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),P=B}function U(B){B!==N&&(ne&&n.lineWidth(B),N=B)}function z(B,Te,Pe){B?(Q(n.POLYGON_OFFSET_FILL),(Y!==Te||ie!==Pe)&&(n.polygonOffset(Te,Pe),Y=Te,ie=Pe)):ue(n.POLYGON_OFFSET_FILL)}function G(B){B?Q(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function ce(B){B===void 0&&(B=n.TEXTURE0+te-1),X!==B&&(n.activeTexture(B),X=B)}function ge(B,Te,Pe){Pe===void 0&&(X===null?Pe=n.TEXTURE0+te-1:Pe=X);let Be=le[Pe];Be===void 0&&(Be={type:void 0,texture:void 0},le[Pe]=Be),(Be.type!==B||Be.texture!==Te)&&(X!==Pe&&(n.activeTexture(Pe),X=Pe),n.bindTexture(B,Te||V[B]),Be.type=B,Be.texture=Te)}function w(){const B=le[X];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ve(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(B){q.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function et(B){me.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),me.copy(B))}function Ke(B,Te){let Pe=c.get(Te);Pe===void 0&&(Pe=new WeakMap,c.set(Te,Pe));let Be=Pe.get(B);Be===void 0&&(Be=n.getUniformBlockIndex(Te,B.name),Pe.set(B,Be))}function Ie(B,Te){const Be=c.get(Te).get(B);l.get(Te)!==Be&&(n.uniformBlockBinding(Te,Be,B.__bindingPointIndex),l.set(Te,Be))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,le={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,M=null,_=null,C=null,T=null,L=new ct(0,0,0),k=0,S=!1,y=null,P=null,N=null,Y=null,ie=null,q.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:Q,disable:ue,bindFramebuffer:_e,drawBuffers:I,useProgram:pe,setBlending:j,setMaterial:Z,setFlipSided:R,setCullFace:D,setLineWidth:U,setPolygonOffset:z,setScissorTest:G,activeTexture:ce,bindTexture:ge,unbindTexture:w,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Ve,texImage3D:Se,updateUBOMapping:Ke,uniformBlockBinding:Ie,texStorage2D:Re,texStorage3D:Ge,texSubImage2D:ee,texSubImage3D:ve,compressedTexSubImage2D:ae,compressedTexSubImage3D:Xe,scissor:Fe,viewport:et,reset:ot}}function t_(n,e,t,i,r,o,a){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,b){return f?new OffscreenCanvas(w,b):Va("canvas")}function x(w,b,H){let ee=1;const ve=ge(w);if((ve.width>H||ve.height>H)&&(ee=H/Math.max(ve.width,ve.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ae=Math.floor(ee*ve.width),Xe=Math.floor(ee*ve.height);d===void 0&&(d=m(ae,Xe));const Re=b?m(ae,Xe):d;return Re.width=ae,Re.height=Xe,Re.getContext("2d").drawImage(w,0,0,ae,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ae+"x"+Xe+")."),Re}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,b,H,ee,ve=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ae=b;if(b===n.RED&&(H===n.FLOAT&&(ae=n.R32F),H===n.HALF_FLOAT&&(ae=n.R16F),H===n.UNSIGNED_BYTE&&(ae=n.R8)),b===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.R8UI),H===n.UNSIGNED_SHORT&&(ae=n.R16UI),H===n.UNSIGNED_INT&&(ae=n.R32UI),H===n.BYTE&&(ae=n.R8I),H===n.SHORT&&(ae=n.R16I),H===n.INT&&(ae=n.R32I)),b===n.RG&&(H===n.FLOAT&&(ae=n.RG32F),H===n.HALF_FLOAT&&(ae=n.RG16F),H===n.UNSIGNED_BYTE&&(ae=n.RG8)),b===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RG8UI),H===n.UNSIGNED_SHORT&&(ae=n.RG16UI),H===n.UNSIGNED_INT&&(ae=n.RG32UI),H===n.BYTE&&(ae=n.RG8I),H===n.SHORT&&(ae=n.RG16I),H===n.INT&&(ae=n.RG32I)),b===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),H===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),H===n.UNSIGNED_INT&&(ae=n.RGB32UI),H===n.BYTE&&(ae=n.RGB8I),H===n.SHORT&&(ae=n.RGB16I),H===n.INT&&(ae=n.RGB32I)),b===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),H===n.UNSIGNED_INT&&(ae=n.RGBA32UI),H===n.BYTE&&(ae=n.RGBA8I),H===n.SHORT&&(ae=n.RGBA16I),H===n.INT&&(ae=n.RGBA32I)),b===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),b===n.RGBA){const Xe=ve?Ha:mt.getTransfer(ee);H===n.FLOAT&&(ae=n.RGBA32F),H===n.HALF_FLOAT&&(ae=n.RGBA16F),H===n.UNSIGNED_BYTE&&(ae=Xe===Tt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(w,b){let H;return w?b===null||b===Rr||b===Ss?H=n.DEPTH24_STENCIL8:b===ui?H=n.DEPTH32F_STENCIL8:b===Ms&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rr||b===Ss?H=n.DEPTH_COMPONENT24:b===ui?H=n.DEPTH_COMPONENT32F:b===Ms&&(H=n.DEPTH_COMPONENT16),H}function C(w,b){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==On&&w.minFilter!==di?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function T(w){const b=w.target;b.removeEventListener("dispose",T),k(b),b.isVideoTexture&&h.delete(b)}function L(w){const b=w.target;b.removeEventListener("dispose",L),y(b)}function k(w){const b=i.get(w);if(b.__webglInit===void 0)return;const H=w.source,ee=u.get(H);if(ee){const ve=ee[b.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&S(w),Object.keys(ee).length===0&&u.delete(H)}i.remove(w)}function S(w){const b=i.get(w);n.deleteTexture(b.__webglTexture);const H=w.source,ee=u.get(H);delete ee[b.__cacheKey],a.memory.textures--}function y(w){const b=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let ve=0;ve<b.__webglFramebuffer[ee].length;ve++)n.deleteFramebuffer(b.__webglFramebuffer[ee][ve]);else n.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)n.deleteFramebuffer(b.__webglFramebuffer[ee]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=w.textures;for(let ee=0,ve=H.length;ee<ve;ee++){const ae=i.get(H[ee]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(H[ee])}i.remove(w)}let P=0;function N(){P=0}function Y(){const w=P;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),P+=1,w}function ie(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function te(w,b){const H=i.get(w);if(w.isVideoTexture&&G(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){const ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(H,w,b);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+b)}function ne(w,b){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){V(H,w,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+b)}function se(w,b){const H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){V(H,w,b);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+b)}function $(w,b){const H=i.get(w);if(w.version>0&&H.__version!==w.version){Q(H,w,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+b)}const X={[Pl]:n.REPEAT,[Mr]:n.CLAMP_TO_EDGE,[Ll]:n.MIRRORED_REPEAT},le={[On]:n.NEAREST,[F0]:n.NEAREST_MIPMAP_NEAREST,[Xs]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[xc]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},F={[H0]:n.NEVER,[K0]:n.ALWAYS,[G0]:n.LESS,[kf]:n.LEQUAL,[V0]:n.EQUAL,[q0]:n.GEQUAL,[W0]:n.GREATER,[X0]:n.NOTEQUAL};function J(w,b){if(b.type===ui&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===di||b.magFilter===xc||b.magFilter===Xs||b.magFilter===Sr||b.minFilter===di||b.minFilter===xc||b.minFilter===Xs||b.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,X[b.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,le[b.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,F[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==Xs&&b.minFilter!==Sr||b.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function q(w,b){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",T));const ee=b.source;let ve=u.get(ee);ve===void 0&&(ve={},u.set(ee,ve));const ae=ie(b);if(ae!==w.__cacheKey){ve[ae]===void 0&&(ve[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ve[ae].usedTimes++;const Xe=ve[w.__cacheKey];Xe!==void 0&&(ve[w.__cacheKey].usedTimes--,Xe.usedTimes===0&&S(b)),w.__cacheKey=ae,w.__webglTexture=ve[ae].texture}return H}function me(w,b,H){return Math.floor(Math.floor(w/H)/b)}function de(w,b,H,ee){const ae=w.updateRanges;if(ae.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,H,ee,b.data);else{ae.sort((Se,Fe)=>Se.start-Fe.start);let Xe=0;for(let Se=1;Se<ae.length;Se++){const Fe=ae[Xe],et=ae[Se],Ke=Fe.start+Fe.count,Ie=me(et.start,b.width,4),ot=me(Fe.start,b.width,4);et.start<=Ke+1&&Ie===ot&&me(et.start+et.count-1,b.width,4)===Ie?Fe.count=Math.max(Fe.count,et.start+et.count-Fe.start):(++Xe,ae[Xe]=et)}ae.length=Xe+1;const Re=n.getParameter(n.UNPACK_ROW_LENGTH),Ge=n.getParameter(n.UNPACK_SKIP_PIXELS),Ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Se=0,Fe=ae.length;Se<Fe;Se++){const et=ae[Se],Ke=Math.floor(et.start/4),Ie=Math.ceil(et.count/4),ot=Ke%b.width,B=Math.floor(Ke/b.width),Te=Ie,Pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,ot,B,Te,Pe,H,ee,b.data)}w.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Re),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ve)}}function V(w,b,H){let ee=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ee=n.TEXTURE_3D);const ve=q(w,b),ae=b.source;t.bindTexture(ee,w.__webglTexture,n.TEXTURE0+H);const Xe=i.get(ae);if(ae.version!==Xe.__version||ve===!0){t.activeTexture(n.TEXTURE0+H);const Re=mt.getPrimaries(mt.workingColorSpace),Ge=b.colorSpace===Ji?null:mt.getPrimaries(b.colorSpace),Ve=b.colorSpace===Ji||Re===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Se=x(b.image,!1,r.maxTextureSize);Se=ce(b,Se);const Fe=o.convert(b.format,b.colorSpace),et=o.convert(b.type);let Ke=M(b.internalFormat,Fe,et,b.colorSpace,b.isVideoTexture);J(ee,b);let Ie;const ot=b.mipmaps,B=b.isVideoTexture!==!0,Te=Xe.__version===void 0||ve===!0,Pe=ae.dataReady,Be=C(b,Se);if(b.isDepthTexture)Ke=_(b.format===Es,b.type),Te&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ke,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Fe,et,null));else if(b.isDataTexture)if(ot.length>0){B&&Te&&t.texStorage2D(n.TEXTURE_2D,Be,Ke,ot[0].width,ot[0].height);for(let we=0,xe=ot.length;we<xe;we++)Ie=ot[we],B?Pe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Fe,et,Ie.data):t.texImage2D(n.TEXTURE_2D,we,Ke,Ie.width,Ie.height,0,Fe,et,Ie.data);b.generateMipmaps=!1}else B?(Te&&t.texStorage2D(n.TEXTURE_2D,Be,Ke,Se.width,Se.height),Pe&&de(b,Se,Fe,et)):t.texImage2D(n.TEXTURE_2D,0,Ke,Se.width,Se.height,0,Fe,et,Se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ke,ot[0].width,ot[0].height,Se.depth);for(let we=0,xe=ot.length;we<xe;we++)if(Ie=ot[we],b.format!==ni)if(Fe!==null)if(B){if(Pe)if(b.layerUpdates.size>0){const We=xu(Ie.width,Ie.height,b.format,b.type);for(const it of b.layerUpdates){const Dt=Ie.data.subarray(it*We/Ie.data.BYTES_PER_ELEMENT,(it+1)*We/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,it,Ie.width,Ie.height,1,Fe,Dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ie.width,Ie.height,Se.depth,Fe,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,Ke,Ie.width,Ie.height,Se.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ie.width,Ie.height,Se.depth,Fe,et,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,Ke,Ie.width,Ie.height,Se.depth,0,Fe,et,Ie.data)}else{B&&Te&&t.texStorage2D(n.TEXTURE_2D,Be,Ke,ot[0].width,ot[0].height);for(let we=0,xe=ot.length;we<xe;we++)Ie=ot[we],b.format!==ni?Fe!==null?B?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Fe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,we,Ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Pe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Fe,et,Ie.data):t.texImage2D(n.TEXTURE_2D,we,Ke,Ie.width,Ie.height,0,Fe,et,Ie.data)}else if(b.isDataArrayTexture)if(B){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ke,Se.width,Se.height,Se.depth),Pe)if(b.layerUpdates.size>0){const we=xu(Se.width,Se.height,b.format,b.type);for(const xe of b.layerUpdates){const We=Se.data.subarray(xe*we/Se.data.BYTES_PER_ELEMENT,(xe+1)*we/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,Se.width,Se.height,1,Fe,et,We)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Fe,et,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,Se.width,Se.height,Se.depth,0,Fe,et,Se.data);else if(b.isData3DTexture)B?(Te&&t.texStorage3D(n.TEXTURE_3D,Be,Ke,Se.width,Se.height,Se.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Fe,et,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,Se.width,Se.height,Se.depth,0,Fe,et,Se.data);else if(b.isFramebufferTexture){if(Te)if(B)t.texStorage2D(n.TEXTURE_2D,Be,Ke,Se.width,Se.height);else{let we=Se.width,xe=Se.height;for(let We=0;We<Be;We++)t.texImage2D(n.TEXTURE_2D,We,Ke,we,xe,0,Fe,et,null),we>>=1,xe>>=1}}else if(ot.length>0){if(B&&Te){const we=ge(ot[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ke,we.width,we.height)}for(let we=0,xe=ot.length;we<xe;we++)Ie=ot[we],B?Pe&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Fe,et,Ie):t.texImage2D(n.TEXTURE_2D,we,Ke,Fe,et,Ie);b.generateMipmaps=!1}else if(B){if(Te){const we=ge(Se);t.texStorage2D(n.TEXTURE_2D,Be,Ke,we.width,we.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,et,Se)}else t.texImage2D(n.TEXTURE_2D,0,Ke,Fe,et,Se);g(b)&&p(ee),Xe.__version=ae.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Q(w,b,H){if(b.image.length!==6)return;const ee=q(w,b),ve=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const ae=i.get(ve);if(ve.version!==ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);const Xe=mt.getPrimaries(mt.workingColorSpace),Re=b.colorSpace===Ji?null:mt.getPrimaries(b.colorSpace),Ge=b.colorSpace===Ji||Xe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);const Ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Se=b.image[0]&&b.image[0].isDataTexture,Fe=[];for(let xe=0;xe<6;xe++)!Ve&&!Se?Fe[xe]=x(b.image[xe],!0,r.maxCubemapSize):Fe[xe]=Se?b.image[xe].image:b.image[xe],Fe[xe]=ce(b,Fe[xe]);const et=Fe[0],Ke=o.convert(b.format,b.colorSpace),Ie=o.convert(b.type),ot=M(b.internalFormat,Ke,Ie,b.colorSpace),B=b.isVideoTexture!==!0,Te=ae.__version===void 0||ee===!0,Pe=ve.dataReady;let Be=C(b,et);J(n.TEXTURE_CUBE_MAP,b);let we;if(Ve){B&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ot,et.width,et.height);for(let xe=0;xe<6;xe++){we=Fe[xe].mipmaps;for(let We=0;We<we.length;We++){const it=we[We];b.format!==ni?Ke!==null?B?Pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,it.width,it.height,Ke,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,ot,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,0,0,it.width,it.height,Ke,Ie,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We,ot,it.width,it.height,0,Ke,Ie,it.data)}}}else{if(we=b.mipmaps,B&&Te){we.length>0&&Be++;const xe=ge(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,ot,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Se){B?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Fe[xe].width,Fe[xe].height,Ke,Ie,Fe[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ot,Fe[xe].width,Fe[xe].height,0,Ke,Ie,Fe[xe].data);for(let We=0;We<we.length;We++){const Dt=we[We].image[xe].image;B?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,Dt.width,Dt.height,Ke,Ie,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,ot,Dt.width,Dt.height,0,Ke,Ie,Dt.data)}}else{B?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ke,Ie,Fe[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ot,Ke,Ie,Fe[xe]);for(let We=0;We<we.length;We++){const it=we[We];B?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,0,0,Ke,Ie,it.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,We+1,ot,Ke,Ie,it.image[xe])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),ae.__version=ve.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ue(w,b,H,ee,ve,ae){const Xe=o.convert(H.format,H.colorSpace),Re=o.convert(H.type),Ge=M(H.internalFormat,Xe,Re,H.colorSpace),Ve=i.get(b),Se=i.get(H);if(Se.__renderTarget=b,!Ve.__hasExternalTextures){const Fe=Math.max(1,b.width>>ae),et=Math.max(1,b.height>>ae);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,ae,Ge,Fe,et,b.depth,0,Xe,Re,null):t.texImage2D(ve,ae,Ge,Fe,et,0,Xe,Re,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ve,Se.__webglTexture,0,U(b)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ve,Se.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(w,b,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),b.depthBuffer){const ee=b.depthTexture,ve=ee&&ee.isDepthTexture?ee.type:null,ae=_(b.stencilBuffer,ve),Xe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=U(b);z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re,ae,b.width,b.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ae,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ae,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xe,n.RENDERBUFFER,w)}else{const ee=b.textures;for(let ve=0;ve<ee.length;ve++){const ae=ee[ve],Xe=o.convert(ae.format,ae.colorSpace),Re=o.convert(ae.type),Ge=M(ae.internalFormat,Xe,Re,ae.colorSpace),Ve=U(b);H&&z(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Ge,b.width,b.height):z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,Ge,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ge,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function I(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(b.depthTexture);ee.__renderTarget=b,(!ee.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const ve=ee.__webglTexture,ae=U(b);if(b.depthTexture.format===ws)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(b.depthTexture.format===Es)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function pe(w){const b=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ee){const ve=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ee.removeEventListener("dispose",ve)};ee.addEventListener("dispose",ve),b.__depthDisposeCallback=ve}b.__boundDepthTexture=ee}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const ee=w.texture.mipmaps;ee&&ee.length>0?I(b.__webglFramebuffer[0],w):I(b.__webglFramebuffer,w)}else if(H){b.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ee]),b.__webglDepthbuffer[ee]===void 0)b.__webglDepthbuffer[ee]=n.createRenderbuffer(),_e(b.__webglDepthbuffer[ee],w,!1);else{const ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ae)}}else{const ee=w.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),_e(b.__webglDepthbuffer,w,!1);else{const ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ae)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(w,b,H){const ee=i.get(w);b!==void 0&&ue(ee.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&pe(w)}function A(w){const b=w.texture,H=i.get(w),ee=i.get(b);w.addEventListener("dispose",L);const ve=w.textures,ae=w.isWebGLCubeRenderTarget===!0,Xe=ve.length>1;if(Xe||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=b.version,a.memory.textures++),ae){H.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Re]=[];for(let Ge=0;Ge<b.mipmaps.length;Ge++)H.__webglFramebuffer[Re][Ge]=n.createFramebuffer()}else H.__webglFramebuffer[Re]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Re=0;Re<b.mipmaps.length;Re++)H.__webglFramebuffer[Re]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Xe)for(let Re=0,Ge=ve.length;Re<Ge;Re++){const Ve=i.get(ve[Re]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&z(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Re=0;Re<ve.length;Re++){const Ge=ve[Re];H.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Re]);const Ve=o.convert(Ge.format,Ge.colorSpace),Se=o.convert(Ge.type),Fe=M(Ge.internalFormat,Ve,Se,Ge.colorSpace,w.isXRRenderTarget===!0),et=U(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Fe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,H.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),J(n.TEXTURE_CUBE_MAP,b);for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)ue(H.__webglFramebuffer[Re][Ge],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ge);else ue(H.__webglFramebuffer[Re],w,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Re=0,Ge=ve.length;Re<Ge;Re++){const Ve=ve[Re],Se=i.get(Ve);let Fe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Fe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,Se.__webglTexture),J(Fe,Ve),ue(H.__webglFramebuffer,w,Ve,n.COLOR_ATTACHMENT0+Re,Fe,0),g(Ve)&&p(Fe)}t.unbindTexture()}else{let Re=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Re=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,ee.__webglTexture),J(Re,b),b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)ue(H.__webglFramebuffer[Ge],w,b,n.COLOR_ATTACHMENT0,Re,Ge);else ue(H.__webglFramebuffer,w,b,n.COLOR_ATTACHMENT0,Re,0);g(b)&&p(Re),t.unbindTexture()}w.depthBuffer&&pe(w)}function j(w){const b=w.textures;for(let H=0,ee=b.length;H<ee;H++){const ve=b[H];if(g(ve)){const ae=v(w),Xe=i.get(ve).__webglTexture;t.bindTexture(ae,Xe),p(ae),t.unbindTexture()}}}const Z=[],R=[];function D(w){if(w.samples>0){if(z(w)===!1){const b=w.textures,H=w.width,ee=w.height;let ve=n.COLOR_BUFFER_BIT;const ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=i.get(w),Re=b.length>1;if(Re)for(let Ve=0;Ve<b.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer);const Ge=w.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Ve=0;Ve<b.length;Ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Re){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);const Se=i.get(b[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Se,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,ve,n.NEAREST),l===!0&&(Z.length=0,R.length=0,Z.push(n.COLOR_ATTACHMENT0+Ve),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Z.push(ae),R.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let Ve=0;Ve<b.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ve]);const Se=i.get(b[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,Se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const b=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function U(w){return Math.min(r.maxSamples,w.samples)}function z(w){const b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function G(w){const b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function ce(w,b){const H=w.colorSpace,ee=w.format,ve=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Co&&H!==Ji&&(mt.getTransfer(H)===Tt?(ee!==ni||ve!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function ge(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=N,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=se,this.setTextureCube=$,this.rebindTextures=be,this.setupRenderTarget=A,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=D,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=z}function n_(n,e){function t(i,r=Ji){let o;const a=mt.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ef)return n.BYTE;if(i===Tf)return n.SHORT;if(i===Ms)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Pf)return n.RGB;if(i===ni)return n.RGBA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===Nh)return n.RED;if(i===Fh)return n.RED_INTEGER;if(i===Lf)return n.RG;if(i===Oh)return n.RG_INTEGER;if(i===Bh)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===wa||i===Ea)if(a===Tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Dl||i===Il||i===Ul)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===kl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Il)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Ol)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Nl||i===Fl)return a===Tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Ol)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===zl||i===Hl||i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Kl||i===Yl||i===jl||i===Jl||i===Zl||i===$l)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Bl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$l)return a===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===eh||i===th)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Ql)return a===Tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===rh||i===oh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===nh)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`;class o_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Wf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bi({vertexShader:i_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends Oo{constructor(e,t){super();const i=this;let r=null,o=1,a=null,s="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new o_,p={},v=t.getContextAttributes();let M=null,_=null;const C=[],T=[],L=new Ae;let k=null;const S=new An;S.viewport=new At;const y=new An;y.viewport=new At;const P=[S,y],N=new A1;let Y=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Q=C[V];return Q===void 0&&(Q=new Oc,C[V]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(V){let Q=C[V];return Q===void 0&&(Q=new Oc,C[V]=Q),Q.getGripSpace()},this.getHand=function(V){let Q=C[V];return Q===void 0&&(Q=new Oc,C[V]=Q),Q.getHandSpace()};function te(V){const Q=T.indexOf(V.inputSource);if(Q===-1)return;const ue=C[Q];ue!==void 0&&(ue.update(V.inputSource,V.frame,c||a),ue.dispatchEvent({type:V.type,data:V.inputSource}))}function ne(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",se);for(let V=0;V<C.length;V++){const Q=T[V];Q!==null&&(T[V]=null,C[V].disconnect(Q))}Y=null,ie=null,g.reset();for(const V in p)delete p[V];e.setRenderTarget(M),f=null,u=null,d=null,r=null,_=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",se),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(L),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,I=null;v.depth&&(I=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Es:ws,_e=v.stencil?Ss:Rr);const pe={colorFormat:t.RGBA8,depthFormat:I,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(pe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Cr(u.textureWidth,u.textureHeight,{format:ni,type:xi,depthTexture:new Vf(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Cr(f.framebufferWidth,f.framebufferHeight,{format:ni,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(s),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(V){for(let Q=0;Q<V.removed.length;Q++){const ue=V.removed[Q],_e=T.indexOf(ue);_e>=0&&(T[_e]=null,C[_e].disconnect(ue))}for(let Q=0;Q<V.added.length;Q++){const ue=V.added[Q];let _e=T.indexOf(ue);if(_e===-1){for(let pe=0;pe<C.length;pe++)if(pe>=T.length){T.push(ue),_e=pe;break}else if(T[pe]===null){T[pe]=ue,_e=pe;break}if(_e===-1)break}const I=C[_e];I&&I.connect(ue)}}const $=new O,X=new O;function le(V,Q,ue){$.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(ue.matrixWorld);const _e=$.distanceTo(X),I=Q.projectionMatrix.elements,pe=ue.projectionMatrix.elements,be=I[14]/(I[10]-1),A=I[14]/(I[10]+1),j=(I[9]+1)/I[5],Z=(I[9]-1)/I[5],R=(I[8]-1)/I[0],D=(pe[8]+1)/pe[0],U=be*R,z=be*D,G=_e/(-R+D),ce=G*-R;if(Q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ce),V.translateZ(G),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),I[10]===-1)V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ge=be+G,w=A+G,b=U-ce,H=z+(_e-ce),ee=j*A/w*ge,ve=Z*A/w*ge;V.projectionMatrix.makePerspective(b,H,ee,ve,ge,w),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function F(V,Q){Q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let Q=V.near,ue=V.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),N.near=y.near=S.near=Q,N.far=y.far=S.far=ue,(Y!==N.near||ie!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),Y=N.near,ie=N.far),N.layers.mask=V.layers.mask|6,S.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const _e=V.parent,I=N.cameras;F(N,_e);for(let pe=0;pe<I.length;pe++)F(I[pe],_e);I.length===2?le(N,S,y):N.projectionMatrix.copy(S.projectionMatrix),J(V,N,_e)};function J(V,Q,ue){ue===null?V.matrix.copy(Q.matrixWorld):(V.matrix.copy(ue.matrixWorld),V.matrix.invert(),V.matrix.multiply(Q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Q.projectionMatrix),V.projectionMatrixInverse.copy(Q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ts*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let q=null;function me(V,Q){if(h=Q.getViewerPose(c||a),m=Q,h!==null){const ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let _e=!1;ue.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let A=0;A<ue.length;A++){const j=ue[A];let Z=null;if(f!==null)Z=f.getViewport(j);else{const D=d.getViewSubImage(u,j);Z=D.viewport,A===0&&(e.setRenderTargetTextures(_,D.colorTexture,D.depthStencilTexture),e.setRenderTarget(_))}let R=P[A];R===void 0&&(R=new An,R.layers.enable(A),R.viewport=new At,P[A]=R),R.matrix.fromArray(j.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(j.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(Z.x,Z.y,Z.width,Z.height),A===0&&(N.matrix.copy(R.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(R)}const I=r.enabledFeatures;if(I&&I.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const A=d.getDepthInformation(ue[0]);A&&A.isValid&&A.texture&&g.init(A,r.renderState)}if(I&&I.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let A=0;A<ue.length;A++){const j=ue[A].camera;if(j){let Z=p[j];Z||(Z=new Wf,p[j]=Z);const R=d.getCameraImage(j);Z.sourceTexture=R}}}}for(let ue=0;ue<C.length;ue++){const _e=T[ue],I=C[ue];_e!==null&&I!==void 0&&I.update(_e,Q,c||a)}q&&q(V,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const de=new ip;de.setAnimationLoop(me),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}}const pr=new Yn,a_=new Rt;function c_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Bf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),h(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?l(g,p,v,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,pr.copy(_),pr.x*=-1,pr.y*=-1,pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(pr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function l_(n,e,t,i){let r={},o={},a=[];const s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const _=M.program;i.uniformBlockBinding(v,_)}function c(v,M){let _=r[v.id];_===void 0&&(m(v),_=h(v),r[v.id]=_,v.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(v,C);const T=e.render.frame;o[v.id]!==T&&(u(v),o[v.id]=T)}function h(v){const M=d();v.__bindingPointIndex=M;const _=n.createBuffer(),C=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const M=r[v.id],_=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,L=_.length;T<L;T++){const k=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=k.length;S<y;S++){const P=k[S];if(f(P,T,S,C)===!0){const N=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value];let ie=0;for(let te=0;te<Y.length;te++){const ne=Y[te],se=x(ne);typeof ne=="number"||typeof ne=="boolean"?(P.__data[0]=ne,n.bufferSubData(n.UNIFORM_BUFFER,N+ie,P.__data)):ne.isMatrix3?(P.__data[0]=ne.elements[0],P.__data[1]=ne.elements[1],P.__data[2]=ne.elements[2],P.__data[3]=0,P.__data[4]=ne.elements[3],P.__data[5]=ne.elements[4],P.__data[6]=ne.elements[5],P.__data[7]=0,P.__data[8]=ne.elements[6],P.__data[9]=ne.elements[7],P.__data[10]=ne.elements[8],P.__data[11]=0):(ne.toArray(P.__data,ie),ie+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,M,_,C){const T=v.value,L=M+"_"+_;if(C[L]===void 0)return typeof T=="number"||typeof T=="boolean"?C[L]=T:C[L]=T.clone(),!0;{const k=C[L];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return C[L]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function m(v){const M=v.uniforms;let _=0;const C=16;for(let L=0,k=M.length;L<k;L++){const S=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,P=S.length;y<P;y++){const N=S[y],Y=Array.isArray(N.value)?N.value:[N.value];for(let ie=0,te=Y.length;ie<te;ie++){const ne=Y[ie],se=x(ne),$=_%C,X=$%se.boundary,le=$+X;_+=X,le!==0&&C-le<se.storage&&(_+=C-le),N.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=se.storage}}}const T=_%C;return T>0&&(_+=C-T),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function g(v){const M=v.target;M.removeEventListener("dispose",g);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete o[M.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},o={}}return{bind:l,update:c,dispose:p}}class cp{constructor(e={}){const{canvas:t=hm(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let C=!1;this._outputColorSpace=kn;let T=0,L=0,k=null,S=-1,y=null;const P=new At,N=new At;let Y=null;const ie=new ct(0);let te=0,ne=t.width,se=t.height,$=1,X=null,le=null;const F=new At(0,0,ne,se),J=new At(0,0,ne,se);let q=!1;const me=new qh;let de=!1,V=!1;const Q=new Rt,ue=new O,_e=new At,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function be(){return k===null?$:1}let A=i;function j(E,W){return t.getContext(E,W)}try{const E={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kh}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",we,!1),A===null){const W="webgl2";if(A=j(W,E),A===null)throw j(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Z,R,D,U,z,G,ce,ge,w,b,H,ee,ve,ae,Xe,Re,Ge,Ve,Se,Fe,et,Ke,Ie,ot;function B(){Z=new y2(A),Z.init(),Ke=new n_(A,Z),R=new f2(A,Z,e,Ke),D=new e_(A,Z),R.reversedDepthBuffer&&u&&D.buffers.depth.setReversed(!0),U=new S2(A),z=new Hv,G=new t_(A,Z,D,z,R,Ke,U),ce=new m2(_),ge=new _2(_),w=new C1(A),Ie=new d2(A,w),b=new b2(A,w,U,Ie),H=new E2(A,b,w,U),Se=new w2(A,R,G),Re=new p2(z),ee=new zv(_,ce,ge,Z,R,Ie,Re),ve=new c_(_,z),ae=new Vv,Xe=new jv(Z),Ve=new h2(_,ce,ge,D,H,f,l),Ge=new $v(_,H,R),ot=new l_(A,U,R,D),Fe=new u2(A,Z,U),et=new M2(A,Z,U),U.programs=ee.programs,_.capabilities=R,_.extensions=Z,_.properties=z,_.renderLists=ae,_.shadowMap=Ge,_.state=D,_.info=U}B();const Te=new s_(_,A);this.xr=Te,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=Z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(ne,se,!1))},this.getSize=function(E){return E.set(ne,se)},this.setSize=function(E,W,re=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=E,se=W,t.width=Math.floor(E*$),t.height=Math.floor(W*$),re===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(ne*$,se*$).floor()},this.setDrawingBufferSize=function(E,W,re){ne=E,se=W,$=re,t.width=Math.floor(E*re),t.height=Math.floor(W*re),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(F)},this.setViewport=function(E,W,re,oe){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,W,re,oe),D.viewport(P.copy(F).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,W,re,oe){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,W,re,oe),D.scissor(N.copy(J).multiplyScalar($).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(E){D.setScissorTest(q=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,re=!0){let oe=0;if(E){let K=!1;if(k!==null){const Ee=k.texture.format;K=Ee===Bh||Ee===Oh||Ee===Fh}if(K){const Ee=k.texture.type,Ne=Ee===xi||Ee===Rr||Ee===Ms||Ee===Ss||Ee===Ih||Ee===Uh,ze=Ve.getClearColor(),Oe=Ve.getClearAlpha(),Qe=ze.r,tt=ze.g,je=ze.b;Ne?(m[0]=Qe,m[1]=tt,m[2]=je,m[3]=Oe,A.clearBufferuiv(A.COLOR,0,m)):(x[0]=Qe,x[1]=tt,x[2]=je,x[3]=Oe,A.clearBufferiv(A.COLOR,0,x))}else oe|=A.COLOR_BUFFER_BIT}W&&(oe|=A.DEPTH_BUFFER_BIT),re&&(oe|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ve.dispose(),ae.dispose(),Xe.dispose(),z.dispose(),ce.dispose(),ge.dispose(),H.dispose(),Ie.dispose(),ot.dispose(),ee.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",ai),Te.removeEventListener("sessionend",Ed),ar.stop()};function Pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=U.autoReset,W=Ge.enabled,re=Ge.autoUpdate,oe=Ge.needsUpdate,K=Ge.type;B(),U.autoReset=E,Ge.enabled=W,Ge.autoUpdate=re,Ge.needsUpdate=oe,Ge.type=K}function we(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function xe(E){const W=E.target;W.removeEventListener("dispose",xe),We(W)}function We(E){it(E),z.remove(E)}function it(E){const W=z.get(E).programs;W!==void 0&&(W.forEach(function(re){ee.releaseProgram(re)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,re,oe,K,Ee){W===null&&(W=I);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,ze=qp(E,W,re,oe,K);D.setMaterial(oe,Ne);let Oe=re.index,Qe=1;if(oe.wireframe===!0){if(Oe=b.getWireframeAttribute(re),Oe===void 0)return;Qe=2}const tt=re.drawRange,je=re.attributes.position;let dt=tt.start*Qe,Et=(tt.start+tt.count)*Qe;Ee!==null&&(dt=Math.max(dt,Ee.start*Qe),Et=Math.min(Et,(Ee.start+Ee.count)*Qe)),Oe!==null?(dt=Math.max(dt,0),Et=Math.min(Et,Oe.count)):je!=null&&(dt=Math.max(dt,0),Et=Math.min(Et,je.count));const zt=Et-dt;if(zt<0||zt===1/0)return;Ie.setup(K,oe,ze,re,Oe);let Ut,Ct=Fe;if(Oe!==null&&(Ut=w.get(Oe),Ct=et,Ct.setIndex(Ut)),K.isMesh)oe.wireframe===!0?(D.setLineWidth(oe.wireframeLinewidth*be()),Ct.setMode(A.LINES)):Ct.setMode(A.TRIANGLES);else if(K.isLine){let Ze=oe.linewidth;Ze===void 0&&(Ze=1),D.setLineWidth(Ze*be()),K.isLineSegments?Ct.setMode(A.LINES):K.isLineLoop?Ct.setMode(A.LINE_LOOP):Ct.setMode(A.LINE_STRIP)}else K.isPoints?Ct.setMode(A.POINTS):K.isSprite&&Ct.setMode(A.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ze=K._multiDrawStarts,Ft=K._multiDrawCounts,pt=K._multiDrawCount,Rn=Oe?w.get(Oe).bytesPerElement:1,Br=z.get(oe).currentProgram.getUniforms();for(let Cn=0;Cn<pt;Cn++)Br.setValue(A,"_gl_DrawID",Cn),Ct.render(Ze[Cn]/Rn,Ft[Cn])}else if(K.isInstancedMesh)Ct.renderInstances(dt,zt,K.count);else if(re.isInstancedBufferGeometry){const Ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ft=Math.min(re.instanceCount,Ze);Ct.renderInstances(dt,zt,Ft)}else Ct.render(dt,zt)};function Dt(E,W,re){E.transparent===!0&&E.side===hi&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Ws(E,W,re),E.side=Oi,E.needsUpdate=!0,Ws(E,W,re),E.side=hi):Ws(E,W,re)}this.compile=function(E,W,re=null){re===null&&(re=E),p=Xe.get(re),p.init(W),M.push(p),re.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),E!==re&&E.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const oe=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){const ze=Ee[Ne];Dt(ze,re,K),oe.add(ze)}else Dt(Ee,re,K),oe.add(Ee)}),p=M.pop(),oe},this.compileAsync=function(E,W,re=null){const oe=this.compile(E,W,re);return new Promise(K=>{function Ee(){if(oe.forEach(function(Ne){z.get(Ne).currentProgram.isReady()&&oe.delete(Ne)}),oe.size===0){K(E);return}setTimeout(Ee,10)}Z.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let bt=null;function yi(E){bt&&bt(E)}function ai(){ar.stop()}function Ed(){ar.start()}const ar=new ip;ar.setAnimationLoop(yi),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(E){bt=E,Te.setAnimationLoop(E),E===null?ar.stop():ar.start()},Te.addEventListener("sessionstart",ai),Te.addEventListener("sessionend",Ed),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(W),W=Te.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,W,k),p=Xe.get(E,M.length),p.init(W),M.push(p),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),me.setFromProjectionMatrix(Q,fi,W.reversedDepth),V=this.localClippingEnabled,de=Re.init(this.clippingPlanes,V),g=ae.get(E,v.length),g.init(),v.push(g),Te.enabled===!0&&Te.isPresenting===!0){const Ee=_.xr.getDepthSensingMesh();Ee!==null&&mc(Ee,W,-1/0,_.sortObjects)}mc(E,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(X,le),pe=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,pe&&Ve.addToRenderList(g,E),this.info.render.frame++,de===!0&&Re.beginShadows();const re=p.state.shadowsArray;Ge.render(re,E,W),de===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=g.opaque,K=g.transmissive;if(p.setupLights(),W.isArrayCamera){const Ee=W.cameras;if(K.length>0)for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){const Oe=Ee[Ne];Ad(oe,K,E,Oe)}pe&&Ve.render(E);for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){const Oe=Ee[Ne];Td(g,E,Oe,Oe.viewport)}}else K.length>0&&Ad(oe,K,E,W),pe&&Ve.render(E),Td(g,E,W);k!==null&&L===0&&(G.updateMultisampleRenderTarget(k),G.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(_,E,W),Ie.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],de===!0&&Re.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function mc(E,W,re,oe){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){oe&&_e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);const Ne=H.update(E),ze=E.material;ze.visible&&g.push(E,Ne,ze,re,_e.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){const Ne=H.update(E),ze=E.material;if(oe&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_e.copy(E.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),_e.copy(Ne.boundingSphere.center)),_e.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(ze)){const Oe=Ne.groups;for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const je=Oe[Qe],dt=ze[je.materialIndex];dt&&dt.visible&&g.push(E,Ne,dt,re,_e.z,je)}}else ze.visible&&g.push(E,Ne,ze,re,_e.z,null)}}const Ee=E.children;for(let Ne=0,ze=Ee.length;Ne<ze;Ne++)mc(Ee[Ne],W,re,oe)}function Td(E,W,re,oe){const K=E.opaque,Ee=E.transmissive,Ne=E.transparent;p.setupLightsView(re),de===!0&&Re.setGlobalState(_.clippingPlanes,re),oe&&D.viewport(P.copy(oe)),K.length>0&&Vs(K,W,re),Ee.length>0&&Vs(Ee,W,re),Ne.length>0&&Vs(Ne,W,re),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Ad(E,W,re,oe){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[oe.id]===void 0&&(p.state.transmissionRenderTarget[oe.id]=new Cr(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Us:xi,minFilter:Sr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const Ee=p.state.transmissionRenderTarget[oe.id],Ne=oe.viewport||P;Ee.setSize(Ne.z*_.transmissionResolutionScale,Ne.w*_.transmissionResolutionScale);const ze=_.getRenderTarget(),Oe=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(Ee),_.getClearColor(ie),te=_.getClearAlpha(),te<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Ve.render(re);const tt=_.toneMapping;_.toneMapping=tr;const je=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),p.setupLightsView(oe),de===!0&&Re.setGlobalState(_.clippingPlanes,oe),Vs(E,re,oe),G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee),Z.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Et=0,zt=W.length;Et<zt;Et++){const Ut=W[Et],Ct=Ut.object,Ze=Ut.geometry,Ft=Ut.material,pt=Ut.group;if(Ft.side===hi&&Ct.layers.test(oe.layers)){const Rn=Ft.side;Ft.side=yn,Ft.needsUpdate=!0,Rd(Ct,re,oe,Ze,Ft,pt),Ft.side=Rn,Ft.needsUpdate=!0,dt=!0}}dt===!0&&(G.updateMultisampleRenderTarget(Ee),G.updateRenderTargetMipmap(Ee))}_.setRenderTarget(ze,Oe,Qe),_.setClearColor(ie,te),je!==void 0&&(oe.viewport=je),_.toneMapping=tt}function Vs(E,W,re){const oe=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Ee=E.length;K<Ee;K++){const Ne=E[K],ze=Ne.object,Oe=Ne.geometry,Qe=Ne.group;let tt=Ne.material;tt.allowOverride===!0&&oe!==null&&(tt=oe),ze.layers.test(re.layers)&&Rd(ze,W,re,Oe,tt,Qe)}}function Rd(E,W,re,oe,K,Ee){E.onBeforeRender(_,W,re,oe,K,Ee),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(_,W,re,oe,E,Ee),K.transparent===!0&&K.side===hi&&K.forceSinglePass===!1?(K.side=yn,K.needsUpdate=!0,_.renderBufferDirect(re,W,oe,K,E,Ee),K.side=Oi,K.needsUpdate=!0,_.renderBufferDirect(re,W,oe,K,E,Ee),K.side=hi):_.renderBufferDirect(re,W,oe,K,E,Ee),E.onAfterRender(_,W,re,oe,K,Ee)}function Ws(E,W,re){W.isScene!==!0&&(W=I);const oe=z.get(E),K=p.state.lights,Ee=p.state.shadowsArray,Ne=K.state.version,ze=ee.getParameters(E,K.state,Ee,W,re),Oe=ee.getProgramCacheKey(ze);let Qe=oe.programs;oe.environment=E.isMeshStandardMaterial?W.environment:null,oe.fog=W.fog,oe.envMap=(E.isMeshStandardMaterial?ge:ce).get(E.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",xe),Qe=new Map,oe.programs=Qe);let tt=Qe.get(Oe);if(tt!==void 0){if(oe.currentProgram===tt&&oe.lightsStateVersion===Ne)return Pd(E,ze),tt}else ze.uniforms=ee.getUniforms(E),E.onBeforeCompile(ze,_),tt=ee.acquireProgram(ze,Oe),Qe.set(Oe,tt),oe.uniforms=ze.uniforms;const je=oe.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(je.clippingPlanes=Re.uniform),Pd(E,ze),oe.needsLights=Yp(E),oe.lightsStateVersion=Ne,oe.needsLights&&(je.ambientLightColor.value=K.state.ambient,je.lightProbe.value=K.state.probe,je.directionalLights.value=K.state.directional,je.directionalLightShadows.value=K.state.directionalShadow,je.spotLights.value=K.state.spot,je.spotLightShadows.value=K.state.spotShadow,je.rectAreaLights.value=K.state.rectArea,je.ltc_1.value=K.state.rectAreaLTC1,je.ltc_2.value=K.state.rectAreaLTC2,je.pointLights.value=K.state.point,je.pointLightShadows.value=K.state.pointShadow,je.hemisphereLights.value=K.state.hemi,je.directionalShadowMap.value=K.state.directionalShadowMap,je.directionalShadowMatrix.value=K.state.directionalShadowMatrix,je.spotShadowMap.value=K.state.spotShadowMap,je.spotLightMatrix.value=K.state.spotLightMatrix,je.spotLightMap.value=K.state.spotLightMap,je.pointShadowMap.value=K.state.pointShadowMap,je.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=tt,oe.uniformsList=null,tt}function Cd(E){if(E.uniformsList===null){const W=E.currentProgram.getUniforms();E.uniformsList=Ta.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Pd(E,W){const re=z.get(E);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function qp(E,W,re,oe,K){W.isScene!==!0&&(W=I),G.resetTextureUnits();const Ee=W.fog,Ne=oe.isMeshStandardMaterial?W.environment:null,ze=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Co,Oe=(oe.isMeshStandardMaterial?ge:ce).get(oe.envMap||Ne),Qe=oe.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,tt=!!re.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),je=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,Et=!!re.morphAttributes.color;let zt=tr;oe.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(zt=_.toneMapping);const Ut=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Ct=Ut!==void 0?Ut.length:0,Ze=z.get(oe),Ft=p.state.lights;if(de===!0&&(V===!0||E!==y)){const fn=E===y&&oe.id===S;Re.setState(oe,E,fn)}let pt=!1;oe.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ft.state.version||Ze.outputColorSpace!==ze||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==Oe||oe.fog===!0&&Ze.fog!==Ee||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Re.numPlanes||Ze.numIntersection!==Re.numIntersection)||Ze.vertexAlphas!==Qe||Ze.vertexTangents!==tt||Ze.morphTargets!==je||Ze.morphNormals!==dt||Ze.morphColors!==Et||Ze.toneMapping!==zt||Ze.morphTargetsCount!==Ct)&&(pt=!0):(pt=!0,Ze.__version=oe.version);let Rn=Ze.currentProgram;pt===!0&&(Rn=Ws(oe,W,K));let Br=!1,Cn=!1,Xo=!1;const Ot=Rn.getUniforms(),Hn=Ze.uniforms;if(D.useProgram(Rn.program)&&(Br=!0,Cn=!0,Xo=!0),oe.id!==S&&(S=oe.id,Cn=!0),Br||y!==E){D.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ot.setValue(A,"projectionMatrix",E.projectionMatrix),Ot.setValue(A,"viewMatrix",E.matrixWorldInverse);const wn=Ot.map.cameraPosition;wn!==void 0&&wn.setValue(A,ue.setFromMatrixPosition(E.matrixWorld)),R.logarithmicDepthBuffer&&Ot.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ot.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Cn=!0,Xo=!0)}if(K.isSkinnedMesh){Ot.setOptional(A,K,"bindMatrix"),Ot.setOptional(A,K,"bindMatrixInverse");const fn=K.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ot.setValue(A,"boneTexture",fn.boneTexture,G))}K.isBatchedMesh&&(Ot.setOptional(A,K,"batchingTexture"),Ot.setValue(A,"batchingTexture",K._matricesTexture,G),Ot.setOptional(A,K,"batchingIdTexture"),Ot.setValue(A,"batchingIdTexture",K._indirectTexture,G),Ot.setOptional(A,K,"batchingColorTexture"),K._colorsTexture!==null&&Ot.setValue(A,"batchingColorTexture",K._colorsTexture,G));const Gn=re.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&Se.update(K,re,Rn),(Cn||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,Ot.setValue(A,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Hn.envMap.value=Oe,Hn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&W.environment!==null&&(Hn.envMapIntensity.value=W.environmentIntensity),Cn&&(Ot.setValue(A,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&Kp(Hn,Xo),Ee&&oe.fog===!0&&ve.refreshFogUniforms(Hn,Ee),ve.refreshMaterialUniforms(Hn,oe,$,se,p.state.transmissionRenderTarget[E.id]),Ta.upload(A,Cd(Ze),Hn,G)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Ta.upload(A,Cd(Ze),Hn,G),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ot.setValue(A,"center",K.center),Ot.setValue(A,"modelViewMatrix",K.modelViewMatrix),Ot.setValue(A,"normalMatrix",K.normalMatrix),Ot.setValue(A,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const fn=oe.uniformsGroups;for(let wn=0,gc=fn.length;wn<gc;wn++){const cr=fn[wn];ot.update(cr,Rn),ot.bind(cr,Rn)}}return Rn}function Kp(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,W,re){const oe=z.get(E);oe.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),z.get(E.texture).__webglTexture=W,z.get(E.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:re,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){const re=z.get(E);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0};const jp=A.createFramebuffer();this.setRenderTarget=function(E,W=0,re=0){k=E,T=W,L=re;let oe=!0,K=null,Ee=!1,Ne=!1;if(E){const Oe=z.get(E);if(Oe.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(A.FRAMEBUFFER,null),oe=!1;else if(Oe.__webglFramebuffer===void 0)G.setupRenderTarget(E);else if(Oe.__hasExternalTextures)G.rebindTextures(E,z.get(E.texture).__webglTexture,z.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const je=E.depthTexture;if(Oe.__boundDepthTexture!==je){if(je!==null&&z.has(je)&&(E.width!==je.image.width||E.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(E)}}const Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);const tt=z.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(tt[W])?K=tt[W][re]:K=tt[W],Ee=!0):E.samples>0&&G.useMultisampledRTT(E)===!1?K=z.get(E).__webglMultisampledFramebuffer:Array.isArray(tt)?K=tt[re]:K=tt,P.copy(E.viewport),N.copy(E.scissor),Y=E.scissorTest}else P.copy(F).multiplyScalar($).floor(),N.copy(J).multiplyScalar($).floor(),Y=q;if(re!==0&&(K=jp),D.bindFramebuffer(A.FRAMEBUFFER,K)&&oe&&D.drawBuffers(E,K),D.viewport(P),D.scissor(N),D.setScissorTest(Y),Ee){const Oe=z.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,re)}else if(Ne){const Oe=W;for(let Qe=0;Qe<E.textures.length;Qe++){const tt=z.get(E.textures[Qe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,re,Oe)}}else if(E!==null&&re!==0){const Oe=z.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Oe.__webglTexture,re)}S=-1},this.readRenderTargetPixels=function(E,W,re,oe,K,Ee,Ne,ze=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){D.bindFramebuffer(A.FRAMEBUFFER,Oe);try{const Qe=E.textures[ze],tt=Qe.format,je=Qe.type;if(!R.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-oe&&re>=0&&re<=E.height-K&&(E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ze),A.readPixels(W,re,oe,K,Ke.convert(tt),Ke.convert(je),Ee))}finally{const Qe=k!==null?z.get(k).__webglFramebuffer:null;D.bindFramebuffer(A.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,W,re,oe,K,Ee,Ne,ze=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(W>=0&&W<=E.width-oe&&re>=0&&re<=E.height-K){D.bindFramebuffer(A.FRAMEBUFFER,Oe);const Qe=E.textures[ze],tt=Qe.format,je=Qe.type;if(!R.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,dt),A.bufferData(A.PIXEL_PACK_BUFFER,Ee.byteLength,A.STREAM_READ),E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ze),A.readPixels(W,re,oe,K,Ke.convert(tt),Ke.convert(je),0);const Et=k!==null?z.get(k).__webglFramebuffer:null;D.bindFramebuffer(A.FRAMEBUFFER,Et);const zt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await dm(A,zt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,dt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ee),A.deleteBuffer(dt),A.deleteSync(zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,re=0){const oe=Math.pow(2,-re),K=Math.floor(E.image.width*oe),Ee=Math.floor(E.image.height*oe),Ne=W!==null?W.x:0,ze=W!==null?W.y:0;G.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,re,0,0,Ne,ze,K,Ee),D.unbindTexture()};const Jp=A.createFramebuffer(),Zp=A.createFramebuffer();this.copyTextureToTexture=function(E,W,re=null,oe=null,K=0,Ee=null){Ee===null&&(K!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=K,K=0):Ee=0);let Ne,ze,Oe,Qe,tt,je,dt,Et,zt;const Ut=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(re!==null)Ne=re.max.x-re.min.x,ze=re.max.y-re.min.y,Oe=re.isBox3?re.max.z-re.min.z:1,Qe=re.min.x,tt=re.min.y,je=re.isBox3?re.min.z:0;else{const Gn=Math.pow(2,-K);Ne=Math.floor(Ut.width*Gn),ze=Math.floor(Ut.height*Gn),E.isDataArrayTexture?Oe=Ut.depth:E.isData3DTexture?Oe=Math.floor(Ut.depth*Gn):Oe=1,Qe=0,tt=0,je=0}oe!==null?(dt=oe.x,Et=oe.y,zt=oe.z):(dt=0,Et=0,zt=0);const Ct=Ke.convert(W.format),Ze=Ke.convert(W.type);let Ft;W.isData3DTexture?(G.setTexture3D(W,0),Ft=A.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),Ft=A.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),Ft=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment);const pt=A.getParameter(A.UNPACK_ROW_LENGTH),Rn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Br=A.getParameter(A.UNPACK_SKIP_PIXELS),Cn=A.getParameter(A.UNPACK_SKIP_ROWS),Xo=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ut.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ut.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Qe),A.pixelStorei(A.UNPACK_SKIP_ROWS,tt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,je);const Ot=E.isDataArrayTexture||E.isData3DTexture,Hn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){const Gn=z.get(E),fn=z.get(W),wn=z.get(Gn.__renderTarget),gc=z.get(fn.__renderTarget);D.bindFramebuffer(A.READ_FRAMEBUFFER,wn.__webglFramebuffer),D.bindFramebuffer(A.DRAW_FRAMEBUFFER,gc.__webglFramebuffer);for(let cr=0;cr<Oe;cr++)Ot&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,z.get(E).__webglTexture,K,je+cr),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,z.get(W).__webglTexture,Ee,zt+cr)),A.blitFramebuffer(Qe,tt,Ne,ze,dt,Et,Ne,ze,A.DEPTH_BUFFER_BIT,A.NEAREST);D.bindFramebuffer(A.READ_FRAMEBUFFER,null),D.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||z.has(E)){const Gn=z.get(E),fn=z.get(W);D.bindFramebuffer(A.READ_FRAMEBUFFER,Jp),D.bindFramebuffer(A.DRAW_FRAMEBUFFER,Zp);for(let wn=0;wn<Oe;wn++)Ot?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Gn.__webglTexture,K,je+wn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Gn.__webglTexture,K),Hn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,fn.__webglTexture,Ee,zt+wn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,fn.__webglTexture,Ee),K!==0?A.blitFramebuffer(Qe,tt,Ne,ze,dt,Et,Ne,ze,A.COLOR_BUFFER_BIT,A.NEAREST):Hn?A.copyTexSubImage3D(Ft,Ee,dt,Et,zt+wn,Qe,tt,Ne,ze):A.copyTexSubImage2D(Ft,Ee,dt,Et,Qe,tt,Ne,ze);D.bindFramebuffer(A.READ_FRAMEBUFFER,null),D.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Hn?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Ft,Ee,dt,Et,zt,Ne,ze,Oe,Ct,Ze,Ut.data):W.isCompressedArrayTexture?A.compressedTexSubImage3D(Ft,Ee,dt,Et,zt,Ne,ze,Oe,Ct,Ut.data):A.texSubImage3D(Ft,Ee,dt,Et,zt,Ne,ze,Oe,Ct,Ze,Ut):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ee,dt,Et,Ne,ze,Ct,Ze,Ut.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ee,dt,Et,Ut.width,Ut.height,Ct,Ut.data):A.texSubImage2D(A.TEXTURE_2D,Ee,dt,Et,Ne,ze,Ct,Ze,Ut);A.pixelStorei(A.UNPACK_ROW_LENGTH,pt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Rn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Br),A.pixelStorei(A.UNPACK_SKIP_ROWS,Cn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Xo),Ee===0&&W.generateMipmaps&&A.generateMipmap(Ft),D.unbindTexture()},this.initRenderTarget=function(E){z.get(E).__webglFramebuffer===void 0&&G.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?G.setTextureCube(E,0):E.isData3DTexture?G.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?G.setTexture2DArray(E,0):G.setTexture2D(E,0),D.unbindTexture()},this.resetState=function(){T=0,L=0,k=null,D.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const yo=32,Ls=60,nd=9,wr=20,h_=19,dh=17.6,d_=wr*2+nd,lp=n=>n%2===0?"two":"one";function Fr(n){if(!n.service)return;const e=lp(n.service-1),t=e==="one"?-1:1,i=n.serviceTime,r=i<wr?-1:1,o=Ue((r<0?wr-i:i-wr-nd)/wr,0,1),a=h_+r*t*271*o*o;return{path:e,z:a,sign:t,docked:o===0,holding:Math.abs(a-rt)<dh+6||(rt-a)*t>0&&(rt-a)*t<dh+102}}const id=n=>n.phase==="arrival"||n.phase==="departure"||n.phase==="runround",rr=n=>id(n)&&!!n.service,Wa=n=>{const e=Fr(n);return e?e.holding:n.phase==="arrival"?Ye(n.tail+xt/2,"main").z>rt-5.5:n.job!=="roundtrip"?!1:n.phase==="runround"?n.electric>-18:n.phase==="departure"&&(n.exchangeDone?Ye(n.car-xt/2,"relief").z<rt+5.5:Ye(n.electric+Fi/2,"relief").z>rt-5.5)},uh=[10,6,5];function un(n,e=!1){if(e?!Wa(n)||n.warning<2.8:!n.heldRoad||n.timer<2.8)return!1;const t=e?0:-18,i=e?xn:-18;return n.traffic.every((r,o)=>r<t-4.8-uh[o]/2||r>i+4.8+uh[o]/2)}function u_(n){if(n.service){const i=Fr(n),r=(rt-i.z)*i.sign-dh;(r>9||r<0||un(n,!0))&&(n.serviceTime+=Lt),n.serviceTime>=d_&&(n.service=0,n.serviceTime=0)}else!id(n)&&n.elapsed>=n.booked&&n.phase!=="done"&&(n.service=1+Math.round((n.booked-yo)/Ls),n.booked+=Ls);const e=Wa(n);n.warning=e?n.warning+Lt:0;const t=[7.2,-8.5,7.2];for(let i=0;i<3;i++){const r=t[i],o=n.traffic[i],a=Math.sign(r),s=o+a*uh[i]/2,l=i!==1&&n.traffic[i===0?2:0]-o>0&&n.traffic[i===0?2:0]-o<10,c=d=>{const u=(d-s)*a;return u>5.8&&u<7};if(l||e&&c(a>0?-18:xn)||n.heldRoad&&c(-18))continue;const h=o+r*Lt;n.traffic[i]=h>96?-102:h<-104?89:h}}const rd=-78,fh=125,Aa=245,hp=-225,fo=(xt+Fi)/2,Xa=n=>n.phase==="runround"?"loop":(n.phase==="departure"||n.phase==="dispatch"||n.phase==="done")&&n.job!=="inbound"&&(n.job==="roundtrip"||!n.exchangeDone)?"relief":"main",dp=n=>n.job==="roundtrip"||(n.job==="inbound"?n.phase==="request"||n.phase==="arrival":n.phase==="departure"&&!rr(n)),f_=n=>n.phase==="runround"||n.phase==="departure"&&(n.job==="roundtrip"?n.exchangeDone:!n.exchangeDone);function p_(n){const e=xl(rd),t=xl(fh),i=Ue((n.timer-2)/31,0,1);if(n.electric>42&&n.electric<50&&!un(n,!0)){n.timer-=Lt;return}n.electric=e+(t-e)*i*i*(3-2*i),n.timer>=36&&(n.phase="departure",n.timer=0,n.electric=fh)}const Zc=n=>n.job==="shed"&&n.phase==="approach",Gu=n=>n.job==="shed"&&n.phase==="withdraw",Vu=n=>n.phase==="clearLoop"||n.phase==="shove"||n.phase==="spot"&&n.heldRoad,m_=n=>ut(n)&&n.phase==="draw"||ft(n)&&n.phase==="withdraw",g_=n=>n.phase==="assemble"||n.phase==="stow"||ut(n)&&n.phase==="approach",Wu=(n,e)=>n.phase==="runround"&&!rr(n)&&n.timer>=1.7&&n.electric+ir+Fi/2<=e,up=[{code:"D",at:-67,route:!1,direction:1,offset:ti(.32),clear:n=>Zc(n)&&_t(n).high<=-67},{code:"J3",at:Yt-4,route:!1,direction:1,offset:ti(.3,.36),clear:n=>Wu(n,Yt-4)||(Zc(n)||Vu(n)||g_(n))&&_t(n).high<=Yt-4},{code:"J",at:-3.9,route:!1,direction:1,offset:ti(.3,.36),clear:n=>Wu(n,-3.9)||(Zc(n)||Vu(n))&&_t(n).high<=-3.9},{code:"T4",at:kd,route:!1,direction:-1,offset:cs,clear:n=>(Gu(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&_t(n).low>=kd},{code:"T3",at:ls,route:"three",direction:-1,offset:cs+.055,clear:n=>m_(n)&&_t(n).low>=ls||(n.phase==="arrival"||n.phase==="departure"&&n.job!=="roundtrip")&&n.exchangeDone&&n.electric-Fi/2>=ls},{code:"W",at:Ba,route:!0,direction:-1,offset:ti(.3,.45),clear:n=>ft(n)&&n.phase==="draw"&&_t(n).low>=Ba},{code:"S",at:-67,route:!1,direction:-1,offset:cs,clear:n=>Gu(n)&&_t(n).low>=-67}];function x_(n){const e=Ye(n.at,n.route,-n.direction*n.offset);return{...e,yaw:e.yaw+(n.direction>0?Math.PI:0)}}function Ra(n="delivery"){const e=n==="collection"||n==="outbound",t=n==="inbound"||n==="roundtrip",i=n==="shed";return{job:n,returning:!1,service:0,serviceTime:0,booked:yo,warning:0,bays:0,s:n==="grain"?140:t?-49:i?In:e?86.5:28,car:n==="grain"?yf:t?Aa+fo:i?a0:e?nr:t0,tail:t?Aa+fo+xt:Li,paired:t,tailBrake:n==="outbound",electric:t?Aa:hp,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:t,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flagControl:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!t,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function v_(n,e){const t={...Ra(n),...e};if(e.booked===void 0&&t.elapsed>yo&&(t.booked=yo+Math.ceil((t.elapsed-yo)/Ls)*Ls),e.electricCoupled===void 0&&Ii(t)&&(t.exchangeDone=Kt(t)&&t.timer>=21,t.electricCoupled=ut(t)?t.phase==="request"||t.phase==="arrival"&&!t.exchangeDone:t.phase==="done"||t.exchangeDone,(Kt(t)||ut(t)&&t.phase==="request")&&(t.handbrake=!t.electricCoupled)),e.shedDoors===void 0&&gt(t)&&(t.phase!=="cold"||t.battery)&&(t.shedDoors=1),e.worksGate===void 0&&vi(t)){const i=_t(t).low<Ar+.5&&_t(t).high>Ar-.5;(t.heldRoad&&t.phase!=="protect"||i)&&(t.worksGate=1)}return t}const It=n=>n.job==="oil",kt=n=>n.job==="grain",si=n=>ki(n)||kt(n),od=n=>kt(n)&&(n.phase==="hatch"||n.phase==="filling"||n.bays===2),sd=n=>_t(n).high<=nn-4,Xu=2.75,ad=.55,fp=16,Ca=11,hc=n=>n===0?Xu:-Xu,qa=n=>Math.abs(n.car+hc(n.bays)-Fo)<=ad;function pp(n){const e=n.phase==="filling"?n.timer:0,t=(i,r)=>Ue(Math.min(e-i,Ca-i-e)/r,0,1);return{lid:t(0,1),spout:t(1,1),flow:e>=2&&e<Ca-2,tonnes:fp*(n.bays+Ue((e-2)/(Ca-4),0,1))}}const ps=n=>kt(n)?"H43":It(n)?"T21":"B17",cd=n=>Math.abs(n.car-zn)<=vs,mp=n=>It(n)&&["pump","withdraw","transfer","done"].includes(n.phase),ld=n=>kt(n)&&!Or(n)&&n.s>115||It(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),hd=18;function gp(n){const e=It(n)?n.phase==="done"?hd:n.phase==="transfer"?n.timer:0:0;return{time:e,hose:Ue(Math.min((e-1.5)/1.5,(16.5-e)/1.5),0,1),tonnes:Ph*Ue((e-3)/12,0,1)}}const gt=n=>n.job==="shed",Ii=n=>ut(n)||ki(n),Kt=id,Xn=n=>n.job==="roundtrip"&&n.returning,mi=n=>Xn(n)&&n.phase==="departure",ph=31,dc=n=>_t(n).low>=Ba+1&&_t(n).high<=_n-5.5,Or=n=>ut(n)?["approach","draw","setting"].includes(n.phase):ft(n)&&(Xn(n)?["assemble","stow","withdraw","bypass"]:["assemble","stow","withdraw","dispatch","departure","done"]).includes(n.phase),rs=n=>ft(n)||ut(n)&&!vi(n),vi=n=>gt(n)?!1:ft(n)?!Or(n):["shove","protect","spot","mill","withdraw","processing","done"].includes(n.phase)||ld(n),zs=n=>od(n)&&vi(n)?"grain":mp(n)?"oil":Or(n)?"three":vi(n),dd=n=>Xn(n)&&["clearLoop","dispatch","runround","departure","done"].includes(n.phase)?"relief":Kt(n)||ut(n)&&n.phase==="request"||si(n)&&n.phase==="done"?"main":zs(n),mh=n=>n.paired?dd(n):!0,Un=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,qn=n=>n.phase==="fetch"?Math.abs(n.car+xt-n.tail)<1e-4:xp(n),__=n=>Math.abs(n.tail-Li)<=2.4,ud=n=>n.phase==="mill"&&__(n),uc=n=>Xn(n)?n.car-xt/2>=ls&&n.tail+xt/2+Fi+ir<=rt-5.75:_t(n).low-(Fi-bn)>=ls&&_t(n).high<=rt-5.5-ir,nt=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,ks=n=>Math.abs(n.s+Tn-n.car)<1e-4,xp=n=>Math.abs(n.car+xt-go)<1e-4,fd=n=>Math.abs(n.car-nr)<=vs,ko=n=>!n.gateMotion&&(n.phase!=="request"||gt(n))&&(!gt(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["processing","bypass","runround","arrival","dispatch","departure","line","throw","filling","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),fc=n=>n.car-xt/2>=32&&_t(n).high<=rt-5.5,vp=n=>_t(n).low>=In-9.17&&_t(n).high<=In+9.9,Ui=n=>ft(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,kr=n=>n.heldRoad&&(Ui(n)?_t(n).high<=_n-5.5:n.phase==="spot"&&_t(n).low>=_n+5.5&&_t(n).high<=on-1),Ka=n=>_t(n).low>=Ar+.5,Hs=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function Do(n,e=!1){return n.gateMotion?null:gt(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&vp(n)&&n.shedDoors===1?"closeShed":null:e&&n.phase==="returnGate"&&Ka(n)&&n.worksGate===0||n.phase==="protect"&&un(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Ui(n)?kr(n):Hs(n)&&Ka(n))?"closeWorks":null}function y_(n){const e=gt(n),t=e?"shedDoors":"worksGate",i=n.gateMotion;n[t]=Ue(n[t]+i*Lt/(e?2.6:2.25),0,1),!(n[t]>0&&n[t]<1)&&(n.gateMotion=0,!(i>0)&&(e?(n.phase="done",n.timer=0):It(n)?n.phase="line":ut(n)&&(n.phase="mill")))}const Ya=n=>ft(n)||ut(n)?Yt:0,pd=n=>_t(n).high<=Ya(n)-4&&_t(n).low>=-67,md=n=>_t(n).low>=0&&_t(n).high<=_n-5.5,gd=n=>It(n)?_t(n).high<=n.car-xt/2-10:gt(n)?vp(n):ft(n)?pd(n):_t(n).high<=n.car-xt/2-3;function qt(n){switch(n.phase){case"clearI2":return nn-7-Dn(n);case"hatch":case"filling":return Fo-hc(n.bays)-Tn;case"stage":return s0;case"clearLoop":return 41;case"stow":return Xn(n)?26-Tn:Lh-Tn;case"request":case"approach":return n.car-Tn;case"returnGate":return xo+3;case"neck":case"draw":case"setting":if(Ui(n)){const e=_n-8-Dn(n);return n.phase==="neck"?Math.max(e,Ba+bn/2+1):e}return Math.max(-59,Ya(n)-10-Dn(n));case"protect":return ft(n)?xo+3:_n-13-Dn(n);case"shove":return _n-13-Dn(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(It(n)||n.paired)?xo+4:n0;case"assemble":return vf;case"fetch":return n.tail-xt-Tn;case"mill":return Li-xt-Tn;case"pump":return zn-Tn;case"withdraw":return It(n)?zn-27:gt(n)?In:ft(n)?Yt-13:87;default:return n.s}}function Pa(n){return n.phase==="clearI2"?-1:n.phase==="clearLoop"?n.s>qt(n)?-1:1:n.phase==="hatch"?n.s>qt(n)+ad?-1:1:gt(n)&&n.phase==="withdraw"?n.s<In?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>qt(n)+vs?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&ft(n)?-1:1}function Qo(n){return n.phase==="clearLoop"&&dc(n)||n.phase==="clearI2"&&sd(n)||n.phase==="hatch"&&qa(n)||kr(n)||Hs(n)&&Ka(n)||n.phase==="stage"&&fc(n)||n.phase==="stow"&&uc(n)||n.phase==="draw"&&!n.heldRoad&&pd(n)||n.phase==="shove"&&md(n)||n.phase==="spot"&&!n.heldRoad&&fd(n)||n.phase==="pump"&&cd(n)||ud(n)||Un(n)&&qn(n)||n.phase==="withdraw"&&gd(n)}function qu(n){if(!nt(n)||n.parked||!n.running||n.air<1||n.gateMotion||gt(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="hatch"&&qa(n))n.phase="filling",n.timer=0,ri(n);else if(n.phase==="request"&&ut(n)||n.phase==="dispatch"){if(n.phase==="dispatch"&&Xn(n)){if(!dc(n))return!1;n.phase="runround",n.electric=xl(rd)}else n.phase=n.phase==="dispatch"?"departure":"arrival";n.timer=0}else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(un(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&_t(n).high<=_n-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&pd(n))n.phase="setting",n.timer=0;else return!1;return!0}function _p(n){return!nt(n)||!ko(n)?!1:(n.dir*=-1,!0)}function xd(n,e){var t;return!ko(n)||e>0&&((t=n.overrun)==null?void 0:t.direction)===n.dir?!1:(n.power=Ue(Math.round(e),0,5),n.power&&(n.brake=0),!0)}function ri(n,e=1){var t;n.brake=((t=n.overrun)==null?void 0:t.direction)===n.dir?1:Ue(e,0,1),n.brake&&(n.power=0)}function b_(n,e=!1){if(!nt(n)||n.gateMotion||n.overrun)return!1;const t=Do(n,e),i=Ni(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(kr(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="clearI2"&&sd(n)||n.phase==="line"&&It(n)&&!n.heldRoad&&n.car+xt/2<on)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&ks(n))n.coupled?(n.handbrake=!1,n.phase=kt(n)?"clearI2":gt(n)?"stage":ki(n)?"fetch":ft(n)?"returnGate":"draw"):n.coupled=!0;else if(ud(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&qn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&md(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&fc(n)||n.phase==="stow"&&uc(n)||n.phase==="spot"&&fd(n)&&!It(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&cd(n)||n.phase==="assemble"&&xp(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function gh(n){const e=Math.abs(n.s-qt(n));return Un(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:Ue(3+(e-6)*.61,3,Ld):ko(n)?n.phase==="withdraw"&&!ft(n)&&!gt(n)?6:Ue(2.5+(e-4)*.55,2.5,Ld):0}function yp(n,e=!1){const t=n.coupled?n.paired?2:1:0;return e?1.9+.58*t:1.35+.43*t}const bp=n=>n.coupled?n.paired||n.bays>0?1.02:1.34:1.65;function M_(n){const e=n.brake*n.air-n.pressure,t=Lt/yp(n,e<0);n.pressure+=Ue(e,-t,t)}function xh(n){return Mp(Math.abs(n.v),bp(n),n.pressure,yp(n))}function Mp(n,e,t,i){const r=Math.min((1-t)*i,Math.sqrt((t*i)**2+2*i*n/e)-t*i),o=Math.max(0,n-e*(t*r+.5*r*r/i));return n*r-e*(t*r*r/2+r**3/(6*i))+o**2/(2*e)}function S_(n){return n.gateMotion||gt(n)&&!n.shedDoors||!nt(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")?!1:(ri(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function w_(n){if(!n.parked||!nt(n)||!gt(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=0);else return!1;return!0}function Io(n){if(n.overrun||n.joined&&n.coupled)return null;if(n.phase==="approach"&&!n.coupled)return{name:ps(n),gap:qt(n)-n.s};if(n.phase==="clearLoop")return{name:"Track 4",gap:dc(n)?0:Math.abs(qt(n)-n.s)};if(n.phase==="withdraw"&&!n.coupled)return{name:gt(n)?"Shed":ft(n)?"J3":It(n)?"L":"W",gap:gd(n)?0:Math.abs(qt(n)-n.s)};if(!n.coupled)return null;const e=_t(n).high;return Un(n)?{name:n.phase==="fetch"?"G32":"T21",gap:qt(n)-n.s}:n.phase==="clearI2"?{name:"I2",gap:Math.max(0,e-nn+4)}:n.phase==="hatch"?{name:"M · "+(n.bays+1),gap:Math.max(0,Math.abs(n.s-qt(n))-ad)}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Li)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-zn)-vs)}:Ui(n)?{name:"Road",gap:Math.max(0,e-_n+5.5)}:n.phase==="draw"?{name:Ya(n)===Yt?"J3":"J",gap:Math.max(0,e-Ya(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,qt(n)-n.s)}:n.phase==="spot"?n.paired||It(n)?{name:"Gate",gap:Math.max(0,xo-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-nr)-vs)}:n.phase==="stow"?{name:"Track 3",gap:uc(n)?0:Math.abs(qt(n)-n.s)}:n.phase==="stage"?{name:"Track 4",gap:fc(n)?0:Math.abs(qt(n)-n.s)}:null}function La(n){if(!Un(n)){const t=Io(n);return!t||t.gap<=1e-6?"stop":t.gap<=11+xh(n)?"slow":"approach"}const e=qt(n)-n.s;return qn(n)||e<=.35&&n.v>.15?"stop":e<=11?"slow":"approach"}function vd(n){return n.signalling?n.flag:La(n)}function E_(n,e){if(!n.signalling||e!=="stop"&&(!ko(n)||Un(n)&&qn(n)||n.phase==="approach"&&ks(n)||n.overrun))return!1;if(e==="stop")ri(n);else if(Un(n)&&n.dir<0&&!_p(n)||!xd(n,e==="slow"?1:4))return!1;return n.flagControl=!0,n.flag=e,!0}const ga=n=>n.electricCoupled;function Ni(n){return!Kt(n)||n.phase==="runround"||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function T_(n){if(rr(n)){n.timer=0;return}if(n.phase==="runround"){p_(n);return}const e=n.phase==="arrival",t=mi(n),i=t?n.tail+fo:(e?Lh:n.car)-fo;if(Ni(n)&&(n.timer=19),t&&n.exchangeDone&&n.timer>23&&n.electric<rt&&!un(n,!0)&&(n.timer=23),n.timer<19){const r=e?Aa:t?fh:hp,o=n.timer/19,a=t?o*o*(3-2*o):o<.75?o/.875:1-(1-o)**2/.4375;if((e||t)&&n.electric<92&&n.electric>84&&!un(n,!0)){n.timer-=Lt;return}n.electric=r+(i-r)*a}else if(n.timer<=23)n.electric=i;else if(e&&n.job==="roundtrip"){const r=Ue((n.timer-23)/16,0,1);n.electric=i+(rd-i)*r*r*(3-2*r)}else n.electric+=(t?1:-1)*Math.min(14,(n.timer-23)*1.44)*Lt;(e?n.timer<=23:n.timer>23)&&(t?(n.tail=n.electric-fo,n.car=n.tail-xt):(n.car=n.electric+fo,n.tail=n.car+xt)),n.timer>23&&(t?n.car>256:e&&n.job==="roundtrip"?n.timer>=39:n.electric<-240)&&(n.phase=e?"approach":"done",n.timer=0)}function A_(n){const e=bn/2,t=-68+e,i=_n-5.5-Dn(n)+1,r=rt-5.5+1-Dn(n)-(Or(n)?ir:0),o=In-9.17+e,a=n.worksGate===1||n.gateMotion?i0-1:xo,s=(od(n)?ys:_s)-.4-Dn(n),l=n.car-Tn;switch(n.phase){case"request":return gt(n)?[o,l]:[n.s,n.s];case"returnGate":return[a,s];case"neck":return[t,s];case"protect":return ft(n)?[a,s]:[t,Ar-.5-Dn(n)];case"approach":return[gt(n)?o:ft(n)?a:t,l];case"draw":return[t,ft(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?s:i:r];case"clearLoop":case"shove":return[t,i];case"spot":return[n.heldRoad?t:a,ut(n)&&!n.paired?n.tail-xt-Tn:on-1-Dn(n)];case"stage":case"stow":return[t,r];case"clearI2":case"hatch":case"mill":return[a,s];case"assemble":return[t,vf];case"fetch":return[a,qt(n)];case"pump":return[a,zn+14.6-Dn(n)];case"withdraw":return[gt(n)?o:ft(n)?t:It(n)?on+e:a,l];default:return[n.s,n.s]}}function Ku(n,e,t){const i=Math.abs(e)*3.6;t||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function R_(n,e){const t=n.dir,i=t>0?_t(n).high:_t(n).low,r=h=>t*(h-i)>=-1e-8&&t*(e-n.s+i-h)>1e-8,o=vi(n)?!0:zs(n);for(const h of up)if(!(h.direction!==t||!r(h.at))&&!(h.at>0&&o!==h.route)&&!(h.code==="J"&&o==="three")&&!h.clear(n))return{at:h.at,reason:"Passed "+h.code+" at red",points:30,space:3.5};const a=vi(n),l=(a?_n:rt-(Or(n)?ir:0))-t*5.5;if(r(l)&&(!a||!un(n)))return{at:l,reason:"Entered an unprotected crossing",points:40,space:1};const c=Ar-t*.5;return a&&n.worksGate<1&&r(c)?{at:c,reason:"Hit the closed works gate",points:50,space:0}:null}function C_(n){if(n.phase!=="done"&&(n.phase!=="request"||gt(n))&&(n.elapsed+=Lt),n.timer+=Lt,u_(n),n.phase==="done")return;if(M_(n),Kt(n)){T_(n);return}if(n.phase==="processing"){n.door=Ue(Math.min(n.timer,ph-n.timer)*.55,0,1),n.timer>=ph&&(n.returning=!0,n.phase="approach",n.door=n.timer=0,n.exchangeDone=!1);return}if(n.phase==="bypass"&&n.timer>=2.2&&(n.phase="clearLoop"),n.phase==="clearLoop"&&nt(n)&&dc(n)&&!n.overrun){n.phase="dispatch",n.timer=0;return}ut(n)&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+Lt)),n.gateMotion&&y_(n);const e=ft(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase=kt(n)?"hatch":"pump"),n.phase==="filling"){n.timer>=Ca&&(n.bays++,n.phase=n.bays===2?"returnGate":"hatch",n.timer=0);return}if(n.phase==="transfer"){n.timer>=hd&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=si(n)?"stow":e?"assemble":"shove"),n.phase==="protect"&&un(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-Lt),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+Lt/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+Lt*.46)),!n.overrun&&gd(n)&&nt(n))){n.phase=n.job==="roundtrip"?n.returning?"bypass":"processing":It(n)?"transfer":gt(n)?"shutdown":si(n)?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flagControl&&n.flag!=="stop"&&ko(n)&&!n.overrun){const u=n.flag==="slow"?2.35:12;Math.abs(n.v)*3.6>u+.13?ri(n,n.flag==="slow"?.78:.25):Math.abs(n.v)*3.6<u-.09?xd(n,n.flag==="slow"?1:4):(n.power=0,ri(n,0))}const t=n.coupled&&(n.paired||n.bays>0),i=Math.abs(n.v),r=n.power===1?.165/(1+i*2.1):.31*(n.power-1),o=ko(n)&&n.power?r*(n.power===1?1:t?.53:n.coupled?.71:1):0,a=.049+.009*i+.008*i*i+n.pressure*bp(n),s=Math.max(0,i+(o-a)*Lt);n.v=s===0?0:s*n.dir;const[l,c]=A_(n),h=n.s+n.v*Lt,d=n.v&&!n.overrun?R_(n,h):null;if(n.s=h,d){const u=d.at-(n.dir>0?Dn(n):-bn/2);n.overrun={direction:n.dir,limit:u,space:d.space},n.incident=d.reason,n.violations++,n.penalty+=d.points,Ku(n,n.v,!1),ri(n)}if(n.overrun&&n.overrun.direction===n.dir){const u=Ue(n.overrun.limit+n.dir*n.overrun.space,l,c);(n.s-u)*n.dir>=0&&(n.s=u,n.v=0)}else if(n.s<l-1e-8||n.s>c+1e-8){const u=n.dir===1&&(n.phase==="approach"||Un(n)||n.phase==="withdraw");Ku(n,n.v,u),n.s=Ue(n.s,l,c),n.v=0,ri(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+Tn),n.paired&&(n.tail=n.car+xt),n.signalling&&(n.overrun||n.v===0&&n.brake===1||Un(n)&&qn(n))&&(n.flag="stop")}function Yu(n,e,t,i){if((t.z-rt)*(i.z-rt)<0&&!un(e))return null;const r=new O,o=.045,a=(u,f)=>{const m=Math.ceil(u.distanceTo(f)/.08);for(let x=1;x<=m;x++)if(!n.walkable(r.lerpVectors(u,f,x/m),e,o))return!1;return!0};if(!n.walkable(i,e))return null;if(a(t,i))return[i];const s=.42,c=[{p:t,key:0,distance:0,score:0}],h=new Map([[0,0]]),d=[-1,0,1].flatMap(u=>[-1,0,1].filter(f=>f||u).map(f=>({x:u,z:f,cost:Math.hypot(u,f)*s})));for(;c.length&&h.size<14e3;){let u=0;for(let m=1;m<c.length;m++)c[m].score<c[u].score&&(u=m);const f=c[u];if(c[u]=c[c.length-1],c.pop(),f.distance===h.get(f.key)){if(f.p.distanceTo(i)<s*1.5&&a(f.p,i)){const m=[i];for(let x=f;x.prev;x=x.prev)a(x.prev.p,m[0])||m.unshift(x.p);return m}for(const m of d){const x=f.key+m.x+1024*m.z,g=f.distance+m.cost;if((h.get(x)??1/0)<=g+1e-6)continue;const p=f.p.clone();p.x+=m.x*s,p.z+=m.z*s,!(!n.walkable(p,e,o)||!a(f.p,p))&&(h.set(x,g),c.push({p,key:x,distance:g,score:g+1.14*p.distanceTo(i),prev:f}))}}}return null}const po=[-1,1],$c=n=>n==="engine"?bn:n==="electric"?Fi:xt,bo=n=>n/2-.995,ja=1.862,Sp=.573,P_=2.39,Ja=1.609,vh=.302,ju=(n,e)=>n.vehicle===e.vehicle&&n.side===e.side&&n.end===e.end,Xt=.752,Za=6,wp=.18,Mo=.076,Tr=[{start:0,side:-1,route:!0,name:"J"},{start:Yt,side:1,route:"three",name:"J3"}],Pi={...Tr[0],name:"I1"},os={start:0,side:1,route:"grainCurve",name:"I2"},Uo=Math.sqrt(4*sn*Xt),Ci=n=>n?sn*Math.asin(Uo/(sn+Xt)):Uo;function Ep(n,e){if(e.name==="I2")return kt(n)&&n.phase==="throw"?Ue(n.timer/1.6,0,1):Number(od(n));if(e.name==="I1")return n.job==="oil"&&n.phase==="throw"?Ue(n.timer/1.6,0,1):Number(mp(n));if(n.phase==="bypass"){const r=Ue((n.timer-.38)/1.42,0,1);return e.route==="three"?1-r:r}if(n.job==="roundtrip"&&n.returning&&["runround","departure","done"].includes(n.phase))return+(e.route===!0&&n.phase==="runround")*(1-Ue(n.timer/1.6,0,1));const t=n.phase==="setting",i=Ue((n.timer-.38)/1.42,0,1);return e.route==="three"?n.phase==="dispatch"||n.phase==="departure"||si(n)&&n.phase==="done"?0:t?ft(n)?i:ut(n)?1-i:0:Number(Or(n)):t?ft(n)?1-i:i:Number(vi(n))}function Ju(n,e,t,i){const r=e?-n.side:n.side,o=Ye(n.start+t,e&&n.route,r*Xt),a=Mo*(.145+.855*Ue(t/3.6,0,1)),s=e?1-i:i,l=Ye(n.start+t,n.route,r*Xt).x,h=Math.max(0,(Mo+a)/2-Math.abs(l-r*Xt))+wp*s*(1-t/Za)**2;return{x:o.x-r*h,z:o.z,width:a}}const Tp=-1.2,co=1.45,Zu=(n,e)=>n?sn*Math.asin((Uo+e)/(sn+Xt)):Uo+e,Qc=n=>sn-Math.sqrt((sn+Xt)**2-(Uo+n)**2);function L_(){const n=Mo/2,e=.144,t=c=>Math.sqrt((sn+Xt)**2-(sn-c)**2)-Uo,i=t(Xt-e),r=t(Xt+Mo),o=[Tp,i,0,.48,.94,co],a=[-1,1].map(c=>{const h=d=>o.map(u=>{const f=Qc(u),m=c===1?Math.max(Xt,f+e):Math.min(f,Xt-e),x=Math.max(0,u-.94)*.22;return[m+c*x+d,u]});return[...h(-n),...h(n).reverse()]}),s=t(Xt-Mo+.018),l=[[Xt-n,s],[Xt-n,co],[Xt+n,co],[Xt+n,r]];for(const c of[.75,1.1,co])l.push([Qc(c)-n,c]);for(const c of[co,1.1,.75,r,s])l.push([Qc(c)+n,c]);return[...a,l]}const xa=Math.PI,Wn=(n,e,t)=>new O(n,e,t);function _d(n){if(n.gateMotion||n.overrun)return null;if(Kt(n))return Ni(n);const e=Do(n);return e||(n.phase==="line"||n.phase==="clearI2"&&sd(n)?"points":n.phase==="pump"&&cd(n)?n.handbrake?"split":"secure":kr(n)?"reopen":n.phase==="fetch"&&qn(n)?n.paired?"releaseTail":"join":ud(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&uc(n)||n.phase==="stage"&&fc(n)?n.handbrake?"split":"secure":n.phase==="approach"&&ks(n)?n.coupled?"release":"couple":n.phase==="shove"&&md(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&qn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&fd(n)?n.handbrake?"split":"secure":null)}const to=.738,k_=1.12,D_=2.02,ln=n=>n*n*(3-2*n),Vt=(n,e,t,i)=>Wn(e,t,i).applyQuaternion(n.quaternion).add(n.position),jt=1.84,el=Wn(-8.7,jt,8),ss=Wn(0,1,0),$u=(n,e)=>new Ir().setFromRotationMatrix(new Rt().lookAt(n,e,ss));function I_(n){const e=Math.abs(n.v);if(!e)return 0;const t=zs(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=s=>{const l=Math.abs(i-s);if(l>4.6)return 0;const c=(l-2.93)/.41;return(1-2*c*c)*Math.exp(-c*c)};let a=o(Yt)+o(Yt+Ci(t==="three"));return t==="three"?a+=o(za-ir)+o(za-ir-Ci(!0)):a+=o(0)+o(Ci(!!t)),(t===!0||t==="grain")&&vi(n)&&(a+=o(nn)+o(nn+Ci(t==="grain"))),(t===!0||t==="oil"||t==="grain")&&(a+=o(on)+o(on+Ci(t==="oil"))),r*.0015*Math.min(2,(e/4.2)**2)+a*.0032*Math.min(1.5,e/3)}class U_{constructor(e,t,i,r,o,a){He(this,"seated",!1);He(this,"outside",!1);He(this,"pos",el.clone());He(this,"yaw",0);He(this,"pitch",0);He(this,"fov",65);He(this,"isFlagman",!1);He(this,"corner",{vehicle:"wagon",side:1,end:1});He(this,"orbit",0);He(this,"elevation",0);He(this,"zoom",1);He(this,"headX",to);He(this,"stance",0);He(this,"hold",0);He(this,"centering",!1);He(this,"inspect",!1);He(this,"lift",0);He(this,"points",!1);He(this,"crossing",!1);He(this,"buffers",!1);He(this,"doorTravel",3);He(this,"boarding",!1);He(this,"path",[]);He(this,"stage",0);He(this,"from",el.clone());He(this,"rot",new Ir);He(this,"previousFov",65);He(this,"age",0);He(this,"facingRear",!1);this.camera=e,this.engine=t,this.wagon=i,this.tank=r,this.electric=a,ut(o)?(this.pos.set(2.54,jt,-36),this.look(this.pos,Vt(this.engine,0,2.09,2.22))):gt(o)?(this.pos.set(-2.48,jt,In+6.15),this.look(this.pos,Wn(-1.41,1.97,In+10.52)),this.fov=67):kt(o)?(this.pos.set(-15.47,jt,Ye(140).z+9),this.look(this.pos,Vt(this.engine,.53,2.14,2.32)),this.fov=65):ft(o)?(this.pos.set(-14.99,jt,rt+22),this.look(this.pos,Vt(this.engine,.45,2.21,2.25)),this.fov=63):this.look(el,Vt(this.engine,.25,1.948,1.9))}get stepCar(){return this[this.corner.vehicle]??this.wagon}stepPoint(e=this.corner,t=!1){const i=this[e.vehicle]??this.wagon;return Vt(i,e.side*(t?P_:ja),jt,e.end*bo($c(e.vehicle)))}defaultStep(e){const t=!e.coupled&&(e.phase==="withdraw"||e.phase==="shutdown"||e.phase==="cold"||e.phase==="done"||e.phase==="transfer");return{vehicle:t?"engine":e.paired?"tank":"wagon",end:t?-1:1,side:this.corner.side}}ascendStep(e){const t=this.stepEye();this.inspect=!1,this.lift=0,this.enqueue(t,t.clone().add(Wn(-Math.sin(e),-.24,-Math.cos(e))),73,.49),this.pos.copy(this.stepPoint()),this.fov=67}nearestStep(e,t=1.06){var r;if(!nt(e)||this.busy||!this.isFlagman)return;let i;for(const o of["engine","wagon","tank","electric"])if((r=this[o])!=null&&r.visible&&!(o!=="engine"&&(Kt(e)&&!Ni(e)||ut(e)&&e.phase==="request")))for(const a of po)for(const s of po){const l={vehicle:o,side:a,end:s},c=this.pos.distanceTo(this.stepPoint(l,!0));c<t&&this.walkable(this.stepPoint(l,!0),e)&&(i=l,t=c)}return i}stepEye(){const{vehicle:e,side:t,end:i}=this.corner;return Vt(this.stepCar,t*1.99,Sp+1.621,i*(bo($c(e))+.192))}get doorOpen(){const e=this.doorTravel;return this.boarding?ln(Ue((e-.55)*2,0,1))*ln(Ue((2.34-e)*2.9,0,1)):ln(Ue(e*6,0,1))*ln(Ue((.97-e)*2.9,0,1))}restorePosition(e,t){this.pos.fromArray(e);const i=5.45;t&&this.pos.z>=za&&this.pos.x>i&&(this.pos.x+=vn-i)}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(e,t){const i=new Yn().setFromQuaternion($u(e,t),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(e,t,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:e,rotation:$u(e,t),fov:i,time:r}),this.pos.copy(e),this.look(e,t),this.fov=i}side(e){return this.isFlagman?this.corner.side:ut(e)||vi(e)||Or(e)?1:-1}workHere(e){if(e.phase==="returnGate"&&!e.overrun&&this.near("openWorks",e)){const t=Do(e,!0);if(t)return t}return _d(e)}destinationNow(e){const t=this.workHere(e);return!this.isFlagman&&e.phase==="returnGate"&&e.s>100&&this.pos.z>=this.destination("ladder",e).z-1.4?"ladder":this.nextStop(t??(this.isFlagman?"step":"ladder"),e)}nextStop(e,t){const i=this.pos.z;return ft(t)&&(t.phase==="draw"||t.phase==="neck")&&t.s<6&&(e==="closeWorks"&&i<18.8||e==="ladder"&&i>21.2)?"bend":un(t)&&(e==="ladder"&&t.phase==="spot"&&i>rt-6.8&&this.destination("ladder",t).z<rt-7||e==="closeWorks"&&ft(t)&&i<rt-9.2)?"path":e}destination(e,t){if(e==="step")return this.stepPoint(this.nearestStep(t)??this.defaultStep(t),!0);if(e==="bend")return Wn(2.56,jt,20);if(e==="path")return Wn(-15.66,jt,rt-8);const i=this.side(t);if(e==="points")return Wn(-18+lo-.71,jt,Ye(kt(t)?nn:on).z-.42);if(e==="ladder")return Vt(this.engine,i*2.56,jt,$i);if(e==="openShed"||e==="closeShed")return Wn(-2.36,jt,In+9.16);if(e==="openWorks"||e==="closeWorks"){const c=ft(t)===(e==="openWorks");return Wn(-15.38,jt,$n+(c?1:-1)*1.57)}if(e==="holdRoad"||e==="reopen"){const c=ft(t)!==(e==="reopen");return Wn(-15.54,jt,so(c)+(c?1:-1)*1.72)}if(e==="couple"&&mi(t)){const c=this.pos.x-this.tank.position.x;return Vt(this.tank,(Math.abs(c)<3.25&&Math.abs(c)>1.7?Math.sign(c):i)*2.48,jt,6.2)}const r=e==="secureTail"||e==="releaseTail",o=r?this.tank:this.wagon,a=this.pos.clone().sub(o.position).applyAxisAngle(ss,-o.rotation.y).x,s=Math.abs(a)<3.25&&Math.abs(a)>1.7?Math.sign(a):i;if(r)return Vt(this.tank,s*2.48,jt,-4.69);const l=e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69;return Vt(this.wagon,s*2.48,jt,l)}distance(e,t){const i=this.destination(e,t);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(e,t){return!this.seated&&!this.busy&&this.distance(e,t)<(e==="ladder"?1.37:1.12)}face(e,t){this.outside=!1,this.inspect=!1;const i=this.destination(e,t);if(this.near(e,t)){if(e==="path"||e==="bend")return;e==="openShed"||e==="closeShed"?i.set(-2.49,1.43,In+10):e==="openWorks"||e==="closeWorks"?i.set(-14.65,1.32,$n):e==="holdRoad"||e==="reopen"?i.set(ba,1.238,so(ft(t)!==(e==="reopen"))):e==="points"?i.set(-18+lo,.85,Ye(kt(t)?nn:on).z+1.05):e==="step"?i.copy(this.stepPoint(this.nearestStep(t)??this.defaultStep(t))).setY(1.15):e==="ladder"?i.copy(Vt(this.engine,this.side(t)*1.44,1.63,$i)):(this.inspect=e==="splitTail"||e==="join"||e==="split"||e==="couple",i.copy(Vt(e==="secureTail"||e==="releaseTail"||e==="couple"&&mi(t)?this.tank:this.wagon,this.side(t)*(this.inspect?0:1.55),1.04,e==="join"||e==="splitTail"||e==="couple"&&mi(t)?6.2:e==="couple"||e==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(ss,.32):this.pos,i)}operate(e){const t=this.workHere(e);return!!t&&!(this.isFlagman&&e.signalling)&&!this.external&&this.near(t,e)&&b_(e,t==="openWorks")}board(e,t=!1){if(!t&&(e.gateMotion||Do(e)&&gt(e)||this.isFlagman||!this.near("ladder",e)||this.external||!nt(e)))return;const i=this.side(e),r=this.engine,o=(a,s,l=$i)=>Vt(r,a*i,s,l);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=to,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(e.phase)&&Pa(e)===1,!t){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,jt),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const a=Vt(r,to,3.49,3.087);this.enqueue(a,Vt(r,to,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?xa:0,this.pitch=this.facingRear?-.084:-.243}canLeave(e){const t=this.destination("ladder",e);return nt(e)&&e.phase!=="transfer"&&e.phase!=="filling"&&e.phase!=="setting"&&Math.abs(t.z-rt)>5.66&&(Math.abs(t.x-ba)>.58||Math.abs(t.z-so(!0))>.48&&Math.abs(t.z-so(!1))>.48)}leave(e){if(!this.seated||this.busy||!this.canLeave(e))return;const t=this.side(e),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,e,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,a,s=$i)=>Vt(i,o*t,a,s);(Math.abs(this.headX)>1.25||t*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=to,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",e),r(1.407,1.26),65,.637)}descendStep(){const e=this.pos.clone(),t=Vt(this.stepCar,0,1.04,this.corner.end*$c(this.corner.vehicle)/2);this.enqueue(e,t,67,.52),this.look(e.clone().addScaledVector(ss,.32),t)}shift(e,t=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.centering=e*this.stance<0,this.stance=e===0||this.centering?0:e*(t||this.stance*e>0?2:1),e===0&&(this.yaw=0,this.pitch=-.243)}viewSide(e){return this.rear?-e:e}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){this.outside=!1;const{side:e,end:t,vehicle:i}=this.corner,r=i==="engine"&&t<0;if(this.rear===r){this.yaw=r?e*.156:e*(xa-.156),this.pitch=-.289;return}this.look(this.stepEye(),Vt(this.engine,e*1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:xa,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(e,t){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=e*.006,this.elevation=Ue(this.elevation+t*.005,-1.11,1.11)):(this.yaw-=e*.0047,this.pitch=Ue(this.pitch-t*.0047,-1.34,1.29)))}update(e,t,i){this.doorTravel+=e;const r=this.camera,o=h=>Number(i.has(h)),a=o("ArrowRight")-o("ArrowLeft"),s=o("ArrowDown")-o("ArrowUp");(a||s)&&this.drag(a*375*e,s*315*e);let l=this.fov;if(this.busy){const h=this.path[0];this.stage+=e;const d=ln(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,d),r.quaternion.slerpQuaternions(this.rot,h.rotation,d),l=this.previousFov*(1-d)+d*h.fov,d===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(this.isFlagman&&t.signalling&&!this.outside)r.position.copy(this.stepEye()),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),l=73;else if(this.buffers){const h=this.rear?1:-1,d=t.coupled&&this.rear,u=d?t.paired?this.tank:this.wagon:this.engine,f=Math.sign(this.headX)||1,m=h*(d?6.2:5.8);r.position.copy(Vt(u,f*2.11,2.38,m-h*.59)),r.lookAt(Vt(u,.24*f,.94,m+h*.32)),l=69}else if(this.points&&ld(t)){const h=Ye(kt(t)?nn:on),d=h.z+(this.crossing?Ci(!1):0),u=h.x+(this.crossing?kt(t)?.752:-.752:0);r.position.set(u+(this.crossing?0:1.56),3.5,d-(this.crossing?2.24:3.21)),r.lookAt(u,0,d+(this.crossing?0:1.38)),l=this.crossing?46:52}else if(this.crossing){const h=(rs(t)?Yt:0)+Ci(!1),d=rs(t)?.752:-.752;r.position.set(d,3.42,h-2.24),r.lookAt(d,0,h),l=46}else if(this.points){const h=rs(t)?Yt:0;r.position.set(rs(t)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),l=48}else if(this.outside&&rr(t)){const h=Fr(t),{x:d,z:u}=Ye(h.z,h.path),f=this.orbit-1.05,m=30*this.zoom;r.position.set(d+Math.sin(f)*m,13.5+this.elevation*6,u+Math.cos(f)*m),r.lookAt(d,1.8,u),l=48}else if(this.outside&&Kt(t)){const{x:h,z:d}=Ye(t.electric,Xa(t)),u=this.zoom*25.5,f=ut(t)?1-ln(Ue((t.timer-21)/4,0,1)):ln(Ue((t.timer-16)/6,0,1)),m=Ue(d+f*(t.job==="roundtrip"&&t.returning?-4:4),-231,237),x=ln(Ue(Math.max((m-51)/31,(-m-22)/26),0,1)),g=this.orbit+(t.phase==="departure"?-.56+.26*x:-2.586-.26*x);r.position.set(h+Math.sin(g)*u,7.34+x*11+this.elevation*5,m+Math.cos(g)*u),r.lookAt(h,2.5,m),l=37+5*x}else if(this.outside&&ut(t)&&(t.phase==="processing"&&t.timer<16||t.phase==="mill"&&t.tail>=Li-12||t.millTime>0&&t.millTime<15)){const h=this.orbit-.75,d=16*this.zoom,u=this.tank.position;r.position.set(u.x+Math.sin(h)*d,7.6+this.elevation*5,u.z+Math.cos(h)*d),r.lookAt(u.x+1.36,2.73,u.z),l=51}else if(this.outside&&It(t)&&(t.phase==="transfer"||t.phase==="done")){const h=Ye(zn,"oil"),d=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*d,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*d),r.lookAt(h.x+2.88,1.87,h.z+.29),l=57}else if(this.outside&&(t.phase==="processing"||t.phase==="done"&&(t.job==="delivery"||ut(t)))){const h=Ye(t.car).z,d=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*d,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*d),r.lookAt(-20.834,2.545,h),l=64}else if(this.outside&&gt(t)&&this.engine.position.z<-69){const h=Ue(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),l=57}else if(this.outside){const h=(t.phase==="done"&&!si(t)?this.wagon:this.engine).position.clone();t.phase==="done"&&!si(t)&&h.lerp(this.tank.position,.5),t.coupled&&h.lerp(t.paired?this.tank.position:this.wagon.position,.48);const d=t.phase==="fetch"?ln(Ue((t.s-96)/29,0,1)):t.phase==="assemble"?ln(Ue((t.s+13)/28,0,1)):0;d&&h.lerp(this.tank.position,.44*d),h.y=1.77;const u=vi(t)?ln(Ue((h.z+26)/36,0,1)):0,f=ln(Ue((h.z-56)/30,0,1)),m=kt(t)&&t.coupled?ln(Ue((t.car-nn-14)/41,0,1)):0;if(m){const M=this.wagon.position.clone();M.y=3.66,M.z+=Ue((Ye(Fo,"grain").z-M.z)*.48,-2.5,2.5),h.lerp(M,m)}const x=this.orbit-1.19-2.84*u+.61*f-.18*d-1.69*m,g=Ue(.356+.284*u+.352*f+.09*d+.32*Math.sin(u*xa)-.482*m+this.elevation,.052,1.47),p=(t.phase==="done"?24:t.coupled?(t.paired?30:20.45)+u*5.2+f*2.6+7.5*d-15.35*m:15.81+u*3.5)*this.zoom*Math.max(1,1.49/r.aspect),v=p*Math.cos(g);r.position.set(h.x+v*Math.sin(x),h.y+p*Math.sin(g),h.z+v*Math.cos(x)),r.lookAt(h),l=51}else if(this.seated){const h=this.viewSide(o("KeyD")-o("KeyA"));this.hold=h&&!this.centering?this.hold+e:0,this.hold>.42&&(this.stance=h*2);const d=this.stance===0?to:Math.sign(this.stance)*(Math.abs(this.stance)===1?k_:D_);this.headX+=Ue((d-this.headX)*(1-Math.exp(-12*e)),-e*5.4,e*5.4);const u=ln(Ue((Math.abs(this.headX)-.8)/.5,0,1)),f=ln(Ue((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Vt(this.engine,this.headX,3.49-f*.29+I_(t),3.087+u*.29)),r.rotation.set(this.pitch-f*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),l+=f*8}else{const h=o("KeyW")-o("KeyS"),d=o("KeyD")-o("KeyA");if((h||d)&&!t.gateMotion){this.inspect=!1,this.age+=e;const u=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,f=Wn(d,0,-h).applyAxisAngle(ss,this.yaw).normalize().multiplyScalar(e*u),m=Math.max(1,Math.ceil(f.length()/.14));for(let x=0;x<m;x++)for(const g of["x","z"]){const p=this.pos.clone();p[g]+=f[g]/m,this.walkable(p,t)&&(this.pos[g]=p[g])}this.pos.y=jt+.032*Math.sin(this.age*12)}this.lift+=Ue((this.inspect?1:0)-this.lift,-e*4,e*4),r.position.copy(this.pos),r.position.y+=ln(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const c=Math.min(99,l*Math.max(1,(l<40?1.62:1.41)/r.aspect));Math.abs(c-r.fov)>.004&&(r.fov=c,r.updateProjectionMatrix())}walkable(e,t,i=0){if(Math.abs(e.z-rt)<4.74&&(!un(t)||Math.abs(e.x+18)>3.64)||e.x>vn+3.65||e.x<(e.z>122?-39.5:-22.42)||e.z>253||Math.abs(e.z-$n-.06)<.6&&e.x<-3.7&&(Math.abs(e.x+18)>3.05||t.worksGate<1)||Math.abs(e.z-In-10.63)<.36&&Math.abs(e.x)<5&&(Math.abs(e.x)>2.74||t.shedDoors<1)||e.z<-95.4||e.z<-73.5&&Math.abs(e.x)>3.02&&Math.abs(e.x)<3.91||e.z<-11.8&&e.x<-10.25||e.z>82&&e.z<122&&e.x<-20.64||e.z>80&&e.x>-14.36&&e.x<-6.67&&e.z<162||e.z>180&&(e.x<-38.7||e.x>-33.29&&e.x<-20.72)||e.z>209&&e.z<245&&e.x<-10.19&&e.x>-24)return!1;for(const r of[!1,!0])if(Math.abs(e.x-ba)<.57&&Math.abs(e.z-so(r))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(r=>{if(!r||!r.visible)return!1;const o=e.x-r.position.x,a=e.z-r.position.z,s=Math.cos(r.rotation.y),l=Math.sin(r.rotation.y);return Math.abs(o*s-a*l)<2.04+i&&Math.abs(a*s+o*l)<i+(r===this.electric?7.56:r===this.engine?6.08:6.46)})}}function ms(n){if(!nt(n)||n.overrun)return null;const e=_d(n);return Ui(n)&&kr(n)||e&&!Do(n)&&e!=="holdRoad"&&e!=="reopen"?e:null}const _h=n=>!!Io(n),N_={approach:"Approach",slow:"Slow",stop:"Stop"};class Qu{constructor(e,t){He(this,"moved",!1);He(this,"manual",!1);He(this,"auto",!1);He(this,"deployed",!0);He(this,"working",0);He(this,"walking",!1);He(this,"initialized",!1);He(this,"returning",!1);He(this,"climb",0);He(this,"facing",0);He(this,"chosen",!1);He(this,"crossing");He(this,"path",[]);He(this,"walkingTo");He(this,"retry",0);He(this,"blocked",!1);this.person=e,e.fov=67,e.isFlagman=!0,t&&this.init(t)}get changingSide(){return!!this.crossing}watch(e,t){const i=this.person.corner.side,r=e.signalling?this.person.yaw:i*((e.v||e.dir)>0?Math.PI-.14:.07),o=Math.atan2(Math.sin(r-this.facing),Math.cos(r-this.facing));this.facing+=Math.sign(o)*Math.min(Math.abs(o),t*6.5)}init(e){if(this.initialized)return;const t=this.person;this.initialized=!0,this.watch(e,1),ut(e)&&["request","arrival"].includes(e.phase)?t.pos.set(vn+2.48,jt,Ye(Lh,"main").z-5):e.coupled&&!e.joined&&e.phase!=="approach"?(this.deployed=!1,t.corner=t.defaultStep(e),this.climb=1,t.pos.copy(t.stepPoint())):t.pos.copy(t.destination("couple",e)),t.yaw=Math.PI/2}showingFlag(e){return this.deployed?e.phase==="approach"&&!!Io(e)&&!this.occupied&&!this.walking&&this.person.near("couple",e):_h(e)||e.signalling&&e.flagControl}forgetPath(){this.walkingTo=void 0,this.path=[],this.retry=0}walkTo(e,t,i){const r=this.person;if(r.pos.distanceTo(t)<.04)return!0;(!this.walkingTo||t.distanceTo(this.walkingTo)>.04)&&(this.walkingTo=t,this.path=Yu(r,e,r.pos,t)??[],this.retry=1);const o=this.path[0];if(!o)return this.retry-=i,this.retry<=0&&this.forgetPath(),(this.auto||this.crossing)&&(this.blocked=!0,this.auto=!1,this.crossing=void 0),this.returning=!1,!1;const a=o.clone().sub(r.pos),s=a.length();r.yaw=Math.atan2(-a.x,-a.z);const l=r.pos.clone().addScaledVector(a.normalize(),Math.min(i*2.35,s));return r.walkable(l,e)?(r.pos.copy(l),this.walking=!0,s<=i*2.35+1e-4&&this.path.shift(),!1):(this.forgetPath(),!1)}get occupied(){return this.manual||this.auto}view(e,t){return t.signalling||this.manual?this.person:e}swap(e){this.init(e);const t=this.person;this.moved=!0;const i=!(this.manual||e.signalling);return this.auto=!1,this.working=0,this.walking=!1,this.forgetPath(),i&&(this.crossing=void 0),e.flagControl=!1,i&&!this.deployed&&(t.yaw=this.facing,t.pitch=-.25,t.outside=!1,e.flag=e.brake||!e.v&&!e.power?"stop":vd(e)),this.manual=i&&this.deployed,e.signalling=i&&!this.deployed,this.returning=!!this.crossing||!i&&this.needsStep(e),!0}clearsDeparture(e){var r;const t=Ni(e);if(t!=="split"&&t!=="release"||this.deployed&&!this.climb&&!this.changingSide)return!0;const i=((r=this.crossing)==null?void 0:r.vehicle)??this.person.corner.vehicle;return i==="engine"||t==="split"&&i!=="electric"}canLand(e){const t=this.person;return nt(e)&&!t.busy&&(!Kt(e)||!!Ni(e)||t.stepCar===t.engine)&&t.walkable(t.stepPoint(t.corner,!0),e)}stepDown(e){if(this.init(e),!e.signalling||this.deployed||!this.canLand(e))return!1;const t=this.person;return e.signalling=e.flagControl=!1,this.deployed=this.manual=!0,this.chosen=!1,this.climb=0,t.pos.copy(t.stepPoint(t.corner,!0)),t.outside=!1,t.descendStep(),!0}board(e){const t=this.person,i=t.nearestStep(e);return!this.manual||!i||this.changingSide||this.climb>0||t.outside?!1:(t.corner=i,this.chosen=!0,this.deployed=this.manual=!1,this.climb=1,this.watch(e,1),t.ascendStep(this.facing),e.signalling=!0,e.flagControl=!1,e.flag="stop",!0)}changeSide(e){this.init(e);const t=this.person;if(!nt(e)||this.auto||this.changingSide||t.busy||e.gateMotion||Kt(e)&&!Ni(e))return!1;const i=this.deployed?t.nearestStep(e)??t.defaultStep(e):t.corner,r={...i,side:i.side===1?-1:1},o=this.deployed?t.pos:t.stepPoint(i,!0),a=t.stepPoint(r,!0);if(!this.deployed&&!this.canLand(e))return!1;const s=Yu(t,e,o,a);return s?(this.walkingTo=a,this.path=s,this.crossing=r,this.chosen||(this.chosen=this.deployed),this.moved=!0,this.manual||(this.manual=e.signalling),e.signalling=e.flagControl=!1,this.deployed=this.returning=!0,t.outside=!1,!0):!1}assign(e){return this.init(e),!ms(e)||this.auto||this.changingSide||this.person.busy||!this.deployed&&!this.canLand(e)?!1:(this.manual=e.signalling=e.flagControl=!1,this.moved=!0,this.deployed=this.auto=!0,this.working=0,this.chosen=!1,this.forgetPath(),!0)}needsStep(e){return!this.deployed||this.occupied||this.person.busy||e.gateMotion||!nt(e)?!1:e.phase==="withdraw"?!si(e):e.phase==="returnGate"?!0:e.coupled&&!_d(e)&&!e.joined&&e.phase!=="approach"}update(e,t){this.walking=!1,this.init(e);const i=this.person;if(this.returning=!1,i.busy)return!1;if(!this.deployed){i.pos.copy(i.stepPoint()),this.watch(e,t);const s=e.phase==="withdraw"&&i.corner.vehicle!=="engine"||e.phase==="processing"&&!this.chosen||ut(e)&&e.phase==="spot"&&!e.paired&&i.corner.vehicle==="tank";if(e.signalling||!nt(e)||!s&&(this.chosen||!e.coupled||ju(i.corner,i.defaultStep(e))))return!1;this.deployed=!0,this.chosen=!1,this.forgetPath()}const r=!!this.crossing||this.needsStep(e),o=this.crossing??i.defaultStep(e),a=r&&ju(o,i.corner)&&!this.walkingTo;if(this.climb>0&&(!a||this.climb===1))return this.climb=Math.max(0,this.climb-t*2),i.pos.lerpVectors(i.stepPoint(i.corner,!0),i.stepPoint(),this.climb),i.yaw=i.stepCar.rotation.y+i.corner.side*Math.PI/2,this.returning=r,!1;if(this.auto){if(e.gateMotion)return!1;const s=ms(e);if(!s)return this.auto=!1,!1;const l=i.nextStop(s,e);if(!this.walkTo(e,i.destination(l,e),t)||s!==l||(i.face(s,e),this.working+=t,this.working<1.32))return!1;this.working=0;const c=i.operate(e);return this.auto=c&&(!!ms(e)||!!e.gateMotion),this.returning=c&&this.needsStep(e),c}if(r){this.returning=!0;const s=i.stepPoint(o,!0);(this.climb>0||this.walkTo(e,s,t))&&(i.corner=o,this.forgetPath(),this.climb=Math.min(1,this.climb+t*2),i.pos.lerpVectors(s,i.stepPoint(),this.climb),this.climb===1&&(this.watch(e,1),this.returning=this.deployed=!1,this.crossing=void 0,this.manual&&(this.manual=!1,e.signalling=!0,e.flag="stop",i.yaw=this.facing,i.pitch=-.25)))}else!this.manual&&(e.phase==="approach"&&!e.coupled||e.phase==="processing"||e.phase==="withdraw"&&si(e))&&this.walkTo(e,i.destination("couple",e),t)&&(i.yaw=i.wagon.rotation.y);return!1}save(){const e=this.person;return{corner:e.corner,chosen:this.chosen,crossing:this.crossing,working:this.working,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch}}restore(e){var t;!e||((t=e.pos)==null?void 0:t.length)!==3||![...e.pos,e.yaw,e.pitch].every(Number.isFinite)||e.climb===void 0&&!e.manual&&!e.auto||(this.initialized=!0,Number.isFinite(e.facing)&&(this.facing=e.facing),this.moved=!0,this.person.corner=e.corner??{vehicle:e.tailStep?"tank":"wagon",side:1,end:1},this.chosen=!!e.chosen,this.crossing=e.crossing,this.working=e.working??0,this.climb=e.climb??0,this.returning=!!e.returning,this.person.restorePosition(e.pos,!e.corner),this.person.yaw=e.yaw,this.person.pitch=e.pitch,this.manual=!!e.manual,this.auto=!!e.auto,this.deployed=!!e.deployed)}}function F_(n,e){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(e*3.7),y:-.305,tilt:-.38};const t=e*3.95;return{x:.38+.238*Math.cos(t),y:.238*Math.sin(t),tilt:0}}const yh=`# Yard rulebook

Edition 9 · Orders 07–14 and open shifts. These rules apply only to the game. The last two sections cover custom yards.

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

Choose Editor or press J and choose Yard editor. Example opens Sajó industrial sidings with three tasks. New starts a blank plan. Keep a copy with Save JSON before replacing a yard. Undo works until you leave the editor. Open JSON loads a whole layout with all its task definitions. A shift in progress saves separately in this browser.

Track takes two clicks on one row. Draw from an existing end to extend it. Rows are 18 m apart. Choose Switch, direction and side, then click a track. The curve runs 59 m to the adjacent row. It connects to an existing straight there or adds a siding. Use a second connection to make a loop. Road takes two clicks. Crossing a straight creates a road control.

Choose Industry or Platform and click the track at the loading point. Use Select to drag a site or vehicle. In Tasks, place one diesel and any wagons. Touching buffers start coupled. Select a vehicle to set its load, work and destination. A shared group ID requires exactly those wagons in one cut, in any order. With no goals, shunt freely.

## Open shifts

O shows the order. Each wagon has its own list of operations. Work different wagons in any sequence. Use W and S for power, [ and ] for 20% brake steps and Space for full brake. Stop with power off and at least 50% brake before changing direction with X or working equipment. The arrow beside X shows travel on the plan.

Use the crew panel or click the plan to set points and hold road traffic. A bar means straight. A diagonal arrow and green curve mean diverging. An occupied switch stays locked. One control sets both ends of a crossover. A red crossing lamp means stop. Hold road turns it green. Open road restores road traffic after the last vehicle clears.

Select a vehicle and a loading point or track position, then Send flagman. You can also pick a vehicle and click a site or spot on the plan. Use Buffer contact to watch the leading end or Clear to watch the rear at a switch. Wait for the flagman to board. Circles mean approach, a low sweep means slow and a raised flag means stop. Check route means the target cannot be reached on the current alignment. Check the nearer limit too. You drive and brake.

C cycles views. T shows the flagman’s view. F looks back. U changes side at rest. M hides or shows the plan. Tab toggles the crew panel. Esc pauses. Open shifts use panel commands for ground work. In the numbered orders, T still changes the person you control.

Bring buffers together at up to 3 km/h and press E to couple. Click the scissors at a joint to split. The crew secures each detached cut and releases its brake when you couple. Hard contact costs two points per started km/h above 3. Hitting a track limit costs 30 points and entering an unprotected crossing costs 40.

Stop within 1.25 m of a loading point and press R. The elevator fills hoppers. The warehouse handles boxcars, the crane handles timber wagons and the oil depot handles tank wagons. Each transfer takes six seconds. Finish stopped with every required load, destination and group in place, goal wagons detached from the diesel and roads open.
`,ye=Math.PI,yd=O,he=3421760,Le=2106669,Ce=9016217,Qi=12503496,qe=16759067,Je=16772552,Mt=14103842,ef=15087392,Gt=2376792,O_=1190965,Ht=1271901,B_=new zo({side:Oi}),tl=new Map;function es(n,e){return tl.has(n)||tl.set(n,e()),tl.get(n)}const bh=new zi,z_=new yd(0,1,0),Ki=new Zt,nl=new yd,fe=(n,e,t)=>new yd(n,e,t);class or extends pi{constructor(){super(...arguments);He(this,"batches",new Map)}push(t,i){let r=this.batches.get(t.uuid);r||this.batches.set(t.uuid,r={geom:t,transforms:[],colors:[]}),Ki.updateMatrix(),r.transforms.push(...Ki.matrix.elements),r.colors.push(i)}part(t,i,r,o,a,s=1,l=1,c=1,h=0,d=0,u=0){Ki.position.set(r,o,a),Ki.scale.set(s,l,c),Ki.rotation.set(h,d,u,"YXZ"),this.push(t,i)}box(t,i,r,o,a,s,l,c=0,h=0,d=0){this.part(bh,t,i,r,o,a,s,l,c,h,d)}cyl(t,i,r,o,a,s,l="y",c=12,h=1){const d=es("c"+c+":"+h,()=>{const u=new Pr(h,1,1,c,1).toNonIndexed();return u.computeVertexNormals(),u});this.part(d,t,i,r,o,a,s,a,l==="z"?ye/2:0,0,l==="x"?ye/2:0)}stone(t,i,r,o,a,s,l,c=0,h=0){this.part(es("f"+c,()=>{const d=new Jh(1,c);return d.computeVertexNormals(),d}),t,i,r,o,a,s,l,0,h)}line(t,i,r,o,a=0){nl.subVectors(r,i);const s=nl.length();s<1e-4||(Ki.position.lerpVectors(i,r,.5),Ki.scale.set(o,s,a||o),Ki.quaternion.setFromUnitVectors(z_,nl.normalize()),this.push(a?bh:es("rail",()=>new Pr(1,1,1,8)),t))}torus(t,i,r,o,a,s,l="z"){this.part(es("t"+a+":"+s,()=>new $h(a,s,6,20)),t,i,r,o,1,1,1,l==="y"?ye/2:0,l==="x"?ye/2:0)}profile(t,i,r,o,a,s,l=0,c=0){const h="profile"+JSON.stringify(i)+s+":"+l,d=es(h,()=>{const u=new cc(i.map(([f,m])=>new Ae(f,m)));return new Fs(u,{depth:s,bevelEnabled:!!l,bevelThickness:l,bevelSize:l,bevelSegments:1}).translate(0,0,-s/2)});this.part(d,t,r,o,a,1,1,1,0,c)}finish(t=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const a=new Xh(i,B_,o.length);a.instanceMatrix.array.set(r),o.forEach((s,l)=>a.setColorAt(l,H_.setHex(s))),a.castShadow=t,a.receiveShadow=!0,this.add(a)}return this.batches.clear(),this}}const H_=new ct;function Me(n,e=0,t=0,i=0){const r=new or;return r.position.set(e,t,i),n.add(r),r}function il(n,e,t,i,r,o,a,s,l=0){const c=new St(bh,typeof e=="number"?new zo({color:e}):e);return c.position.set(t,i,r),c.scale.set(o,a,s),c.rotation.y=l,n.add(c),c}function Go(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new Hm(i);return r.colorSpace=kn,r.anisotropy=4,r}const G_=new Os(1,1);function Vo(n,e,t,i,r,o,a,s=0,l=!1){const c={map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new St(G_,l?new zo(c):new Mn(c));return h.position.set(t,i,r),h.scale.set(o,a,1),h.rotation.y=s,h.receiveShadow=!0,n.add(h),h}const rl=new Map;function yt(n,e,t,i,r,o,a,s=0,l="#123640",c="#fff4dd"){const h=[e,l,c,o/a].join("|"),d=Math.min(512,Math.round(128*o/a));return rl.has(h)||rl.set(h,Go(d,128,u=>{l&&(u.fillStyle=l,u.fillRect(0,0,d,128)),u.fillStyle=c,u.textAlign="center",u.textBaseline="middle",u.font="bold 88px Helvetica, Arial, sans-serif",u.fillText(e,d/2,69,d*.916)})),Vo(n,rl.get(h),t,i,r,o,a,s,!0)}function sr(n,e,t,i,r,o,a,s="#fff6e8",l="#241912"){for(const c of[-1,1]){n.box(he,t+c*(o+.02)/2,i,r,.02,a+.04,.2),n.box(he,t,i+c*(a+.02)/2,r,o,.02,.2);const h=yt(n,e,t,i,r+c*.1,o,a,c===1?0:ye,s,l);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}let V_;const W_=()=>V_??(V_=Go(128,128,n=>{const e=n.createRadialGradient(64,64,1,64,64,64);e.addColorStop(0,"rgba(29,20,26,.79)"),e.addColorStop(.55,"rgba(35,23,33,.5)"),e.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function Ds(n,e,t,i,r,o,a=1){const s=Vo(n,W_(),e,t,i,r,o);return s.rotation.x=-ye/2,s.material.opacity=a,s}let ol=783;const De=()=>(ol=Math.imul(1664525,ol)+1013904223>>>0,ol/4294967296),Bn=n=>n[Math.floor(De()*n.length)];function Ap(n,e,t,i,r=!1){const o=Me(n,e,t,i),a=2309476,s=r?16740886:a;if(r)for(const l of[-1,1])o.box(Je,.145,1.188,l*.136,.024,.469,.048);return o.box(s,0,1.097,0,.295,.668,.421),o.box(r?Je:he,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?a:qe,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?a:qe,.027,1.685,0,.208,.039),o}function Fn(n,e,t,i,r=!1){const o=Ap(n,e,t,i,r),a=2309476;for(const s of[-1,1])o.box(Le,.046,.083,s*.128,.309,.169,.151),o.box(a,0,.474,s*.122,.212,.693,.182,0,0,s*.068),o.box(Je,0,.296,s*.121,.221,.047,.191),o.box(a,-.024,1.131,s*.258,.159,.431,.145,0,0,-.128),o.box(a,.09,.864,s*.257,.35,.15,.14,0,0,-.4),o.box(qe,.263,.82,s*.253,.138,.143,.128);return o.finish()}function X_(n){const e=Me(n),t=[],i=[],r=[],o=1334162,a=16758312,s=1455180;for(const l of[-1,1]){const c=Me(e,0,0,l*8.8);c.box(he,0,.91,0,2.52,.65,16.95);for(const h of[-6,6]){c.box(Le,0,.58,h,2.21,.64,3.2);for(const d of[-1,1]){const u=Me(c,0,.442,h+d);for(const f of[-1,1])u.cyl(Ce,f*.757,0,0,.44,.15,"x",16),u.cyl(he,f*1.094,0,0,.331,.16,"x"),u.box(Ce,f*1.181,0,0,.031,.083,.329);r.push(u.finish(!1))}}c.box(o,0,1.33,0,2.95,.62,17.12),c.box(Je,0,2.67,0,2.96,2.23,17.08),c.box(Mt,0,1.76,0,2.974,.146,17.13),c.box(s,0,2.83,0,2.982,1.09,17.12),c.box(Ce,0,3.87,0,2.88,.25,17.13),c.box(he,0,4.09,0,2.23,.21,5.46);for(let h=-6;h<=6;h++)c.box(Ce,0,4.2,h*.355,2.29,.052,.116);c.box(Le,0,2.36,-l*8.567,2.324,2.72,.415),c.box(a,0,2.36,l*8.572,2.914,2.38,.123),c.box(s,0,2.902,l*8.655,2.808,1.265,.083),c.box(Le,0,1.01,l*8.688,1.011,.31,.21),yt(c,"GÖMÖRI",0,3.42,l*8.711,1.496,.256,l>0?0:ye,"#142131","#ffce4f");for(const h of[-1,1]){c.box(Gt,h*.668,2.82,l*8.71,1.205,.854,.04),c.cyl(l>0?Je:Mt,h*1.045,1.862,l*8.676,.165,.099,"z");for(const d of[-7.77,-6.52,-3.22,-1.61,0,1.61,3.22,6.52,7.77])c.box(d===1.61||d===-3.22?6718357:Gt,h*1.499,2.84,d,.027,.885,Math.abs(d)>4?1.12:1.48),c.box(Le,h*1.517,3.02,d,.015,.039,Math.abs(d)>4?1.12:1.48);yt(c,"2",h*1.5,2.034,-3.53,.31,.334,h*ye/2,"#145b92");for(const d of[-4.91,4.91]){c.box(Le,h*1.511,2.39,d,.055,2.493,1.586);const u=Me(c,h*1.489,1.207,d);u.box(Ce,h*.727,-.414,0,1.464,.096,1.602,0,0,-h*.46);for(let f=0;f<4;f++)u.box(f%2?he:a,h*(.173+f*.354),-.16-f*.163,0,.369,.061,1.59);i.push({tread:u.finish(),side:h});for(const f of[-1,1]){const m=Me(c,h*1.553,0,d);m.box(Mt,0,2.389,0,.068,2.425,.734),m.box(Gt,h*.039,2.827,0,.02,.89,.55),m.box(a,h*.065,1.989,f*-.185,.036,.078,.176),t.push({door:m.finish(),side:h,dir:f,z:d})}}}if(l<0){for(const h of[-1,1]){const d=h*.52;c.line(Mt,fe(d,4.23,1),fe(d,5.081,-.57),.067),c.line(Mt,fe(d,5.081,-.57),fe(d,5.697,1.31),.055)}c.box(Le,0,5.71,1.31,2.1,.106,.221)}c.finish()}return e.finish(),l=>{const c=Fr(l);if(e.visible=!!c,!c)return;e.position.set(c.sign>0?Kn:xn,0,c.z),e.rotation.y=c.sign>0?0:ye;const h=Ue(Math.min(l.serviceTime-wr,wr+nd-l.serviceTime)*1.4,0,1);for(const{door:d,side:u,dir:f,z:m}of t)d.position.z=m+f*(.385+(u>0?.699*h:0));for(const{tread:d,side:u}of i)d.visible=u>0&&h>0,d.scale.x=h;for(const d of r)d.rotation.x=c.sign*c.z/.442}}function q_(n){const e=Me(n,(Kn+xn)/2,0,19);e.box(11181708,0,.006,0,4.59,.69,71),e.box(14338998,0,.372,0,4.67,.11,71);for(const t of[-1,1]){e.box(16762966,t*1.949,.438,0,.115,.018,70.88);for(let i=-34;i<=34;i+=2)e.box(Je,t*2.332,.263,i,.042,.279,1.86);e.box(3369840,t*.92,4.426,0,2.018,.128,30,0,0,t*.157),e.box(1524568,t*1.91,4.502,0,.075,.285,30.12);for(const i of[-12,0,12])e.line(Ht,fe(0,3.079,i),fe(t*1.833,4.371,i),.104),e.box(16777197,t*1.17,4.237,i+2,.15,.067,2.574);for(const i of[-27,27])e.box(he,t*.88,3.045,i,1.841,.101,.094),sr(e,t>0?"1":"2",t*1.19,2.555,i,.687,.699,"#134677","#fff7d4");yt(e,"GÖMÖRI",t*.078,2.34,0,4.36,.752,t*ye/2,"#154879")}for(const t of[-27,-12,0,12,27])e.box(Ht,0,2.328,t,.124,3.881,.174),e.box(Le,0,.64,t,.292,.429,.331),Math.abs(t)>20&&e.box(Je,0,4.184,t,.359,.234,1.216);for(const t of[-8,8]){e.box(12740653,0,.949,t,.94,.112,3.461),e.box(12277284,0,1.15,t,.105,.631,3.461);for(const i of[-1,1])e.box(he,0,.637,t+i*1.263,.67,.48,.077)}for(const[t,i]of[[-1,6],[1.06,11],[-.88,-14],[.55,-20],[.98,-12.6]])Fn(e,t,.425,i).rotation.y=t<0?ye:0;e.finish()}function Rp(n,e){n.background=new ct(10476287),n.fog=new Wh(12641535,.005),n.add(new S1(14741247,16763582,1.39));const t=new T1(16773333,3.77);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-12e-5,t.shadow.normalBias=.023,n.add(t,t.target),e.shadowMap.enabled=!0,e.shadowMap.type=Sf;const i=new St(new Bs(385,32,18),new Bi({side:yn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=Me(i);for(let o=0;o<28;o++){const a=De()*ye*2,s=23+De()*67,l=Math.cos(a)*224,c=Math.sin(a)*224;for(let h=0;h<13;h++){const d=h/13-.5,u=4+De()*9*(1-Math.abs(d)*1.82);r.stone(16776181,l+d*Math.sin(a)*58,s+u*.57,c-d*Math.cos(a)*58,u*1.39,u*.89,u,1,h)}}return r.finish(!1),(o,a)=>{i.position.set(o,0,a);const s=Math.round(o*2)/2,l=Math.round(a*2)/2;t.position.set(s-49,68,l-42),t.target.position.set(s,0,l)}}class Mh{constructor(){He(this,"p",[]);He(this,"colors",[])}add(e,t,i,r,o=1){const a=new ct(r);this.p.push(...e.toArray(),...t.toArray(),...i.toArray()),this.colors.push(...a.toArray(),...a.toArray(),...a.multiplyScalar(o).toArray())}build(e,t){const i=new Sn;i.setAttribute("position",new wt(this.p,3)),i.setAttribute("color",new wt(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:hi},o=new St(i,t?new zo(r):new Mn(r));o.receiveShadow=t,e.add(o)}}const bd=[7840039,6327317,9023525,10008351,4487457,3372832];function tn(n,e,t,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,e,i*.24,t,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,e,i*.484,t,o*.927,i*.291,o*.958,1);const a=r?10:8;for(let s=0;s<a;s++){const l=s/a,c=s*2.39,h=r?(.9-.37*l)*o:o*(l<.64?.71:.82),d=i*(r?.289+l*.663:.515+l*.293),u=r?.41*o:o*(1-l*.86);if(n.stone(Bn(s<3?[4284707,3626786,5270818]:bd),e+u*Math.sin(c),d,t+u*Math.cos(c),h,h*(r?2.31:1.035),h,1,c),i>8&&e>-34&&e<33){const f=c+.788;n.stone(s<3?5669153:[7970849,10141218,8760856,11386661][s%4],e+u*Math.sin(c)+h*.812*Math.sin(f),d+h*.31,t+u*Math.cos(c)+h*.846*Math.cos(f),h*.55,h*(r?1.34:.741),h*.533,0,c)}}}function hn(n,e,t,i){for(let r=-1;r<=1;r++)n.stone(Bn(bd),e+De()*.35,i*.305,t+r*i*.48,i*.64,i*(.58+De()*.29),i*.66,1,De()*ye)}function K_(n){const e=new Mh;for(let r=0;r<2;r++){const o=[];for(let a=0;a<4;a++){const s=[];for(let l=0;l<132;l++){const c=l*ye/66,h=108+r*69+a*24+De()*12,d=a===0?-6:a*(4+r*1.9+Math.sin(c*5+r)*1.74+Math.cos(9*c)*1.16)+De()*6;s.push(fe(Math.cos(c)*h,d,Math.sin(c)*h+38+Math.max(0,Math.sin(c))**4*145-Math.max(0,-Math.sin(c))**6*163))}s.push(s[0]),o.push(s)}for(let a=0;a<3;a++)for(let s=0;s<132;s++){const[l,c,h,d]=[o[a][s],o[a+1][s],o[a+1][s+1],o[a][s+1]],u=r?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];e.add(l,c,h,Bn(u)),e.add(l,d,h,Bn(u))}}e.build(n,!1);const t=Me(n);t.box(9546298,0,-.522,30,479,.5,650);for(let r=0;r<300;r++){const o=De()*2*ye,a=88+De()*18,s=a*Math.sin(o);t.stone(Bn(bd),s>-10&&s<34?s<5?-11:35:Math.cos(o)>0&&s<-24?Math.min(-48,s):s,3,a*Math.cos(o)*1.72+33+Math.max(0,Math.cos(o))**4*98,3+De()*3,4+De()*8,6,1,r)}t.finish(!1);for(let r=-75;r<155;r+=25){const o=Me(n);for(let a=0;a<7;a++){const s=r+De()*25;Math.abs(s-rt)>7&&tn(o,35+De()*8,s,7+De()*10,a%2===0),Math.abs(s-rt)>6&&tn(o,-50-De()*10,s,7+De()*11,a%2===1)}for(let a=0;a<3;a++){const s=r+a*8.1+2;s<55&&tn(o,-28-De()*4,s,10+De()*9,!0),(s<3||s>49&&Math.abs(s-rt)>7)&&tn(o,31+De()*7,s,7+De()*9,!0),s>44&&s<141&&Math.abs(s-rt)>7&&Math.abs(s-89)>10&&Math.abs(s-119)>11&&tn(o,s<60?-26.55:-6.55,s,8+De()*5,!0),s<-6&&tn(o,-23-De()*7,s,8+De()*8,a%2===0)}for(let a=0;a<13;a++){const s=r+De()*25;(s>38||s<0)&&hn(o,29.2,s,.83+De()),(s<4||s>37&&s<58)&&hn(o,-25,s,1.05+De()),s>36&&Math.abs(s-rt)>6&&hn(o,-4.35,s,.65+De()*.68)}o.finish()}const i=Me(n);for(let r=0;r<15;r++){const o=181+r*5.2;tn(i,33+De()*6,o,9+De()*8,r%2===0),hn(i,29.2,o,1.2+De())}for(let r=0;r<6;r++)hn(i,-8.7,172+r*2.1,1.26);for(let r=0;r<4;r++)tn(i,-25,161+4.68*r,9+r*1.81,!0);i.finish();for(let r=-55;r<248;r+=18){const o=new Mh;for(let a=0;a<2900;a++){const s=r+De()*18,l=s>0&&a%2===0,c=(De()>.5?1:-1)*(1.63+De()**1.65*5.76),{x:h,z:d}=Ye(s,l&&s>nn?"grain":l,c);if(s>149&&(h<-15&&d<197||h<-9.24&&d>203||h<-6&&d<167||h<-1.7&&d>241||h<-4&&Math.abs(h-Ye(d+5.1,"grain").x)<2.2||s>191&&h>-1.8)||Math.abs(h)<1.68||d>Yt&&Math.abs(h-Ye(d+Math.min(.62,(d-Yt)*.021),"three").x)<1.8||Math.abs(h-vn)<1.78||Math.abs(h-Kn)<1.73||h<-6.3&&Math.abs(d-rt)<5.4||h<-19.8&&d>80||d>77.95&&d<102.14&&Math.abs(h+15.384)<.91||h<-5.8&&d>2&&d<24||!l&&s>0&&Math.abs(h-Ye(s+s/65*3).x)<1.86)continue;const u=(.102+De()**2*.389)*Math.min(1,Math.abs(c)-1.25);Cp(o,h,d,u,a%15===0)}o.build(n,!0)}}function Cp(n,e,t,i,r){const o=Bn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let a=0;a<4;a++){const s=De()*ye*2,l=i*(.58+De()*.73),c=e+a*.067-.115,h=t+De()*.12;n.add(fe(c-.044,-.278,h),fe(c+.051,-.274,h-.033),fe(c+.134*Math.sin(s),l-.273,h+.13*Math.cos(s)),o,1.68)}if(r){const a=i-.28;n.add(fe(e-.016,-.27,t),fe(e+.016,-.27,t),fe(e,a,t),6058788),n.add(fe(e-.082,a+.036,t),fe(e+.075,a+.063,t),fe(e,a-.024,t+.051),Bn([16758042,16767555,16770448,14765856]))}}function Y_(n){const e=Ap(n,0,-.051,0,!0),t=2309476,i=.34,r=1.3,o=[-1,1].map(a=>{const s=Me(e,0,.8,a*.12);s.box(t,0,-.34,0,.213,.734,.176),s.box(Je,0,-.51,0,.216,.046,.182),s.box(Le,.045,-.72,0,.309,.163,.154),s.finish();const l=Me(e,0,r,a*.245);l.box(t,i/2,0,0,i+.085,.157,.151),l.finish();const c=Me(l,i);return c.line(t,fe(0,0,0),fe(i,0,-a*.117),.136),c.box(qe,i,0,-a*.117,.149,.147,.14),c.finish(),{side:a,leg:s,arm:l,elbow:c}});return e.finish(),(a,s)=>{const l=Math.min(s,hd-s,3),c=Ue(l/1.5,0,1),h=Math.sin((l<1.5?2:4)*ye*l/1.5),d=Ue((l-.9)/.6,0,1),u=ye-.93,f=.496;e.position.x=ii.lerp(4.99,a.x-f*Math.cos(u),c),e.position.z=ii.lerp(2.346,a.z+f*Math.sin(u),c),e.rotation.y=ye-.93*d;const m=a.y-e.position.y-r,x=Math.acos(Ue(Math.hypot(f,m)/(2*i),0,1));for(const{side:g,leg:p,arm:v,elbow:M}of o)p.rotation.z=g*h*.34,v.rotation.z=ii.lerp(-1.62-g*h*.24,Math.atan2(m,f)-x,d),M.rotation.z=ii.lerp(1.04,2*x,d)}}function j_(n){const e=Ye(zn,"oil"),t=Me(n,e.x,0,e.z),i=1474161;t.box(11972e3,8.6,-.224,0,13.6,.332,33),t.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let d=-8;d<=8;d++)t.box(9799540,8.6,-.057,d*2,13.6,.01,.022);for(let d=0;d<19;d++)t.box(10130824,14.88,.74,d*2-19,.23,2.09,1.959),t.box(11445399,14.88,1.723,d*2-19,.332,.15,2);t.cyl(Ht,7.62,1.017,0,.16,18.6,"z");for(let d=-1;d<=1;d++){const u=d*8.83;t.cyl(9471094,11.13,.27,u,3.51,.68,"y",24),t.cyl(16773072,11.13,6.11,u,3.23,11,"y",24),t.cyl(i,11.13,8.61,u,3.254,1.729,"y",24);for(const f of[1.38,3.57,6.32,11.54])t.torus(12433060,11.13,f,u,3.248,.04,"y");t.cyl(Ce,11.13,12,u,3.27,.84,"y",24,.191),t.cyl(he,11.13,12.51,u,.61,.184);for(const f of[12.13,12.64])t.torus(qe,11.13,f,u,3.123,.038,"y");for(let f=0;f<14;f++)t.cyl(qe,11.13+Math.cos(f*ye/7)*3.123,12.14,u+Math.sin(f*ye/7)*3.123,.036,1.08);yt(t,"L 0"+(d+2),7.836,8.617,u,1.835,.934,-ye/2,"#126256"),t.cyl(Ht,8.075,1.017,u,.128,.97,"x"),t.cyl(qe,7.967,1.017,u,.221,.09,"x");for(const f of[-1,1])t.cyl(Ce,11.13+f*.353,6.329,u-3.424,.047,12.72);for(let f=0;f<33;f++)t.cyl(Ce,11.13,f*.374+.34,u-3.424,.032,.71,"x")}for(const d of[-4.24,4.24]){t.box(i,6.8,2.777,d,.199,5.74,.229),t.box(i,4.64,5.48,d,5.136,.227,.229),t.line(i,fe(6.8,3.175,d),fe(4.72,5.486,d),.16,.16);for(let u=0;u<8;u++)t.box(u%2?Le:qe,6.8,.127+u*.208,d,.224,.209,.247);t.box(Ce,4.048,5.279,d,1.505,.12,.32),t.box(Je,4.048,5.21,d,1.475,.053,.293)}t.box(3114872,4.77,5.74,0,5.93,.28,9.8),t.box(Ht,4.77,5.508,-4.858,5.918,.963,.13),yt(t,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,ye,"#125549"),t.box(Ht,1.85,5.47,0,.146,.833,9.873),yt(t,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-ye/2,"#125549"),t.box(9209986,5.49,.198,1,3.15,.534,1.695),t.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let d=0;d<8;d++)t.cyl(3233408,5.27+.126*d,.934,1,.468,.048,"x",12);t.cyl(Ht,6.87,1.017,1,.131,1.535,"x"),t.cyl(Ce,4.384,1.179,1,.187,.914,"x"),t.cyl(qe,3.918,1.179,1,.249,.095,"x"),t.cyl(he,4.67,1.56,1,.055,.728),t.torus(Mt,4.67,1.936,1,.206,.032,"y"),t.box(he,5.73,.84,-1.495,.126,1.838,.12),t.box(Ce,5.73,1.437,-1.495,.669,.848,.429),t.box(Gt,5.73,1.574,-1.725,.516,.232,.06);for(const d of[-.14,.14])t.cyl(d<0?Mt:Ht,5.73+d,1.292,-1.737,.069,.104,"z");const r=Me(t,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),t.box(he,-ti(.52),.682,0,.099,1.84,.105),sr(t,"L",-ti(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const d of[-1.2,1.2])t.box(qe,2.567,-.09,d,1.611,.036,.144);t.box(11227951,-8,3.65,29,37,7.83,12),t.box(4547957,-8,7.79,29,38,.351,13.54);for(let d=-3;d<=3;d++){t.box(Gt,d*5-8,4.4,22.93,4.316,3.89,.172);for(let u=-3;u<=3;u++)t.box(Ce,d*5-8+.61*u,4.4,22.817,.071,3.92,.089);t.box(Ce,d*5-8,4.4,22.812,4.423,.083,.091)}for(let d=0;d<22;d++){const u=-72+4.19*d;d%2===0&&tn(t,-9.89,u,10+Math.sin(d)*3,!0),hn(t,-7.84,u,1.859)}t.box(he,3.829,.475,2.186,.078,1.071,.086),t.box(Ce,3.829,.019,2.186,.283,.1,.242),t.cyl(qe,3.809,1.08,2.186,.143,.168,"x");const o=Y_(t);Fn(t,5.332,-.053,-2.2).rotation.y=-1.141,t.finish();const a=Array.from({length:18},(d,u)=>{const f=new St(new Pr(.084,.084,1,9),new zo({color:u%5===0?12749880:2961972}));return t.add(f),f}),s=fe(0,1,0),l=Me(t);l.cyl(Ce,0,0,0,.136,.224,"x"),l.finish();let c=-1,h=0;return d=>{const{time:u,hose:f,tonnes:m}=gp(d);if(u===c&&(!u||d.car===h))return;c=u,h=d.car,r.scale.x=Math.max(.01,m/Ph);const x=u>0?d.car-zn:0,g=fe(3.889,1.179,1),p=fe(3.618-1.868*f,1.08+.335*f,2.186+f*(x-1.186));l.position.copy(p),o(p,u);const v=g.clone().lerp(p,.5);v.y=-.42+.623*f,v.x-=.47*(1-f);const _=new Yf(g,v,p).getPoints(a.length);a.forEach((C,T)=>{const L=_[T],k=_[T+1];C.position.lerpVectors(L,k,.5),C.scale.y=L.distanceTo(k)+.018,C.quaternion.setFromUnitVectors(s,k.clone().sub(L).normalize())})}}const $a=fe(0,1,0),mr=.34;function tf(n,e){const t=Me(n),i=Me(n),r=Me(n);t.name=e+" shoulder",i.name=e+" elbow",r.name=e+" glove",t.box(2373972,0,mr/2,0,.165,mr+.057,.162),t.box(Je,0,.215,0,.171,.054,.168),i.box(2373972,0,mr/2,0,.149,mr+.064,.153),r.box(qe,0,0,0,.154,.145,.148),t.finish(),i.finish(),r.finish();const o=fe(0,0,0);return(a,s,l)=>{o.subVectors(s,a);const c=Math.min(o.length(),2*mr);return o.normalize(),r.position.copy(a).addScaledVector(o,c),l.addScaledVector(o,-o.dot(l)).normalize(),i.position.copy(a).addScaledVector(o,c/2).addScaledVector(l,Math.sqrt(Math.max(0,mr*mr-c*c/4))),t.position.copy(a),t.quaternion.setFromUnitVectors($a,o.subVectors(i.position,a).normalize()),i.quaternion.setFromUnitVectors($a,o.subVectors(r.position,i.position).normalize()),r.position}}function Pp(n){const e=Me(n),t=2373972,i=[-1,1].map(h=>{const d=Me(e,h*.102,.819,0);return d.box(t,0,-.34,0,.176,.731,.227),d.box(Je,0,-.511,0,.18,.049,.23),d.box(Le,0,-.735,-.041,.173,.16,.318),d.finish()}),r=Me(e,0,.826,0);r.box(t,0,.112,0,.427,.364,.298),r.box(16738321,0,.309,0,.455,.553,.326),r.box(Je,0,.181,0,.461,.061,.337);for(const h of[-.139,.139])r.box(Je,h,.389,0,.048,.407,.337);r.cyl(13337922,0,.645,0,.085,.186);const o=Me(r,0,.67,0);o.cyl(15246948,0,.122,0,.154,.273,"y",9),o.box(14323033,0,.101,-.144,.061,.067,.074);for(const h of[-.068,.068])o.box(Le,h,.15,-.136,.028,.032,.023);o.cyl(t,0,.271,0,.177,.154,"y",10,.78),o.cyl(t,0,.226,-.059,.197,.031),o.name="Flagman head",o.rotation.order="YXZ",o.finish();const a=tf(e,"Grip"),s=tf(e,"Flag"),l=Me(e);l.cyl(he,0,.273,0,.02,.865);const c=new St(new zi(.475,.461,.03),new Mn({color:16764185}));c.position.set(.238,.464,0),l.add(c);for(const h of[.66,.268])l.box(2106674,.238,h,0,.478,.038,.041);return l.finish(),l.scale.setScalar(.78),r.rotation.order="YXZ",r.finish(),e.finish(),h=>{const{pos:d,visible:u,sign:f,elapsed:m,side:x,end:g,climb:p,yaw:v,facing:M,walking:_,working:C,watch:T}=h;if(e.visible=u,!u)return;l.visible=!!f,r.position.x=p*.08;const L=_?Math.sin(m*9):0;e.position.copy(d).setY(-.128+(Sp+.128)*p);const k=S=>fe(S,.49,0).applyQuaternion(r.quaternion).add(r.position);if(o.rotation.x=T?-.2:C?-.42:0,p||l.visible){const S=p?-Math.cos(M)*g:-g,y=S<0?-1:1,P=ii.smoothstep(Math.abs(S),0,.98),N=y*P;e.scale.set(x,1,g),e.rotation.y=v,r.rotation.set(0,ye/2+1.42*N,0),o.rotation.y=.155*N,i.forEach((V,Q)=>{V.position.set((Q?1:-1)*.079*N,.819,(Q?-1:1)*(.112-P*.039)),V.rotation.set(p<1&&Q===1?-.45*Math.sin(p*ye):0,ye/2+1.19*N,0,"YXZ")});const Y=1.42*P,ie=fe(Math.sin(Y),0,y*Math.cos(Y)),te=fe(-Math.cos(Y),0,y*Math.sin(Y)),ne=p?fe(Ja-ja-(1-p)*.52,1.14+(1-p)*.41,vh*N):fe(-.3,.693,.09*y),se=k(y*.246),$=V=>fe(-.36,-1,V*y*.8);a(se,ne,$(-1));const X=f?F_(f,m):{x:.15,y:-.625,tilt:0},le=k(-y*.246),F=ii.smoothstep(P,0,.87),J=l.visible?.37:.14,q=X.y,me=fe(0,1.316+q,0).addScaledVector(ie,.319+X.x*.49).addScaledVector(te,J),de=ie.clone().multiplyScalar(.19).addScaledVector($a,-J).addScaledVector(te,q);F<1&&(me.lerp(fe(0,ne.y,0).addScaledVector(te,ja-Ja+(1-p)*.52),1-F),de.lerp($(1),1-F)),l.position.copy(s(le,me,de)),l.scale.x=.78*(.06+.94*F),l.rotation.set(0,-.54*N,X.tilt*.32*P,"YXZ")}else{e.scale.set(1,1,1),e.rotation.y=v,o.rotation.y=0,r.rotation.set(C?-.41:0,0,0),i.forEach((y,P)=>{y.position.set(P?.102:-.102,.819,0),y.rotation.set((P?-1:1)*L*.49,0,0)});const S=C?.57+Math.sin(C*11)*.043:0;for(const y of[-1,1]){const P=k(y*.248),N=fe(y*.306,.692+.05*L**2+S*.53,-.06-y*L*.235-S);(y>0?a:s)(P,N,fe(y*.43,-.5,1))}}}}function J_(n){const e=Pp(n),t=Me(n),i=Fn(t,0,-.84,0,!1);return(r,o,a,s)=>{const l=o.person.stepCar,c=r.signalling||o.manual;if(t.visible=!!s&&(a||c),s&&t.visible)if(s.seated){const x=r.signalling||o.manual&&_h(r)?1:ii.smoothstep(Math.abs(s.headX),1.12,2),g=c?o.person.corner.side:Math.sign(s.headX);t.position.set(g*(.664+.44*x),2.481+.136*x,3.255+.115*x).applyQuaternion(s.engine.quaternion).add(s.engine.position),t.rotation.set(0,s.engine.rotation.y,-g*.884*x,"YXZ"),i.rotation.y=r.dir>0||r.signalling?-ye/2:ye/2}else t.position.copy(s.pos),t.position.y=.712,t.rotation.set(0,s.yaw,0),i.rotation.y=ye/2;const h=!o.deployed,d=o.person,u=h?1:o.climb,f=u?d.corner.side:Math.sign(d.pos.clone().sub(d.wagon.position).applyAxisAngle($a,-d.wagon.rotation.y).x)||d.corner.side,m=o.showingFlag(r)?vd(r):void 0;e({pos:h?d.stepPoint():d.pos,visible:a||!c,sign:m,elapsed:r.elapsed,side:f,end:d.corner.end,climb:u,yaw:u?l.rotation.y:m?d.wagon.rotation.y:d.yaw,facing:o.facing,walking:o.walking,working:o.working,watch:h&&_h(r)})}}function Z_(n){const e=Me(n,0,0,In),t=10765609,i=14923654,r=3557976;e.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const l of[-1,1]){e.box(12564130,l*2.34,-.12,0,2.32,.164,20.6),e.box(qe,l*1.99,-.031,0,.061,.008,20.6),e.box(7616289,l*3.195,2.83,0,.338,5.99,20.7),e.box(t,l*3.199,2.801,10.25,.365,5.89,.31),e.box(Ce,l*3.087,2.62,10.624,.276,5.29,.24),e.box(i,l*3.065,2.592,10.422,.19,5.415,.167);for(let c=0;c<6;c++){const h=c*4-10;if(e.box(i,l*3.2,2.895,h,.331,5.97,.39),e.box(6903629,l*3.162,.418,h,.44,1.005,.5),c!==5){e.box(1455426,l*3.287,3.283,h+2,.168,2.838,2.97);for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)e.box(9682120,l*3.152,3.283+.92*u,h+2+.944*d,.06,.858,.879);e.box(i,l*3.12,1.833,h+2,.299,.119,3.19),e.box(Ce,l*2.284,5.54,h+2,.36,.185,2.4),e.box(16774353,l*2.284,5.419,h+2,.273,.074,2.28)}}for(let c=0;c<5;c++)e.box(c%2?Le:qe,l*3.027,.16+c*.278,10.526,.217,.275,.123);e.box(r,l*1.89,6.531,0,4.04,.22,21.9,0,0,-l*.393),e.box(Ce,l*1.89,6.534,10.976,4.04,.295,.086,0,0,-l*.393);for(const c of[-10,-6,-2,2,6,10])l===1&&e.box(he,0,5.843,c,6.98,.19,.173),e.line(he,fe(l*3.22,5.841,c),fe(0,7.18,c),.138,.119),e.line(he,fe(l*2.17,5.83,c),fe(0,7.06,c),.092,.086)}for(const l of[-1,1])e.profile(t,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,l*10.24,.333),e.box(1650489,0,5.196,10.478*l,5,.18,.216);e.box(t,0,2.81,-10.25,6.704,5.825,.324),yt(e,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),yt(e,"D",0,3.55,-10.004,1.541,.711),e.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const l of[-1,1]){e.box(he,l*.752,.477,-9.62,.149,1.089,.451),e.box(Je,l*.842,1.013,-9.228,.57,.321,.035);for(const c of[-6.8,-4.1,3.2]){l===1&&e.box(Ht,2.977,.634,c,.211,1.302,1.874),l===1&&e.box(11302983,2.977,1.32,c,.251,.105,1.974);for(let h=0;h<4;h++)e.box(Ce,2.865,.312+h*.232,c+l*.431,.092,.045,.214)}}e.cyl(he,0,5.196,9.895,.065,5.94,"x"),e.cyl(qe,-2.92,5.196,9.895,.245,.136,"x"),e.box(he,-2.942,3.1,10.116,.272,4.26,.09);for(const l of[-1,1])e.cyl(Ce,-2.925+.085*l,3.118,9.87,.018,4.1);e.torus(qe,-2.925,1.04,9.87,.085,.023);const o=Me(e,-2.876,1.54,9.87);o.cyl(qe,0,0,0,.056,.424);for(const l of[-1,1])o.cyl(Le,0,l*.19,0,.065,.042);o.finish();const a=new ed(16770222,32,13);a.position.set(-1,5.11,2),e.add(a),e.finish();const s=[-1,1].map(l=>{const c=Me(e,0,0,10.725);c.box(Ht,0,2.59,0,3.06,5.23,.158);for(let h=0;h<9;h++)c.box(2380871,0,.34+.554*h,0,3.06,.036,.194);for(const h of[.148,2.6,5.067])c.box(he,0,h,0,3.065,.084,.221);c.box(Le,-l*1.304,1.427,0,.106,.452,.263);for(const h of[-1,1])c.box(9289674,h*.496,3.682,0,.93,.954,.214);return c.finish()});return l=>{const c=l.shedDoors;o.position.y=1.54-.29*Math.sin(c*Math.PI*6)**2,s.forEach((h,d)=>{const u=d?1:-1;h.rotation.y=u*c*Math.PI/2,h.position.set(u*(3.063-1.53*Math.cos(h.rotation.y)),0,10.725+1.53*Math.sin(c*Math.PI/2))})}}const nf=2383954,$_=3569512;function sl(n,e,t,i,r=!1){const o=Go(384,384,s=>{s.translate(192,192),s.fillStyle="#171e23",s.beginPath(),s.arc(0,0,192,0,ye*2),s.fill(),s.strokeStyle="#fef9df",s.lineWidth=3,s.fillStyle="#fff9ee",s.textAlign="center",s.textBaseline="middle",s.font="bold 36px Arial";for(let l=0;l<=40;l++){const c=(l/40-.5)*ye*1.52,h=Math.sin(c),d=-Math.cos(c),u=l%5?164:152;s.beginPath(),s.moveTo(h*u,d*u),s.lineTo(h*180,d*180),s.stroke(),l%10===0&&s.fillText(String(l/(r?2:5)),h*123,d*123)}s.font="22px Arial",s.fillStyle="#ffdeb9",s.fillText(r?"km/h":"bar",0,72)});n.cyl(Le,e,t,.014,i*1.144,.052,"z",32),n.torus(Ce,e,t,.043,i*1.037,.006),Vo(n,o,e,t,.048,2*i,2*i);const a=Me(n,e,t,.052);return a.box(Je,0,.338*i,0,.054*i,1.11*i,.003),a.cyl(6839376,0,0,.006,i*.127,.012,"z"),a.finish(!1)}function Lp(n){const e=new Map;function t(v,M,_,C,T,L,k,S){const y=new St(new zi(L,k,S),new Mn({visible:!1}));y.position.set(_,C,T),v.add(y),e.set(y,M)}n.box(he,-.731,2.511,1.639,.104,.625,.108),n.cyl(he,-.731,2.673,1.765,.047,.352,"z");const i=Me(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let v=0;v<3;v++)i.box(15504922,0,0,0,.02,.46,.019,0,0,v*ye/3);i.cyl(Qi,0,0,0,.049,.058,"z"),i.cyl(Le,0,.203,.051,.021,.14,"z"),i.finish(),t(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=Me(n,.603,2.554,1.958),o=new ed(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(nf,-.15,-.413,-.185,1.793,.811,.711),r.box($_,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const a=Me(r,0,.206,-.287);a.rotation.x=-.36,a.box(nf,-.15,0,-.04,1.81,.412,.09),a.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let v=-5;v<=3;v++)for(const M of[-.172,.175])a.cyl(12227671,v*.19,M,.017,.009,.016,"z",6);for(const[v,M,_]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){a.box(1653560,v,M,.014,_,_,.023);for(const C of[-1,1])for(const T of[-1,1])a.cyl(14921059,v+C*(_/2-.016),M+T*(_/2-.016),.032,.011,.015,"z",6)}const s=sl(a,-.071,.005,.154,!0),l=sl(a,.231,.047,.092),c=sl(a,.457,.047,.092);for(const[v,M]of[Je,Mt,qe].entries()){const _=-.584+v*.105;a.cyl(Le,_,-.071,.02,.043,.03,"z"),a.cyl(M,_,-.071,.046,.036,.042,"z"),a.cyl(he,_,.049,.016,.031,.022,"z"),a.line(Qi,fe(_,.046,.02),fe(_,.105,.08),.013),a.stone(15315288,_,.106,.082,.022,.022,.022)}t(a,"Battery",-.584,-.071,.067,.096,.105,.079),t(a,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(v=>{const M=new St(new Nr(.027,16),new Mn);return M.position.set(v,-.071,.069),a.add(M),M.material.color});t(a,"Horn",-.375,-.07,.064,.109,.12,.08),a.box(Le,-.817,.026,.042,.116,.294,.083);for(const v of[-.085,.125])a.box(he,-.817,v,.091,.143,.097,.07);for(let v=0;v<5;v++)a.box(Le,-.817,.094+v*.014,.128,.113,.008,.009);for(let v=0;v<20;v++)r.torus(Le,-.83+.041*Math.sin(v*.22),.045,-.118+v*.014,.021,.006);t(a,"Radio",-.817,.013,.106,.15,.315,.124),a.finish(!1),r.box(he,.369,.035,.046,.234,.06,.331);for(let v=0;v<6;v++)r.box(Je,.28,.071,.161-v*.045,.045,.004,.007);const d=Me(r,.392,.069,.047);d.box(Le,0,.06,0,.075,.132,.077),d.box(2499626,.019,.138,0,.223,.066,.073),d.box(5459272,.019,.17,0,.195,.007,.056),d.finish(!1),t(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const v of[-1,1])for(const M of[-1,1])r.cyl(Ce,-.395+v*.061,.06,.078+M*.061,.012,.018,"y",6),r.cyl(Ce,.369+v*.101,.071,.046+M*.143,.013,.018,"y",6);const u=Me(r,-.395,.064,.078);u.cyl(Mt,0,.066,0,.053,.117),u.box(Mt,-.082,.127,0,.219,.047,.079),u.box(16732976,-.189,.123,0,.055,.067,.08),u.cyl(he,0,.16,0,.023,.019),u.finish(!1),t(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Ce,-.032,.038,.152,.258,.029,.146),r.box(Le,-.032,.055,.152,.21,.008,.039);const f=Me(r,-.032,.056,.152);f.cyl(Qi,0,.063,0,.013,.118),f.stone(Qi,0,.13,0,.031,.031,.031,1),f.finish(!1),t(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(Je,.636,.048,.003,.185,.005,.278);const m=Go(256,256,v=>{v.strokeStyle="#493a32",v.lineWidth=4,v.strokeRect(22,27,212,74),v.strokeRect(99,33,58,68),v.beginPath(),v.moveTo(100,34),v.lineTo(156,98),v.moveTo(156,34),v.lineTo(100,98),v.stroke(),v.beginPath(),v.roundRect(23,157,210,56,25),v.stroke();for(const M of[116,227])for(const _ of[47,70,186,209])v.beginPath(),v.arc(_,M,11,0,ye*2),v.stroke()}),x=Vo(r,m,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-ye/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const g=Object.entries({delivery:"07   B17",collection:"08   B17",shed:"09   B17",oil:"10   T21",inbound:"11   B17 + G32",outbound:"12   B17 + G32",grain:"13   H43",roundtrip:"14   B17 + G32"}).map(([v,M])=>{const _=yt(r,M,.636,.053,-.095,.151,.042,0,"","#162e32");return _.rotation.x=-ye/2,{job:v,sheet:_}});return t(r,"Order",.635,.055,.003,.188,.042,.296),yt(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(O_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(e.keys()),keys:e,update(v){i.rotation.z+=Math.max(-.45,Math.min(.45,(v.parked?7.8:0)-i.rotation.z)),h[0].setHex(v.battery?16774574:7365455),h[1].setHex(v.starter?16755220:v.running?4582023:8006689);for(const{job:M,sheet:_}of g)_.visible=M===v.job;o.intensity=v.battery?1.43:0,d.rotation.x=.81-v.power*.28,u.rotation.y=(v.brake-.6)*1.42,f.position.x=-.032-.081*v.dir,s.rotation.z=(.5-Math.abs(v.v)*.18)*1.52*ye,l.rotation.z=(.5-Math.max(0,5*v.air-1.5*v.pressure)/8)*1.52*ye,c.rotation.z=(.5-.48*v.pressure)*1.52*ye}}}const Q_=[7361344,8544331,7689538,9728865,8938577],ey=[8615271,10917766,7366758,9799801,6445139,10914420],kp=7882290,ka=Ye(_n).z;function Da(n,e,t,i=Mo){const r=Math.hypot(t.x-e.x,t.z-e.z)+.003,o=Math.atan2(t.x-e.x,t.z-e.z),a=(e.x+t.x)/2,s=(e.z+t.z)/2;n.box(kp,a,-.068,s,i*.83,.09,r,0,o),n.box(9670279,a,-.019,s,i,.036,r,0,o),n.box(13684176,a,.001,s,i*.7,.004,r,0,o)}function Nn(n,e,t,i,r,o=!1,a,s=!1){const l=(r==null?void 0:r.route)??!1,c=s?[]:a?[a]:Tr,h=a?-1/0:ka;for(let d=t;d<i;d+=28){const u=Me(n),f=Math.min(i,d+28);for(let m=0;m<40;m++){const x=d+m*.7;if(x>=f)break;const g=Ye(x,l,e),p=Math.abs(g.z-h)<4.25,v=(C,T,L,k,S,y)=>{const P=Ye(x,l,e+T);u.box(C,P.x,L,P.z,k,S,y,0,g.yaw)};if(p)continue;const M=!l&&!e?c.find(C=>x>=C.start&&x<C.start+17):void 0,_=M?Ye(x,M.route).x:0;if(s||!r||g.z>r.start+16.95){v(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),v(Bn(Q_),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const C of[-1,1])if(v(9929575,C*1.88+(C*_>0?_:0),-.318,.394,.131,.798),!o){const T=M&&x-M.start<Za,L=C*Xt;v(T?4277831:5062968,L+_/2,-.097,(T?.77:.286)+Math.abs(_),.037,.167);for(const k of[-1,1])T&&k!==C||v(6641483,L+k*.099+(k*_>0?_:0),-.067,.046,.045,.057)}}if(!(!s&&r&&x-r.start<7))for(let C=0;C<(o?4:15);C++){const T=(De()-.5)*4.1,L=Ye(x+(De()-.5)*.612,l,e+T);if(Math.abs(T)<1.28&&Math.abs(L.z-g.z)<.164)continue;const k=.037+De()*.073;u.stone(Bn(ey),L.x,-.172-Math.max(0,Math.abs(T)-1.512)*.208,L.z,k,k*.71,k*.93,0,De()*ye)}}for(const m of[-1,1]){const x=g=>Ye(g,l,e+m*Xt);for(let g=d;g<f;g+=.5){const p=s?void 0:r??(e?void 0:c.find(v=>g>=v.start&&g<v.start+17));if(p&&m===(r?-p.side:p.side)){const v=g-p.start;if(v<Za)continue;const M=Zu(!!r,Tp),_=Zu(!!r,co);if(v+.5>M&&v<_){v<M&&Da(u,x(g),x(p.start+M)),v+.5>_&&Da(u,x(p.start+_),x(g+.5));continue}}Da(u,x(g),x(Math.min(f,g+.5)))}}u.finish(!1)}}function ty(n,e){for(const t of[!1,!0]){const i=e.start+Ci(t),r=t?-e.side:e.side,o=(a,s)=>Ye(i+a,t&&e.route,r*s);for(let a=-5;a<5;a++){const s=l=>o(l*.4,-Xt+.131+(Math.abs(l)===5?.106:0));Da(n,s(a),s(a+1),.064)}}for(const t of L_()){const i=new cc(t.map(([r,o])=>new Ae(r*e.side,-o)));for(const[r,o,a]of[[.081,-.11,kp],[.032,-.029,13684176]]){const s=new Fs(i,{depth:r,bevelEnabled:!1});n.part(s,a,0,o,e.start+Ci(!1),1,1,1,-ye/2)}}}function Is(n,e,t=!1,i){const r=Me(n);ty(r,e);const o=t?e===Tr[1]&&n.scale.x>0?-3.78:-3.2:e.name==="J3"?-3.76:-ti(.35,.65),a=e.start+1.04,s=t?e.start-8.75:a;t&&(r.box(he,o,-.08,(a+s)/2,.076,.064,a-s),r.box(Ce,o,.005,s,.304,.267,1.83)),r.box(5326907,o,.024,s,.482,.334,1.58),r.box(he,o,.197,s,.492,.042,1.61);for(const p of[-1,1])r.box(Ce,o+.198*p,.225,s,.033,.021,1.56),r.box(he,(o+1.45)/2,-.122,e.start+.94+p*.49,1.45-o,.09,.212);r.finish(),Ds(n,o,-.087,s,1.28,2.16);const l=Me(n,0,0,a);for(const p of[-.47,.37]){l.box(Le,(o+.75)/2,-.07,p,.75-o,.044,.075);for(const v of[-1,1])l.cyl(11308908,v*.54,-.046,p,.054,.028)}l.finish();const c=Me(n,o,.572,s);c.cyl(he,0,-.216,0,.037,.519),c.box(Le,0,.014,0,.391,.388,.391);const h=Me(c,0,.014),d=Me(c,0,.014);for(const p of[-1,1])h.box(Je,0,0,p*.202,.067,.291,.012),d.box(Je,p*.202,0,0,.012,.291,.067);h.finish(),d.finish(),c.finish();const u=!i&&(e.name==="I1"||e.name==="I2")?Me(n,lo,.45,1.05):null;if(u){const p=Me(n,lo,0,1.05);p.box(he,0,.118,0,1.04,.57,.5),p.cyl(Le,0,.45,0,.172,.37,"z");for(const v of[.06,.25])p.box(qe,0,v,0,1.052,.074,.527);p.box(he,.52,.55,1.48,.071,1.49,.071),sr(p,e.name,.52,1.384,1.48,.657,.423),p.box(Le,-lo/2,-.068,0,lo,.05,.094),p.finish(),u.cyl(qe,0,.507,0,.042,1.081),u.cyl(Le,0,1.06,0,.059,.293),u.cyl(Mt,0,.311,0,.162,.16,"z"),u.name=e.name+" lever",u.finish()}const f=32,m=new Xh(new zi,new zo,f*4);m.receiveShadow=!0,n.add(m);const x=new Zt;let g=-1;return p=>{const v=typeof p=="number"?p:i?i(p):Ep(p,e);if(v===g)return;g=v,u&&(u.rotation.z=e.side*(v-.5)*1.74),h.rotation.z=d.rotation.x=e.side*ye*v/2,l.position.x=e.side*wp*(.5-v);let M=0;for(const _ of[!1,!0]){let C=Ju(e,_,0,v);for(let T=1;T<=f;T++){const L=Ju(e,_,T*Za/f,v),k=Math.hypot(L.x-C.x,L.z-C.z);x.rotation.y=Math.atan2(L.x-C.x,L.z-C.z);for(const S of[!1,!0])x.position.set((C.x+L.x)/2,S?-.011:-.063,(C.z+L.z)/2),x.scale.set((C.width+L.width)*(S?.5:.425),S?.03:.082,k+.004),x.updateMatrix(),m.setMatrixAt(M,x.matrix),m.setColorAt(M++,new ct(S?15066847:6373945));C=L}}m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere()}}function ny(n,e,t){if(Nn(n,0,0,e,Pi,!0,Pi,t),!t)return Nn(n,0,0,17,void 0,!0,Pi),Is(n,Pi,!1,()=>0)}function rf(n,e,t,i){Nn(n,e,t,i,void 0,!0,Pi,!0)}function iy(n,e,t,i,r){const o=Me(n,e,0,t);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(he,0,.451,0,.081,.663),o.box(Le,0,.914,0,.462,.787,.197);for(const c of[.743,1.08])o.cyl(4014915,0,c,.094,.147,.17,"z",16),o.box(he,0,c+.142,.169,.279,.024,.301,.113);if(r==="T4"||r==="T3"){o.box(he,0,1.385,0,.067,.225,.064),o.box(Le,0,1.59,0,.483,.348,.086),o.box(Je,.022,1.59,.05,.369,.054,.019);for(const c of[-1,1])o.box(Je,-.13,1.59+c*.057,.052,.185,.052,.022,0,0,c*.72)}yt(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const a=c=>{const h=new St(new Nr(.117,24),new Mn);return h.position.set(0,c,.187),o.add(h),h.material.color},s=a(1.08),l=a(.743);return c=>{s.setHex(c?4528153:16719890),l.setHex(c?16776417:2107436)}}function ry(n){const e=[],t=new Map,i=Me(n);function r(a,s,l,c,h,d=!1){const u=c===Dd,f=u?xn-Kn:vn,m=u?os:Tr[1],x=Math.asin(c/(2*sn))*sn;for(const g of[!1,!0]){const p=g?-1:1,v=a+(g?f:0),M=s+(g?c*l:0),_=new pi;_.scale.set(p,1,l*p),_.position.set(v,0,M-m.start*l*p),n.add(_);const C=d&&!g;if(Nn(_,0,m.start,m.start+x,m,!0,m,C),!C){Nn(_,0,m.start,m.start+17,void 0,!0,m),e.push(Is(_,m,!0,h));const L=M+17*l*p;t.has(v)||t.set(v,[]),t.get(v).push([Math.min(M,L),Math.max(M,L)])}const T=L=>{const k=Ye(m.start+x*L/12,m.route);return fe(v+k.x*p,5.78,M+(k.z-m.start)*l*p)};for(let L=0;L<12;L++)i.line(he,T(L),T(L+1),.008)}}for(const{sign:a,bypass:s,freight:l,fast:c}of Object.values(bs)){r(0,a*s,a,ml,d=>d.phase==="runround"&&!rr(d)?ii.smoothstep(d.timer,0,1.7)*(1-ii.smoothstep(d.timer,33,35)):0);const h=d=>!rr(d)&&(a===1?d.phase==="arrival"&&!d.exchangeDone||d.phase==="departure"&&d.job==="roundtrip":d.phase==="departure"&&d.job!=="roundtrip"||d.phase==="arrival"&&d.exchangeDone&&d.job!=="roundtrip");r(vn,a*l,a,ml,d=>Number(h(d)),!0),r(Kn,a*c,a,Dd,d=>Number(h(d)&&(a===1?d.phase==="arrival":d.exchangeDone)))}r(0,Yt,1,za-Yt,a=>Ep(a,Tr[1]));const o=Tr[0];Nn(n,0,0,17,void 0,!1,o),t.get(0).push([0,17]),e.push(Is(n,o));for(const[a,s,l]of[[0,-115,192],[vn,-104,bs.south.freight],[Kn,-273,304],[xn,-273,304]]){let c=s;for(const[h,d]of t.get(a).sort((u,f)=>u[0]-f[0]))h>c&&Nn(n,a,c,h,void 0,a!==0,!1,!0),c=d;Nn(n,a,c,l,void 0,a!==0,!1,!0)}return i.finish(!1),e}function oy(n){const e=[-272,-239,-206,-173,-140,-107,-74,-44,-10,26,57,87,118,150,182,214,246,278,304],t=3695686;for(const[i,r]of e.entries()){const o=r>120?3.26:r===26?-11.8:r<-69?-5.4:-4.38,a=xn+3.7;for(const s of[o,a]){n.box(9539457,s,.15,r,.46,.82,.5);for(const l of[-1,1])n.box(t,s+l*.155,3.85,r,.074,7.28,.164);for(let l=1;l<14;l++)n.box(t,s,.32+l*.51,r,.042,.62,.05,0,0,l%2?.55:-.55)}for(const s of[6.92,7.46])n.box(t,(o+a)/2,s,r,a-o+.47,.086,.15);for(let s=0;s<32;s++)n.box(t,o+(a-o)*(s+.5)/32,7.19,r,1.127,.049,.064,0,0,s%2?.501:-.501);for(const[s,l,c]of[[0,-69,119],[vn,-104,bs.south.freight],[Kn,-272,304],[xn,-272,304]]){r>=l&&r<=c&&(n.cyl(Le,s,6.62,r,.083,.45),n.cyl(t,s,6.14,r,.03,.644),n.box(t,s,5.946,r,1.12,.048,.066));const h=Math.max(r,l),d=Math.min(e[i+1]??r,c);if(!(d<=h)){n.box(5391927,s,5.78,(h+d)/2,.021,.019,d-h);for(let u=0;u<4;u++){const f=x=>fe(s,6.13+.1*(x-2)**2,h+(d-h)*x/4),m=f(u);n.line(he,m,f(u+1),.013),n.line(he,m,fe(s,5.79,m.z),.01)}}}}}function sy(n){const e=ry(n);Nn(n,0,0,on,Tr[0]);const t=Ye(on),i=new pi;i.position.set(t.x,0,t.z),n.add(i),Nn(i,0,0,nn-on,void 0,!1,Pi),Nn(i,0,0,zn-on+16,Pi,!1,Pi),e.push(Is(i,Pi));const r=Ye(nn),o=new pi;o.position.set(r.x,0,r.z),n.add(o),Nn(o,0,0,_s+1-nn,void 0,!1,os),Nn(o,0,0,ys+1-nn,os,!1,os),e.push(Is(o,os));const a=Me(n);for(const c of[-18,0,vn,Kn,xn])for(const h of[-1,1]){const d=c+h*.754;a.box(he,d,-.061,ka,.182,.09,8.6),a.box(12830400,d,.002,ka,.075,.011,8.6),a.box(Le,d-h*.082,.001,ka,.064,.006,8.62)}oy(a);for(const c of[Ye(190,!1),Ye(_s),Ye(zn+15,"oil"),Ye(ys,"grain")]){const{x:h,z:d}=c;for(const u of[-1,1]){a.box(Le,h+u*.73,.301,d,.151,1.33,.15);const f=h+u*.73;a.line(he,fe(f,.805,d),fe(f,.066,d+1.18),.151,.142),a.box(Le,f,.038,d+.6,.182,.112,1.41),a.cyl(Le,h+u*.73,.891,d-.23,.24,.29,"z"),a.box(Je,h+u*.77,.784,d-.122,.548,.418,.027)}a.box(Mt,h,.784,d,2.622,.419,.218)}a.finish();const s=Me(n,-ti(.36),0,-43);s.box(9142387,0,.497,0,.11,1.573,.11),sr(s,"15",0,1.24,0,.67,.44),s.finish();const l=up.map(c=>{const h=x_(c),d=iy(n,h.x,h.z,h.yaw,c.code);return u=>d(c.clear(u))});return c=>{e.forEach(h=>h(c)),l.forEach(h=>h(c))}}const no=1974567,Ia=3618104,ay=Go(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let e=-1;e<5;e++)for(const t of[-1,1])n.beginPath(),n.moveTo(384+t*(e*147+10),-10),n.lineTo(384+t*(e*147+140),202),n.stroke()}),Dp=new Mn({color:16774342}),cy=Go(128,128,n=>{const e=n.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fffefa"),e.addColorStop(.3,"#ffca6399"),e.addColorStop(1,"#ff9b2600"),n.fillStyle=e,n.fillRect(0,0,128,128)}),al=new y1({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function Wo(n,e,t=!1,i){ly(n,e);const r=e/2-.63;n.box(he,0,1.14,0,2.64,.34,r*2),n.box(Le,0,.86,0,1.16,.5,r*1.9);const o=[],a=t?e>bn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const s of a){const l=Me(n,0,.46,s);l.cyl(he,0,0,0,.098,2.2,"x");for(const c of[-1,1]){l.cyl(Qi,c*.748,0,0,.46,.14,"x",32),l.cyl(he,c*.685,0,0,.489,.035,"x",32),l.cyl(Le,c*.825,0,0,.418,.04,"x",32),l.cyl(4735298,c*.849,0,0,.335,.05,"x",24),l.cyl(Ce,c*.887,0,0,.165,.14,"x",16),l.box(11903346,c*.883,.278,0,.02,.077,.038),n.box(Ia,c*1.06,.665,s,.19,.37,1.3),n.box(Le,c*1.06,.49,s,.32,.41,.43),n.box(5460308,c*1.23,.48,s,.048,.33,.34),n.cyl(Ia,c*1.27,.48,s,.115,.06,"x",8);for(const h of[-1,1]){n.box(he,c*1.12,.55,s+h*.255,.1,.46,.065);for(let d=0;d<5;d++)n.cyl(d%2?he:6116688,c*1.087,.788+d*.046,s+h*.41,.139,.035,"y",10)}}o.push({axle:l.finish(),offset:s}),Ds(n,0,-.082,s,4.7,2,.7)}for(const s of[-1,1]){n.box(Ia,s*1.32,1.2,0,.12,.23,r*2),n.box(t?10102813:he,0,.91,s*(r-.087),2.8,.73,.17),t&&Vo(n,ay,0,.914,s*(r+.003),2.8,.715,s>0?0:ye,!0);for(const c of[-1,1]){const h=c*.88;n.box(Le,h,1.02,s*(r+.05),.42,.41,.11);for(const d of[-.155,.155])for(const u of[.875,1.165])n.cyl(Ce,h+d,u,s*(r+.119),.026,.032,"z",6);n.cyl(he,h,1.02,s*(r+.205),.17,.26,"z",16),n.cyl(Ce,h,1.02,s*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,s*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,s*(r+.62),.262,.022,"z",24)}n.box(he,0,.988,s*(r+.063),.33,.38,.13),n.cyl(Ce,0,.99,s*(r+.2),.097,.22,"z"),n.torus(Le,0,.988,s*(r+.317),.094,.047,"x");const l=Me(n,0,.983,s*(r+.317));l.torus(Ce,0,-.153,0,.074,.026),l.cyl(he,0,-.312,0,.048,.247);for(let c=0;c<5;c++)l.cyl(Ce,0,-.234-c*.035,0,.049,.012);l.torus(5392706,0,-.505,0,.102,.037),l.cyl(15248698,0,-.311,.082,.019,.252,"z"),l.finish(),!t||s===1?i==null||i.push(l):l.name="Hood coupling";for(let c=0;c<8;c++){const h=ye*c/8;n.cyl(Le,.394+.087*Math.sin(h),.937-c*.065,s*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(Mt,.393,.918,s*(r+.12),.22,.055,.09)}return Ds(n,0,-.086,0,5.2,e*1.32),o}function of(n,e,t,i,r){n.cyl(Le,e,t,i,.173,.18,"z",24),n.cyl(Ce,e,t,i+r*.098,.146,.035,"z",24);const o=new St(new Nr(.118,28),Dp);o.position.set(e,t,i+r*.12),o.rotation.y=r>0?0:ye,n.add(o);const a=Vo(n,cy,e,t,i+r*.128,.64,.64,o.rotation.y);return a.material.blending=vl,a}function Ip(n="D  07"){const e=[],t=new or,i=Wo(t,bn,!0,e);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Ce,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(Ia,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const h of[-.84,.84])t.box(he,c*1.404,.65,h,.035,.725,.063);for(const h of[-2.92,2.92])t.box(he,c*1.08,.69,h,.21,.244,2.48)}const r=Me(t,0,1.5*(1-.59),0);r.scale.set(.63,.59,1),r.profile(Mt,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),r.box(11675162,0,2.23,-4.575,1.54,1.106,.037),r.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)r.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);r.box(Mt,0,2.236,-4.668,.06,1.06,.052);const o=[of(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const h of[-1,1])o.push(of(t,h*.568,1.67,c*5.037,c));for(let h=0;h<6;h++){const d=-3.996+h*.954;r.box(8855833,c*.984,2.22,d,.03,1.3,.927),r.box(h%2?ef:14035997,c*1.002,2.22,d,.03,1.279,.902);for(const u of[1.8,2.58])r.box(7086363,c*1.03,u,d-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(r.box(7412758,c*1.021,f,d,.016,.054,.625),r.box(15417895,c*1.044,f+.025,d,.059,.034,.67,0,0,c*.26))}r.box(7282972,c*1.039,2.1,d+.377,.036,.194,.026),r.box(10494233,0,3.105,d,1.435,.016,.025)}r.box(Je,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(Je,c*.685,1.866,4.527,.04,.123,.96);for(const h of[-4.37,-3.41,-2.45,-1.49,-.53,.43])r.cyl(7020826,c*1.026,2.7,h,.025,.042,"x",6),r.cyl(7020826,c*1.026,1.7,h,.025,.042,"x",6),r.box(15877158,c*.736,3.098,h+.21,.019,.013,.91);for(const h of[-3.84,-1.17,.525])r.torus(he,c*.535,3.114,h,.068,.019,"x");for(const h of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(qe,c*1.411,1.972,h,.027,1.051);t.line(qe,fe(c*1.411,2.49,-5.04),fe(c*1.411,2.49,1.21),.03),t.line(qe,fe(c*1.411,2.49,4.03),fe(c*1.411,2.49,4.974),.03);for(const h of[$i-.298,$i+.298]){t.box(he,c*1.45,.902,h,.087,1.21,.051),t.cyl(qe,c*1.532,2.33,h,.023,1.81);for(const d of[1.48,3.222])t.cyl(qe,c*1.471,d,h,.026,.165,"x")}for(const h of[.35,.712,1.073,1.439])t.box(he,c*1.423,h,$i,.142,.067,.566),t.box(qe,c*1.498,h+.008,$i,.015,.046,.566)}r.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(he,-.385,3.82,.892,.106,.264),t.cyl(Le,-.385,3.96,.892,.163,.048);const a=[],s=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const h=2.685+c*1.352;t.box(Mt,0,2.06,h,2.895,1.084,.113),t.box(8725787,0,2.593,h,2.87,.071,.141),t.box(Mt,0,3.923,h,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(Mt,u,3.18,h,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(no,0,u,h,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(no,u,3.214,h,.052,1.16,.149);for(const f of[-1,1])t.box(no,u*.977,3.214+f*.538,h,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}il(t,al,0,3.214,h,2.54,1.11,.007),t.line(Le,fe(.938,3.795,h-.092),fe(1.194,3.106,h-.092),.015),t.line(Le,fe(1.075,3.459,h-.104),fe(1.222,2.86,h-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(no,u,f,h,1.22,.045,.13);for(const f of[-.601,.601])t.box(no,u+f,3.215,h,.039,1.16,.131);il(t,al,u,3.214,h,1.195,1.134,.007),t.line(Le,fe(u+.225,3.796,h+c*.082),fe(u+.481,3.131,h+c*.082),.013),t.line(Le,fe(u+.437,3.483,h+c*.089),fe(u+.514,2.855,h+c*.089),.016)}t.box(Mt,c*1.399,2.055,2.114,.105,1.09,1.477);const d=Me(t);d.box(Mt,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(Mt,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(Mt,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,m=u<3?t:d;for(const g of[2.62,3.785])m.box(no,c*1.396,g,u,.122,.048,f);const x=il(m,al,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(x)}d.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),d.box(ef,c*1.484,2.065,3.35,.025,1.014,.893),d.box(he,c*1.509,2.423,3.702,.062,.047,.203),a.push(d.finish()),yt(t,n,c*1.458,2.245,2.112,.696,.214,c*ye/2,"#351e18")}t.profile(Je,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(he,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const l=Me(t,.398,.499,bn/2);for(let c=0;c<12;c++){const h=d=>fe(0,.14*(d/6-1)**2-.108,(d-6)*.091);l.line(Le,h(c),h(c+1),.036)}return l.cyl(15049524,0,-.108,0,.055,.12,"z"),l.finish(),{m:t.finish(),wheels:i,link:e[0],hose:l,doors:a,panes:s,lights:c=>{Dp.color.setHex(c?16774342:5395545),o.forEach(h=>h.visible=c)}}}const Sh=10044970,Ua=6893344;function sf(n,e){const t=Me(n,e*1.52,2.54);t.box(Ua,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)t.box(i%2?12080177:Sh,e*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])t.box(7418913,e*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])t.box(7615778,e*.096,0,i,.077,2.34,.125);for(const i of[-1,1])t.box(8470568,e*.111,0,0,.073,.114,3.62,i*.665);return t.box(he,e*.178,-.481,1.401,.056,.36,.045),t.finish()}function Md(n,e,t,i){n.box(12219715,e,t+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,e+r*.528,t+.46,i+o,.047,.79,.092),n.box(15051107,e+o,t+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,e+r*.552,t+o,i,.056,.098,1),n.box(16764297,e,t+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,e+r*.429,t+.048,i,.112,.096,1)}function pc(n,e,t){const i=Me(n,e*1.55,1.043,-4.69);i.torus(qe,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(qe,0,0,0,.035,.45,.021,r*ye/3);i.cyl(Ce,0,0,0,.04,.064,"x"),i.cyl(Le,e*.044,.192,0,.022,.098,"x"),n.cyl(he,e*1.433,1.043,-4.69,.061,.202,"x"),t.push(i.finish())}function ly(n,e){for(const t of po)for(const i of po){const r=bo(e)*i;n.box(he,t*1.68,.51,r,.554,.089,.687),n.box(qe,t*1.959,.51,r,.029,.081,.685);for(const o of po){const a=r+o*.275;n.line(he,fe(t*1.33,1.144,a),fe(t*1.79,.502,a),.047)}for(let o=0;o<8;o++)n.box(Ce,t*1.716,.565,r-.259+o*.073,.421,.016,.024);for(const o of po){const a=r+o*vh;n.box(he,t*1.434,1.932,a,.09,1.355,.096),n.cyl(qe,t*Ja,1.949,a,.029,1.278);for(const s of[1.33,2.561])n.cyl(qe,t*1.543,s,a,.028,.17,"x")}n.cyl(qe,t*Ja,1.713,r,.029,2*vh,"z")}}function Up(n="B17"){const e=[],t=[],i=new or,r=Wo(i,xt,!1,e);i.box(8802872,0,1.334,0,2.933,.109,11.17);const o=sf(i,-1),a=sf(i,1),s=Me(i);for(const c of[-1,1]){i.box(Sh,0,2.543,c*5.543,2.876,2.438,.102),i.box(Ua,0,3.83,c*5.55,2.42,.222,.11);for(const h of[-1.338,-.53,.53,1.338])i.box(Ua,h,2.565,c*5.598,.118,2.4,.1);for(const h of[-1,1]){for(let d=0;d<13;d++)i.box(d%2?Sh:10373675,c*1.412,1.458+d*.184,h*3.516,.109,.18,4.07);for(let d=0;d<5;d++)i.box(Ua,c*1.478,2.536,h*(1.506+d*1.013),.081,2.467,.092)}for(const h of[1.36,3.766])i.box(6763043,c*1.495,h,0,.122,.114,11.186);yt(i,n,c*1.563,2.965,4.541,1.269,.514,c*ye/2,"#673125"),yt(i,"21 55   150  0417-8",c*1.559,1.74,4.541,1.69,.193,c*ye/2,"#673125"),pc(i,c,t);for(const h of[-1,1])for(let d=0;d<2;d++)(c<0||h<0||d>0)&&Md(s,c*.649,1.394,h*(2.281+d*1.234))}const l=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];i.profile(10067620,l,0,3.783,0,11.357);for(let c=-5;c<=5;c++)i.profile(7502210,l,0,3.801,c*1.125,.045);return{m:i.finish(),wheels:r,door:o,otherDoor:a,crates:s.finish(),handwheels:t,link:e[0],tail:e[1]}}function Np(n="T21"){const e=new or,t=[],i=Wo(e,xt,!1,t),r=[];e.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const o of[-1,1]){e.part(new Pr(.897,1.316,.56,16),16043150,0,2.635,o*4.559,1,1,1,o*ye/2),e.cyl(16768678,0,2.635,o*4.64,.898,.656,"z",16),e.torus(15253642,0,2.635,o*3.39,1.305,.037),e.box(he,o*1.106,1.528,0,.114,.421,7.222);for(const a of[-.332,.332])e.cyl(Ce,o*1.435,2.557,a,.027,3.2),e.line(Ce,fe(o*1.435,4.15,a),fe(o*.66,4.56,a),.03);for(let a=0;a<11;a++)e.box(Ce,o*1.45,1.213+a*.282,0,.054,.043,.701);for(const a of[-1,1])e.cyl(Ce,o*.659,4.295,a,.035,.831),e.box(Ce,0,4.697,a,1.344,.057,.056);e.box(Ce,o*.658,4.7,0,.052,.041,2),pc(e,o,r),e.cyl(Ce,o*1.34,1.415,1,.105,.562,"x"),e.cyl(he,o*1.615,1.415,1,.158,.091,"x"),e.cyl(qe,o*1.667,1.415,1,.108,.038,"x"),yt(e,n,o*1.325,2.63,1.882,.87,.373,o*ye/2,"#4a4841")}return e.box(he,0,3.973,0,1.389,.091,2.049),e.cyl(11046508,0,4.088,0,.392,.177),{m:e.finish(),link:t[0],wheels:i,handwheels:r}}function io(n,e,t,i){const r=o0(e,t,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function ts(n,e,t){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const a=Ye(e+o,t),s=a.x-n.m.position.x,l=a.z-n.m.position.z;r.position.set(s*Math.cos(i)-l*Math.sin(i),.46,l*Math.cos(i)+s*Math.sin(i)),r.rotation.set(e/.46,a.yaw-i,0,"YXZ")}}function Fp(n){const e=n===0,t=n===1,i=e?1341877:t?2262135:14109474,r=new or,o=[10,6,4.2][n],a=e||t?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,a),e){r.box(Je,0,2.168,0,o,1.59,a),r.box(14071680,-.67,3,0,3,.21,1.82);for(let s=0;s<8;s++)for(const l of[-1,1])r.box(Gt,s*1.205-4.2,2.188,l*1.17,1.127,1.09,.051),r.box(he,s*1.205-4.2,2.429,l*1.2,1.123,.029,.024);for(const s of[-2.51,3.686])r.box(he,s,1.673,1.213,1.016,2.369,.066)}else if(t){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const s of[-1,1])r.box(Gt,2.017,1.97,s*1.156,1.396,.741,.037)}else r.box(Gt,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const s of[-1,1]){(e||t)&&r.box(Gt,o/2,e?2.122:1.987,.542*s,.071,e?1.192:.726,1.03),r.box(Je,o/2,.883,.632*s,.055,.157,.314),r.box(Mt,-o/2,.929,.589*s,.045,.167,.262);for(const l of[-1,1]){const c=n===2?.319:.466,h=l*o*.318;r.cyl(Le,h,c,s*a*.447,c,.285,"z",16),r.cyl(Ce,h,c,s*(a*.447+.155),c*.6,.061,"z",12)}}return r.box(he,o/2,.529,0,.162,.142,a+.032),Ds(r,0,.009,0,o*1.423,a*1.5),r.finish()}function hy(n){const e=Me(n);e.box(qe,0,.5,0,1.963,.712,1.03),e.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])e.cyl(Le,r*.663,.297,o*.469,.293,.18,"z",16),e.cyl(he,r*.663,.297,o*.571,.162,.073,"z"),e.box(he,r*.639,1.458,o*.436,.062,1.479,.063);e.box(he,1.021,1.023,r*.359,.134,2.046,.104),e.box(Le,1.572,.175,r*.285,1.138,.058,.141)}e.box(he,0,2.165,0,1.553,.09,1.112),e.box(3157813,-.396,1.129,0,.124,.652,.672),e.box(Le,.433,1.024,0,.351,.25,.809),e.cyl(Ce,.308,1.256,0,.037,.346),e.torus(Le,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){e.box(16773090,.786,2.066,r*.411,.09,.163,.18),e.box(13383457,-.968,.862,r*.353,.033,.091,.15),e.box(16563218,-.248,.481,r*.529,.814,.425,.034),e.cyl(Ce,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)e.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}Ds(e,0,-.019,0,3.27,1.893,.89),Fn(e,-.111,.592,0).scale.set(.845,.84,.845);const i=Me(n);return Md(i,0,0,0),i.finish(),e.finish(),{m:e,load:i}}const Na=-18+3.347;function dy(n,e,t){const i=e!==-18,r=!i&&t<0,o=e-t*(i?cs:3.39),a=r?Me(n,Na,.54,$n+.71):Me(n,o,0,rt-t*5.78);a.rotation.y=t>0?ye:0,r?(a.box(he,0,2.08,-.14,.1,1.28,.17),a.box(he,0,2.36,-.4,.14,.124,.64)):(a.box(9866624,0,.029,0,.44,.54,.4),a.cyl(he,0,1.27,0,.068,2.48)),a.box(Je,0,2.58,0,.556,1.095,.175),a.box(Le,0,2.58,.082,.538,1.038,.112),a.box(he,0,2.58,-.131,.534,1.027,.113),a.box(Le,0,1.662,0,.452,.52,.16);for(const l of[-1,1])a.box(Je,0,1.662,.09,.062,.49,.024,0,0,l*.63);const s=[2.81,2.35].map(l=>{a.cyl(4278096,0,l,.139,.212,.142,"z",16),a.box(Le,0,l+.21,.259,.434,.036,.302,.083);const c=new St(new Nr(.17,20),new Mn);return c.position.set(0,l,.215),a.add(c),c.material.color});return a.finish(),l=>{const c=un(l,i);s[0].setHex(c?4791062:16720662),s[1].setHex(c?1179509:1060643)}}function uy(n){const e=[-18,0,vn,Kn,xn].flatMap(l=>[-1,1].map(c=>dy(n,l,c))),t=Me(n);t.box(5657944,0,-.152,rt,232,.275,8.416);for(let l=-25;l<=25;l++){const c=l*4.14;(c<-20||c>-15&&c<-2||c>xn+2)&&t.box(Je,c,-.009,rt,2,.009,.1)}for(const l of[-1,1]){for(const c of[-62,65])t.box(11971473,c,-.118,rt+l*4.96,77,.39,1.45),t.box(Je,c,-.011,rt+l*3.93,77,.018,.11);for(const c of[-18,vn]){const h=c<0?c+l*4.244:l>0?xn+4.3:-4.3,d=rt-l*4.78;t.cyl(he,h,1.646,d,.047,3.39);for(const u of[-1,1])t.box(Mt,h,2.68,d,.086,1.845,.247,u*.59),t.box(Je,h,2.68,d,.094,1.721,.158,u*.59);t.box(he,h,1.537,d,.296,.506,.667)}t.box(Ce,-18+3.347*l,1.44,$n,.31,3.46,.312);for(let c=0;c<6;c++)t.box(c%2?qe:Le,-18+3.347*l,.071+c*.244,$n,.334,.236,.345)}for(const l of[-1,1])t.box(he,Na,.594,$n+l*.503,.118,1.45,.09),t.cyl(he,Na,1.31,$n+l*.514,.067,.125,"z");const i=[-1,1].map(l=>{const c=Me(n,Na,1.31,$n+l*.54);c.torus(qe,0,0,0,.304,.036);for(const h of[0,ye/3,2*ye/3])c.box(qe,0,0,0,.56,.036,.035,0,0,h);return c.cyl(he,0,0,0,.092,.17,"z"),c.cyl(Le,0,.272,l*.107,.039,.224,"z"),c.finish()}),r=[-1,1].map(l=>{const c=Me(n);c.box(Ht,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)c.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return c.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-l*.746),c.finish()});for(const l of[-1,1]){const c=Me(n,ba,0,so(l===1));l===1&&(c.rotation.y=ye),c.box(7571330,0,.626,0,.77,1.873,.43),c.box(2636346,0,1.239,-.231,.535,.402,.044),c.cyl(Mt,-.138,1.238,-.289,.075,.092,"z"),c.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),yt(c,"W",0,.773,-.233,.487,.338,ye),c.finish()}Fn(t,-14.582,-.196,rt-8.354,!0).rotation.y=2.421,Fn(t,-21.452,1.383,Ye(nr).z+3.289,!0).rotation.y=1.951,Fn(t,17.76,.362,14.82,!0).rotation.y=ye;for(let l=0;l<3;l++){const c=-26.3-l*.89,h=rt+5.51+De()*.31,d=Fn(t,c,.084,h,l%2===1);d.rotation.y=1.35+De()*.33}t.box(2120092,-27.4,2.61,rt+5.836,5.161,.164,1.903);for(const l of[-29.6,-25.2])t.box(he,l,1.298,rt+6.577,.093,2.465,.107);t.finish();const o=[0,1,2].map(l=>{const c=Fp(l);return n.add(c),c.position.z=rt+(l===1?-2:2),l===1&&(c.rotation.y=ye),c}),a=[-18,vn].map(l=>[-1,1].map(c=>{const h=new Mn({color:11147281});for(const d of[-1,1]){const u=new St(new Bs(.113,8,6),h);u.position.set((l<0?l+c*4.244:c>0?xn+4.3:-4.3)+c*.16,1.555,rt-c*4.78+d*.166),n.add(u)}return h})),s=hy(n);return l=>{for(const x of e)x(l);for(const x of i)x.rotation.z=l.worksGate*ye*4;r.forEach((x,g)=>x.position.set(-18+(g?1:-1)*(1.644+l.worksGate*3.35),0,$n-.28)),o.forEach((x,g)=>{x.position.x=l.traffic[g]}),a.forEach((x,g)=>x.forEach((p,v)=>p.color.setHex((g?Wa(l):l.heldRoad||!v&&Wa(l))&&Math.floor(l.elapsed*2.5)%2===v?16719891:4397851)));const c=l.phase==="processing"&&l.timer>15,h=l.phase==="processing"?c?6.2-Ue((l.timer-16)/2,0,6.2):Ue((l.timer-2)/2,0,6.2):l.phase==="done"&&(l.job==="delivery"||l.job==="inbound")?l.timer:0,d=Ue(h/3,0,1),u=Ue((h-3.2)/3,0,1),f=l.door?Ye(l.car).z:Ye(nr).z,m=-23.513+4.226*(d-u);s.m.position.set(m,1.402,f),s.load.visible=l.door>0,s.load.position.set(-17.597-4.226*u,1.394+.22*Ue((h-2.92)/.28,0,1),f)}}const wh=15840868,Op=13060900,Qa=12080432,Fa=2255021,cl=11182740;function Eh(n,e,t,i,r,o,a=Je){n.box(a,e,t,i,r+.207,o+.212,.137),n.box(2639195,e,t,i+.087,r,o,.051),n.box(5334646,e-r*.236,t,i+.121,r*.42,o-.081,.016),n.box(a,e,t,i+.124,.057,o,.051),n.box(a,e,t+o*.184,i+.134,r,.054,.05),n.box(a,e,t-o*.5-.071,i+.073,r+.33,.131,.383)}function fy(n){const e=Me(n,xn+11.36,0,21);e.rotation.y=-ye/2,e.box(11642522,0,.05,4,70,.59,8),e.box(Je,0,.24,8,70,.27,.451);for(let t=-34;t<35;t+=2)e.box(8486521,t,.348,6.283,.018,.012,3.417);e.box(wh,0,4.032,0,23,8.01,8),e.box(11240035,0,.734,0,23.2,.839,8.198);for(const t of[4.04,7.876])e.box(Je,0,t,0,23.33,.271,8.28);for(let t=-3;t<=3;t++)if(Eh(e,3.06*t,6,4,1.51,2.22),t%2===0){e.box(7684916,t*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])e.box(Gt,t*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Eh(e,t*3.06,2.293,4,1.47,1.846,9916208);for(const t of[-1,1]){e.box(Je,t*11.12,4.092,4.079,.523,7.78,.254),e.box(Op,0,9.075,t*2.2,24.39,.206,5.04,t*.458);for(let i=-20;i<=20;i++)e.box(11420198,i*.581,9.149,t*2.2,.055,.123,5.09,t*.458);e.profile(wh,[[-4,0],[0,2.093],[4,0]],t*11.47,7.97,0,.08,0,ye/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])e.box(Gt,t*11.523,r,i,.115,1.94,1.42);e.box(9782577,t*6.53,9.89,-.897,.743,2.29,.755),e.box(6567723,t*6.53,11.114,-.897,.9,.221,.903)}for(const t of[-8,-4,0,4,8])e.box(8796713,t,9.544,2.94,1.65,1.419,1.093),e.box(Gt,t,9.595,3.498,1.33,1.108,.041),e.box(5254949,t,9.595,3.54,.09,1.105,.092),e.box(6437425,t,10.318,2.788,2.04,.16,1.862,.079);e.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const t of[-9.8,-6,-2.19,2.19,6,9.8])e.line(he,fe(t,2.65,4.1),fe(t,3.621,5.727),.062),e.box(he,t,3.664,5.06,.101,.096,2.03);yt(e,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const t of[-15,14,20]){e.box(Ht,t,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)e.box(Ht,t,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])e.box(he,t+i*.931,.593,6.109,.09,.51,.451);e.box(9667702,t+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)e.stone(Bn([4618025,6787363,15751212]),t+1.717+De()*.535,1+De()*.249,5.75+De()*.523,.197,.161,.18)}for(const t of[-25,-13,13,25])e.cyl(Ht,t,2.62,7.142,.052,5.123),e.box(he,t,5.123,7.142,.834,.14,.349),e.box(Je,t,5.047,7.142,.713,.071,.281),e.box(Fa,t,2.921,7.13,.596,.661,.063),yt(e,"1",t,2.922,7.175,.528,.59,0,"#154879");e.finish()}function py(n){for(let e=-3;e<6;e++){const t=Me(n,52+De()*14,0,e*31);t.rotation.y=-ye/2;const i=Bn([15061169,12235941,14604737]),r=4+Math.floor(De()*4);t.box(i,0,r*1.464,0,24.36,r*2.929,9.83),t.box(he,0,r*2.928,0,24.58,.247,10.121);for(let a=0;a<r;a++)for(let s=-3;s<=3;s++){const l=1.485+a*2.93;t.box(5464171,s*3.176,l,4.94,1.724,1.581,.071),t.box(Je,s*3.176,l,5.01,.073,1.593,.091),t.box(16773326,s*3.176,l-.832,5.04,1.915,.139,.18),Math.abs(s)===2&&(t.box(12291670,s*3.176,l-1.169,5.435,2.825,.181,1.289),t.box(14658414,s*3.176,l-.676,6.026,2.811,.87,.112))}t.finish(!1);const o=Me(n,43,0,e*26+5+(e===2?-3:0));o.rotation.y=-ye/2,o.box(Bn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const a of[-4,-1,2,5])Eh(o,a,2.15,3.54,1.388,1.916,8409660);for(const a of[-1,1])o.box(Op,1,4.946,a*1.885,15.07,.182,4.122,a*.416);o.profile(wh,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,ye/2),o.box(Qa,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function va(n,e,t,i){const r=Me(n,e,0,t);r.box(Qa,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const a=(o-i/2)*6+3;r.profile(Qa,[[-3,0],[2.98,2.73],[3,0]],a,7.79,0,14.017),r.box(8558240,a,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,a+2.976,9.195,0,.147,2.329,13.838);for(const s of[-1,1]){const l=7.08*s;r.box(2704981,a,4.753,l,4.912,3.646,.121);for(let c=0;c<9;c++)r.box(5854295,a-2.44+c*.608,4.753,l+.096*s,.061,3.721,.046);for(let c=0;c<6;c++)r.box(6443592,a,2.949+c*.727,l+.09*s,4.998,.055,.061);r.box(10306599,a-2.84,4.051,l,.418,8.325,.478);for(let c=0;c<28;c++)r.box(Bn([12937797,11029801,11356714]),a-2.642+De()*5.24,6.797+De()*.954,l-.048*s,.396,.147,.087)}}for(const o of[-1,1]){const a=(i*3+.09)*o;for(let s=0;s<3;s++){r.box(Gt,a,4.8,s*4.5-4.5,.078,3.612,4.065),r.box(8993575,a,4.131,s*4.5-6.67,.361,8.494,.321);for(let l=0;l<5;l++)r.box(6443592,a+o*.047,4.8,s*4.5-6.1+l*.8,.056,3.641,.052)}for(let s=0;s<4;s++)r.box(7693133,a+o*.063,3.5+s*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function af(n,e,t,i){const r=Me(n,e,0,t);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function cf(n,e,t){const i=Me(n,e,0,t);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(Je,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const a of[1.042,5.693,10.356])i.torus(11311225,0,a,o,2.576,.04,"y");i.torus(qe,0,11.39,o,2.403,.046,"y");for(let a=0;a<12;a++)i.cyl(qe,Math.sin(a*ye/6)*2.403,10.881,o+Math.cos(a*ye/6)*2.401,.026,1.017);i.cyl(qe,2.78,5.789,o,.113,11.81),i.cyl(qe,1.415,11.675,o,.114,2.94,"x")}i.cyl(Ht,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Ce,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Ce,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function my(n){const e=Ye(nr).z,t=Me(n,-18,0,e);t.box(12103586,-5.409,.541,0,4.802,1.442,32),t.box(13878441,-5.435,1.307,0,4.88,.133,32);for(let a=-32;a<32;a++)t.box(a%2?qe:Le,-2.992,1.238,.245+a*.5,.044,.224,.49);t.box(Qa,-14.648,4.59,0,14.02,9.612,34);for(const a of[-1,1]){t.box(Fa,-14.668+a*3.6,10.139,0,7.424,.211,34.613,0,0,-a*.205),t.box(10043175,-7.542,5.303,a*6.163,.384,8.11,.55),t.box(2444377,-7.609,7.507,a*8,.126,2.332,15.36);for(let s=0;s<19;s++)t.box(he,-7.501,7.48,a*(.418+s*.835),.081,2.453,.063);t.box(he,-7.479,7.54,a*8,.075,.085,15.6)}for(let a=-2;a<=2;a++){const s=a*6.669;if(t.box(a===0?2432800:2512248,-7.534,3.434,s,.228,4.144,4.394),t.box(Fa,-7.248,5.5,s,.466,.309,4.829),a!==-1&&a!==0)for(let l=0;l<3;l++)Md(t,-6.26+l*1.223,1.39,s+2.122)}t.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),t.box(Fa,-1.31,5.931,0,.205,.486,33);for(let a=-3;a<=3;a++){const s=a*4.981+2.137+(a===-1?-2.4:a===0?1.68:0);t.box(1394557,-3.328,4.27275,s,.157,3.3985,.17),t.box(1857418,-4.663,5.849,s,6.303,.222,.161,0,0,-.065),t.line(1856384,fe(-3.328,4.296,s),fe(-4.506,5.83,s),.082);for(let l=0;l<6;l++)t.box(l%2?qe:Le,-3.328,1.4735+l*.2,s,.157,.2,.17)}for(const a of[-12,-6,0,6,12])t.box(he,-4.165,5.981,a,.5,.09,1.76),t.box(16777195,-4.165,5.924,a,.429,.061,1.669);const i=new ed(16771519,11,8);i.position.set(-4.165,5.704,0),t.add(i),yt(t,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,ye,"#11518b"),yt(t,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,ye/2,"#144889");const r=ti(.49,.22);for(const a of[-1,1])t.box(qe,r,.533,a*1.2,.137,1.63,.159),t.box(Le,r,.659,a*1.2,.173,.294,.191),t.box(qe,r,-.238,a*1.2,1.02,.064,.16);sr(t,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),t.finish();const o=Me(n,-20.24,1.404,e);return o.box(Ce,0,0,0,1.723,.039,1.903),o.finish(!1),o}function gy(n){fy(n),q_(n),py(n),va(n,-38,41,4),va(n,-10.51,89,1),va(n,-36,-18,5),va(n,-7.5,147,1),af(n,-11,104,30),af(n,-39,51,38),cf(n,-11,119),cf(n,-34,6);const e=my(n),t=Me(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-rt)<7||(t.box(9602939,-24,.743,o,.213,2.018,1.977),t.box(cl,-24,1.727,o,.32,.127,2.02),t.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?tn(t,-23.204,o,12+De()*4,!0):r%3===0&&hn(t,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&tn(t,o<58?-25.63:-5.77,o,10+De()*6,!0)}const i=$n+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const a=-18+r*(3.35+o*2.16);t.box(8486e3,a,.88,i,.164,2.32,.215);for(let s=0;s<5;s++)t.box(s===0?9340282:11775384,a+r*1.08,.008+s*.439,i,2.087,.428,.092);t.box(cl,a+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&hn(t,a,i-.94,1.26)}t.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)t.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);t.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;t.box(cl,-10.6,.752,o,.121,2.06,.121);for(let a=0;a<6;a++)t.box(5268044,-10.6,.028+a*.326,o-1.375,.023,.021,2.75);r%3===1&&tn(t,-13.8,o,10+De()*4,!0),r%4!==0&&hn(t,-11.33,o,1.1+De()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;tn(t,o,-82-r*1.61,8.9+De()*4.2,!0),hn(t,o*.87,-78-r*1.84,1.26)}t.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)t.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=Ye(r,!0,-3.65);t.cyl(5661540,o.x,3.296,o.z,.073,7.1),t.line(Ce,fe(o.x,6.81,o.z),fe(o.x+1.21,7.44,o.z),.061),t.box(he,o.x+1.45,7.451,o.z,.824,.138,.291),t.box(Je,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=Ye(r,!0,-6).x;r<79&&r!==22&&hn(t,o,r,1.092)}return t.finish(),r=>{e.visible=r.door>.85,e.position.z=Ye(r.car).z}}const xy=556708,ll=1088193,rn=1394535,vr=15897369;function Bp(n="H43"){const e=new or,t=[],i=[],r=Wo(e,xt,!1,t);e.box(xy,0,2.86,0,2.77,1.67,9.83),e.box(rn,0,2.074,0,2.9,.14,9.94),e.box(Je,0,3.34,0,2.8,.21,9.86),e.box(ll,0,3.7,0,2.96,.14,10),e.box(Qi,0,3.91,0,1.6,.31,9.94);const o=new Pr(1,.29,1,4,1).rotateY(ye/4).toNonIndexed();o.computeVertexNormals();for(const s of[-1,1]){e.part(o,ll,0,1.635,s*2.46,1.96,.862,3.44),e.box(he,0,1.252,s*2.46,.86,.18,1.57),e.box(Qi,s*1.096,3.906,0,.716,.11,9.93,0,0,-s*.346),e.box(Ce,s*1.255,1.452,0,.102,.115,10.94);for(let l=-4;l<=4;l++){const c=l*1.211;e.box(ll,s*1.408,2.877,c,.111,1.587,.082),l%2===0&&e.line(rn,fe(s*1.36,2.03,c),fe(s*1.27,1.37,c),.064)}for(const l of[-1,1])e.line(rn,fe(s*1.17,2.26,l*4.89),fe(s*1.17,1.4,l*5.46),.077),e.cyl(qe,s*1.29,1.911,l*5.45,.034,1.25);e.cyl(qe,0,2.49,s*5.45,.034,2.58,"x"),yt(e,n,s*1.409,2.724,-1.815,.98,.46,s*ye/2,"#124360");for(let l=0;l<3;l++)e.box(Je,s*1.399,2.71-l*.102,-4.225,.021,.045,.712-l*.145);pc(e,s,i),e.cyl(Ce,s*.345,2.9,-5.209,.033,3.17),e.line(Ce,fe(s*.345,4.475,-5.209),fe(s*.345,4.087,-4.88),.034)}for(let s=0;s<10;s++)e.cyl(Ce,0,1.56+s*.3,-5.209,.03,.7,"x");const a=[0,1].map(s=>{const l=hc(s);e.box(rn,0,4.105,l,1.48,.103,1.916),e.box(Le,0,4.161,l,1.25,.024,1.74);for(const d of[-1,1])e.box(he,d*.708,4.123,l-Math.sign(l)*1.01,.05,.064,4.032);const c=Me(e,0,4.24,l);c.box(vr,0,0,0,1.535,.108,1.973);for(const d of[-.826,0,.826])c.box(qe,0,.066,d,1.472,.057,.068);for(const d of[-1,1])yt(e,String(s+1),d*1.401,2.855,Math.sign(l)*3.025,.433,.433,d*ye/2,"#ffbf25","#14364c");return yt(c,String(s+1),0,.062,Math.sign(l)*.427,.49,.51,0,"#ffca30","#1a3644").rotation.set(-ye/2,0,ye/2,"XYZ"),c.finish()});return{m:e.finish(),wheels:r,handwheels:i,link:t[0],lids:a}}function vy(n,e){const t=Ye(Fo,"grain"),i=Me(n,t.x,0,t.z);i.box(12103319,-8.3,-.248,0,13.09,.379,32);for(let a=-1;a<=1;a++){const s=a*8.14,l=-10.32;i.cyl(9799800,l,.464,s,3.92,1.044,"y",24),i.cyl(15588023,l,8.73,s,3.67,15.56,"y",24),i.cyl(vr,l,12.79,s,3.706,2.22,"y",24),i.cyl(rn,l,16.52,s,3.79,.287,"y",24),i.cyl(Qi,l,17.44,s,3.79,1.61,"y",24,.14),i.cyl(he,l,18.431,s,.508,.413);for(const c of[1.43,5.36,9.29,15.74])i.torus(Ce,l,c,s,3.677,.048,"y");yt(i,"M 0"+(a+2),l+3.75,12.8,s,2.6,1.16,ye/2,"#f29319","#173e5b");for(const c of[-1,1]){const h=s+c*.365;i.cyl(Ce,l+3.917,8.829,h,.038,16.75),i.line(Ce,fe(l+3.917,17.19,h),fe(l,18.64,h),.039)}for(let c=0;c<43;c++)i.cyl(Ce,l+3.917,c*.382+.79,s,.024,.81,"z")}i.box(rn,-10.32,18.929,0,1.851,.51,19.1),i.box(Ce,-10.32,19.38,0,.81,.46,19.02);for(const a of[-1,1]){for(const s of[19.68,20.12])i.box(qe,-10.32+a*.87,s,0,.061,.059,19.13);for(let s=-6;s<=6;s++)i.box(qe,-10.32+a*.87,19.637,s*1.55,.058,1.064,.058)}i.box(14726770,-4.818,9.706,9.24,2.904,19.602,4.2),i.box(vr,-4.818,19.91,9.24,4.266,3.624,5.017),i.box(rn,-4.818,21.83,9.24,4.691,.28,5.342),i.box(Gt,-2.655,20.374,9.24,.098,1.484,4.472),i.box(rn,-8,19.064,9.24,4.71,.796,1.409);for(let a=0;a<6;a++)i.box(Gt,-3.338,2.01+a*2.736,9.24,.092,1.201,1.816);for(const a of[-2.318,2.318]){for(const s of[-5.67,-3.34])i.box(Ce,s,.206,a,.728,.58,.792),i.box(rn,s,5.34,a,.263,9.846,.288);i.box(rn,-2.382,7.61,a,7.69,.38,.28),i.line(rn,fe(-3.34,5.15,a),fe(-.49,7.61,a),.132),i.line(rn,fe(-5.67,6.01,a),fe(-3.34,3.79,a),.113),i.line(rn,fe(-5.67,3.79,a),fe(-3.34,6.01,a),.113),i.box(vr,-2.34,9.97,a,7.824,.327,.216);for(let s=-4;s<=1;s++)i.line(Je,fe(s-1,7.79,a),fe(s,9.929,a),.067)}i.box(rn,-2.358,10.23,0,8.054,.247,5.21),i.box(rn,1.303,8.834,0,.211,2.285,4.985),yt(i,"M · MAGTÁR",1.427,8.867,0,4.747,1.66,ye/2,"#164667"),i.line(Ce,fe(-4.77,15.53,7.64),fe(-.015,10.24,0),.311),i.box(vr,0,8.629,0,2.062,2.86,2.066),i.cyl(vr,0,6.674,0,.512,1.124,"y",12,1.994),i.cyl(Ce,0,5.964,0,.48,.843);const r=Me(i,0,0,0);r.cyl(he,0,5.526,0,.383,1.115);for(let a=0;a<5;a++)r.cyl(Ce,0,5.029+a*.142,0,.414,.048);r.cyl(qe,0,5.004,0,.462,.129),r.finish();const o=Me(i);o.cyl(15970875,0,4.42,0,.185,.517,"y",9,1.22);for(let a=0;a<11;a++)o.stone(16768642,.239*Math.cos(a*2.2),4.234+.034*a,.239*Math.sin(a*2.2),.053,.061,.054);o.finish(),i.box(vr,-4.99,1.452,-5.584,3.285,3.046,4.746),i.box(Gt,-3.32,1.87,-5.584,.125,1.352,4.37);for(let a=-2;a<=2;a++)i.box(Je,-3.23,1.872,-5.584+a*.898,.086,1.428,.059);i.box(rn,-4.957,3.042,-5.584,3.817,.235,5.214),i.box(rn,-3.182,.532,-1.132,.424,1.179,.71),i.box(Ce,-3.182,1.171,-1.132,.53,.149,.847),Fn(i,-3.872,-.047,-1.18,!0).rotation.y=ye/2,i.box(he,-3.46,1.344,-10.3,.107,3.104,.11),sr(i,"M",-3.46,2.698,-10.3,.91,.91),i.box(11051669,-9,-.237,17.997,29,.205,5.16);for(let a=0;a<15;a++){const s=-22+a*1.94;i.box(9472889,s,.58,20.8,1.886,1.66,.112),i.box(11973796,s-.97,.685,20.8,.132,1.907,.165),a%2===1&&tn(i,s,23.2,9.1+a%5*1.33,!0),hn(i,s,19.877,.8+a%4*.18)}for(let a=0;a<12;a++){const s=-46+2.35*a;hn(i,a<5?2.91:4.64,s,.91+.265*(a%3)),a<6&&a%2===1&&tn(i,2.92,s,10.3+a*.72,!0)}for(let a=0;a<7;a++)hn(i,-7.3,-19.4-a*1.65,1.12);for(const a of[-14,14])i.cyl(he,-5.14,3.862,a,.092,8.16),i.line(he,fe(-5.14,7.826,a),fe(-3.06,8.409,a),.064),i.box(Ce,-2.858,8.402,a,1.27,.176,.508),i.box(Je,-2.854,8.306,a,1.085,.066,.429);return i.finish(),a=>{const s=pp(a);r.position.y=-s.spout*.34,o.visible=s.flow,o.rotation.y=a.timer*9,e.lids.forEach((l,c)=>{const h=hc(c);l.position.z=h-(c===a.bays?Math.sign(h)*2.011*s.lid:0)})}}function _y(){const n=new or,e=[],t=Wo(n,Fi,!0,e),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(Je,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Ce,0,3.72,0,3.08,.21,13.37),n.box(he,0,3.883,0,2.48,.17,12.54),n.box(Le,0,3.998,0,1.85,.19,4.43);for(let s=-10;s<=10;s++)n.box(Ce,0,4.119,s*.208,1.82,.073,.065);const a=[];for(const s of[-1,1]){const l=s*6.641;n.box(o,0,2.54,l,2.989,1.98,.087),n.box(r,0,2.969,l+s*.058,2.756,1.005,.092),n.box(r,0,3.535,l+s*.1,3.07,.094,.28),yt(n,"V 43",0,2.069,l+s*.052,.939,.354,s>0?0:ye,"#173a60");const c=[];for(const h of[-1,1]){n.box(Gt,h*.671,2.97,l+s*.112,1.232,.809,.044),n.line(Le,fe(h*.253,2.591,l+s*.14),fe(h*.971,3.095,l+s*.14),.022);const d=h*1.521;n.box(r,d,3,s*5.85,.031,1,1.22),n.box(Gt,h*1.546,3,s*5.85,.029,.846,1.075),n.box(r,d,2.592,s*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,s*4.592,.042,1.966,.872),n.box(Gt,h*1.585,3,s*4.592,.04,.796,.66);for(const u of[-.54,.54])n.cyl(Ce,h*1.59,1.82,s*4.592+u,.024,1.57);for(const u of[.6,.905,1.21])n.box(Ce,1.41*h,u,s*4.592,.249,.068,.82)}for(const[h,d]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(he,h,d,l+s*.083,.19,.25,"z",12);const u=new Mn,f=new St(new Nr(.138,12),u);f.position.set(h,d,l+s*.219),f.rotation.y=s>0?0:ye,n.add(f),c.push(u)}a.push(c);for(let h=-3;h<=3;h++){n.box(he,1.527*s,3,h*1.095,.042,.946,.945);for(let d=0;d<7;d++)n.box(Ce,1.564*s,2.613+d*.123,h*1.095,.051,.053,.9)}yt(n,"V 43",s*1.544,1.815,0,1.17,.423,s*ye/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,s*.713,4.122,h,.088,.341);for(let d=0;d<4;d++)n.cyl(6566176,s*.713,4+d*.078,h,.139,.037)}n.box(he,0,4.317,s*3.96,1.872,.094,2.039)}for(const s of[-1,1]){const l=s*.558;for(const c of[-1,1]){const h=fe(l,5.05,3.96+c*1.497);n.line(Mt,fe(l,4.367,3.96+c*.443),h,.055),n.line(Mt,h,fe(l,5.66,3.96+c*.132),.048),n.cyl(Mt,0,5.05,3.96+c*1.497,.056,1.217,"x"),n.line(he,fe(l,4.39,-3.96+c*.309),fe(l,4.48,-3.96-c*1.37),.053)}n.line(Ce,fe(s*.96,5.727,3.96),fe(s*1.2,5.54,3.96),.037)}return n.box(he,0,5.717,3.96,1.984,.1,.29),n.box(Le,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:t,link:e[0],back:n.getObjectByName("Hood coupling"),lights(s){a.forEach((l,c)=>l.forEach((h,d)=>h.color.setHex(c===1===s?16774583:d===2?3487289:15868177)))}}}function Th(n,e,t,i,r){const o=Me(n,e,t,i);for(let a=0;a<5;a++)for(let s=0;s<5;s++){const l=(a-2)*.405,c=.196+s*.378;if(r){const h=8.6+(a*3+s*2)%5*.145;o.cyl([9521190,11295018,8470564][(a+s)%3],l,c,0,.202,h,"z",10);for(const d of[-1,1])o.cyl(15251321,l,c,d*h/2,.172,.011,"z",10),o.cyl(13207891,l,c,d*(h/2+.009),.088,.011,"z",10)}else o.box((a+s)%2?14259527:16104307,l,c,0,.393,.361,8.8)}for(const a of[-3.24,3.24])o.box(he,0,.963,a,2.071,1.971,.092),o.box(Ce,0,1.965,a,.481,.06,.174);return o.finish()}function zp(n="G32"){const e=new or,t=[],i=[],r=Wo(e,xt,!1,t);e.box(9983530,0,1.338,0,2.744,.114,11.22);for(const o of[-1,1]){e.box(Ht,0,2.139,o*5.521,2.756,1.621,.171);for(let a=-2;a<=2;a++)e.box(he,a*.574,2.144,o*5.622,.106,1.62,.082);e.box(Ht,o*1.378,1.339,0,.09,.328,11.21);for(const a of[-4.15,-2.13,0,2.13,4.15])e.box(Ht,o*1.303,2.041,a,.137,2.313,.159),e.box(qe,o*1.303,3.185,a,.143,.11,.165);yt(e,n,o*1.456,1.29,3.052,1.272,.412,o*ye/2,"#123e35"),pc(e,o,i)}return{m:e.finish(),wheels:r,link:t[0],back:t[1],handwheels:i,logs:Th(e,0,1.414,0,!0),boards:Th(e,0,1.414,0,!1)}}function yy(n,e){const t=Ye(Li),i=Me(n,t.x,0,t.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){h<0&&i.box(o,-4.84,6.62,h,4.305,.374,.488);for(const d of[h<0?-6.75:-3.32,6.51]){i.box(10328201,d,.189,h,.79,.712,.849),i.box(o,d,3.447,h,.403,5.815,.458);for(const u of[-1,1])i.line(o,fe(d,5.103,h),fe(d,6.44,h+u*1.74),.114)}i.box(o,1.56,6.62,h,10.42,.374,.488);for(let d=0;d<4;d++)i.box(d%2?Le:qe,6.51,.66+d*.241,h,.431,.241,.502);yt(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?ye:0,"#13554c")}for(const h of[-3.32,6.51])i.box(o,h,6.407,0,.509,.359,22.72),i.box(Ce,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(he,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,10.21])Th(i,4.402,-.069,h,!1);Fn(i,5.94,-.09,6.23,!0).rotation.y=ye;const a=Me(i);for(const h of[-.624,.624])a.box(r,1.58,7.084,h,10.45,.71,.339);for(const h of[-3.32,6.51]){a.box(he,h,6.88,0,.54,.36,2.33);for(const d of[-.87,.87])a.cyl(Ce,h,6.865,d,.183,.694,"x")}a.box(r,5.98,5.915,0,1.31,1.96,1.621),a.box(Gt,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])a.box(r,5.329,6.041,h,.082,1.28,.079);const s=Me(a);s.box(he,0,7.554,0,1.731,.282,1.958),s.cyl(r,0,7.967,0,.431,1.572,"z");const l=Me(s,0,7.43);for(const h of[-.508,.508])l.cyl(Le,h,-.5,0,.029,1);const c=Me(s);c.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let d=0;d<7;d++)c.box(d%2?qe:Le,(d-3)*.184,-.17,h,.184,.192,.216);for(const h of[l,c,s,a,i])h.finish();return h=>{const d=h.phase==="processing",u=ut(h),f=d?Math.max(0,15-h.timer*.6):u?h.millTime:0,m=(C,T)=>{const L=Ue((f-C)/T,0,1);return L*L*(3-2*L)},x=(h.tail-Li)*m(0,1.8)*(1-m(6,3.6));a.position.z=x;const g=m(3.4,2.5),p=m(6,3.6),v=m(9.7,3.3),M=1.414+2.15*g-3.32*v;c.position.y=M+2.26+2.08*(1-m(1.8,1.6)+m(13,2)),l.scale.y=7.43-c.position.y,s.position.x=4.31*p,e.logs.visible=u&&!d,e.boards.visible=!e.logs.visible,(e.logs.visible?e.logs:e.boards).position.set(s.position.x,M,f>0?x+Li-h.tail:0)}}function by(n){const e=new cp({canvas:n,antialias:!0,powerPreference:"high-performance"}),t=new Gf,i=new An(41,1,.092,390),r=new pi,o=new pi,a=new cc([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([F,J])=>new Ae(F,J))),s=new Fs(a,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),l=new Mn({color:1256242}),c=new Mn({color:16763441}),h=new St(s,l);h.scale.set(1.23,1.11,.85),h.position.y=-.048,o.add(h,new St(s,[c,l]));const d=new St(new Zh(.349,.392,32),c);d.rotation.x=-Math.PI/2,d.position.y=.028,r.add(o,d),t.add(r);const u=window.matchMedia("(prefers-reduced-motion: reduce)");function f(F){r.visible=!!F,F&&(r.position.set(F.x,0,F.z),o.position.y=.474+(u.matches?0:.119*Math.sin(performance.now()*.004)),o.rotation.y=Math.atan2(i.position.x-F.x,i.position.z-F.z))}const m=Rp(t,e),x=Ip(),g=Lp(x.m),p=Up(),v=Np(),M=Bp(),_=vy(t,M);t.add(M.m);const C=zp(),T=_y(),L=yy(t,C);t.add(C.m,T.m);const k=J_(t);io(v.m,go,"three",3.75);const S=x.hose.clone();S.position.z=xt/2,p.m.add(S),t.add(x.m,p.m,v.m),K_(t);const y=Z_(t),P=j_(t),N=sy(t),Y=X_(t),ie=gy(t),te=uy(t),ne=()=>{const F=innerWidth,J=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(F*J)))),e.setSize(F,J,!1),i.aspect=F/J,i.updateProjectionMatrix()};ne(),window.addEventListener("resize",ne);let se=0,$;function X(F){const J=zs(F);io(x.m,F.s,J,2.93);const q=kt(F)?M:It(F)?v:p,me=It(F)?p:v,de=dd(F);if(io(q.m,F.car,de,3.75),M.m.visible=kt(F),p.m.visible=!kt(F),v.m.visible=!Ii(F)&&!kt(F),C.m.visible=Ii(F),T.m.visible=dp(F),Ii(F)&&(io(C.m,F.tail,mh(F),3.75),ts(C,F.tail,mh(F)),C.handwheels.forEach(_e=>_e.rotation.x=F.tailBrake?0:7.78),C.link.position.x=F.paired?.14:0),T.m.visible){const _e=Xa(F);io(T.m,F.electric,_e,4.04),ts(T,F.electric,_e),T.lights(f_(F)),T.link.rotation.x=ga(F)&&!mi(F)?-Math.PI/2:0,T.back.position.x=ga(F)&&mi(F)?.14:0,C.back.rotation.x=ga(F)&&mi(F)?-Math.PI/2:0}L(F),_(F),io(me.m,go,"three",3.75),ts(x,F.s,J),ts(q,F.car,de),ts(me,go,"three");const V=$!==F.job||F.elapsed<=0||F.elapsed<se?1:F.elapsed-se;$=F.job,se=F.elapsed;const Q=(_e,I,pe)=>_e+ii.clamp(I-_e,-V*pe,V*pe);if(x.link.rotation.x=Q(x.link.rotation.x,F.coupled?-Math.PI/2:0,5),x.hose.visible=F.coupled,p.tail.rotation.x=Q(p.tail.rotation.x,F.joined||F.paired?-Math.PI/2:0,5),me.link.position.x=F.joined?.14:0,S.visible=F.joined||F.paired,q.link.position.x=F.coupled||ga(F)&&!mi(F)?.14:0,me.handwheels.forEach(_e=>_e.rotation.x=0),q.handwheels.forEach(_e=>_e.rotation.x=Q(_e.rotation.x,F.handbrake?0:7.78,14)),p.door.position.z=-3.13*F.door,x.lights(F.battery),g.update(F),N(F),y(F),P(F),ie(F),te(F),Y(F),rr(F)){const _e=Fr(F),I=Ye(_e.z,_e.path);m(I.x,I.z);return}const ue=Kt(F)?T.m:si(F)&&F.phase==="done"?x.m:(F.phase==="done"||F.phase==="transfer")&&F.job!=="shed"?q.m:x.m;m(ue.position.x,ue.position.z)}function le(F,J,q){x.doors.forEach((me,de)=>{const V=de===0?-1:1,Q=F===V?J:0,ue=ii.smoothstep(q*V,1.08,1.35);x.panes[de].position.y=3.201-ue*1.14,me.position.set(-V*Math.min(1,Q*6)*.157,0,-1.11*Q)})}return{scene:t,renderer:e,camera:i,loco:x.m,car:p.m,hopper:M.m,tank:v.m,flat:C.m,electric:T.m,worker:k,waypoint:f,controls:g,update:X,cabDoor:le}}function gi(n,e){const t=Ye(n,e);return{x:222+t.z*1.02,y:106-t.x*(t.x>0?3.65:2.48)}}function ci(n,e,t){let i="";for(let r=e;r<=t;r++){const{x:o,y:a}=gi(r,n);i+=(r===e?"M":"L")+o.toFixed(1)+" "+a.toFixed(1)}return i}const My=n=>n==="main"||n==="relief"?269:n==="loop"?126:n==="three"?137:n==="oil"?zn+15:n==="grain"?ys:n?_s:190,Sy=ci(!1,-97,190)+ci("one",-210,268)+ci("two",-210,268)+ci("main",-210,266)+ci("loop",-70,120)+ci("three",Yt,16)+ci(!0,0,_s)+ci("oil",on,zn+15)+ci("grain",nn,ys),hl=gi(In,!1),lf=gi(rt,!1).x;function _a(n,e,t,i,r=!1){const{x:o,y:a}=gi(n,e);return`<path d="M${o-12} ${a+i*12}h24" stroke="#b57929" stroke-width="5"/><text x="${r?o+25:o}" y="${a+i*(r?12:25)+4}">${t}</text>`}const wy=_a(nr,!0,"W",1)+_a(Li,!0,"F",-1)+_a(zn,"oil","L",1)+_a(Fo,"grain","M",-1);function ro(n,e,t,i){const{x:r,y:o}=gi(n,e),a=gi(n-1,e),s=gi(n+1,e);if(r<-12||r>512)return"";const l=Math.atan2(s.y-a.y,s.x-a.x)*180/Math.PI,c=i*1.02-.7;return`<rect fill="${t}" transform="translate(${r} ${o}) rotate(${l})" x="${-c/2}" y="-5.5" width="${c}" height="11" rx="2"/>`}function Hp(n){const e=zs(n),t=Kt(n)||n.phase==="dispatch"||si(n)&&n.phase==="done"||ut(n)&&n.phase==="request"?Xa(n):e,i=Fr(n),r=t==="main"||t==="relief"?-210:t==="loop"?-78:-97,o=It(n),a=kt(n),s="#803d21",l="#ca8417";return`<svg style="font-size:13px" viewBox="0 0 510 232" role="img" aria-label="Tracks 1 and 2 flank the island. Freight tracks 3 and 4 connect at both ends. Shed left, works below. Current route in green." text-anchor="middle">
 <path d="M${lf} 15V181" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <rect x="205" y="33" width="77" height="15" rx="3" fill="#dec89f"/>
 <text x="244" y="45">Island</text>
 <g stroke="#948670" stroke-width="3.6" fill="none">
   <path d="${Sy}"/>
   <path stroke="#116458" d="${ci(t,r,My(t))}"/>
   <rect x="${hl.x-14}" y="${hl.y-9}" width="28" height="18" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="175" y="13">← 1</text><text x="171" y="51">2 →</text>
 <text x="321" y="75">Track 3</text><text x="369" y="101">Track 4</text>
 <text x="${hl.x}" y="131">Shed</text><text x="169" y="143">Neck</text>
 <text x="201" y="127">J3</text><text x="222" y="127">J</text>
 <text x="${lf+23}" y="13">Road</text><text x="${gi(on,!0).x}" y="138">I1</text><text x="${gi(nn,!0).x}" y="173">I2</text>
 <text x="${gi(yf,!0).x+20}" y="165">Storage</text>
 ${i?ro(i.z,i.path,"#177898",35):""}
 ${wy}
 ${ro(n.s,e,"#bc3725",bn)}
 ${ro(n.car,dd(n),a?"#1686aa":o?l:s,xt)}
 ${Ii(n)?ro(n.tail,mh(n),l,xt):a?"":ro(go,"three",o?s:l,xt)}
 ${dp(n)?ro(n.electric,Xa(n),"#163b81",Fi):""}
 </svg>`}function Ey(n,e,t,i=!0){var S;const r=n.phase,o=ft(n),a=gt(n),s=It(n),l=kt(n),c=ps(n),h={processing:"Loading B17 and G32",bypass:"Setting the works lead",clearLoop:"Move the diesel past W signal",runround:n.timer<33?"Electric running around on 4":"Electric changing ends",arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:Xn(n)?n.exchangeDone?"Return freight leaving on 2":"Electric backing onto G32":n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:qn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",clearI2:Qo(n)?"Set I2 for the elevator":"Pull H43 clear of I2",hatch:"Align hatch "+(n.bays+1)+" at elevator M",filling:"Loading hatch "+(n.bays+1),stow:Xn(n)?"Leave room beyond G32":l?"Leave H43 on track 3":"Leave both wagons on track 3",dispatch:Xn(n)?"Call for the run-around":"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:l?"Setting I2 for M":"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 4",request:l?"Collect H43 beyond I2":ut(n)?"Receive B17 and G32 on 3":ki(n)?"Collect B17 and G32":s?"Track 4 → Oil depot L":a?"Shed → Track 4":o?"Warehouse W → Track 3":"Track 4 → Warehouse W",approach:ks(n)?n.coupled?"Release "+c+"’s handbrake":"Couple "+c:"Approach "+c,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Ui(n)?"Stop clear of the road":o||ut(n)?"Pull clear of J3":"Pull clear of the points",setting:s||ut(n)?"Setting the works lead":o?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:s||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":qn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Pull clear of the pump":a?"Return to the shed":o?"Pull the diesel clear of J3":"Pull clear of the platform",done:Xn(n)?"B17 and G32 departed on 2":l?"H43 departed · 32 t of wheat":ut(n)?"G32 at F · B17 at W":ki(n)?"Electric freight departed":s?"T21 empty at depot L":a?"Diesel secured in the shed":o?"B17 and T21 on track 3":"B17 delivered to warehouse W"},d=r==="spot"&&!s&&!n.paired&&!nt(n),u=r==="spot"&&(n.heldRoad||Hs(n))&&!Ka(n),f=r==="returnGate"&&e.seated&&n.s>xo+4,m=f||!nt(n)&&(r==="shove"||d||u);let x=kr(n)&&!d?"Reopen the road":h[r];f&&(x="Draw up short of the gate"),u&&(!nt(n)||!n.heldRoad)&&(x="Move clear of the works gate");const g=Do(n);g&&nt(n)&&(x={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[g]);const p=(y,P,N)=>({objective:x,key:y,hint:P,metres:N});if(e.busy)return p("",e.isFlagman?n.signalling?"Boarding step":"Stepping down":e.seated?"Boarding":"Climbing down");if(t!=null&&t.changingSide)return p("","Walking around the train");if(n.gateMotion){const y=n.gateMotion>0;x=(y?"Opening ":"Closing ")+(a?"shed doors":"works gate");const P=a?n.shedDoors:n.worksGate;return p("",Math.round(100*(y?P:1-P))+"%")}if(n.overrun&&e.seated)return x=n.incident,n.v!==0?n.overrun.direction===n.dir?p("","Emergency braking"):p("Space","Brake once clear"):n.overrun.direction===n.dir?p("KeyX","Reverse to clear the limit"):p("KeyW","Move back clear");if(r==="processing")return x=n.timer<15?"Unloading B17 at W":"Loading the return freight",p("KeyC",(e.outside?"Cab view":"Watch loading")+" · "+Math.ceil(ph-n.timer)+" s");if(r==="bypass")return p("","Wait for J3 and J");if(Kt(n)){if(rr(n))return x="Waiting for passenger train",p("KeyC",e.outside?"Cab view":"Follow passenger train");const y=Ni(n);if(t!=null&&t.manual&&!y)return p("KeyT","Return to driver");if(!y)return p("KeyC",e.outside?"Cab view":"Follow electric");if(x={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to "+(mi(n)?"G32":c),release:"Release "+c+"’s handbrake"}[y],t&&!t.clearsDeparture(n)&&!n.signalling)return p("KeyT","Step off the departing train");if(e.seated)return t!=null&&t.auto?p("","Flagman at work"):p("KeyK","Send flagman · T to take over")}if(r==="throw")return p("","Wait for the horizontal bar");if(r==="filling"){const y=pp(n);return x="Hatch "+(n.bays+1)+" · "+y.tonnes.toFixed(1)+" / "+2*fp+" t",p("KeyC",e.outside?"Cab view":"Watch the spout")}if(r==="transfer"){const{time:y,tonnes:P}=gp(n);return x=y<3?"Connecting the hose":y>=15?"Stowing the hose":"Oil received · "+P.toFixed(1)+" / "+Ph+" t",p("KeyC",e.outside?"Cab view":"Watch the pump")}if(r==="done")return p("KeyO",a?"Shed record":o?"Departure record":"Delivery record");if(r==="protect"&&!un(n)||r==="setting")return p("",r==="protect"?"Wait for crossing green":"Wait for the signal");const v=m?null:e.workHere(n);if(t!=null&&t.returning&&e.seated)return p("",t.walking?"Flagman walking to the step":"Flagman boarding");if(t!=null&&t.auto)return p("","Flagman at work");if(n.signalling){if(nt(n)&&v)return p("KeyE",v==="points"?"Step down at "+(l?"I2":"I1"):Ui(n)?"Step down at the crossing":"Step down to work");if(!i)return p("KeyT","Return to driver");if(!Un(n)){if(r==="cold"||r==="shutdown"||n.parked)return p("KeyT","Return to driver");if(r==="hatch"&&qa(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(nt(n)&&(r==="request"||r==="dispatch"||r==="neck"||r==="draw"&&Qo(n)))return p("KeyR","Call station");if(nt(n)&&Pa(n)!==n.dir)return p("KeyX","Change direction");const N=(S=Io(n))==null?void 0:S.gap;return n.v&&(Qo(n)||v||N!==void 0&&N<=xh(n))?p("Space","Signal stop",N):N!==void 0&&La(n)==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",N):!n.power&&!n.v?p("KeyW","Signal approach",N):p("KeyT","Return to driver",N)}const y=Math.max(0,qt(n)-n.s);if(x=r==="fetch"?"Flagman · G32":"Flagman · T21",qn(n)&&nt(n))return p("KeyE","Step down to couple",0);if(n.flag==="stop"&&!nt(n))return p("","Stopping",y);const P=La(n);return P==="stop"?p("Space","Signal stop",y):P==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",y):n.flag==="stop"?p("KeyW","Signal approach",y):p("",n.flag==="slow"?"Watch the buffer gap":r==="fetch"?"Approaching G32":"Approaching T21",y)}if(!e.seated){if(e.outside)return p("KeyC","Return to first person");if(e.isFlagman&&!v){if(e.nearestStep(n))return p("KeyG","Board corner step");if(!nt(n)||r==="request"||r==="dispatch")return p("KeyT","Return to driver")}const y=e.destinationNow(n);if(y==="path"||y==="bend")return x=y==="bend"?"Follow the curve":o?"Walk to the crossing path":"Walk back across the road",p("KeyQ","Face the path",e.distance(y,n));const P={step:"corner step",points:l?"I2 lever":"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:r==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:Kt(n)?"electric coupling":"diesel coupling"};if(!e.near(y,n))return x="Walk to the "+P[y],p("KeyQ","Face "+P[y],e.distance(y,n));const N={step:"Board corner step",points:l?"Set I2 for M":"Set I1 for L",couple:"Couple "+(mi(n)?"G32":c)+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:Kt(n)?"Uncouple the electric":"Uncouple the diesel",join:r==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:r==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return p("KeyE",N[y])}if(Ui(n)&&kr(n)&&nt(n))return p("KeyT","Work from the last wagon");if(r==="fetch"&&qn(n)&&nt(n))return p("KeyK","Send flagman to G32");if(g&&nt(n))return p("KeyE","Climb down");if(r==="cold"){if(!n.battery)return p("KeyY","Connect battery");if(n.starter)return p("","Cranking");if(!n.running)return p("KeyY","Start diesel");if(n.air<1)return p("","Building air · "+Math.floor(n.air*100)+"%")}if(r==="shutdown")return n.parked?p("KeyY",n.running?"Stop diesel":"Isolate battery"):p("KeyP","Set engine handbrake");if(n.parked)return p("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!nt(n))return p("Space","Set at least 50% brake");if(r==="hatch"&&qa(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(r==="neck"&&nt(n))return p("KeyR","Request the neck");if(r==="dispatch")return p("KeyR",Xn(n)?"Clear the electric via 4":"Call electric locomotive");if(r==="request")return p("KeyR",ut(n)?"Admit inbound freight":o?"Request "+c+" release":"Radio for track 4");const M=Un(n)&&La(n)==="stop",_=Math.abs(n.s-qt(n)),C=n.v*(qt(n)-n.s)>0,T=r==="approach"||Un(n),L=C&&_<=xh(n)+Math.abs(n.v)*.46&&(!T||Math.abs(n.v)*3.6>3);if(!nt(n)&&(!m&&Qo(n)||v||M||L||m&&(_<1||n.v!==0&&(n.s-qt(n))*n.v>0)))return p(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-qt(n)));if(v==="points"&&t&&nt(n))return p("KeyT","Work "+(l?"I2":"I1")+" as flagman");if(v)return p("KeyE","Climb down");if(Qo(n)&&r==="draw")return p("KeyR",o?"Request track 3":s||ut(n)?"Request works lead":"Request route to W");const k=Math.abs(n.s-qt(n));if(Pa(n)!==n.dir)return nt(n)?p("KeyX",Pa(n)===1?"Select reverse":"Select forward",k):p("Space","Stop to change direction",k);if(!n.power&&!n.v)return p("KeyW",n.dir===1?"Reverse slowly":"Apply power",k);if(n.brake===1)return p("","Braking",k);if(Math.abs(n.v)*3.6>gh(n)+.3&&n.brake<.5)return p("BracketRight","Ease down",k);if(r==="withdraw"&&!o&&!a&&k>16&&n.power===1)return p("","Pull clear",k);if(r==="approach"&&!ks(n)&&k<16)return p("","Close the buffer gap",k);if((r==="stage"||r==="withdraw"&&a)&&k<4)return p("","Watch the buffers",k);if(r==="hatch"&&k<10)return p("","Creep to the spout",k);if(s&&r==="pump"&&k<4)return p("","Watch the pump",k);if((s||n.paired)&&r==="spot"&&k<3)return p("","Stop clear of the road",k);if(r==="spot"&&k<3)return p("","Watch the door mark",k);if(n.power<3&&k>16&&Math.abs(n.v)*3.6<10&&!n.brake)return p("KeyW","Increase power",k);if(Un(n)&&k>11&&!e.external){if(!e.rear)return p("KeyF","Look back for flags",k);const y=(t==null?void 0:t.person.corner.side)??1;if(e.stance!==y*2)return p(y>0?"LeftWindow":"RightWindow","Lean out for flags",k)}return Un(n)&&k<=11?p("","Watch the buffer gap",k):!e.external&&Math.abs(e.stance)<2&&n.dir===1&&n.coupled?p("KeyC","View leading wagon",k):!e.external&&e.rear!==(n.dir===1)?p("KeyF",e.rear?"Look ahead":"Look back",k):p("",r==="pump"?"Approaching pump L":r==="spot"?"Approaching the platform":r==="withdraw"?"Withdrawing":r==="assemble"?"Approaching T21":r==="fetch"?"Approaching G32":r==="mill"?"Approaching the crane":"Watch the clearance",k)}function Ty(n){const e=ft(n),t=kt(n)?[["Couple H43 on the storage track and release its handbrake",["request","approach"]],["Pull clear of I2 and set the lever for M",["clearI2","throw"]],["Stop under the spout. Radio to fill hatch 1",n.bays===0?["hatch","filling"]:[]],["Advance 5.5 m. Stop and radio to fill hatch 2",n.bays===1?["hatch","filling"]:[]],["Draw up to the gate. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Cross, close the gate and release traffic",n.heldRoad?["draw"]:[]],["Pull clear of J3 and request track 3",n.heldRoad?[]:["draw","setting"]],["Secure H43 between T3 and the road, then detach",["stow"]],["Withdraw clear of J3 and call for pickup",["withdraw","dispatch"]],["Couple the electric and release H43",["departure"]]]:ut(n)?[["Radio for the electric freight on track 3",["request"]],["Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||Hs(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:ki(n)?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Couple the electric and release B17",["departure"]]]:It(n)?[["Request track 4 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:gt(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 4, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:e?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]];n.job==="roundtrip"&&(n.returning?(t.splice(-4,4,["Leave B17 and G32 at the T3 end, with room for the electric beyond G32",["stow"]],["Withdraw clear of J3 and wait for the works lead",["withdraw","bypass"]],["Park the diesel past W, short of the road",["clearLoop"]],["Radio for the run-around via track 4",["dispatch","runround"]],["Couple the electric to G32 and release B17 for track 2",["departure"]]),t.unshift(["Received B17 and G32 on 3 and exchanged both loads at F and W",[]])):t.push(["Wait for sawn boards and six return pallets",["processing"]],["Collect B17 and G32 for the return via track 2",[]]));const i=n.phase==="done",r=i?t.length:Ii(n)||kt(n)?t.findIndex(([,m])=>m.includes(n.phase)):n.phase==="assemble"&&qn(n)?5:Ui(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:t.findIndex(([,m])=>m.includes(n.phase)),o=t.map(([m],x)=>`<div class="entry ${r>x?"done":r===x?"active":""}"><strong>${m}</strong><span>${r>x?"✓":r===x?"Current":""}</span></div>`).join(""),a=n.job==="roundtrip"?"<strong>1 → 3 → F and W → 3 → 2</strong><br>Deliver logs and packaging. Collect boards and six pallets. The electric runs around on 4.":kt(n)?"<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.":ut(n)?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":ki(n)?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":It(n)?"<strong>Track 4 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":gt(n)?"<strong>Engine shed → Track 4 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":e?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 4</strong><br>B17 · 8 pallets of packaging · Warehouse W",s=Xn(n)?"B17 and G32 returned with the same electric via track 2.":kt(n)?"Electric departed with H43 carrying 32 t of wheat.":ut(n)?"G32 delivered to F and B17 to W.":ki(n)?"Electric departed with B17 and G32.":It(n)?"Depot L received 24 t. T21 empty, hose stowed.":gt(n)?"B17 secured on track 4. Diesel shut down and shed closed.":e?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.",l=i?`<p>${s} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:"<p>"+a+"</p>",c=kt(n)?"Red diesel · Turquoise H43 · Blue electric · Green route":Ii(n)?"Red diesel · Blue electric · Brown B17 · Gold G32":"Red diesel · Brown B17 · Gold T21 · Green route",h=Fr(n),d=m=>Math.floor(m/60)+":"+String(Math.floor(m%60)).padStart(2,"0"),u=(n.booked-yo)/Ls,f=i?"":"<p>Shift "+d(n.elapsed)+" · "+(h?"Passenger "+(h.docked?"at platform ":"on ")+(h.path==="one"?"1":"2")+" · ":"")+"Next passenger "+d(n.booked)+" on "+(lp(u)==="one"?"1":"2")+(n.booked<=n.elapsed?" · held":"")+"</p>";return l+Hp(n)+f+o+(i?"":"<p>"+c+"</p>")}const Ay=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio for a route or a hopper fill","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Switch driver and flagman at any time","T"],["Send flagman to the current task","K"],["Change riding side at rest","U"],["Board nearest corner step / step down","G"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,e])=>'<div class="entry"><span>'+n+"</span><strong>"+e+"</strong></div>").join("")+"<p>A and D follow the view. Press the opposite key to return to the desk. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. The gauge follows cylinder pressure. Allow time for it to build or release. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class Gp{constructor(){He(this,"muted",!1);He(this,"audio");He(this,"bus");He(this,"motor");He(this,"tremolo");He(this,"gain")}close(){var e;(e=this.audio)==null||e.close()}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=.3,t.connect(e.destination);const i=this.gain=e.createGain();i.gain.value=0,i.connect(t);const r=this.motor=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=e.createOscillator(),a=e.createGain();o.frequency.value=8.75,a.gain.value=.03,o.connect(a).connect(i.gain),this.tremolo=a,o.start()}update(e,t){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(t||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(e.running||e.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(e.starter?12+(1.7-e.starter)*6:31+e.power*5+Math.abs(e.v),r,.31),this.gain.gain.setTargetAtTime(e.running?.09+e.power*.014:e.starter?.106:0,r,.28)}tone(e,t=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),a=r.createGain(),s=r.currentTime;o.type="triangle",o.frequency.value=e,a.gain.value=0,a.gain.linearRampToValueAtTime(i,s+.012),a.gain.setValueAtTime(i*.81,s+t*.63),a.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(a).connect(this.bus),o.start(),o.stop(s+t)}}function Ry(){const n=I=>document.getElementById(I),e=(I,pe)=>{I.textContent!==pe&&(I.textContent=pe)},t=n("game"),i=n("loading");function r(){try{return by(t)}catch(I){throw i.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",I}}const o=r(),a=new Gp,s=Ra();o.update(s);const l=()=>new U_(o.camera,o.loco,kt(s)?o.hopper:It(s)?o.tank:o.car,Ii(s)?o.flat:It(s)?o.car:o.tank,s,o.electric);let c=l(),h=new Qu(l(),s);const d=()=>h.view(c,s),u=()=>Ey(s,d(),h,c.seated&&!c.busy),f=new Set,m=n("panel"),x=n("action"),g=n("primary"),p=n("secondary");let v=0,M=0,_=0,C=performance.now();function T(I,pe=2.4){e(n("notice"),I),v=pe}const L={delivery:{num:"07",name:"Deliver B17",desc:"Track 4 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 4 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 4 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup",next:"grain"},grain:{num:"13",name:"Load the grain hopper",desc:"Storage → Grain elevator M → Track 3 · 32 t of wheat",next:"roundtrip"},roundtrip:{num:"14",name:"Turn the freight around",desc:"Receive on 3 · Serve F and W · Run around via 4 · Return on 2"}},k=I=>L[I].num,S=I=>"industry/order-"+k(I)+"/v1",y="industry/last-order";function P(){try{localStorage.setItem(y,s.job),s.phase==="done"||s.phase==="request"&&!gt(s)&&!h.manual&&!s.signalling&&!c.seated&&!h.changingSide&&!h.moved||s.phase==="cold"&&!c.seated&&!s.battery&&!h.moved&&s.elapsed===0?localStorage.removeItem(S(s.job)):localStorage.setItem(S(s.job),JSON.stringify({sim:s,crew:h.save(),seated:c.seated,position:c.pos.toArray(),yaw:c.yaw,pitch:c.pitch,stance:c.stance}))}catch{}M=s.elapsed}function N(I){try{const pe=localStorage.getItem(S(I));if(!pe)return;const be=JSON.parse(pe),A=v_(I,be.sim);return A.job!==I||!Object.keys(Ra()).every(j=>typeof A[j]==typeof s[j])||!["arrival","processing","bypass","clearLoop","runround","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","clearI2","hatch","filling","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(A.phase)||!Array.isArray(A.traffic)||A.traffic.length!==3||!A.traffic.every(Number.isFinite)?void 0:{...be,sim:A}}catch{return}}function Y(I,pe=!0){var A;te();const be=pe?N(I):void 0;Object.assign(s,Ra(I),be==null?void 0:be.sim),_=v=0,M=s.elapsed,o.update(s),c=l(),h=new Qu(l(),s),h.restore(be==null?void 0:be.crew),document.title="Industry · Order "+k(I),e(n("wagonCode"),Ii(s)?"B17 + G32":ps(s)),e(n("orderNumber"),"Order "+k(I)),be&&(be.seated||!nt(s)?c.board(s,!0):(c.pos.copy(c.destination("ladder",s)),Array.isArray(be.position)&&be.position.length===3&&be.position.every(Number.isFinite)&&c.restorePosition(be.position,!((A=be.crew)!=null&&A.corner)),c.fov=65),Number.isFinite(be.yaw)&&Number.isFinite(be.pitch)&&(c.yaw=be.yaw,c.pitch=be.pitch,c.seated&&[-2,-1,0,1,2].includes(be.stance)&&(c.stance=be.stance))),d().update(0,s,f),o.worker(s,h,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===h.person&&c.seated?h.person.corner.side*2:c.headX),P(),be&&(o.renderer.render(o.scene,o.camera),ue(),ne("saved"))}function ie(){let I="delivery";try{const pe=localStorage.getItem(y);pe&&Object.hasOwn(L,pe)&&(I=pe)}catch{}Y(I)}function te(){m.close(),f.clear(),C=performance.now(),a.update(s,!1)}function ne(I){const pe=s.phase==="done",be=ft(s),A="Order "+k(s.job),j={rules:"Yard rulebook",order:pe?gt(s)?"Shed record":be?"Departure record":"Delivery record":"Shunting order "+k(s.job),controls:"Controls",pause:"Paused",restart:"Restart order "+k(s.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};e(n("heading"),j[I]);const Z=n("content"),R=I==="jobs";if(m.classList.toggle("rules",I==="rules"),I==="rules"){Z.replaceChildren();const U=document.createElement("a");U.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",U.target="_blank",U.rel="noopener",U.textContent="Illustrated rulebook (PDF)",Z.append(U),Z.insertAdjacentHTML("beforeend",Hp(s));for(const z of yh.trim().split(/\n\n+/).slice(1)){const G=z.startsWith("## "),ce=document.createElement(G?"h2":"p"),ge=z.startsWith("Red above")?"red":z.startsWith("Vertical white")?"rail":z.startsWith("One yellow flag")?"flag":"";if(ge){const w=document.createElement("span");w.className="swatch "+ge,ce.append(w)}ce.append(z.replace(/^## /,"")),Z.append(ce)}}else if(R){Z.innerHTML="";const U=document.createElement("button");U.className="choice",U.innerHTML="<strong>Yard editor</strong><b>Open</b><span>Draw a layout or drive an open shift</span>",U.onclick=()=>n("yards").click(),Z.append(U);for(const z of Object.keys(L)){const G=document.createElement("button");G.className="choice";const ce=z===s.job,ge=ce?pe?"Complete":"Current":N(z)?"Resume":"Start",{name:w,desc:b}=L[z];G.innerHTML=`<strong>${k(z)} · ${w}</strong><b>${ge}</b><span>${b}</span>`,G.onclick=()=>ce?te():Y(z),Z.append(G)}}else Z.innerHTML=I==="controls"?Ay:I==="pause"?"<p>"+A+" · "+u().objective+"</p>":I==="restart"?"<p>This clears your progress on "+A+".</p>":Ty(s);const D=pe&&I==="order"?L[s.job].next:void 0;e(g,I==="restart"?"Restart":I==="controls"||I==="rules"||R?"Close":D?D==="collection"?"Collect B17":"Start order "+k(D):pe?"Return to yard":"Resume"),g.onclick=I==="restart"?()=>Y(s.job,!1):D?()=>Y(D):te,p.hidden=!1,I==="rules"||I==="controls"?(e(p,I==="rules"?"Controls":"Rulebook"),p.onclick=()=>ne(I==="rules"?"controls":"rules")):I==="restart"?(e(p,"Cancel"),p.onclick=te):I==="pause"||I==="saved"||R||pe?(e(p,"Restart order"),p.onclick=pe?()=>Y(s.job,!1):()=>ne("restart")):(e(p,I==="order"?"Controls":A),p.onclick=()=>ne(I==="order"?"controls":"order")),f.clear(),P(),a.update(s,!0),n("tooltip").hidden=!0,m.open||m.showModal(),m.scrollTop=0,g.focus({preventScroll:!0})}m.oncancel=I=>{I.preventDefault(),te()},m.onclick=I=>{I.target===m&&!m.matches(":hover")&&te()};function se(I){var pe;if(((pe=s.overrun)==null?void 0:pe.direction)===s.dir&&I)return T("Reverse and move back clear first.");if((h.returning||h.changingSide||h.person.busy)&&I)return T("Wait for the flagman to board.");xd(s,I)?a.tone(122,.053,.09):T(s.parked?"Release the engine handbrake first.":s.phase==="request"?"Call by radio first.":s.handbrake&&s.coupled?"Release "+ps(s)+"’s handbrake first.":"Wait for the route.")}function $(I){if(a.start(),m.open){I==="KeyL"&&!m.classList.contains("rules")?ne("rules"):I==="KeyJ"&&n("heading").textContent!=="Shunting jobs"?ne("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(I)&&te();return}if(I==="KeyM"){a.muted=!a.muted,a.muted||a.start(),n("wave").setAttribute("d",a.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(I==="Escape")return ne("pause");if(I==="KeyL")return ne("rules");if(I==="KeyH")return ne("controls");if(I==="KeyO")return ne("order");if(I==="KeyT"){h.swap(s),f.clear(),q=void 0,v=0,P();return}if(d().busy)return;if(I==="KeyC")return d().toggle();if(I==="KeyJ")return ne("jobs");if(s.phase==="done")return;if(I==="KeyU"){h.changeSide(s)?(f.clear(),P()):T(nt(s)?"No clear path around the train.":"Stop and set the brake first.");return}if(I==="KeyK"){h.assign(s)?(f.clear(),P()):T("No work to assign here.");return}if(h.changingSide&&I!=="Space")return;const pe=d().workHere(s);if(s.signalling){if(I==="KeyF")return h.person.watchDriver();if(I==="KeyE"||I==="KeyG"){h.stepDown(s)?(f.clear(),P()):T(nt(s)?"Move the step clear of the obstruction.":"Stop and set the brake first.");return}if(I==="Space"||I==="KeyW"||I==="KeyS"){if(!c.seated||c.busy)return T("The driver must be in the cab.");E_(s,I==="Space"?"stop":I==="KeyS"?"slow":"approach")?a.tone(488,.13):T("Check the route and brakes.");return}if(!c.seated||c.busy||I!=="KeyX"&&I!=="KeyR")return}if(h.manual&&I==="Space"&&c.seated){ri(s);return}if(h.manual&&I==="KeyR"&&c.seated&&!c.busy&&qu(s)){a.tone(774,.14),P();return}if(!(h.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow","Space"].includes(I))){if(!c.seated||h.manual){const be=d(),A=be.destinationNow(s);if(I==="KeyQ")return be.face(A,s);if(I!=="KeyE"&&I!=="KeyG")return;if(be.outside)return be.toggle();if(h.manual&&(I==="KeyG"||!pe&&be.nearestStep(s))){h.board(s)?(f.clear(),P()):T("Stand beside a step on a stopped vehicle.");return}if(I!=="KeyE")return;if(!h.manual&&pe&&!gt(s)&&be.near("ladder",s)&&!be.near(pe,s)){be.board(s),P();return}if(s.gateMotion||A==="path"||A==="bend")return;if(s.phase==="protect"&&!un(s))return T("Wait for crossing green.");if(!be.near(A,s))return T("Walk closer. Q faces the marker.");if(A==="step")return T("Stand closer to a corner step.");if(A==="ladder"){be.board(s),P();return}if(pe&&!h.clearsDeparture(s))return T("Step down from the departing train first.");pe&&be.operate(s)&&(pe==="reopen"&&T("Road traffic released."),s.gateMotion&&be.face(pe,s),a.tone(184,.18),a.tone(77,.32),P());return}if(!(Kt(s)&&!["KeyE","KeyG","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(I))&&!(s.phase==="transfer"||s.phase==="filling"||s.phase==="throw"))switch(I){case"KeyP":S_(s)?(a.tone(110),P()):T(nt(s)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!gt(s)||!["cold","shutdown"].includes(s.phase))return T("Use the shed for start and shutdown.");if(I==="BatterySwitch"!=(s.phase==="cold"?!s.battery:!s.running))return T(s.phase==="cold"?s.battery?"Use the starter.":"Connect the battery first.":s.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":w_(s)?(a.tone(176),P()):s.phase==="shutdown"&&!s.parked&&T("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":ri(s,Math.round(s.brake*100+(I==="BracketRight"?20:-20))/100),a.tone(93,.069);return;case"KeyI":return c.toggleBuffers();case"KeyV":return c.togglePoints();case"KeyA":case"KeyD":return c.shift(c.viewSide(I==="KeyA"?-1:1),f.has("ShiftLeft")||f.has("ShiftRight"));case"KeyZ":return c.shift(0);case"LeftWindow":return c.shift(c.viewSide(-1),!0);case"RightWindow":return c.shift(c.viewSide(1),!0);case"KeyG":case"KeyE":if(!nt(s))return T("Stop and set the brake to climb down.");if(s.phase==="setting")return T("Wait for the signal.");if(!c.canLeave(s))return T("Move the cab clear of the crossing.");c.leave(s),P();return;case"KeyW":se(s.power+1);return;case"KeyS":se(s.power-1);return;case"Space":ri(s),a.tone(82,.15);return;case"KeyX":_p(s)?a.tone(146):T(nt(s)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return c.turn();case"KeyB":a.tone(392,.74,.33),a.tone(311,.75,.32);return;case"KeyR":{const be=s.phase==="hatch";qu(s)?(a.tone(774,.14),T(s.phase==="runround"?"Track 4 reserved. C to follow the electric.":be?"Spout lowering. Keep the brake set.":Kt(s)?"Track 3 reserved for the electric. C for a lineside view.":s.phase==="approach"?ft(s)?ps(s)+" released. Check the rear window.":c.rear?"Track 4 clear.":"Track 4 clear. Press F to look back.":s.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),P()):T(s.phase==="hatch"?"Align the hatch under the spout and stop with at least 50% brake.":"Stop clear of the points before calling.");return}}}}for(const I of document.querySelectorAll("[data-key]"))I.onclick=()=>$(I.dataset.key);x.onclick=()=>$(u().key),window.addEventListener("keydown",I=>{I.altKey||I.ctrlKey||I.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLKU]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(I.code)||m.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(I.code)||(I.preventDefault(),!I.repeat&&(f.add(I.code),$(I.code)))}),window.addEventListener("keyup",I=>f.delete(I.code)),window.addEventListener("blur",()=>{f.clear(),!m.open&&(s.power||s.v)&&ne("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!m.open&&s.phase!=="request"&&s.phase!=="done"&&ne("pause")}),window.addEventListener("pagehide",P);const X=new np,le=new Ae,F=n("tooltip");function J(I){if(!c.seated||h.occupied||s.signalling||c.busy||c.external||Math.abs(c.headX)>1.29||m.open)return;le.set(2*I.clientX/innerWidth-1,1-2*I.clientY/innerHeight),X.setFromCamera(le,o.camera);const pe=X.intersectObjects(o.controls.targets,!1)[0];return pe&&o.controls.keys.get(pe.object)}let q;t.onpointerdown=I=>{q||I.button!==0||m.open||(a.start(),t.setPointerCapture(I.pointerId),q={id:I.pointerId,x:I.clientX,y:I.clientY,start:I.clientY,control:J(I),notch:s.power,brake:s.brake,moved:!1},F.hidden=!0)},t.onpointermove=I=>{if(!q){const A=J(I);t.style.cursor=A?"pointer":"grab",F.hidden=!A,A&&(e(F,A+(A==="Power"||A==="Brake"?" · Drag":"")),F.style.left=Math.min(innerWidth-130,I.clientX)+"px",F.style.top=Math.min(innerHeight-52,I.clientY)+"px");return}if(I.pointerId!==q.id||m.open)return;const pe=I.clientY-q.start,be=Math.max(13,innerHeight*.027);if(q.control){if(q.moved||(q.moved=Math.abs(pe)>4),q.moved&&q.control==="Power"){const A=Ue(q.notch-Math.round(pe/be),0,5);s.power!==A&&se(A)}q.moved&&q.control==="Brake"&&ri(s,q.brake+pe/(4*be))}else d().drag(I.clientX-q.x,I.clientY-q.y);q.x=I.clientX,q.y=I.clientY},t.onpointerup=I=>{if((q==null?void 0:q.id)!==I.pointerId)return;const{control:pe,moved:be}=q;q=void 0,!be&&pe&&!m.open&&$({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[pe])},t.onlostpointercapture=()=>{q=void 0},t.onpointerleave=()=>{F.hidden=!0},t.onwheel=I=>{d().outside&&(d().zoom=Ue(d().zoom+I.deltaY*.0012,.51,2.42))};const me=x.querySelector("b"),de=x.querySelector("kbd"),V=n("forward");V.onpointerdown=I=>{V.setPointerCapture(I.pointerId),f.add("KeyW")},V.onlostpointercapture=()=>f.delete("KeyW");const Q=n("turn");function ue(){const{objective:I,key:pe,hint:be,metres:A}=u(),j=s.phase==="done",Z=d(),R=c.seated&&!c.busy&&!j&&!h.manual&&s.phase!=="processing"&&s.phase!=="transfer"&&s.phase!=="filling"&&!Kt(s),D=R&&!s.signalling,U=!h.changingSide&&(!c.seated||h.manual)&&!Z.busy&&!Z.outside&&!j&&!s.gateMotion&&!(s.phase==="protect"&&!un(s)),z=h.showingFlag(s);n("crew").hidden=!1;const G=h.manual||s.signalling,ce=h.manual&&Z.nearestStep(s);n("assign").hidden=!ms(s)||h.auto||h.changingSide||h.person.busy,n("flank").hidden=j||!nt(s)||h.changingSide||h.auto||h.person.busy||s.gateMotion!==0||Kt(s)&&!Ni(s)||h.deployed&&!ce,n("step").hidden=j||!G||Z.busy||h.changingSide||!nt(s)||!ce&&!s.signalling,e(n("step"),s.signalling?"G · Step down":"G · Board step"),e(n("swap"),G?"T · Driver":"T · Flagman");const ge=n("aspect");if(ge.hidden=!z,!ge.hidden){const ee=vd(s);ge.dataset.flag!==ee&&(ge.dataset.flag=ee),e(ge.querySelector("span"),N_[ee]+(s.signalling||!Io(s)?"":" · "+Io(s).name))}n("flags").hidden=!s.signalling||!c.seated||c.busy||j||Kt(s)||!!ms(s)||s.phase==="filling"||s.phase==="throw",n("park").setAttribute("aria-pressed",String(s.parked)),n("buffers").setAttribute("aria-pressed",String(c.buffers)),e(n("buffers"),c.buffers?"Cab":"Buffers"),e(n("objective"),I);const w=n("crossing");if(w.hidden=!(s.heldRoad||s.phase==="returnGate"||s.phase==="shove"||Hs(s)),!w.hidden){const ee=un(s);w.classList.toggle("clear",ee);const ve=s.gateMotion?s.gateMotion>0?"opening":"closing":s.worksGate?"open":"closed";e(w,(ee?"Crossing green":s.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+ve)}n("distance").hidden=A===void 0,A!==void 0&&e(n("distance"),A.toFixed(A<10?1:0)+" m"),n("drive").hidden=!D||h.auto||["cold","shutdown"].includes(s.phase),n("instruments").hidden=!R,n("look").hidden=!D&&!s.signalling,n("points").hidden=n("buffers").hidden=!D,n("leave").hidden=!D||!c.canLeave(s)||h.auto,s.signalling&&!R&&e(Q,"Change view"),n("windows").hidden=!D||c.external,n("groundhelp").hidden=n("walk").hidden=!U;const b=d().workHere(s);n("inspect").hidden=h.auto||!U||!b||!Z.near(b,s);const H=Z.destinationNow(s);if(o.waypoint(U&&s.phase!=="throw"&&!h.auto&&!Z.near(H,s)&&(H!=="step"||nt(s)&&s.phase!=="request"&&s.phase!=="dispatch")?Z.destination(H,s):void 0),n("notice").hidden=v<=0||c.busy,(!D||c.external||Math.abs(c.headX)>1.29)&&(F.hidden=!0),R){e(n("amount"),Math.round(100*s.brake)+"%"),n("points").setAttribute("aria-pressed",String(c.points)),e(n("points"),c.crossing?"Cab":c.points?"Frog":ld(s)?kt(s)?"Points I2":"Points I1":rs(s)?"Points J3":"Points J");for(const[ve,ae]of["left","desk","right"].entries())n(ae).setAttribute("aria-pressed",String(Math.sign(c.stance)===c.viewSide(ve-1)));e(n("speed"),(Math.abs(s.v)*3.6).toFixed(1)),e(n("limit"),"Guide "+Number(gh(s).toFixed(1))+" km/h"),n("speed").classList.toggle("above",Math.abs(s.v)*3.6>gh(s)+.05),e(n("direction"),s.parked?"PARK":s.dir===1?"REV":"FWD"),n("power").style.width=s.power*20+"%",n("brake").style.width=Math.round(100*s.pressure)+"%";const ee=Z.corner.vehicle==="engine"&&Z.corner.end<0?Z.rear:!Z.rear;e(Q,s.signalling?ee?"Look along track":"Look at driver":c.rear?"Look ahead":"Look back")}x.disabled=!pe,de.hidden=!pe,e(me,be),e(de,pe==="BracketRight"?"]":pe==="LeftWindow"?"A ×2":pe==="RightWindow"?"D ×2":pe.replace("Key",""))}function _e(I){const pe=Ue((I-C)/1e3,0,.16);if(C=I,!m.open){_+=pe;const be=s.phase,A=s.holds,j=s.violations,Z=s.penalty;for(;_>=Lt;)C_(s),h.update(s,Lt)&&(a.tone(184,.16),P()),_-=Lt;h.blocked&&(T("Flagman blocked. Press T to take over."),h.blocked=!1),be!==s.phase&&((s.phase==="transfer"||s.phase==="done")&&(c.points=c.crossing=c.buffers=!1),s.phase==="done"&&(!gt(s)&&!It(s)&&!si(s)&&T("C · "+(ft(s)?"View departure pair":"View unloading"),7),a.tone(780,.21)),s.phase==="approach"&&be==="processing"&&T("Loads ready. Collect B17, then G32."),s.phase==="clearLoop"&&T("Works lead set. Move the diesel clear of track 4."),s.phase==="approach"&&ut(s)&&T("Electric clear. Collect both wagons on track 3."),(s.phase==="shove"||s.phase==="assemble"||s.phase==="stow")&&(T((ft(s)?"Track 3":It(s)||ut(s)?"Works lead":"Route W")+" set. Check the signal."),a.tone(780,.18)),s.phase==="hatch"&&T(s.bays?"16 t loaded. Advance to hatch 2.":"I2 set for M. Stop at hatch 1."),s.phase==="returnGate"&&kt(s)&&T("32 t loaded. Spout clear."),s.phase==="pump"&&T("I1 set for L. Horizontal bar."),be==="protect"&&(s.phase==="spot"||s.phase==="neck")&&T("Crossing clear. Gate open."),P()),Z!==s.penalty?(a.tone(54,.35,.58),T((s.violations!==j?s.incident:A===s.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(s.penalty-Z)+" points",4)):A!==s.holds&&T("Movement limit reached. Brake applied."),s.phase!=="done"&&s.elapsed-M>1&&P(),v-=pe,a.update(s,!1),o.update(s);const R=d()===c?h.person:c;R.busy&&R.update(pe,s,new Set),d().update(pe,s,h.changingSide&&h.manual?new Set:f),o.worker(s,h,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===h.person&&c.seated?h.person.corner.side*2:c.headX),ue(),o.renderer.render(o.scene,o.camera),i.hidden=!0,n("hud").hidden=!1}requestAnimationFrame(_e)}ie(),m.open&&(i.hidden=!0,n("hud").hidden=!1),requestAnimationFrame(_e)}const Cy=1,Py="Sajó industrial sidings",Ly=[{id:"A",start:0,end:282,y:0},{id:"B",start:145,end:269,y:-18},{id:"M",start:224,end:254,y:18}],ky=[{id:"P1",from:"A",to:"B",at:86,dir:1},{id:"P2",from:"A",to:"M",at:165,dir:1}],Dy=[{id:"R1",x:12,y:-42,x2:284,y2:-42},{id:"R2",x:13,y:42,x2:281,y2:42},{id:"R3",x:76,y:-42,x2:76,y2:42}],Iy=[{id:"1",kind:"platform",rail:"A",x:36,side:-1},{id:"W",kind:"warehouse",rail:"B",x:241,side:-1},{id:"L",kind:"oil",rail:"A",x:209,side:-1},{id:"F",kind:"timber",rail:"A",x:254,side:-1},{id:"G",kind:"grain",rail:"M",x:234,side:1}],Uy=[{name:"Four hoppers, two spaces",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"H1",kind:"hopper",rail:"A",x:26,loaded:!1},{id:"H2",kind:"hopper",rail:"A",x:38.4,loaded:!1},{id:"H3",kind:"hopper",rail:"A",x:50.8,loaded:!1},{id:"H4",kind:"hopper",rail:"A",x:63.2,loaded:!1}],goals:[{car:"H1",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H2",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H3",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H4",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"}]},{name:"Warehouse delivery",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"B17",kind:"box",rail:"A",x:26,loaded:!0}],goals:[{car:"B17",work:[{site:"W",action:"unload"}],rail:"B",x:241,loaded:!1}]},{name:"Timber and oil exchange",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"T21",kind:"tank",rail:"A",x:26,loaded:!0},{id:"G32",kind:"flat",rail:"A",x:38.4,loaded:!0}],goals:[{car:"G32",work:[{site:"F",action:"unload"},{site:"F",action:"load"}],rail:"B",loaded:!0,group:"Out"},{car:"T21",work:[{site:"L",action:"unload"}],rail:"B",loaded:!1,group:"Out"}]}],Ny={version:Cy,name:Py,tracks:Ly,switches:ky,roads:Dy,sites:Iy,tasks:Uy},Er=18,So=59,wo={grain:"Grain elevator",warehouse:"Warehouse",timber:"Timber crane",oil:"Oil depot",platform:"Platform"},ec={diesel:"Diesel",hopper:"Grain hopper",box:"Boxcar",flat:"Timber wagon",tank:"Tank wagon"},No={grain:"hopper",warehouse:"box",timber:"flat",oil:"tank",platform:null},Pt=n=>n.kind==="diesel"?bn:xt;function ht(n,e){const t=n.find(i=>i.id===e);if(!t)throw Error("Unknown reference “"+e+"”.");return t}function ei(n,e){const t=ht(n.tracks,e.from),i=ht(n.tracks,e.to),r=e.dir===1;return[{rail:r?t:i,x:r?e.at:e.at-So,dir:1},{rail:r?i:t,x:r?e.at+So:e.at,dir:-1}].map(o=>({...o,stub:o.x===(o.dir===1?o.rail.end:o.rail.start)}))}function Gs(n,e){const t=n.tracks.find(s=>s.id===e.rail);if(t)return{x:e.x,y:t.y,yaw:0};const[i,r]=ei(n,ht(n.switches,e.rail)),o=Math.sign(r.rail.y-i.rail.y),a=Ye(e.x,!0);return{x:i.x+a.z,y:i.rail.y-o*a.x,yaw:o*a.yaw}}const tc=(n,e)=>{const t=Gs(n,e);return{x:-t.y,z:t.x,yaw:t.yaw}};function Sd(n){return n.roads.flatMap(e=>n.tracks.filter(t=>e.x===e.x2&&t.start<e.x&&e.x<t.end&&t.y>=Math.min(e.y,e.y2)&&t.y<=Math.max(e.y,e.y2)).map(t=>({rail:t.id,x:e.x,id:e.id})))}function mo(n,e){let t=1;for(;n.some(i=>i.id===e+t);)t++;return e+t}const Ri=n=>[...n.tracks,...n.switches,...n.sites,...n.roads];function hf(){return{version:1,name:"New yard",tracks:[],switches:[],roads:[],sites:[],tasks:[{name:"Open shift",stock:[],goals:[]}]}}function Fy(n,e,t,i,r,o){const a=e.y+r*Er,s=t+i*So;let l=n.tracks.find(h=>h.y===a&&s>=h.start&&s<=h.end);l||(l={id:mo(Ri(n),"T"),start:Math.min(s,s+i*o),end:Math.max(s,s+i*o),y:a},n.tracks.push(l));const c={id:mo(Ri(n),"P"),from:e.id,to:l.id,at:t,dir:i};return n.switches.push(c),c.id}function nc(n,e){const t=ht(n.tracks,e.rail).y,i=e.kind==="platform"?6:13;return{x:e.x,y:t+e.side*(3+i/2),w:e.kind==="platform"?34:20,h:i}}const ic=n=>n.kind==="platform"?[]:n.kind==="grain"?["load"]:["load","unload"];function df(n,e){const t=[],i=c=>{t.includes(c)||t.push(c)},r=n.switches.flatMap(c=>ei(n,c).map(h=>({...h,sw:c})));n.tracks.length||i("Draw a track to begin.");for(const c of n.tracks){c.end-c.start<14&&i(c.id+" needs at least 14 m of straight track.");for(const h of n.tracks)c!==h&&Math.abs(c.y-h.y)<Er&&c.end>=h.start-2&&h.end>=c.start-2&&i(c.id+" overlaps "+h.id+". Keep tracks one row apart.")}for(const c of n.switches){const[h,d]=ei(n,c);Math.abs(h.rail.y-d.rail.y)!==Er&&i(c.id+" connects adjacent rows only.");for(const u of n.tracks)u.y>Math.min(h.rail.y,d.rail.y)&&u.y<Math.max(h.rail.y,d.rail.y)&&u.end>=h.x&&u.start<=d.x&&i(u.id+" fouls "+c.id+".");for(const u of n.switches){if(c===u)continue;const[f,m]=ei(n,u);Math.min(f.rail.y,m.rail.y)===Math.min(h.rail.y,d.rail.y)&&f.x<d.x&&m.x>h.x&&i(c.id+" overlaps "+u.id+".")}}for(const c of r){const h=c.rail;(c.x<h.start||c.x>h.end||(c.dir===1?c.x-h.start:h.end-c.x)<6||!c.stub&&(c.dir===1?h.end-c.x:c.x-h.start)<19)&&i(c.sw.id+" needs 6 m behind the points and 19 m ahead on "+h.id+".");for(const d of r)c!==d&&h===d.rail&&Math.abs(c.x-d.x)<(c.dir*(d.x-c.x)>0&&d.dir!==c.dir?38:22)&&i(c.sw.id+" is too close to "+d.sw.id+".")}const o=(c,h=0)=>r.some(d=>d.rail.id===c.rail&&!d.stub&&(c.x-d.x)*d.dir>=-h-2&&(c.x-d.x)*d.dir<=h+22),a=Sd(n);for(const c of n.roads){(c.x!==c.x2&&c.y!==c.y2||Math.hypot(c.x-c.x2,c.y-c.y2)<4)&&i(c.id+" needs a straight road of at least 4 m."),c.y===c.y2&&n.tracks.some(h=>Math.abs(h.y-c.y)<6&&Math.max(c.x,c.x2)>h.start&&Math.min(c.x,c.x2)<h.end)&&i(c.id+" runs along a track.");for(const h of n.switches){const[d,u]=ei(n,h);Math.max(c.x,c.x2)>d.x-4&&Math.min(c.x,c.x2)<u.x+4&&Math.max(c.y,c.y2)>Math.min(d.rail.y,u.rail.y)-5&&Math.min(c.y,c.y2)<Math.max(d.rail.y,u.rail.y)+5&&i(c.id+" crosses the curve at "+h.id+".")}}for(const c of n.sites){const h=ht(n.tracks,c.rail),d=nc(n,c);(c.x-d.w/2<h.start||c.x+d.w/2>h.end||o(c,d.w/2))&&i(c.id+" needs "+d.w+" m of clear straight track.");for(const u of n.sites)if(c!==u){const f=nc(n,u);Math.abs(d.x-f.x)<(d.w+f.w)/2+1&&Math.abs(d.y-f.y)<(d.h+f.h)/2+1&&i(c.id+" overlaps "+u.id+".")}for(const u of n.switches){const[f,m]=ei(n,u);d.y>Math.min(f.rail.y,m.rail.y)&&d.y<Math.max(f.rail.y,m.rail.y)&&d.x+d.w/2>f.x-2&&d.x-d.w/2<m.x+2&&i(c.id+" sits inside "+u.id+". Flip its side.")}for(const u of n.roads)Math.max(u.x,u.x2)>d.x-d.w/2-3&&Math.min(u.x,u.x2)<d.x+d.w/2+3&&Math.min(u.y,u.y2)<d.y+d.h/2+3&&Math.max(u.y,u.y2)>d.y-d.h/2-3&&i(c.id+" overlaps road "+u.id+".")}const s=e.stock.filter(c=>c.kind==="diesel");s.length!==1&&i("Place one diesel for this task.");const l=new Set(s.map(c=>c.rail));for(let c=0;c<n.switches.length;c++)for(const h of n.switches)(l.has(h.from)||l.has(h.to))&&(l.add(h.from),l.add(h.to));for(const c of e.stock){const h=ht(n.tracks,c.rail);!l.has(h.id)&&s.length&&i("Connect "+c.rail+" to the diesel."),(c.x-Pt(c)/2<h.start||c.x+Pt(c)/2>h.end||o(c,Pt(c)/2)||a.some(d=>c.rail===d.rail&&Math.abs(c.x-d.x)<Pt(c)/2+4))&&i("Move "+c.id+" clear of track ends, crossings and points.");for(const d of e.stock)d!==c&&d.rail===c.rail&&Math.abs(d.x-c.x)<(Pt(c)+Pt(d))/2-.001&&i(c.id+" overlaps "+d.id+".")}for(const c of e.goals){const h=ht(e.stock,c.car);let d=h.loaded;const u=f=>n.sites.some(m=>l.has(m.rail)&&No[m.kind]===h.kind&&ic(m).includes(f?"load":"unload"));for(const f of c.work){const m=ht(n.sites,f.site);(No[m.kind]!==h.kind||!ic(m).includes(f.action))&&i(h.id+" cannot "+f.action+" at "+m.id+"."),d===(f.action==="load")&&!u(!d)&&i(h.id+" is already "+(d?"loaded":"empty")+" before "+m.id+"."),d=f.action==="load",l.has(m.rail)||i("Connect "+m.id+" to the diesel.")}if(c.rail&&!l.has(c.rail)&&i("Connect destination "+c.rail+" to the diesel."),c.rail){const f=ht(n.tracks,c.rail),m=e.goals.filter(x=>x.rail===f.id).reduce((x,g)=>x+Pt(ht(e.stock,g.car)),0);m>f.end-f.start+.001&&i("Final vehicles need "+Math.round(m*10)/10+" m on "+f.id+".")}if(c.rail&&c.x!==void 0){const f=ht(n.tracks,c.rail);(c.x<f.start+Pt(h)/2||c.x>f.end-Pt(h)/2)&&i(h.id+" cannot fit at its final position.")}c.loaded!==void 0&&c.loaded!==d&&!u(c.loaded)&&i("Check the final load for "+h.id+"."),h.kind==="diesel"&&c.group&&i("Only wagons can form a parked group."),c.group&&e.goals.some(f=>f.group===c.group&&f.rail&&c.rail&&f.rail!==c.rail)&&i("Set the same track for group "+c.group+".")}return t}function En(n,e){if(!n)throw Error(e)}function uf(n){return typeof n=="string"&&n.trim().length>0&&n.length<=60}function Vp(n){return typeof n=="string"&&/^[\p{L}\d][\p{L}\d_-]{0,9}$/u.test(n)}function oo(n){return Number.isFinite(n)&&Math.abs(n)<=1e3}function Yi(n,e){En(Array.isArray(n)&&n.length<=e&&n.every(t=>t&&typeof t=="object"&&!Array.isArray(t)),"Invalid list. Maximum "+e+" entries.")}function dl(n){En(n.every(Vp)&&new Set(n).size===n.length,"Use distinct IDs of 1–10 letters or digits. Dashes and underscores are allowed after the first character.")}function rc(n){En(n.length<1e6,"Choose a yard JSON under 1 MB.");const e=JSON.parse(n);En((e==null?void 0:e.version)===1&&uf(e.name),"Expected a version 1 yard with a name."),Yi(e.tracks,40),Yi(e.switches,48),Yi(e.roads,64),Yi(e.sites,40),Yi(e.tasks,32),En(e.tasks.length,"Include at least one task."),dl(Ri(e).map(i=>i.id));let t=0;for(const i of e.tracks)En([i.start,i.end,i.y].every(oo)&&i.end>i.start,"Invalid track "+i.id+". Use metres between −1000 and 1000."),t+=i.end-i.start;En(t<6e3,"Keep the total straight track under 6 km.");for(const i of e.switches)ht(e.tracks,i.from),ht(e.tracks,i.to),En(i.from!==i.to&&oo(i.at)&&[1,-1].includes(i.dir),"Invalid switch "+i.id+".");for(const i of e.roads)En([i.x,i.y,i.x2,i.y2].every(oo),"Invalid road "+i.id+".");for(const i of e.sites)ht(e.tracks,i.rail),En(oo(i.x)&&[1,-1].includes(i.side)&&typeof i.kind=="string"&&Object.hasOwn(wo,i.kind),"Invalid site "+i.id+".");for(const i of e.tasks){En(uf(i.name),"Give the task a name of up to 60 characters."),Yi(i.stock,32),Yi(i.goals,32),dl(i.stock.map(r=>r.id)),dl(i.goals.map(r=>r.car));for(const r of i.stock)ht(e.tracks,r.rail),En(oo(r.x)&&typeof r.loaded=="boolean"&&typeof r.kind=="string"&&Object.hasOwn(ec,r.kind)&&!(r.kind==="diesel"&&r.loaded),"Invalid vehicle "+r.id+".");for(const r of i.goals){ht(i.stock,r.car),r.rail!==void 0&&ht(e.tracks,r.rail),En((r.x===void 0||r.rail&&oo(r.x))&&(r.group===void 0||Vp(r.group))&&(r.loaded===void 0||typeof r.loaded=="boolean"),"Invalid final state for "+r.car+"."),Yi(r.work,32);for(const o of r.work)ht(e.sites,o.site),En(["load","unload"].includes(o.action),"Expected load or unload at "+o.site+".")}}return e}const ul=n=>JSON.stringify(n,null,2)+`
`,gs="industry/yard/v1",Wp=(n,e)=>{const t=JSON.stringify([n.tracks,n.switches,n.roads,n.sites,n.tasks[e]]);let i=2166136261;for(const r of t)i=Math.imul(i^r.charCodeAt(0),16777619);return gs+"/shift/"+(i>>>0).toString(36)},Nt=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),wd={diesel:"#ce4129",hopper:"#18779c",box:"#a6472e",flat:"#207563",tank:"#cc8922"},Oy={grain:"#d58b24",warehouse:"#ac5238",timber:"#33785f",oil:"#28728a",platform:"#5c6d6a"};function oc(n){const e=n.tracks.flatMap(s=>[s.start,s.end]).concat(n.roads.flatMap(s=>[s.x,s.x2])),t=n.tracks.map(s=>s.y).concat(n.roads.flatMap(s=>[s.y,s.y2]));if(!e.length)return{x:120,y:0,w:280,h:126};const i=Math.min(...e),r=Math.max(...e),o=Math.min(...t),a=Math.max(...t);return{x:(i+r)/2,y:(o+a)/2,w:Math.max(105,r-i+37),h:Math.max(70,a-o+46)}}function By(n){const{x:e,y:t,w:i,h:r}=oc(n);return[e-i/2,t-r/2,i,r].join(" ")}function zy(n){const e=Math.min(...n.tracks.map(o=>o.start))-18,t=Math.max(...n.tracks.map(o=>o.end))+12,i=Math.min(...n.tracks.map(o=>o.y))-17,r=Math.max(...n.tracks.map(o=>o.y))+17;return[e,i,t-e,r-i].join(" ")}function as(n,e,t,i="#183c40",r=6.1){const o=Math.max(8,n.length*r*.42+3);return'<g transform="translate('+e+" "+t+')"><rect x="'+-o/2+'" y="'+-r/2+'" width="'+o+'" height="'+r+'" rx="1.3" fill="'+i+'"/><text font-size="'+r*.6+'" fill="white" y=".34em">'+Nt(n)+"</text></g>"}function Hy(n,e,t=!1){const i=Gs(n,e),r=Pt(e),o=e.kind==="diesel"?'<rect x=".8" y="-1.78" width="3" height="3.56" rx=".3" fill="#fff6d8"/><path d="M-4 -1.5v3m1-3v3" stroke="#fef8e5" stroke-width=".5"/>':e.loaded?'<path d="M-4 -1h8v2h-8z" fill="#ffce65"/>':'<path d="M-4 0h8" stroke="white" stroke-width=".4" stroke-dasharray="1 .5"/>';return'<g data-unit="'+e.id+'" transform="translate('+i.x+" "+i.y+") rotate("+-i.yaw*180/Math.PI+')">'+(t?'<rect x="-6.6" y="-3.1" width="13.2" height="6.2" rx="1.2" fill="#ffca37"/>':"")+'<rect x="'+(-r/2+.2)+'" y="-2.1" width="'+(r-.4)+'" height="4.2" rx=".78" fill="'+wd[e.kind]+'" stroke="#172f34" stroke-width=".36"/>'+o+as(e.id,0,5.65,t?"#a83d1f":"#28464a",5.1)+"</g>"}function xs(n,e=!1){return'<path d="'+n+'" fill="none" stroke="'+(e?"#71cb99":"#d1c9b4")+'" stroke-width="4.25"/><path d="'+n+'" fill="none" stroke="#98856f" stroke-dasharray=".48 .96" stroke-width="3.3"/><path d="'+n+'" stroke="'+(e?"#076b49":"#3b4c51")+'" fill="none" stroke-width="2.17"/><path d="'+n+'" stroke="'+(e?"#9ae3a4":"#dad4bf")+'" fill="none" stroke-width="1.07"/><path d="'+n+'" fill="none" stroke="transparent" stroke-width="6"/>'}function Gy(n,e,t,i){return"M"+n+" "+e+"c"+[t*.42,0,t*.58,i,t,i].join(" ")}function Vy(n){switch(n){case"grain":return'<g fill="#fbf0c7" stroke="#77462d" stroke-width=".3"><circle cx="-5" cy="0" r="2.3"/><circle cx="0" cy="0" r="2.3"/><circle cx="5" cy="0" r="2.3"/></g>';case"oil":return'<g fill="#e1f1ef"><circle cx="-4.3" r="3.5"/><circle cx="4.3" r="3.5"/></g>';case"platform":return'<path stroke="#fff3c9" stroke-width=".6" d="M-16 1.8h32M-16 -1.8h32"/>';case"warehouse":return'<path fill="none" stroke="#f1b283" stroke-width=".8" d="M-8 4v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8"/>';case"timber":return'<path stroke="#fbbb66" stroke-width="1.5" d="M-8 0h16m-16 2.5h16M-8 -2.5h16"/>'}}function Ah(n,e,t="",i="",r){let o="",a="",s="",l="",c="";const h=(u,f)=>'<g data-piece="'+u+'" '+(t===u?'class="picked"':"")+">"+f+"</g>";for(const u of n.roads){const f="M"+u.x+" "+u.y+"L"+u.x2+" "+u.y2;l+=h(u.id,'<path d="'+f+'" stroke="#858e89" stroke-width="7"/><path d="'+f+'" stroke="#fff4cc" stroke-width=".47" stroke-dasharray="3.4 2"/>')}for(const u of n.tracks){o+=h(u.id,xs("M"+u.start+" "+u.y+"H"+u.end)),a+=h(u.id,as(u.id,u.start-6,u.y));for(const f of[u.start,u.end])n.switches.some(m=>ei(n,m).some(x=>x.rail===u&&f===x.x&&x.stub))||(o+=h(u.id,'<path d="M'+f+" "+(u.y-2.3)+'v4.6" stroke="#bc432d" stroke-width="1.4"/>'))}for(const u of n.switches){const[f,m]=ei(n,u),x=Array.from({length:31},(p,v)=>{const M=Gs(n,{rail:u.id,x:v*Oa/30});return(v?"L":"M")+M.x+" "+M.y}).join(""),g=r==null?void 0:r.s.points.includes(u.id);o+=h(u.id,xs(x,g));for(const p of[f,m])if(!p.stub){const v=p.rail.y<(p===f?m:f).rail.y?-1:1;a+=h(u.id,'<circle cx="'+p.x+'" cy="'+p.rail.y+'" r="1.36" stroke="#ffda6a" stroke-width=".59" fill="'+(g?"#087950":"#213e41")+'"/>'+as(u.id+(r?g?" ↗":" ┃":""),p.x,p.rail.y+v*6,g?"#12714e":"#805529"))}}for(const u of n.sites){const f=nc(n,u);s+=h(u.id,'<g transform="translate('+f.x+" "+f.y+')"><rect x="'+-f.w/2+'" y="'+-f.h/2+'" width="'+f.w+'" height="'+f.h+'" rx="1" stroke="white" stroke-width=".5" fill="'+Oy[u.kind]+'"/>'+Vy(u.kind)+as(u.id,0,0,"#213d3f",5.3)+'</g><path stroke="#db8521" stroke-width=".83" d="M'+u.x+" "+(ht(n.tracks,u.rail).y-2.7)+'v5.4"/>')}for(const u of Sd(n))a+=h(u.id,as(u.id,u.x,ht(n.tracks,u.rail).y-6,r!=null&&r.s.closed.includes(u.id)?"#167e4b":"#b33d27",5.6));for(const u of(r==null?void 0:r.s.stock)??e.stock)c+=Hy(n,u,u.id===i);let d="";if(r){const u=r.s.command,f=u.target==="site"?ht(n.sites,u.id):u.target==="track"?{rail:u.id,x:u.x}:void 0;f&&(d='<path pointer-events="none" fill="#ffcc3e" stroke="#294044" stroke-width=".58" d="M'+f.x+" "+(ht(n.tracks,f.rail).y-2.9)+'l-3 -4h1.65v-3h2.7v3h1.65z"/>')}return l+s+o+a+c+d}const ff=(n,e)=>"M"+n.x+" "+n.y+" L"+e.x+" "+e.y,vt=n=>document.getElementById(n),$e=(n,e,t="",i="")=>'<button type="button" data-act="'+n+'" class="'+t+'" title="'+Nt(i||e)+'">'+e+"</button>",_r=(n,e,t,i="text")=>"<label>"+e+'<input data-field="'+n+'" type="'+i+'" value="'+Nt(t)+'" '+(i==="number"?'min="-1000" max="1000" step="0.1"':'maxlength="60"')+"></label>",Wy=(n,e,t)=>'<option value="'+Nt(n)+'"'+(t===n?" selected":"")+">"+Nt(e)+"</option>",Jt=(n,e,t,i)=>"<label>"+e+'<select data-field="'+n+'">'+t.map(([r,o])=>Wy(r,o,i)).join("")+"</select></label>",Ai=(n,e)=>'<div class="pair">'+n+e+"</div>",gn=n=>Math.round(n*10)/10+" m",ji=(n,e,t="Close",i)=>{const r=document.createElement("dialog");r.className="yardDialog",r.innerHTML='<div class="head"><h1>'+Nt(n)+'</h1><button aria-label="Close">×</button></div>'+e+"<footer>"+(i?"<button>Cancel</button>":"")+'<button class="gold">'+t+"</button></footer>";for(const a of r.querySelectorAll("button"))a.onclick=()=>r.close();const o=r.querySelector(".gold");o.onclick=()=>{r.close(),i==null||i()},r.onclose=()=>r.remove(),document.body.append(r),r.showModal()},Xy='<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M5 3v22M11 3v22M11 15C12 9 22 9 22 3M11 24C14 14 27 14 27 3M2 6h12M2 12h10M2 19h10M2 24h10M16 8l5 8M21 5l5 5"/></svg>',Zi=1e-7,fl=(n,e)=>{for(const t of n.spans){const i=(e.x-t.start)*n.dir;if(e.rail===t.rail&&i>=-Zi&&i<=t.length+Zi)return t.offset+i}return 1/0};function qy(n,e){const t=n.spans.find(i=>i.offset+i.length>e+Zi)??n.spans.at(-1);return{rail:t.rail,x:t.start+n.dir*(Math.min(e,n.distance)-t.offset)}}class Ky{constructor(e){He(this,"crossings");He(this,"nodes");He(this,"links");this.map=e,this.nodes=e.switches.flatMap(t=>ei(e,t).map(i=>({...i,id:t.id}))),this.crossings=Sd(e),this.links=e.switches.filter(t=>ei(e,t).every(i=>i.stub)).map(t=>t.id)}trace(e,t,i){const r=[];let{rail:o,x:a}=e,s=0;const l=c=>{r.push({rail:o,start:a,offset:s,length:c}),s+=c};for(let c=0;c<=2*this.nodes.length+1;c++){const h=this.map.tracks.find(m=>m.id===o);if(!h){const m=this.nodes.find(x=>x.id===o&&x.dir===-t);l(t===1?Oa-a:a),o=m.rail.id,a=m.x;continue}let d=t===1?h.end-a:a-h.start,u,f="Buffers · "+h.id;for(const m of this.nodes){if(m.rail!==h)continue;const x=t*(m.x-a);if(x<-Zi||x>d+Zi||x<=Zi&&m.dir!==t)continue;const g=i.includes(m.id);t===m.dir&&(g||m.stub)?(d=Math.max(0,x),u=g?m.id:void 0,f=m.id):t!==m.dir&&g&&!m.stub&&x-22<d&&(d=Math.max(0,x-22.2),u=void 0,f=m.id)}if(l(Math.max(0,d)),!u)return{spans:r,distance:s,dir:t,stop:f};o=u,a=t===1?0:Oa}throw Error("Unbounded route.")}offset(e,t,i){return qy(this.trace(e,t<0?-1:1,i),Math.abs(t))}occupied(e,t){return t.find(i=>i.rail===e.id||this.nodes.some(r=>{if(r.id!==e.id||r.rail.id!==i.rail)return!1;const o=(i.x-r.x)*r.dir;return o>-Pt(i)/2+.001&&o<22+Pt(i)/2}))}parked(e){const t=this.map.tracks.find(i=>i.id===e.rail);return!!t&&e.x>=t.start+Pt(e)/2-Zi&&e.x<=t.end-Pt(e)/2+Zi&&!this.map.switches.some(i=>this.occupied(i,[e]))}clearance(e,t,i,r){let o=1/0;for(const a of this.nodes){if(a.id!==t||(r.includes(t)?i===a.dir:a.stub))continue;const s=a.x+i*((a.dir===i?22:0)+Pt(e)/2+.8),l=this.pathDistance(e,{rail:a.rail.id,x:s},r);Number.isFinite(l)&&Math.abs(l)<Math.abs(o)&&(o=l)}return Number.isFinite(o)?i*Math.max(0,o*i):1/0}pathDistance(e,t,i){for(const r of[1,-1]){const o=fl(this.trace(e,r,i),t);if(isFinite(o))return o*r}return 1/0}limit(e,t,i,r,o){const a=ht(e,o===1?t.at(-1):t[0]),s=this.trace(a,o,i);let l=s.distance,c=s.stop,h="";for(const d of e)if(!t.includes(d.id)){const u=fl(s,d)-Pt(d)/2;u<l&&(l=u,c=h=d.id)}for(const d of this.crossings)if(!r.includes(d.id)){const u=fl(s,d)-4.7;u<l&&(c="Road "+d.id,l=u,h="")}return{distance:Math.max(0,l-Pt(a)/2),stop:c,contact:h,lead:a}}}const pl=1.25;function Yy(n){const e=structuredClone(n.stock).sort((s,l)=>s.rail.localeCompare(l.rail)||s.x-l.x),t=[];let i;for(const s of e)i&&i.rail===s.rail&&Math.abs(s.x-i.x-(Pt(s)+Pt(i))/2)<.001?t.at(-1).push(s.id):t.push([s.id]),i=s;const r=e.find(s=>s.kind==="diesel"),o=t.find(s=>s.includes(r.id)),a=n.goals.find(s=>s.work.length&&o.includes(s.car));return{stock:e,cuts:t,points:[],closed:[],elapsed:0,power:0,brake:1,pressure:1,dir:1,v:0,penalty:0,travel:0,history:[],side:-1,finished:!1,command:a?{car:a.car,target:"site",id:a.work[0].site}:{car:r.id,target:"couple",id:""}}}class jy{constructor(e,t,i){He(this,"net");He(this,"s");He(this,"message","");if(this.map=e,this.task=t,this.net=new Ky(e),this.s=i?JSON.parse(i):Yy(t),i||(this.s.points=[...this.net.links]),i){if(this.s.stock.length!==t.stock.length||this.s.cuts.flat().length!==t.stock.length||new Set(this.s.cuts.flat()).size!==t.stock.length)throw Error("Invalid save.");for(const r of t.stock)Gs(e,this.unit(r.id)),this.cut(r.id);this.guidance()}}unit(e){return ht(this.s.stock,e)}cut(e){const t=this.s.cuts.find(i=>i.includes(e));if(!t)throw Error("No consist for "+e);return t}get engine(){return this.s.stock.find(e=>e.kind==="diesel")}get train(){return this.cut(this.engine.id)}get stopped(){return!this.s.v&&!this.s.power&&this.s.pressure>=.49&&this.s.brake>=.5}get free(){return this.stopped?this.s.service?"Wait for the crew to finish.":"":"Stop with power off and at least 50% brake."}limit(e=this.s.dir){const t=this.s;return this.net.limit(t.stock,this.train,t.points,t.closed,e)}points(e){if(this.free)return this.free;if(this.net.links.includes(e))return e+" joins two track ends. No switch to throw.";const t=this.s,i=ht(this.map.switches,e),r=this.net.occupied(i,t.stock);return r?r.id+" must clear "+e+".":(t.points=t.points.includes(e)?t.points.filter(o=>o!==e):[...t.points,e],e+" · "+(t.points.includes(e)?"Diverging":"Straight"))}road(e){if(this.free)return this.free;const t=this.s;return t.closed.includes(e)?this.net.crossings.some(r=>r.id===e&&t.stock.some(o=>o.rail===r.rail&&Math.abs(o.x-r.x)<Pt(o)/2+4.5))?"Clear the whole crossing first.":(t.closed=t.closed.filter(r=>r!==e),e+" · Road open"):(t.closed.push(e),e+" · Road held")}split(e){if(this.free)return this.free;const t=this.train;if(e<=0||e>=t.length)return"Select a joint on the diesel consist.";const i=t[e-1],r=t[e];return this.s.cuts.push(t.splice(e)),this.train.includes(this.s.command.car)||(this.s.command={car:this.engine.id,target:"couple",id:""}),"Secured and split "+i+" / "+r}join(e=this.s.dir){if(this.free)return this.free;const{contact:t,distance:i}=this.limit(e);if(!t||i>.02)return"Bring the buffers into contact.";const r=this.cut(t),o=this.train;return i>0&&this.move(e*i),this.s.cuts=this.s.cuts.filter(a=>a!==r),e===1?o.push(...r):o.unshift(...r),"Coupled "+t+" · Handbrake off"}available(){const e=[];for(const t of this.s.stock)for(const i of this.map.sites){if(t.rail!==i.rail||Math.abs(t.x-i.x)>pl||No[i.kind]!==t.kind)continue;const r=t.loaded?"unload":"load";ic(i).includes(r)&&e.push({car:t.id,site:i.id,action:r})}return e}start(e){if(this.free)return this.free;const t=this.available().find(i=>!e||e.site===i.site&&e.car===i.car&&e.action===i.action);return t?(this.s.service={...t,time:0},t.car+" · "+t.action+" at "+t.site):"Align a compatible wagon within 1.25 m of the site."}progress(e){let t=0;for(const c of this.s.history){const h=e.work[t];h&&c.car===e.car&&c.action===h.action&&c.site===h.site&&t++}const i=this.unit(e.car),r=this.cut(i.id),o=!e.group||this.task.goals.filter(c=>c.group===e.group).every(c=>r.includes(c.car))&&r.every(c=>this.task.goals.some(h=>h.group===e.group&&h.car===c)),a=e.loaded===void 0||e.loaded===i.loaded,s=i.kind==="diesel"||r!==this.train,l=(!e.rail||e.rail===i.rail&&this.net.parked(i))&&(e.x===void 0||Math.abs(e.x-i.x)<=pl);return{count:t,grouped:o,detached:s,load:a,place:l,done:l&&s&&a&&o&&t===e.work.length}}get complete(){return!!this.task.goals.length&&!this.free&&!this.s.closed.length&&this.task.goals.every(e=>this.progress(e).done)}guidance(){const e=this.s,t=e.command,i=this.unit(t.car),r=e.dir,o=this.limit();let a=1/0,s=t.id;if(t.target==="couple")a=o.contact?o.distance*r:1/0,s="Couple · "+(o.contact||"No wagon");else if(t.target==="clear"){const g=this.unit(r===1?this.train[0]:this.train.at(-1));a=this.net.clearance(g,t.id,r,e.points),s="Clear "+t.id}else{const g=t.target==="site"?ht(this.map.sites,t.id):{rail:t.id,x:t.x};a=this.net.pathDistance(i,g,e.points),s=i.id+" → "+t.id+(t.target==="track"?" · "+t.x+" m":"")}const l=Number.isFinite(a)?a*r:1/0,c=l>o.distance+.04,h=c?o.distance:l,d=Math.abs(e.v),u=this.train.length-1,f=(t.target==="couple"&&!c?.015:.36)+d*.24+Mp(d,1.65/(1+.28*u),e.pressure,1.35+.43*u),m=f+6+d*1.3,x=h<=f?"stop":h<=m?"slow":"approach";return{label:s,flag:x,delta:a,blocked:c,distance:h,reason:c?o.stop:l<-pl?"Reverse":"",ahead:o}}throttle(e){return this.s.service?"Wait for the crew to finish.":(e>0&&(this.s.brake=0),this.s.power=Ue(this.s.power+e,0,5),"")}brake(e=1){this.s.brake=Ue(e,0,1),this.s.power=0}reverse(){return this.free?this.free:(this.s.dir=this.s.dir===1?-1:1,"")}move(e){const t=this.s;for(const i of this.train){const r=this.unit(i);Object.assign(r,this.net.offset(r,e,t.points))}t.travel+=e}tick(){const e=this.s;if(e.finished)return;e.elapsed+=Lt;const t=this.train.length-1,i=Lt/(e.pressure<e.brake?1.35+.43*t:1.9+.58*t);if(e.pressure+=Ue(e.brake-e.pressure,-i,i),e.service){if(e.service.time+=Lt,e.service.time>=6){const{car:h,action:d,site:u}=e.service;this.unit(h).loaded=d==="load",e.history.push({car:h,action:d,site:u}),this.message=h+" · "+(d==="load"?"Loaded":"Unloaded")+" at "+u,delete e.service}return}if(!e.v&&!e.power)return;const r=Math.abs(e.v),o=e.power===1?.165/(1+r*2.1):.31*Math.max(e.power-1,0)/(1+.36*t),a=.049+.009*r+.008*r*r+e.pressure*1.65/(1+.28*t),s=Math.max(0,r+(o-a)*Lt),l=this.limit(),c=Math.min(s*Lt,l.distance);if(c&&this.move(c*e.dir),e.v=s*e.dir,s&&s*Lt>=l.distance){const h=l.contact?Math.ceil(Math.max(0,s*3.6-3))*2:l.stop.startsWith("Road ")?40:30;e.penalty+=h,this.message=l.stop+(h?" · −"+h+" points":" · Buffers together"),e.v=0,this.brake()}}}function Jy(n,e,t,i){t+=i*.38;for(const r of[-1,1]){const o=e+r*.73;n.box(Le,o,.3,t,.15,1.33,.15),n.line(he,fe(o,.805,t),fe(o,.066,t+i*1.18),.151,.142),n.box(Le,o,.038,t+i*.6,.182,.112,1.41),n.cyl(Le,o,.891,t-i*.23,.24,.29,"z"),n.box(Je,o,.784,t-i*.122,.548,.418,.027)}n.box(Mt,e,.784,t,2.622,.419,.218)}function Rh(n,e,t,i,r="#fff1d1",o="#172f34"){n.box(he,t,.86,i,.076,2.08,.076);const a=Me(n,t,2.06,i);a.scale.set(n.scale.x,1,n.scale.z),sr(a,e,0,0,0,1.05,.61,r,o),a.finish()}function Zy(n,e,t){const i=tc(t.map,e),r=Me(n,i.x,0,i.z);r.scale.x=-e.side;const o=2315648,a=16097834,s=e.kind==="warehouse"||e.kind==="platform",l=e.kind==="platform"?"#126987":"#ffcc3c";Rh(r,e.id,3.65,e.kind==="platform"?14:-8.9,l,e.kind==="platform"?"#ffffff":"#21241d");const c=Me(r),h=(d,u,f,m,x,g)=>{const p=yt(r,d,u,f,0,m,x,-ye/2,g);p.scale.x*=r.scale.x};if(s){const d=e.kind==="platform",u=d?.65:1.366,f=d?6:10,m=d?34:20;r.box(11971479,3+f/2,u/2-.15,0,f,u+.3,m),r.box(14338476,3+f/2,u,0,f+.04,.13,m),r.box(qe,3.35,u+.071,0,.14,.01,m),r.box(o,5.8,5.48,0,5.77,.27,m-.3);for(let x=-m/2+2;x<m/2;x+=5.4)r.box(o,6.87,2.87,x,.168,5.22,.165),r.box(o,5.52,5.17,x,4.51,.24,.165),r.line(o,fe(6.86,3.71,x),fe(4.21,5.14,x),.152,.152),r.box(16774077,4.59,5.084,x,1.63,.126,.29);if(d){for(const x of[-10,-4,7]){r.box(Ht,5,1.09,x,.72,.152,2.91),r.box(Ht,5.36,1.411,x,.108,.61,2.91);for(const g of[-1,1])r.box(he,5,.86,x+g,.26,.59,.1);Fn(r,4.45,u+.067,x+2.28).rotation.y=ye}h(e.id,2.866,5.486,2.47,.77,"#135d7b")}else{r.box(11292721,11.85,3.37,0,6.11,7.02,19.7),r.box(he,11.84,6.98,0,6.45,.235,20),r.box(Le,8.75,3.11,0,.13,3.44,4.58);for(const x of[-1,1]){r.box(o,8.71,3.115,x*4.465,.14,3.49,4.25);for(let g=0;g<7;g++)r.box(Gt,8.73,5.934,x*(g*1.337+.76),.2,.82,1.198);for(let g=0;g<8;g++)r.box(g%2?14390091:12814407,5.37,u+.459+Math.floor(g/4)*.8,x*(4+g%4*1.15),1.03,.774,1.09)}c.box(a,0,1.83,0,1.3,.77,1);for(const x of[-1,1])c.box(he,0,1.44,x*.332,1.62,.117,.105);c.box(a,1.58,1.861,0,1.21,.954,1.36),c.box(he,.9,2.5,0,.177,2.3,1.1),c.box(he,1.51,3.63,0,1.36,.13,1.36);for(const x of[-1,1])for(const g of[1.27,1.86])c.cyl(Le,g,1.62,x*.66,.27,.24,"z")}}else if(r.box(12563611,9,-.24,0,12,.35,19.9),e.kind==="grain"){for(const d of[-4.05,4.05]){r.cyl(Je,10.1,7.24,d,3.71,14.52,"y",18),r.cyl(a,10.1,11,d,3.747,2.24,"y",18),r.cyl(Ce,10.1,15.23,d,3.813,1.51,"y",18,.164);for(const u of[1.65,6,9.58,14.5])r.torus(he,10.1,u,d,3.741,.059,"y");for(const u of[-1,1])r.box(Ce,6.21,7.51,d+u*.39,.086,15,.075);for(let u=0;u<36;u++)r.box(Ce,6.19,.3+u*.41,d,.08,.078,.8);r.line(Ce,fe(10,15.7,d),fe(0,9.21,0),.31)}r.box(o,4.21,5.15,0,1.33,10.53,2.77),r.box(o,2.37,9.91,0,7.75,.382,3.3),r.box(a,0,8.36,0,2.2,2.95,2.27),r.cyl(a,0,6.42,0,.48,1.2,"y",12,2.18),c.cyl(he,0,5.45,0,.35,1.02);for(let d=0;d<5;d++)c.cyl(Ce,0,5.04+.156*d,0,.41,.06);c.cyl(qe,0,4.96,0,.43,.094)}else if(e.kind==="oil"){for(const d of[-4.41,4.41]){r.cyl(Je,10,4.31,d,3.8,8.87,"y",24);for(const u of[2.14,6.61])r.cyl(Ht,10,u,d,3.83,.94,"y",24);r.torus(Ce,10,9.38,d,3.72,.044,"y");for(let u=0;u<18;u++)r.cyl(he,10+3.72*Math.cos(u*ye/9),8.97,d+3.72*Math.sin(u*ye/9),.037,.89);r.line(Ce,fe(6.85,.58,d),fe(4.38,.58,0),.135)}r.box(Ht,4.38,.68,0,2.61,1.41,1.78),r.torus(Mt,3.03,1.1,0,.36,.046,"x"),c.line(Le,fe(3.3,.78,0),fe(1.22,1.4,0),.08)}else{for(const d of[-3.46,4.41]){for(const u of[-7.45,7.45])r.box(a,d,4,u,.43,8.33,.446);r.box(a,d,8.09,0,.652,.74,16.07)}r.box(o,1,8.65,0,10.94,.917,1.531);for(const d of[-2.5,2.5])c.box(Le,0,5.83,d,.057,4.88,.055);c.box(a,0,3.791,0,.843,.309,6.78);for(let d=0;d<4;d++)for(let u=0;u<6;u++)r.box(u%2?15176515:16366183,7.36+.47*u,.13+d*.364,0,.451,.349,11.12)}if(e.kind!=="platform"){const d=e.kind==="warehouse"?5.49:6.91;Fn(r,4.13,e.kind==="warehouse"?1.434:-.063,d,!0).rotation.y=ye;for(const u of[-1,1])r.box(qe,2.18,-.109,u*1.25,1.39,.053,.14);e.kind!=="oil"&&h(e.id+" · "+wo[e.kind],e.kind==="warehouse"?2.86:e.kind==="timber"?-4.53:-1.527,e.kind==="warehouse"?5.49:e.kind==="timber"?8.62:8.87,4.96,.76,"#145556")}return c.finish(),r.finish(),()=>{const d=t.s.service,u=(d==null?void 0:d.site)===e.id,f=u?d.time/6:0,m=Math.sin(ye*f);c.visible=e.kind==="grain"||e.kind==="timber"||!!u,e.kind==="warehouse"&&(c.position.x=2.02+3.85*((d==null?void 0:d.action)==="load"?1-f:f)),e.kind==="grain"&&(c.position.y=-.855*m),e.kind==="timber"&&(c.position.y=.65*m),u&&(c.position.z=t.unit(d.car).x-e.x)}}function $y(n,e){const t=e.map,i=oc(t),r=Me(n),o=Me(n);r.box(9546298,-i.y,-.45,i.x,i.h+950,.54,i.w+950);for(const u of[-1,1])for(let f=0;f<i.w+140;f+=6){const m=-i.y+u*(i.h/2+De()*10),x=i.x-i.w/2-70+f;if(De()<.78&&tn(o,m,x,7+De()*8,De()<.59),hn(o,m-u*2,x,1.1+De()),f%36===0){const g=8+De()*13;o.box(f%72?14987892:15784110,m+u*23,g/2,x,13,g,27),o.box(12080177,m+u*23,g,x,13.6,.75,27.6);for(let p=2;p<g-1;p+=3.1)for(let v=-4;v<=4;v++)o.box(Gt,m+u*16.46,p,x+v*2.794,.11,1.58,1.283)}}for(const u of[-1,1])for(let f=0;f<i.h+90;f+=4)tn(o,-i.y-i.h/2-45+f,i.x+u*(i.w/2+De()*12),6+De()*11,De()<.38);const a=t.roads.map(u=>({x:(u.x+u.x2)/2,y:(u.y+u.y2)/2,w:Math.abs(u.x-u.x2)+8,h:Math.abs(u.y-u.y2)+8}));a.push(...t.sites.map(u=>nc(t,u)));for(const u of t.switches){const[f,m]=ei(t,u);a.push({x:(f.x+m.x)/2,y:(f.rail.y+m.rail.y)/2,w:66,h:25})}const s=(u,f,m)=>!a.some(x=>Math.abs(x.x-u)<x.w/2+m&&Math.abs(x.y-f)<x.h/2+m),l=(u,f,m)=>s(u,f,m)&&!t.tracks.some(x=>Math.abs(x.y-f)<3+m&&u>=x.start-3-m&&u<=x.end+3+m);for(const u of t.tracks)for(const f of[-1,1])for(let m=u.start+6;m<u.end;m+=7){const x=-(u.y+f*(10+De()*3));l(m,-x,3.4)&&(f===-1&&De()<.65&&tn(o,x,m,7+De()*9,!0),De()<.65&&hn(o,x+f,m,1+De()*1.2))}for(const u of t.roads)if(u.y===u.y2){let f=!1;for(let m=Math.min(u.x,u.x2)+12;m<Math.max(u.x,u.x2)-7;m+=27){const x=u.y<=i.y?1:-1,g=-u.y+x*5;if(!l(m,-g,.55)||(o.cyl(he,g,3.27,m,.085,6.87),o.box(he,g-x*.9,6.67,m,1.94,.11,.12),o.box(Je,g-x*1.81,6.57,m,.95,.18,.35),f||!l(m+8,u.y-x*11,6.6)))continue;f=!0,o.box(9868423,g+x*3,-.24,m+8,8,.31,14);const p=Fp(u.y<=i.y?0:1);p.position.set(g+x*2,-.08,m+8),p.rotation.y=ye/2,n.add(p)}}const c=new Mh,h=Math.min(72,Math.round(39e3/t.tracks.reduce((u,f)=>u+f.end-f.start,0)));for(const u of t.tracks)for(let f=0;f<(u.end-u.start)*h;f++){const m=u.start+De()*(u.end-u.start),x=(f%2?1:-1)*(1.85+De()**1.6*5.7),g=-u.y+x;if(!s(m,-g,.27))continue;const p=(.22+.37*De()**2)*Math.min(1,Math.abs(x)-1.15);Cp(c,g,m,p,f%14===0)}c.build(n,!0);const d=t.sites.map(u=>Zy(n,u,e));for(const u of t.switches){const f=e.net.nodes.filter(m=>m.id===u.id);for(const m of f){const x=Me(n,-m.rail.y,0,m.x),g=f.find(v=>v!==m);x.scale.set(Math.sign(g.rail.y-m.rail.y),1,m.dir);const p=ny(x,Oa/2,m.stub);if(p){Rh(x,u.id,3.92,1.78);const v=Me(x,4,.18,.65);v.cyl(qe,0,.676,0,.051,1.37),v.cyl(Le,0,1.29,0,.078,.338),v.finish(),d.push(()=>{const M=+e.s.points.includes(u.id);p(M),v.rotation.z=(M-.5)*1.62})}x.finish()}}for(const u of t.tracks){const f=e.net.nodes.filter(x=>x.rail===u);let m=u.start;for(const x of f.filter(g=>!g.stub).sort((g,p)=>g.x-p.x))rf(n,-u.y,m,x.x-(x.dir===1?0:17)),m=x.x+(x.dir===1?17:0);rf(n,-u.y,m,u.end);for(const x of[-1,1]){const g=x===1?u.end:u.start;f.some(p=>p.stub&&p.x===g)||(Jy(r,-u.y,g,x),Rh(r,u.id,-u.y+3.77,g,"#124a59","#fff4cd"))}}for(const u of t.roads){const f=u.x!==u.x2,m=Math.hypot(u.x-u.x2,u.y-u.y2),x=Me(n,-(u.y+u.y2)/2,f?-.071:-.064,(u.x+u.x2)/2);f||(x.rotation.y=ye/2),x.box(7764601,0,-.16,0,7.4,.32,m);for(let g=-m/2+2;g<m/2-1;g+=5)x.box(Je,0,.008,g,.109,.01,2.26);for(const g of[-1,1])x.box(12564908,3.58*g,.011,0,.22,.088,m);x.finish()}for(const u of e.net.crossings){const f=tc(t,u).x;r.box(6842984,f,-.045,u.x,5.9,.056,7.7);for(const m of[-1,1]){const x=Me(n,f+m*3.72,0,u.x+m*5);x.box(Le,0,1.23,0,.12,2.63,.12),sr(x,u.id,0,1.23,0,1,.5);for(const v of[-1,1])x.box(Je,0,2.58,0,.136,1.36,.14,0,0,v*.85);const g=Me(x,0,1.921,0),p=new Mn;g.add(new St(new Bs(.213,10,7),p)),d.push(()=>{p.color.set(e.s.closed.includes(u.id)?2490225:16721937)}),x.finish()}}return r.finish(!1),o.finish(),()=>d.forEach(u=>u())}function Qy(n,e){const t=e.s,i=new Gf,r=new An(51,1,.075,410),o=new cp({canvas:n,antialias:!0}),a=Rp(i,o),s=$y(i,e),l=Ip(e.engine.id),c=Lp(l.m),h=Fn(l.m,0,1.74,3.17,!1),d=Pp(i),u=new Map,f=t.stock.map(X=>{const le=X.kind==="box"?Up(X.id):null,F=X.kind==="hopper"?Bp(X.id):null,J=X.kind==="flat"?zp(X.id):null,q=le??F??J??(X.kind==="diesel"?l:Np(X.id)),me=q.m;return u.set(X.id,me),i.add(me),()=>{var A;const de=j=>tc(e.map,e.net.offset(X,j,t.points)),V=X.kind==="diesel"?2.93:3.75,Q=de(-V),ue=de(V);me.position.set((Q.x+ue.x)/2,0,(Q.z+ue.z)/2);const _e=me.rotation.y=Math.atan2(ue.x-Q.x,ue.z-Q.z);for(const{axle:j,offset:Z}of q.wheels){const R=de(Z),D=R.x-me.position.x,U=R.z-me.position.z;j.position.set(D*Math.cos(_e)-U*Math.sin(_e),.46,U*Math.cos(_e)+D*Math.sin(_e)),j.rotation.set((e.train.includes(X.id)?t.travel:0)/.46,R.yaw-_e,0,"YXZ")}const I=e.cut(X.id);if(q.link.rotation.x=I.indexOf(X.id)>0?-ye/2:0,"handwheels"in q)for(const j of q.handwheels)j.rotation.x=I===e.train?7.78:0;const pe=((A=t.service)==null?void 0:A.car)===X.id?t.service:null,be=pe?Math.min(1,pe.time,6-pe.time):0;if(le){le.crates.visible=X.loaded;const j=pe?ht(e.map.sites,pe.site).side:0;le.door.position.z=j===1?-3.13*be:0,le.otherDoor.position.z=j===-1?-3.13*be:0}if(F)for(const[j,Z]of F.lids.entries())Z.position.z=(j===0?1:-1)*(2.75-1.99*be);if(J){const j=t.history.some(Z=>Z.car===X.id&&Z.action==="load");J.logs.visible=X.loaded&&!j,J.boards.visible=X.loaded&&j}}}),m=new ResizeObserver(()=>{const X=n.clientWidth,le=n.clientHeight;!X||!le||(o.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/(X*le)))),o.setSize(X,le,!1),r.aspect=X/le,r.updateProjectionMatrix())});m.observe(n);const x=(X,le,F,J)=>{const q=u.get(X.id);return fe(le,F,J).applyQuaternion(q.quaternion).add(q.position)},g=()=>{const X=t.command,le=e.train;return X.target==="couple"?e.unit(t.dir>0?le.at(-1):le[0]):X.target==="clear"?e.unit(t.dir>0?le[0]:le.at(-1)):e.unit(X.car)};let p=0,v=30,M=.34,_=-2.33,C=ye,T=-.21,L=.69,k=.69;const S=fe(0,0,0);let y,P=t.dir===1?ye:0,N=1;const Y=[];function ie(X,le){function F(de,V){const Q=de.end*bo(Pt(de.car)),ue=V.end*bo(Pt(V.car)),_e=e.net.pathDistance(de.car,V.car,t.points)+ue-Q;if(Number.isFinite(_e)){const I=Math.ceil(Math.abs(_e)/3);for(let pe=0;pe<I;pe++){const be=tc(e.map,e.net.offset(de.car,Q+_e*pe/I,t.points));Y.push(fe(be.x+de.side*2.39*Math.cos(be.yaw),0,be.z-de.side*2.39*Math.sin(be.yaw)))}}Y.push(x(V.car,V.side*2.39,0,ue))}if(X.side===le.side){F(X,le);return}const J=[1,-1].map(de=>{const V=e.unit(de>0?e.train.at(-1):e.train[0]),Q=Math.abs(e.net.pathDistance(X.car,V,t.points))+Math.abs(e.net.pathDistance(V,le.car,t.points))+(e.limit(de).contact&&e.limit(de).distance<2?1e4:0);return{car:V,end:de,score:Q}}),{car:q,end:me}=J.sort((de,V)=>de.score-V.score)[0];F(X,{car:q,end:me,side:X.side});for(const de of[X.side,le.side])Y.push(x(q,de*2.39,0,me*(Pt(q)/2+1.3)));F({car:q,end:me,side:le.side},le)}const te=(X,le)=>{const F=g(),J=u.get(F.id),q=F===e.engine?t.command.target==="clear"?-t.dir:t.dir:e.train.indexOf(F.id)<e.train.indexOf(e.engine.id)?-1:1,me=q*bo(Pt(F)),de=x(F,t.side*ja,0,me);if((y==null?void 0:y.car)!==F||y.end!==q||y.side!==t.side){const I={car:F,side:t.side,end:q===1?1:-1};y&&ie(y,I),y=I}const V=Y[0];let Q=!1;if(V){N=Math.max(0,N-X*3);const I=S.distanceTo(V);I<.07?Y.shift():N||(Q=!0,S.lerp(V,Math.min(1,X*3.6/I)))}else N=Math.min(1,N+X*3),N===1?S.copy(de):S.lerp(de,Math.min(1,X*8));const ue=V?Math.atan2(S.x-V.x,S.z-V.z):J.rotation.y,_e=(t.dir>0?ye:0)-P;return P+=Ue(_e,-X*5.9,X*5.9),d({pos:S,side:t.side,end:q,visible:p!==2,elapsed:t.elapsed,yaw:N?J.rotation.y:ue,walking:Q,climb:N,facing:P,sign:N===1?le:void 0,watch:!0}),F};function ne(X,le){for(const q of f)q();s(),h.visible=p!==1,h.rotation.y=t.dir===1?-ye/2:ye/2,c.update({...t,running:!0,air:1,starter:0,battery:!0,parked:!1}),l.lights(!0),l.hose.visible=e.train.at(-1)!==e.engine.id;const F=te(X,le);let J=l.m.position;if(p===0||p===3)p===3?J=u.get(F.id).position:J=x(e.engine,0,0,e.train.length>1?e.train.indexOf(e.engine.id)<e.train.length/2?5:-5:0),r.position.set(Math.sin(_)*Math.cos(M)*v,Math.sin(M)*v,Math.cos(_)*Math.cos(M)*v).add(J),r.lookAt(J.x,1.48,J.z);else if(p===1){k+=(L-k)*(1-Math.exp(-10*X));const q=Ue((Math.abs(k)-.77)/1.24,0,1);for(const[me,de]of l.panes.entries())de.position.y=3.201-Ue((me?1:-1)*k-.9,0,1)*1.15;r.position.copy(x(e.engine,k,3.49-.29*q,3.087+q*.29)),r.rotation.set(T,l.m.rotation.y+C,0,"YXZ")}else J=S,r.position.copy(S).setY(1.69+.573*N),r.rotation.set(T,u.get(F.id).rotation.y+C,0,"YXZ");r.fov=p===1||p===2?68:48,r.updateProjectionMatrix(),a(J.x,J.z),o.render(i,r)}let se,$;return n.onpointerdown=X=>{n.setPointerCapture(X.pointerId),se={x:X.clientX,y:X.clientY,moved:!1}},n.onpointermove=X=>{if(!se)return;const le=X.clientX-se.x,F=X.clientY-se.y;!se.moved&&Math.hypot(le,F)<3||(se={x:X.clientX,y:X.clientY,moved:!0},p===1||p===2?(C-=le*.005,T=Ue(T-F*.005,-1.38,1.2)):(_-=le*.006,M=Ue(M+F*.006,.095,1.56)))},n.onpointerup=X=>{if(p===1&&se&&!se.moved){const le=new np,F=n.getBoundingClientRect();le.setFromCamera(new Ae((X.clientX-F.left)*2/F.width-1,1-(X.clientY-F.top)*2/F.height),r);const J=le.intersectObjects(c.targets,!1)[0],q=J&&c.keys.get(J.object);q&&($==null||$(q))}se=void 0},n.onwheel=X=>{X.preventDefault(),v=Ue(v*Math.exp(X.deltaY*.0015),5,135)},{view:ne,setLever(X){$=X},camera(X){p=X,C=t.dir>0?ye:0,T=-.18,X===3&&(v=13,M=.28,_=t.side*1.31),X===0&&(v=30,M=.34,_=-2.33)},get mode(){return p},get walking(){return!!Y.length||N<1},window(X){if(p!==1)return;const le=X*(Math.cos(C)<0?-1:1);L=X===0||L*le<-1?.69:le*2.02},flip(){C+=ye,T=-.18},dispose(){m.disconnect(),i.traverse(X=>{var le;if(X instanceof Xh&&X.dispose(),X instanceof St){X.geometry.dispose();for(const F of[X.material].flat())(le=F.map)==null||le.dispose(),F.dispose()}}),o.dispose()}}}const e3="<h3>Driving</h3><p>Right on the map is positive. W adds power and releases the brake. S reduces power. [ and ] select 20% brake steps. Space requests full brake. Stop with power off and at least 50% brake to reverse with X or work equipment.</p><p>Drag to look, scroll to zoom. C changes camera. F looks back. In the cab use A and D to lean, Z to centre. T looks from the flagman’s step. U changes side.</p><h3>Yard work</h3><p>Use the panel or select switches and crossings on the plan. Hold road traffic before moving across. Reopen the road once clear. Switches lock while occupied.</p><p>Choose a wagon and target, then send the flagman. You can also click the wagon and then a spot on the live plan. Circles mean approach, low sweeps mean slow, raised means stop. Brake early. E couples touching buffers. Click a joint to cut and secure the detached part. R starts work on an aligned wagon. Each visit takes six seconds. O shows the order.</p><p>Each task saves separately in this browser. Tab hides the crew panel. M toggles the plan. Esc pauses.</p>",pf=["External","Cab","Flagman","Wagon"];function t3(n,e,t,i){const r=n.tasks[e],o=Wp(n,e);let a;try{a=new jy(n,r,t)}catch{return ji("Unreadable shift","<p>The saved progress could not be loaded. Start again from the task positions?</p>","Restart",()=>{localStorage.removeItem(o),vt("launch").querySelector("button").click()}),!1}const s=a.s,l=document.createElement("div");l.id="openShift",l.innerHTML='<div class="yardTop">'+$e("exit","‹ Editor")+'<div class="name"><small>'+Nt(n.name)+"</small><strong>"+Nt(r.name)+'</strong></div><span class="stretch"></span>'+$e("order","Order · O")+$e("map","Plan · M")+$e("crew","Crew")+$e("mute","Sound")+$e("help","?","mini","Controls")+$e("pause","Ⅱ","mini","Pause")+'</div><div class="workbench"><section id="driving"><div id="stage"><canvas aria-label="Open shift. Drag to look around." id="custom"></canvas><div id="cameraButtons">'+pf.map((J,q)=>$e("cam:"+q,J)).join("")+'</div><div id="status" role="status" hidden></div><div id="readout"></div><div id="throttle">'+$e("reverse","X · →")+$e("down","−","mini","Reduce power")+$e("up","+","mini","Increase power")+$e("less","[","mini","Reduce brake")+$e("stop","Brake","stopKey","Space")+$e("more","]","mini","Increase brake")+'</div></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="'+zy(n)+'"></svg><span id="planNote"></span></div></section><aside id="crewPanel"><div id="flag"></div><div id="team"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>',document.body.append(l);const c=vt("custom");let h;try{h=Qy(c,a)}catch(J){throw l.remove(),J}const d=new Gp,u=new AbortController,f=u.signal;let m=performance.now(),x=0,g=0,p=0,v=0,M=0;const _=J=>l.querySelector('[data-act="'+J+'"]'),C=J=>{if(!J)return;const q=vt("status");q.hidden=!1,q.textContent=J,M=performance.now()+2800};function T(){try{s.finished?localStorage.removeItem(o):localStorage.setItem(o,JSON.stringify(s))}catch{C("Browser storage full. This shift could not be saved.")}g=s.elapsed+2}function L(){T(),u.abort(),cancelAnimationFrame(v),d.close(),h.dispose(),l.remove(),i()}function k(){T(),ji("Shift paused","<p>"+Nt(r.name)+" · "+Math.floor(s.elapsed/60)+" min "+Math.floor(s.elapsed%60)+' s</p><div class="controls">'+$e("restart","Restart shift","remove")+$e("exit","Return to editor","pale")+"</div>","Resume");const J=document.querySelector("dialog[open]");J.querySelector('[data-act="exit"]').onclick=()=>{J.close(),L()},J.querySelector('[data-act="restart"]').onclick=()=>{J.close(),ji("Restart shift?","<p>Clear progress for this task and restore its starting positions?</p>","Restart",()=>{s.finished=!0,L(),vt("launch").querySelector("button").click()})}}function S(){const J=r.goals.map(q=>{const me=a.progress(q),de=(V,Q)=>'<div class="criterion '+(Q?"met":"")+'">'+(Q?"✓":"○")+" &nbsp;"+Nt(V)+"</div>";return"<h3>"+q.car+" · "+ec[a.unit(q.car).kind]+"</h3>"+q.work.map((V,Q)=>de((V.action==="load"?"Load":"Unload")+" at "+V.site,Q<me.count)).join("")+(q.rail?de("Finish on "+q.rail+(q.x!==void 0?" at "+gn(q.x):""),me.place):"")+(q.loaded!==void 0?de(q.loaded?"Loaded":"Empty",me.load):"")+(q.group?de("Coupled group "+q.group,me.grouped):"")+(a.unit(q.car).kind!=="diesel"?de("Detached and secured",me.detached):"")}).join("");ji(r.name,"<p>"+Nt(n.name)+" · "+Math.floor(s.elapsed/60)+" min "+Math.floor(s.elapsed%60)+" s · "+s.penalty+' penalty points</p><svg class="orderPlan" viewBox="'+By(n)+'">'+Ah(n,r,"",s.command.car,a)+"</svg>"+(J?"<p>Finish stopped with the road open. Work in any order across wagons.</p>"+J:"<p>No fixed goals. Use the crew panel to split and assemble trains.</p>")+(s.history.length?"<h3>Completed work</h3>"+s.history.map(q=>"<div>"+q.car+" · "+q.action+" · "+q.site+"</div>").join(""):""))}function y(J){h.camera(J),pf.forEach((q,me)=>_("cam:"+me).classList.toggle("active",me===J))}function P(){vt("live").innerHTML=Ah(n,r,"",s.command.car,a),p=s.elapsed+.13}function N(J,q){const me=vt(J);me.dataset.mark!==q&&(me.innerHTML=q,me.dataset.mark=q)}function Y(J=s.command.car,q=s.command.target+":"+s.command.id){const me=a.train.map(ue=>[ue,ue]),de=a.unit(J),V=[...n.sites.filter(ue=>No[ue.kind]===de.kind).map(ue=>["site:"+ue.id,ue.id+" · "+wo[ue.kind]]),["couple:","Buffer contact"],...n.tracks.map(ue=>["track:"+ue.id,"Spot on "+ue.id]),...n.switches.filter(ue=>!a.net.links.includes(ue.id)).map(ue=>["clear:"+ue.id,"Clear "+ue.id])];V.some(ue=>ue[0]===q)||(q=V[0][0]);let Q="";if(q.startsWith("track:")){const ue=ht(n.tracks,q.slice(6));Q=_r("place","Centre on "+ue.id+" (m)",s.command.target==="track"&&s.command.id===ue.id?s.command.x:Math.round((ue.start+ue.end)/2),"number")}vt("team").innerHTML="<h3>Flagman</h3>"+Ai(Jt("car","Vehicle",me,J),Jt("target","Move to",V,q))+Q+'<div class="controls">'+$e("send","Send flagman","pale")+$e("side","Other side","pale","Change side at rest (U)")+"</div>"}const ie=J=>l.querySelector('[data-field="'+J+'"]').value;l.onchange=J=>{const q=J.target.dataset.field;(q==="car"||q==="target")&&Y(ie("car"),ie("target"))};const te=J=>{if(a.free)return a.free;if(J.target==="track"){const q=ht(n.tracks,J.id);if(!Number.isFinite(J.x)||J.x<q.start||J.x>q.end)return"Enter a position between "+q.start+" and "+q.end+" m."}return s.command=J,Y(),"Flagman · "+a.guidance().label};function ne(){const J=a.guidance(),q=s.service,me=J.ahead,de=h.walking?"Walking":J.flag==="stop"?"Stop":J.flag==="slow"?"Slow":"Approach",V=q?q.car+" · "+q.action+" · "+Math.ceil(6-q.time)+" s":J.label,Q=Number.isFinite(J.delta)?(J.delta<-.05?"← ":J.delta>.05?"→ ":"")+gn(Math.abs(J.delta)):s.command.target==="couple"?"No contact ahead":"Check route",ue=J.reason==="Reverse"?"Reverse":J.reason?"Limit · "+J.reason+" · "+gn(me.distance):"Limit · "+me.stop+" · "+gn(me.distance);N("flag",'<div class="reading"><b>⚑ '+de+"</b><span>"+Nt(Q)+"</span></div><strong>"+Nt(V)+"</strong><div>"+Nt(ue)+"</div>"),N("readout",'<div class="speed">'+(Math.abs(s.v)*3.6).toFixed(1)+" <span>km/h</span></div><div><small>Power "+s.power+'</small><i><em style="width:'+s.power*20+'%"></em></i></div><div><small>Cylinder '+Math.round(s.pressure*100)+'%</small><i><em style="background:#f78756;width:'+s.pressure*100+'%"></em></i></div>'),_("reverse").textContent="X · "+(s.dir===1?"REV →":"← FWD"),_("stop").textContent="Brake "+Math.round(s.brake*100)+"%",N("controls",'<h3>Route</h3><div class="routes">'+n.switches.filter(A=>!a.net.links.includes(A.id)).map(A=>{const j=s.points.includes(A.id),Z=a.net.occupied(A,s.stock);return $e("point:"+A.id,"<b>"+A.id+"</b> "+(j?"↗ "+A.to:"┃ "+A.from)+(Z?" · "+Z.id:""),j?"lined":"",Z?"Locked by "+Z.id:"Switch "+A.from+" / "+A.to)}).join("")+[...new Set(a.net.crossings.map(A=>A.id))].map(A=>$e("road:"+A,A+(s.closed.includes(A)?" · Open road":" · Hold road"),s.closed.includes(A)?"lined":"")).join("")+"</div>");const _e=(A,j)=>'<div class="cut">'+A.map((Z,R)=>(R>0&&j?$e("cut:"+R,"✂","joint","Secure and split "+A[R-1]+" / "+Z):"")+'<button data-act="watch:'+Z+'" title="'+(a.unit(Z).loaded?"Loaded":"Empty")+'" class="chip" style="background:'+wd[a.unit(Z).kind]+'">'+Z+(a.unit(Z).loaded?" •":"")+"</button>").join("")+"</div>",I=s.cuts.filter(A=>A!==a.train),pe=[1,-1];N("stock","<h3>Consist · cut at a joint</h3>"+_e(a.train,!0)+pe.map(A=>{const j=a.limit(A);return j.contact&&j.distance<=.02?$e("join:"+A,"Couple "+j.contact+" · E","gold"):""}).join("")+(I.length?"<h3>Secured</h3>"+I.map(A=>_e(A,!1)).join(""):"")),N("ops",q?"<p>"+Nt(V)+"</p>":a.available().map((A,j)=>$e("service:"+j,(A.action==="load"?"Load ":"Unload ")+A.car+" at "+A.site+(j===0?" · R":""),"gold")).join(""));const be=r.goals.filter(A=>a.progress(A).done).length;N("record",a.complete?$e("finish","Finish shift","gold"):$e("order",r.goals.length?be+" / "+r.goals.length+" goals · View order":"Free shunt · View record","pale")+(be&&be===r.goals.length&&s.closed.length?"<p>Reopen the road to finish.</p>":""))}function se(J){d.start();const[q,me]=J.split(":");let de="";switch(q){case"exit":L();return;case"pause":k();return;case"mute":d.muted=!d.muted,_("mute").textContent=d.muted?"Muted":"Sound";break;case"order":S();return;case"help":ji("Open shift controls",e3+"<p>L opens the yard rules.</p>");return;case"rules":{const V=yh.slice(yh.indexOf("## Yard editor")).trim().split(/\n\n+/).map(Q=>Q.startsWith("## ")?"<h2>"+Nt(Q.slice(3))+"</h2>":"<p>"+Nt(Q)+"</p>").join("");ji("Yard rulebook",V);return}case"crew":l.classList.toggle("noCrew");break;case"map":l.classList.toggle("noMap");break;case"cam":y(Number(me));break;case"view":y((h.mode+1)%4);break;case"turn":h.flip();break;case"window":h.window(Number(me));break;case"side":a.free?de=a.free:s.side=s.side===1?-1:1;break;case"point":de=a.points(me);break;case"road":de=a.road(me);break;case"watch":if(a.train.includes(me))Y(me),l.classList.remove("noCrew"),vt("crewPanel").scrollTop=0,de="Choose a move for "+me;else{const V=a.unit(me),Q=Gs(n,V);de=me+" · "+V.rail+" · "+gn(Q.x)+(V.loaded?" · Loaded":" · Empty")}break;case"send":{const[V,Q]=ie("target").split(":");de=te({car:ie("car"),target:V,id:Q,x:V==="track"?Number(ie("place")):void 0});break}case"cut":de=a.split(Number(me)),Y();break;case"join":de=a.join(me?Number(me):a.limit().distance<=.02&&a.limit().contact?s.dir:s.dir===1?-1:1),Y();break;case"service":de=a.start(a.available()[Number(me||0)]);break;case"up":de=h.walking?"Wait for the flagman to board.":a.throttle(1);break;case"down":de=a.throttle(-1);break;case"stop":a.brake();break;case"less":case"more":a.brake(Ue(Math.round(s.brake*5)+(q==="more"?1:-1),0,5)/5);break;case"reverse":de=a.reverse();break;case"finish":if(!a.complete)break;s.finished=!0,T(),ji("Shift complete","<p>"+Nt(r.name)+" · "+Math.floor(s.elapsed/60)+" min "+Math.floor(s.elapsed%60)+" s</p><p>"+s.history.length+" operations · "+s.penalty+" penalty points · Score "+Math.max(0,100-s.penalty)+"/100</p>","Return to editor"),document.querySelector("dialog[open]").addEventListener("close",L,{once:!0});return}de&&C(de),ne(),P()}h.setLever(J=>{if(J==="Horn"){d.start(),d.tone(220,.5);return}const q={Brake:"stop",Power:"up",Reverser:"reverse",Order:"order",Radio:"service"}[J];q&&se(q)});const $=l.querySelector("#live");function X(J){var V;const q=(V=J.target.closest("[data-piece]"))==null?void 0:V.dataset.piece,me=n.tracks.find(Q=>Q.id===q);if(!me)return;const de=new DOMPoint(J.clientX,J.clientY).matrixTransform($.getScreenCTM().inverse());return{rail:me.id,x:Ue(Math.round(de.x),me.start,me.end)}}$.onpointerdown=()=>{p=s.elapsed+.5},$.onpointermove=J=>{const q=X(J);vt("planNote").textContent=q?ie("car")+" → "+q.rail+" · "+gn(q.x):""},$.onpointerleave=()=>{vt("planNote").textContent=""},l.onclick=J=>{var Q,ue,_e;const q=J.target,me=(Q=q.closest("[data-act]"))==null?void 0:Q.dataset.act;if(me){se(me);return}const de=(ue=q.closest("[data-piece]"))==null?void 0:ue.dataset.piece,V=(_e=q.closest("[data-unit]"))==null?void 0:_e.dataset.unit;if(V)se("watch:"+V);else if(de){if(n.switches.some(I=>I.id===de))se("point:"+de);else if(a.net.crossings.some(I=>I.id===de))se("road:"+de);else if(n.tracks.some(I=>I.id===de)){const I=X(J);I&&C(te({car:ie("car"),target:"track",id:I.rail,x:I.x}))}else if(n.sites.some(I=>I.id===de)){const I=ht(n.sites,de),pe=[ie("car"),...a.train].find(be=>a.unit(be).kind===No[I.kind]);pe?(Y(pe,"site:"+I.id),se("send")):C("No compatible wagon in the consist.")}}};const le={Space:"stop",KeyX:"reverse",KeyW:"up",KeyS:"down",KeyU:"side",KeyO:"order",KeyR:"service",KeyE:"join",KeyC:"view",KeyT:"cam:2",KeyF:"turn",KeyM:"map",KeyK:"send",KeyA:"window:-1",KeyD:"window:1",KeyZ:"window:0",BracketLeft:"less",BracketRight:"more",Escape:"pause",KeyL:"rules",KeyH:"help",Tab:"crew"};window.addEventListener("keydown",J=>{document.querySelector("dialog[open]")||/INPUT|SELECT/.test(J.target.tagName)||J.altKey||J.metaKey||J.ctrlKey||le[J.code]&&(J.preventDefault(),J.repeat||se(le[J.code]))},{signal:f}),window.addEventListener("pagehide",T,{signal:f}),window.addEventListener("blur",()=>{(s.power||s.v)&&!document.querySelector("dialog[open]")&&k()},{signal:f});function F(J){const q=!!document.querySelector("dialog[open]"),me=Ue((J-m)/1e3,0,.1);if(m=J,!q){for(x+=me;x>=Lt;)a.tick(),x-=Lt;h.view(me,a.guidance().flag),a.message&&(C(a.message),a.message=""),J>M&&(vt("status").hidden=!0),p<s.elapsed&&P(),ne(),g<=s.elapsed&&T()}d.update({...s,running:!0,starter:0},q),v=requestAnimationFrame(F)}return Y(),y(0),P(),ne(),v=requestAnimationFrame(F),t&&(h.view(0,a.guidance().flag),k()),!0}const mf={select:["Select","M5 3l14 11-6 1 4 6-3 1-4-6-4 4z"],track:["Track","M2 8h20M2 16h20M5 5v14M12 5v14M19 5v14"],switch:["Switch","M2 17h20M2 17C14 17 12 6 22 6M5 14v6M16 14v6M15 5l4 6"],road:["Road","M2 6h20M2 18h20M2 12h4m4 0h4m4 0h4"],platform:["Platform","M3 6h18v3H3zM6 9v8m12-8v8M2 17h20v3H2z"],industry:["Industry","M2 20V9l6 4V9l6 4V9l3 2V4h3l2 16zM6 16h2m3 0h2m3 0h2"],car:["Vehicle","M2 5h20v11H2zM8 6v10M16 6v10M4 16v3h3v-3m10 0v3h3v-3"]},gf={select:"Click to edit. Drag a site or vehicle to move it. Drag empty space to pan.",track:"Pick two ends on one row. Extend a track by drawing from its end.",switch:"Click a track to branch off. A second track one row away connects automatically.",road:"Pick two ends. Roads snap to a grid or an existing road. Cross a straight track to add a crossing.",platform:"Click a track to attach a 34 m platform.",industry:"Choose a function, then click its loading point on a track.",car:"Click a track for the vehicle centre. Click near a buffer to snap onto that cut."},ya=n=>Object.entries(n),xf=[["-1","Above"],["1","Below"]],n3=n=>Math.round(n*10)/10,Xp=()=>rc(JSON.stringify(Ny));function i3(){try{const n=localStorage.getItem(gs);if(n)return rc(n)}catch{}return Xp()}function r3(){document.title="Industry · Yard editor";let n=i3(),e=0;try{e=Ue(Number(localStorage.getItem(gs+"/index"))||0,0,n.tasks.length-1)}catch{}let t="select",i="",r="",o,a="layout",s=1,l=1,c=74,h="grain",d="hopper",u=oc(n),f=1;const m=[],x=[],g=()=>n.tasks[e],p=()=>{i=r="",t="select",o=void 0},v=document.createElement("div");document.body.append(v),v.id="editor",v.innerHTML='<div class="yardTop">'+$e("home","‹ Jobs")+'<span class="brand">'+Xy+'Yard editor</span><input aria-label="Yard name" maxlength="60" data-field="name" id="yardName"><span class="stretch"></span>'+$e("new","New")+$e("example","Example")+$e("import","Open JSON")+$e("export","Save JSON")+$e("help","?","mini","Editor help")+'<input id="upload" type="file" accept="application/json,.json" hidden></div><div class="workbench"><section id="drawing"><div id="toolbar">'+Object.entries(mf).map(([R,[D,U]])=>'<button data-act="tool:'+R+'"><svg viewBox="0 0 24 24"><path d="'+U+'"/></svg>'+D+"</button>").join("")+'<span class="stretch"></span>'+$e("undo","↶","mini","Undo")+$e("redo","↷","mini","Redo")+'</div><div id="sheet"><svg id="map" aria-label="Yard plan"><defs><pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6V0H6" stroke="#bccdc1" stroke-width=".17" fill="none"/></pattern><pattern id="rows" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18" stroke="#9caea1" stroke-width=".4"/></pattern></defs><rect x="-4000" y="-3000" width="8000" height="6000" fill="url(#grid)"/><rect x="-4000" y="-2988" width="8000" height="6000" fill="url(#rows)"/><g id="art"></g><g id="ghost" pointer-events="none" opacity=".7"></g></svg><div class="mapTools">'+$e("out","−","mini","Zoom out")+$e("fit","Fit")+$e("in","+","mini","Zoom in")+'</div><div id="mapNote" hidden></div><div id="ruler"></div></div><div id="strip"><span id="hint"></span><span id="coords"></span></div></section><aside><div class="tabs">'+$e("layout","Layout")+$e("tasks","Tasks")+'</div><div id="inspector"></div><div id="launch"></div></aside></div>';const M=v.querySelector("#map"),_=(R="")=>{vt("mapNote").textContent=R,vt("mapNote").hidden=!R},C=()=>{const R=M.clientWidth/Math.max(M.clientHeight,1),D=Math.max(u.w,u.h*R)/f,U=D/R;M.setAttribute("viewBox",[u.x-D/2,u.y-U/2,D,U].join(" "));const z=[1,2,5,10,20,50,100,200,500].find(G=>G*M.clientWidth/D>=56)??500;vt("ruler").style.width=z*M.clientWidth/D+"px",vt("ruler").textContent=z+" m"};new ResizeObserver(C).observe(M);const L=()=>{u=oc(n),f=1,C()},k=()=>JSON.stringify({m:n,n:e});function S(){try{localStorage.setItem(gs,ul(n)),localStorage.setItem(gs+"/index",String(e))}catch{_("Browser storage unavailable. Use Save JSON to keep changes.")}}function y(R){const D=JSON.parse(R);n=D.m,e=D.n,p(),L(),S(),me()}function P(R){const D=k();_();try{R(),n=rc(ul(n))}catch(U){const z=JSON.parse(D);n=z.m,e=z.n,p(),me(),_(U.message);return}k()!==D&&(m.push(D),m.length>70&&m.shift(),x.length=0,S()),me()}function N(R){P(()=>{n=R,e=0,a="layout",p()}),L()}const Y=()=>n.tracks.map(R=>[R.id,R.id]),ie=(R,D,U)=>_r(R,D,U,"number");function te(){const R=()=>Jt("side","Side",xf,String(s));switch(t){case"switch":return Ai(Jt("dir","Branches",[["1","Right →"],["-1","← Left"]],String(l)),R())+ie("length","New siding length (m)",c)+"<p>The curve runs 59 m. Allow 6 m behind the points. Extend either end in Select.</p>";case"platform":return R();case"industry":return Jt("facility","Site",ya(wo).filter(D=>D[0]!=="platform"),h)+R();case"car":return Jt("kind","Vehicle",ya(ec),d)+"<p>Touching buffers couple at the start. Use Tasks to edit loads and destinations.</p>";default:return""}}function ne(R){return Ai(Jt("rail","Track",Y(),R.rail),ie("x","Centre (m)",R.x))}function se(){const R=ht(Ri(n),i);let D=_r("id","ID",R.id);return"start"in R?D+=Ai(ie("start","Left end (m)",R.start),ie("end","Right end (m)",R.end))+ie("y","Row (m)",R.y)+"<p>"+gn(R.end-R.start)+" · "+Math.floor((R.end-R.start)/12.4)+" wagon lengths before clearances</p>":"at"in R?D+=Ai(Jt("from","From",Y(),R.from),Jt("to","To",Y(),R.to))+ie("at","First toe (m)",R.at)+Jt("dir","Direction",[["1","Right"],["-1","Left"]],String(R.dir))+"<p>Second toe at "+gn(R.at+R.dir*So)+". Both ends use the same control.</p>":"side"in R?D+=Jt("kind","Function",ya(wo),R.kind)+ne(R)+Jt("side","Side",xf,String(R.side)):D+=Ai(ie("x","From X",R.x),ie("y","From Y",R.y))+Ai(ie("x2","To X",R.x2),ie("y2","To Y",R.y2)),D+$e("remove","Delete "+Nt(R.id),"remove")}const $=R=>n.sites.filter(D=>No[D.kind]===R.kind);function X(R,D){let U=Ai(_r("unit","Vehicle ID",R.id),Jt("vehicle","Type",ya(ec),R.kind))+ne(R);const z=[["0","Empty"],["1","Loaded"]];if(R.kind!=="diesel"&&(U+=Jt("loaded","Start load",z,R.loaded?"1":"0")),U+="<hr><h3>Work at industries</h3>",R.kind!=="diesel"){const G=$(R);for(const[ce,ge]of((D==null?void 0:D.work)??[]).entries()){const w=ht(n.sites,ge.site);U+='<div class="op">'+Jt("action:"+ce,"Operation",ic(w).map(b=>[b,b]),ge.action)+Jt("site:"+ce,"At",G.map(b=>[b.id,b.id]),ge.site)+$e("drop:"+ce,"×","mini","Remove operation")+"</div>"}U+=G.length?$e("work","+ Add operation","pale"):"<p>Add a compatible industry on the plan.</p>"}else U+="<p>The diesel can have a parking position.</p>";return U+="<h3>Final state</h3>"+Jt("goalRail","Destination",[["","Any track"],...Y()],(D==null?void 0:D.rail)??""),D!=null&&D.rail&&(U+=_r("goalX","Centre (m) · blank for anywhere",D.x??"","number")),R.kind!=="diesel"&&(U+=Ai(Jt("goalLoad","End load",[["","Either"],...z],(D==null?void 0:D.loaded)===void 0?"":String(+D.loaded)),_r("group","Coupled group",(D==null?void 0:D.group)??""))+"<p>Use the same group ID to require wagons coupled together in any order. Goal wagons finish detached from the diesel.</p>"),U+(D?$e("resetGoal","Clear goal","pale"):"")+$e("removeUnit","Remove "+Nt(R.id),"remove")}function le(){const R=g(),D=Jt("index","Active task",n.tasks.map((U,z)=>[String(z),U.name]),String(e));return a==="layout"?D:D+'<div class="controls">'+$e("addTask","+ New")+$e("copy","Duplicate")+(n.tasks.length>1?$e("delTask","Delete","remove"):"")+"</div>"+_r("taskName","Task name",R.name)}const F=(R,D,U,z="")=>'<button class="item" data-act="'+R+'"><strong>'+(z?'<i style="background:'+z+'"></i>':"")+Nt(D)+"</strong><span>"+Nt(U)+"</span></button>";function J(){return t!=="select"?"<h2>"+mf[t][0]+"</h2><p>"+gf[t]+"</p>"+te()+$e("cancel","Done","pale"):i||r?$e("cancel","‹ "+(r?"Vehicles":"Layout"),"back")+"<h2>"+Nt(i||r)+"</h2>"+(i?se():X(ht(g().stock,r),g().goals.find(R=>R.car===r))):a==="tasks"?le()+"<h3>Initial positions and goals</h3>"+g().stock.map(R=>{const D=g().goals.find(U=>U.car===R.id);return F("unit:"+R.id,R.id,[R.rail+" · "+gn(R.x),...(D==null?void 0:D.work.map(U=>U.action+" "+U.site))??[],D==null?void 0:D.rail].filter(Boolean).join(" → "),wd[R.kind])}).join("")+$e("tool:car","+ Place vehicle","pale")+"<p>Select a vehicle to set its starting load, work and final state. Leave goals empty for free shunting.</p>":le()+"<h3>Tracks</h3>"+n.tracks.map(R=>F("piece:"+R.id,R.id,gn(R.end-R.start))).join("")+(n.tracks.length?"":$e("tool:track","+ Draw track","pale"))+"<h3>Switches</h3>"+n.switches.map(R=>F("piece:"+R.id,R.id,R.from+" → "+R.to)).join("")+"<h3>Sites</h3>"+n.sites.map(R=>F("piece:"+R.id,R.id,wo[R.kind]+" · "+R.rail)).join("")+"<h3>Roads</h3>"+n.roads.map(R=>F("piece:"+R.id,R.id,gn(Math.hypot(R.x2-R.x,R.y2-R.y)))).join("")}function q(){try{return localStorage.getItem(Wp(n,e))??""}catch{return""}}function me(){vt("ghost").replaceChildren(),vt("yardName").value=n.name,vt("art").innerHTML=Ah(n,g(),i,r),vt("hint").textContent=o?"Pick the second end. Esc cancels.":gf[t];for(const D of v.querySelectorAll("#toolbar button,.tabs button"))D.classList.toggle("active",D.dataset.act===a||D.dataset.act==="tool:"+t),D.dataset.act==="undo"&&(D.disabled=!m.length),D.dataset.act==="redo"&&(D.disabled=!x.length);M.style.cursor=t==="select"?"grab":"crosshair",vt("inspector").innerHTML=J();const R=df(n,g());vt("launch").innerHTML=(R.length?'<p class="error">'+R.slice(0,2).map(Nt).join("<br>")+"</p>":"<small>"+Nt(g().name)+"</small>")+'<button class="gold" data-act="run" '+(R.length?"disabled":"")+">"+(q()?"Resume shift":g().goals.length?"Start shift":"Free shunt")+"  →</button>"}function de(R="",D=""){p(),i=R,r=D,a=D?"tasks":"layout",vt("inspector").scrollTop=0}function V(R,D){ht(Ri(n),R).id=D;for(const U of n.switches)U.from===R&&(U.from=D),U.to===R&&(U.to=D);for(const U of n.sites)U.rail===R&&(U.rail=D);for(const U of n.tasks){for(const z of U.stock)z.rail===R&&(z.rail=D);for(const z of U.goals){z.rail===R&&(z.rail=D);for(const G of z.work)G.site===R&&(G.site=D)}}i=D}function Q(R){let D=R.goals.find(U=>U.car===r);return D||(D={car:r,work:[]},R.goals.push(D)),D}v.onchange=R=>{const D=R.target,U=D.dataset.field;if(!U)return;const z=D.value.trim(),G=Number(z),ce=g();if(U==="index"){e=G,p(),S(),me();return}P(()=>{if(U==="name")n.name=z;else if(U==="taskName")ce.name=z;else if(t!=="select")U==="dir"&&(l=G),U==="side"&&(s=G),U==="length"&&(c=Ue(G,14,500)),U==="kind"&&(d=z),U==="facility"&&(h=z);else if(i){const ge=ht(Ri(n),i);U==="id"?V(i,z):Object.assign(ge,{[U]:["rail","to","from","kind"].includes(U)?z:G})}else if(r){const ge=ht(ce.stock,r);if(U==="unit"){for(const w of ce.goals)w.car===r&&(w.car=z);ge.id=r=z}else if(U==="vehicle")ge.kind=z,ge.loaded=!1,ce.goals=ce.goals.filter(w=>w.car!==r);else if(U==="rail")ge.rail=z;else if(U==="x")ge.x=G;else if(U==="loaded")ge.loaded=!!G;else{const w=Q(ce),b=Number(U.split(":")[1]);U==="goalRail"&&(w.rail=z||void 0,delete w.x),U==="goalX"&&(w.x=z?G:void 0),U==="group"&&(w.group=z||void 0),U==="goalLoad"&&(w.loaded=z?!!G:void 0),U.startsWith("action:")&&(w.work[b].action=z),U.startsWith("site:")&&(w.work[b].site=z)}}})};const ue=vt("upload");ue.onchange=async()=>{var D;const R=(D=ue.files)==null?void 0:D[0];if(ue.value="",!!R)try{if(R.size>1e6)throw Error("Choose a JSON file under 1 MB.");N(rc(await R.text()))}catch(U){_("Could not open file. "+U.message)}};function _e(R){const[D,U]=R.split(":"),z=g();switch(_(),D){case"home":location.search="";return;case"help":ji("Yard editor","<h3>Layout</h3><p>Draw straight tracks with two clicks. Select Switch and click a track to branch onto the next row. Choose Above or Below and the direction first. Snap a second connection to make a loop. Select an object to change dimensions, rename it or delete it. Drag a vehicle or site with Select to move it along a track or onto another one.</p><p>Choose Industry or Platform and click a loading point. Draw roads with two clicks. Crossing a track adds road controls.</p><h3>Tasks</h3><p>Place one diesel and any wagons. Touching vehicles start coupled. Select a vehicle to set its load, industry work and destination. Give vehicles a shared group ID if they must finish coupled. With no goals, drive freely.</p><p>Drag to pan, scroll to zoom, Esc to cancel. Changes save in this browser. Save JSON includes all tasks and their initial positions. Shifts resume separately.</p>");return;case"new":N(hf()),t="track",me();return;case"example":N(Xp());return;case"import":ue.click();return;case"export":{const G=document.createElement("a");G.href=URL.createObjectURL(new Blob([ul(n)],{type:"application/json"})),G.download=n.name.replace(/[^\p{L}\d-]+/gu,"-")+".json",G.click(),setTimeout(()=>URL.revokeObjectURL(G.href),3e3);return}case"in":case"out":f=Ue(f*(D==="in"?1.25:.8),.3,10),C();return;case"fit":L();return;case"undo":case"redo":{const G=D==="undo"?m:x,ce=D==="undo"?x:m;G.length&&(ce.push(k()),y(G.pop()));return}case"tool":p(),t=U,t==="car"&&!z.stock.some(G=>G.kind==="diesel")&&(d="diesel"),a=t==="car"?"tasks":"layout";break;case"cancel":p();break;case"layout":case"tasks":a=D,p();break;case"unit":de("",U);break;case"piece":de(U);break;case"remove":P(()=>{if(n.tracks.some(G=>G.id===i)&&(n.switches.some(G=>G.from===i||G.to===i)||n.sites.some(G=>G.rail===i)||n.tasks.some(G=>G.stock.some(ce=>ce.rail===i)||G.goals.some(ce=>ce.rail===i))))throw Error("Move or delete connections, sites and vehicle references to "+i+" first.");if(n.tasks.some(G=>G.goals.some(ce=>ce.work.some(ge=>ge.site===i))))throw Error("Remove the operations at "+i+" from Tasks first.");for(const G of[n.tracks,n.sites,n.switches,n.roads]){const ce=G.findIndex(ge=>ge.id===i);ce>=0&&G.splice(ce,1)}p()});return;case"removeUnit":P(()=>{z.stock=z.stock.filter(G=>G.id!==r),z.goals=z.goals.filter(G=>G.car!==r),p()});return;case"resetGoal":P(()=>{z.goals=z.goals.filter(G=>G.car!==r)});return;case"drop":P(()=>{Q(z).work.splice(+U,1)});return;case"work":P(()=>{const G=ht(z.stock,r),ce=Q(z),ge=$(G)[0],w=ce.work.length?ce.work.at(-1).action==="load":G.loaded;ce.work.push({site:ge.id,action:w&&ge.kind!=="grain"?"unload":"load"})});return;case"copy":case"addTask":P(()=>{const G=D==="copy"?structuredClone(z):hf().tasks[0];G.name=D==="copy"?z.name.slice(0,54)+" copy":"Task "+(n.tasks.length+1),e=n.tasks.push(G)-1});return;case"delTask":P(()=>{n.tasks.splice(e,1),e=Math.max(0,e-1)});return;case"run":{if(df(n,z).length)return;const G=q();S();try{t3(n,e,G,()=>{v.hidden=!1,me()})&&(v.hidden=!0)}catch(ce){_("Could not start shift. "+ce.message)}return}}vt("inspector").scrollTop=0,me()}v.onclick=R=>{var U;const D=(U=R.target.closest("[data-act]"))==null?void 0:U.dataset.act;D&&_e(D)},window.addEventListener("keydown",R=>{var D;v.hidden||document.querySelector("dialog[open]")||/INPUT|SELECT/.test((D=R.target)==null?void 0:D.tagName)||(R.code==="Escape"&&_e("cancel"),(R.metaKey||R.ctrlKey)&&R.code==="KeyZ"&&(R.preventDefault(),_e(R.shiftKey?"redo":"undo")),R.code==="Delete"&&(i&&_e("remove"),r&&_e("removeUnit")))});const I=R=>{const D=new DOMPoint(R.clientX,R.clientY).matrixTransform(M.getScreenCTM().inverse());return{x:D.x,y:D.y}},pe=(R,D)=>{let U=Math.round(R.x),z=Er*Math.round(R.y/Er);if(t==="road"){z=Math.round(R.y/3)*3;for(const ce of n.roads)ce.x===ce.x2&&Math.abs(U-ce.x)<3?U=ce.x:ce.y===ce.y2&&Math.abs(z-ce.y)<3&&(z=ce.y)}o&&(t==="road"&&Math.abs(o.y-z)>Math.abs(o.x-U)?U=o.x:z=o.y);const G=n.tracks.filter(ce=>U>=ce.start-2&&U<=ce.end+2&&Math.abs(R.y-ce.y)<=7).sort((ce,ge)=>Math.abs(ce.y-R.y)-Math.abs(ge.y-R.y))[0];if(G&&t!=="road"){if(o||(z=G.y),t==="track")for(const ce of[G.start,G.end])Math.abs(ce-U)<=3&&(U=ce);if(t==="car"||D){const ce=D?Pt(D)/2:d==="diesel"?5.8:6.2;let ge=1/0;for(const w of g().stock.filter(b=>b!==D&&b.rail===G.id))for(const b of[1,-1]){const H=w.x+b*(ce+Pt(w)/2),ee=Math.abs(H-R.x);ee<ge&&ee<=5.5&&(U=n3(H),ge=ee)}}}return{x:U,y:z,rail:G}};function be(R,D,U){const{x:z,y:G,rail:ce}=pe(R);if(t==="select"){U?de("",U):D?de(D):ce?de(ce.id):p(),me();return}if(t==="road"||t==="track"){if(!o){o={x:z,y:G},me(),A(R);return}const ge=o;if(Math.abs(z-ge.x)+Math.abs(G-ge.y)<(t==="road"?4:14)){_("Move the second end farther away.");return}P(()=>{if(t==="road")n.roads.push({id:mo(Ri(n),"R"),x:ge.x,y:ge.y,x2:z,y2:G});else{const w=Math.min(ge.x,z),b=Math.max(ge.x,z),H=n.tracks.find(ee=>ee.y===G&&(ee.start===b||ee.end===w));H?(H.start=Math.min(w,H.start),H.end=Math.max(b,H.end)):n.tracks.push({id:mo(Ri(n),"T"),start:w,end:b,y:G})}o=void 0});return}if(!ce){_("Click near the centre of a straight track.");return}P(()=>{if(t==="switch"){const ge=Fy(n,ce,z,l,s,c);de(ge)}else if(t==="car"){const ge=mo(g().stock,{diesel:"D",box:"B",tank:"T",flat:"G",hopper:"H"}[d]);g().stock.push({id:ge,rail:ce.id,x:z,kind:d,loaded:!1}),d==="diesel"&&(d="hopper")}else{const ge=t==="platform"?"platform":h,w=mo(Ri(n),{grain:"M",platform:"S",warehouse:"W",oil:"L",timber:"F"}[ge]);n.sites.push({id:w,kind:ge,rail:ce.id,x:z,side:s}),de(w)}})}function A(R){const{x:D,y:U,rail:z}=pe(R);vt("coords").textContent=(z&&t!=="road"?z.id+" · ":"")+gn(D)+" / "+gn(U)+(o?" · "+gn(Math.hypot(D-o.x,U-o.y)):"");let G="";if(t==="track"||t==="road")G=o?t==="track"?xs(ff(o,{x:D,y:U}),!0):'<path d="'+ff(o,{x:D,y:U})+'" stroke="#39585c" stroke-width="7"/>':'<circle cx="'+D+'" cy="'+U+'" r="2" fill="#ce4328"/>';else if(z&&t!=="select")if(t==="switch"){const ce=D+l*So,ge=U+s*Er;G=xs(Gy(D,U,l*So,s*Er),!0),n.tracks.some(w=>w.y===ge&&ce>=w.start&&ce<=w.end)||(G+=xs("M"+ce+" "+ge+"h"+l*c,!0))}else{const ce=t==="car"?12:t==="platform"?34:20,ge=t==="car"?4:t==="platform"?6:13,w=t==="car"?U:U+s*(3+ge/2);G='<rect x="'+(D-ce/2)+'" y="'+(w-ge/2)+'" width="'+ce+'" height="'+ge+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}vt("ghost").innerHTML=G}let j;const Z=(R,D,U=!1)=>{const z=I(R),G=D.piece,ce="loaded"in G,{rail:ge,x:w}=pe({x:z.x-D.dx,y:z.y-D.dy},ce?G:void 0),b=vt("ghost");if(b.replaceChildren(),!ge){vt("coords").textContent="Drop on a straight track",U&&_("Move cancelled. Drop on a straight track.");return}if(U)P(()=>{G.x=w,G.rail=ge.id,ce?de("",G.id):de(G.id)});else{const H=ce?Pt(G):G.kind==="platform"?34:20,ee=ce?4:G.kind==="platform"?6:13,ve=ge.y+(ce?0:G.side*(3+ee/2));vt("coords").textContent=G.id+" → "+ge.id+" · "+gn(w),b.innerHTML='<rect x="'+(w-H/2)+'" y="'+(ve-ee/2)+'" width="'+H+'" height="'+ee+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}};M.onpointerdown=R=>{var w,b;const D=R.target,U=I(R),z=(w=D.closest("[data-piece]"))==null?void 0:w.dataset.piece,G=(b=D.closest("[data-unit]"))==null?void 0:b.dataset.unit,ce=t==="select"?G?g().stock.find(H=>H.id===G):n.sites.find(H=>H.id===z):void 0,ge=ce?{piece:ce,dx:U.x-ce.x,dy:U.y-ht(n.tracks,ce.rail).y}:void 0;j={x:R.clientX,y:R.clientY,cx:u.x,cy:u.y,drag:!1,hit:z,unit:G,move:ge},M.setPointerCapture(R.pointerId)},M.onpointermove=R=>{if(j){const D=R.clientX-j.x,U=R.clientY-j.y;if(Math.hypot(D,U)>4&&(j.drag=!0),j.drag){if(j.move){Z(R,j.move);return}const z=M.viewBox.baseVal.width/M.clientWidth;u.x=j.cx-D*z,u.y=j.cy-U*z,C()}}else A(I(R))},M.onpointerup=R=>{j&&!j.drag?(_(),be(I(R),j.hit,j.unit)):j!=null&&j.move&&Z(R,j.move,!0),j=void 0},M.onpointercancel=()=>{j=void 0,vt("ghost").replaceChildren()},M.onpointerleave=()=>vt("ghost").replaceChildren(),M.onwheel=R=>{R.preventDefault();const D=I(R);f=Ue(f*Math.exp(-R.deltaY*.002),.3,10),C();const U=I(R);u.x+=D.x-U.x,u.y+=D.y-U.y,C()},me(),L()}new URLSearchParams(location.search).has("yard")?(document.body.replaceChildren(),document.body.className="yards",r3()):(Ry(),document.getElementById("yards").onclick=()=>{location.search="?yard"});
