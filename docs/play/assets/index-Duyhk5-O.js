var l0=Object.defineProperty;var h0=(n,e,t)=>e in n?l0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ze=(n,e,t)=>h0(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const d0={step:2.8},ti=(n,e=.1)=>d0.step+n+e,ds=ti(.3),_n=2*ds,Kn=2*_n,vn=Kn+10.4,mo=ti(1.04,.15),Mn=11.6,_t=12.4,Tn=(Mn+_t)/2,u0=46,or=106,_o=50.5,yn=70,Fd=15,f0=or-Tn,Ms=1.2,kt=1/60,p0=yn+Mn/2+5.5,Ef=_o-_t-Tn,Ie=(n,e,t)=>Math.min(t,Math.max(e,n)),sn=(29.5**2+9**2)/18,jt=-22;function Uh(n,e){const t=Math.acos(1-Math.abs(e)/(2*sn));return{start:n,offset:e,arc:t*sn,length:2*sn*Math.sin(t)}}const Tf=Uh(0,-18),Ro=Uh(jt,_n),Wa=Tf.arc*2,on=125,Bn=208,Nh=24,nn=167,Af=188,ws=198,Bo=232,Ss=Bo+15,Rf=Uh(0,10.4),Ii=151,Bi=14.6,Fh=39,Od=22,us=18,Xa=26,qa=jt+Ro.length,sr=Ro.length-2*Ro.arc,Es={north:{sign:-1,bypass:28,freight:104,fast:160},south:{sign:1,bypass:78,freight:137,fast:193}},_l=Ro.length,zd=Rf.length,yl=2*Ro.arc-_l;function m0(n,e,t){if(e==="one"||e==="two")return{x:(e==="one"?vn:Kn)+t,z:n,yaw:0};const i=n+sr,{sign:r,bypass:o,freight:a,fast:s}=i<0?Es.north:Es.south,h=Math.abs(i),c=e==="loop"?o:a;let l=e==="loop"?0:_n;if(h<=c)return{x:l+t,z:i,yaw:0};const d=e==="main"&&h>=s+yl,u=d?s:c;d&&(l=Kn);const f=Ye(h-u-(d?yl:0)+(d?0:jt),d?"grainCurve":"three",t);return{x:l+f.x,z:r*(u+f.z-(d?0:jt)),yaw:r*f.yaw}}const bl=n=>n+Math.sign(n)*yl,ut=n=>n.job==="inbound"||n.job==="roundtrip"&&!n.returning,Ui=n=>n.job==="outbound"||n.job==="roundtrip"&&n.returning;function Ye(n,e=!0,t=0){if(typeof e=="string"&&e!=="oil"&&e!=="three"&&e!=="grainCurve"&&e!=="grain")return m0(n,e,t);if(e==="oil"&&n>on||e==="grain"&&n>nn){const d=e==="grain"?nn:on,u=Ye(d),f=Ye(n-d,e==="grain"?"grainCurve":!0,t);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,o=0;const{start:a,offset:s,arc:h,length:c}=e==="three"?Ro:e==="grainCurve"?Rf:Tf,l=n-a;if(e&&l>0)if(l>=2*h)i=s,r=a+c+l-2*h;else{const d=l>h,u=(d?2*h-l:l)/sn,f=Math.sign(s)*sn*(1-Math.cos(u)),m=sn*Math.sin(u);i=d?s-f:f,r=a+(d?c-m:m),o=Math.sign(s)*u}return{x:i+t*Math.cos(o),z:r-t*Math.sin(o),yaw:o}}function g0(n,e,t){const i=Ye(n-t,e),r=Ye(n+t,e);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const ni=3.35,rt=Ye(yn).z,Lr=yn+8.3,$n=Ye(Lr).z,yo=Lr+.5+Mn/2,Aa=-14.68,ho=n=>rt+(n?13.6:-6.211),In=-84,x0=36,v0=34,pt=n=>n.job==="collection"||Ui(n)||n.job==="grain",Dn=n=>n.coupled?Tn+_t/2+(n.paired?_t:0):Mn/2,bt=n=>({low:n.s-Mn/2,high:n.s+Dn(n)});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oh="180",_0=0,Bd=1,y0=2,Cf=1,Pf=2,Ci=3,Gi=0,bn=1,ui=2,nr=0,bo=1,Ml=2,Gd=3,Hd=4,b0=5,Sr=100,M0=101,w0=102,S0=103,E0=104,T0=200,A0=201,R0=202,C0=203,wl=204,Sl=205,P0=206,k0=207,L0=208,D0=209,I0=210,U0=211,N0=212,F0=213,O0=214,El=0,Tl=1,Al=2,Co=3,Rl=4,Cl=5,Pl=6,kl=7,hc=0,z0=1,B0=2,ir=0,G0=1,H0=2,V0=3,W0=4,X0=5,q0=6,K0=7,kf=300,Po=301,ko=302,Ll=303,Dl=304,dc=306,Il=1e3,Ar=1001,Ul=1002,On=1003,j0=1004,Js=1005,fi=1006,bc=1007,Rr=1008,_i=1009,Lf=1010,Df=1011,Ts=1012,zh=1013,Dr=1014,pi=1015,Bs=1016,Bh=1017,Gh=1018,As=1020,If=35902,Uf=35899,Nf=1021,Ff=1022,ii=1023,Rs=1026,Cs=1027,Hh=1028,Vh=1029,Of=1030,Wh=1031,Xh=1033,Ra=33776,Ca=33777,Pa=33778,ka=33779,Nl=35840,Fl=35841,Ol=35842,zl=35843,Bl=36196,Gl=37492,Hl=37496,Vl=37808,Wl=37809,Xl=37810,ql=37811,Kl=37812,jl=37813,Yl=37814,Jl=37815,Zl=37816,$l=37817,Ql=37818,eh=37819,th=37820,nh=37821,ih=36492,rh=36494,oh=36495,sh=36283,ah=36284,ch=36285,lh=36286,Y0=3200,J0=3201,qh=0,Z0=1,Qi="",Ln="srgb",Lo="srgb-linear",Ka="linear",At="srgb",Xr=7680,Vd=519,$0=512,Q0=513,em=514,zf=515,tm=516,nm=517,im=518,rm=519,Wd=35044,Xd="300 es",mi=2e3,ja=2001;class Go{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qd=1234567;const fs=Math.PI/180,Ps=180/Math.PI;function Or(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Kh(n,e){return(n%e+e)%e}function om(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function sm(n,e,t){return n!==e?(t-n)/(e-n):0}function ps(n,e,t){return(1-t)*n+t*e}function am(n,e,t,i){return ps(n,e,1-Math.exp(-t*i))}function cm(n,e=1){return e-Math.abs(Kh(n,e*2)-e)}function lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function hm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function dm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function um(n,e){return n+Math.random()*(e-n)}function fm(n){return n*(.5-Math.random())}function pm(n){n!==void 0&&(qd=n);let e=qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mm(n){return n*fs}function gm(n){return n*Ps}function xm(n){return(n&n-1)===0&&n!==0}function vm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ym(n,e,t,i,r){const o=Math.cos,a=Math.sin,s=o(t/2),h=a(t/2),c=o((e+i)/2),l=a((e+i)/2),d=o((e-i)/2),u=a((e-i)/2),f=o((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(s*l,h*d,h*u,s*c);break;case"YZY":n.set(h*u,s*l,h*d,s*c);break;case"ZXZ":n.set(h*d,h*u,s*l,s*c);break;case"XZX":n.set(s*l,h*m,h*f,s*c);break;case"YXY":n.set(h*f,s*l,h*m,s*c);break;case"ZYZ":n.set(h*m,h*f,s*l,s*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function uo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ri={DEG2RAD:fs,RAD2DEG:Ps,generateUUID:Or,clamp:ht,euclideanModulo:Kh,mapLinear:om,inverseLerp:sm,lerp:ps,damp:am,pingpong:cm,smoothstep:lm,smootherstep:hm,randInt:dm,randFloat:um,randFloatSpread:fm,seededRandom:pm,degToRad:mm,radToDeg:gm,isPowerOfTwo:xm,ceilPowerOfTwo:vm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:ym,normalize:mn,denormalize:uo};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*i-a*r+e.x,this.y=o*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,a,s){let h=i[r+0],c=i[r+1],l=i[r+2],d=i[r+3];const u=o[a+0],f=o[a+1],m=o[a+2],x=o[a+3];if(s===0){e[t+0]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d;return}if(s===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||h!==u||c!==f||l!==m){let g=1-s;const p=h*u+c*f+l*m+d*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),T=Math.atan2(L,p*v);g=Math.sin(g*T)/L,s=Math.sin(s*T)/L}const _=s*v;if(h=h*g+u*_,c=c*g+f*_,l=l*g+m*_,d=d*g+x*_,g===1-s){const L=1/Math.sqrt(h*h+c*c+l*l+d*d);h*=L,c*=L,l*=L,d*=L}}e[t]=h,e[t+1]=c,e[t+2]=l,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,o,a){const s=i[r],h=i[r+1],c=i[r+2],l=i[r+3],d=o[a],u=o[a+1],f=o[a+2],m=o[a+3];return e[t]=s*m+l*d+h*f-c*u,e[t+1]=h*m+l*u+c*d-s*f,e[t+2]=c*m+l*f+s*u-h*d,e[t+3]=l*m-s*d-h*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,a=e._order,s=Math.cos,h=Math.sin,c=s(i/2),l=s(r/2),d=s(o/2),u=h(i/2),f=h(r/2),m=h(o/2);switch(a){case"XYZ":this._x=u*l*d+c*f*m,this._y=c*f*d-u*l*m,this._z=c*l*m+u*f*d,this._w=c*l*d-u*f*m;break;case"YXZ":this._x=u*l*d+c*f*m,this._y=c*f*d-u*l*m,this._z=c*l*m-u*f*d,this._w=c*l*d+u*f*m;break;case"ZXY":this._x=u*l*d-c*f*m,this._y=c*f*d+u*l*m,this._z=c*l*m+u*f*d,this._w=c*l*d-u*f*m;break;case"ZYX":this._x=u*l*d-c*f*m,this._y=c*f*d+u*l*m,this._z=c*l*m-u*f*d,this._w=c*l*d+u*f*m;break;case"YZX":this._x=u*l*d+c*f*m,this._y=c*f*d+u*l*m,this._z=c*l*m-u*f*d,this._w=c*l*d-u*f*m;break;case"XZY":this._x=u*l*d-c*f*m,this._y=c*f*d-u*l*m,this._z=c*l*m+u*f*d,this._w=c*l*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],a=t[1],s=t[5],h=t[9],c=t[2],l=t[6],d=t[10],u=i+s+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(l-h)*f,this._y=(o-c)*f,this._z=(a-r)*f}else if(i>s&&i>d){const f=2*Math.sqrt(1+i-s-d);this._w=(l-h)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(o+c)/f}else if(s>d){const f=2*Math.sqrt(1+s-i-d);this._w=(o-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(h+l)/f}else{const f=2*Math.sqrt(1+d-i-s);this._w=(a-r)/f,this._x=(o+c)/f,this._y=(h+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,a=e._w,s=t._x,h=t._y,c=t._z,l=t._w;return this._x=i*l+a*s+r*c-o*h,this._y=r*l+a*h+o*s-i*c,this._z=o*l+a*c+i*h-r*s,this._w=a*l-i*s-r*h-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,a=this._w;let s=a*e._w+i*e._x+r*e._y+o*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;const h=1-s*s;if(h<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*o+t*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,s),d=Math.sin((1-t)*l)/c,u=Math.sin(t*l)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,a=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,a=e.y,s=e.z,h=e.w,c=2*(a*r-s*i),l=2*(s*t-o*r),d=2*(o*i-a*t);return this.x=t+h*c+a*d-s*l,this.y=i+h*l+s*c-o*d,this.z=r+h*d+o*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,a=t.x,s=t.y,h=t.z;return this.x=r*h-o*s,this.y=o*a-i*h,this.z=i*s-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mc=new B,Kd=new zr;class at{constructor(e,t,i,r,o,a,s,h,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,h,c)}set(e,t,i,r,o,a,s,h,c){const l=this.elements;return l[0]=e,l[1]=r,l[2]=s,l[3]=t,l[4]=o,l[5]=h,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[3],h=i[6],c=i[1],l=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=r[0],g=r[3],p=r[6],v=r[1],y=r[4],_=r[7],L=r[2],T=r[5],k=r[8];return o[0]=a*x+s*v+h*L,o[3]=a*g+s*y+h*T,o[6]=a*p+s*_+h*k,o[1]=c*x+l*v+d*L,o[4]=c*g+l*y+d*T,o[7]=c*p+l*_+d*k,o[2]=u*x+f*v+m*L,o[5]=u*g+f*y+m*T,o[8]=u*p+f*_+m*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],h=e[6],c=e[7],l=e[8];return t*a*l-t*s*c-i*o*l+i*s*h+r*o*c-r*a*h}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],h=e[6],c=e[7],l=e[8],d=l*a-s*c,u=s*h-l*o,f=c*o-a*h,m=t*d+i*u+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=d*x,e[1]=(r*c-l*i)*x,e[2]=(s*i-r*a)*x,e[3]=u*x,e[4]=(l*t-r*h)*x,e[5]=(r*o-s*t)*x,e[6]=f*x,e[7]=(i*h-c*t)*x,e[8]=(a*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,a,s){const h=Math.cos(o),c=Math.sin(o);return this.set(i*h,i*c,-i*(h*a+c*s)+a+e,-r*c,r*h,-r*(-c*a+h*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wc=new at;function Bf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bm(){const n=Ya("canvas");return n.style.display="block",n}const jd={};function ks(n){n in jd||(jd[n]=!0,console.warn(n))}function Mm(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Yd=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){const n={enabled:!0,workingColorSpace:Lo,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===At&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?Ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lo]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:Yd,fromXYZ:Jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:At,toXYZ:Yd,fromXYZ:Jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}const gt=wm();function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qr;class Sm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=Ya("canvas")),qr.width=e.width,qr.height=e.height;const r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ya("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ni(o[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Em=0;class jh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?o.push(Sc(r[a].image)):o.push(Sc(r[a]))}else o=Sc(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tm=0;const Ec=new B;class un extends Go{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,i=Ar,r=Ar,o=fi,a=Rr,s=ii,h=_i,c=un.DEFAULT_ANISOTROPY,l=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Or(),this.name="",this.source=new jh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=h,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Il:e.x=e.x-Math.floor(e.x);break;case Ar:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Il:e.y=e.y-Math.floor(e.y);break;case Ar:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=kf;un.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,i=0,r=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const h=e.elements,c=h[0],l=h[4],d=h[8],u=h[1],f=h[5],m=h[9],x=h[2],g=h[6],p=h[10];if(Math.abs(l-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,L=(p+1)/2,T=(l+u)/4,k=(d+x)/4,D=(m+g)/4;return y>_&&y>L?y<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(y),r=T/i,o=k/i):_>L?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=T/r,o=D/r):L<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(L),i=k/o,r=D/o),this.set(i,r,o,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-l)*(u-l));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(u-l)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Am extends Go{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new un(r);this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=o.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new jh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ir extends Am{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gf extends un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rm extends un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=On,this.minFilter=On,this.wrapR=Ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Br{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=o.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Yn):Yn.fromBufferAttribute(o,a),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zs.copy(i.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}const r=e.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),$s.subVectors(this.max,Yo),Kr.subVectors(e.a,Yo),jr.subVectors(e.b,Yo),Yr.subVectors(e.c,Yo),Xi.subVectors(jr,Kr),qi.subVectors(Yr,jr),ur.subVectors(Kr,Yr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ur.z,ur.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ur.z,0,-ur.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ur.y,ur.x,0];return!Tc(t,Kr,jr,Yr,$s)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,Kr,jr,Yr,$s))?!1:(Qs.crossVectors(Xi,qi),t=[Qs.x,Qs.y,Qs.z],Tc(t,Kr,jr,Yr,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wi=[new B,new B,new B,new B,new B,new B,new B,new B],Yn=new B,Zs=new Br,Kr=new B,jr=new B,Yr=new B,Xi=new B,qi=new B,ur=new B,Yo=new B,$s=new B,Qs=new B,fr=new B;function Tc(n,e,t,i,r){for(let o=0,a=n.length-3;o<=a;o+=3){fr.fromArray(n,o);const s=r.x*Math.abs(fr.x)+r.y*Math.abs(fr.y)+r.z*Math.abs(fr.z),h=e.dot(fr),c=t.dot(fr),l=i.dot(fr);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>s)return!1}return!0}const Cm=new Br,Jo=new B,Ac=new B;class Gs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Cm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,a=e.length;o<a;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);const t=Jo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Jo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(Ac)),this.expandByPoint(Jo.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Si=new B,Rc=new B,ea=new B,Ki=new B,Cc=new B,ta=new B,Pc=new B;class Hf{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rc.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(Rc);const o=e.distanceTo(t)*.5,a=-this.direction.dot(ea),s=Ki.dot(this.direction),h=-Ki.dot(ea),c=Ki.lengthSq(),l=Math.abs(1-a*a);let d,u,f,m;if(l>0)if(d=a*h-s,u=a*s-h,m=o*l,d>=0)if(u>=-m)if(u<=m){const x=1/l;d*=x,u*=x,f=d*(d+a*u+2*s)+u*(a*d+u+2*h)+c}else u=o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*h)+c;else u=-o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*h)+c;else u<=-m?(d=Math.max(0,-(-a*o+s)),u=d>0?-o:Math.min(Math.max(-o,-h),o),f=-d*d+u*(u+2*h)+c):u<=m?(d=0,u=Math.min(Math.max(-o,-h),o),f=u*(u+2*h)+c):(d=Math.max(0,-(a*o+s)),u=d>0?o:Math.min(Math.max(-o,-h),o),f=-d*d+u*(u+2*h)+c);else u=a>0?-o:o,d=Math.max(0,-(a*u+s)),f=-d*d+u*(u+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Rc).addScaledVector(ea,u),f}intersectSphere(e,t){Si.subVectors(e.center,this.origin);const i=Si.dot(this.direction),r=Si.dot(Si)-i*i,o=e.radius*e.radius;if(r>o)return null;const a=Math.sqrt(o-r),s=i-a,h=i+a;return h<0?null:s<0?this.at(h,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,a,s,h;const c=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),l>=0?(o=(e.min.y-u.y)*l,a=(e.max.y-u.y)*l):(o=(e.max.y-u.y)*l,a=(e.min.y-u.y)*l),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),d>=0?(s=(e.min.z-u.z)*d,h=(e.max.z-u.z)*d):(s=(e.max.z-u.z)*d,h=(e.min.z-u.z)*d),i>h||s>r)||((s>i||i!==i)&&(i=s),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,i,r,o){Cc.subVectors(t,e),ta.subVectors(i,e),Pc.crossVectors(Cc,ta);let a=this.direction.dot(Pc),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Ki.subVectors(this.origin,e);const h=s*this.direction.dot(ta.crossVectors(Ki,ta));if(h<0)return null;const c=s*this.direction.dot(Cc.cross(Ki));if(c<0||h+c>a)return null;const l=-s*Ki.dot(Pc);return l<0?null:this.at(l/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,i,r,o,a,s,h,c,l,d,u,f,m,x,g){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,a,s,h,c,l,d,u,f,m,x,g)}set(e,t,i,r,o,a,s,h,c,l,d,u,f,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=o,p[5]=a,p[9]=s,p[13]=h,p[2]=c,p[6]=l,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Jr.setFromMatrixColumn(e,0).length(),o=1/Jr.setFromMatrixColumn(e,1).length(),a=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,a=Math.cos(i),s=Math.sin(i),h=Math.cos(r),c=Math.sin(r),l=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const u=a*l,f=a*d,m=s*l,x=s*d;t[0]=h*l,t[4]=-h*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-s*h,t[2]=x-u*c,t[6]=m+f*c,t[10]=a*h}else if(e.order==="YXZ"){const u=h*l,f=h*d,m=c*l,x=c*d;t[0]=u+x*s,t[4]=m*s-f,t[8]=a*c,t[1]=a*d,t[5]=a*l,t[9]=-s,t[2]=f*s-m,t[6]=x+u*s,t[10]=a*h}else if(e.order==="ZXY"){const u=h*l,f=h*d,m=c*l,x=c*d;t[0]=u-x*s,t[4]=-a*d,t[8]=m+f*s,t[1]=f+m*s,t[5]=a*l,t[9]=x-u*s,t[2]=-a*c,t[6]=s,t[10]=a*h}else if(e.order==="ZYX"){const u=a*l,f=a*d,m=s*l,x=s*d;t[0]=h*l,t[4]=m*c-f,t[8]=u*c+x,t[1]=h*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=s*h,t[10]=a*h}else if(e.order==="YZX"){const u=a*h,f=a*c,m=s*h,x=s*c;t[0]=h*l,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*l,t[9]=-s*l,t[2]=-c*l,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*h,f=a*c,m=s*h,x=s*c;t[0]=h*l,t[4]=-d,t[8]=c*l,t[1]=u*d+x,t[5]=a*l,t[9]=f*d-m,t[2]=m*d-f,t[6]=s*l,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pm,e,km)}lookAt(e,t,i){const r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ji.crossVectors(i,Pn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ji.crossVectors(i,Pn)),ji.normalize(),na.crossVectors(Pn,ji),r[0]=ji.x,r[4]=na.x,r[8]=Pn.x,r[1]=ji.y,r[5]=na.y,r[9]=Pn.y,r[2]=ji.z,r[6]=na.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,a=i[0],s=i[4],h=i[8],c=i[12],l=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],v=i[3],y=i[7],_=i[11],L=i[15],T=r[0],k=r[4],D=r[8],w=r[12],M=r[1],R=r[5],I=r[9],K=r[13],J=r[2],j=r[6],$=r[10],ce=r[14],te=r[3],ge=r[7],xe=r[11],W=r[15];return o[0]=a*T+s*M+h*J+c*te,o[4]=a*k+s*R+h*j+c*ge,o[8]=a*D+s*I+h*$+c*xe,o[12]=a*w+s*K+h*ce+c*W,o[1]=l*T+d*M+u*J+f*te,o[5]=l*k+d*R+u*j+f*ge,o[9]=l*D+d*I+u*$+f*xe,o[13]=l*w+d*K+u*ce+f*W,o[2]=m*T+x*M+g*J+p*te,o[6]=m*k+x*R+g*j+p*ge,o[10]=m*D+x*I+g*$+p*xe,o[14]=m*w+x*K+g*ce+p*W,o[3]=v*T+y*M+_*J+L*te,o[7]=v*k+y*R+_*j+L*ge,o[11]=v*D+y*I+_*$+L*xe,o[15]=v*w+y*K+_*ce+L*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],a=e[1],s=e[5],h=e[9],c=e[13],l=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+o*h*d-r*c*d-o*s*u+i*c*u+r*s*f-i*h*f)+x*(+t*h*f-t*c*u+o*a*u-r*a*f+r*c*l-o*h*l)+g*(+t*c*d-t*s*f-o*a*d+i*a*f+o*s*l-i*c*l)+p*(-r*s*l-t*h*d+t*s*u+r*a*d-i*a*u+i*h*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],a=e[4],s=e[5],h=e[6],c=e[7],l=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=d*g*c-x*u*c+x*h*f-s*g*f-d*h*p+s*u*p,y=m*u*c-l*g*c-m*h*f+a*g*f+l*h*p-a*u*p,_=l*x*c-m*d*c+m*s*f-a*x*f-l*s*p+a*d*p,L=m*d*h-l*x*h-m*s*u+a*x*u+l*s*g-a*d*g,T=t*v+i*y+r*_+o*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/T;return e[0]=v*k,e[1]=(x*u*o-d*g*o-x*r*f+i*g*f+d*r*p-i*u*p)*k,e[2]=(s*g*o-x*h*o+x*r*c-i*g*c-s*r*p+i*h*p)*k,e[3]=(d*h*o-s*u*o-d*r*c+i*u*c+s*r*f-i*h*f)*k,e[4]=y*k,e[5]=(l*g*o-m*u*o+m*r*f-t*g*f-l*r*p+t*u*p)*k,e[6]=(m*h*o-a*g*o-m*r*c+t*g*c+a*r*p-t*h*p)*k,e[7]=(a*u*o-l*h*o+l*r*c-t*u*c-a*r*f+t*h*f)*k,e[8]=_*k,e[9]=(m*d*o-l*x*o-m*i*f+t*x*f+l*i*p-t*d*p)*k,e[10]=(a*x*o-m*s*o+m*i*c-t*x*c-a*i*p+t*s*p)*k,e[11]=(l*s*o-a*d*o-l*i*c+t*d*c+a*i*f-t*s*f)*k,e[12]=L*k,e[13]=(l*x*r-m*d*r+m*i*u-t*x*u-l*i*g+t*d*g)*k,e[14]=(m*s*r-a*x*r-m*i*h+t*x*h+a*i*g-t*s*g)*k,e[15]=(a*d*r-l*s*r+l*i*h-t*d*h-a*i*u+t*s*u)*k,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,a=e.x,s=e.y,h=e.z,c=o*a,l=o*s;return this.set(c*a+i,c*s-r*h,c*h+r*s,0,c*s+r*h,l*s+i,l*h-r*a,0,c*h-r*s,l*h+r*a,o*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,a){return this.set(1,i,o,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,a=t._y,s=t._z,h=t._w,c=o+o,l=a+a,d=s+s,u=o*c,f=o*l,m=o*d,x=a*l,g=a*d,p=s*d,v=h*c,y=h*l,_=h*d,L=i.x,T=i.y,k=i.z;return r[0]=(1-(x+p))*L,r[1]=(f+_)*L,r[2]=(m-y)*L,r[3]=0,r[4]=(f-_)*T,r[5]=(1-(u+p))*T,r[6]=(g+v)*T,r[7]=0,r[8]=(m+y)*k,r[9]=(g-v)*k,r[10]=(1-(u+x))*k,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=Jr.set(r[0],r[1],r[2]).length();const a=Jr.set(r[4],r[5],r[6]).length(),s=Jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const c=1/o,l=1/a,d=1/s;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=l,Jn.elements[5]*=l,Jn.elements[6]*=l,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),i.x=o,i.y=a,i.z=s,this}makePerspective(e,t,i,r,o,a,s=mi,h=!1){const c=this.elements,l=2*o/(t-e),d=2*o/(i-r),u=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(h)m=o/(a-o),x=a*o/(a-o);else if(s===mi)m=-(a+o)/(a-o),x=-2*a*o/(a-o);else if(s===ja)m=-a/(a-o),x=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,a,s=mi,h=!1){const c=this.elements,l=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),f=-(i+r)/(i-r);let m,x;if(h)m=1/(a-o),x=a/(a-o);else if(s===mi)m=-2/(a-o),x=-(a+o)/(a-o);else if(s===ja)m=-1/(a-o),x=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=l,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Jr=new B,Jn=new Ct,Pm=new B(0,0,0),km=new B(1,1,1),ji=new B,na=new B,Pn=new B,Zd=new Ct,$d=new zr;class jn{constructor(e=0,t=0,i=0,r=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],a=r[4],s=r[8],h=r[1],c=r[5],l=r[9],d=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(s,f),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(s,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,o)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $d.setFromEuler(this),this.setFromQuaternion($d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Yh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lm=0;const Qd=new B,Zr=new zr,Ei=new Ct,ia=new B,Zo=new B,Dm=new B,Im=new zr,eu=new B(1,0,0),tu=new B(0,1,0),nu=new B(0,0,1),iu={type:"added"},Um={type:"removed"},$r={type:"childadded",child:null},kc={type:"childremoved",child:null};class Zt extends Go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new B,t=new jn,i=new zr,r=new B(1,1,1);function o(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(eu,e)}rotateY(e){return this.rotateOnAxis(tu,e)}rotateZ(e){return this.rotateOnAxis(nu,e)}translateOnAxis(e,t){return Qd.copy(e).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eu,e)}translateY(e){return this.translateOnAxis(tu,e)}translateZ(e){return this.translateOnAxis(nu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Zo,ia,this.up):Ei.lookAt(ia,Zo,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),Zr.setFromRotationMatrix(Ei),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(iu),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Um),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(iu),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(s=>({...s})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(s,h){return s[h.uuid]===void 0&&(s[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const h=s.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const d=h[c];o(e.shapes,d)}else o(e.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let h=0,c=this.material.length;h<c;h++)s.push(o(e.materials,this.material[h]));r.material=s}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let s=0;s<this.children.length;s++)r.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let s=0;s<this.animations.length;s++){const h=this.animations[s];r.animations.push(o(e.animations,h))}}if(t){const s=a(e.geometries),h=a(e.materials),c=a(e.textures),l=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);s.length>0&&(i.geometries=s),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(s){const h=[];for(const c in s){const l=s[c];delete l.metadata,h.push(l)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Zt.DEFAULT_UP=new B(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new B,Ti=new B,Lc=new B,Ai=new B,Qr=new B,eo=new B,ru=new B,Dc=new B,Ic=new B,Uc=new B,Nc=new Rt,Fc=new Rt,Oc=new Rt;class Qn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Zn.subVectors(r,t),Ti.subVectors(i,t),Lc.subVectors(e,t);const a=Zn.dot(Zn),s=Zn.dot(Ti),h=Zn.dot(Lc),c=Ti.dot(Ti),l=Ti.dot(Lc),d=a*c-s*s;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*h-s*l)*u,m=(a*l-s*h)*u;return o.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,r,o,a,s,h){return this.getBarycoord(e,t,i,r,Ai)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,Ai.x),h.addScaledVector(a,Ai.y),h.addScaledVector(s,Ai.z),h)}static getInterpolatedAttribute(e,t,i,r,o,a){return Nc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Nc.fromBufferAttribute(e,t),Fc.fromBufferAttribute(e,i),Oc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nc,o.x),a.addScaledVector(Fc,o.y),a.addScaledVector(Oc,o.z),a}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),Ti.subVectors(e,t),Zn.cross(Ti).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let a,s;Qr.subVectors(r,i),eo.subVectors(o,i),Dc.subVectors(e,i);const h=Qr.dot(Dc),c=eo.dot(Dc);if(h<=0&&c<=0)return t.copy(i);Ic.subVectors(e,r);const l=Qr.dot(Ic),d=eo.dot(Ic);if(l>=0&&d<=l)return t.copy(r);const u=h*d-l*c;if(u<=0&&h>=0&&l<=0)return a=h/(h-l),t.copy(i).addScaledVector(Qr,a);Uc.subVectors(e,o);const f=Qr.dot(Uc),m=eo.dot(Uc);if(m>=0&&f<=m)return t.copy(o);const x=f*c-h*m;if(x<=0&&c>=0&&m<=0)return s=c/(c-m),t.copy(i).addScaledVector(eo,s);const g=l*m-f*d;if(g<=0&&d-l>=0&&f-m>=0)return ru.subVectors(o,r),s=(d-l)/(d-l+(f-m)),t.copy(r).addScaledVector(ru,s);const p=1/(g+x+u);return a=x*p,s=u*p,t.copy(i).addScaledVector(Qr,a).addScaledVector(eo,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function zc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=Kh(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,a=2*i-o;this.r=zc(a,o,e+1/3),this.g=zc(a,o,e),this.b=zc(a,o,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ln){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){const i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return gt.workingToColorSpace(cn.copy(this),e),Math.round(ht(cn.r*255,0,255))*65536+Math.round(ht(cn.g*255,0,255))*256+Math.round(ht(cn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(cn.copy(this),t);const i=cn.r,r=cn.g,o=cn.b,a=Math.max(i,r,o),s=Math.min(i,r,o);let h,c;const l=(s+a)/2;if(s===a)h=0,c=0;else{const d=a-s;switch(c=l<=.5?d/(a+s):d/(2-a-s),a){case i:h=(r-o)/d+(r<o?6:0);break;case r:h=(o-i)/d+2;break;case o:h=(i-r)/d+4;break}h/=6}return e.h=h,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Ln){gt.workingToColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,r=cn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ra);const i=ps(Yi.h,ra.h,t),r=ps(Yi.s,ra.s,t),o=ps(Yi.l,ra.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new lt;lt.NAMES=Vf;let Nm=0;class Ho extends Go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=bo,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Sl,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bo&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==Sr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const a=[];for(const s in o){const h=o[s];delete h.metadata,a.push(h)}return a}if(t){const o=r(e.textures),a=r(e.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class wn extends Ho{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new B,oa=new Te;let Fm=0;class si{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=uo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=uo(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=uo(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=uo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=uo(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array),o=mn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wd&&(e.usage=this.usage),e}}class Wf extends si{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xf extends si{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Et extends si{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Om=0;const Vn=new Ct,Bc=new Zt,to=new B,kn=new Br,$o=new Br,en=new B;class Sn extends Go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?Xf:Wf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new at().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const s=t[o];$o.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(kn.min,$o.min),kn.expandByPoint(en),en.addVectors(kn.max,$o.max),kn.expandByPoint(en)):(kn.expandByPoint($o.min),kn.expandByPoint($o.max))}kn.getCenter(i);let r=0;for(let o=0,a=e.count;o<a;o++)en.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(en));if(t)for(let o=0,a=t.length;o<a;o++){const s=t[o],h=this.morphTargetsRelative;for(let c=0,l=s.count;c<l;c++)en.fromBufferAttribute(s,c),h&&(to.fromBufferAttribute(e,c),en.add(to)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),s=[],h=[];for(let D=0;D<i.count;D++)s[D]=new B,h[D]=new B;const c=new B,l=new B,d=new B,u=new Te,f=new Te,m=new Te,x=new B,g=new B;function p(D,w,M){c.fromBufferAttribute(i,D),l.fromBufferAttribute(i,w),d.fromBufferAttribute(i,M),u.fromBufferAttribute(o,D),f.fromBufferAttribute(o,w),m.fromBufferAttribute(o,M),l.sub(c),d.sub(c),f.sub(u),m.sub(u);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(l).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(R),g.copy(d).multiplyScalar(f.x).addScaledVector(l,-m.x).multiplyScalar(R),s[D].add(x),s[w].add(x),s[M].add(x),h[D].add(g),h[w].add(g),h[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,w=v.length;D<w;++D){const M=v[D],R=M.start,I=M.count;for(let K=R,J=R+I;K<J;K+=3)p(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const y=new B,_=new B,L=new B,T=new B;function k(D){L.fromBufferAttribute(r,D),T.copy(L);const w=s[D];y.copy(w),y.sub(L.multiplyScalar(L.dot(w))).normalize(),_.crossVectors(T,w);const R=_.dot(h[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,R)}for(let D=0,w=v.length;D<w;++D){const M=v[D],R=M.start,I=M.count;for(let K=R,J=R+I;K<J;K+=3)k(e.getX(K+0)),k(e.getX(K+1)),k(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new si(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new B,o=new B,a=new B,s=new B,h=new B,c=new B,l=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),l.subVectors(a,o),d.subVectors(r,o),l.cross(d),s.fromBufferAttribute(i,m),h.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),s.add(l),h.add(l),c.add(l),i.setXYZ(m,s.x,s.y,s.z),i.setXYZ(x,h.x,h.y,h.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),l.subVectors(a,o),d.subVectors(r,o),l.cross(d),i.setXYZ(u+0,l.x,l.y,l.z),i.setXYZ(u+1,l.x,l.y,l.z),i.setXYZ(u+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(s,h){const c=s.array,l=s.itemSize,d=s.normalized,u=new c.constructor(h.length*l);let f=0,m=0;for(let x=0,g=h.length;x<g;x++){s.isInterleavedBufferAttribute?f=h[x]*s.data.stride+s.offset:f=h[x]*l;for(let p=0;p<l;p++)u[m++]=c[f++]}return new si(u,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,i=this.index.array,r=this.attributes;for(const s in r){const h=r[s],c=e(h,i);t.setAttribute(s,c)}const o=this.morphAttributes;for(const s in o){const h=[],c=o[s];for(let l=0,d=c.length;l<d;l++){const u=c[l],f=e(u,i);h.push(f)}t.morphAttributes[s]=h}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let s=0,h=a.length;s<h;s++){const c=a[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(e[c]=h[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const c=i[h];e.data.attributes[h]=c.toJSON(e.data)}const r={};let o=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];l.push(f.toJSON(e.data))}l.length>0&&(r[h]=l,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const l=r[c];this.setAttribute(c,l.clone(t))}const o=e.morphAttributes;for(const c in o){const l=[],d=o[c];for(let u=0,f=d.length;u<f;u++)l.push(d[u].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,l=a.length;c<l;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ou=new Ct,pr=new Hf,sa=new Gs,su=new B,aa=new B,ca=new B,la=new B,Gc=new B,ha=new B,au=new B,da=new B;class St extends Zt{constructor(e=new Sn,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){const s=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(o&&s){ha.set(0,0,0);for(let h=0,c=o.length;h<c;h++){const l=s[h],d=o[h];l!==0&&(Gc.fromBufferAttribute(d,e),a?ha.addScaledVector(Gc,l):ha.addScaledVector(Gc.sub(t),l))}t.add(ha)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(o),pr.copy(e.ray).recast(e.near),!(sa.containsPoint(pr.origin)===!1&&(pr.intersectSphere(sa,su)===null||pr.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(ou.copy(o).invert(),pr.copy(e.ray).applyMatrix4(ou),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,i){let r;const o=this.geometry,a=this.material,s=o.index,h=o.attributes.position,c=o.attributes.uv,l=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(s!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(s.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,L=y;_<L;_+=3){const T=s.getX(_),k=s.getX(_+1),D=s.getX(_+2);r=ua(this,p,e,i,c,l,d,T,k,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(s.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=s.getX(g),y=s.getX(g+1),_=s.getX(g+2);r=ua(this,a,e,i,c,l,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(h!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(h.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,L=y;_<L;_+=3){const T=_,k=_+1,D=_+2;r=ua(this,p,e,i,c,l,d,T,k,D),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),x=Math.min(h.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const v=g,y=g+1,_=g+2;r=ua(this,a,e,i,c,l,d,v,y,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function zm(n,e,t,i,r,o,a,s){let h;if(e.side===bn?h=i.intersectTriangle(a,o,r,!0,s):h=i.intersectTriangle(r,o,a,e.side===Gi,s),h===null)return null;da.copy(s),da.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:n}}function ua(n,e,t,i,r,o,a,s,h,c){n.getVertexPosition(s,aa),n.getVertexPosition(h,ca),n.getVertexPosition(c,la);const l=zm(n,e,t,i,aa,ca,la,au);if(l){const d=new B;Qn.getBarycoord(au,aa,ca,la,d),r&&(l.uv=Qn.getInterpolatedAttribute(r,s,h,c,d,new Te)),o&&(l.uv1=Qn.getInterpolatedAttribute(o,s,h,c,d,new Te)),a&&(l.normal=Qn.getInterpolatedAttribute(a,s,h,c,d,new B),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const u={a:s,b:h,c,normal:new B,materialIndex:0};Qn.getNormal(aa,ca,la,u.normal),l.face=u,l.barycoord=d}return l}class Wi extends Sn{constructor(e=1,t=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};const s=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);const h=[],c=[],l=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,t,e,a,o,0),m("z","y","x",1,-1,i,t,-e,a,o,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,o,4),m("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(h),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(d,2));function m(x,g,p,v,y,_,L,T,k,D,w){const M=_/k,R=L/D,I=_/2,K=L/2,J=T/2,j=k+1,$=D+1;let ce=0,te=0;const ge=new B;for(let xe=0;xe<$;xe++){const W=xe*R-K;for(let _e=0;_e<j;_e++){const fe=_e*M-I;ge[x]=fe*v,ge[g]=W*y,ge[p]=J,c.push(ge.x,ge.y,ge.z),ge[x]=0,ge[g]=0,ge[p]=T>0?1:-1,l.push(ge.x,ge.y,ge.z),d.push(_e/k),d.push(1-xe/D),ce+=1}}for(let xe=0;xe<D;xe++)for(let W=0;W<k;W++){const _e=u+W+j*xe,fe=u+W+j*(xe+1),ke=u+(W+1)+j*(xe+1),Ee=u+(W+1)+j*xe;h.push(_e,fe,Ee),h.push(fe,ke,Ee),te+=6}s.addGroup(f,te,w),f+=te,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Do(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function gn(n){const e={};for(let t=0;t<n.length;t++){const i=Do(n[t]);for(const r in i)e[r]=i[r]}return e}function Bm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const Gm={clone:Do,merge:gn};var Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Ho{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Do(e.uniforms),this.uniformsGroups=Bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Kf extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new B,cu=new Te,lu=new Te;class An extends Kf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,cu,lu),t.subVectors(lu,cu)}setViewOffset(e,t,i,r,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const h=a.fullWidth,c=a.fullHeight;o+=a.offsetX*r/h,t-=a.offsetY*i/c,r*=a.width/h,i*=a.height/c}const s=this.filmOffset;s!==0&&(o+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const no=-90,io=1;class Wm extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(no,io,e,t);r.layers=this.layers,this.add(r);const o=new An(no,io,e,t);o.layers=this.layers,this.add(o);const a=new An(no,io,e,t);a.layers=this.layers,this.add(a);const s=new An(no,io,e,t);s.layers=this.layers,this.add(s);const h=new An(no,io,e,t);h.layers=this.layers,this.add(h);const c=new An(no,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,a,s,h]=t;for(const c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,s,h,c,l]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,h),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,l),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class jf extends un{constructor(e=[],t=Po,i,r,o,a,s,h,c,l){super(e,t,i,r,o,a,s,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xm extends Ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),o=new Hi({name:"CubemapFromEquirect",uniforms:Do(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:nr});o.uniforms.tEquirect.value=t;const a=new St(r,o),s=t.minFilter;return t.minFilter===Rr&&(t.minFilter=fi),new Wm(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(o)}}class gi extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qm={type:"move"};class Hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,a=null;const s=this._targetRay,h=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const l=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=l.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return s!==null&&(s.visible=r!==null),h!==null&&(h.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Jh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=t}clone(){return new Jh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Km extends un{constructor(e=null,t=1,i=1,r,o,a,s,h,c=On,l=On,d,u){super(null,a,s,h,c,l,r,o,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hu extends si{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new Ct,du=new Ct,fa=[],uu=new Br,jm=new Ct,Qo=new St,es=new Gs;class Zh extends St{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),uu.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(uu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),es.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=e*o+1;for(let s=0;s<i.length;s++)i[s]=r[a+s]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),es.copy(this.boundingSphere),es.applyMatrix4(i),e.ray.intersectsSphere(es)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,ro),du.multiplyMatrices(i,ro),Qo.matrixWorld=du,Qo.raycast(e,fa);for(let a=0,s=fa.length;a<s;a++){const h=fa[a];h.instanceId=o,h.object=this,t.push(h)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Km(new Float32Array(r*this.count),r,this.count,Hh,pi));const o=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const s=this.geometry.morphTargetsRelative?1:1-a,h=r*e;o[h]=s,o.set(i,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vc=new B,Ym=new B,Jm=new at;class yr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Vc.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Vc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Jm.getNormalMatrix(e),r=this.coplanarPoint(Vc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mr=new Gs,Zm=new Te(.5,.5),pa=new B;class $h{constructor(e=new yr,t=new yr,i=new yr,r=new yr,o=new yr,a=new yr){this.planes=[e,t,i,r,o,a]}set(e,t,i,r,o,a){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(o),s[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){const r=this.planes,o=e.elements,a=o[0],s=o[1],h=o[2],c=o[3],l=o[4],d=o[5],u=o[6],f=o[7],m=o[8],x=o[9],g=o[10],p=o[11],v=o[12],y=o[13],_=o[14],L=o[15];if(r[0].setComponents(c-a,f-l,p-m,L-v).normalize(),r[1].setComponents(c+a,f+l,p+m,L+v).normalize(),r[2].setComponents(c+s,f+d,p+x,L+y).normalize(),r[3].setComponents(c-s,f-d,p-x,L-y).normalize(),i)r[4].setComponents(h,u,g,_).normalize(),r[5].setComponents(c-h,f-u,p-g,L-_).normalize();else if(r[4].setComponents(c-h,f-u,p-g,L-_).normalize(),t===mi)r[5].setComponents(c+h,f+u,p+g,L+_).normalize();else if(t===ja)r[5].setComponents(h,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);const t=Zm.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(pa.x=r.normal.x>0?e.max.x:e.min.x,pa.y=r.normal.y>0?e.max.y:e.min.y,pa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $m extends un{constructor(e,t,i,r,o,a,s,h,c){super(e,t,i,r,o,a,s,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Jf extends un{constructor(e,t,i=Dr,r,o,a,s=On,h=On,c,l=Rs,d=1){if(l!==Rs&&l!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,o,a,s,h,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zf extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gr extends Sn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],a=[],s=[],h=[],c=new B,l=new Te;a.push(0,0,0),s.push(0,0,1),h.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),s.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,h.push(l.x,l.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(s,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ur extends Sn{constructor(e=1,t=1,i=1,r=32,o=1,a=!1,s=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:s,thetaLength:h};const c=this;r=Math.floor(r),o=Math.floor(o);const l=[],d=[],u=[],f=[];let m=0;const x=[],g=i/2;let p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function v(){const _=new B,L=new B;let T=0;const k=(t-e)/i;for(let D=0;D<=o;D++){const w=[],M=D/o,R=M*(t-e)+e;for(let I=0;I<=r;I++){const K=I/r,J=K*h+s,j=Math.sin(J),$=Math.cos(J);L.x=R*j,L.y=-M*i+g,L.z=R*$,d.push(L.x,L.y,L.z),_.set(j,k,$).normalize(),u.push(_.x,_.y,_.z),f.push(K,1-M),w.push(m++)}x.push(w)}for(let D=0;D<r;D++)for(let w=0;w<o;w++){const M=x[w][D],R=x[w+1][D],I=x[w+1][D+1],K=x[w][D+1];(e>0||w!==0)&&(l.push(M,R,K),T+=3),(t>0||w!==o-1)&&(l.push(R,I,K),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){const L=m,T=new Te,k=new B;let D=0;const w=_===!0?e:t,M=_===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,g*M,0),u.push(0,M,0),f.push(.5,.5),m++;const R=m;for(let I=0;I<=r;I++){const J=I/r*h+s,j=Math.cos(J),$=Math.sin(J);k.x=w*$,k.y=g*M,k.z=w*j,d.push(k.x,k.y,k.z),u.push(0,M,0),T.x=j*.5+.5,T.y=$*.5*M+.5,f.push(T.x,T.y),m++}for(let I=0;I<r;I++){const K=L+I,J=R+I;_===!0?l.push(J,J+1,K):l.push(J+1,J,K),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qh extends Sn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const o=[],a=[];s(r),c(i),l(),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(o.slice(),3)),this.setAttribute("uv",new Et(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function s(v){const y=new B,_=new B,L=new B;for(let T=0;T<t.length;T+=3)f(t[T+0],y),f(t[T+1],_),f(t[T+2],L),h(y,_,L,v)}function h(v,y,_,L){const T=L+1,k=[];for(let D=0;D<=T;D++){k[D]=[];const w=v.clone().lerp(_,D/T),M=y.clone().lerp(_,D/T),R=T-D;for(let I=0;I<=R;I++)I===0&&D===T?k[D][I]=w:k[D][I]=w.clone().lerp(M,I/R)}for(let D=0;D<T;D++)for(let w=0;w<2*(T-D)-1;w++){const M=Math.floor(w/2);w%2===0?(u(k[D][M+1]),u(k[D+1][M]),u(k[D][M])):(u(k[D][M+1]),u(k[D+1][M+1]),u(k[D+1][M]))}}function c(v){const y=new B;for(let _=0;_<o.length;_+=3)y.x=o[_+0],y.y=o[_+1],y.z=o[_+2],y.normalize().multiplyScalar(v),o[_+0]=y.x,o[_+1]=y.y,o[_+2]=y.z}function l(){const v=new B;for(let y=0;y<o.length;y+=3){v.x=o[y+0],v.y=o[y+1],v.z=o[y+2];const _=g(v)/2/Math.PI+.5,L=p(v)/Math.PI+.5;a.push(_,1-L)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){const y=a[v+0],_=a[v+2],L=a[v+4],T=Math.max(y,_,L),k=Math.min(y,_,L);T>.9&&k<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),L<.2&&(a[v+4]+=1))}}function u(v){o.push(v.x,v.y,v.z)}function f(v,y){const _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){const v=new B,y=new B,_=new B,L=new B,T=new Te,k=new Te,D=new Te;for(let w=0,M=0;w<o.length;w+=9,M+=6){v.set(o[w+0],o[w+1],o[w+2]),y.set(o[w+3],o[w+4],o[w+5]),_.set(o[w+6],o[w+7],o[w+8]),T.set(a[M+0],a[M+1]),k.set(a[M+2],a[M+3]),D.set(a[M+4],a[M+5]),L.copy(v).add(y).add(_).divideScalar(3);const R=g(L);x(T,M+0,v,R),x(k,M+2,y,R),x(D,M+4,_,R)}}function x(v,y,_,L){L<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=L/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qh(e.vertices,e.indices,e.radius,e.details)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const o=i.length;let a;t?a=t:a=e*i[o-1];let s=0,h=o-1,c;for(;s<=h;)if(r=Math.floor(s+(h-s)/2),c=i[r]-a,c<0)s=r+1;else if(c>0)h=r-1;else{h=r;break}if(r=h,i[r]===a)return r/(o-1);const l=i[r],u=i[r+1]-l,f=(a-l)/u;return(r+f)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const a=this.getPoint(r),s=this.getPoint(o),h=t||(a.isVector2?new Te:new B);return h.copy(s).sub(a).normalize(),h}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],o=[],a=[],s=new B,h=new Ct;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new B)}o[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const l=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);l<=c&&(c=l,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],s),a[0].crossVectors(r[0],o[0]);for(let f=1;f<=e;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();const m=Math.acos(ht(r[f-1].dot(r[f]),-1,1));o[f].applyMatrix4(h.makeRotationAxis(s,m))}a[f].crossVectors(r[f],o[f])}if(t===!0){let f=Math.acos(ht(o[0].dot(o[e]),-1,1));f/=e,r[0].dot(s.crossVectors(o[0],o[e]))>0&&(f=-f);for(let m=1;m<=e;m++)o[m].applyMatrix4(h.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ed extends bi{constructor(e=0,t=0,i=1,r=1,o=0,a=Math.PI*2,s=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=s,this.aRotation=h}getPoint(e,t=new Te){const i=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);const s=this.aStartAngle+e*o;let h=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=h-this.aX,f=c-this.aY;h=u*l-f*d+this.aX,c=u*d+f*l+this.aY}return i.set(h,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qm extends ed{constructor(e,t,i,r,o,a){super(e,t,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}}function td(){let n=0,e=0,t=0,i=0;function r(o,a,s,h){n=o,e=s,t=-3*o+3*a-2*s-h,i=2*o-2*a+s+h}return{initCatmullRom:function(o,a,s,h,c){r(a,s,c*(s-o),c*(h-a))},initNonuniformCatmullRom:function(o,a,s,h,c,l,d){let u=(a-o)/c-(s-o)/(c+l)+(s-a)/l,f=(s-a)/l-(h-a)/(l+d)+(h-s)/d;u*=l,f*=l,r(a,s,u,f)},calc:function(o){const a=o*o,s=a*o;return n+e*o+t*a+i*s}}}const ma=new B,Wc=new td,Xc=new td,qc=new td;class e1 extends bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,o=r.length,a=(o-(this.closed?0:1))*e;let s=Math.floor(a),h=a-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/o)+1)*o:h===0&&s===o-1&&(s=o-2,h=1);let c,l;this.closed||s>0?c=r[(s-1)%o]:(ma.subVectors(r[0],r[1]).add(r[0]),c=ma);const d=r[s%o],u=r[(s+1)%o];if(this.closed||s+2<o?l=r[(s+2)%o]:(ma.subVectors(r[o-1],r[o-2]).add(r[o-1]),l=ma),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wc.initNonuniformCatmullRom(c.x,d.x,u.x,l.x,m,x,g),Xc.initNonuniformCatmullRom(c.y,d.y,u.y,l.y,m,x,g),qc.initNonuniformCatmullRom(c.z,d.z,u.z,l.z,m,x,g)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,d.x,u.x,l.x,this.tension),Xc.initCatmullRom(c.y,d.y,u.y,l.y,this.tension),qc.initCatmullRom(c.z,d.z,u.z,l.z,this.tension));return i.set(Wc.calc(h),Xc.calc(h),qc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function fu(n,e,t,i,r){const o=(i-e)*.5,a=(r-t)*.5,s=n*n,h=n*s;return(2*t-2*i+o+a)*h+(-3*t+3*i-2*o-a)*s+o*n+t}function t1(n,e){const t=1-n;return t*t*e}function n1(n,e){return 2*(1-n)*n*e}function i1(n,e){return n*n*e}function ms(n,e,t,i){return t1(n,e)+n1(n,t)+i1(n,i)}function r1(n,e){const t=1-n;return t*t*t*e}function o1(n,e){const t=1-n;return 3*t*t*n*e}function s1(n,e){return 3*(1-n)*n*n*e}function a1(n,e){return n*n*n*e}function gs(n,e,t,i,r){return r1(n,e)+o1(n,t)+s1(n,i)+a1(n,r)}class $f extends bi{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(gs(e,r.x,o.x,a.x,s.x),gs(e,r.y,o.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class c1 extends bi{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,o=this.v1,a=this.v2,s=this.v3;return i.set(gs(e,r.x,o.x,a.x,s.x),gs(e,r.y,o.y,a.y,s.y),gs(e,r.z,o.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qf extends bi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class l1 extends bi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ep extends bi{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(ms(e,r.x,o.x,a.x),ms(e,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tp extends bi{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,o=this.v1,a=this.v2;return i.set(ms(e,r.x,o.x,a.x),ms(e,r.y,o.y,a.y),ms(e,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class np extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const i=t,r=this.points,o=(r.length-1)*e,a=Math.floor(o),s=o-a,h=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(fu(s,h.x,c.x,l.x,d.x),fu(s,h.y,c.y,l.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Te().fromArray(r))}return this}}var hh=Object.freeze({__proto__:null,ArcCurve:Qm,CatmullRomCurve3:e1,CubicBezierCurve:$f,CubicBezierCurve3:c1,EllipseCurve:ed,LineCurve:Qf,LineCurve3:l1,QuadraticBezierCurve:ep,QuadraticBezierCurve3:tp,SplineCurve:np});class h1 extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const a=r[o]-i,s=this.curves[o],h=s.getLength(),c=h===0?0:1-a/h;return s.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const a=o[r],s=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(s);for(let c=0;c<h.length;c++){const l=h[c];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new hh[r.type]().fromJSON(r))}return this}}class pu extends h1{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qf(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const o=new ep(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,a){const s=new $f(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(o,a));return this.curves.push(s),this.currentPoint.set(o,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new np(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,a){const s=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+s,t+h,i,r,o,a),this}absarc(e,t,i,r,o,a){return this.absellipse(e,t,i,i,r,o,a),this}ellipse(e,t,i,r,o,a,s,h){const c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,i,r,o,a,s,h),this}absellipse(e,t,i,r,o,a,s,h){const c=new ed(e,t,i,r,o,a,s,h);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uc extends pu{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pu().fromJSON(r))}return this}}function d1(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let o=ip(n,0,r,t,!0);const a=[];if(!o||o.next===o.prev)return a;let s,h,c;if(i&&(o=g1(n,e,o,t)),n.length>80*t){s=1/0,h=1/0;let l=-1/0,d=-1/0;for(let u=t;u<r;u+=t){const f=n[u],m=n[u+1];f<s&&(s=f),m<h&&(h=m),f>l&&(l=f),m>d&&(d=m)}c=Math.max(l-s,d-h),c=c!==0?32767/c:0}return Ls(o,a,t,s,h,c,0),a}function ip(n,e,t,i,r){let o;if(r===A1(n,e,t,i)>0)for(let a=e;a<t;a+=i)o=mu(a/i|0,n[a],n[a+1],o);else for(let a=t-i;a>=e;a-=i)o=mu(a/i|0,n[a],n[a+1],o);return o&&Io(o,o.next)&&(Is(o),o=o.next),o}function Nr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Io(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Is(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ls(n,e,t,i,r,o,a){if(!n)return;!a&&o&&b1(n,i,r,o);let s=n;for(;n.prev!==n.next;){const h=n.prev,c=n.next;if(o?f1(n,i,r,o):u1(n)){e.push(h.i,n.i,c.i),Is(n),n=c.next,s=c.next;continue}if(n=c,n===s){a?a===1?(n=p1(Nr(n),e),Ls(n,e,t,i,r,o,2)):a===2&&m1(n,e,t,i,r,o):Ls(Nr(n),e,t,i,r,o,1);break}}}function u1(n){const e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;const r=e.x,o=t.x,a=i.x,s=e.y,h=t.y,c=i.y,l=Math.min(r,o,a),d=Math.min(s,h,c),u=Math.max(r,o,a),f=Math.max(s,h,c);let m=i.next;for(;m!==e;){if(m.x>=l&&m.x<=u&&m.y>=d&&m.y<=f&&ss(r,s,o,h,a,c,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function f1(n,e,t,i){const r=n.prev,o=n,a=n.next;if(Bt(r,o,a)>=0)return!1;const s=r.x,h=o.x,c=a.x,l=r.y,d=o.y,u=a.y,f=Math.min(s,h,c),m=Math.min(l,d,u),x=Math.max(s,h,c),g=Math.max(l,d,u),p=dh(f,m,e,t,i),v=dh(x,g,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ss(s,l,h,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ss(s,l,h,d,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ss(s,l,h,d,c,u,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ss(s,l,h,d,c,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function p1(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Io(i,r)&&op(i,t,t.next,r)&&Ds(i,r)&&Ds(r,i)&&(e.push(i.i,t.i,r.i),Is(t),Is(t.next),t=n=r),t=t.next}while(t!==n);return Nr(t)}function m1(n,e,t,i,r,o){let a=n;do{let s=a.next.next;for(;s!==a.prev;){if(a.i!==s.i&&S1(a,s)){let h=sp(a,s);a=Nr(a,a.next),h=Nr(h,h.next),Ls(a,e,t,i,r,o,0),Ls(h,e,t,i,r,o,0);return}s=s.next}a=a.next}while(a!==n)}function g1(n,e,t,i){const r=[];for(let o=0,a=e.length;o<a;o++){const s=e[o]*i,h=o<a-1?e[o+1]*i:n.length,c=ip(n,s,h,i,!1);c===c.next&&(c.steiner=!0),r.push(w1(c))}r.sort(x1);for(let o=0;o<r.length;o++)t=v1(r[o],t);return t}function x1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function v1(n,e){const t=_1(n,e);if(!t)return e;const i=sp(t,n);return Nr(i,i.next),Nr(t,t.next)}function _1(n,e){let t=e;const i=n.x,r=n.y;let o=-1/0,a;if(Io(n,t))return t;do{if(Io(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>o&&(o=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const s=a,h=a.x,c=a.y;let l=1/0;t=a;do{if(i>=t.x&&t.x>=h&&i!==t.x&&rp(r<c?i:o,r,h,c,r<c?o:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Ds(t,n)&&(d<l||d===l&&(t.x>a.x||t.x===a.x&&y1(a,t)))&&(a=t,l=d)}t=t.next}while(t!==s);return a}function y1(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function b1(n,e,t,i){let r=n;do r.z===0&&(r.z=dh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,M1(r)}function M1(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let a=i,s=0;for(let c=0;c<t&&(s++,a=a.nextZ,!!a);c++);let h=t;for(;s>0||h>0&&a;)s!==0&&(h===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,s--):(r=a,a=a.nextZ,h--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=a}o.nextZ=null,t*=2}while(e>1);return n}function dh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function w1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rp(n,e,t,i,r,o,a,s){return(r-a)*(e-s)>=(n-a)*(o-s)&&(n-a)*(i-s)>=(t-a)*(e-s)&&(t-a)*(o-s)>=(r-a)*(i-s)}function ss(n,e,t,i,r,o,a,s){return!(n===a&&e===s)&&rp(n,e,t,i,r,o,a,s)}function S1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!E1(n,e)&&(Ds(n,e)&&Ds(e,n)&&T1(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Io(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Io(n,e){return n.x===e.x&&n.y===e.y}function op(n,e,t,i){const r=xa(Bt(n,e,t)),o=xa(Bt(n,e,i)),a=xa(Bt(t,i,n)),s=xa(Bt(t,i,e));return!!(r!==o&&a!==s||r===0&&ga(n,t,e)||o===0&&ga(n,i,e)||a===0&&ga(t,n,i)||s===0&&ga(t,e,i))}function ga(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function xa(n){return n>0?1:n<0?-1:0}function E1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&op(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ds(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function T1(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sp(n,e){const t=uh(n.i,n.x,n.y),i=uh(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function mu(n,e,t,i){const r=uh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Is(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A1(n,e,t,i){let r=0;for(let o=e,a=t-i;o<t;o+=i)r+=(n[a]-n[o])*(n[o+1]+n[a+1]),a=o;return r}class R1{static triangulate(e,t,i=2){return d1(e,t,i)}}class go{static area(e){const t=e.length;let i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return go.area(e)<0}static triangulateShape(e,t){const i=[],r=[],o=[];gu(e),xu(i,e);let a=e.length;t.forEach(gu);for(let h=0;h<t.length;h++)r.push(a),a+=t[h].length,xu(i,t[h]);const s=R1.triangulate(i,r);for(let h=0;h<s.length;h+=3)o.push(s.slice(h,h+3));return o}}function gu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function xu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Hs extends Sn{constructor(e=new uc([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],o=[];for(let s=0,h=e.length;s<h;s++){const c=e[s];a(c)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(o,2)),this.computeVertexNormals();function a(s){const h=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:C1;let y,_=!1,L,T,k,D;p&&(y=p.getSpacedPoints(l),_=!0,u=!1,L=p.computeFrenetFrames(l,!1),T=new B,k=new B,D=new B),u||(g=0,f=0,m=0,x=0);const w=s.extractPoints(c);let M=w.shape;const R=w.holes;if(!go.isClockWise(M)){M=M.reverse();for(let ee=0,X=R.length;ee<X;ee++){const P=R[ee];go.isClockWise(P)&&(R[ee]=P.reverse())}}function K(ee){const P=10000000000000001e-36;let A=ee[0];for(let N=1;N<=ee.length;N++){const z=N%ee.length,H=ee[z],ie=H.x-A.x,ue=H.y-A.y,S=ie*ie+ue*ue,b=Math.max(Math.abs(H.x),Math.abs(H.y),Math.abs(A.x),Math.abs(A.y)),V=P*b*b;if(S<=V){ee.splice(z,1),N--;continue}A=H}}K(M),R.forEach(K);const J=R.length,j=M;for(let ee=0;ee<J;ee++){const X=R[ee];M=M.concat(X)}function $(ee,X,P){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(X,P)}const ce=M.length;function te(ee,X,P){let A,N,z;const H=ee.x-X.x,ie=ee.y-X.y,ue=P.x-ee.x,S=P.y-ee.y,b=H*H+ie*ie,V=H*S-ie*ue;if(Math.abs(V)>Number.EPSILON){const Q=Math.sqrt(b),me=Math.sqrt(ue*ue+S*S),le=X.x-ie/Q,Ke=X.y+H/Q,Ae=P.x-S/me,We=P.y+ue/me,Xe=((Ae-le)*S-(We-Ke)*ue)/(H*S-ie*ue);A=le+H*Xe-ee.x,N=Ke+ie*Xe-ee.y;const be=A*A+N*N;if(be<=2)return new Te(A,N);z=Math.sqrt(be/2)}else{let Q=!1;H>Number.EPSILON?ue>Number.EPSILON&&(Q=!0):H<-Number.EPSILON?ue<-Number.EPSILON&&(Q=!0):Math.sign(ie)===Math.sign(S)&&(Q=!0),Q?(A=-ie,N=H,z=Math.sqrt(b)):(A=H,N=ie,z=Math.sqrt(b/2))}return new Te(A/z,N/z)}const ge=[];for(let ee=0,X=j.length,P=X-1,A=ee+1;ee<X;ee++,P++,A++)P===X&&(P=0),A===X&&(A=0),ge[ee]=te(j[ee],j[P],j[A]);const xe=[];let W,_e=ge.concat();for(let ee=0,X=J;ee<X;ee++){const P=R[ee];W=[];for(let A=0,N=P.length,z=N-1,H=A+1;A<N;A++,z++,H++)z===N&&(z=0),H===N&&(H=0),W[A]=te(P[A],P[z],P[H]);xe.push(W),_e=_e.concat(W)}let fe;if(g===0)fe=go.triangulateShape(j,R);else{const ee=[],X=[];for(let P=0;P<g;P++){const A=P/g,N=f*Math.cos(A*Math.PI/2),z=m*Math.sin(A*Math.PI/2)+x;for(let H=0,ie=j.length;H<ie;H++){const ue=$(j[H],ge[H],z);oe(ue.x,ue.y,-N),A===0&&ee.push(ue)}for(let H=0,ie=J;H<ie;H++){const ue=R[H];W=xe[H];const S=[];for(let b=0,V=ue.length;b<V;b++){const Q=$(ue[b],W[b],z);oe(Q.x,Q.y,-N),A===0&&S.push(Q)}A===0&&X.push(S)}}fe=go.triangulateShape(ee,X)}const ke=fe.length,Ee=m+x;for(let ee=0;ee<ce;ee++){const X=u?$(M[ee],_e[ee],Ee):M[ee];_?(k.copy(L.normals[0]).multiplyScalar(X.x),T.copy(L.binormals[0]).multiplyScalar(X.y),D.copy(y[0]).add(k).add(T),oe(D.x,D.y,D.z)):oe(X.x,X.y,0)}for(let ee=1;ee<=l;ee++)for(let X=0;X<ce;X++){const P=u?$(M[X],_e[X],Ee):M[X];_?(k.copy(L.normals[ee]).multiplyScalar(P.x),T.copy(L.binormals[ee]).multiplyScalar(P.y),D.copy(y[ee]).add(k).add(T),oe(D.x,D.y,D.z)):oe(P.x,P.y,d/l*ee)}for(let ee=g-1;ee>=0;ee--){const X=ee/g,P=f*Math.cos(X*Math.PI/2),A=m*Math.sin(X*Math.PI/2)+x;for(let N=0,z=j.length;N<z;N++){const H=$(j[N],ge[N],A);oe(H.x,H.y,d+P)}for(let N=0,z=R.length;N<z;N++){const H=R[N];W=xe[N];for(let ie=0,ue=H.length;ie<ue;ie++){const S=$(H[ie],W[ie],A);_?oe(S.x,S.y+y[l-1].y,y[l-1].x+P):oe(S.x,S.y,d+P)}}}F(),O();function F(){const ee=r.length/3;if(u){let X=0,P=ce*X;for(let A=0;A<ke;A++){const N=fe[A];U(N[2]+P,N[1]+P,N[0]+P)}X=l+g*2,P=ce*X;for(let A=0;A<ke;A++){const N=fe[A];U(N[0]+P,N[1]+P,N[2]+P)}}else{for(let X=0;X<ke;X++){const P=fe[X];U(P[2],P[1],P[0])}for(let X=0;X<ke;X++){const P=fe[X];U(P[0]+ce*l,P[1]+ce*l,P[2]+ce*l)}}i.addGroup(ee,r.length/3-ee,0)}function O(){const ee=r.length/3;let X=0;Z(j,X),X+=j.length;for(let P=0,A=R.length;P<A;P++){const N=R[P];Z(N,X),X+=N.length}i.addGroup(ee,r.length/3-ee,1)}function Z(ee,X){let P=ee.length;for(;--P>=0;){const A=P;let N=P-1;N<0&&(N=ee.length-1);for(let z=0,H=l+g*2;z<H;z++){const ie=ce*z,ue=ce*(z+1),S=X+A+ie,b=X+N+ie,V=X+N+ue,Q=X+A+ue;se(S,b,V,Q)}}}function oe(ee,X,P){h.push(ee),h.push(X),h.push(P)}function U(ee,X,P){ae(ee),ae(X),ae(P);const A=r.length/3,N=v.generateTopUV(i,r,A-3,A-2,A-1);C(N[0]),C(N[1]),C(N[2])}function se(ee,X,P,A){ae(ee),ae(X),ae(A),ae(X),ae(P),ae(A);const N=r.length/3,z=v.generateSideWallUV(i,r,N-6,N-3,N-2,N-1);C(z[0]),C(z[1]),C(z[3]),C(z[1]),C(z[2]),C(z[3])}function ae(ee){r.push(h[ee*3+0]),r.push(h[ee*3+1]),r.push(h[ee*3+2])}function C(ee){o.push(ee.x),o.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return P1(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,a=e.shapes.length;o<a;o++){const s=t[e.shapes[o]];i.push(s)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new hh[r.type]().fromJSON(r)),new Hs(i,e.options)}}const C1={generateTopUV:function(n,e,t,i,r){const o=e[t*3],a=e[t*3+1],s=e[i*3],h=e[i*3+1],c=e[r*3],l=e[r*3+1];return[new Te(o,a),new Te(s,h),new Te(c,l)]},generateSideWallUV:function(n,e,t,i,r,o){const a=e[t*3],s=e[t*3+1],h=e[t*3+2],c=e[i*3],l=e[i*3+1],d=e[i*3+2],u=e[r*3],f=e[r*3+1],m=e[r*3+2],x=e[o*3],g=e[o*3+1],p=e[o*3+2];return Math.abs(s-l)<Math.abs(a-c)?[new Te(a,1-h),new Te(c,1-d),new Te(u,1-m),new Te(x,1-p)]:[new Te(s,1-h),new Te(l,1-d),new Te(f,1-m),new Te(g,1-p)]}};function P1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class nd extends Qh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nd(e.radius,e.detail)}}class Vs extends Sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,a=t/2,s=Math.floor(i),h=Math.floor(r),c=s+1,l=h+1,d=e/s,u=t/h,f=[],m=[],x=[],g=[];for(let p=0;p<l;p++){const v=p*u-a;for(let y=0;y<c;y++){const _=y*d-o;m.push(_,-v,0),x.push(0,0,1),g.push(y/s),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let v=0;v<s;v++){const y=v+c*p,_=v+c*(p+1),L=v+1+c*(p+1),T=v+1+c*p;f.push(y,_,T),f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class id extends Sn{constructor(e=.5,t=1,i=32,r=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const s=[],h=[],c=[],l=[];let d=e;const u=(t-e)/r,f=new B,m=new Te;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const p=o+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),h.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,l.push(m.x,m.y)}d+=u}for(let x=0;x<r;x++){const g=x*(i+1);for(let p=0;p<i;p++){const v=p+g,y=v,_=v+i+1,L=v+i+2,T=v+1;s.push(y,_,T),s.push(_,L,T)}}this.setIndex(s),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new id(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ws extends Sn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,a=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(a+s,Math.PI);let c=0;const l=[],d=new B,u=new B,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const v=[],y=p/i;let _=0;p===0&&a===0?_=.5/t:p===i&&h===Math.PI&&(_=-.5/t);for(let L=0;L<=t;L++){const T=L/t;d.x=-e*Math.cos(r+T*o)*Math.sin(a+y*s),d.y=e*Math.cos(a+y*s),d.z=e*Math.sin(r+T*o)*Math.sin(a+y*s),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+_,1-y),v.push(c++)}l.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const y=l[p][v+1],_=l[p][v],L=l[p+1][v],T=l[p+1][v+1];(p!==0||a>0)&&f.push(y,_,T),(p!==i-1||h<Math.PI)&&f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new Et(m,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rd extends Sn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const a=[],s=[],h=[],c=[],l=new B,d=new B,u=new B;for(let f=0;f<=i;f++)for(let m=0;m<=r;m++){const x=m/r*o,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),s.push(d.x,d.y,d.z),l.x=e*Math.cos(x),l.y=e*Math.sin(x),u.subVectors(d,l).normalize(),h.push(u.x,u.y,u.z),c.push(m/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=r;m++){const x=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,v=(r+1)*f+m;a.push(x,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class k1 extends Ho{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new lt(16777215),this.specular=new lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vo extends Ho{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class L1 extends Ho{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class D1 extends Ho{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class od extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class I1 extends od{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Kc=new Ct,vu=new B,_u=new B;class ap{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $h,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),_u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_u),t.updateMatrixWorld(),Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yu=new Ct,ts=new B,jc=new B;class U1 extends ap{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(ts),jc.copy(i.position),jc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jc),i.updateMatrixWorld(),r.makeTranslation(-ts.x,-ts.y,-ts.z),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu,i.coordinateSystem,i.reversedDepth)}}class sd extends od{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new U1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cp extends Kf{constructor(e=-1,t=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,a=i+e,s=r+t,h=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,s-=l*this.view.offsetY,h=s-l*this.view.height}this.projectionMatrix.makeOrthographic(o,a,s,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class N1 extends ap{constructor(){super(new cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class F1 extends od{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new N1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class O1 extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const bu=new Ct;class lp{constructor(e,t,i=0,r=1/0){this.ray=new Hf(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Yh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(e,t=!0,i=[]){return fh(e,this,i,t),i.sort(Mu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)fh(e[r],this,i,t);return i.sort(Mu),i}}function Mu(n,e){return n.distance-e.distance}function fh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let a=0,s=o.length;a<s;a++)fh(o[a],e,t,!0)}}function wu(n,e,t,i){const r=z1(i);switch(t){case Nf:return n*e;case Hh:return n*e/r.components*r.byteLength;case Vh:return n*e/r.components*r.byteLength;case Of:return n*e*2/r.components*r.byteLength;case Wh:return n*e*2/r.components*r.byteLength;case Ff:return n*e*3/r.components*r.byteLength;case ii:return n*e*4/r.components*r.byteLength;case Xh:return n*e*4/r.components*r.byteLength;case Ra:case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fl:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Nl:case Ol:return Math.max(n,8)*Math.max(e,8)/2;case Bl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ih:case rh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sh:case ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ch:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z1(n){switch(n){case _i:case Lf:return{byteLength:1,components:1};case Ts:case Df:case Bs:return{byteLength:2,components:1};case Bh:case Gh:return{byteLength:2,components:4};case Dr:case zh:case pi:return{byteLength:4,components:1};case If:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hp(){let n=null,e=!1,t=null,i=null;function r(o,a){t(o,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function B1(n){const e=new WeakMap;function t(s,h){const c=s.array,l=s.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(h,u),n.bufferData(h,c,l),s.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function i(s,h,c){const l=h.array,d=h.updateRanges;if(n.bindBuffer(c,s),d.length===0)n.bufferSubData(c,0,l);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];n.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function o(s){s.isInterleavedBufferAttribute&&(s=s.data);const h=e.get(s);h&&(n.deleteBuffer(h.buffer),e.delete(s))}function a(s,h){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const l=e.get(s);(!l||l.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=e.get(s);if(c===void 0)e.set(s,t(s,h));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,h),c.version=s.version}}return{get:r,remove:o,update:a}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H1=`#ifdef USE_ALPHAHASH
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
#endif`,V1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,j1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,zg=`struct PhysicalMaterial {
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
}`,Bg=`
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gx=`uniform sampler2D t2D;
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$x=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,t2=`uniform vec3 diffuse;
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define LAMBERT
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
}`,r2=`#define MATCAP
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
}`,o2=`#define MATCAP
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
}`,s2=`#define NORMAL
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
}`,a2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,h2=`#define STANDARD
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
}`,d2=`#define STANDARD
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
}`,u2=`#define TOON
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
}`,f2=`#define TOON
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
}`,p2=`uniform float size;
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:G1,alphahash_pars_fragment:H1,alphamap_fragment:V1,alphamap_pars_fragment:W1,alphatest_fragment:X1,alphatest_pars_fragment:q1,aomap_fragment:K1,aomap_pars_fragment:j1,batching_pars_vertex:Y1,batching_vertex:J1,begin_vertex:Z1,beginnormal_vertex:$1,bsdfs:Q1,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:rg,clipping_planes_vertex:og,color_fragment:sg,color_pars_fragment:ag,color_pars_vertex:cg,color_vertex:lg,common:hg,cube_uv_reflection_fragment:dg,defaultnormal_vertex:ug,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:yg,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:wg,fog_vertex:Sg,fog_pars_vertex:Eg,fog_fragment:Tg,fog_pars_fragment:Ag,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:kg,lights_pars_begin:Lg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Ug,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Og,lights_physical_pars_fragment:zg,lights_fragment_begin:Bg,lights_fragment_maps:Gg,lights_fragment_end:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:Kg,map_pars_fragment:jg,map_particle_fragment:Yg,map_particle_pars_fragment:Jg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Qg,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:sx,normal_pars_vertex:ax,normal_vertex:cx,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:hx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:vx,dithering_pars_fragment:_x,roughnessmap_fragment:yx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:wx,shadowmap_vertex:Sx,shadowmask_pars_fragment:Ex,skinbase_vertex:Tx,skinning_pars_vertex:Ax,skinning_vertex:Rx,skinnormal_vertex:Cx,specularmap_fragment:Px,specularmap_pars_fragment:kx,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ix,transmission_pars_fragment:Ux,uv_pars_fragment:Nx,uv_pars_vertex:Fx,uv_vertex:Ox,worldpos_vertex:zx,background_vert:Bx,background_frag:Gx,backgroundCube_vert:Hx,backgroundCube_frag:Vx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:Kx,distanceRGBA_vert:jx,distanceRGBA_frag:Yx,equirect_vert:Jx,equirect_frag:Zx,linedashed_vert:$x,linedashed_frag:Qx,meshbasic_vert:e2,meshbasic_frag:t2,meshlambert_vert:n2,meshlambert_frag:i2,meshmatcap_vert:r2,meshmatcap_frag:o2,meshnormal_vert:s2,meshnormal_frag:a2,meshphong_vert:c2,meshphong_frag:l2,meshphysical_vert:h2,meshphysical_frag:d2,meshtoon_vert:u2,meshtoon_frag:f2,points_vert:p2,points_frag:m2,shadow_vert:g2,shadow_frag:x2,sprite_vert:v2,sprite_frag:_2},Le={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},di={basic:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:gn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:gn([Le.lights,Le.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};di.physical={uniforms:gn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const va={r:0,b:0,g:0},gr=new jn,y2=new Ct;function b2(n,e,t,i,r,o,a){const s=new lt(0);let h=o===!0?0:1,c,l,d=null,u=0,f=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1;const L=m(y);L===null?p(s,h):L&&L.isColor&&(p(L,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){const L=m(_);L&&(L.isCubeTexture||L.mapping===dc)?(l===void 0&&(l=new St(new Wi(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Do(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,k,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),gr.copy(_.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),l.material.uniforms.envMap.value=L,l.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y2.makeRotationFromEuler(gr)),l.material.toneMapped=gt.getTransfer(L.colorSpace)!==At,(d!==L||u!==L.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=L,u=L.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new St(new Vs(2,2),new Hi({name:"BackgroundMaterial",uniforms:Do(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(L.colorSpace)!==At,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=L,u=L.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(va,qf(n)),i.buffers.color.setClear(va.r,va.g,va.b,_,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,_=1){s.set(y),h=_,p(s,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,p(s,h)},render:x,addToRenderList:g,dispose:v}}function M2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null);let o=r,a=!1;function s(M,R,I,K,J){let j=!1;const $=d(K,I,R);o!==$&&(o=$,c(o.object)),j=f(M,K,I,J),j&&m(M,K,I,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,_(M,R,I,K),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function h(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function l(M){return n.deleteVertexArray(M)}function d(M,R,I){const K=I.wireframe===!0;let J=i[M.id];J===void 0&&(J={},i[M.id]=J);let j=J[R.id];j===void 0&&(j={},J[R.id]=j);let $=j[K];return $===void 0&&($=u(h()),j[K]=$),$}function u(M){const R=[],I=[],K=[];for(let J=0;J<t;J++)R[J]=0,I[J]=0,K[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:K,object:M,attributes:{},index:null}}function f(M,R,I,K){const J=o.attributes,j=R.attributes;let $=0;const ce=I.getAttributes();for(const te in ce)if(ce[te].location>=0){const xe=J[te];let W=j[te];if(W===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),xe===void 0||xe.attribute!==W||W&&xe.data!==W.data)return!0;$++}return o.attributesNum!==$||o.index!==K}function m(M,R,I,K){const J={},j=R.attributes;let $=0;const ce=I.getAttributes();for(const te in ce)if(ce[te].location>=0){let xe=j[te];xe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor));const W={};W.attribute=xe,xe&&xe.data&&(W.data=xe.data),J[te]=W,$++}o.attributes=J,o.attributesNum=$,o.index=K}function x(){const M=o.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function g(M){p(M,0)}function p(M,R){const I=o.newAttributes,K=o.enabledAttributes,J=o.attributeDivisors;I[M]=1,K[M]===0&&(n.enableVertexAttribArray(M),K[M]=1),J[M]!==R&&(n.vertexAttribDivisor(M,R),J[M]=R)}function v(){const M=o.newAttributes,R=o.enabledAttributes;for(let I=0,K=R.length;I<K;I++)R[I]!==M[I]&&(n.disableVertexAttribArray(I),R[I]=0)}function y(M,R,I,K,J,j,$){$===!0?n.vertexAttribIPointer(M,R,I,J,j):n.vertexAttribPointer(M,R,I,K,J,j)}function _(M,R,I,K){x();const J=K.attributes,j=I.getAttributes(),$=R.defaultAttributeValues;for(const ce in j){const te=j[ce];if(te.location>=0){let ge=J[ce];if(ge===void 0&&(ce==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),ce==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ge!==void 0){const xe=ge.normalized,W=ge.itemSize,_e=e.get(ge);if(_e===void 0)continue;const fe=_e.buffer,ke=_e.type,Ee=_e.bytesPerElement,F=ke===n.INT||ke===n.UNSIGNED_INT||ge.gpuType===zh;if(ge.isInterleavedBufferAttribute){const O=ge.data,Z=O.stride,oe=ge.offset;if(O.isInstancedInterleavedBuffer){for(let U=0;U<te.locationSize;U++)p(te.location+U,O.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let U=0;U<te.locationSize;U++)g(te.location+U);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let U=0;U<te.locationSize;U++)y(te.location+U,W/te.locationSize,ke,xe,Z*Ee,(oe+W/te.locationSize*U)*Ee,F)}else{if(ge.isInstancedBufferAttribute){for(let O=0;O<te.locationSize;O++)p(te.location+O,ge.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let O=0;O<te.locationSize;O++)g(te.location+O);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let O=0;O<te.locationSize;O++)y(te.location+O,W/te.locationSize,ke,xe,W*Ee,W/te.locationSize*O*Ee,F)}}else if($!==void 0){const xe=$[ce];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(te.location,xe);break;case 3:n.vertexAttrib3fv(te.location,xe);break;case 4:n.vertexAttrib4fv(te.location,xe);break;default:n.vertexAttrib1fv(te.location,xe)}}}}v()}function L(){D();for(const M in i){const R=i[M];for(const I in R){const K=R[I];for(const J in K)l(K[J].object),delete K[J];delete R[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const I in R){const K=R[I];for(const J in K)l(K[J].object),delete K[J];delete R[I]}delete i[M.id]}function k(M){for(const R in i){const I=i[R];if(I[M.id]===void 0)continue;const K=I[M.id];for(const J in K)l(K[J].object),delete K[J];delete I[M.id]}}function D(){w(),a=!0,o!==r&&(o=r,c(o.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:D,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function w2(n,e,t){let i;function r(c){i=c}function o(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function s(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let m=0;m<d;m++)f+=l[m];t.update(f,i,1)}function h(c,l,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],l[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,l,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=l[x]*u[x];t.update(m,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=s,this.renderMultiDrawInstances=h}function S2(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(k){return!(k!==ii&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(k){const D=k===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==_i&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==pi&&!D)}function h(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function E2(n){const e=this;let t=null,i=0,r=!1,o=!1;const a=new yr,s=new at,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){o=!0,l(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){t=l(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||o&&!g)o?l(null):c();else{const v=o?0:i,y=v*4;let _=p.clippingState||null;h.value=_,_=l(m,u,y,f);for(let L=0;L!==y;++L)_[L]=t[L];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=h.value,m!==!0||g===null){const p=f+x*4,v=u.matrixWorldInverse;s.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(d[y]).applyMatrix4(v,s),a.normal.toArray(g,_),g[_+3]=a.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function T2(n){let e=new WeakMap;function t(a,s){return s===Ll?a.mapping=Po:s===Dl&&(a.mapping=ko),a}function i(a){if(a&&a.isTexture){const s=a.mapping;if(s===Ll||s===Dl)if(e.has(a)){const h=e.get(a).texture;return t(h,a.mapping)}else{const h=a.image;if(h&&h.height>0){const c=new Xm(h.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const s=a.target;s.removeEventListener("dispose",r);const h=e.get(s);h!==void 0&&(e.delete(s),h.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const xo=4,Su=[.125,.215,.35,.446,.526,.582],Er=20,Yc=new cp,Eu=new lt;let Jc=null,Zc=0,$c=0,Qc=!1;const br=(1+Math.sqrt(5))/2,oo=1/br,Tu=[new B(-br,oo,0),new B(br,oo,0),new B(-oo,0,br),new B(oo,0,br),new B(0,br,-oo),new B(0,br,oo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],A2=new B;class Au{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:a=256,position:s=A2}=o;Jc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,i,r,h,s),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,Zc,$c),this._renderer.xr.enabled=Qc,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Po||e.mapping===ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),Zc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Bs,format:ii,colorSpace:Lo,depthBuffer:!1},r=Ru(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R2(o)),this._blurMaterial=C2(o,e,t)}return r}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Yc)}_sceneToCubeUV(e,t,i,r,o){const h=new An(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Eu),d.toneMapping=ir,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const x=new wn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new St(new Wi,x);let p=!1;const v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Eu),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(h.up.set(0,c[y],0),h.position.set(o.x,o.y,o.z),h.lookAt(o.x+l[y],o.y,o.z)):_===1?(h.up.set(0,0,c[y]),h.position.set(o.x,o.y,o.z),h.lookAt(o.x,o.y+l[y],o.z)):(h.up.set(0,c[y],0),h.position.set(o.x,o.y,o.z),h.lookAt(o.x,o.y,o.z+l[y]));const L=this._cubeSize;_a(r,_*L,y>2?L:0,L,L),d.setRenderTarget(r),p&&d.render(g,h),d.render(e,h)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Po||e.mapping===ko;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());const o=r?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],o),s=o.uniforms;s.envMap.value=e;const h=this._cubeSize;_a(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(a,Yc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),s=Tu[(r-o-1)%Tu.length];this._blur(e,o-1,o,a,s)}t.autoClear=i}_blur(e,t,i,r,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",o),this._halfBlur(a,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,a,s){const h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new St(this._lodPlanes[r],c),u=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Er-1),x=o/m,g=isFinite(o)?1+Math.floor(l*x):Er;g>Er&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Er}`);const p=[];let v=0;for(let k=0;k<Er;++k){const D=k/x,w=Math.exp(-D*D/2);p.push(w),k===0?v+=w:k<g&&(v+=2*w)}for(let k=0;k<p.length;k++)p[k]=p[k]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;const _=this._sizeLods[r],L=3*_*(r>y-xo?r-y+xo:0),T=4*(this._cubeSize-_);_a(t,L,T,3*_,2*_),h.setRenderTarget(t),h.render(d,Yc)}}function R2(n){const e=[],t=[],i=[];let r=n;const o=n-xo+1+Su.length;for(let a=0;a<o;a++){const s=Math.pow(2,r);t.push(s);let h=1/s;a>n-xo?h=Su[a-n+xo-1]:a===0&&(h=0),i.push(h);const c=1/(s-2),l=-c,d=1+c,u=[l,l,d,l,d,d,l,l,d,d,l,d],f=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*f),y=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){const k=T%3*2/3-1,D=T>2?0:-1,w=[k,D,0,k+2/3,D,0,k+2/3,D+1,0,k,D,0,k+2/3,D+1,0,k,D+1,0];v.set(w,x*m*T),y.set(u,g*m*T);const M=[T,T,T,T,T,T];_.set(M,p*m*T)}const L=new Sn;L.setAttribute("position",new si(v,x)),L.setAttribute("uv",new si(y,g)),L.setAttribute("faceIndex",new si(_,p)),e.push(L),r>xo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ru(n,e,t){const i=new Ir(n,e,t);return i.texture.mapping=dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _a(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function C2(n,e,t){const i=new Float32Array(Er),r=new B(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ad(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Cu(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Pu(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function ad(){return`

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
	`}function P2(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const h=s.mapping,c=h===Ll||h===Dl,l=h===Po||h===ko;if(c||l){let d=e.get(s);const u=d!==void 0?d.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new Au(n)),d=c?t.fromEquirectangular(s,d):t.fromCubemap(s,d),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),d.texture;if(d!==void 0)return d.texture;{const f=s.image;return c&&f&&f.height>0||l&&f&&r(f)?(t===null&&(t=new Au(n)),d=c?t.fromEquirectangular(s):t.fromCubemap(s),d.texture.pmremVersion=s.pmremVersion,e.set(s,d),s.addEventListener("dispose",o),d.texture):null}}}return s}function r(s){let h=0;const c=6;for(let l=0;l<c;l++)s[l]!==void 0&&h++;return h===c}function o(s){const h=s.target;h.removeEventListener("dispose",o);const c=e.get(h);c!==void 0&&(e.delete(h),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function k2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function L2(n,e,t,i){const r={},o=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete r[u.id];const f=o.get(u);f&&(e.remove(f),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function h(d){const u=d.attributes;for(const f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){const L=v[y+0],T=v[y+1],k=v[y+2];u.push(L,T,T,k,k,L)}}else if(m!==void 0){const v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const L=y+0,T=y+1,k=y+2;u.push(L,T,T,k,k,L)}}else return;const g=new(Bf(u)?Xf:Wf)(u,1);g.version=x;const p=o.get(d);p&&e.remove(p),o.set(d,g)}function l(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:s,update:h,getWireframeAttribute:l}}function D2(n,e,t){let i;function r(u){i=u}let o,a;function s(u){o=u.type,a=u.bytesPerElement}function h(u,f){n.drawElements(i,f,o,u*a),t.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,o,u*a,m),t.update(f,i,m))}function l(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(u,f,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,o,u,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=r,this.setIndex=s,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function I2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,s){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=s*(o/3);break;case n.LINES:t.lines+=s*(o/2);break;case n.LINE_STRIP:t.lines+=s*(o-1);break;case n.LINE_LOOP:t.lines+=s*o;break;case n.POINTS:t.points+=s*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function U2(n,e,t){const i=new WeakMap,r=new Rt;function o(a,s,h){const c=a.morphTargetInfluences,l=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=l!==void 0?l.length:0;let u=i.get(s);if(u===void 0||u.count!==d){let M=function(){D.dispose(),i.delete(s),s.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const m=s.morphAttributes.position!==void 0,x=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],y=s.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let L=s.attributes.position.count*_,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const k=new Float32Array(L*T*4*d),D=new Gf(k,L,T,d);D.type=pi,D.needsUpdate=!0;const w=_*4;for(let R=0;R<d;R++){const I=p[R],K=v[R],J=y[R],j=L*T*4*R;for(let $=0;$<I.count;$++){const ce=$*w;m===!0&&(r.fromBufferAttribute(I,$),k[j+ce+0]=r.x,k[j+ce+1]=r.y,k[j+ce+2]=r.z,k[j+ce+3]=0),x===!0&&(r.fromBufferAttribute(K,$),k[j+ce+4]=r.x,k[j+ce+5]=r.y,k[j+ce+6]=r.z,k[j+ce+7]=0),g===!0&&(r.fromBufferAttribute(J,$),k[j+ce+8]=r.x,k[j+ce+9]=r.y,k[j+ce+10]=r.z,k[j+ce+11]=J.itemSize===4?r.w:1)}}u={count:d,texture:D,size:new Te(L,T)},i.set(s,u),s.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=s.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",c)}h.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function N2(n,e,t,i){let r=new WeakMap;function o(h){const c=i.render.frame,l=h.geometry,d=e.get(h,l);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",s)===!1&&h.addEventListener("dispose",s),r.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){const u=h.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function a(){r=new WeakMap}function s(h){const c=h.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const dp=new un,ku=new Jf(1,1),up=new Gf,fp=new Rm,pp=new jf,Lu=[],Du=[],Iu=new Float32Array(16),Uu=new Float32Array(9),Nu=new Float32Array(4);function Wo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=Lu[r];if(o===void 0&&(o=new Float32Array(r),Lu[r]=o),e!==0){i.toArray(o,0);for(let a=1,s=0;a!==e;++a)s+=t,n[a].toArray(o,s)}return o}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fc(n,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function B2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function G2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Nu.set(i),n.uniformMatrix2fv(this.addr,!1,Nu),Qt(t,i)}}function H2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Uu.set(i),n.uniformMatrix3fv(this.addr,!1,Uu),Qt(t,i)}}function V2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if($t(t,i))return;Iu.set(i),n.uniformMatrix4fv(this.addr,!1,Iu),Qt(t,i)}}function W2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function K2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function j2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function J2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function Z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function $2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(ku.compareFunction=zf,o=ku):o=dp,t.setTexture2D(e||o,r)}function Q2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fp,r)}function ev(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||pp,r)}function tv(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||up,r)}function nv(n){switch(n){case 5126:return F2;case 35664:return O2;case 35665:return z2;case 35666:return B2;case 35674:return G2;case 35675:return H2;case 35676:return V2;case 5124:case 35670:return W2;case 35667:case 35671:return X2;case 35668:case 35672:return q2;case 35669:case 35673:return K2;case 5125:return j2;case 36294:return Y2;case 36295:return J2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return $2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(n,e){n.uniform1fv(this.addr,e)}function rv(n,e){const t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function ov(n,e){const t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function sv(n,e){const t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function av(n,e){const t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cv(n,e){const t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lv(n,e){const t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hv(n,e){n.uniform1iv(this.addr,e)}function dv(n,e){n.uniform2iv(this.addr,e)}function uv(n,e){n.uniform3iv(this.addr,e)}function fv(n,e){n.uniform4iv(this.addr,e)}function pv(n,e){n.uniform1uiv(this.addr,e)}function mv(n,e){n.uniform2uiv(this.addr,e)}function gv(n,e){n.uniform3uiv(this.addr,e)}function xv(n,e){n.uniform4uiv(this.addr,e)}function vv(n,e,t){const i=this.cache,r=e.length,o=fc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||dp,o[a])}function _v(n,e,t){const i=this.cache,r=e.length,o=fc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||fp,o[a])}function yv(n,e,t){const i=this.cache,r=e.length,o=fc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||pp,o[a])}function bv(n,e,t){const i=this.cache,r=e.length,o=fc(t,r);$t(i,o)||(n.uniform1iv(this.addr,o),Qt(i,o));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||up,o[a])}function Mv(n){switch(n){case 5126:return iv;case 35664:return rv;case 35665:return ov;case 35666:return sv;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return dv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return bv}}class wv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}}class Sv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}}class Ev{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,a=r.length;o!==a;++o){const s=r[o];s.setValue(e,t[s.id],i)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Fu(n,e){n.seq.push(e),n.map[e.id]=e}function Tv(n,e,t){const i=n.name,r=i.length;for(el.lastIndex=0;;){const o=el.exec(i),a=el.lastIndex;let s=o[1];const h=o[2]==="]",c=o[3];if(h&&(s=s|0),c===void 0||c==="["&&a+2===r){Fu(t,c===void 0?new wv(s,n,e):new Sv(s,n,e));break}else{let d=t.map[s];d===void 0&&(d=new Ev(s),Fu(t,d)),t=d}}}class La{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Tv(o,a,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,a=t.length;o!==a;++o){const s=t[o],h=i[s.id];h.needsUpdate!==!1&&s.setValue(e,h.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ou(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Av=37297;let Rv=0;function Cv(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=r;a<o;a++){const s=a+1;i.push(`${s===e?">":" "} ${s}: ${t[a]}`)}return i.join(`
`)}const zu=new at;function Pv(n){gt._getMatrix(zu,gt.workingColorSpace,n);const e=`mat3( ${zu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Cv(n.getShaderSource(e),s)}else return o}function kv(n,e){const t=Pv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lv(n,e){let t;switch(e){case G0:t="Linear";break;case H0:t="Reinhard";break;case V0:t="Cineon";break;case W0:t="ACESFilmic";break;case q0:t="AgX";break;case K0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ya=new B;function Dv(){gt.getLuminanceCoefficients(ya);const n=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Uv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),a=o.name;let s=1;o.type===n.FLOAT_MAT2&&(s=2),o.type===n.FLOAT_MAT3&&(s=3),o.type===n.FLOAT_MAT4&&(s=4),t[a]={type:o.type,location:n.getAttribLocation(e,a),locationSize:s}}return t}function as(n){return n!==""}function Gu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(n){return n.replace(Fv,zv)}const Ov=new Map;function zv(n,e){let t=ct[e];if(t===void 0){const i=Ov.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}const Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(Bv,Gv)}function Gv(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Wu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Hv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function Vv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Po:case ko:e="ENVMAP_TYPE_CUBE";break;case dc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ko:e="ENVMAP_MODE_REFRACTION";break}return e}function Xv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case hc:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case B0:e="ENVMAP_BLENDING_ADD";break}return e}function qv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Kv(n,e,t,i){const r=n.getContext(),o=t.defines;let a=t.vertexShader,s=t.fragmentShader;const h=Hv(t),c=Vv(t),l=Wv(t),d=Xv(t),u=qv(t),f=Iv(t),m=Uv(o),x=r.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(as).join(`
`),p.length>0&&(p+=`
`)):(g=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),p=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?ct.tonemapping_pars_fragment:"",t.toneMapping!==ir?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,kv("linearToOutputTexel",t.outputColorSpace),Dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=ph(a),a=Gu(a,t),a=Hu(a,t),s=ph(s),s=Gu(s,t),s=Hu(s,t),a=Vu(a),s=Vu(s),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+g+a,_=v+p+s,L=Ou(r,r.VERTEX_SHADER,y),T=Ou(r,r.FRAGMENT_SHADER,_);r.attachShader(x,L),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function k(R){if(n.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",K=r.getShaderInfoLog(L)||"",J=r.getShaderInfoLog(T)||"",j=I.trim(),$=K.trim(),ce=J.trim();let te=!0,ge=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,L,T);else{const xe=Bu(r,L,"vertex"),W=Bu(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+j+`
`+xe+`
`+W)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):($===""||ce==="")&&(ge=!1);ge&&(R.diagnostics={runnable:te,programLog:j,vertexShader:{log:$,prefix:g},fragmentShader:{log:ce,prefix:p}})}r.deleteShader(L),r.deleteShader(T),D=new La(r,x),w=Nv(r,x)}let D;this.getUniforms=function(){return D===void 0&&k(this),D};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Av)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}let jv=0;class Yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Jv(e),t.set(e,i)),i}}class Jv{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}}function Zv(n,e,t,i,r,o,a){const s=new Yh,h=new Yv,c=new Set,l=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,R,I,K){const J=I.fog,j=K.geometry,$=w.isMeshStandardMaterial?I.environment:null,ce=(w.isMeshStandardMaterial?t:e).get(w.envMap||$),te=ce&&ce.mapping===dc?ce.image.height:null,ge=m[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const xe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,W=xe!==void 0?xe.length:0;let _e=0;j.morphAttributes.position!==void 0&&(_e=1),j.morphAttributes.normal!==void 0&&(_e=2),j.morphAttributes.color!==void 0&&(_e=3);let fe,ke,Ee,F;if(ge){const wt=di[ge];fe=wt.vertexShader,ke=wt.fragmentShader}else fe=w.vertexShader,ke=w.fragmentShader,h.update(w),Ee=h.getVertexShaderID(w),F=h.getFragmentShaderID(w);const O=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),oe=K.isInstancedMesh===!0,U=K.isBatchedMesh===!0,se=!!w.map,ae=!!w.matcap,C=!!ce,ee=!!w.aoMap,X=!!w.lightMap,P=!!w.bumpMap,A=!!w.normalMap,N=!!w.displacementMap,z=!!w.emissiveMap,H=!!w.metalnessMap,ie=!!w.roughnessMap,ue=w.anisotropy>0,S=w.clearcoat>0,b=w.dispersion>0,V=w.iridescence>0,Q=w.sheen>0,me=w.transmission>0,le=ue&&!!w.anisotropyMap,Ke=S&&!!w.clearcoatMap,Ae=S&&!!w.clearcoatNormalMap,We=S&&!!w.clearcoatRoughnessMap,Xe=V&&!!w.iridescenceMap,be=V&&!!w.iridescenceThicknessMap,Fe=Q&&!!w.sheenColorMap,et=Q&&!!w.sheenRoughnessMap,je=!!w.specularMap,Ue=!!w.specularColorMap,st=!!w.specularIntensityMap,G=me&&!!w.transmissionMap,Se=me&&!!w.thicknessMap,Pe=!!w.gradientMap,Be=!!w.alphaMap,Me=w.alphaTest>0,pe=!!w.alphaHash,qe=!!w.extensions;let it=ir;w.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(it=n.toneMapping);const Dt={shaderID:ge,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:ke,defines:w.defines,customVertexShaderID:Ee,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:U,batchingColor:U&&K._colorsTexture!==null,instancing:oe,instancingColor:oe&&K.instanceColor!==null,instancingMorph:oe&&K.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Lo,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:ae,envMap:C,envMapMode:C&&ce.mapping,envMapCubeUVHeight:te,aoMap:ee,lightMap:X,bumpMap:P,normalMap:A,displacementMap:u&&N,emissiveMap:z,normalMapObjectSpace:A&&w.normalMapType===Z0,normalMapTangentSpace:A&&w.normalMapType===qh,metalnessMap:H,roughnessMap:ie,anisotropy:ue,anisotropyMap:le,clearcoat:S,clearcoatMap:Ke,clearcoatNormalMap:Ae,clearcoatRoughnessMap:We,dispersion:b,iridescence:V,iridescenceMap:Xe,iridescenceThicknessMap:be,sheen:Q,sheenColorMap:Fe,sheenRoughnessMap:et,specularMap:je,specularColorMap:Ue,specularIntensityMap:st,transmission:me,transmissionMap:G,thicknessMap:Se,gradientMap:Pe,opaque:w.transparent===!1&&w.blending===bo&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Me,alphaHash:pe,combine:w.combine,mapUv:se&&x(w.map.channel),aoMapUv:ee&&x(w.aoMap.channel),lightMapUv:X&&x(w.lightMap.channel),bumpMapUv:P&&x(w.bumpMap.channel),normalMapUv:A&&x(w.normalMap.channel),displacementMapUv:N&&x(w.displacementMap.channel),emissiveMapUv:z&&x(w.emissiveMap.channel),metalnessMapUv:H&&x(w.metalnessMap.channel),roughnessMapUv:ie&&x(w.roughnessMap.channel),anisotropyMapUv:le&&x(w.anisotropyMap.channel),clearcoatMapUv:Ke&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(w.sheenRoughnessMap.channel),specularMapUv:je&&x(w.specularMap.channel),specularColorMapUv:Ue&&x(w.specularColorMap.channel),specularIntensityMapUv:st&&x(w.specularIntensityMap.channel),transmissionMapUv:G&&x(w.transmissionMap.channel),thicknessMapUv:Se&&x(w.thicknessMap.channel),alphaMapUv:Be&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(A||ue),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!j.attributes.uv&&(se||Be),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:K.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:_e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&gt.getTransfer(w.map.colorSpace)===At,decodeVideoTextureEmissive:z&&w.emissiveMap.isVideoTexture===!0&&gt.getTransfer(w.emissiveMap.colorSpace)===At,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ui,flipSided:w.side===bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||U)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(v(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function v(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),M.gradientMap&&s.enable(22),w.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),w.push(s.mask)}function _(w){const M=m[w.type];let R;if(M){const I=di[M];R=Gm.clone(I.uniforms)}else R=w.uniforms;return R}function L(w,M){let R;for(let I=0,K=l.length;I<K;I++){const J=l[I];if(J.cacheKey===M){R=J,++R.usedTimes;break}}return R===void 0&&(R=new Kv(n,M,w,o),l.push(R)),R}function T(w){if(--w.usedTimes===0){const M=l.indexOf(w);l[M]=l[l.length-1],l.pop(),w.destroy()}}function k(w){h.remove(w)}function D(){h.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:k,programs:l,dispose:D}}function $v(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let s=n.get(a);return s===void 0&&(s={},n.set(a,s)),s}function i(a){n.delete(a)}function r(a,s,h){n.get(a)[s]=h}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function Qv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qu(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function a(d,u,f,m,x,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function s(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function h(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||Qv),i.length>1&&i.sort(u||Xu),r.length>1&&r.sort(u||Xu)}function l(){for(let d=e,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:s,unshift:h,finish:l,sort:c}}function e_(){let n=new WeakMap;function e(i,r){const o=n.get(i);let a;return o===void 0?(a=new qu,n.set(i,[a])):r>=o.length?(a=new qu,o.push(a)):a=o[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function t_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new lt};break;case"SpotLight":t={position:new B,direction:new B,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function n_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let i_=0;function r_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function o_(n){const e=new t_,t=n_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,o=new Ct,a=new Ct;function s(c){let l=0,d=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,L=0,T=0,k=0;c.sort(r_);for(let w=0,M=c.length;w<M;w++){const R=c[w],I=R.color,K=R.intensity,J=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=I.r*K,d+=I.g*K,u+=I.b*K;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],K);k++}else if(R.isDirectionalLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const ce=R.shadow,te=t.get(R);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=R.shadow.matrix,v++}i.directional[f]=$,f++}else if(R.isSpotLight){const $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(I).multiplyScalar(K),$.distance=J,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[x]=$;const ce=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,ce.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[x]=ce.matrix,R.castShadow){const te=t.get(R);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,i.spotShadow[x]=te,i.spotShadowMap[x]=j,_++}x++}else if(R.isRectAreaLight){const $=e.get(R);$.color.copy(I).multiplyScalar(K),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=$,g++}else if(R.isPointLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const ce=R.shadow,te=t.get(R);te.shadowIntensity=ce.intensity,te.shadowBias=ce.bias,te.shadowNormalBias=ce.normalBias,te.shadowRadius=ce.radius,te.shadowMapSize=ce.mapSize,te.shadowCameraNear=ce.camera.near,te.shadowCameraFar=ce.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=R.shadow.matrix,y++}i.point[m]=$,m++}else if(R.isHemisphereLight){const $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(K),$.groundColor.copy(R.groundColor).multiplyScalar(K),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=u;const D=i.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==L||D.numLightProbes!==k)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=k,D.directionalLength=f,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=L,D.numLightProbes=k,i.version=i_++)}function h(c,l){let d=0,u=0,f=0,m=0,x=0;const g=l.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(y.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:s,setupView:h,state:i}}function Ku(n){const e=new o_(n),t=[],i=[];function r(l){c.camera=l,t.length=0,i.length=0}function o(l){t.push(l)}function a(l){i.push(l)}function s(){e.setup(t)}function h(l){e.setupView(t,l)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:s,setupLightsView:h,pushLight:o,pushShadow:a}}function s_(n){let e=new WeakMap;function t(r,o=0){const a=e.get(r);let s;return a===void 0?(s=new Ku(n),e.set(r,[s])):o>=a.length?(s=new Ku(n),a.push(s)):s=a[o],s}function i(){e=new WeakMap}return{get:t,dispose:i}}const a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`;function l_(n,e,t){let i=new $h;const r=new Te,o=new Te,a=new Rt,s=new L1({depthPacking:J0}),h=new D1,c={},l=t.maxTextureSize,d={[Gi]:bn,[bn]:Gi,[ui]:ui},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:a_,fragmentShader:c_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Sn;m.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new St(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let p=this.type;this.render=function(T,k,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),I=n.state;I.setBlending(nr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const K=p!==Ci&&this.type===Ci,J=p===Ci&&this.type!==Ci;for(let j=0,$=T.length;j<$;j++){const ce=T[j],te=ce.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);const ge=te.getFrameExtents();if(r.multiply(ge),o.copy(te.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(o.x=Math.floor(l/ge.x),r.x=o.x*ge.x,te.mapSize.x=o.x),r.y>l&&(o.y=Math.floor(l/ge.y),r.y=o.y*ge.y,te.mapSize.y=o.y)),te.map===null||K===!0||J===!0){const W=this.type!==Ci?{minFilter:On,magFilter:On}:{};te.map!==null&&te.map.dispose(),te.map=new Ir(r.x,r.y,W),te.map.texture.name=ce.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();const xe=te.getViewportCount();for(let W=0;W<xe;W++){const _e=te.getViewport(W);a.set(o.x*_e.x,o.y*_e.y,o.x*_e.z,o.y*_e.w),I.viewport(a),te.updateMatrices(ce,W),i=te.getFrustum(),_(k,D,te.camera,ce,this.type)}te.isPointLightShadow!==!0&&this.type===Ci&&v(te,D),te.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,M,R)};function v(T,k){const D=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ir(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(k,null,D,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(k,null,D,f,x,null)}function y(T,k,D,w){let M=null;const R=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=D.isPointLight===!0?h:s,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const I=M.uuid,K=k.uuid;let J=c[I];J===void 0&&(J={},c[I]=J);let j=J[K];j===void 0&&(j=M.clone(),J[K]=j,k.addEventListener("dispose",L)),M=j}if(M.visible=k.visible,M.wireframe=k.wireframe,w===Ci?M.side=k.shadowSide!==null?k.shadowSide:k.side:M.side=k.shadowSide!==null?k.shadowSide:d[k.side],M.alphaMap=k.alphaMap,M.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,M.map=k.map,M.clipShadows=k.clipShadows,M.clippingPlanes=k.clippingPlanes,M.clipIntersection=k.clipIntersection,M.displacementMap=k.displacementMap,M.displacementScale=k.displacementScale,M.displacementBias=k.displacementBias,M.wireframeLinewidth=k.wireframeLinewidth,M.linewidth=k.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=n.properties.get(M);I.light=D}return M}function _(T,k,D,w,M){if(T.visible===!1)return;if(T.layers.test(k.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ci)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const K=e.update(T),J=T.material;if(Array.isArray(J)){const j=K.groups;for(let $=0,ce=j.length;$<ce;$++){const te=j[$],ge=J[te.materialIndex];if(ge&&ge.visible){const xe=y(T,ge,w,M);T.onBeforeShadow(n,T,k,D,K,xe,te),n.renderBufferDirect(D,null,K,xe,T,te),T.onAfterShadow(n,T,k,D,K,xe,te)}}}else if(J.visible){const j=y(T,J,w,M);T.onBeforeShadow(n,T,k,D,K,j,null),n.renderBufferDirect(D,null,K,j,T,null),T.onAfterShadow(n,T,k,D,K,j,null)}}const I=T.children;for(let K=0,J=I.length;K<J;K++)_(I[K],k,D,w,M)}function L(T){T.target.removeEventListener("dispose",L);for(const D in c){const w=c[D],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const h_={[El]:Tl,[Al]:Pl,[Rl]:kl,[Co]:Cl,[Tl]:El,[Pl]:Al,[kl]:Rl,[Cl]:Co};function d_(n,e){function t(){let G=!1;const Se=new Rt;let Pe=null;const Be=new Rt(0,0,0,0);return{setMask:function(Me){Pe!==Me&&!G&&(n.colorMask(Me,Me,Me,Me),Pe=Me)},setLocked:function(Me){G=Me},setClear:function(Me,pe,qe,it,Dt){Dt===!0&&(Me*=it,pe*=it,qe*=it),Se.set(Me,pe,qe,it),Be.equals(Se)===!1&&(n.clearColor(Me,pe,qe,it),Be.copy(Se))},reset:function(){G=!1,Pe=null,Be.set(-1,0,0,0)}}}function i(){let G=!1,Se=!1,Pe=null,Be=null,Me=null;return{setReversed:function(pe){if(Se!==pe){const qe=e.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Se=pe;const it=Me;Me=null,this.setClear(it)}},getReversed:function(){return Se},setTest:function(pe){pe?O(n.DEPTH_TEST):Z(n.DEPTH_TEST)},setMask:function(pe){Pe!==pe&&!G&&(n.depthMask(pe),Pe=pe)},setFunc:function(pe){if(Se&&(pe=h_[pe]),Be!==pe){switch(pe){case El:n.depthFunc(n.NEVER);break;case Tl:n.depthFunc(n.ALWAYS);break;case Al:n.depthFunc(n.LESS);break;case Co:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Pl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=pe}},setLocked:function(pe){G=pe},setClear:function(pe){Me!==pe&&(Se&&(pe=1-pe),n.clearDepth(pe),Me=pe)},reset:function(){G=!1,Pe=null,Be=null,Me=null,Se=!1}}}function r(){let G=!1,Se=null,Pe=null,Be=null,Me=null,pe=null,qe=null,it=null,Dt=null;return{setTest:function(wt){G||(wt?O(n.STENCIL_TEST):Z(n.STENCIL_TEST))},setMask:function(wt){Se!==wt&&!G&&(n.stencilMask(wt),Se=wt)},setFunc:function(wt,Mi,ci){(Pe!==wt||Be!==Mi||Me!==ci)&&(n.stencilFunc(wt,Mi,ci),Pe=wt,Be=Mi,Me=ci)},setOp:function(wt,Mi,ci){(pe!==wt||qe!==Mi||it!==ci)&&(n.stencilOp(wt,Mi,ci),pe=wt,qe=Mi,it=ci)},setLocked:function(wt){G=wt},setClear:function(wt){Dt!==wt&&(n.clearStencil(wt),Dt=wt)},reset:function(){G=!1,Se=null,Pe=null,Be=null,Me=null,pe=null,qe=null,it=null,Dt=null}}}const o=new t,a=new i,s=new r,h=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,L=null,T=null,k=new lt(0,0,0),D=0,w=!1,M=null,R=null,I=null,K=null,J=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ce=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=ce>=1):te.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=ce>=2);let ge=null,xe={};const W=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),fe=new Rt().fromArray(W),ke=new Rt().fromArray(_e);function Ee(G,Se,Pe,Be){const Me=new Uint8Array(4),pe=n.createTexture();n.bindTexture(G,pe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<Pe;qe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Se+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return pe}const F={};F[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),s.setClear(0),O(n.DEPTH_TEST),a.setFunc(Co),P(!1),A(Bd),O(n.CULL_FACE),ee(nr);function O(G){l[G]!==!0&&(n.enable(G),l[G]=!0)}function Z(G){l[G]!==!1&&(n.disable(G),l[G]=!1)}function oe(G,Se){return d[G]!==Se?(n.bindFramebuffer(G,Se),d[G]=Se,G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Se),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function U(G,Se){let Pe=f,Be=!1;if(G){Pe=u.get(Se),Pe===void 0&&(Pe=[],u.set(Se,Pe));const Me=G.textures;if(Pe.length!==Me.length||Pe[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,qe=Me.length;pe<qe;pe++)Pe[pe]=n.COLOR_ATTACHMENT0+pe;Pe.length=Me.length,Be=!0}}else Pe[0]!==n.BACK&&(Pe[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Pe)}function se(G){return m!==G?(n.useProgram(G),m=G,!0):!1}const ae={[Sr]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};ae[S0]=n.MIN,ae[E0]=n.MAX;const C={[T0]:n.ZERO,[A0]:n.ONE,[R0]:n.SRC_COLOR,[wl]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[P0]:n.DST_ALPHA,[C0]:n.ONE_MINUS_SRC_COLOR,[Sl]:n.ONE_MINUS_SRC_ALPHA,[D0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[U0]:n.CONSTANT_COLOR,[N0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(G,Se,Pe,Be,Me,pe,qe,it,Dt,wt){if(G===nr){x===!0&&(Z(n.BLEND),x=!1);return}if(x===!1&&(O(n.BLEND),x=!0),G!==b0){if(G!==g||wt!==w){if((p!==Sr||_!==Sr)&&(n.blendEquation(n.FUNC_ADD),p=Sr,_=Sr),wt)switch(G){case bo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case bo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ml:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,y=null,L=null,T=null,k.set(0,0,0),D=0,g=G,w=wt}return}Me=Me||Se,pe=pe||Pe,qe=qe||Be,(Se!==p||Me!==_)&&(n.blendEquationSeparate(ae[Se],ae[Me]),p=Se,_=Me),(Pe!==v||Be!==y||pe!==L||qe!==T)&&(n.blendFuncSeparate(C[Pe],C[Be],C[pe],C[qe]),v=Pe,y=Be,L=pe,T=qe),(it.equals(k)===!1||Dt!==D)&&(n.blendColor(it.r,it.g,it.b,Dt),k.copy(it),D=Dt),g=G,w=!1}function X(G,Se){G.side===ui?Z(n.CULL_FACE):O(n.CULL_FACE);let Pe=G.side===bn;Se&&(Pe=!Pe),P(Pe),G.blending===bo&&G.transparent===!1?ee(nr):ee(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const Be=G.stencilWrite;s.setTest(Be),Be&&(s.setMask(G.stencilWriteMask),s.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),s.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),z(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):Z(n.SAMPLE_ALPHA_TO_COVERAGE)}function P(G){M!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),M=G)}function A(G){G!==_0?(O(n.CULL_FACE),G!==R&&(G===Bd?n.cullFace(n.BACK):G===y0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Z(n.CULL_FACE),R=G}function N(G){G!==I&&($&&n.lineWidth(G),I=G)}function z(G,Se,Pe){G?(O(n.POLYGON_OFFSET_FILL),(K!==Se||J!==Pe)&&(n.polygonOffset(Se,Pe),K=Se,J=Pe)):Z(n.POLYGON_OFFSET_FILL)}function H(G){G?O(n.SCISSOR_TEST):Z(n.SCISSOR_TEST)}function ie(G){G===void 0&&(G=n.TEXTURE0+j-1),ge!==G&&(n.activeTexture(G),ge=G)}function ue(G,Se,Pe){Pe===void 0&&(ge===null?Pe=n.TEXTURE0+j-1:Pe=ge);let Be=xe[Pe];Be===void 0&&(Be={type:void 0,texture:void 0},xe[Pe]=Be),(Be.type!==G||Be.texture!==Se)&&(ge!==Pe&&(n.activeTexture(Pe),ge=Pe),n.bindTexture(G,Se||F[G]),Be.type=G,Be.texture=Se)}function S(){const G=xe[ge];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ae(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xe(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Fe(G){fe.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),fe.copy(G))}function et(G){ke.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ke.copy(G))}function je(G,Se){let Pe=c.get(Se);Pe===void 0&&(Pe=new WeakMap,c.set(Se,Pe));let Be=Pe.get(G);Be===void 0&&(Be=n.getUniformBlockIndex(Se,G.name),Pe.set(G,Be))}function Ue(G,Se){const Be=c.get(Se).get(G);h.get(Se)!==Be&&(n.uniformBlockBinding(Se,Be,G.__bindingPointIndex),h.set(Se,Be))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},ge=null,xe={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,L=null,T=null,k=new lt(0,0,0),D=0,w=!1,M=null,R=null,I=null,K=null,J=null,fe.set(0,0,n.canvas.width,n.canvas.height),ke.set(0,0,n.canvas.width,n.canvas.height),o.reset(),a.reset(),s.reset()}return{buffers:{color:o,depth:a,stencil:s},enable:O,disable:Z,bindFramebuffer:oe,drawBuffers:U,useProgram:se,setBlending:ee,setMaterial:X,setFlipSided:P,setCullFace:A,setLineWidth:N,setPolygonOffset:z,setScissorTest:H,activeTexture:ie,bindTexture:ue,unbindTexture:S,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Xe,texImage3D:be,updateUBOMapping:je,uniformBlockBinding:Ue,texStorage2D:Ae,texStorage3D:We,texSubImage2D:Q,texSubImage3D:me,compressedTexSubImage2D:le,compressedTexSubImage3D:Ke,scissor:Fe,viewport:et,reset:st}}function u_(n,e,t,i,r,o,a){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,l=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,b){return f?new OffscreenCanvas(S,b):Ya("canvas")}function x(S,b,V){let Q=1;const me=ue(S);if((me.width>V||me.height>V)&&(Q=V/Math.max(me.width,me.height)),Q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const le=Math.floor(Q*me.width),Ke=Math.floor(Q*me.height);d===void 0&&(d=m(le,Ke));const Ae=b?m(le,Ke):d;return Ae.width=le,Ae.height=Ke,Ae.getContext("2d").drawImage(S,0,0,le,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+le+"x"+Ke+")."),Ae}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),S;return S}function g(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function v(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(S,b,V,Q,me=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let le=b;if(b===n.RED&&(V===n.FLOAT&&(le=n.R32F),V===n.HALF_FLOAT&&(le=n.R16F),V===n.UNSIGNED_BYTE&&(le=n.R8)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(le=n.R8UI),V===n.UNSIGNED_SHORT&&(le=n.R16UI),V===n.UNSIGNED_INT&&(le=n.R32UI),V===n.BYTE&&(le=n.R8I),V===n.SHORT&&(le=n.R16I),V===n.INT&&(le=n.R32I)),b===n.RG&&(V===n.FLOAT&&(le=n.RG32F),V===n.HALF_FLOAT&&(le=n.RG16F),V===n.UNSIGNED_BYTE&&(le=n.RG8)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(le=n.RG8UI),V===n.UNSIGNED_SHORT&&(le=n.RG16UI),V===n.UNSIGNED_INT&&(le=n.RG32UI),V===n.BYTE&&(le=n.RG8I),V===n.SHORT&&(le=n.RG16I),V===n.INT&&(le=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(le=n.RGB8UI),V===n.UNSIGNED_SHORT&&(le=n.RGB16UI),V===n.UNSIGNED_INT&&(le=n.RGB32UI),V===n.BYTE&&(le=n.RGB8I),V===n.SHORT&&(le=n.RGB16I),V===n.INT&&(le=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),V===n.UNSIGNED_INT&&(le=n.RGBA32UI),V===n.BYTE&&(le=n.RGBA8I),V===n.SHORT&&(le=n.RGBA16I),V===n.INT&&(le=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),b===n.RGBA){const Ke=me?Ka:gt.getTransfer(Q);V===n.FLOAT&&(le=n.RGBA32F),V===n.HALF_FLOAT&&(le=n.RGBA16F),V===n.UNSIGNED_BYTE&&(le=Ke===At?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(S,b){let V;return S?b===null||b===Dr||b===As?V=n.DEPTH24_STENCIL8:b===pi?V=n.DEPTH32F_STENCIL8:b===Ts&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Dr||b===As?V=n.DEPTH_COMPONENT24:b===pi?V=n.DEPTH_COMPONENT32F:b===Ts&&(V=n.DEPTH_COMPONENT16),V}function L(S,b){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==On&&S.minFilter!==fi?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function T(S){const b=S.target;b.removeEventListener("dispose",T),D(b),b.isVideoTexture&&l.delete(b)}function k(S){const b=S.target;b.removeEventListener("dispose",k),M(b)}function D(S){const b=i.get(S);if(b.__webglInit===void 0)return;const V=S.source,Q=u.get(V);if(Q){const me=Q[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(S),Object.keys(Q).length===0&&u.delete(V)}i.remove(S)}function w(S){const b=i.get(S);n.deleteTexture(b.__webglTexture);const V=S.source,Q=u.get(V);delete Q[b.__cacheKey],a.memory.textures--}function M(S){const b=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let me=0;me<b.__webglFramebuffer[Q].length;me++)n.deleteFramebuffer(b.__webglFramebuffer[Q][me]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=S.textures;for(let Q=0,me=V.length;Q<me;Q++){const le=i.get(V[Q]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(V[Q])}i.remove(S)}let R=0;function I(){R=0}function K(){const S=R;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),R+=1,S}function J(S){const b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function j(S,b){const V=i.get(S);if(S.isVideoTexture&&H(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&V.__version!==S.version){const Q=S.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(V,S,b);return}}else S.isExternalTexture&&(V.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function $(S,b){const V=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){F(V,S,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function ce(S,b){const V=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&V.__version!==S.version){F(V,S,b);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function te(S,b){const V=i.get(S);if(S.version>0&&V.__version!==S.version){O(V,S,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}const ge={[Il]:n.REPEAT,[Ar]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},xe={[On]:n.NEAREST,[j0]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[fi]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Rr]:n.LINEAR_MIPMAP_LINEAR},W={[$0]:n.NEVER,[rm]:n.ALWAYS,[Q0]:n.LESS,[zf]:n.LEQUAL,[em]:n.EQUAL,[im]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function _e(S,b){if(b.type===pi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fi||b.magFilter===bc||b.magFilter===Js||b.magFilter===Rr||b.minFilter===fi||b.minFilter===bc||b.minFilter===Js||b.minFilter===Rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,ge[b.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ge[b.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ge[b.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,xe[b.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==Js&&b.minFilter!==Rr||b.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(S,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function fe(S,b){let V=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",T));const Q=b.source;let me=u.get(Q);me===void 0&&(me={},u.set(Q,me));const le=J(b);if(le!==S.__cacheKey){me[le]===void 0&&(me[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),me[le].usedTimes++;const Ke=me[S.__cacheKey];Ke!==void 0&&(me[S.__cacheKey].usedTimes--,Ke.usedTimes===0&&w(b)),S.__cacheKey=le,S.__webglTexture=me[le].texture}return V}function ke(S,b,V){return Math.floor(Math.floor(S/V)/b)}function Ee(S,b,V,Q){const le=S.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,Q,b.data);else{le.sort((be,Fe)=>be.start-Fe.start);let Ke=0;for(let be=1;be<le.length;be++){const Fe=le[Ke],et=le[be],je=Fe.start+Fe.count,Ue=ke(et.start,b.width,4),st=ke(Fe.start,b.width,4);et.start<=je+1&&Ue===st&&ke(et.start+et.count-1,b.width,4)===Ue?Fe.count=Math.max(Fe.count,et.start+et.count-Fe.start):(++Ke,le[Ke]=et)}le.length=Ke+1;const Ae=n.getParameter(n.UNPACK_ROW_LENGTH),We=n.getParameter(n.UNPACK_SKIP_PIXELS),Xe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let be=0,Fe=le.length;be<Fe;be++){const et=le[be],je=Math.floor(et.start/4),Ue=Math.ceil(et.count/4),st=je%b.width,G=Math.floor(je/b.width),Se=Ue,Pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,st,G,Se,Pe,V,Q,b.data)}S.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,Xe)}}function F(S,b,V){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);const me=fe(S,b),le=b.source;t.bindTexture(Q,S.__webglTexture,n.TEXTURE0+V);const Ke=i.get(le);if(le.version!==Ke.__version||me===!0){t.activeTexture(n.TEXTURE0+V);const Ae=gt.getPrimaries(gt.workingColorSpace),We=b.colorSpace===Qi?null:gt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Qi||Ae===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let be=x(b.image,!1,r.maxTextureSize);be=ie(b,be);const Fe=o.convert(b.format,b.colorSpace),et=o.convert(b.type);let je=y(b.internalFormat,Fe,et,b.colorSpace,b.isVideoTexture);_e(Q,b);let Ue;const st=b.mipmaps,G=b.isVideoTexture!==!0,Se=Ke.__version===void 0||me===!0,Pe=le.dataReady,Be=L(b,be);if(b.isDepthTexture)je=_(b.format===Cs,b.type),Se&&(G?t.texStorage2D(n.TEXTURE_2D,1,je,be.width,be.height):t.texImage2D(n.TEXTURE_2D,0,je,be.width,be.height,0,Fe,et,null));else if(b.isDataTexture)if(st.length>0){G&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,je,st[0].width,st[0].height);for(let Me=0,pe=st.length;Me<pe;Me++)Ue=st[Me],G?Pe&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,Fe,et,Ue.data):t.texImage2D(n.TEXTURE_2D,Me,je,Ue.width,Ue.height,0,Fe,et,Ue.data);b.generateMipmaps=!1}else G?(Se&&t.texStorage2D(n.TEXTURE_2D,Be,je,be.width,be.height),Pe&&Ee(b,be,Fe,et)):t.texImage2D(n.TEXTURE_2D,0,je,be.width,be.height,0,Fe,et,be.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){G&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,je,st[0].width,st[0].height,be.depth);for(let Me=0,pe=st.length;Me<pe;Me++)if(Ue=st[Me],b.format!==ii)if(Fe!==null)if(G){if(Pe)if(b.layerUpdates.size>0){const qe=wu(Ue.width,Ue.height,b.format,b.type);for(const it of b.layerUpdates){const Dt=Ue.data.subarray(it*qe/Ue.data.BYTES_PER_ELEMENT,(it+1)*qe/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,it,Ue.width,Ue.height,1,Fe,Dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ue.width,Ue.height,be.depth,Fe,Ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,je,Ue.width,Ue.height,be.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ue.width,Ue.height,be.depth,Fe,et,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,je,Ue.width,Ue.height,be.depth,0,Fe,et,Ue.data)}else{G&&Se&&t.texStorage2D(n.TEXTURE_2D,Be,je,st[0].width,st[0].height);for(let Me=0,pe=st.length;Me<pe;Me++)Ue=st[Me],b.format!==ii?Fe!==null?G?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,Fe,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?Pe&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ue.width,Ue.height,Fe,et,Ue.data):t.texImage2D(n.TEXTURE_2D,Me,je,Ue.width,Ue.height,0,Fe,et,Ue.data)}else if(b.isDataArrayTexture)if(G){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,je,be.width,be.height,be.depth),Pe)if(b.layerUpdates.size>0){const Me=wu(be.width,be.height,b.format,b.type);for(const pe of b.layerUpdates){const qe=be.data.subarray(pe*Me/be.data.BYTES_PER_ELEMENT,(pe+1)*Me/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,be.width,be.height,1,Fe,et,qe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Fe,et,be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,be.width,be.height,be.depth,0,Fe,et,be.data);else if(b.isData3DTexture)G?(Se&&t.texStorage3D(n.TEXTURE_3D,Be,je,be.width,be.height,be.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Fe,et,be.data)):t.texImage3D(n.TEXTURE_3D,0,je,be.width,be.height,be.depth,0,Fe,et,be.data);else if(b.isFramebufferTexture){if(Se)if(G)t.texStorage2D(n.TEXTURE_2D,Be,je,be.width,be.height);else{let Me=be.width,pe=be.height;for(let qe=0;qe<Be;qe++)t.texImage2D(n.TEXTURE_2D,qe,je,Me,pe,0,Fe,et,null),Me>>=1,pe>>=1}}else if(st.length>0){if(G&&Se){const Me=ue(st[0]);t.texStorage2D(n.TEXTURE_2D,Be,je,Me.width,Me.height)}for(let Me=0,pe=st.length;Me<pe;Me++)Ue=st[Me],G?Pe&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Fe,et,Ue):t.texImage2D(n.TEXTURE_2D,Me,je,Fe,et,Ue);b.generateMipmaps=!1}else if(G){if(Se){const Me=ue(be);t.texStorage2D(n.TEXTURE_2D,Be,je,Me.width,Me.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,et,be)}else t.texImage2D(n.TEXTURE_2D,0,je,Fe,et,be);g(b)&&p(Q),Ke.__version=le.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function O(S,b,V){if(b.image.length!==6)return;const Q=fe(S,b),me=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+V);const le=i.get(me);if(me.version!==le.__version||Q===!0){t.activeTexture(n.TEXTURE0+V);const Ke=gt.getPrimaries(gt.workingColorSpace),Ae=b.colorSpace===Qi?null:gt.getPrimaries(b.colorSpace),We=b.colorSpace===Qi||Ke===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const Xe=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,Fe=[];for(let pe=0;pe<6;pe++)!Xe&&!be?Fe[pe]=x(b.image[pe],!0,r.maxCubemapSize):Fe[pe]=be?b.image[pe].image:b.image[pe],Fe[pe]=ie(b,Fe[pe]);const et=Fe[0],je=o.convert(b.format,b.colorSpace),Ue=o.convert(b.type),st=y(b.internalFormat,je,Ue,b.colorSpace),G=b.isVideoTexture!==!0,Se=le.__version===void 0||Q===!0,Pe=me.dataReady;let Be=L(b,et);_e(n.TEXTURE_CUBE_MAP,b);let Me;if(Xe){G&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,st,et.width,et.height);for(let pe=0;pe<6;pe++){Me=Fe[pe].mipmaps;for(let qe=0;qe<Me.length;qe++){const it=Me[qe];b.format!==ii?je!==null?G?Pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,it.width,it.height,je,it.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,st,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,it.width,it.height,je,Ue,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,st,it.width,it.height,0,je,Ue,it.data)}}}else{if(Me=b.mipmaps,G&&Se){Me.length>0&&Be++;const pe=ue(Fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,st,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(be){G?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Fe[pe].width,Fe[pe].height,je,Ue,Fe[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,st,Fe[pe].width,Fe[pe].height,0,je,Ue,Fe[pe].data);for(let qe=0;qe<Me.length;qe++){const Dt=Me[qe].image[pe].image;G?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,Dt.width,Dt.height,je,Ue,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,st,Dt.width,Dt.height,0,je,Ue,Dt.data)}}else{G?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,je,Ue,Fe[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,st,je,Ue,Fe[pe]);for(let qe=0;qe<Me.length;qe++){const it=Me[qe];G?Pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,je,Ue,it.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,st,je,Ue,it.image[pe])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),le.__version=me.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function Z(S,b,V,Q,me,le){const Ke=o.convert(V.format,V.colorSpace),Ae=o.convert(V.type),We=y(V.internalFormat,Ke,Ae,V.colorSpace),Xe=i.get(b),be=i.get(V);if(be.__renderTarget=b,!Xe.__hasExternalTextures){const Fe=Math.max(1,b.width>>le),et=Math.max(1,b.height>>le);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,le,We,Fe,et,b.depth,0,Ke,Ae,null):t.texImage2D(me,le,We,Fe,et,0,Ke,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,me,be.__webglTexture,0,N(b)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,me,be.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(S,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,S),b.depthBuffer){const Q=b.depthTexture,me=Q&&Q.isDepthTexture?Q.type:null,le=_(b.stencilBuffer,me),Ke=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=N(b);z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,le,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,le,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,le,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ke,n.RENDERBUFFER,S)}else{const Q=b.textures;for(let me=0;me<Q.length;me++){const le=Q[me],Ke=o.convert(le.format,le.colorSpace),Ae=o.convert(le.type),We=y(le.internalFormat,Ke,Ae,le.colorSpace),Xe=N(b);V&&z(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,We,b.width,b.height):z(b)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,We,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,We,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function U(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),j(b.depthTexture,0);const me=Q.__webglTexture,le=N(b);if(b.depthTexture.format===Rs)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(b.depthTexture.format===Cs)z(b)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function se(S){const b=i.get(S),V=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){const Q=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",me)};Q.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=Q}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=S.texture.mipmaps;Q&&Q.length>0?U(b.__webglFramebuffer[0],S):U(b.__webglFramebuffer,S)}else if(V){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),oe(b.__webglDepthbuffer[Q],S,!1);else{const me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}else{const Q=S.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),oe(b.__webglDepthbuffer,S,!1);else{const me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(S,b,V){const Q=i.get(S);b!==void 0&&Z(Q.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&se(S)}function C(S){const b=S.texture,V=i.get(S),Q=i.get(b);S.addEventListener("dispose",k);const me=S.textures,le=S.isWebGLCubeRenderTarget===!0,Ke=me.length>1;if(Ke||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,a.memory.textures++),le){V.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[Ae]=[];for(let We=0;We<b.mipmaps.length;We++)V.__webglFramebuffer[Ae][We]=n.createFramebuffer()}else V.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Ae=0;Ae<b.mipmaps.length;Ae++)V.__webglFramebuffer[Ae]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ke)for(let Ae=0,We=me.length;Ae<We;Ae++){const Xe=i.get(me[Ae]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&z(S)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Ae=0;Ae<me.length;Ae++){const We=me[Ae];V.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae]);const Xe=o.convert(We.format,We.colorSpace),be=o.convert(We.type),Fe=y(We.internalFormat,Xe,be,We.colorSpace,S.isXRRenderTarget===!0),et=N(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Fe,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,V.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),oe(V.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),_e(n.TEXTURE_CUBE_MAP,b);for(let Ae=0;Ae<6;Ae++)if(b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Z(V.__webglFramebuffer[Ae][We],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,We);else Z(V.__webglFramebuffer[Ae],S,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let Ae=0,We=me.length;Ae<We;Ae++){const Xe=me[Ae],be=i.get(Xe);let Fe=n.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Fe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,be.__webglTexture),_e(Fe,Xe),Z(V.__webglFramebuffer,S,Xe,n.COLOR_ATTACHMENT0+Ae,Fe,0),g(Xe)&&p(Fe)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(Ae=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Q.__webglTexture),_e(Ae,b),b.mipmaps&&b.mipmaps.length>0)for(let We=0;We<b.mipmaps.length;We++)Z(V.__webglFramebuffer[We],S,b,n.COLOR_ATTACHMENT0,Ae,We);else Z(V.__webglFramebuffer,S,b,n.COLOR_ATTACHMENT0,Ae,0);g(b)&&p(Ae),t.unbindTexture()}S.depthBuffer&&se(S)}function ee(S){const b=S.textures;for(let V=0,Q=b.length;V<Q;V++){const me=b[V];if(g(me)){const le=v(S),Ke=i.get(me).__webglTexture;t.bindTexture(le,Ke),p(le),t.unbindTexture()}}}const X=[],P=[];function A(S){if(S.samples>0){if(z(S)===!1){const b=S.textures,V=S.width,Q=S.height;let me=n.COLOR_BUFFER_BIT;const le=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ke=i.get(S),Ae=b.length>1;if(Ae)for(let Xe=0;Xe<b.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer);const We=S.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Xe=0;Xe<b.length;Xe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[Xe]);const be=i.get(b[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,be,0)}n.blitFramebuffer(0,0,V,Q,0,0,V,Q,me,n.NEAREST),h===!0&&(X.length=0,P.length=0,X.push(n.COLOR_ATTACHMENT0+Xe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(X.push(le),P.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let Xe=0;Xe<b.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,Ke.__webglColorRenderbuffer[Xe]);const be=i.get(b[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&h){const b=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function N(S){return Math.min(r.maxSamples,S.samples)}function z(S){const b=i.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function H(S){const b=a.render.frame;l.get(S)!==b&&(l.set(S,b),S.update())}function ie(S,b){const V=S.colorSpace,Q=S.format,me=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||V!==Lo&&V!==Qi&&(gt.getTransfer(V)===At?(Q!==ii||me!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function ue(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=I,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=ce,this.setTextureCube=te,this.rebindTextures=ae,this.setupRenderTarget=C,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=A,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=z}function f_(n,e){function t(i,r=Qi){let o;const a=gt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return n.BYTE;if(i===Df)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===zh)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Bs)return n.HALF_FLOAT;if(i===Nf)return n.ALPHA;if(i===Ff)return n.RGB;if(i===ii)return n.RGBA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Cs)return n.DEPTH_STENCIL;if(i===Hh)return n.RED;if(i===Vh)return n.RED_INTEGER;if(i===Of)return n.RG;if(i===Wh)return n.RG_INTEGER;if(i===Xh)return n.RGBA_INTEGER;if(i===Ra||i===Ca||i===Pa||i===ka)if(a===At)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Ra)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Ra)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Fl||i===Ol||i===zl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Nl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bl||i===Gl||i===Hl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Bl||i===Gl)return a===At?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Wl||i===Xl||i===ql||i===Kl||i===jl||i===Yl||i===Jl||i===Zl||i===$l||i===Ql||i===eh||i===th||i===nh)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Vl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Kl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===rh||i===oh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ih)return a===At?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===ah||i===ch||i===lh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===sh)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ch)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`;class g_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Zf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hi({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x_ extends Go{constructor(e,t){super();const i=this;let r=null,o=1,a=null,s="local-floor",h=1,c=null,l=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new g_,p={},v=t.getContextAttributes();let y=null,_=null;const L=[],T=[],k=new Te;let D=null;const w=new An;w.viewport=new Rt;const M=new An;M.viewport=new Rt;const R=[w,M],I=new O1;let K=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let O=L[F];return O===void 0&&(O=new Hc,L[F]=O),O.getTargetRaySpace()},this.getControllerGrip=function(F){let O=L[F];return O===void 0&&(O=new Hc,L[F]=O),O.getGripSpace()},this.getHand=function(F){let O=L[F];return O===void 0&&(O=new Hc,L[F]=O),O.getHandSpace()};function j(F){const O=T.indexOf(F.inputSource);if(O===-1)return;const Z=L[O];Z!==void 0&&(Z.update(F.inputSource,F.frame,c||a),Z.dispatchEvent({type:F.type,data:F.inputSource}))}function $(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ce);for(let F=0;F<L.length;F++){const O=T[F];O!==null&&(T[F]=null,L[F].disconnect(O))}K=null,J=null,g.reset();for(const F in p)delete p[F];e.setRenderTarget(y),f=null,u=null,d=null,r=null,_=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(k),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,oe=null,U=null;v.depth&&(U=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=v.stencil?Cs:Rs,oe=v.stencil?As:Dr);const se={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(se),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Ir(u.textureWidth,u.textureHeight,{format:ii,type:_i,depthTexture:new Jf(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ir(f.framebufferWidth,f.framebufferHeight,{format:ii,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await r.requestReferenceSpace(s),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(F){for(let O=0;O<F.removed.length;O++){const Z=F.removed[O],oe=T.indexOf(Z);oe>=0&&(T[oe]=null,L[oe].disconnect(Z))}for(let O=0;O<F.added.length;O++){const Z=F.added[O];let oe=T.indexOf(Z);if(oe===-1){for(let se=0;se<L.length;se++)if(se>=T.length){T.push(Z),oe=se;break}else if(T[se]===null){T[se]=Z,oe=se;break}if(oe===-1)break}const U=L[oe];U&&U.connect(Z)}}const te=new B,ge=new B;function xe(F,O,Z){te.setFromMatrixPosition(O.matrixWorld),ge.setFromMatrixPosition(Z.matrixWorld);const oe=te.distanceTo(ge),U=O.projectionMatrix.elements,se=Z.projectionMatrix.elements,ae=U[14]/(U[10]-1),C=U[14]/(U[10]+1),ee=(U[9]+1)/U[5],X=(U[9]-1)/U[5],P=(U[8]-1)/U[0],A=(se[8]+1)/se[0],N=ae*P,z=ae*A,H=oe/(-P+A),ie=H*-P;if(O.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(ie),F.translateZ(H),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),U[10]===-1)F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const ue=ae+H,S=C+H,b=N-ie,V=z+(oe-ie),Q=ee*C/S*ue,me=X*C/S*ue;F.projectionMatrix.makePerspective(b,V,Q,me,ue,S),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function W(F,O){O===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(O.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let O=F.near,Z=F.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),I.near=M.near=w.near=O,I.far=M.far=w.far=Z,(K!==I.near||J!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),K=I.near,J=I.far),I.layers.mask=F.layers.mask|6,w.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;const oe=F.parent,U=I.cameras;W(I,oe);for(let se=0;se<U.length;se++)W(U[se],oe);U.length===2?xe(I,w,M):I.projectionMatrix.copy(w.projectionMatrix),_e(F,I,oe)};function _e(F,O,Z){Z===null?F.matrix.copy(O.matrixWorld):(F.matrix.copy(Z.matrixWorld),F.matrix.invert(),F.matrix.multiply(O.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ps*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return h},this.setFoveation=function(F){h=F,u!==null&&(u.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(F){return p[F]};let fe=null;function ke(F,O){if(l=O.getViewerPose(c||a),m=O,l!==null){const Z=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let oe=!1;Z.length!==I.cameras.length&&(I.cameras.length=0,oe=!0);for(let C=0;C<Z.length;C++){const ee=Z[C];let X=null;if(f!==null)X=f.getViewport(ee);else{const A=d.getViewSubImage(u,ee);X=A.viewport,C===0&&(e.setRenderTargetTextures(_,A.colorTexture,A.depthStencilTexture),e.setRenderTarget(_))}let P=R[C];P===void 0&&(P=new An,P.layers.enable(C),P.viewport=new Rt,R[C]=P),P.matrix.fromArray(ee.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(ee.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(X.x,X.y,X.width,X.height),C===0&&(I.matrix.copy(P.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),oe===!0&&I.cameras.push(P)}const U=r.enabledFeatures;if(U&&U.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();const C=d.getDepthInformation(Z[0]);C&&C.isValid&&C.texture&&g.init(C,r.renderState)}if(U&&U.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let C=0;C<Z.length;C++){const ee=Z[C].camera;if(ee){let X=p[ee];X||(X=new Zf,p[ee]=X);const P=d.getCameraImage(ee);X.sourceTexture=P}}}}for(let Z=0;Z<L.length;Z++){const oe=T[Z],U=L[Z];oe!==null&&U!==void 0&&U.update(oe,O,c||a)}fe&&fe(F,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),m=null}const Ee=new hp;Ee.setAnimationLoop(ke),this.setAnimationLoop=function(F){fe=F},this.dispose=function(){}}}const xr=new jn,v_=new Ct;function __(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,qf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(g,p):p.isMeshToonMaterial?(o(g,p),d(g,p)):p.isMeshPhongMaterial?(o(g,p),l(g,p)):p.isMeshStandardMaterial?(o(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(o(g,p),m(g,p)):p.isMeshDepthMaterial?o(g,p):p.isMeshDistanceMaterial?(o(g,p),x(g,p)):p.isMeshNormalMaterial?o(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&s(g,p)):p.isPointsMaterial?h(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,xr.copy(_),xr.x*=-1,xr.y*=-1,xr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(xr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function s(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function y_(n,e,t,i){let r={},o={},a=[];const s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function h(v,y){const _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=r[v.id];_===void 0&&(m(v),_=l(v),r[v.id]=_,v.addEventListener("dispose",g));const L=y.program;i.updateUBOMapping(v,L);const T=e.render.frame;o[v.id]!==T&&(u(v),o[v.id]=T)}function l(v){const y=d();v.__bindingPointIndex=y;const _=n.createBuffer(),L=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function d(){for(let v=0;v<s;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=r[v.id],_=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,k=_.length;T<k;T++){const D=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,M=D.length;w<M;w++){const R=D[w];if(f(R,T,w,L)===!0){const I=R.__offset,K=Array.isArray(R.value)?R.value:[R.value];let J=0;for(let j=0;j<K.length;j++){const $=K[j],ce=x($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,I+J,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,_,L){const T=v.value,k=y+"_"+_;if(L[k]===void 0)return typeof T=="number"||typeof T=="boolean"?L[k]=T:L[k]=T.clone(),!0;{const D=L[k];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return L[k]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function m(v){const y=v.uniforms;let _=0;const L=16;for(let k=0,D=y.length;k<D;k++){const w=Array.isArray(y[k])?y[k]:[y[k]];for(let M=0,R=w.length;M<R;M++){const I=w[M],K=Array.isArray(I.value)?I.value:[I.value];for(let J=0,j=K.length;J<j;J++){const $=K[J],ce=x($),te=_%L,ge=te%ce.boundary,xe=te+ge;_+=ge,xe!==0&&L-xe<ce.storage&&(_+=L-xe),I.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=ce.storage}}}const T=_%L;return T>0&&(_+=L-T),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){const y=v.target;y.removeEventListener("dispose",g);const _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete o[y.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},o={}}return{bind:h,update:c,dispose:p}}class mp{constructor(e={}){const{canvas:t=bm(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let L=!1;this._outputColorSpace=Ln;let T=0,k=0,D=null,w=-1,M=null;const R=new Rt,I=new Rt;let K=null;const J=new lt(0);let j=0,$=t.width,ce=t.height,te=1,ge=null,xe=null;const W=new Rt(0,0,$,ce),_e=new Rt(0,0,$,ce);let fe=!1;const ke=new $h;let Ee=!1,F=!1;const O=new Ct,Z=new B,oe=new Rt,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let se=!1;function ae(){return D===null?te:1}let C=i;function ee(E,q){return t.getContext(E,q)}try{const E={alpha:!0,depth:r,stencil:o,antialias:s,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oh}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),C===null){const q="webgl2";if(C=ee(q,E),C===null)throw ee(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let X,P,A,N,z,H,ie,ue,S,b,V,Q,me,le,Ke,Ae,We,Xe,be,Fe,et,je,Ue,st;function G(){X=new k2(C),X.init(),je=new f_(C,X),P=new S2(C,X,e,je),A=new d_(C,X),P.reversedDepthBuffer&&u&&A.buffers.depth.setReversed(!0),N=new I2(C),z=new $v,H=new u_(C,X,A,z,P,je,N),ie=new T2(_),ue=new P2(_),S=new B1(C),Ue=new M2(C,S),b=new L2(C,S,N,Ue),V=new N2(C,b,S,N),be=new U2(C,P,H),Ae=new E2(z),Q=new Zv(_,ie,ue,X,P,Ue,Ae),me=new __(_,z),le=new e_,Ke=new s_(X),Xe=new b2(_,ie,ue,A,V,f,h),We=new l_(_,V,P),st=new y_(C,N,P,A),Fe=new w2(C,X,N),et=new D2(C,X,N),N.programs=Q.programs,_.capabilities=P,_.extensions=X,_.properties=z,_.renderLists=le,_.shadowMap=We,_.state=A,_.info=N}G();const Se=new x_(_,C);this.xr=Se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=X.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=X.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(E){E!==void 0&&(te=E,this.setSize($,ce,!1))},this.getSize=function(E){return E.set($,ce)},this.setSize=function(E,q,ne=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,ce=q,t.width=Math.floor(E*te),t.height=Math.floor(q*te),ne===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set($*te,ce*te).floor()},this.setDrawingBufferSize=function(E,q,ne){$=E,ce=q,te=ne,t.width=Math.floor(E*ne),t.height=Math.floor(q*ne),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(W)},this.setViewport=function(E,q,ne,re){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,q,ne,re),A.viewport(R.copy(W).multiplyScalar(te).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,q,ne,re){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,q,ne,re),A.scissor(I.copy(_e).multiplyScalar(te).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(E){A.setScissorTest(fe=E)},this.setOpaqueSort=function(E){ge=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,ne=!0){let re=0;if(E){let Y=!1;if(D!==null){const we=D.texture.format;Y=we===Xh||we===Wh||we===Vh}if(Y){const we=D.texture.type,Ne=we===_i||we===Dr||we===Ts||we===As||we===Bh||we===Gh,Ve=Xe.getClearColor(),Oe=Xe.getClearAlpha(),Qe=Ve.r,tt=Ve.g,Ze=Ve.b;Ne?(m[0]=Qe,m[1]=tt,m[2]=Ze,m[3]=Oe,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Qe,x[1]=tt,x[2]=Ze,x[3]=Oe,C.clearBufferiv(C.COLOR,0,x))}else re|=C.COLOR_BUFFER_BIT}q&&(re|=C.DEPTH_BUFFER_BIT),ne&&(re|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Xe.dispose(),le.dispose(),Ke.dispose(),z.dispose(),ie.dispose(),ue.dispose(),V.dispose(),Ue.dispose(),st.dispose(),Q.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",ci),Se.removeEventListener("sessionend",kd),hr.stop()};function Pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=N.autoReset,q=We.enabled,ne=We.autoUpdate,re=We.needsUpdate,Y=We.type;G(),N.autoReset=E,We.enabled=q,We.autoUpdate=ne,We.needsUpdate=re,We.type=Y}function Me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){const q=E.target;q.removeEventListener("dispose",pe),qe(q)}function qe(E){it(E),z.remove(E)}function it(E){const q=z.get(E).programs;q!==void 0&&(q.forEach(function(ne){Q.releaseProgram(ne)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,ne,re,Y,we){q===null&&(q=U);const Ne=Y.isMesh&&Y.matrixWorld.determinant()<0,Ve=i0(E,q,ne,re,Y);A.setMaterial(re,Ne);let Oe=ne.index,Qe=1;if(re.wireframe===!0){if(Oe=b.getWireframeAttribute(ne),Oe===void 0)return;Qe=2}const tt=ne.drawRange,Ze=ne.attributes.position;let dt=tt.start*Qe,Tt=(tt.start+tt.count)*Qe;we!==null&&(dt=Math.max(dt,we.start*Qe),Tt=Math.min(Tt,(we.start+we.count)*Qe)),Oe!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,Oe.count)):Ze!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,Ze.count));const Gt=Tt-dt;if(Gt<0||Gt===1/0)return;Ue.setup(Y,re,Ve,ne,Oe);let Nt,Pt=Fe;if(Oe!==null&&(Nt=S.get(Oe),Pt=et,Pt.setIndex(Nt)),Y.isMesh)re.wireframe===!0?(A.setLineWidth(re.wireframeLinewidth*ae()),Pt.setMode(C.LINES)):Pt.setMode(C.TRIANGLES);else if(Y.isLine){let $e=re.linewidth;$e===void 0&&($e=1),A.setLineWidth($e*ae()),Y.isLineSegments?Pt.setMode(C.LINES):Y.isLineLoop?Pt.setMode(C.LINE_LOOP):Pt.setMode(C.LINE_STRIP)}else Y.isPoints?Pt.setMode(C.POINTS):Y.isSprite&&Pt.setMode(C.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const $e=Y._multiDrawStarts,Ft=Y._multiDrawCounts,mt=Y._multiDrawCount,Rn=Oe?S.get(Oe).bytesPerElement:1,Wr=z.get(re).currentProgram.getUniforms();for(let Cn=0;Cn<mt;Cn++)Wr.setValue(C,"_gl_DrawID",Cn),Pt.render($e[Cn]/Rn,Ft[Cn])}else if(Y.isInstancedMesh)Pt.renderInstances(dt,Gt,Y.count);else if(ne.isInstancedBufferGeometry){const $e=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ft=Math.min(ne.instanceCount,$e);Pt.renderInstances(dt,Gt,Ft)}else Pt.render(dt,Gt)};function Dt(E,q,ne){E.transparent===!0&&E.side===ui&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,Ys(E,q,ne),E.side=Gi,E.needsUpdate=!0,Ys(E,q,ne),E.side=ui):Ys(E,q,ne)}this.compile=function(E,q,ne=null){ne===null&&(ne=E),p=Ke.get(ne),p.init(q),y.push(p),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),E!==ne&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const re=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const we=Y.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){const Ve=we[Ne];Dt(Ve,ne,Y),re.add(Ve)}else Dt(we,ne,Y),re.add(we)}),p=y.pop(),re},this.compileAsync=function(E,q,ne=null){const re=this.compile(E,q,ne);return new Promise(Y=>{function we(){if(re.forEach(function(Ne){z.get(Ne).currentProgram.isReady()&&re.delete(Ne)}),re.size===0){Y(E);return}setTimeout(we,10)}X.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let wt=null;function Mi(E){wt&&wt(E)}function ci(){hr.stop()}function kd(){hr.start()}const hr=new hp;hr.setAnimationLoop(Mi),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(E){wt=E,Se.setAnimationLoop(E),E===null?hr.stop():hr.start()},Se.addEventListener("sessionstart",ci),Se.addEventListener("sessionend",kd),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(q),q=Se.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,q,D),p=Ke.get(E,y.length),p.init(q),y.push(p),O.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ke.setFromProjectionMatrix(O,mi,q.reversedDepth),F=this.localClippingEnabled,Ee=Ae.init(this.clippingPlanes,F),g=le.get(E,v.length),g.init(),v.push(g),Se.enabled===!0&&Se.isPresenting===!0){const we=_.xr.getDepthSensingMesh();we!==null&&_c(we,q,-1/0,_.sortObjects)}_c(E,q,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ge,xe),se=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,se&&Xe.addToRenderList(g,E),this.info.render.frame++,Ee===!0&&Ae.beginShadows();const ne=p.state.shadowsArray;We.render(ne,E,q),Ee===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=g.opaque,Y=g.transmissive;if(p.setupLights(),q.isArrayCamera){const we=q.cameras;if(Y.length>0)for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){const Oe=we[Ne];Dd(re,Y,E,Oe)}se&&Xe.render(E);for(let Ne=0,Ve=we.length;Ne<Ve;Ne++){const Oe=we[Ne];Ld(g,E,Oe,Oe.viewport)}}else Y.length>0&&Dd(re,Y,E,q),se&&Xe.render(E),Ld(g,E,q);D!==null&&k===0&&(H.updateMultisampleRenderTarget(D),H.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,q),Ue.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Ee===!0&&Ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function _c(E,q,ne,re){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ke.intersectsSprite(E)){re&&oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(O);const Ne=V.update(E),Ve=E.material;Ve.visible&&g.push(E,Ne,Ve,ne,oe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ke.intersectsObject(E))){const Ne=V.update(E),Ve=E.material;if(re&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),oe.copy(E.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(E.matrixWorld).applyMatrix4(O)),Array.isArray(Ve)){const Oe=Ne.groups;for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const Ze=Oe[Qe],dt=Ve[Ze.materialIndex];dt&&dt.visible&&g.push(E,Ne,dt,ne,oe.z,Ze)}}else Ve.visible&&g.push(E,Ne,Ve,ne,oe.z,null)}}const we=E.children;for(let Ne=0,Ve=we.length;Ne<Ve;Ne++)_c(we[Ne],q,ne,re)}function Ld(E,q,ne,re){const Y=E.opaque,we=E.transmissive,Ne=E.transparent;p.setupLightsView(ne),Ee===!0&&Ae.setGlobalState(_.clippingPlanes,ne),re&&A.viewport(R.copy(re)),Y.length>0&&js(Y,q,ne),we.length>0&&js(we,q,ne),Ne.length>0&&js(Ne,q,ne),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Dd(E,q,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Ir(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Bs:_i,minFilter:Rr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));const we=p.state.transmissionRenderTarget[re.id],Ne=re.viewport||R;we.setSize(Ne.z*_.transmissionResolutionScale,Ne.w*_.transmissionResolutionScale);const Ve=_.getRenderTarget(),Oe=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(we),_.getClearColor(J),j=_.getClearAlpha(),j<1&&_.setClearColor(16777215,.5),_.clear(),se&&Xe.render(ne);const tt=_.toneMapping;_.toneMapping=ir;const Ze=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),Ee===!0&&Ae.setGlobalState(_.clippingPlanes,re),js(E,ne,re),H.updateMultisampleRenderTarget(we),H.updateRenderTargetMipmap(we),X.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Tt=0,Gt=q.length;Tt<Gt;Tt++){const Nt=q[Tt],Pt=Nt.object,$e=Nt.geometry,Ft=Nt.material,mt=Nt.group;if(Ft.side===ui&&Pt.layers.test(re.layers)){const Rn=Ft.side;Ft.side=bn,Ft.needsUpdate=!0,Id(Pt,ne,re,$e,Ft,mt),Ft.side=Rn,Ft.needsUpdate=!0,dt=!0}}dt===!0&&(H.updateMultisampleRenderTarget(we),H.updateRenderTargetMipmap(we))}_.setRenderTarget(Ve,Oe,Qe),_.setClearColor(J,j),Ze!==void 0&&(re.viewport=Ze),_.toneMapping=tt}function js(E,q,ne){const re=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,we=E.length;Y<we;Y++){const Ne=E[Y],Ve=Ne.object,Oe=Ne.geometry,Qe=Ne.group;let tt=Ne.material;tt.allowOverride===!0&&re!==null&&(tt=re),Ve.layers.test(ne.layers)&&Id(Ve,q,ne,Oe,tt,Qe)}}function Id(E,q,ne,re,Y,we){E.onBeforeRender(_,q,ne,re,Y,we),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(_,q,ne,re,E,we),Y.transparent===!0&&Y.side===ui&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,_.renderBufferDirect(ne,q,re,Y,E,we),Y.side=Gi,Y.needsUpdate=!0,_.renderBufferDirect(ne,q,re,Y,E,we),Y.side=ui):_.renderBufferDirect(ne,q,re,Y,E,we),E.onAfterRender(_,q,ne,re,Y,we)}function Ys(E,q,ne){q.isScene!==!0&&(q=U);const re=z.get(E),Y=p.state.lights,we=p.state.shadowsArray,Ne=Y.state.version,Ve=Q.getParameters(E,Y.state,we,q,ne),Oe=Q.getProgramCacheKey(Ve);let Qe=re.programs;re.environment=E.isMeshStandardMaterial?q.environment:null,re.fog=q.fog,re.envMap=(E.isMeshStandardMaterial?ue:ie).get(E.envMap||re.environment),re.envMapRotation=re.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Qe===void 0&&(E.addEventListener("dispose",pe),Qe=new Map,re.programs=Qe);let tt=Qe.get(Oe);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===Ne)return Nd(E,Ve),tt}else Ve.uniforms=Q.getUniforms(E),E.onBeforeCompile(Ve,_),tt=Q.acquireProgram(Ve,Oe),Qe.set(Oe,tt),re.uniforms=Ve.uniforms;const Ze=re.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ze.clippingPlanes=Ae.uniform),Nd(E,Ve),re.needsLights=o0(E),re.lightsStateVersion=Ne,re.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function Ud(E){if(E.uniformsList===null){const q=E.currentProgram.getUniforms();E.uniformsList=La.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Nd(E,q){const ne=z.get(E);ne.outputColorSpace=q.outputColorSpace,ne.batching=q.batching,ne.batchingColor=q.batchingColor,ne.instancing=q.instancing,ne.instancingColor=q.instancingColor,ne.instancingMorph=q.instancingMorph,ne.skinning=q.skinning,ne.morphTargets=q.morphTargets,ne.morphNormals=q.morphNormals,ne.morphColors=q.morphColors,ne.morphTargetsCount=q.morphTargetsCount,ne.numClippingPlanes=q.numClippingPlanes,ne.numIntersection=q.numClipIntersection,ne.vertexAlphas=q.vertexAlphas,ne.vertexTangents=q.vertexTangents,ne.toneMapping=q.toneMapping}function i0(E,q,ne,re,Y){q.isScene!==!0&&(q=U),H.resetTextureUnits();const we=q.fog,Ne=re.isMeshStandardMaterial?q.environment:null,Ve=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Lo,Oe=(re.isMeshStandardMaterial?ue:ie).get(re.envMap||Ne),Qe=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ze=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,Tt=!!ne.morphAttributes.color;let Gt=ir;re.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Gt=_.toneMapping);const Nt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Pt=Nt!==void 0?Nt.length:0,$e=z.get(re),Ft=p.state.lights;if(Ee===!0&&(F===!0||E!==M)){const pn=E===M&&re.id===w;Ae.setState(re,E,pn)}let mt=!1;re.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Ft.state.version||$e.outputColorSpace!==Ve||Y.isBatchedMesh&&$e.batching===!1||!Y.isBatchedMesh&&$e.batching===!0||Y.isBatchedMesh&&$e.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$e.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$e.instancing===!1||!Y.isInstancedMesh&&$e.instancing===!0||Y.isSkinnedMesh&&$e.skinning===!1||!Y.isSkinnedMesh&&$e.skinning===!0||Y.isInstancedMesh&&$e.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$e.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$e.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$e.instancingMorph===!1&&Y.morphTexture!==null||$e.envMap!==Oe||re.fog===!0&&$e.fog!==we||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ae.numPlanes||$e.numIntersection!==Ae.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==tt||$e.morphTargets!==Ze||$e.morphNormals!==dt||$e.morphColors!==Tt||$e.toneMapping!==Gt||$e.morphTargetsCount!==Pt)&&(mt=!0):(mt=!0,$e.__version=re.version);let Rn=$e.currentProgram;mt===!0&&(Rn=Ys(re,q,Y));let Wr=!1,Cn=!1,jo=!1;const Ot=Rn.getUniforms(),Gn=$e.uniforms;if(A.useProgram(Rn.program)&&(Wr=!0,Cn=!0,jo=!0),re.id!==w&&(w=re.id,Cn=!0),Wr||M!==E){A.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ot.setValue(C,"projectionMatrix",E.projectionMatrix),Ot.setValue(C,"viewMatrix",E.matrixWorldInverse);const En=Ot.map.cameraPosition;En!==void 0&&En.setValue(C,Z.setFromMatrixPosition(E.matrixWorld)),P.logarithmicDepthBuffer&&Ot.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ot.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Cn=!0,jo=!0)}if(Y.isSkinnedMesh){Ot.setOptional(C,Y,"bindMatrix"),Ot.setOptional(C,Y,"bindMatrixInverse");const pn=Y.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ot.setValue(C,"boneTexture",pn.boneTexture,H))}Y.isBatchedMesh&&(Ot.setOptional(C,Y,"batchingTexture"),Ot.setValue(C,"batchingTexture",Y._matricesTexture,H),Ot.setOptional(C,Y,"batchingIdTexture"),Ot.setValue(C,"batchingIdTexture",Y._indirectTexture,H),Ot.setOptional(C,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ot.setValue(C,"batchingColorTexture",Y._colorsTexture,H));const Hn=ne.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&be.update(Y,ne,Rn),(Cn||$e.receiveShadow!==Y.receiveShadow)&&($e.receiveShadow=Y.receiveShadow,Ot.setValue(C,"receiveShadow",Y.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Gn.envMap.value=Oe,Gn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&q.environment!==null&&(Gn.envMapIntensity.value=q.environmentIntensity),Cn&&(Ot.setValue(C,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&r0(Gn,jo),we&&re.fog===!0&&me.refreshFogUniforms(Gn,we),me.refreshMaterialUniforms(Gn,re,te,ce,p.state.transmissionRenderTarget[E.id]),La.upload(C,Ud($e),Gn,H)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(La.upload(C,Ud($e),Gn,H),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ot.setValue(C,"center",Y.center),Ot.setValue(C,"modelViewMatrix",Y.modelViewMatrix),Ot.setValue(C,"normalMatrix",Y.normalMatrix),Ot.setValue(C,"modelMatrix",Y.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const pn=re.uniformsGroups;for(let En=0,yc=pn.length;En<yc;En++){const dr=pn[En];st.update(dr,Rn),st.bind(dr,Rn)}}return Rn}function r0(E,q){E.ambientLightColor.needsUpdate=q,E.lightProbe.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function o0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,q,ne){const re=z.get(E);re.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),z.get(E.texture).__webglTexture=q,z.get(E.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ne,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){const ne=z.get(E);ne.__webglFramebuffer=q,ne.__useDefaultFramebuffer=q===void 0};const s0=C.createFramebuffer();this.setRenderTarget=function(E,q=0,ne=0){D=E,T=q,k=ne;let re=!0,Y=null,we=!1,Ne=!1;if(E){const Oe=z.get(E);if(Oe.__useDefaultFramebuffer!==void 0)A.bindFramebuffer(C.FRAMEBUFFER,null),re=!1;else if(Oe.__webglFramebuffer===void 0)H.setupRenderTarget(E);else if(Oe.__hasExternalTextures)H.rebindTextures(E,z.get(E.texture).__webglTexture,z.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ze=E.depthTexture;if(Oe.__boundDepthTexture!==Ze){if(Ze!==null&&z.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(E)}}const Qe=E.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ne=!0);const tt=z.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(tt[q])?Y=tt[q][ne]:Y=tt[q],we=!0):E.samples>0&&H.useMultisampledRTT(E)===!1?Y=z.get(E).__webglMultisampledFramebuffer:Array.isArray(tt)?Y=tt[ne]:Y=tt,R.copy(E.viewport),I.copy(E.scissor),K=E.scissorTest}else R.copy(W).multiplyScalar(te).floor(),I.copy(_e).multiplyScalar(te).floor(),K=fe;if(ne!==0&&(Y=s0),A.bindFramebuffer(C.FRAMEBUFFER,Y)&&re&&A.drawBuffers(E,Y),A.viewport(R),A.scissor(I),A.setScissorTest(K),we){const Oe=z.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+q,Oe.__webglTexture,ne)}else if(Ne){const Oe=q;for(let Qe=0;Qe<E.textures.length;Qe++){const tt=z.get(E.textures[Qe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,ne,Oe)}}else if(E!==null&&ne!==0){const Oe=z.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Oe.__webglTexture,ne)}w=-1},this.readRenderTargetPixels=function(E,q,ne,re,Y,we,Ne,Ve=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe){A.bindFramebuffer(C.FRAMEBUFFER,Oe);try{const Qe=E.textures[Ve],tt=Qe.format,Ze=Qe.type;if(!P.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-re&&ne>=0&&ne<=E.height-Y&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve),C.readPixels(q,ne,re,Y,je.convert(tt),je.convert(Ze),we))}finally{const Qe=D!==null?z.get(D).__webglFramebuffer:null;A.bindFramebuffer(C.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(E,q,ne,re,Y,we,Ne,Ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=z.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Oe=Oe[Ne]),Oe)if(q>=0&&q<=E.width-re&&ne>=0&&ne<=E.height-Y){A.bindFramebuffer(C.FRAMEBUFFER,Oe);const Qe=E.textures[Ve],tt=Qe.format,Ze=Qe.type;if(!P.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.bufferData(C.PIXEL_PACK_BUFFER,we.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve),C.readPixels(q,ne,re,Y,je.convert(tt),je.convert(Ze),0);const Tt=D!==null?z.get(D).__webglFramebuffer:null;A.bindFramebuffer(C.FRAMEBUFFER,Tt);const Gt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Mm(C,Gt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,dt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,we),C.deleteBuffer(dt),C.deleteSync(Gt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,ne=0){const re=Math.pow(2,-ne),Y=Math.floor(E.image.width*re),we=Math.floor(E.image.height*re),Ne=q!==null?q.x:0,Ve=q!==null?q.y:0;H.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,ne,0,0,Ne,Ve,Y,we),A.unbindTexture()};const a0=C.createFramebuffer(),c0=C.createFramebuffer();this.copyTextureToTexture=function(E,q,ne=null,re=null,Y=0,we=null){we===null&&(Y!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=Y,Y=0):we=0);let Ne,Ve,Oe,Qe,tt,Ze,dt,Tt,Gt;const Nt=E.isCompressedTexture?E.mipmaps[we]:E.image;if(ne!==null)Ne=ne.max.x-ne.min.x,Ve=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Qe=ne.min.x,tt=ne.min.y,Ze=ne.isBox3?ne.min.z:0;else{const Hn=Math.pow(2,-Y);Ne=Math.floor(Nt.width*Hn),Ve=Math.floor(Nt.height*Hn),E.isDataArrayTexture?Oe=Nt.depth:E.isData3DTexture?Oe=Math.floor(Nt.depth*Hn):Oe=1,Qe=0,tt=0,Ze=0}re!==null?(dt=re.x,Tt=re.y,Gt=re.z):(dt=0,Tt=0,Gt=0);const Pt=je.convert(q.format),$e=je.convert(q.type);let Ft;q.isData3DTexture?(H.setTexture3D(q,0),Ft=C.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(H.setTexture2DArray(q,0),Ft=C.TEXTURE_2D_ARRAY):(H.setTexture2D(q,0),Ft=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,q.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,q.unpackAlignment);const mt=C.getParameter(C.UNPACK_ROW_LENGTH),Rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Wr=C.getParameter(C.UNPACK_SKIP_PIXELS),Cn=C.getParameter(C.UNPACK_SKIP_ROWS),jo=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Nt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Nt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,tt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ze);const Ot=E.isDataArrayTexture||E.isData3DTexture,Gn=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){const Hn=z.get(E),pn=z.get(q),En=z.get(Hn.__renderTarget),yc=z.get(pn.__renderTarget);A.bindFramebuffer(C.READ_FRAMEBUFFER,En.__webglFramebuffer),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let dr=0;dr<Oe;dr++)Ot&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,z.get(E).__webglTexture,Y,Ze+dr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,z.get(q).__webglTexture,we,Gt+dr)),C.blitFramebuffer(Qe,tt,Ne,Ve,dt,Tt,Ne,Ve,C.DEPTH_BUFFER_BIT,C.NEAREST);A.bindFramebuffer(C.READ_FRAMEBUFFER,null),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||z.has(E)){const Hn=z.get(E),pn=z.get(q);A.bindFramebuffer(C.READ_FRAMEBUFFER,a0),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,c0);for(let En=0;En<Oe;En++)Ot?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Hn.__webglTexture,Y,Ze+En):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Hn.__webglTexture,Y),Gn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,we,Gt+En):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,we),Y!==0?C.blitFramebuffer(Qe,tt,Ne,Ve,dt,Tt,Ne,Ve,C.COLOR_BUFFER_BIT,C.NEAREST):Gn?C.copyTexSubImage3D(Ft,we,dt,Tt,Gt+En,Qe,tt,Ne,Ve):C.copyTexSubImage2D(Ft,we,dt,Tt,Qe,tt,Ne,Ve);A.bindFramebuffer(C.READ_FRAMEBUFFER,null),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ft,we,dt,Tt,Gt,Ne,Ve,Oe,Pt,$e,Nt.data):q.isCompressedArrayTexture?C.compressedTexSubImage3D(Ft,we,dt,Tt,Gt,Ne,Ve,Oe,Pt,Nt.data):C.texSubImage3D(Ft,we,dt,Tt,Gt,Ne,Ve,Oe,Pt,$e,Nt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,we,dt,Tt,Ne,Ve,Pt,$e,Nt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,we,dt,Tt,Nt.width,Nt.height,Pt,Nt.data):C.texSubImage2D(C.TEXTURE_2D,we,dt,Tt,Ne,Ve,Pt,$e,Nt);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Wr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Cn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,jo),we===0&&q.generateMipmaps&&C.generateMipmap(Ft),A.unbindTexture()},this.initRenderTarget=function(E){z.get(E).__webglFramebuffer===void 0&&H.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?H.setTextureCube(E,0):E.isData3DTexture?H.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?H.setTexture2DArray(E,0):H.setTexture2D(E,0),A.unbindTexture()},this.resetState=function(){T=0,k=0,D=null,A.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const wo=32,Us=60,cd=9,Cr=20,b_=19,mh=17.6,M_=Cr*2+cd,gp=n=>n%2===0?"two":"one";function Hr(n){if(!n.service)return;const e=gp(n.service-1),t=e==="one"?-1:1,i=n.serviceTime,r=i<Cr?-1:1,o=Ie((r<0?Cr-i:i-Cr-cd)/Cr,0,1),a=b_+r*t*271*o*o;return{path:e,z:a,sign:t,docked:o===0,holding:Math.abs(a-rt)<mh+6||(rt-a)*t>0&&(rt-a)*t<mh+102}}const ld=n=>n.phase==="arrival"||n.phase==="departure"||n.phase==="runround",ar=n=>ld(n)&&!!n.service,Ja=n=>{const e=Hr(n);return e?e.holding:n.phase==="arrival"?Ye(n.tail+_t/2,"main").z>rt-5.5:n.job!=="roundtrip"?!1:n.phase==="runround"?n.electric>-18:n.phase==="departure"&&(n.exchangeDone?Ye(n.car-_t/2,"relief").z<rt+5.5:Ye(n.electric+Bi/2,"relief").z>rt-5.5)},gh=[10,6,5];function fn(n,e=!1){if(e?!Ja(n)||n.warning<2.8:!n.heldRoad||n.timer<2.8)return!1;const t=e?0:-18,i=e?vn:-18;return n.traffic.every((r,o)=>r<t-4.8-gh[o]/2||r>i+4.8+gh[o]/2)}function w_(n){if(n.service){const i=Hr(n),r=(rt-i.z)*i.sign-mh;(r>9||r<0||fn(n,!0))&&(n.serviceTime+=kt),n.serviceTime>=M_&&(n.service=0,n.serviceTime=0)}else!ld(n)&&n.elapsed>=n.booked&&n.phase!=="done"&&(n.service=1+Math.round((n.booked-wo)/Us),n.booked+=Us);const e=Ja(n);n.warning=e?n.warning+kt:0;const t=[7.2,-8.5,7.2];for(let i=0;i<3;i++){const r=t[i],o=n.traffic[i],a=Math.sign(r),s=o+a*gh[i]/2,h=i!==1&&n.traffic[i===0?2:0]-o>0&&n.traffic[i===0?2:0]-o<10,c=d=>{const u=(d-s)*a;return u>5.8&&u<7};if(h||e&&c(a>0?-18:vn)||n.heldRoad&&c(-18))continue;const l=o+r*kt;n.traffic[i]=l>96?-102:l<-104?89:l}}const hd=-78,xh=125,Da=245,xp=-225,vo=(_t+Bi)/2,Za=n=>n.phase==="runround"?"loop":(n.phase==="departure"||n.phase==="dispatch"||n.phase==="done")&&n.job!=="inbound"&&(n.job==="roundtrip"||!n.exchangeDone)?"relief":"main",vp=n=>n.job==="roundtrip"||(n.job==="inbound"?n.phase==="request"||n.phase==="arrival":n.phase==="departure"&&!ar(n)),S_=n=>n.phase==="runround"||n.phase==="departure"&&(n.job==="roundtrip"?n.exchangeDone:!n.exchangeDone);function E_(n){const e=bl(hd),t=bl(xh),i=Ie((n.timer-2)/31,0,1);if(n.electric>42&&n.electric<50&&!fn(n,!0)){n.timer-=kt;return}n.electric=e+(t-e)*i*i*(3-2*i),n.timer>=36&&(n.phase="departure",n.timer=0,n.electric=xh)}const tl=n=>n.job==="shed"&&n.phase==="approach",ju=n=>n.job==="shed"&&n.phase==="withdraw",Yu=n=>n.phase==="clearLoop"||n.phase==="shove"||n.phase==="spot"&&n.heldRoad,T_=n=>ut(n)&&n.phase==="draw"||pt(n)&&n.phase==="withdraw",A_=n=>n.phase==="assemble"||n.phase==="stow"||ut(n)&&n.phase==="approach",Ju=(n,e)=>n.phase==="runround"&&!ar(n)&&n.timer>=1.7&&n.electric+sr+Bi/2<=e,_p=[{code:"D",at:-67,route:!1,direction:1,offset:ti(.32),clear:n=>tl(n)&&bt(n).high<=-67},{code:"J3",at:jt-4,route:!1,direction:1,offset:ti(.3,.36),clear:n=>Ju(n,jt-4)||(tl(n)||Yu(n)||A_(n))&&bt(n).high<=jt-4},{code:"J",at:-3.9,route:!1,direction:1,offset:ti(.3,.36),clear:n=>Ju(n,-3.9)||(tl(n)||Yu(n))&&bt(n).high<=-3.9},{code:"T4",at:Od,route:!1,direction:-1,offset:ds,clear:n=>(ju(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&bt(n).low>=Od},{code:"T3",at:us,route:"three",direction:-1,offset:ds+.055,clear:n=>T_(n)&&bt(n).low>=us||(n.phase==="arrival"||n.phase==="departure"&&n.job!=="roundtrip")&&n.exchangeDone&&n.electric-Bi/2>=us},{code:"W",at:Xa,route:!0,direction:-1,offset:ti(.3,.45),clear:n=>pt(n)&&n.phase==="draw"&&bt(n).low>=Xa},{code:"S",at:-67,route:!1,direction:-1,offset:ds,clear:n=>ju(n)&&bt(n).low>=-67}];function R_(n){const e=Ye(n.at,n.route,-n.direction*n.offset);return{...e,yaw:e.yaw+(n.direction>0?Math.PI:0)}}function Ia(n="delivery"){const e=n==="collection"||n==="outbound",t=n==="inbound"||n==="roundtrip",i=n==="shed";return{job:n,returning:!1,service:0,serviceTime:0,booked:wo,warning:0,bays:0,s:n==="grain"?140:t?-49:i?In:e?86.5:28,car:n==="grain"?Af:t?Da+vo:i?v0:e?or:u0,tail:t?Da+vo+_t:Ii,paired:t,tailBrake:n==="outbound",electric:t?Da:xp,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:t,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flagControl:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!t,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function C_(n,e){const t={...Ia(n),...e};if(e.booked===void 0&&t.elapsed>wo&&(t.booked=wo+Math.ceil((t.elapsed-wo)/Us)*Us),e.electricCoupled===void 0&&Fi(t)&&(t.exchangeDone=Kt(t)&&t.timer>=21,t.electricCoupled=ut(t)?t.phase==="request"||t.phase==="arrival"&&!t.exchangeDone:t.phase==="done"||t.exchangeDone,(Kt(t)||ut(t)&&t.phase==="request")&&(t.handbrake=!t.electricCoupled)),e.shedDoors===void 0&&vt(t)&&(t.phase!=="cold"||t.battery)&&(t.shedDoors=1),e.worksGate===void 0&&yi(t)){const i=bt(t).low<Lr+.5&&bt(t).high>Lr-.5;(t.heldRoad&&t.phase!=="protect"||i)&&(t.worksGate=1)}return t}const Ut=n=>n.job==="oil",Lt=n=>n.job==="grain",ai=n=>Ui(n)||Lt(n),dd=n=>Lt(n)&&(n.phase==="hatch"||n.phase==="filling"||n.bays===2),ud=n=>bt(n).high<=nn-4,Zu=2.75,fd=.55,yp=16,Ua=11,pc=n=>n===0?Zu:-Zu,$a=n=>Math.abs(n.car+pc(n.bays)-Bo)<=fd;function bp(n){const e=n.phase==="filling"?n.timer:0,t=(i,r)=>Ie(Math.min(e-i,Ua-i-e)/r,0,1);return{lid:t(0,1),spout:t(1,1),flow:e>=2&&e<Ua-2,tonnes:yp*(n.bays+Ie((e-2)/(Ua-4),0,1))}}const xs=n=>Lt(n)?"H43":Ut(n)?"T21":"B17",pd=n=>Math.abs(n.car-Bn)<=Ms,Mp=n=>Ut(n)&&["pump","withdraw","transfer","done"].includes(n.phase),md=n=>Lt(n)&&!Vr(n)&&n.s>115||Ut(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),gd=18;function wp(n){const e=Ut(n)?n.phase==="done"?gd:n.phase==="transfer"?n.timer:0:0;return{time:e,hose:Ie(Math.min((e-1.5)/1.5,(16.5-e)/1.5),0,1),tonnes:Nh*Ie((e-3)/12,0,1)}}const vt=n=>n.job==="shed",Fi=n=>ut(n)||Ui(n),Kt=ld,Xn=n=>n.job==="roundtrip"&&n.returning,xi=n=>Xn(n)&&n.phase==="departure",vh=31,mc=n=>bt(n).low>=Xa+1&&bt(n).high<=yn-5.5,Vr=n=>ut(n)?["approach","draw","setting"].includes(n.phase):pt(n)&&(Xn(n)?["assemble","stow","withdraw","bypass"]:["assemble","stow","withdraw","dispatch","departure","done"]).includes(n.phase),cs=n=>pt(n)||ut(n)&&!yi(n),yi=n=>vt(n)?!1:pt(n)?!Vr(n):["shove","protect","spot","mill","withdraw","processing","done"].includes(n.phase)||md(n),Xs=n=>dd(n)&&yi(n)?"grain":Mp(n)?"oil":Vr(n)?"three":yi(n),xd=n=>Xn(n)&&["clearLoop","dispatch","runround","departure","done"].includes(n.phase)?"relief":Kt(n)||ut(n)&&n.phase==="request"||ai(n)&&n.phase==="done"?"main":Xs(n),_h=n=>n.paired?xd(n):!0,Un=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,qn=n=>n.phase==="fetch"?Math.abs(n.car+_t-n.tail)<1e-4:Sp(n),P_=n=>Math.abs(n.tail-Ii)<=2.4,vd=n=>n.phase==="mill"&&P_(n),gc=n=>Xn(n)?n.car-_t/2>=us&&n.tail+_t/2+Bi+sr<=rt-5.75:bt(n).low-(Bi-Mn)>=us&&bt(n).high<=rt-5.5-sr,nt=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,Ns=n=>Math.abs(n.s+Tn-n.car)<1e-4,Sp=n=>Math.abs(n.car+_t-_o)<1e-4,_d=n=>Math.abs(n.car-or)<=Ms,Uo=n=>!n.gateMotion&&(n.phase!=="request"||vt(n))&&(!vt(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["processing","bypass","runround","arrival","dispatch","departure","line","throw","filling","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),xc=n=>n.car-_t/2>=32&&bt(n).high<=rt-5.5,Ep=n=>bt(n).low>=In-9.17&&bt(n).high<=In+9.9,Oi=n=>pt(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,Fr=n=>n.heldRoad&&(Oi(n)?bt(n).high<=yn-5.5:n.phase==="spot"&&bt(n).low>=yn+5.5&&bt(n).high<=on-1),Qa=n=>bt(n).low>=Lr+.5,qs=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function No(n,e=!1){return n.gateMotion?null:vt(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&Ep(n)&&n.shedDoors===1?"closeShed":null:e&&n.phase==="returnGate"&&Qa(n)&&n.worksGate===0||n.phase==="protect"&&fn(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Oi(n)?Fr(n):qs(n)&&Qa(n))?"closeWorks":null}function k_(n){const e=vt(n),t=e?"shedDoors":"worksGate",i=n.gateMotion;n[t]=Ie(n[t]+i*kt/(e?2.6:2.25),0,1),!(n[t]>0&&n[t]<1)&&(n.gateMotion=0,!(i>0)&&(e?(n.phase="done",n.timer=0):Ut(n)?n.phase="line":ut(n)&&(n.phase="mill")))}const ec=n=>pt(n)||ut(n)?jt:0,yd=n=>bt(n).high<=ec(n)-4&&bt(n).low>=-67,bd=n=>bt(n).low>=0&&bt(n).high<=yn-5.5,Md=n=>Ut(n)?bt(n).high<=n.car-_t/2-10:vt(n)?Ep(n):pt(n)?yd(n):bt(n).high<=n.car-_t/2-3;function qt(n){switch(n.phase){case"clearI2":return nn-7-Dn(n);case"hatch":case"filling":return Bo-pc(n.bays)-Tn;case"stage":return x0;case"clearLoop":return 41;case"stow":return Xn(n)?26-Tn:Fh-Tn;case"request":case"approach":return n.car-Tn;case"returnGate":return yo+3;case"neck":case"draw":case"setting":if(Oi(n)){const e=yn-8-Dn(n);return n.phase==="neck"?Math.max(e,Xa+Mn/2+1):e}return Math.max(-59,ec(n)-10-Dn(n));case"protect":return pt(n)?yo+3:yn-13-Dn(n);case"shove":return yn-13-Dn(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(Ut(n)||n.paired)?yo+4:f0;case"assemble":return Ef;case"fetch":return n.tail-_t-Tn;case"mill":return Ii-_t-Tn;case"pump":return Bn-Tn;case"withdraw":return Ut(n)?Bn-27:vt(n)?In:pt(n)?jt-13:87;default:return n.s}}function Na(n){return n.phase==="clearI2"?-1:n.phase==="clearLoop"?n.s>qt(n)?-1:1:n.phase==="hatch"?n.s>qt(n)+fd?-1:1:vt(n)&&n.phase==="withdraw"?n.s<In?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>qt(n)+Ms?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&pt(n)?-1:1}function ns(n){return n.phase==="clearLoop"&&mc(n)||n.phase==="clearI2"&&ud(n)||n.phase==="hatch"&&$a(n)||Fr(n)||qs(n)&&Qa(n)||n.phase==="stage"&&xc(n)||n.phase==="stow"&&gc(n)||n.phase==="draw"&&!n.heldRoad&&yd(n)||n.phase==="shove"&&bd(n)||n.phase==="spot"&&!n.heldRoad&&_d(n)||n.phase==="pump"&&pd(n)||vd(n)||Un(n)&&qn(n)||n.phase==="withdraw"&&Md(n)}function $u(n){if(!nt(n)||n.parked||!n.running||n.air<1||n.gateMotion||vt(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="hatch"&&$a(n))n.phase="filling",n.timer=0,oi(n);else if(n.phase==="request"&&ut(n)||n.phase==="dispatch"){if(n.phase==="dispatch"&&Xn(n)){if(!mc(n))return!1;n.phase="runround",n.electric=bl(hd)}else n.phase=n.phase==="dispatch"?"departure":"arrival";n.timer=0}else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(fn(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&bt(n).high<=yn-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&yd(n))n.phase="setting",n.timer=0;else return!1;return!0}function Tp(n){return!nt(n)||!Uo(n)?!1:(n.dir*=-1,!0)}function wd(n,e){var t;return!Uo(n)||e>0&&((t=n.overrun)==null?void 0:t.direction)===n.dir?!1:(n.power=Ie(Math.round(e),0,5),n.power&&(n.brake=0),!0)}function oi(n,e=1){var t;n.brake=((t=n.overrun)==null?void 0:t.direction)===n.dir?1:Ie(e,0,1),n.brake&&(n.power=0)}function L_(n,e=!1){if(!nt(n)||n.gateMotion||n.overrun)return!1;const t=No(n,e),i=zi(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(Fr(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="clearI2"&&ud(n)||n.phase==="line"&&Ut(n)&&!n.heldRoad&&n.car+_t/2<on)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&Ns(n))n.coupled?(n.handbrake=!1,n.phase=Lt(n)?"clearI2":vt(n)?"stage":Ui(n)?"fetch":pt(n)?"returnGate":"draw"):n.coupled=!0;else if(vd(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&qn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&bd(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&xc(n)||n.phase==="stow"&&gc(n)||n.phase==="spot"&&_d(n)&&!Ut(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&pd(n)||n.phase==="assemble"&&Sp(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function yh(n){const e=Math.abs(n.s-qt(n));return Un(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:Ie(3+(e-6)*.61,3,Fd):Uo(n)?n.phase==="withdraw"&&!pt(n)&&!vt(n)?6:Ie(2.5+(e-4)*.55,2.5,Fd):0}function Ap(n,e=!1){const t=n.coupled?n.paired?2:1:0;return e?1.9+.58*t:1.35+.43*t}const Rp=n=>n.coupled?n.paired||n.bays>0?1.02:1.34:1.65;function D_(n){const e=n.brake*n.air-n.pressure,t=kt/Ap(n,e<0);n.pressure+=Ie(e,-t,t)}function bh(n){return Cp(Math.abs(n.v),Rp(n),n.pressure,Ap(n))}function Cp(n,e,t,i){const r=Math.min((1-t)*i,Math.sqrt((t*i)**2+2*i*n/e)-t*i),o=Math.max(0,n-e*(t*r+.5*r*r/i));return n*r-e*(t*r*r/2+r**3/(6*i))+o**2/(2*e)}function I_(n){return n.gateMotion||vt(n)&&!n.shedDoors||!nt(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")?!1:(oi(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function U_(n){if(!n.parked||!nt(n)||!vt(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=0);else return!1;return!0}function Fo(n){if(n.overrun||n.joined&&n.coupled)return null;if(n.phase==="approach"&&!n.coupled)return{name:xs(n),gap:qt(n)-n.s};if(n.phase==="clearLoop")return{name:"Track 4",gap:mc(n)?0:Math.abs(qt(n)-n.s)};if(n.phase==="withdraw"&&!n.coupled)return{name:vt(n)?"Shed":pt(n)?"J3":Ut(n)?"L":"W",gap:Md(n)?0:Math.abs(qt(n)-n.s)};if(!n.coupled)return null;const e=bt(n).high;return Un(n)?{name:n.phase==="fetch"?"G32":"T21",gap:qt(n)-n.s}:n.phase==="clearI2"?{name:"I2",gap:Math.max(0,e-nn+4)}:n.phase==="hatch"?{name:"M · "+(n.bays+1),gap:Math.max(0,Math.abs(n.s-qt(n))-fd)}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Ii)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-Bn)-Ms)}:Oi(n)?{name:"Road",gap:Math.max(0,e-yn+5.5)}:n.phase==="draw"?{name:ec(n)===jt?"J3":"J",gap:Math.max(0,e-ec(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,qt(n)-n.s)}:n.phase==="spot"?n.paired||Ut(n)?{name:"Gate",gap:Math.max(0,yo-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-or)-Ms)}:n.phase==="stow"?{name:"Track 3",gap:gc(n)?0:Math.abs(qt(n)-n.s)}:n.phase==="stage"?{name:"Track 4",gap:xc(n)?0:Math.abs(qt(n)-n.s)}:null}function Fa(n){if(!Un(n)){const t=Fo(n);return!t||t.gap<=1e-6?"stop":t.gap<=11+bh(n)?"slow":"approach"}const e=qt(n)-n.s;return qn(n)||e<=.35&&n.v>.15?"stop":e<=11?"slow":"approach"}function Sd(n){return n.signalling?n.flag:Fa(n)}function N_(n,e){if(!n.signalling||e!=="stop"&&(!Uo(n)||Un(n)&&qn(n)||n.phase==="approach"&&Ns(n)||n.overrun))return!1;if(e==="stop")oi(n);else if(Un(n)&&n.dir<0&&!Tp(n)||!wd(n,e==="slow"?1:4))return!1;return n.flagControl=!0,n.flag=e,!0}const ba=n=>n.electricCoupled;function zi(n){return!Kt(n)||n.phase==="runround"||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function F_(n){if(ar(n)){n.timer=0;return}if(n.phase==="runround"){E_(n);return}const e=n.phase==="arrival",t=xi(n),i=t?n.tail+vo:(e?Fh:n.car)-vo;if(zi(n)&&(n.timer=19),t&&n.exchangeDone&&n.timer>23&&n.electric<rt&&!fn(n,!0)&&(n.timer=23),n.timer<19){const r=e?Da:t?xh:xp,o=n.timer/19,a=t?o*o*(3-2*o):o<.75?o/.875:1-(1-o)**2/.4375;if((e||t)&&n.electric<92&&n.electric>84&&!fn(n,!0)){n.timer-=kt;return}n.electric=r+(i-r)*a}else if(n.timer<=23)n.electric=i;else if(e&&n.job==="roundtrip"){const r=Ie((n.timer-23)/16,0,1);n.electric=i+(hd-i)*r*r*(3-2*r)}else n.electric+=(t?1:-1)*Math.min(14,(n.timer-23)*1.44)*kt;(e?n.timer<=23:n.timer>23)&&(t?(n.tail=n.electric-vo,n.car=n.tail-_t):(n.car=n.electric+vo,n.tail=n.car+_t)),n.timer>23&&(t?n.car>256:e&&n.job==="roundtrip"?n.timer>=39:n.electric<-240)&&(n.phase=e?"approach":"done",n.timer=0)}function O_(n){const e=Mn/2,t=-68+e,i=yn-5.5-Dn(n)+1,r=rt-5.5+1-Dn(n)-(Vr(n)?sr:0),o=In-9.17+e,a=n.worksGate===1||n.gateMotion?p0-1:yo,s=(dd(n)?Ss:ws)-.4-Dn(n),h=n.car-Tn;switch(n.phase){case"request":return vt(n)?[o,h]:[n.s,n.s];case"returnGate":return[a,s];case"neck":return[t,s];case"protect":return pt(n)?[a,s]:[t,Lr-.5-Dn(n)];case"approach":return[vt(n)?o:pt(n)?a:t,h];case"draw":return[t,pt(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?s:i:r];case"clearLoop":case"shove":return[t,i];case"spot":return[n.heldRoad?t:a,ut(n)&&!n.paired?n.tail-_t-Tn:on-1-Dn(n)];case"stage":case"stow":return[t,r];case"clearI2":case"hatch":case"mill":return[a,s];case"assemble":return[t,Ef];case"fetch":return[a,qt(n)];case"pump":return[a,Bn+14.6-Dn(n)];case"withdraw":return[vt(n)?o:pt(n)?t:Ut(n)?on+e:a,h];default:return[n.s,n.s]}}function Qu(n,e,t){const i=Math.abs(e)*3.6;t||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function z_(n,e){const t=n.dir,i=t>0?bt(n).high:bt(n).low,r=l=>t*(l-i)>=-1e-8&&t*(e-n.s+i-l)>1e-8,o=yi(n)?!0:Xs(n);for(const l of _p)if(!(l.direction!==t||!r(l.at))&&!(l.at>0&&o!==l.route)&&!(l.code==="J"&&o==="three")&&!l.clear(n))return{at:l.at,reason:"Passed "+l.code+" at red",points:30,space:3.5};const a=yi(n),h=(a?yn:rt-(Vr(n)?sr:0))-t*5.5;if(r(h)&&(!a||!fn(n)))return{at:h,reason:"Entered an unprotected crossing",points:40,space:1};const c=Lr-t*.5;return a&&n.worksGate<1&&r(c)?{at:c,reason:"Hit the closed works gate",points:50,space:0}:null}function B_(n){if(n.phase!=="done"&&(n.phase!=="request"||vt(n))&&(n.elapsed+=kt),n.timer+=kt,w_(n),n.phase==="done")return;if(D_(n),Kt(n)){F_(n);return}if(n.phase==="processing"){n.door=Ie(Math.min(n.timer,vh-n.timer)*.55,0,1),n.timer>=vh&&(n.returning=!0,n.phase="approach",n.door=n.timer=0,n.exchangeDone=!1);return}if(n.phase==="bypass"&&n.timer>=2.2&&(n.phase="clearLoop"),n.phase==="clearLoop"&&nt(n)&&mc(n)&&!n.overrun){n.phase="dispatch",n.timer=0;return}ut(n)&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+kt)),n.gateMotion&&k_(n);const e=pt(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase=Lt(n)?"hatch":"pump"),n.phase==="filling"){n.timer>=Ua&&(n.bays++,n.phase=n.bays===2?"returnGate":"hatch",n.timer=0);return}if(n.phase==="transfer"){n.timer>=gd&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=ai(n)?"stow":e?"assemble":"shove"),n.phase==="protect"&&fn(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-kt),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+kt/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+kt*.46)),!n.overrun&&Md(n)&&nt(n))){n.phase=n.job==="roundtrip"?n.returning?"bypass":"processing":Ut(n)?"transfer":vt(n)?"shutdown":ai(n)?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flagControl&&n.flag!=="stop"&&Uo(n)&&!n.overrun){const u=n.flag==="slow"?2.35:12;Math.abs(n.v)*3.6>u+.13?oi(n,n.flag==="slow"?.78:.25):Math.abs(n.v)*3.6<u-.09?wd(n,n.flag==="slow"?1:4):(n.power=0,oi(n,0))}const t=n.coupled&&(n.paired||n.bays>0),i=Math.abs(n.v),r=n.power===1?.165/(1+i*2.1):.31*(n.power-1),o=Uo(n)&&n.power?r*(n.power===1?1:t?.53:n.coupled?.71:1):0,a=.049+.009*i+.008*i*i+n.pressure*Rp(n),s=Math.max(0,i+(o-a)*kt);n.v=s===0?0:s*n.dir;const[h,c]=O_(n),l=n.s+n.v*kt,d=n.v&&!n.overrun?z_(n,l):null;if(n.s=l,d){const u=d.at-(n.dir>0?Dn(n):-Mn/2);n.overrun={direction:n.dir,limit:u,space:d.space},n.incident=d.reason,n.violations++,n.penalty+=d.points,Qu(n,n.v,!1),oi(n)}if(n.overrun&&n.overrun.direction===n.dir){const u=Ie(n.overrun.limit+n.dir*n.overrun.space,h,c);(n.s-u)*n.dir>=0&&(n.s=u,n.v=0)}else if(n.s<h-1e-8||n.s>c+1e-8){const u=n.dir===1&&(n.phase==="approach"||Un(n)||n.phase==="withdraw");Qu(n,n.v,u),n.s=Ie(n.s,h,c),n.v=0,oi(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+Tn),n.paired&&(n.tail=n.car+_t),n.signalling&&(n.overrun||n.v===0&&n.brake===1||Un(n)&&qn(n))&&(n.flag="stop")}function ef(n,e,t,i){if((t.z-rt)*(i.z-rt)<0&&!fn(e))return null;const r=new B,o=.045,a=(u,f)=>{const m=Math.ceil(u.distanceTo(f)/.08);for(let x=1;x<=m;x++)if(!n.walkable(r.lerpVectors(u,f,x/m),e,o))return!1;return!0};if(!n.walkable(i,e))return null;if(a(t,i))return[i];const s=.42,c=[{p:t,key:0,distance:0,score:0}],l=new Map([[0,0]]),d=[-1,0,1].flatMap(u=>[-1,0,1].filter(f=>f||u).map(f=>({x:u,z:f,cost:Math.hypot(u,f)*s})));for(;c.length&&l.size<14e3;){let u=0;for(let m=1;m<c.length;m++)c[m].score<c[u].score&&(u=m);const f=c[u];if(c[u]=c[c.length-1],c.pop(),f.distance===l.get(f.key)){if(f.p.distanceTo(i)<s*1.5&&a(f.p,i)){const m=[i];for(let x=f;x.prev;x=x.prev)a(x.prev.p,m[0])||m.unshift(x.p);return m}for(const m of d){const x=f.key+m.x+1024*m.z,g=f.distance+m.cost;if((l.get(x)??1/0)<=g+1e-6)continue;const p=f.p.clone();p.x+=m.x*s,p.z+=m.z*s,!(!n.walkable(p,e,o)||!a(f.p,p))&&(l.set(x,g),c.push({p,key:x,distance:g,score:g+1.14*p.distanceTo(i),prev:f}))}}}return null}const Li=[-1,1],nl=n=>n==="engine"?Mn:n==="electric"?Bi:_t,rr=n=>n/2-.995,Fs=1.862,Pp=.573,kp=2.39,tc=1.609,Mh=.302,tf=(n,e)=>n.vehicle===e.vehicle&&n.side===e.side&&n.end===e.end,Xt=.752,nc=6,Lp=.18,So=.076,kr=[{start:0,side:-1,route:!0,name:"J"},{start:jt,side:1,route:"three",name:"J3"}],Di={...kr[0],name:"I1"},ls={start:0,side:1,route:"grainCurve",name:"I2"},Oo=Math.sqrt(4*sn*Xt),ki=n=>n?sn*Math.asin(Oo/(sn+Xt)):Oo;function Dp(n,e){if(e.name==="I2")return Lt(n)&&n.phase==="throw"?Ie(n.timer/1.6,0,1):Number(dd(n));if(e.name==="I1")return n.job==="oil"&&n.phase==="throw"?Ie(n.timer/1.6,0,1):Number(Mp(n));if(n.phase==="bypass"){const r=Ie((n.timer-.38)/1.42,0,1);return e.route==="three"?1-r:r}if(n.job==="roundtrip"&&n.returning&&["runround","departure","done"].includes(n.phase))return+(e.route===!0&&n.phase==="runround")*(1-Ie(n.timer/1.6,0,1));const t=n.phase==="setting",i=Ie((n.timer-.38)/1.42,0,1);return e.route==="three"?n.phase==="dispatch"||n.phase==="departure"||ai(n)&&n.phase==="done"?0:t?pt(n)?i:ut(n)?1-i:0:Number(Vr(n)):t?pt(n)?1-i:i:Number(yi(n))}function nf(n,e,t,i){const r=e?-n.side:n.side,o=Ye(n.start+t,e&&n.route,r*Xt),a=So*(.145+.855*Ie(t/3.6,0,1)),s=e?1-i:i,h=Ye(n.start+t,n.route,r*Xt).x,l=Math.max(0,(So+a)/2-Math.abs(h-r*Xt))+Lp*s*(1-t/nc)**2;return{x:o.x-r*l,z:o.z,width:a}}const Ip=-1.2,fo=1.45,rf=(n,e)=>n?sn*Math.asin((Oo+e)/(sn+Xt)):Oo+e,il=n=>sn-Math.sqrt((sn+Xt)**2-(Oo+n)**2);function G_(){const n=So/2,e=.144,t=c=>Math.sqrt((sn+Xt)**2-(sn-c)**2)-Oo,i=t(Xt-e),r=t(Xt+So),o=[Ip,i,0,.48,.94,fo],a=[-1,1].map(c=>{const l=d=>o.map(u=>{const f=il(u),m=c===1?Math.max(Xt,f+e):Math.min(f,Xt-e),x=Math.max(0,u-.94)*.22;return[m+c*x+d,u]});return[...l(-n),...l(n).reverse()]}),s=t(Xt-So+.018),h=[[Xt-n,s],[Xt-n,fo],[Xt+n,fo],[Xt+n,r]];for(const c of[.75,1.1,fo])h.push([il(c)-n,c]);for(const c of[fo,1.1,.75,r,s])h.push([il(c)+n,c]);return[...a,h]}const Ma=Math.PI,Wn=(n,e,t)=>new B(n,e,t);function Ed(n){if(n.gateMotion||n.overrun)return null;if(Kt(n))return zi(n);const e=No(n);return e||(n.phase==="line"||n.phase==="clearI2"&&ud(n)?"points":n.phase==="pump"&&pd(n)?n.handbrake?"split":"secure":Fr(n)?"reopen":n.phase==="fetch"&&qn(n)?n.paired?"releaseTail":"join":vd(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&gc(n)||n.phase==="stage"&&xc(n)?n.handbrake?"split":"secure":n.phase==="approach"&&Ns(n)?n.coupled?"release":"couple":n.phase==="shove"&&bd(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&qn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&_d(n)?n.handbrake?"split":"secure":null)}const so=.738,H_=1.12,V_=2.02,ln=n=>n*n*(3-2*n),Vt=(n,e,t,i)=>Wn(e,t,i).applyQuaternion(n.quaternion).add(n.position),Yt=1.84,rl=Wn(-8.7,Yt,8),hs=Wn(0,1,0),of=(n,e)=>new zr().setFromRotationMatrix(new Ct().lookAt(n,e,hs));function W_(n){const e=Math.abs(n.v);if(!e)return 0;const t=Xs(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=s=>{const h=Math.abs(i-s);if(h>4.6)return 0;const c=(h-2.93)/.41;return(1-2*c*c)*Math.exp(-c*c)};let a=o(jt)+o(jt+ki(t==="three"));return t==="three"?a+=o(qa-sr)+o(qa-sr-ki(!0)):a+=o(0)+o(ki(!!t)),(t===!0||t==="grain")&&yi(n)&&(a+=o(nn)+o(nn+ki(t==="grain"))),(t===!0||t==="oil"||t==="grain")&&(a+=o(on)+o(on+ki(t==="oil"))),r*.0015*Math.min(2,(e/4.2)**2)+a*.0032*Math.min(1.5,e/3)}class X_{constructor(e,t,i,r,o,a){ze(this,"seated",!1);ze(this,"outside",!1);ze(this,"pos",rl.clone());ze(this,"yaw",0);ze(this,"pitch",0);ze(this,"fov",65);ze(this,"isFlagman",!1);ze(this,"corner",{vehicle:"wagon",side:1,end:1});ze(this,"orbit",0);ze(this,"elevation",0);ze(this,"zoom",1);ze(this,"headX",so);ze(this,"stance",0);ze(this,"hold",0);ze(this,"centering",!1);ze(this,"inspect",!1);ze(this,"lift",0);ze(this,"points",!1);ze(this,"crossing",!1);ze(this,"buffers",!1);ze(this,"doorTravel",3);ze(this,"boarding",!1);ze(this,"path",[]);ze(this,"stage",0);ze(this,"from",rl.clone());ze(this,"rot",new zr);ze(this,"previousFov",65);ze(this,"age",0);ze(this,"facingRear",!1);this.camera=e,this.engine=t,this.wagon=i,this.tank=r,this.electric=a,ut(o)?(this.pos.set(2.54,Yt,-36),this.look(this.pos,Vt(this.engine,0,2.09,2.22))):vt(o)?(this.pos.set(-2.48,Yt,In+6.15),this.look(this.pos,Wn(-1.41,1.97,In+10.52)),this.fov=67):Lt(o)?(this.pos.set(-15.47,Yt,Ye(140).z+9),this.look(this.pos,Vt(this.engine,.53,2.14,2.32)),this.fov=65):pt(o)?(this.pos.set(-14.99,Yt,rt+22),this.look(this.pos,Vt(this.engine,.45,2.21,2.25)),this.fov=63):this.look(rl,Vt(this.engine,.25,1.948,1.9))}get stepCar(){return this[this.corner.vehicle]??this.wagon}stepPoint(e=this.corner,t=!1){const i=this[e.vehicle]??this.wagon;return Vt(i,e.side*(t?kp:Fs),Yt,e.end*rr(nl(e.vehicle)))}defaultStep(e){const t=!e.coupled&&(e.phase==="withdraw"||e.phase==="shutdown"||e.phase==="cold"||e.phase==="done"||e.phase==="transfer");return{vehicle:t?"engine":e.paired?"tank":"wagon",end:t?-1:1,side:this.corner.side}}ascendStep(e){const t=this.stepEye();this.inspect=!1,this.lift=0,this.enqueue(t,t.clone().add(Wn(-Math.sin(e),-.24,-Math.cos(e))),73,.49),this.pos.copy(this.stepPoint()),this.fov=67}nearestStep(e,t=1.06){var r;if(!nt(e)||this.busy||!this.isFlagman)return;let i;for(const o of["engine","wagon","tank","electric"])if((r=this[o])!=null&&r.visible&&!(o!=="engine"&&(Kt(e)&&!zi(e)||ut(e)&&e.phase==="request")))for(const a of Li)for(const s of Li){const h={vehicle:o,side:a,end:s},c=this.pos.distanceTo(this.stepPoint(h,!0));c<t&&this.walkable(this.stepPoint(h,!0),e)&&(i=h,t=c)}return i}stepEye(){const{vehicle:e,side:t,end:i}=this.corner;return Vt(this.stepCar,t*1.99,Pp+1.621,i*(rr(nl(e))+.192))}get doorOpen(){const e=this.doorTravel;return this.boarding?ln(Ie((e-.55)*2,0,1))*ln(Ie((2.34-e)*2.9,0,1)):ln(Ie(e*6,0,1))*ln(Ie((.97-e)*2.9,0,1))}restorePosition(e,t){this.pos.fromArray(e);const i=5.45;t&&this.pos.z>=qa&&this.pos.x>i&&(this.pos.x+=_n-i)}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(e,t){const i=new jn().setFromQuaternion(of(e,t),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(e,t,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:e,rotation:of(e,t),fov:i,time:r}),this.pos.copy(e),this.look(e,t),this.fov=i}side(e){return this.isFlagman?this.corner.side:ut(e)||yi(e)||Vr(e)?1:-1}workHere(e){if(e.phase==="returnGate"&&!e.overrun&&this.near("openWorks",e)){const t=No(e,!0);if(t)return t}return Ed(e)}destinationNow(e){const t=this.workHere(e);return!this.isFlagman&&e.phase==="returnGate"&&e.s>100&&this.pos.z>=this.destination("ladder",e).z-1.4?"ladder":this.nextStop(t??(this.isFlagman?"step":"ladder"),e)}nextStop(e,t){const i=this.pos.z;return pt(t)&&(t.phase==="draw"||t.phase==="neck")&&t.s<6&&(e==="closeWorks"&&i<18.8||e==="ladder"&&i>21.2)?"bend":fn(t)&&(e==="ladder"&&t.phase==="spot"&&i>rt-6.8&&this.destination("ladder",t).z<rt-7||e==="closeWorks"&&pt(t)&&i<rt-9.2)?"path":e}destination(e,t){if(e==="step")return this.stepPoint(this.nearestStep(t)??this.defaultStep(t),!0);if(e==="bend")return Wn(2.56,Yt,20);if(e==="path")return Wn(-15.66,Yt,rt-8);const i=this.side(t);if(e==="points")return Wn(-18+mo-.71,Yt,Ye(Lt(t)?nn:on).z-.42);if(e==="ladder")return Vt(this.engine,i*2.56,Yt,ni);if(e==="openShed"||e==="closeShed")return Wn(-2.36,Yt,In+9.16);if(e==="openWorks"||e==="closeWorks"){const c=pt(t)===(e==="openWorks");return Wn(-15.38,Yt,$n+(c?1:-1)*1.57)}if(e==="holdRoad"||e==="reopen"){const c=pt(t)!==(e==="reopen");return Wn(-15.54,Yt,ho(c)+(c?1:-1)*1.72)}if(e==="couple"&&xi(t)){const c=this.pos.x-this.tank.position.x;return Vt(this.tank,(Math.abs(c)<3.25&&Math.abs(c)>1.7?Math.sign(c):i)*2.48,Yt,6.2)}const r=e==="secureTail"||e==="releaseTail",o=r?this.tank:this.wagon,a=this.pos.clone().sub(o.position).applyAxisAngle(hs,-o.rotation.y).x,s=Math.abs(a)<3.25&&Math.abs(a)>1.7?Math.sign(a):i;if(r)return Vt(this.tank,s*2.48,Yt,-4.69);const h=e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69;return Vt(this.wagon,s*2.48,Yt,h)}distance(e,t){const i=this.destination(e,t);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(e,t){return!this.seated&&!this.busy&&this.distance(e,t)<(e==="ladder"?1.37:1.12)}face(e,t){this.outside=!1,this.inspect=!1;const i=this.destination(e,t);if(this.near(e,t)){if(e==="path"||e==="bend")return;e==="openShed"||e==="closeShed"?i.set(-2.49,1.43,In+10):e==="openWorks"||e==="closeWorks"?i.set(-14.65,1.32,$n):e==="holdRoad"||e==="reopen"?i.set(Aa,1.238,ho(pt(t)!==(e==="reopen"))):e==="points"?i.set(-18+mo,.85,Ye(Lt(t)?nn:on).z+1.05):e==="step"?i.copy(this.stepPoint(this.nearestStep(t)??this.defaultStep(t))).setY(1.15):e==="ladder"?i.copy(Vt(this.engine,this.side(t)*1.44,1.63,ni)):(this.inspect=e==="splitTail"||e==="join"||e==="split"||e==="couple",i.copy(Vt(e==="secureTail"||e==="releaseTail"||e==="couple"&&xi(t)?this.tank:this.wagon,this.side(t)*(this.inspect?0:1.55),1.04,e==="join"||e==="splitTail"||e==="couple"&&xi(t)?6.2:e==="couple"||e==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(hs,.32):this.pos,i)}operate(e){const t=this.workHere(e);return!!t&&!(this.isFlagman&&e.signalling)&&!this.external&&this.near(t,e)&&L_(e,t==="openWorks")}board(e,t=!1){if(!t&&(e.gateMotion||No(e)&&vt(e)||this.isFlagman||!this.near("ladder",e)||this.external||!nt(e)))return;const i=this.side(e),r=this.engine,o=(a,s,h=ni)=>Vt(r,a*i,s,h);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=so,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(e.phase)&&Na(e)===1,!t){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,Yt),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const a=Vt(r,so,3.49,3.087);this.enqueue(a,Vt(r,so,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?Ma:0,this.pitch=this.facingRear?-.084:-.243}canLeave(e){const t=this.destination("ladder",e);return nt(e)&&e.phase!=="transfer"&&e.phase!=="filling"&&e.phase!=="setting"&&Math.abs(t.z-rt)>5.66&&(Math.abs(t.x-Aa)>.58||Math.abs(t.z-ho(!0))>.48&&Math.abs(t.z-ho(!1))>.48)}leave(e){if(!this.seated||this.busy||!this.canLeave(e))return;const t=this.side(e),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,e,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,a,s=ni)=>Vt(i,o*t,a,s);(Math.abs(this.headX)>1.25||t*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=so,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",e),r(1.407,1.26),65,.637)}descendStep(){const e=this.pos.clone(),t=Vt(this.stepCar,0,1.04,this.corner.end*nl(this.corner.vehicle)/2);this.enqueue(e,t,67,.52),this.look(e.clone().addScaledVector(hs,.32),t)}shift(e,t=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.centering=e*this.stance<0,this.stance=e===0||this.centering?0:e*(t||this.stance*e>0?2:1),e===0&&(this.yaw=0,this.pitch=-.243)}viewSide(e){return this.rear?-e:e}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){this.outside=!1;const{side:e,end:t,vehicle:i}=this.corner,r=i==="engine"&&t<0;if(this.rear===r){this.yaw=r?e*.156:e*(Ma-.156),this.pitch=-.289;return}this.look(this.stepEye(),Vt(this.engine,e*1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:Ma,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(e,t){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=e*.006,this.elevation=Ie(this.elevation+t*.005,-1.11,1.11)):(this.yaw-=e*.0047,this.pitch=Ie(this.pitch-t*.0047,-1.34,1.29)))}update(e,t,i){this.doorTravel+=e;const r=this.camera,o=l=>Number(i.has(l)),a=o("ArrowRight")-o("ArrowLeft"),s=o("ArrowDown")-o("ArrowUp");(a||s)&&this.drag(a*375*e,s*315*e);let h=this.fov;if(this.busy){const l=this.path[0];this.stage+=e;const d=ln(Math.min(1,this.stage/l.time));r.position.lerpVectors(this.from,l.end,d),r.quaternion.slerpQuaternions(this.rot,l.rotation,d),h=this.previousFov*(1-d)+d*l.fov,d===1&&(this.stage=0,this.path.shift(),this.from.copy(l.end),this.rot.copy(l.rotation),this.previousFov=l.fov)}else if(this.isFlagman&&t.signalling&&!this.outside)r.position.copy(this.stepEye()),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),h=73;else if(this.buffers){const l=this.rear?1:-1,d=t.coupled&&this.rear,u=d?t.paired?this.tank:this.wagon:this.engine,f=Math.sign(this.headX)||1,m=l*(d?6.2:5.8);r.position.copy(Vt(u,f*2.11,2.38,m-l*.59)),r.lookAt(Vt(u,.24*f,.94,m+l*.32)),h=69}else if(this.points&&md(t)){const l=Ye(Lt(t)?nn:on),d=l.z+(this.crossing?ki(!1):0),u=l.x+(this.crossing?Lt(t)?.752:-.752:0);r.position.set(u+(this.crossing?0:1.56),3.5,d-(this.crossing?2.24:3.21)),r.lookAt(u,0,d+(this.crossing?0:1.38)),h=this.crossing?46:52}else if(this.crossing){const l=(cs(t)?jt:0)+ki(!1),d=cs(t)?.752:-.752;r.position.set(d,3.42,l-2.24),r.lookAt(d,0,l),h=46}else if(this.points){const l=cs(t)?jt:0;r.position.set(cs(t)?-1.52:1.52,3.1,l-3.07),r.lookAt(0,0,l+1.38),h=48}else if(this.outside&&ar(t)){const l=Hr(t),{x:d,z:u}=Ye(l.z,l.path),f=this.orbit-1.05,m=30*this.zoom;r.position.set(d+Math.sin(f)*m,13.5+this.elevation*6,u+Math.cos(f)*m),r.lookAt(d,1.8,u),h=48}else if(this.outside&&Kt(t)){const{x:l,z:d}=Ye(t.electric,Za(t)),u=this.zoom*25.5,f=ut(t)?1-ln(Ie((t.timer-21)/4,0,1)):ln(Ie((t.timer-16)/6,0,1)),m=Ie(d+f*(t.job==="roundtrip"&&t.returning?-4:4),-231,237),x=ln(Ie(Math.max((m-51)/31,(-m-22)/26),0,1)),g=this.orbit+(t.phase==="departure"?-.56+.26*x:-2.586-.26*x);r.position.set(l+Math.sin(g)*u,7.34+x*11+this.elevation*5,m+Math.cos(g)*u),r.lookAt(l,2.5,m),h=37+5*x}else if(this.outside&&ut(t)&&(t.phase==="processing"&&t.timer<16||t.phase==="mill"&&t.tail>=Ii-12||t.millTime>0&&t.millTime<15)){const l=this.orbit-.75,d=16*this.zoom,u=this.tank.position;r.position.set(u.x+Math.sin(l)*d,7.6+this.elevation*5,u.z+Math.cos(l)*d),r.lookAt(u.x+1.36,2.73,u.z),h=51}else if(this.outside&&Ut(t)&&(t.phase==="transfer"||t.phase==="done")){const l=Ye(Bn,"oil"),d=7.85*this.zoom;r.position.set(l.x+3+Math.sin(this.orbit+.31)*d,3.91+this.elevation*2.4,l.z-Math.cos(this.orbit+.31)*d),r.lookAt(l.x+2.88,1.87,l.z+.29),h=57}else if(this.outside&&(t.phase==="processing"||t.phase==="done"&&(t.job==="delivery"||ut(t)))){const l=Ye(t.car).z,d=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*d,3.754+this.elevation*2,l-Math.cos(this.orbit-.37)*d),r.lookAt(-20.834,2.545,l),h=64}else if(this.outside&&vt(t)&&this.engine.position.z<-69){const l=Ie(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*l,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+l*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),h=57}else if(this.outside){const l=(t.phase==="done"&&!ai(t)?this.wagon:this.engine).position.clone();t.phase==="done"&&!ai(t)&&l.lerp(this.tank.position,.5),t.coupled&&l.lerp(t.paired?this.tank.position:this.wagon.position,.48);const d=t.phase==="fetch"?ln(Ie((t.s-96)/29,0,1)):t.phase==="assemble"?ln(Ie((t.s+13)/28,0,1)):0;d&&l.lerp(this.tank.position,.44*d),l.y=1.77;const u=yi(t)?ln(Ie((l.z+26)/36,0,1)):0,f=ln(Ie((l.z-56)/30,0,1)),m=Lt(t)&&t.coupled?ln(Ie((t.car-nn-14)/41,0,1)):0;if(m){const y=this.wagon.position.clone();y.y=3.66,y.z+=Ie((Ye(Bo,"grain").z-y.z)*.48,-2.5,2.5),l.lerp(y,m)}const x=this.orbit-1.19-2.84*u+.61*f-.18*d-1.69*m,g=Ie(.356+.284*u+.352*f+.09*d+.32*Math.sin(u*Ma)-.482*m+this.elevation,.052,1.47),p=(t.phase==="done"?24:t.coupled?(t.paired?30:20.45)+u*5.2+f*2.6+7.5*d-15.35*m:15.81+u*3.5)*this.zoom*Math.max(1,1.49/r.aspect),v=p*Math.cos(g);r.position.set(l.x+v*Math.sin(x),l.y+p*Math.sin(g),l.z+v*Math.cos(x)),r.lookAt(l),h=51}else if(this.seated){const l=this.viewSide(o("KeyD")-o("KeyA"));this.hold=l&&!this.centering?this.hold+e:0,this.hold>.42&&(this.stance=l*2);const d=this.stance===0?so:Math.sign(this.stance)*(Math.abs(this.stance)===1?H_:V_);this.headX+=Ie((d-this.headX)*(1-Math.exp(-12*e)),-e*5.4,e*5.4);const u=ln(Ie((Math.abs(this.headX)-.8)/.5,0,1)),f=ln(Ie((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Vt(this.engine,this.headX,3.49-f*.29+W_(t),3.087+u*.29)),r.rotation.set(this.pitch-f*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),h+=f*8}else{const l=o("KeyW")-o("KeyS"),d=o("KeyD")-o("KeyA");if((l||d)&&!t.gateMotion){this.inspect=!1,this.age+=e;const u=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,f=Wn(d,0,-l).applyAxisAngle(hs,this.yaw).normalize().multiplyScalar(e*u),m=Math.max(1,Math.ceil(f.length()/.14));for(let x=0;x<m;x++)for(const g of["x","z"]){const p=this.pos.clone();p[g]+=f[g]/m,this.walkable(p,t)&&(this.pos[g]=p[g])}this.pos.y=Yt+.032*Math.sin(this.age*12)}this.lift+=Ie((this.inspect?1:0)-this.lift,-e*4,e*4),r.position.copy(this.pos),r.position.y+=ln(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const c=Math.min(99,h*Math.max(1,(h<40?1.62:1.41)/r.aspect));Math.abs(c-r.fov)>.004&&(r.fov=c,r.updateProjectionMatrix())}walkable(e,t,i=0){if(Math.abs(e.z-rt)<4.74&&(!fn(t)||Math.abs(e.x+18)>3.64)||e.x>_n+3.65||e.x<(e.z>122?-39.5:-22.42)||e.z>253||Math.abs(e.z-$n-.06)<.6&&e.x<-3.7&&(Math.abs(e.x+18)>3.05||t.worksGate<1)||Math.abs(e.z-In-10.63)<.36&&Math.abs(e.x)<5&&(Math.abs(e.x)>2.74||t.shedDoors<1)||e.z<-95.4||e.z<-73.5&&Math.abs(e.x)>3.02&&Math.abs(e.x)<3.91||e.z<-11.8&&e.x<-10.25||e.z>82&&e.z<122&&e.x<-20.64||e.z>80&&e.x>-14.36&&e.x<-6.67&&e.z<162||e.z>180&&(e.x<-38.7||e.x>-33.29&&e.x<-20.72)||e.z>209&&e.z<245&&e.x<-10.19&&e.x>-24)return!1;for(const r of[!1,!0])if(Math.abs(e.x-Aa)<.57&&Math.abs(e.z-ho(r))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(r=>{if(!r||!r.visible)return!1;const o=e.x-r.position.x,a=e.z-r.position.z,s=Math.cos(r.rotation.y),h=Math.sin(r.rotation.y);return Math.abs(o*s-a*h)<2.04+i&&Math.abs(a*s+o*h)<i+(r===this.electric?7.56:r===this.engine?6.08:6.46)})}}function vs(n){if(!nt(n)||n.overrun)return null;const e=Ed(n);return Oi(n)&&Fr(n)||e&&!No(n)&&e!=="holdRoad"&&e!=="reopen"?e:null}const wh=n=>!!Fo(n),q_={approach:"Approach",slow:"Slow",stop:"Stop"};class sf{constructor(e,t){ze(this,"moved",!1);ze(this,"manual",!1);ze(this,"auto",!1);ze(this,"deployed",!0);ze(this,"working",0);ze(this,"walking",!1);ze(this,"initialized",!1);ze(this,"returning",!1);ze(this,"climb",0);ze(this,"facing",0);ze(this,"chosen",!1);ze(this,"crossing");ze(this,"path",[]);ze(this,"walkingTo");ze(this,"retry",0);ze(this,"blocked",!1);this.person=e,e.fov=67,e.isFlagman=!0,t&&this.init(t)}get changingSide(){return!!this.crossing}watch(e,t){const i=this.person.corner.side,r=e.signalling?this.person.yaw:i*((e.v||e.dir)>0?Math.PI-.14:.07),o=Math.atan2(Math.sin(r-this.facing),Math.cos(r-this.facing));this.facing+=Math.sign(o)*Math.min(Math.abs(o),t*6.5)}init(e){if(this.initialized)return;const t=this.person;this.initialized=!0,this.watch(e,1),ut(e)&&["request","arrival"].includes(e.phase)?t.pos.set(_n+2.48,Yt,Ye(Fh,"main").z-5):e.coupled&&!e.joined&&e.phase!=="approach"?(this.deployed=!1,t.corner=t.defaultStep(e),this.climb=1,t.pos.copy(t.stepPoint())):t.pos.copy(t.destination("couple",e)),t.yaw=Math.PI/2}showingFlag(e){return this.deployed?e.phase==="approach"&&!!Fo(e)&&!this.occupied&&!this.walking&&this.person.near("couple",e):wh(e)||e.signalling&&e.flagControl}forgetPath(){this.walkingTo=void 0,this.path=[],this.retry=0}walkTo(e,t,i){const r=this.person;if(r.pos.distanceTo(t)<.04)return!0;(!this.walkingTo||t.distanceTo(this.walkingTo)>.04)&&(this.walkingTo=t,this.path=ef(r,e,r.pos,t)??[],this.retry=1);const o=this.path[0];if(!o)return this.retry-=i,this.retry<=0&&this.forgetPath(),(this.auto||this.crossing)&&(this.blocked=!0,this.auto=!1,this.crossing=void 0),this.returning=!1,!1;const a=o.clone().sub(r.pos),s=a.length();r.yaw=Math.atan2(-a.x,-a.z);const h=r.pos.clone().addScaledVector(a.normalize(),Math.min(i*2.35,s));return r.walkable(h,e)?(r.pos.copy(h),this.walking=!0,s<=i*2.35+1e-4&&this.path.shift(),!1):(this.forgetPath(),!1)}get occupied(){return this.manual||this.auto}view(e,t){return t.signalling||this.manual?this.person:e}swap(e){this.init(e);const t=this.person;this.moved=!0;const i=!(this.manual||e.signalling);return this.auto=!1,this.working=0,this.walking=!1,this.forgetPath(),i&&(this.crossing=void 0),e.flagControl=!1,i&&!this.deployed&&(t.yaw=this.facing,t.pitch=-.25,t.outside=!1,e.flag=e.brake||!e.v&&!e.power?"stop":Sd(e)),this.manual=i&&this.deployed,e.signalling=i&&!this.deployed,this.returning=!!this.crossing||!i&&this.needsStep(e),!0}clearsDeparture(e){var r;const t=zi(e);if(t!=="split"&&t!=="release"||this.deployed&&!this.climb&&!this.changingSide)return!0;const i=((r=this.crossing)==null?void 0:r.vehicle)??this.person.corner.vehicle;return i==="engine"||t==="split"&&i!=="electric"}canLand(e){const t=this.person;return nt(e)&&!t.busy&&(!Kt(e)||!!zi(e)||t.stepCar===t.engine)&&t.walkable(t.stepPoint(t.corner,!0),e)}stepDown(e){if(this.init(e),!e.signalling||this.deployed||!this.canLand(e))return!1;const t=this.person;return e.signalling=e.flagControl=!1,this.deployed=this.manual=!0,this.chosen=!1,this.climb=0,t.pos.copy(t.stepPoint(t.corner,!0)),t.outside=!1,t.descendStep(),!0}board(e){const t=this.person,i=t.nearestStep(e);return!this.manual||!i||this.changingSide||this.climb>0||t.outside?!1:(t.corner=i,this.chosen=!0,this.deployed=this.manual=!1,this.climb=1,this.watch(e,1),t.ascendStep(this.facing),e.signalling=!0,e.flagControl=!1,e.flag="stop",!0)}changeSide(e){this.init(e);const t=this.person;if(!nt(e)||this.auto||this.changingSide||t.busy||e.gateMotion||Kt(e)&&!zi(e))return!1;const i=this.deployed?t.nearestStep(e)??t.defaultStep(e):t.corner,r={...i,side:i.side===1?-1:1},o=this.deployed?t.pos:t.stepPoint(i,!0),a=t.stepPoint(r,!0);if(!this.deployed&&!this.canLand(e))return!1;const s=ef(t,e,o,a);return s?(this.walkingTo=a,this.path=s,this.crossing=r,this.chosen||(this.chosen=this.deployed),this.moved=!0,this.manual||(this.manual=e.signalling),e.signalling=e.flagControl=!1,this.deployed=this.returning=!0,t.outside=!1,!0):!1}assign(e){return this.init(e),!vs(e)||this.auto||this.changingSide||this.person.busy||!this.deployed&&!this.canLand(e)?!1:(this.manual=e.signalling=e.flagControl=!1,this.moved=!0,this.deployed=this.auto=!0,this.working=0,this.chosen=!1,this.forgetPath(),!0)}needsStep(e){return!this.deployed||this.occupied||this.person.busy||e.gateMotion||!nt(e)?!1:e.phase==="withdraw"?!ai(e):e.phase==="returnGate"?!0:e.coupled&&!Ed(e)&&!e.joined&&e.phase!=="approach"}update(e,t){this.walking=!1,this.init(e);const i=this.person;if(this.returning=!1,i.busy)return!1;if(!this.deployed){i.pos.copy(i.stepPoint()),this.watch(e,t);const s=e.phase==="withdraw"&&i.corner.vehicle!=="engine"||e.phase==="processing"&&!this.chosen||ut(e)&&e.phase==="spot"&&!e.paired&&i.corner.vehicle==="tank";if(e.signalling||!nt(e)||!s&&(this.chosen||!e.coupled||tf(i.corner,i.defaultStep(e))))return!1;this.deployed=!0,this.chosen=!1,this.forgetPath()}const r=!!this.crossing||this.needsStep(e),o=this.crossing??i.defaultStep(e),a=r&&tf(o,i.corner)&&!this.walkingTo;if(this.climb>0&&(!a||this.climb===1))return this.climb=Math.max(0,this.climb-t*2),i.pos.lerpVectors(i.stepPoint(i.corner,!0),i.stepPoint(),this.climb),i.yaw=i.stepCar.rotation.y+i.corner.side*Math.PI/2,this.returning=r,!1;if(this.auto){if(e.gateMotion)return!1;const s=vs(e);if(!s)return this.auto=!1,!1;const h=i.nextStop(s,e);if(!this.walkTo(e,i.destination(h,e),t)||s!==h||(i.face(s,e),this.working+=t,this.working<1.32))return!1;this.working=0;const c=i.operate(e);return this.auto=c&&(!!vs(e)||!!e.gateMotion),this.returning=c&&this.needsStep(e),c}if(r){this.returning=!0;const s=i.stepPoint(o,!0);(this.climb>0||this.walkTo(e,s,t))&&(i.corner=o,this.forgetPath(),this.climb=Math.min(1,this.climb+t*2),i.pos.lerpVectors(s,i.stepPoint(),this.climb),this.climb===1&&(this.watch(e,1),this.returning=this.deployed=!1,this.crossing=void 0,this.manual&&(this.manual=!1,e.signalling=!0,e.flag="stop",i.yaw=this.facing,i.pitch=-.25)))}else!this.manual&&(e.phase==="approach"&&!e.coupled||e.phase==="processing"||e.phase==="withdraw"&&ai(e))&&this.walkTo(e,i.destination("couple",e),t)&&(i.yaw=i.wagon.rotation.y);return!1}save(){const e=this.person;return{corner:e.corner,chosen:this.chosen,crossing:this.crossing,working:this.working,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch}}restore(e){var t;!e||((t=e.pos)==null?void 0:t.length)!==3||![...e.pos,e.yaw,e.pitch].every(Number.isFinite)||e.climb===void 0&&!e.manual&&!e.auto||(this.initialized=!0,Number.isFinite(e.facing)&&(this.facing=e.facing),this.moved=!0,this.person.corner=e.corner??{vehicle:e.tailStep?"tank":"wagon",side:1,end:1},this.chosen=!!e.chosen,this.crossing=e.crossing,this.working=e.working??0,this.climb=e.climb??0,this.returning=!!e.returning,this.person.restorePosition(e.pos,!e.corner),this.person.yaw=e.yaw,this.person.pitch=e.pitch,this.manual=!!e.manual,this.auto=!!e.auto,this.deployed=!!e.deployed)}}function K_(n,e){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(e*3.7),y:-.305,tilt:-.38};const t=e*3.95;return{x:.38+.238*Math.cos(t),y:.238*Math.sin(t),tilt:0}}const Sh=`# Yard rulebook

Edition 10 · Orders 07–14 and open shifts. These rules apply only to the game. The last two sections cover custom yards.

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

Track takes two clicks on one row. Draw from an existing end to extend it. Rows are 18 m apart. Choose Switch, direction and side, then click a track. The curve runs 59 m to the adjacent row. It connects to an existing straight there or adds a siding. Use a second connection to make a loop. Road takes two clicks. Crossing a straight creates a road control. Gate adds a separate manual gate across a clear straight. Gates start closed.

Choose Industry or Platform and click the track at the loading point. Use Select to drag a site, gate or vehicle. In Tasks, place one diesel and any wagons. Touching buffers start coupled. Select a vehicle to set its load, work and destination. A shared group ID requires exactly those wagons in one cut, in any order. With no goals, shunt freely.

## Open shifts

O shows the order. Each wagon has its own list of operations. Work different wagons in any sequence. Use W and S for power, [ and ] for 20% brake steps and Space for full brake. Stop with power off and at least 50% brake before changing direction with X or working equipment. The arrow beside X shows travel on the plan.

In Four hoppers, stop road traffic at R3 before moving. Press T to take the flagman, E to climb down and Q to face the yellow R3 cabinet. Hold W to walk past the hoppers, then press E at the cabinet. Check for a green lamp. T returns you to the driver. The flagman stays where you left them. You can also choose R3 · Hold road while aboard.

T switches crew members at any time. Each keeps their own location. At rest, E climbs down and sets full brake. Walk with WASD, hold Shift to run, drag or use arrows to look. The plan shows the active walker in yellow. Route buttons and plan symbols mark controls while on foot. Q faces the marker. E operates the nearby fitting shown in the action bar.

As driver, board at either cab ladder. As flagman, board any corner step. Use E, or G if there is another action nearby. Power requires a driver aboard, handbrakes released on the diesel consist and the other person clear of its path.

While aboard, use the crew panel or click the plan to set points, change gates and hold road traffic. A bar means straight. A diagonal arrow and green curve mean diverging. An occupied switch stays locked. One control sets both ends of a crossover. A red crossing lamp means stop. Hold road turns it green. Open road restores road traffic after the last vehicle clears. Use either gate post to open or close a gate. Clear the gate before closing it. A road control never moves a gate.

Select a vehicle and a loading point or track position, then Send flagman. You can also pick a vehicle and click a site or spot on the plan. Use Buffer contact to watch the leading end or Clear to watch the rear at a switch. Wait for the flagman to board. Circles mean approach, a low sweep means slow and a raised flag means stop. Check route means the target cannot be reached on the current alignment. Check the nearer limit too. You drive and brake.

C changes view. F looks back. U sends the flagman to the opposite step at rest. A flagman on foot needs to board a step before receiving a new assignment. M toggles the plan. Tab toggles the crew panel. Esc pauses.

Bring buffers together at up to 3 km/h. On foot, press B at a yellow handwheel to apply or release a wagon brake. B at the ladder or in the cab operates the diesel handbrake. Secure at least one wagon in each cut you leave behind. Press E at the joint to uncouple or couple. J selects the joint when a step is also in reach. After coupling, release any handbrakes on the moving cut.

Aboard, click the scissors at a joint to split or press J to couple. These shortcuts secure a detached cut or release the brakes of the cut you collect. Hard contact costs two points per started km/h above 3. Hitting a track limit costs 30 points and entering an unprotected crossing costs 40.

Stop within 1.25 m of a loading point and press R. The elevator fills hoppers. The warehouse handles boxcars, the crane handles timber wagons and the oil depot handles tank wagons. Each transfer takes six seconds. Finish stopped with every required load, destination and group in place, goal wagons detached from the diesel and roads open.
`;function Up(n,e){const t=new gi,i=new gi,r=new uc([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([d,u])=>new Te(d,u))),o=new Hs(r,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),a=new wn({color:1256242}),s=new wn({color:16763441}),h=new St(o,a);h.scale.set(1.23,1.11,.85),h.position.y=-.048,i.add(h,new St(o,[s,a]));const c=new St(new id(.349,.392,32),s);c.rotation.x=-Math.PI/2,c.position.y=.028,t.add(i,c),n.add(t);const l=window.matchMedia("(prefers-reduced-motion: reduce)");return function(u,f=0){t.visible=!!u,u&&(t.position.set(u.x,0,u.z),i.position.y=f+.474+(l.matches?0:.119*Math.sin(performance.now()*.004)),i.rotation.y=Math.atan2(e.position.x-u.x,e.position.z-u.z))}}const ve=Math.PI,Td=B,he=3421760,Ce=2106669,Re=9016217,tr=12503496,He=16759067,Je=16772552,xt=14103842,af=15087392,Ht=2376792,j_=1190965,zt=1271901,Y_=new Vo({side:Gi}),ol=new Map;function is(n,e){return ol.has(n)||ol.set(n,e()),ol.get(n)}const Eh=new Wi,J_=new Td(0,1,0),Zi=new Zt,sl=new Td,de=(n,e,t)=>new Td(n,e,t);class lr extends gi{constructor(){super(...arguments);ze(this,"batches",new Map)}push(t,i){let r=this.batches.get(t.uuid);r||this.batches.set(t.uuid,r={geom:t,transforms:[],colors:[]}),Zi.updateMatrix(),r.transforms.push(...Zi.matrix.elements),r.colors.push(i)}part(t,i,r,o,a,s=1,h=1,c=1,l=0,d=0,u=0){Zi.position.set(r,o,a),Zi.scale.set(s,h,c),Zi.rotation.set(l,d,u,"YXZ"),this.push(t,i)}box(t,i,r,o,a,s,h,c=0,l=0,d=0){this.part(Eh,t,i,r,o,a,s,h,c,l,d)}cyl(t,i,r,o,a,s,h="y",c=12,l=1){const d=is("c"+c+":"+l,()=>{const u=new Ur(l,1,1,c,1).toNonIndexed();return u.computeVertexNormals(),u});this.part(d,t,i,r,o,a,s,a,h==="z"?ve/2:0,0,h==="x"?ve/2:0)}stone(t,i,r,o,a,s,h,c=0,l=0){this.part(is("f"+c,()=>{const d=new nd(1,c);return d.computeVertexNormals(),d}),t,i,r,o,a,s,h,0,l)}line(t,i,r,o,a=0){sl.subVectors(r,i);const s=sl.length();s<1e-4||(Zi.position.lerpVectors(i,r,.5),Zi.scale.set(o,s,a||o),Zi.quaternion.setFromUnitVectors(J_,sl.normalize()),this.push(a?Eh:is("rail",()=>new Ur(1,1,1,8)),t))}torus(t,i,r,o,a,s,h="z"){this.part(is("t"+a+":"+s,()=>new rd(a,s,6,20)),t,i,r,o,1,1,1,h==="y"?ve/2:0,h==="x"?ve/2:0)}profile(t,i,r,o,a,s,h=0,c=0){const l="profile"+JSON.stringify(i)+s+":"+h,d=is(l,()=>{const u=new uc(i.map(([f,m])=>new Te(f,m)));return new Hs(u,{depth:s,bevelEnabled:!!h,bevelThickness:h,bevelSize:h,bevelSegments:1}).translate(0,0,-s/2)});this.part(d,t,r,o,a,1,1,1,0,c)}finish(t=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const a=new Zh(i,Y_,o.length);a.instanceMatrix.array.set(r),o.forEach((s,h)=>a.setColorAt(h,Z_.setHex(s))),a.castShadow=t,a.receiveShadow=!0,this.add(a)}return this.batches.clear(),this}}const Z_=new lt;function ye(n,e=0,t=0,i=0){const r=new lr;return r.position.set(e,t,i),n.add(r),r}function al(n,e,t,i,r,o,a,s,h=0){const c=new St(Eh,typeof e=="number"?new Vo({color:e}):e);return c.position.set(t,i,r),c.scale.set(o,a,s),c.rotation.y=h,n.add(c),c}function Xo(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new $m(i);return r.colorSpace=Ln,r.anisotropy=4,r}const $_=new Vs(1,1);function qo(n,e,t,i,r,o,a,s=0,h=!1){const c={map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},l=new St($_,h?new Vo(c):new wn(c));return l.position.set(t,i,r),l.scale.set(o,a,1),l.rotation.y=s,l.receiveShadow=!0,n.add(l),l}const cl=new Map;function Mt(n,e,t,i,r,o,a,s=0,h="#123640",c="#fff4dd"){const l=[e,h,c,o/a].join("|"),d=Math.min(512,Math.round(128*o/a));return cl.has(l)||cl.set(l,Xo(d,128,u=>{h&&(u.fillStyle=h,u.fillRect(0,0,d,128)),u.fillStyle=c,u.textAlign="center",u.textBaseline="middle",u.font="bold 88px Helvetica, Arial, sans-serif",u.fillText(e,d/2,69,d*.916)})),qo(n,cl.get(l),t,i,r,o,a,s,!0)}function Vi(n,e,t,i,r,o,a,s="#fff6e8",h="#241912"){for(const c of[-1,1]){n.box(he,t+c*(o+.02)/2,i,r,.02,a+.04,.2),n.box(he,t,i+c*(a+.02)/2,r,o,.02,.2);const l=Mt(n,e,t,i,r+c*.1,o,a,c===1?0:ve,s,h);l.material.transparent=!1,l.material.depthWrite=!0,l.material.polygonOffset=!1}}let Q_;const ey=()=>Q_??(Q_=Xo(128,128,n=>{const e=n.createRadialGradient(64,64,1,64,64,64);e.addColorStop(0,"rgba(29,20,26,.79)"),e.addColorStop(.55,"rgba(35,23,33,.5)"),e.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function Os(n,e,t,i,r,o,a=1){const s=qo(n,ey(),e,t,i,r,o);return s.rotation.x=-ve/2,s.material.opacity=a,s}let ll=783;const De=()=>(ll=Math.imul(1664525,ll)+1013904223>>>0,ll/4294967296),zn=n=>n[Math.floor(De()*n.length)];function Np(n,e,t,i,r=!1){const o=ye(n,e,t,i),a=2309476,s=r?16740886:a;if(r)for(const h of[-1,1])o.box(Je,.145,1.188,h*.136,.024,.469,.048);return o.box(s,0,1.097,0,.295,.668,.421),o.box(r?Je:he,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?a:He,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?a:He,.027,1.685,0,.208,.039),o}function Fn(n,e,t,i,r=!1){const o=Np(n,e,t,i,r),a=2309476;for(const s of[-1,1])o.box(Ce,.046,.083,s*.128,.309,.169,.151),o.box(a,0,.474,s*.122,.212,.693,.182,0,0,s*.068),o.box(Je,0,.296,s*.121,.221,.047,.191),o.box(a,-.024,1.131,s*.258,.159,.431,.145,0,0,-.128),o.box(a,.09,.864,s*.257,.35,.15,.14,0,0,-.4),o.box(He,.263,.82,s*.253,.138,.143,.128);return o.finish()}function ty(n){const e=ye(n),t=[],i=[],r=[],o=1334162,a=16758312,s=1455180;for(const h of[-1,1]){const c=ye(e,0,0,h*8.8);c.box(he,0,.91,0,2.52,.65,16.95);for(const l of[-6,6]){c.box(Ce,0,.58,l,2.21,.64,3.2);for(const d of[-1,1]){const u=ye(c,0,.442,l+d);for(const f of[-1,1])u.cyl(Re,f*.757,0,0,.44,.15,"x",16),u.cyl(he,f*1.094,0,0,.331,.16,"x"),u.box(Re,f*1.181,0,0,.031,.083,.329);r.push(u.finish(!1))}}c.box(o,0,1.33,0,2.95,.62,17.12),c.box(Je,0,2.67,0,2.96,2.23,17.08),c.box(xt,0,1.76,0,2.974,.146,17.13),c.box(s,0,2.83,0,2.982,1.09,17.12),c.box(Re,0,3.87,0,2.88,.25,17.13),c.box(he,0,4.09,0,2.23,.21,5.46);for(let l=-6;l<=6;l++)c.box(Re,0,4.2,l*.355,2.29,.052,.116);c.box(Ce,0,2.36,-h*8.567,2.324,2.72,.415),c.box(a,0,2.36,h*8.572,2.914,2.38,.123),c.box(s,0,2.902,h*8.655,2.808,1.265,.083),c.box(Ce,0,1.01,h*8.688,1.011,.31,.21),Mt(c,"GÖMÖRI",0,3.42,h*8.711,1.496,.256,h>0?0:ve,"#142131","#ffce4f");for(const l of[-1,1]){c.box(Ht,l*.668,2.82,h*8.71,1.205,.854,.04),c.cyl(h>0?Je:xt,l*1.045,1.862,h*8.676,.165,.099,"z");for(const d of[-7.77,-6.52,-3.22,-1.61,0,1.61,3.22,6.52,7.77])c.box(d===1.61||d===-3.22?6718357:Ht,l*1.499,2.84,d,.027,.885,Math.abs(d)>4?1.12:1.48),c.box(Ce,l*1.517,3.02,d,.015,.039,Math.abs(d)>4?1.12:1.48);Mt(c,"2",l*1.5,2.034,-3.53,.31,.334,l*ve/2,"#145b92");for(const d of[-4.91,4.91]){c.box(Ce,l*1.511,2.39,d,.055,2.493,1.586);const u=ye(c,l*1.489,1.207,d);u.box(Re,l*.727,-.414,0,1.464,.096,1.602,0,0,-l*.46);for(let f=0;f<4;f++)u.box(f%2?he:a,l*(.173+f*.354),-.16-f*.163,0,.369,.061,1.59);i.push({tread:u.finish(),side:l});for(const f of[-1,1]){const m=ye(c,l*1.553,0,d);m.box(xt,0,2.389,0,.068,2.425,.734),m.box(Ht,l*.039,2.827,0,.02,.89,.55),m.box(a,l*.065,1.989,f*-.185,.036,.078,.176),t.push({door:m.finish(),side:l,dir:f,z:d})}}}if(h<0){for(const l of[-1,1]){const d=l*.52;c.line(xt,de(d,4.23,1),de(d,5.081,-.57),.067),c.line(xt,de(d,5.081,-.57),de(d,5.697,1.31),.055)}c.box(Ce,0,5.71,1.31,2.1,.106,.221)}c.finish()}return e.finish(),h=>{const c=Hr(h);if(e.visible=!!c,!c)return;e.position.set(c.sign>0?Kn:vn,0,c.z),e.rotation.y=c.sign>0?0:ve;const l=Ie(Math.min(h.serviceTime-Cr,Cr+cd-h.serviceTime)*1.4,0,1);for(const{door:d,side:u,dir:f,z:m}of t)d.position.z=m+f*(.385+(u>0?.699*l:0));for(const{tread:d,side:u}of i)d.visible=u>0&&l>0,d.scale.x=l;for(const d of r)d.rotation.x=c.sign*c.z/.442}}function ny(n){const e=ye(n,(Kn+vn)/2,0,19);e.box(11181708,0,.006,0,4.59,.69,71),e.box(14338998,0,.372,0,4.67,.11,71);for(const t of[-1,1]){e.box(16762966,t*1.949,.438,0,.115,.018,70.88);for(let i=-34;i<=34;i+=2)e.box(Je,t*2.332,.263,i,.042,.279,1.86);e.box(3369840,t*.92,4.426,0,2.018,.128,30,0,0,t*.157),e.box(1524568,t*1.91,4.502,0,.075,.285,30.12);for(const i of[-12,0,12])e.line(zt,de(0,3.079,i),de(t*1.833,4.371,i),.104),e.box(16777197,t*1.17,4.237,i+2,.15,.067,2.574);for(const i of[-27,27])e.box(he,t*.88,3.045,i,1.841,.101,.094),Vi(e,t>0?"1":"2",t*1.19,2.555,i,.687,.699,"#134677","#fff7d4");Mt(e,"GÖMÖRI",t*.078,2.34,0,4.36,.752,t*ve/2,"#154879")}for(const t of[-27,-12,0,12,27])e.box(zt,0,2.328,t,.124,3.881,.174),e.box(Ce,0,.64,t,.292,.429,.331),Math.abs(t)>20&&e.box(Je,0,4.184,t,.359,.234,1.216);for(const t of[-8,8]){e.box(12740653,0,.949,t,.94,.112,3.461),e.box(12277284,0,1.15,t,.105,.631,3.461);for(const i of[-1,1])e.box(he,0,.637,t+i*1.263,.67,.48,.077)}for(const[t,i]of[[-1,6],[1.06,11],[-.88,-14],[.55,-20],[.98,-12.6]])Fn(e,t,.425,i).rotation.y=t<0?ve:0;e.finish()}function Fp(n,e){n.background=new lt(10476287),n.fog=new Jh(12641535,.005),n.add(new I1(14741247,16763582,1.39));const t=new F1(16773333,3.77);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-12e-5,t.shadow.normalBias=.023,n.add(t,t.target),e.shadowMap.enabled=!0,e.shadowMap.type=Pf;const i=new St(new Ws(385,32,18),new Hi({side:bn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=ye(i);for(let o=0;o<28;o++){const a=De()*ve*2,s=23+De()*67,h=Math.cos(a)*224,c=Math.sin(a)*224;for(let l=0;l<13;l++){const d=l/13-.5,u=4+De()*9*(1-Math.abs(d)*1.82);r.stone(16776181,h+d*Math.sin(a)*58,s+u*.57,c-d*Math.cos(a)*58,u*1.39,u*.89,u,1,l)}}return r.finish(!1),(o,a)=>{i.position.set(o,0,a);const s=Math.round(o*2)/2,h=Math.round(a*2)/2;t.position.set(s-49,68,h-42),t.target.position.set(s,0,h)}}class Th{constructor(){ze(this,"p",[]);ze(this,"colors",[])}add(e,t,i,r,o=1){const a=new lt(r);this.p.push(...e.toArray(),...t.toArray(),...i.toArray()),this.colors.push(...a.toArray(),...a.toArray(),...a.multiplyScalar(o).toArray())}build(e,t){const i=new Sn;i.setAttribute("position",new Et(this.p,3)),i.setAttribute("color",new Et(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:ui},o=new St(i,t?new Vo(r):new wn(r));o.receiveShadow=t,e.add(o)}}const Ad=[7840039,6327317,9023525,10008351,4487457,3372832];function tn(n,e,t,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,e,i*.24,t,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,e,i*.484,t,o*.927,i*.291,o*.958,1);const a=r?10:8;for(let s=0;s<a;s++){const h=s/a,c=s*2.39,l=r?(.9-.37*h)*o:o*(h<.64?.71:.82),d=i*(r?.289+h*.663:.515+h*.293),u=r?.41*o:o*(1-h*.86);if(n.stone(zn(s<3?[4284707,3626786,5270818]:Ad),e+u*Math.sin(c),d,t+u*Math.cos(c),l,l*(r?2.31:1.035),l,1,c),i>8&&e>-34&&e<33){const f=c+.788;n.stone(s<3?5669153:[7970849,10141218,8760856,11386661][s%4],e+u*Math.sin(c)+l*.812*Math.sin(f),d+l*.31,t+u*Math.cos(c)+l*.846*Math.cos(f),l*.55,l*(r?1.34:.741),l*.533,0,c)}}}function dn(n,e,t,i){for(let r=-1;r<=1;r++)n.stone(zn(Ad),e+De()*.35,i*.305,t+r*i*.48,i*.64,i*(.58+De()*.29),i*.66,1,De()*ve)}function iy(n){const e=new Th;for(let r=0;r<2;r++){const o=[];for(let a=0;a<4;a++){const s=[];for(let h=0;h<132;h++){const c=h*ve/66,l=108+r*69+a*24+De()*12,d=a===0?-6:a*(4+r*1.9+Math.sin(c*5+r)*1.74+Math.cos(9*c)*1.16)+De()*6;s.push(de(Math.cos(c)*l,d,Math.sin(c)*l+38+Math.max(0,Math.sin(c))**4*145-Math.max(0,-Math.sin(c))**6*163))}s.push(s[0]),o.push(s)}for(let a=0;a<3;a++)for(let s=0;s<132;s++){const[h,c,l,d]=[o[a][s],o[a+1][s],o[a+1][s+1],o[a][s+1]],u=r?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];e.add(h,c,l,zn(u)),e.add(h,d,l,zn(u))}}e.build(n,!1);const t=ye(n);t.box(9546298,0,-.522,30,479,.5,650);for(let r=0;r<300;r++){const o=De()*2*ve,a=88+De()*18,s=a*Math.sin(o);t.stone(zn(Ad),s>-10&&s<34?s<5?-11:35:Math.cos(o)>0&&s<-24?Math.min(-48,s):s,3,a*Math.cos(o)*1.72+33+Math.max(0,Math.cos(o))**4*98,3+De()*3,4+De()*8,6,1,r)}t.finish(!1);for(let r=-75;r<155;r+=25){const o=ye(n);for(let a=0;a<7;a++){const s=r+De()*25;Math.abs(s-rt)>7&&tn(o,35+De()*8,s,7+De()*10,a%2===0),Math.abs(s-rt)>6&&tn(o,-50-De()*10,s,7+De()*11,a%2===1)}for(let a=0;a<3;a++){const s=r+a*8.1+2;s<55&&tn(o,-28-De()*4,s,10+De()*9,!0),(s<3||s>49&&Math.abs(s-rt)>7)&&tn(o,31+De()*7,s,7+De()*9,!0),s>44&&s<141&&Math.abs(s-rt)>7&&Math.abs(s-89)>10&&Math.abs(s-119)>11&&tn(o,s<60?-26.55:-6.55,s,8+De()*5,!0),s<-6&&tn(o,-23-De()*7,s,8+De()*8,a%2===0)}for(let a=0;a<13;a++){const s=r+De()*25;(s>38||s<0)&&dn(o,29.2,s,.83+De()),(s<4||s>37&&s<58)&&dn(o,-25,s,1.05+De()),s>36&&Math.abs(s-rt)>6&&dn(o,-4.35,s,.65+De()*.68)}o.finish()}const i=ye(n);for(let r=0;r<15;r++){const o=181+r*5.2;tn(i,33+De()*6,o,9+De()*8,r%2===0),dn(i,29.2,o,1.2+De())}for(let r=0;r<6;r++)dn(i,-8.7,172+r*2.1,1.26);for(let r=0;r<4;r++)tn(i,-25,161+4.68*r,9+r*1.81,!0);i.finish();for(let r=-55;r<248;r+=18){const o=new Th;for(let a=0;a<2900;a++){const s=r+De()*18,h=s>0&&a%2===0,c=(De()>.5?1:-1)*(1.63+De()**1.65*5.76),{x:l,z:d}=Ye(s,h&&s>nn?"grain":h,c);if(s>149&&(l<-15&&d<197||l<-9.24&&d>203||l<-6&&d<167||l<-1.7&&d>241||l<-4&&Math.abs(l-Ye(d+5.1,"grain").x)<2.2||s>191&&l>-1.8)||Math.abs(l)<1.68||d>jt&&Math.abs(l-Ye(d+Math.min(.62,(d-jt)*.021),"three").x)<1.8||Math.abs(l-_n)<1.78||Math.abs(l-Kn)<1.73||l<-6.3&&Math.abs(d-rt)<5.4||l<-19.8&&d>80||d>77.95&&d<102.14&&Math.abs(l+15.384)<.91||l<-5.8&&d>2&&d<24||!h&&s>0&&Math.abs(l-Ye(s+s/65*3).x)<1.86)continue;const u=(.102+De()**2*.389)*Math.min(1,Math.abs(c)-1.25);Op(o,l,d,u,a%15===0)}o.build(n,!0)}}function Op(n,e,t,i,r){const o=zn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let a=0;a<4;a++){const s=De()*ve*2,h=i*(.58+De()*.73),c=e+a*.067-.115,l=t+De()*.12;n.add(de(c-.044,-.278,l),de(c+.051,-.274,l-.033),de(c+.134*Math.sin(s),h-.273,l+.13*Math.cos(s)),o,1.68)}if(r){const a=i-.28;n.add(de(e-.016,-.27,t),de(e+.016,-.27,t),de(e,a,t),6058788),n.add(de(e-.082,a+.036,t),de(e+.075,a+.063,t),de(e,a-.024,t+.051),zn([16758042,16767555,16770448,14765856]))}}function ry(n){const e=Np(n,0,-.051,0,!0),t=2309476,i=.34,r=1.3,o=[-1,1].map(a=>{const s=ye(e,0,.8,a*.12);s.box(t,0,-.34,0,.213,.734,.176),s.box(Je,0,-.51,0,.216,.046,.182),s.box(Ce,.045,-.72,0,.309,.163,.154),s.finish();const h=ye(e,0,r,a*.245);h.box(t,i/2,0,0,i+.085,.157,.151),h.finish();const c=ye(h,i);return c.line(t,de(0,0,0),de(i,0,-a*.117),.136),c.box(He,i,0,-a*.117,.149,.147,.14),c.finish(),{side:a,leg:s,arm:h,elbow:c}});return e.finish(),(a,s)=>{const h=Math.min(s,gd-s,3),c=Ie(h/1.5,0,1),l=Math.sin((h<1.5?2:4)*ve*h/1.5),d=Ie((h-.9)/.6,0,1),u=ve-.93,f=.496;e.position.x=ri.lerp(4.99,a.x-f*Math.cos(u),c),e.position.z=ri.lerp(2.346,a.z+f*Math.sin(u),c),e.rotation.y=ve-.93*d;const m=a.y-e.position.y-r,x=Math.acos(Ie(Math.hypot(f,m)/(2*i),0,1));for(const{side:g,leg:p,arm:v,elbow:y}of o)p.rotation.z=g*l*.34,v.rotation.z=ri.lerp(-1.62-g*l*.24,Math.atan2(m,f)-x,d),y.rotation.z=ri.lerp(1.04,2*x,d)}}function oy(n){const e=Ye(Bn,"oil"),t=ye(n,e.x,0,e.z),i=1474161;t.box(11972e3,8.6,-.224,0,13.6,.332,33),t.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let d=-8;d<=8;d++)t.box(9799540,8.6,-.057,d*2,13.6,.01,.022);for(let d=0;d<19;d++)t.box(10130824,14.88,.74,d*2-19,.23,2.09,1.959),t.box(11445399,14.88,1.723,d*2-19,.332,.15,2);t.cyl(zt,7.62,1.017,0,.16,18.6,"z");for(let d=-1;d<=1;d++){const u=d*8.83;t.cyl(9471094,11.13,.27,u,3.51,.68,"y",24),t.cyl(16773072,11.13,6.11,u,3.23,11,"y",24),t.cyl(i,11.13,8.61,u,3.254,1.729,"y",24);for(const f of[1.38,3.57,6.32,11.54])t.torus(12433060,11.13,f,u,3.248,.04,"y");t.cyl(Re,11.13,12,u,3.27,.84,"y",24,.191),t.cyl(he,11.13,12.51,u,.61,.184);for(const f of[12.13,12.64])t.torus(He,11.13,f,u,3.123,.038,"y");for(let f=0;f<14;f++)t.cyl(He,11.13+Math.cos(f*ve/7)*3.123,12.14,u+Math.sin(f*ve/7)*3.123,.036,1.08);Mt(t,"L 0"+(d+2),7.836,8.617,u,1.835,.934,-ve/2,"#126256"),t.cyl(zt,8.075,1.017,u,.128,.97,"x"),t.cyl(He,7.967,1.017,u,.221,.09,"x");for(const f of[-1,1])t.cyl(Re,11.13+f*.353,6.329,u-3.424,.047,12.72);for(let f=0;f<33;f++)t.cyl(Re,11.13,f*.374+.34,u-3.424,.032,.71,"x")}for(const d of[-4.24,4.24]){t.box(i,6.8,2.777,d,.199,5.74,.229),t.box(i,4.64,5.48,d,5.136,.227,.229),t.line(i,de(6.8,3.175,d),de(4.72,5.486,d),.16,.16);for(let u=0;u<8;u++)t.box(u%2?Ce:He,6.8,.127+u*.208,d,.224,.209,.247);t.box(Re,4.048,5.279,d,1.505,.12,.32),t.box(Je,4.048,5.21,d,1.475,.053,.293)}t.box(3114872,4.77,5.74,0,5.93,.28,9.8),t.box(zt,4.77,5.508,-4.858,5.918,.963,.13),Mt(t,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,ve,"#125549"),t.box(zt,1.85,5.47,0,.146,.833,9.873),Mt(t,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-ve/2,"#125549"),t.box(9209986,5.49,.198,1,3.15,.534,1.695),t.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let d=0;d<8;d++)t.cyl(3233408,5.27+.126*d,.934,1,.468,.048,"x",12);t.cyl(zt,6.87,1.017,1,.131,1.535,"x"),t.cyl(Re,4.384,1.179,1,.187,.914,"x"),t.cyl(He,3.918,1.179,1,.249,.095,"x"),t.cyl(he,4.67,1.56,1,.055,.728),t.torus(xt,4.67,1.936,1,.206,.032,"y"),t.box(he,5.73,.84,-1.495,.126,1.838,.12),t.box(Re,5.73,1.437,-1.495,.669,.848,.429),t.box(Ht,5.73,1.574,-1.725,.516,.232,.06);for(const d of[-.14,.14])t.cyl(d<0?xt:zt,5.73+d,1.292,-1.737,.069,.104,"z");const r=ye(t,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),t.box(he,-ti(.52),.682,0,.099,1.84,.105),Vi(t,"L",-ti(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const d of[-1.2,1.2])t.box(He,2.567,-.09,d,1.611,.036,.144);t.box(11227951,-8,3.65,29,37,7.83,12),t.box(4547957,-8,7.79,29,38,.351,13.54);for(let d=-3;d<=3;d++){t.box(Ht,d*5-8,4.4,22.93,4.316,3.89,.172);for(let u=-3;u<=3;u++)t.box(Re,d*5-8+.61*u,4.4,22.817,.071,3.92,.089);t.box(Re,d*5-8,4.4,22.812,4.423,.083,.091)}for(let d=0;d<22;d++){const u=-72+4.19*d;d%2===0&&tn(t,-9.89,u,10+Math.sin(d)*3,!0),dn(t,-7.84,u,1.859)}t.box(he,3.829,.475,2.186,.078,1.071,.086),t.box(Re,3.829,.019,2.186,.283,.1,.242),t.cyl(He,3.809,1.08,2.186,.143,.168,"x");const o=ry(t);Fn(t,5.332,-.053,-2.2).rotation.y=-1.141,t.finish();const a=Array.from({length:18},(d,u)=>{const f=new St(new Ur(.084,.084,1,9),new Vo({color:u%5===0?12749880:2961972}));return t.add(f),f}),s=de(0,1,0),h=ye(t);h.cyl(Re,0,0,0,.136,.224,"x"),h.finish();let c=-1,l=0;return d=>{const{time:u,hose:f,tonnes:m}=wp(d);if(u===c&&(!u||d.car===l))return;c=u,l=d.car,r.scale.x=Math.max(.01,m/Nh);const x=u>0?d.car-Bn:0,g=de(3.889,1.179,1),p=de(3.618-1.868*f,1.08+.335*f,2.186+f*(x-1.186));h.position.copy(p),o(p,u);const v=g.clone().lerp(p,.5);v.y=-.42+.623*f,v.x-=.47*(1-f);const _=new tp(g,v,p).getPoints(a.length);a.forEach((L,T)=>{const k=_[T],D=_[T+1];L.position.lerpVectors(k,D,.5),L.scale.y=k.distanceTo(D)+.018,L.quaternion.setFromUnitVectors(s,D.clone().sub(k).normalize())})}}const ic=de(0,1,0),vr=.34;function cf(n,e){const t=ye(n),i=ye(n),r=ye(n);t.name=e+" shoulder",i.name=e+" elbow",r.name=e+" glove",t.box(2373972,0,vr/2,0,.165,vr+.057,.162),t.box(Je,0,.215,0,.171,.054,.168),i.box(2373972,0,vr/2,0,.149,vr+.064,.153),r.box(He,0,0,0,.154,.145,.148),t.finish(),i.finish(),r.finish();const o=de(0,0,0);return(a,s,h)=>{o.subVectors(s,a);const c=Math.min(o.length(),2*vr);return o.normalize(),r.position.copy(a).addScaledVector(o,c),h.addScaledVector(o,-o.dot(h)).normalize(),i.position.copy(a).addScaledVector(o,c/2).addScaledVector(h,Math.sqrt(Math.max(0,vr*vr-c*c/4))),t.position.copy(a),t.quaternion.setFromUnitVectors(ic,o.subVectors(i.position,a).normalize()),i.quaternion.setFromUnitVectors(ic,o.subVectors(r.position,i.position).normalize()),r.position}}function Ah(n,e=!0){const t=ye(n),i=2373972,r=[-1,1].map(d=>{const u=ye(t,d*.102,.819,0);return u.box(i,0,-.34,0,.176,.731,.227),u.box(Je,0,-.511,0,.18,.049,.23),u.box(Ce,0,-.735,-.041,.173,.16,.318),u.finish()}),o=ye(t,0,.826,0);if(o.box(i,0,.112,0,.427,.364,.298),o.box(e?16738321:i,0,.309,0,.455,.553,.326),o.box(Je,0,.181,0,.461,.061,.337),e)for(const d of[-.139,.139])o.box(Je,d,.389,0,.048,.407,.337);o.cyl(13337922,0,.645,0,.085,.186);const a=ye(o,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const d of[-.068,.068])a.box(Ce,d,.15,-.136,.028,.032,.023);a.cyl(e?i:He,0,.271,0,.177,.154,"y",10,.78),a.cyl(e?i:He,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const s=cf(t,"Grip"),h=cf(t,"Flag"),c=ye(t);c.cyl(he,0,.273,0,.02,.865);const l=new St(new Wi(.475,.461,.03),new wn({color:16764185}));l.position.set(.238,.464,0),c.add(l);for(const d of[.66,.268])c.box(2106674,.238,d,0,.478,.038,.041);return c.finish(),c.scale.setScalar(.78),o.rotation.order="YXZ",o.finish(),t.finish(),d=>{const{pos:u,visible:f,sign:m,elapsed:x,side:g,end:p,climb:v,yaw:y,facing:_,walking:L,working:T,watch:k}=d;if(t.visible=f,!f)return;c.visible=!!m,o.position.x=v*.08;const D=L?Math.sin(x*9):0;t.position.copy(u).setY(-.128+(Pp+.128)*v);const w=M=>de(M,.49,0).applyQuaternion(o.quaternion).add(o.position);if(a.rotation.x=k?-.2:T?-.42:0,v||c.visible){const M=v?-Math.cos(_)*p:-p,R=M<0?-1:1,I=ri.smoothstep(Math.abs(M),0,.98),K=R*I;t.scale.set(g,1,p),t.rotation.y=y,o.rotation.set(0,ve/2+1.42*K,0),a.rotation.y=.155*K,r.forEach((O,Z)=>{O.position.set((Z?1:-1)*.079*K,.819,(Z?-1:1)*(.112-I*.039)),O.rotation.set(v<1&&Z===1?-.45*Math.sin(v*ve):0,ve/2+1.19*K,0,"YXZ")});const J=1.42*I,j=de(Math.sin(J),0,R*Math.cos(J)),$=de(-Math.cos(J),0,R*Math.sin(J)),ce=v?de(tc-Fs-(1-v)*.52,1.14+(1-v)*.41,Mh*K):de(-.3,.693,.09*R),te=w(R*.246),ge=O=>de(-.36,-1,O*R*.8);s(te,ce,ge(-1));const xe=m?K_(m,x):{x:.15,y:-.625,tilt:0},W=w(-R*.246),_e=ri.smoothstep(I,0,.87),fe=c.visible?.37:.14,ke=xe.y,Ee=de(0,1.316+ke,0).addScaledVector(j,.319+xe.x*.49).addScaledVector($,fe),F=j.clone().multiplyScalar(.19).addScaledVector(ic,-fe).addScaledVector($,ke);_e<1&&(Ee.lerp(de(0,ce.y,0).addScaledVector($,Fs-tc+(1-v)*.52),1-_e),F.lerp(ge(1),1-_e)),c.position.copy(h(W,Ee,F)),c.scale.x=.78*(.06+.94*_e),c.rotation.set(0,-.54*K,xe.tilt*.32*I,"YXZ")}else{t.scale.set(1,1,1),t.rotation.y=y,a.rotation.y=0,o.rotation.set(T?-.41:0,0,0),r.forEach((R,I)=>{R.position.set(I?.102:-.102,.819,0),R.rotation.set((I?-1:1)*D*.49,0,0)});const M=T?.57+Math.sin(T*11)*.043:0;for(const R of[-1,1]){const I=w(R*.248),K=de(R*.306,.692+.05*D**2+M*.53,-.06-R*D*.235-M);(R>0?s:h)(I,K,de(R*.43,-.5,1))}}}}function sy(n){const e=Ah(n),t=ye(n),i=Fn(t,0,-.84,0,!1);return(r,o,a,s)=>{const h=o.person.stepCar,c=r.signalling||o.manual;if(t.visible=!!s&&(a||c),s&&t.visible)if(s.seated){const x=r.signalling||o.manual&&wh(r)?1:ri.smoothstep(Math.abs(s.headX),1.12,2),g=c?o.person.corner.side:Math.sign(s.headX);t.position.set(g*(.664+.44*x),2.481+.136*x,3.255+.115*x).applyQuaternion(s.engine.quaternion).add(s.engine.position),t.rotation.set(0,s.engine.rotation.y,-g*.884*x,"YXZ"),i.rotation.y=r.dir>0||r.signalling?-ve/2:ve/2}else t.position.copy(s.pos),t.position.y=.712,t.rotation.set(0,s.yaw,0),i.rotation.y=ve/2;const l=!o.deployed,d=o.person,u=l?1:o.climb,f=u?d.corner.side:Math.sign(d.pos.clone().sub(d.wagon.position).applyAxisAngle(ic,-d.wagon.rotation.y).x)||d.corner.side,m=o.showingFlag(r)?Sd(r):void 0;e({pos:l?d.stepPoint():d.pos,visible:a||!c,sign:m,elapsed:r.elapsed,side:f,end:d.corner.end,climb:u,yaw:u?h.rotation.y:m?d.wagon.rotation.y:d.yaw,facing:o.facing,walking:o.walking,working:o.working,watch:l&&wh(r)})}}function ay(n){const e=ye(n,0,0,In),t=10765609,i=14923654,r=3557976;e.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const h of[-1,1]){e.box(12564130,h*2.34,-.12,0,2.32,.164,20.6),e.box(He,h*1.99,-.031,0,.061,.008,20.6),e.box(7616289,h*3.195,2.83,0,.338,5.99,20.7),e.box(t,h*3.199,2.801,10.25,.365,5.89,.31),e.box(Re,h*3.087,2.62,10.624,.276,5.29,.24),e.box(i,h*3.065,2.592,10.422,.19,5.415,.167);for(let c=0;c<6;c++){const l=c*4-10;if(e.box(i,h*3.2,2.895,l,.331,5.97,.39),e.box(6903629,h*3.162,.418,l,.44,1.005,.5),c!==5){e.box(1455426,h*3.287,3.283,l+2,.168,2.838,2.97);for(let d=-1;d<=1;d++)for(let u=-1;u<=1;u++)e.box(9682120,h*3.152,3.283+.92*u,l+2+.944*d,.06,.858,.879);e.box(i,h*3.12,1.833,l+2,.299,.119,3.19),e.box(Re,h*2.284,5.54,l+2,.36,.185,2.4),e.box(16774353,h*2.284,5.419,l+2,.273,.074,2.28)}}for(let c=0;c<5;c++)e.box(c%2?Ce:He,h*3.027,.16+c*.278,10.526,.217,.275,.123);e.box(r,h*1.89,6.531,0,4.04,.22,21.9,0,0,-h*.393),e.box(Re,h*1.89,6.534,10.976,4.04,.295,.086,0,0,-h*.393);for(const c of[-10,-6,-2,2,6,10])h===1&&e.box(he,0,5.843,c,6.98,.19,.173),e.line(he,de(h*3.22,5.841,c),de(0,7.18,c),.138,.119),e.line(he,de(h*2.17,5.83,c),de(0,7.06,c),.092,.086)}for(const h of[-1,1])e.profile(t,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,h*10.24,.333),e.box(1650489,0,5.196,10.478*h,5,.18,.216);e.box(t,0,2.81,-10.25,6.704,5.825,.324),Mt(e,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Mt(e,"D",0,3.55,-10.004,1.541,.711),e.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const h of[-1,1]){e.box(he,h*.752,.477,-9.62,.149,1.089,.451),e.box(Je,h*.842,1.013,-9.228,.57,.321,.035);for(const c of[-6.8,-4.1,3.2]){h===1&&e.box(zt,2.977,.634,c,.211,1.302,1.874),h===1&&e.box(11302983,2.977,1.32,c,.251,.105,1.974);for(let l=0;l<4;l++)e.box(Re,2.865,.312+l*.232,c+h*.431,.092,.045,.214)}}e.cyl(he,0,5.196,9.895,.065,5.94,"x"),e.cyl(He,-2.92,5.196,9.895,.245,.136,"x"),e.box(he,-2.942,3.1,10.116,.272,4.26,.09);for(const h of[-1,1])e.cyl(Re,-2.925+.085*h,3.118,9.87,.018,4.1);e.torus(He,-2.925,1.04,9.87,.085,.023);const o=ye(e,-2.876,1.54,9.87);o.cyl(He,0,0,0,.056,.424);for(const h of[-1,1])o.cyl(Ce,0,h*.19,0,.065,.042);o.finish();const a=new sd(16770222,32,13);a.position.set(-1,5.11,2),e.add(a),e.finish();const s=[-1,1].map(h=>{const c=ye(e,0,0,10.725);c.box(zt,0,2.59,0,3.06,5.23,.158);for(let l=0;l<9;l++)c.box(2380871,0,.34+.554*l,0,3.06,.036,.194);for(const l of[.148,2.6,5.067])c.box(he,0,l,0,3.065,.084,.221);c.box(Ce,-h*1.304,1.427,0,.106,.452,.263);for(const l of[-1,1])c.box(9289674,l*.496,3.682,0,.93,.954,.214);return c.finish()});return h=>{const c=h.shedDoors;o.position.y=1.54-.29*Math.sin(c*Math.PI*6)**2,s.forEach((l,d)=>{const u=d?1:-1;l.rotation.y=u*c*Math.PI/2,l.position.set(u*(3.063-1.53*Math.cos(l.rotation.y)),0,10.725+1.53*Math.sin(c*Math.PI/2))})}}const lf=2383954,cy=3569512;function hl(n,e,t,i,r=!1){const o=Xo(384,384,s=>{s.translate(192,192),s.fillStyle="#171e23",s.beginPath(),s.arc(0,0,192,0,ve*2),s.fill(),s.strokeStyle="#fef9df",s.lineWidth=3,s.fillStyle="#fff9ee",s.textAlign="center",s.textBaseline="middle",s.font="bold 36px Arial";for(let h=0;h<=40;h++){const c=(h/40-.5)*ve*1.52,l=Math.sin(c),d=-Math.cos(c),u=h%5?164:152;s.beginPath(),s.moveTo(l*u,d*u),s.lineTo(l*180,d*180),s.stroke(),h%10===0&&s.fillText(String(h/(r?2:5)),l*123,d*123)}s.font="22px Arial",s.fillStyle="#ffdeb9",s.fillText(r?"km/h":"bar",0,72)});n.cyl(Ce,e,t,.014,i*1.144,.052,"z",32),n.torus(Re,e,t,.043,i*1.037,.006),qo(n,o,e,t,.048,2*i,2*i);const a=ye(n,e,t,.052);return a.box(Je,0,.338*i,0,.054*i,1.11*i,.003),a.cyl(6839376,0,0,.006,i*.127,.012,"z"),a.finish(!1)}function zp(n){const e=new Map;function t(v,y,_,L,T,k,D,w){const M=new St(new Wi(k,D,w),new wn({visible:!1}));M.position.set(_,L,T),v.add(M),e.set(M,y)}n.box(he,-.731,2.511,1.639,.104,.625,.108),n.cyl(he,-.731,2.673,1.765,.047,.352,"z");const i=ye(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let v=0;v<3;v++)i.box(15504922,0,0,0,.02,.46,.019,0,0,v*ve/3);i.cyl(tr,0,0,0,.049,.058,"z"),i.cyl(Ce,0,.203,.051,.021,.14,"z"),i.finish(),t(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=ye(n,.603,2.554,1.958),o=new sd(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(lf,-.15,-.413,-.185,1.793,.811,.711),r.box(cy,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const a=ye(r,0,.206,-.287);a.rotation.x=-.36,a.box(lf,-.15,0,-.04,1.81,.412,.09),a.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let v=-5;v<=3;v++)for(const y of[-.172,.175])a.cyl(12227671,v*.19,y,.017,.009,.016,"z",6);for(const[v,y,_]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){a.box(1653560,v,y,.014,_,_,.023);for(const L of[-1,1])for(const T of[-1,1])a.cyl(14921059,v+L*(_/2-.016),y+T*(_/2-.016),.032,.011,.015,"z",6)}const s=hl(a,-.071,.005,.154,!0),h=hl(a,.231,.047,.092),c=hl(a,.457,.047,.092);for(const[v,y]of[Je,xt,He].entries()){const _=-.584+v*.105;a.cyl(Ce,_,-.071,.02,.043,.03,"z"),a.cyl(y,_,-.071,.046,.036,.042,"z"),a.cyl(he,_,.049,.016,.031,.022,"z"),a.line(tr,de(_,.046,.02),de(_,.105,.08),.013),a.stone(15315288,_,.106,.082,.022,.022,.022)}t(a,"Battery",-.584,-.071,.067,.096,.105,.079),t(a,"Diesel",-.479,-.071,.067,.096,.105,.079);const l=[-.584,-.479].map(v=>{const y=new St(new Gr(.027,16),new wn);return y.position.set(v,-.071,.069),a.add(y),y.material.color});t(a,"Horn",-.375,-.07,.064,.109,.12,.08),a.box(Ce,-.817,.026,.042,.116,.294,.083);for(const v of[-.085,.125])a.box(he,-.817,v,.091,.143,.097,.07);for(let v=0;v<5;v++)a.box(Ce,-.817,.094+v*.014,.128,.113,.008,.009);for(let v=0;v<20;v++)r.torus(Ce,-.83+.041*Math.sin(v*.22),.045,-.118+v*.014,.021,.006);t(a,"Radio",-.817,.013,.106,.15,.315,.124),a.finish(!1),r.box(he,.369,.035,.046,.234,.06,.331);for(let v=0;v<6;v++)r.box(Je,.28,.071,.161-v*.045,.045,.004,.007);const d=ye(r,.392,.069,.047);d.box(Ce,0,.06,0,.075,.132,.077),d.box(2499626,.019,.138,0,.223,.066,.073),d.box(5459272,.019,.17,0,.195,.007,.056),d.finish(!1),t(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const v of[-1,1])for(const y of[-1,1])r.cyl(Re,-.395+v*.061,.06,.078+y*.061,.012,.018,"y",6),r.cyl(Re,.369+v*.101,.071,.046+y*.143,.013,.018,"y",6);const u=ye(r,-.395,.064,.078);u.cyl(xt,0,.066,0,.053,.117),u.box(xt,-.082,.127,0,.219,.047,.079),u.box(16732976,-.189,.123,0,.055,.067,.08),u.cyl(he,0,.16,0,.023,.019),u.finish(!1),t(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Re,-.032,.038,.152,.258,.029,.146),r.box(Ce,-.032,.055,.152,.21,.008,.039);const f=ye(r,-.032,.056,.152);f.cyl(tr,0,.063,0,.013,.118),f.stone(tr,0,.13,0,.031,.031,.031,1),f.finish(!1),t(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(Je,.636,.048,.003,.185,.005,.278);const m=Xo(256,256,v=>{v.strokeStyle="#493a32",v.lineWidth=4,v.strokeRect(22,27,212,74),v.strokeRect(99,33,58,68),v.beginPath(),v.moveTo(100,34),v.lineTo(156,98),v.moveTo(156,34),v.lineTo(100,98),v.stroke(),v.beginPath(),v.roundRect(23,157,210,56,25),v.stroke();for(const y of[116,227])for(const _ of[47,70,186,209])v.beginPath(),v.arc(_,y,11,0,ve*2),v.stroke()}),x=qo(r,m,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-ve/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const g=Object.entries({delivery:"07   B17",collection:"08   B17",shed:"09   B17",oil:"10   T21",inbound:"11   B17 + G32",outbound:"12   B17 + G32",grain:"13   H43",roundtrip:"14   B17 + G32"}).map(([v,y])=>{const _=Mt(r,y,.636,.053,-.095,.151,.042,0,"","#162e32");return _.rotation.x=-ve/2,{job:v,sheet:_}});return t(r,"Order",.635,.055,.003,.188,.042,.296),Mt(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(j_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(e.keys()),keys:e,update(v){i.rotation.z+=Math.max(-.45,Math.min(.45,(v.parked?7.8:0)-i.rotation.z)),l[0].setHex(v.battery?16774574:7365455),l[1].setHex(v.starter?16755220:v.running?4582023:8006689);for(const{job:y,sheet:_}of g)_.visible=y===v.job;o.intensity=v.battery?1.43:0,d.rotation.x=.81-v.power*.28,u.rotation.y=(v.brake-.6)*1.42,f.position.x=-.032-.081*v.dir,s.rotation.z=(.5-Math.abs(v.v)*.18)*1.52*ve,h.rotation.z=(.5-Math.max(0,5*v.air-1.5*v.pressure)/8)*1.52*ve,c.rotation.z=(.5-.48*v.pressure)*1.52*ve}}}const ly=[7361344,8544331,7689538,9728865,8938577],hy=[8615271,10917766,7366758,9799801,6445139,10914420],Bp=7882290,Oa=Ye(yn).z;function za(n,e,t,i=So){const r=Math.hypot(t.x-e.x,t.z-e.z)+.003,o=Math.atan2(t.x-e.x,t.z-e.z),a=(e.x+t.x)/2,s=(e.z+t.z)/2;n.box(Bp,a,-.068,s,i*.83,.09,r,0,o),n.box(9670279,a,-.019,s,i,.036,r,0,o),n.box(13684176,a,.001,s,i*.7,.004,r,0,o)}function Nn(n,e,t,i,r,o=!1,a,s=!1){const h=(r==null?void 0:r.route)??!1,c=s?[]:a?[a]:kr,l=a?-1/0:Oa;for(let d=t;d<i;d+=28){const u=ye(n),f=Math.min(i,d+28);for(let m=0;m<40;m++){const x=d+m*.7;if(x>=f)break;const g=Ye(x,h,e),p=Math.abs(g.z-l)<4.25,v=(L,T,k,D,w,M)=>{const R=Ye(x,h,e+T);u.box(L,R.x,k,R.z,D,w,M,0,g.yaw)};if(p)continue;const y=!h&&!e?c.find(L=>x>=L.start&&x<L.start+17):void 0,_=y?Ye(x,y.route).x:0;if(s||!r||g.z>r.start+16.95){v(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),v(zn(ly),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const L of[-1,1])if(v(9929575,L*1.88+(L*_>0?_:0),-.318,.394,.131,.798),!o){const T=y&&x-y.start<nc,k=L*Xt;v(T?4277831:5062968,k+_/2,-.097,(T?.77:.286)+Math.abs(_),.037,.167);for(const D of[-1,1])T&&D!==L||v(6641483,k+D*.099+(D*_>0?_:0),-.067,.046,.045,.057)}}if(!(!s&&r&&x-r.start<7))for(let L=0;L<(o?4:15);L++){const T=(De()-.5)*4.1,k=Ye(x+(De()-.5)*.612,h,e+T);if(Math.abs(T)<1.28&&Math.abs(k.z-g.z)<.164)continue;const D=.037+De()*.073;u.stone(zn(hy),k.x,-.172-Math.max(0,Math.abs(T)-1.512)*.208,k.z,D,D*.71,D*.93,0,De()*ve)}}for(const m of[-1,1]){const x=g=>Ye(g,h,e+m*Xt);for(let g=d;g<f;g+=.5){const p=s?void 0:r??(e?void 0:c.find(v=>g>=v.start&&g<v.start+17));if(p&&m===(r?-p.side:p.side)){const v=g-p.start;if(v<nc)continue;const y=rf(!!r,Ip),_=rf(!!r,fo);if(v+.5>y&&v<_){v<y&&za(u,x(g),x(p.start+y)),v+.5>_&&za(u,x(p.start+_),x(g+.5));continue}}za(u,x(g),x(Math.min(f,g+.5)))}}u.finish(!1)}}function dy(n,e){for(const t of[!1,!0]){const i=e.start+ki(t),r=t?-e.side:e.side,o=(a,s)=>Ye(i+a,t&&e.route,r*s);for(let a=-5;a<5;a++){const s=h=>o(h*.4,-Xt+.131+(Math.abs(h)===5?.106:0));za(n,s(a),s(a+1),.064)}}for(const t of G_()){const i=new uc(t.map(([r,o])=>new Te(r*e.side,-o)));for(const[r,o,a]of[[.081,-.11,Bp],[.032,-.029,13684176]]){const s=new Hs(i,{depth:r,bevelEnabled:!1});n.part(s,a,0,o,e.start+ki(!1),1,1,1,-ve/2)}}}function zs(n,e,t=!1,i){const r=ye(n);dy(r,e);const o=t?e===kr[1]&&n.scale.x>0?-3.78:-3.2:e.name==="J3"?-3.76:-ti(.35,.65),a=e.start+1.04,s=t?e.start-8.75:a;t&&(r.box(he,o,-.08,(a+s)/2,.076,.064,a-s),r.box(Re,o,.005,s,.304,.267,1.83)),r.box(5326907,o,.024,s,.482,.334,1.58),r.box(he,o,.197,s,.492,.042,1.61);for(const p of[-1,1])r.box(Re,o+.198*p,.225,s,.033,.021,1.56),r.box(he,(o+1.45)/2,-.122,e.start+.94+p*.49,1.45-o,.09,.212);r.finish(),Os(n,o,-.087,s,1.28,2.16);const h=ye(n,0,0,a);for(const p of[-.47,.37]){h.box(Ce,(o+.75)/2,-.07,p,.75-o,.044,.075);for(const v of[-1,1])h.cyl(11308908,v*.54,-.046,p,.054,.028)}h.finish();const c=ye(n,o,.572,s);c.cyl(he,0,-.216,0,.037,.519),c.box(Ce,0,.014,0,.391,.388,.391);const l=ye(c,0,.014),d=ye(c,0,.014);for(const p of[-1,1])l.box(Je,0,0,p*.202,.067,.291,.012),d.box(Je,p*.202,0,0,.012,.291,.067);l.finish(),d.finish(),c.finish();const u=!i&&(e.name==="I1"||e.name==="I2")?ye(n,mo,.45,1.05):null;if(u){const p=ye(n,mo,0,1.05);p.box(he,0,.118,0,1.04,.57,.5),p.cyl(Ce,0,.45,0,.172,.37,"z");for(const v of[.06,.25])p.box(He,0,v,0,1.052,.074,.527);p.box(he,.52,.55,1.48,.071,1.49,.071),Vi(p,e.name,.52,1.384,1.48,.657,.423),p.box(Ce,-mo/2,-.068,0,mo,.05,.094),p.finish(),u.cyl(He,0,.507,0,.042,1.081),u.cyl(Ce,0,1.06,0,.059,.293),u.cyl(xt,0,.311,0,.162,.16,"z"),u.name=e.name+" lever",u.finish()}const f=32,m=new Zh(new Wi,new Vo,f*4);m.receiveShadow=!0,n.add(m);const x=new Zt;let g=-1;return p=>{const v=typeof p=="number"?p:i?i(p):Dp(p,e);if(v===g)return;g=v,u&&(u.rotation.z=e.side*(v-.5)*1.74),l.rotation.z=d.rotation.x=e.side*ve*v/2,h.position.x=e.side*Lp*(.5-v);let y=0;for(const _ of[!1,!0]){let L=nf(e,_,0,v);for(let T=1;T<=f;T++){const k=nf(e,_,T*nc/f,v),D=Math.hypot(k.x-L.x,k.z-L.z);x.rotation.y=Math.atan2(k.x-L.x,k.z-L.z);for(const w of[!1,!0])x.position.set((L.x+k.x)/2,w?-.011:-.063,(L.z+k.z)/2),x.scale.set((L.width+k.width)*(w?.5:.425),w?.03:.082,D+.004),x.updateMatrix(),m.setMatrixAt(y,x.matrix),m.setColorAt(y++,new lt(w?15066847:6373945));L=k}}m.instanceMatrix.needsUpdate=!0,m.computeBoundingSphere()}}function uy(n,e,t){if(Nn(n,0,0,e,Di,!0,Di,t),!t)return Nn(n,0,0,17,void 0,!0,Di),zs(n,Di,!1,()=>0)}function hf(n,e,t,i){Nn(n,e,t,i,void 0,!0,Di,!0)}function fy(n,e,t,i,r){const o=ye(n,e,0,t);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(he,0,.451,0,.081,.663),o.box(Ce,0,.914,0,.462,.787,.197);for(const c of[.743,1.08])o.cyl(4014915,0,c,.094,.147,.17,"z",16),o.box(he,0,c+.142,.169,.279,.024,.301,.113);if(r==="T4"||r==="T3"){o.box(he,0,1.385,0,.067,.225,.064),o.box(Ce,0,1.59,0,.483,.348,.086),o.box(Je,.022,1.59,.05,.369,.054,.019);for(const c of[-1,1])o.box(Je,-.13,1.59+c*.057,.052,.185,.052,.022,0,0,c*.72)}Mt(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const a=c=>{const l=new St(new Gr(.117,24),new wn);return l.position.set(0,c,.187),o.add(l),l.material.color},s=a(1.08),h=a(.743);return c=>{s.setHex(c?4528153:16719890),h.setHex(c?16776417:2107436)}}function py(n){const e=[],t=new Map,i=ye(n);function r(a,s,h,c,l,d=!1){const u=c===zd,f=u?vn-Kn:_n,m=u?ls:kr[1],x=Math.asin(c/(2*sn))*sn;for(const g of[!1,!0]){const p=g?-1:1,v=a+(g?f:0),y=s+(g?c*h:0),_=new gi;_.scale.set(p,1,h*p),_.position.set(v,0,y-m.start*h*p),n.add(_);const L=d&&!g;if(Nn(_,0,m.start,m.start+x,m,!0,m,L),!L){Nn(_,0,m.start,m.start+17,void 0,!0,m),e.push(zs(_,m,!0,l));const k=y+17*h*p;t.has(v)||t.set(v,[]),t.get(v).push([Math.min(y,k),Math.max(y,k)])}const T=k=>{const D=Ye(m.start+x*k/12,m.route);return de(v+D.x*p,5.78,y+(D.z-m.start)*h*p)};for(let k=0;k<12;k++)i.line(he,T(k),T(k+1),.008)}}for(const{sign:a,bypass:s,freight:h,fast:c}of Object.values(Es)){r(0,a*s,a,_l,d=>d.phase==="runround"&&!ar(d)?ri.smoothstep(d.timer,0,1.7)*(1-ri.smoothstep(d.timer,33,35)):0);const l=d=>!ar(d)&&(a===1?d.phase==="arrival"&&!d.exchangeDone||d.phase==="departure"&&d.job==="roundtrip":d.phase==="departure"&&d.job!=="roundtrip"||d.phase==="arrival"&&d.exchangeDone&&d.job!=="roundtrip");r(_n,a*h,a,_l,d=>Number(l(d)),!0),r(Kn,a*c,a,zd,d=>Number(l(d)&&(a===1?d.phase==="arrival":d.exchangeDone)))}r(0,jt,1,qa-jt,a=>Dp(a,kr[1]));const o=kr[0];Nn(n,0,0,17,void 0,!1,o),t.get(0).push([0,17]),e.push(zs(n,o));for(const[a,s,h]of[[0,-115,192],[_n,-104,Es.south.freight],[Kn,-273,304],[vn,-273,304]]){let c=s;for(const[l,d]of t.get(a).sort((u,f)=>u[0]-f[0]))l>c&&Nn(n,a,c,l,void 0,a!==0,!1,!0),c=d;Nn(n,a,c,h,void 0,a!==0,!1,!0)}return i.finish(!1),e}function my(n){const e=[-272,-239,-206,-173,-140,-107,-74,-44,-10,26,57,87,118,150,182,214,246,278,304],t=3695686;for(const[i,r]of e.entries()){const o=r>120?3.26:r===26?-11.8:r<-69?-5.4:-4.38,a=vn+3.7;for(const s of[o,a]){n.box(9539457,s,.15,r,.46,.82,.5);for(const h of[-1,1])n.box(t,s+h*.155,3.85,r,.074,7.28,.164);for(let h=1;h<14;h++)n.box(t,s,.32+h*.51,r,.042,.62,.05,0,0,h%2?.55:-.55)}for(const s of[6.92,7.46])n.box(t,(o+a)/2,s,r,a-o+.47,.086,.15);for(let s=0;s<32;s++)n.box(t,o+(a-o)*(s+.5)/32,7.19,r,1.127,.049,.064,0,0,s%2?.501:-.501);for(const[s,h,c]of[[0,-69,119],[_n,-104,Es.south.freight],[Kn,-272,304],[vn,-272,304]]){r>=h&&r<=c&&(n.cyl(Ce,s,6.62,r,.083,.45),n.cyl(t,s,6.14,r,.03,.644),n.box(t,s,5.946,r,1.12,.048,.066));const l=Math.max(r,h),d=Math.min(e[i+1]??r,c);if(!(d<=l)){n.box(5391927,s,5.78,(l+d)/2,.021,.019,d-l);for(let u=0;u<4;u++){const f=x=>de(s,6.13+.1*(x-2)**2,l+(d-l)*x/4),m=f(u);n.line(he,m,f(u+1),.013),n.line(he,m,de(s,5.79,m.z),.01)}}}}}function gy(n){const e=py(n);Nn(n,0,0,on,kr[0]);const t=Ye(on),i=new gi;i.position.set(t.x,0,t.z),n.add(i),Nn(i,0,0,nn-on,void 0,!1,Di),Nn(i,0,0,Bn-on+16,Di,!1,Di),e.push(zs(i,Di));const r=Ye(nn),o=new gi;o.position.set(r.x,0,r.z),n.add(o),Nn(o,0,0,ws+1-nn,void 0,!1,ls),Nn(o,0,0,Ss+1-nn,ls,!1,ls),e.push(zs(o,ls));const a=ye(n);for(const c of[-18,0,_n,Kn,vn])for(const l of[-1,1]){const d=c+l*.754;a.box(he,d,-.061,Oa,.182,.09,8.6),a.box(12830400,d,.002,Oa,.075,.011,8.6),a.box(Ce,d-l*.082,.001,Oa,.064,.006,8.62)}my(a);for(const c of[Ye(190,!1),Ye(ws),Ye(Bn+15,"oil"),Ye(Ss,"grain")]){const{x:l,z:d}=c;for(const u of[-1,1]){a.box(Ce,l+u*.73,.301,d,.151,1.33,.15);const f=l+u*.73;a.line(he,de(f,.805,d),de(f,.066,d+1.18),.151,.142),a.box(Ce,f,.038,d+.6,.182,.112,1.41),a.cyl(Ce,l+u*.73,.891,d-.23,.24,.29,"z"),a.box(Je,l+u*.77,.784,d-.122,.548,.418,.027)}a.box(xt,l,.784,d,2.622,.419,.218)}a.finish();const s=ye(n,-ti(.36),0,-43);s.box(9142387,0,.497,0,.11,1.573,.11),Vi(s,"15",0,1.24,0,.67,.44),s.finish();const h=_p.map(c=>{const l=R_(c),d=fy(n,l.x,l.z,l.yaw,c.code);return u=>d(c.clear(u))});return c=>{e.forEach(l=>l(c)),h.forEach(l=>l(c))}}const ao=1974567,Ba=3618104,xy=Xo(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let e=-1;e<5;e++)for(const t of[-1,1])n.beginPath(),n.moveTo(384+t*(e*147+10),-10),n.lineTo(384+t*(e*147+140),202),n.stroke()}),Gp=new wn({color:16774342}),vy=Xo(128,128,n=>{const e=n.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fffefa"),e.addColorStop(.3,"#ffca6399"),e.addColorStop(1,"#ff9b2600"),n.fillStyle=e,n.fillRect(0,0,128,128)}),dl=new k1({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function Ko(n,e,t=!1,i){_y(n,e);const r=e/2-.63;n.box(he,0,1.14,0,2.64,.34,r*2),n.box(Ce,0,.86,0,1.16,.5,r*1.9);const o=[],a=t?e>Mn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const s of a){const h=ye(n,0,.46,s);h.cyl(he,0,0,0,.098,2.2,"x");for(const c of[-1,1]){h.cyl(tr,c*.748,0,0,.46,.14,"x",32),h.cyl(he,c*.685,0,0,.489,.035,"x",32),h.cyl(Ce,c*.825,0,0,.418,.04,"x",32),h.cyl(4735298,c*.849,0,0,.335,.05,"x",24),h.cyl(Re,c*.887,0,0,.165,.14,"x",16),h.box(11903346,c*.883,.278,0,.02,.077,.038),n.box(Ba,c*1.06,.665,s,.19,.37,1.3),n.box(Ce,c*1.06,.49,s,.32,.41,.43),n.box(5460308,c*1.23,.48,s,.048,.33,.34),n.cyl(Ba,c*1.27,.48,s,.115,.06,"x",8);for(const l of[-1,1]){n.box(he,c*1.12,.55,s+l*.255,.1,.46,.065);for(let d=0;d<5;d++)n.cyl(d%2?he:6116688,c*1.087,.788+d*.046,s+l*.41,.139,.035,"y",10)}}o.push({axle:h.finish(),offset:s}),Os(n,0,-.082,s,4.7,2,.7)}for(const s of[-1,1]){n.box(Ba,s*1.32,1.2,0,.12,.23,r*2),n.box(t?10102813:he,0,.91,s*(r-.087),2.8,.73,.17),t&&qo(n,xy,0,.914,s*(r+.003),2.8,.715,s>0?0:ve,!0);for(const c of[-1,1]){const l=c*.88;n.box(Ce,l,1.02,s*(r+.05),.42,.41,.11);for(const d of[-.155,.155])for(const u of[.875,1.165])n.cyl(Re,l+d,u,s*(r+.119),.026,.032,"z",6);n.cyl(he,l,1.02,s*(r+.205),.17,.26,"z",16),n.cyl(Re,l,1.02,s*(r+.425),.127,.24,"z",16),n.cyl(3486779,l,1.02,s*(r+.58),.286,.1,"z",24),n.cyl(4802379,l,1.02,s*(r+.62),.262,.022,"z",24)}n.box(he,0,.988,s*(r+.063),.33,.38,.13),n.cyl(Re,0,.99,s*(r+.2),.097,.22,"z"),n.torus(Ce,0,.988,s*(r+.317),.094,.047,"x");const h=ye(n,0,.983,s*(r+.317));h.torus(Re,0,-.153,0,.074,.026),h.cyl(he,0,-.312,0,.048,.247);for(let c=0;c<5;c++)h.cyl(Re,0,-.234-c*.035,0,.049,.012);h.torus(5392706,0,-.505,0,.102,.037),h.cyl(15248698,0,-.311,.082,.019,.252,"z"),h.finish(),!t||s===1?i==null||i.push(h):h.name="Hood coupling";for(let c=0;c<8;c++){const l=ve*c/8;n.cyl(Ce,.394+.087*Math.sin(l),.937-c*.065,s*(r+.096+.182*Math.sin(l)),.035,.096,"y")}n.box(xt,.393,.918,s*(r+.12),.22,.055,.09)}return Os(n,0,-.086,0,5.2,e*1.32),o}function df(n,e,t,i,r){n.cyl(Ce,e,t,i,.173,.18,"z",24),n.cyl(Re,e,t,i+r*.098,.146,.035,"z",24);const o=new St(new Gr(.118,28),Gp);o.position.set(e,t,i+r*.12),o.rotation.y=r>0?0:ve,n.add(o);const a=qo(n,vy,e,t,i+r*.128,.64,.64,o.rotation.y);return a.material.blending=Ml,a}function Hp(n="D  07"){const e=[],t=new lr,i=Ko(t,Mn,!0,e);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Re,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(Ba,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])t.box(he,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])t.box(he,c*1.08,.69,l,.21,.244,2.48)}const r=ye(t,0,1.5*(1-.59),0);r.scale.set(.63,.59,1),r.profile(xt,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),r.box(11675162,0,2.23,-4.575,1.54,1.106,.037),r.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)r.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);r.box(xt,0,2.236,-4.668,.06,1.06,.052);const o=[df(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])o.push(df(t,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const d=-3.996+l*.954;r.box(8855833,c*.984,2.22,d,.03,1.3,.927),r.box(l%2?af:14035997,c*1.002,2.22,d,.03,1.279,.902);for(const u of[1.8,2.58])r.box(7086363,c*1.03,u,d-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(r.box(7412758,c*1.021,f,d,.016,.054,.625),r.box(15417895,c*1.044,f+.025,d,.059,.034,.67,0,0,c*.26))}r.box(7282972,c*1.039,2.1,d+.377,.036,.194,.026),r.box(10494233,0,3.105,d,1.435,.016,.025)}r.box(Je,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(Je,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])r.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),r.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),r.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])r.torus(he,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(He,c*1.411,1.972,l,.027,1.051);t.line(He,de(c*1.411,2.49,-5.04),de(c*1.411,2.49,1.21),.03),t.line(He,de(c*1.411,2.49,4.03),de(c*1.411,2.49,4.974),.03);for(const l of[ni-.298,ni+.298]){t.box(he,c*1.45,.902,l,.087,1.21,.051),t.cyl(He,c*1.532,2.33,l,.023,1.81);for(const d of[1.48,3.222])t.cyl(He,c*1.471,d,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])t.box(he,c*1.423,l,ni,.142,.067,.566),t.box(He,c*1.498,l+.008,ni,.015,.046,.566)}r.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(he,-.385,3.82,.892,.106,.264),t.cyl(Ce,-.385,3.96,.892,.163,.048);const a=[],s=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;t.box(xt,0,2.06,l,2.895,1.084,.113),t.box(8725787,0,2.593,l,2.87,.071,.141),t.box(xt,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(xt,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(ao,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(ao,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])t.box(ao,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}al(t,dl,0,3.214,l,2.54,1.11,.007),t.line(Ce,de(.938,3.795,l-.092),de(1.194,3.106,l-.092),.015),t.line(Ce,de(1.075,3.459,l-.104),de(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(ao,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])t.box(ao,u+f,3.215,l,.039,1.16,.131);al(t,dl,u,3.214,l,1.195,1.134,.007),t.line(Ce,de(u+.225,3.796,l+c*.082),de(u+.481,3.131,l+c*.082),.013),t.line(Ce,de(u+.437,3.483,l+c*.089),de(u+.514,2.855,l+c*.089),.016)}t.box(xt,c*1.399,2.055,2.114,.105,1.09,1.477);const d=ye(t);d.box(xt,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(xt,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(xt,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,m=u<3?t:d;for(const g of[2.62,3.785])m.box(ao,c*1.396,g,u,.122,.048,f);const x=al(m,dl,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(x)}d.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),d.box(af,c*1.484,2.065,3.35,.025,1.014,.893),d.box(he,c*1.509,2.423,3.702,.062,.047,.203),a.push(d.finish()),Mt(t,n,c*1.458,2.245,2.112,.696,.214,c*ve/2,"#351e18")}t.profile(Je,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(he,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const h=ye(t,.398,.499,Mn/2);for(let c=0;c<12;c++){const l=d=>de(0,.14*(d/6-1)**2-.108,(d-6)*.091);h.line(Ce,l(c),l(c+1),.036)}return h.cyl(15049524,0,-.108,0,.055,.12,"z"),h.finish(),{m:t.finish(),wheels:i,link:e[0],hose:h,doors:a,panes:s,lights:c=>{Gp.color.setHex(c?16774342:5395545),o.forEach(l=>l.visible=c)}}}const Rh=10044970,Ga=6893344;function uf(n,e){const t=ye(n,e*1.52,2.54);t.box(Ga,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)t.box(i%2?12080177:Rh,e*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])t.box(7418913,e*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])t.box(7615778,e*.096,0,i,.077,2.34,.125);for(const i of[-1,1])t.box(8470568,e*.111,0,0,.073,.114,3.62,i*.665);return t.box(he,e*.178,-.481,1.401,.056,.36,.045),t.finish()}function Rd(n,e,t,i){n.box(12219715,e,t+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,e+r*.528,t+.46,i+o,.047,.79,.092),n.box(15051107,e+o,t+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,e+r*.552,t+o,i,.056,.098,1),n.box(16764297,e,t+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,e+r*.429,t+.048,i,.112,.096,1)}function vc(n,e,t){const i=ye(n,e*1.55,1.043,-4.69);i.torus(He,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(He,0,0,0,.035,.45,.021,r*ve/3);i.cyl(Re,0,0,0,.04,.064,"x"),i.cyl(Ce,e*.044,.192,0,.022,.098,"x"),n.cyl(he,e*1.433,1.043,-4.69,.061,.202,"x"),t.push(i.finish())}function _y(n,e){for(const t of Li)for(const i of Li){const r=rr(e)*i;n.box(he,t*1.68,.51,r,.554,.089,.687),n.box(He,t*1.959,.51,r,.029,.081,.685);for(const o of Li){const a=r+o*.275;n.line(he,de(t*1.33,1.144,a),de(t*1.79,.502,a),.047)}for(let o=0;o<8;o++)n.box(Re,t*1.716,.565,r-.259+o*.073,.421,.016,.024);for(const o of Li){const a=r+o*Mh;n.box(he,t*1.434,1.932,a,.09,1.355,.096),n.cyl(He,t*tc,1.949,a,.029,1.278);for(const s of[1.33,2.561])n.cyl(He,t*1.543,s,a,.028,.17,"x")}n.cyl(He,t*tc,1.713,r,.029,2*Mh,"z")}}function Vp(n="B17"){const e=[],t=[],i=new lr,r=Ko(i,_t,!1,e);i.box(8802872,0,1.334,0,2.933,.109,11.17);const o=uf(i,-1),a=uf(i,1),s=ye(i);for(const c of[-1,1]){i.box(Rh,0,2.543,c*5.543,2.876,2.438,.102),i.box(Ga,0,3.83,c*5.55,2.42,.222,.11);for(const l of[-1.338,-.53,.53,1.338])i.box(Ga,l,2.565,c*5.598,.118,2.4,.1);for(const l of[-1,1]){for(let d=0;d<13;d++)i.box(d%2?Rh:10373675,c*1.412,1.458+d*.184,l*3.516,.109,.18,4.07);for(let d=0;d<5;d++)i.box(Ga,c*1.478,2.536,l*(1.506+d*1.013),.081,2.467,.092)}for(const l of[1.36,3.766])i.box(6763043,c*1.495,l,0,.122,.114,11.186);Mt(i,n,c*1.563,2.965,4.541,1.269,.514,c*ve/2,"#673125"),Mt(i,"21 55   150  0417-8",c*1.559,1.74,4.541,1.69,.193,c*ve/2,"#673125"),vc(i,c,t);for(const l of[-1,1])for(let d=0;d<2;d++)(c<0||l<0||d>0)&&Rd(s,c*.649,1.394,l*(2.281+d*1.234))}const h=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];i.profile(10067620,h,0,3.783,0,11.357);for(let c=-5;c<=5;c++)i.profile(7502210,h,0,3.801,c*1.125,.045);return{m:i.finish(),wheels:r,door:o,otherDoor:a,crates:s.finish(),handwheels:t,link:e[0],tail:e[1]}}function Wp(n="T21"){const e=new lr,t=[],i=Ko(e,_t,!1,t),r=[];e.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const o of[-1,1]){e.part(new Ur(.897,1.316,.56,16),16043150,0,2.635,o*4.559,1,1,1,o*ve/2),e.cyl(16768678,0,2.635,o*4.64,.898,.656,"z",16),e.torus(15253642,0,2.635,o*3.39,1.305,.037),e.box(he,o*1.106,1.528,0,.114,.421,7.222);for(const a of[-.332,.332])e.cyl(Re,o*1.435,2.557,a,.027,3.2),e.line(Re,de(o*1.435,4.15,a),de(o*.66,4.56,a),.03);for(let a=0;a<11;a++)e.box(Re,o*1.45,1.213+a*.282,0,.054,.043,.701);for(const a of[-1,1])e.cyl(Re,o*.659,4.295,a,.035,.831),e.box(Re,0,4.697,a,1.344,.057,.056);e.box(Re,o*.658,4.7,0,.052,.041,2),vc(e,o,r),e.cyl(Re,o*1.34,1.415,1,.105,.562,"x"),e.cyl(he,o*1.615,1.415,1,.158,.091,"x"),e.cyl(He,o*1.667,1.415,1,.108,.038,"x"),Mt(e,n,o*1.325,2.63,1.882,.87,.373,o*ve/2,"#4a4841")}return e.box(he,0,3.973,0,1.389,.091,2.049),e.cyl(11046508,0,4.088,0,.392,.177),{m:e.finish(),link:t[0],wheels:i,handwheels:r}}function co(n,e,t,i){const r=g0(e,t,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function rs(n,e,t){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const a=Ye(e+o,t),s=a.x-n.m.position.x,h=a.z-n.m.position.z;r.position.set(s*Math.cos(i)-h*Math.sin(i),.46,h*Math.cos(i)+s*Math.sin(i)),r.rotation.set(e/.46,a.yaw-i,0,"YXZ")}}function Xp(n){const e=n===0,t=n===1,i=e?1341877:t?2262135:14109474,r=new lr,o=[10,6,4.2][n],a=e||t?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,a),e){r.box(Je,0,2.168,0,o,1.59,a),r.box(14071680,-.67,3,0,3,.21,1.82);for(let s=0;s<8;s++)for(const h of[-1,1])r.box(Ht,s*1.205-4.2,2.188,h*1.17,1.127,1.09,.051),r.box(he,s*1.205-4.2,2.429,h*1.2,1.123,.029,.024);for(const s of[-2.51,3.686])r.box(he,s,1.673,1.213,1.016,2.369,.066)}else if(t){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const s of[-1,1])r.box(Ht,2.017,1.97,s*1.156,1.396,.741,.037)}else r.box(Ht,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const s of[-1,1]){(e||t)&&r.box(Ht,o/2,e?2.122:1.987,.542*s,.071,e?1.192:.726,1.03),r.box(Je,o/2,.883,.632*s,.055,.157,.314),r.box(xt,-o/2,.929,.589*s,.045,.167,.262);for(const h of[-1,1]){const c=n===2?.319:.466,l=h*o*.318;r.cyl(Ce,l,c,s*a*.447,c,.285,"z",16),r.cyl(Re,l,c,s*(a*.447+.155),c*.6,.061,"z",12)}}return r.box(he,o/2,.529,0,.162,.142,a+.032),Os(r,0,.009,0,o*1.423,a*1.5),r.finish()}function yy(n){const e=ye(n);e.box(He,0,.5,0,1.963,.712,1.03),e.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])e.cyl(Ce,r*.663,.297,o*.469,.293,.18,"z",16),e.cyl(he,r*.663,.297,o*.571,.162,.073,"z"),e.box(he,r*.639,1.458,o*.436,.062,1.479,.063);e.box(he,1.021,1.023,r*.359,.134,2.046,.104),e.box(Ce,1.572,.175,r*.285,1.138,.058,.141)}e.box(he,0,2.165,0,1.553,.09,1.112),e.box(3157813,-.396,1.129,0,.124,.652,.672),e.box(Ce,.433,1.024,0,.351,.25,.809),e.cyl(Re,.308,1.256,0,.037,.346),e.torus(Ce,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){e.box(16773090,.786,2.066,r*.411,.09,.163,.18),e.box(13383457,-.968,.862,r*.353,.033,.091,.15),e.box(16563218,-.248,.481,r*.529,.814,.425,.034),e.cyl(Re,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)e.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}Os(e,0,-.019,0,3.27,1.893,.89),Fn(e,-.111,.592,0).scale.set(.845,.84,.845);const i=ye(n);return Rd(i,0,0,0),i.finish(),e.finish(),{m:e,load:i}}const Ha=-18+3.347;function by(n,e,t){const i=e!==-18,r=!i&&t<0,o=e-t*(i?ds:3.39),a=r?ye(n,Ha,.54,$n+.71):ye(n,o,0,rt-t*5.78);a.rotation.y=t>0?ve:0,r?(a.box(he,0,2.08,-.14,.1,1.28,.17),a.box(he,0,2.36,-.4,.14,.124,.64)):(a.box(9866624,0,.029,0,.44,.54,.4),a.cyl(he,0,1.27,0,.068,2.48)),a.box(Je,0,2.58,0,.556,1.095,.175),a.box(Ce,0,2.58,.082,.538,1.038,.112),a.box(he,0,2.58,-.131,.534,1.027,.113),a.box(Ce,0,1.662,0,.452,.52,.16);for(const h of[-1,1])a.box(Je,0,1.662,.09,.062,.49,.024,0,0,h*.63);const s=[2.81,2.35].map(h=>{a.cyl(4278096,0,h,.139,.212,.142,"z",16),a.box(Ce,0,h+.21,.259,.434,.036,.302,.083);const c=new St(new Gr(.17,20),new wn);return c.position.set(0,h,.215),a.add(c),c.material.color});return a.finish(),h=>{const c=fn(h,i);s[0].setHex(c?4791062:16720662),s[1].setHex(c?1179509:1060643)}}function My(n){const e=[-18,0,_n,Kn,vn].flatMap(h=>[-1,1].map(c=>by(n,h,c))),t=ye(n);t.box(5657944,0,-.152,rt,232,.275,8.416);for(let h=-25;h<=25;h++){const c=h*4.14;(c<-20||c>-15&&c<-2||c>vn+2)&&t.box(Je,c,-.009,rt,2,.009,.1)}for(const h of[-1,1]){for(const c of[-62,65])t.box(11971473,c,-.118,rt+h*4.96,77,.39,1.45),t.box(Je,c,-.011,rt+h*3.93,77,.018,.11);for(const c of[-18,_n]){const l=c<0?c+h*4.244:h>0?vn+4.3:-4.3,d=rt-h*4.78;t.cyl(he,l,1.646,d,.047,3.39);for(const u of[-1,1])t.box(xt,l,2.68,d,.086,1.845,.247,u*.59),t.box(Je,l,2.68,d,.094,1.721,.158,u*.59);t.box(he,l,1.537,d,.296,.506,.667)}t.box(Re,-18+3.347*h,1.44,$n,.31,3.46,.312);for(let c=0;c<6;c++)t.box(c%2?He:Ce,-18+3.347*h,.071+c*.244,$n,.334,.236,.345)}for(const h of[-1,1])t.box(he,Ha,.594,$n+h*.503,.118,1.45,.09),t.cyl(he,Ha,1.31,$n+h*.514,.067,.125,"z");const i=[-1,1].map(h=>{const c=ye(n,Ha,1.31,$n+h*.54);c.torus(He,0,0,0,.304,.036);for(const l of[0,ve/3,2*ve/3])c.box(He,0,0,0,.56,.036,.035,0,0,l);return c.cyl(he,0,0,0,.092,.17,"z"),c.cyl(Ce,0,.272,h*.107,.039,.224,"z"),c.finish()}),r=[-1,1].map(h=>{const c=ye(n);c.box(zt,0,1.501,0,3.25,3.127,.118);for(let l=0;l<5;l++)c.box(3315337,(l-2)*.61,1.488,0,.057,3.136,.177);return c.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-h*.746),c.finish()});for(const h of[-1,1]){const c=ye(n,Aa,0,ho(h===1));h===1&&(c.rotation.y=ve),c.box(7571330,0,.626,0,.77,1.873,.43),c.box(2636346,0,1.239,-.231,.535,.402,.044),c.cyl(xt,-.138,1.238,-.289,.075,.092,"z"),c.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Mt(c,"W",0,.773,-.233,.487,.338,ve),c.finish()}Fn(t,-14.582,-.196,rt-8.354,!0).rotation.y=2.421,Fn(t,-21.452,1.383,Ye(or).z+3.289,!0).rotation.y=1.951,Fn(t,17.76,.362,14.82,!0).rotation.y=ve;for(let h=0;h<3;h++){const c=-26.3-h*.89,l=rt+5.51+De()*.31,d=Fn(t,c,.084,l,h%2===1);d.rotation.y=1.35+De()*.33}t.box(2120092,-27.4,2.61,rt+5.836,5.161,.164,1.903);for(const h of[-29.6,-25.2])t.box(he,h,1.298,rt+6.577,.093,2.465,.107);t.finish();const o=[0,1,2].map(h=>{const c=Xp(h);return n.add(c),c.position.z=rt+(h===1?-2:2),h===1&&(c.rotation.y=ve),c}),a=[-18,_n].map(h=>[-1,1].map(c=>{const l=new wn({color:11147281});for(const d of[-1,1]){const u=new St(new Ws(.113,8,6),l);u.position.set((h<0?h+c*4.244:c>0?vn+4.3:-4.3)+c*.16,1.555,rt-c*4.78+d*.166),n.add(u)}return l})),s=yy(n);return h=>{for(const x of e)x(h);for(const x of i)x.rotation.z=h.worksGate*ve*4;r.forEach((x,g)=>x.position.set(-18+(g?1:-1)*(1.644+h.worksGate*3.35),0,$n-.28)),o.forEach((x,g)=>{x.position.x=h.traffic[g]}),a.forEach((x,g)=>x.forEach((p,v)=>p.color.setHex((g?Ja(h):h.heldRoad||!v&&Ja(h))&&Math.floor(h.elapsed*2.5)%2===v?16719891:4397851)));const c=h.phase==="processing"&&h.timer>15,l=h.phase==="processing"?c?6.2-Ie((h.timer-16)/2,0,6.2):Ie((h.timer-2)/2,0,6.2):h.phase==="done"&&(h.job==="delivery"||h.job==="inbound")?h.timer:0,d=Ie(l/3,0,1),u=Ie((l-3.2)/3,0,1),f=h.door?Ye(h.car).z:Ye(or).z,m=-23.513+4.226*(d-u);s.m.position.set(m,1.402,f),s.load.visible=h.door>0,s.load.position.set(-17.597-4.226*u,1.394+.22*Ie((l-2.92)/.28,0,1),f)}}const Ch=15840868,qp=13060900,rc=12080432,Va=2255021,ul=11182740;function Ph(n,e,t,i,r,o,a=Je){n.box(a,e,t,i,r+.207,o+.212,.137),n.box(2639195,e,t,i+.087,r,o,.051),n.box(5334646,e-r*.236,t,i+.121,r*.42,o-.081,.016),n.box(a,e,t,i+.124,.057,o,.051),n.box(a,e,t+o*.184,i+.134,r,.054,.05),n.box(a,e,t-o*.5-.071,i+.073,r+.33,.131,.383)}function wy(n){const e=ye(n,vn+11.36,0,21);e.rotation.y=-ve/2,e.box(11642522,0,.05,4,70,.59,8),e.box(Je,0,.24,8,70,.27,.451);for(let t=-34;t<35;t+=2)e.box(8486521,t,.348,6.283,.018,.012,3.417);e.box(Ch,0,4.032,0,23,8.01,8),e.box(11240035,0,.734,0,23.2,.839,8.198);for(const t of[4.04,7.876])e.box(Je,0,t,0,23.33,.271,8.28);for(let t=-3;t<=3;t++)if(Ph(e,3.06*t,6,4,1.51,2.22),t%2===0){e.box(7684916,t*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])e.box(Ht,t*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Ph(e,t*3.06,2.293,4,1.47,1.846,9916208);for(const t of[-1,1]){e.box(Je,t*11.12,4.092,4.079,.523,7.78,.254),e.box(qp,0,9.075,t*2.2,24.39,.206,5.04,t*.458);for(let i=-20;i<=20;i++)e.box(11420198,i*.581,9.149,t*2.2,.055,.123,5.09,t*.458);e.profile(Ch,[[-4,0],[0,2.093],[4,0]],t*11.47,7.97,0,.08,0,ve/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])e.box(Ht,t*11.523,r,i,.115,1.94,1.42);e.box(9782577,t*6.53,9.89,-.897,.743,2.29,.755),e.box(6567723,t*6.53,11.114,-.897,.9,.221,.903)}for(const t of[-8,-4,0,4,8])e.box(8796713,t,9.544,2.94,1.65,1.419,1.093),e.box(Ht,t,9.595,3.498,1.33,1.108,.041),e.box(5254949,t,9.595,3.54,.09,1.105,.092),e.box(6437425,t,10.318,2.788,2.04,.16,1.862,.079);e.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const t of[-9.8,-6,-2.19,2.19,6,9.8])e.line(he,de(t,2.65,4.1),de(t,3.621,5.727),.062),e.box(he,t,3.664,5.06,.101,.096,2.03);Mt(e,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const t of[-15,14,20]){e.box(zt,t,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)e.box(zt,t,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])e.box(he,t+i*.931,.593,6.109,.09,.51,.451);e.box(9667702,t+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)e.stone(zn([4618025,6787363,15751212]),t+1.717+De()*.535,1+De()*.249,5.75+De()*.523,.197,.161,.18)}for(const t of[-25,-13,13,25])e.cyl(zt,t,2.62,7.142,.052,5.123),e.box(he,t,5.123,7.142,.834,.14,.349),e.box(Je,t,5.047,7.142,.713,.071,.281),e.box(Va,t,2.921,7.13,.596,.661,.063),Mt(e,"1",t,2.922,7.175,.528,.59,0,"#154879");e.finish()}function Sy(n){for(let e=-3;e<6;e++){const t=ye(n,52+De()*14,0,e*31);t.rotation.y=-ve/2;const i=zn([15061169,12235941,14604737]),r=4+Math.floor(De()*4);t.box(i,0,r*1.464,0,24.36,r*2.929,9.83),t.box(he,0,r*2.928,0,24.58,.247,10.121);for(let a=0;a<r;a++)for(let s=-3;s<=3;s++){const h=1.485+a*2.93;t.box(5464171,s*3.176,h,4.94,1.724,1.581,.071),t.box(Je,s*3.176,h,5.01,.073,1.593,.091),t.box(16773326,s*3.176,h-.832,5.04,1.915,.139,.18),Math.abs(s)===2&&(t.box(12291670,s*3.176,h-1.169,5.435,2.825,.181,1.289),t.box(14658414,s*3.176,h-.676,6.026,2.811,.87,.112))}t.finish(!1);const o=ye(n,43,0,e*26+5+(e===2?-3:0));o.rotation.y=-ve/2,o.box(zn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const a of[-4,-1,2,5])Ph(o,a,2.15,3.54,1.388,1.916,8409660);for(const a of[-1,1])o.box(qp,1,4.946,a*1.885,15.07,.182,4.122,a*.416);o.profile(Ch,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,ve/2),o.box(rc,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function wa(n,e,t,i){const r=ye(n,e,0,t);r.box(rc,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const a=(o-i/2)*6+3;r.profile(rc,[[-3,0],[2.98,2.73],[3,0]],a,7.79,0,14.017),r.box(8558240,a,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,a+2.976,9.195,0,.147,2.329,13.838);for(const s of[-1,1]){const h=7.08*s;r.box(2704981,a,4.753,h,4.912,3.646,.121);for(let c=0;c<9;c++)r.box(5854295,a-2.44+c*.608,4.753,h+.096*s,.061,3.721,.046);for(let c=0;c<6;c++)r.box(6443592,a,2.949+c*.727,h+.09*s,4.998,.055,.061);r.box(10306599,a-2.84,4.051,h,.418,8.325,.478);for(let c=0;c<28;c++)r.box(zn([12937797,11029801,11356714]),a-2.642+De()*5.24,6.797+De()*.954,h-.048*s,.396,.147,.087)}}for(const o of[-1,1]){const a=(i*3+.09)*o;for(let s=0;s<3;s++){r.box(Ht,a,4.8,s*4.5-4.5,.078,3.612,4.065),r.box(8993575,a,4.131,s*4.5-6.67,.361,8.494,.321);for(let h=0;h<5;h++)r.box(6443592,a+o*.047,4.8,s*4.5-6.1+h*.8,.056,3.641,.052)}for(let s=0;s<4;s++)r.box(7693133,a+o*.063,3.5+s*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function ff(n,e,t,i){const r=ye(n,e,0,t);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function pf(n,e,t){const i=ye(n,e,0,t);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(Je,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const a of[1.042,5.693,10.356])i.torus(11311225,0,a,o,2.576,.04,"y");i.torus(He,0,11.39,o,2.403,.046,"y");for(let a=0;a<12;a++)i.cyl(He,Math.sin(a*ve/6)*2.403,10.881,o+Math.cos(a*ve/6)*2.401,.026,1.017);i.cyl(He,2.78,5.789,o,.113,11.81),i.cyl(He,1.415,11.675,o,.114,2.94,"x")}i.cyl(zt,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Re,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Re,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function Ey(n){const e=Ye(or).z,t=ye(n,-18,0,e);t.box(12103586,-5.409,.541,0,4.802,1.442,32),t.box(13878441,-5.435,1.307,0,4.88,.133,32);for(let a=-32;a<32;a++)t.box(a%2?He:Ce,-2.992,1.238,.245+a*.5,.044,.224,.49);t.box(rc,-14.648,4.59,0,14.02,9.612,34);for(const a of[-1,1]){t.box(Va,-14.668+a*3.6,10.139,0,7.424,.211,34.613,0,0,-a*.205),t.box(10043175,-7.542,5.303,a*6.163,.384,8.11,.55),t.box(2444377,-7.609,7.507,a*8,.126,2.332,15.36);for(let s=0;s<19;s++)t.box(he,-7.501,7.48,a*(.418+s*.835),.081,2.453,.063);t.box(he,-7.479,7.54,a*8,.075,.085,15.6)}for(let a=-2;a<=2;a++){const s=a*6.669;if(t.box(a===0?2432800:2512248,-7.534,3.434,s,.228,4.144,4.394),t.box(Va,-7.248,5.5,s,.466,.309,4.829),a!==-1&&a!==0)for(let h=0;h<3;h++)Rd(t,-6.26+h*1.223,1.39,s+2.122)}t.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),t.box(Va,-1.31,5.931,0,.205,.486,33);for(let a=-3;a<=3;a++){const s=a*4.981+2.137+(a===-1?-2.4:a===0?1.68:0);t.box(1394557,-3.328,4.27275,s,.157,3.3985,.17),t.box(1857418,-4.663,5.849,s,6.303,.222,.161,0,0,-.065),t.line(1856384,de(-3.328,4.296,s),de(-4.506,5.83,s),.082);for(let h=0;h<6;h++)t.box(h%2?He:Ce,-3.328,1.4735+h*.2,s,.157,.2,.17)}for(const a of[-12,-6,0,6,12])t.box(he,-4.165,5.981,a,.5,.09,1.76),t.box(16777195,-4.165,5.924,a,.429,.061,1.669);const i=new sd(16771519,11,8);i.position.set(-4.165,5.704,0),t.add(i),Mt(t,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,ve,"#11518b"),Mt(t,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,ve/2,"#144889");const r=ti(.49,.22);for(const a of[-1,1])t.box(He,r,.533,a*1.2,.137,1.63,.159),t.box(Ce,r,.659,a*1.2,.173,.294,.191),t.box(He,r,-.238,a*1.2,1.02,.064,.16);Vi(t,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),t.finish();const o=ye(n,-20.24,1.404,e);return o.box(Re,0,0,0,1.723,.039,1.903),o.finish(!1),o}function Ty(n){wy(n),ny(n),Sy(n),wa(n,-38,41,4),wa(n,-10.51,89,1),wa(n,-36,-18,5),wa(n,-7.5,147,1),ff(n,-11,104,30),ff(n,-39,51,38),pf(n,-11,119),pf(n,-34,6);const e=Ey(n),t=ye(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-rt)<7||(t.box(9602939,-24,.743,o,.213,2.018,1.977),t.box(ul,-24,1.727,o,.32,.127,2.02),t.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?tn(t,-23.204,o,12+De()*4,!0):r%3===0&&dn(t,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&tn(t,o<58?-25.63:-5.77,o,10+De()*6,!0)}const i=$n+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const a=-18+r*(3.35+o*2.16);t.box(8486e3,a,.88,i,.164,2.32,.215);for(let s=0;s<5;s++)t.box(s===0?9340282:11775384,a+r*1.08,.008+s*.439,i,2.087,.428,.092);t.box(ul,a+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&dn(t,a,i-.94,1.26)}t.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)t.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);t.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;t.box(ul,-10.6,.752,o,.121,2.06,.121);for(let a=0;a<6;a++)t.box(5268044,-10.6,.028+a*.326,o-1.375,.023,.021,2.75);r%3===1&&tn(t,-13.8,o,10+De()*4,!0),r%4!==0&&dn(t,-11.33,o,1.1+De()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;tn(t,o,-82-r*1.61,8.9+De()*4.2,!0),dn(t,o*.87,-78-r*1.84,1.26)}t.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)t.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=Ye(r,!0,-3.65);t.cyl(5661540,o.x,3.296,o.z,.073,7.1),t.line(Re,de(o.x,6.81,o.z),de(o.x+1.21,7.44,o.z),.061),t.box(he,o.x+1.45,7.451,o.z,.824,.138,.291),t.box(Je,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=Ye(r,!0,-6).x;r<79&&r!==22&&dn(t,o,r,1.092)}return t.finish(),r=>{e.visible=r.door>.85,e.position.z=Ye(r.car).z}}const Ay=556708,fl=1088193,rn=1394535,Mr=15897369;function Kp(n="H43"){const e=new lr,t=[],i=[],r=Ko(e,_t,!1,t);e.box(Ay,0,2.86,0,2.77,1.67,9.83),e.box(rn,0,2.074,0,2.9,.14,9.94),e.box(Je,0,3.34,0,2.8,.21,9.86),e.box(fl,0,3.7,0,2.96,.14,10),e.box(tr,0,3.91,0,1.6,.31,9.94);const o=new Ur(1,.29,1,4,1).rotateY(ve/4).toNonIndexed();o.computeVertexNormals();for(const s of[-1,1]){e.part(o,fl,0,1.635,s*2.46,1.96,.862,3.44),e.box(he,0,1.252,s*2.46,.86,.18,1.57),e.box(tr,s*1.096,3.906,0,.716,.11,9.93,0,0,-s*.346),e.box(Re,s*1.255,1.452,0,.102,.115,10.94);for(let h=-4;h<=4;h++){const c=h*1.211;e.box(fl,s*1.408,2.877,c,.111,1.587,.082),h%2===0&&e.line(rn,de(s*1.36,2.03,c),de(s*1.27,1.37,c),.064)}for(const h of[-1,1])e.line(rn,de(s*1.17,2.26,h*4.89),de(s*1.17,1.4,h*5.46),.077),e.cyl(He,s*1.29,1.911,h*5.45,.034,1.25);e.cyl(He,0,2.49,s*5.45,.034,2.58,"x"),Mt(e,n,s*1.409,2.724,-1.815,.98,.46,s*ve/2,"#124360");for(let h=0;h<3;h++)e.box(Je,s*1.399,2.71-h*.102,-4.225,.021,.045,.712-h*.145);vc(e,s,i),e.cyl(Re,s*.345,2.9,-5.209,.033,3.17),e.line(Re,de(s*.345,4.475,-5.209),de(s*.345,4.087,-4.88),.034)}for(let s=0;s<10;s++)e.cyl(Re,0,1.56+s*.3,-5.209,.03,.7,"x");const a=[0,1].map(s=>{const h=pc(s);e.box(rn,0,4.105,h,1.48,.103,1.916),e.box(Ce,0,4.161,h,1.25,.024,1.74);for(const d of[-1,1])e.box(he,d*.708,4.123,h-Math.sign(h)*1.01,.05,.064,4.032);const c=ye(e,0,4.24,h);c.box(Mr,0,0,0,1.535,.108,1.973);for(const d of[-.826,0,.826])c.box(He,0,.066,d,1.472,.057,.068);for(const d of[-1,1])Mt(e,String(s+1),d*1.401,2.855,Math.sign(h)*3.025,.433,.433,d*ve/2,"#ffbf25","#14364c");return Mt(c,String(s+1),0,.062,Math.sign(h)*.427,.49,.51,0,"#ffca30","#1a3644").rotation.set(-ve/2,0,ve/2,"XYZ"),c.finish()});return{m:e.finish(),wheels:r,handwheels:i,link:t[0],lids:a}}function Ry(n,e){const t=Ye(Bo,"grain"),i=ye(n,t.x,0,t.z);i.box(12103319,-8.3,-.248,0,13.09,.379,32);for(let a=-1;a<=1;a++){const s=a*8.14,h=-10.32;i.cyl(9799800,h,.464,s,3.92,1.044,"y",24),i.cyl(15588023,h,8.73,s,3.67,15.56,"y",24),i.cyl(Mr,h,12.79,s,3.706,2.22,"y",24),i.cyl(rn,h,16.52,s,3.79,.287,"y",24),i.cyl(tr,h,17.44,s,3.79,1.61,"y",24,.14),i.cyl(he,h,18.431,s,.508,.413);for(const c of[1.43,5.36,9.29,15.74])i.torus(Re,h,c,s,3.677,.048,"y");Mt(i,"M 0"+(a+2),h+3.75,12.8,s,2.6,1.16,ve/2,"#f29319","#173e5b");for(const c of[-1,1]){const l=s+c*.365;i.cyl(Re,h+3.917,8.829,l,.038,16.75),i.line(Re,de(h+3.917,17.19,l),de(h,18.64,l),.039)}for(let c=0;c<43;c++)i.cyl(Re,h+3.917,c*.382+.79,s,.024,.81,"z")}i.box(rn,-10.32,18.929,0,1.851,.51,19.1),i.box(Re,-10.32,19.38,0,.81,.46,19.02);for(const a of[-1,1]){for(const s of[19.68,20.12])i.box(He,-10.32+a*.87,s,0,.061,.059,19.13);for(let s=-6;s<=6;s++)i.box(He,-10.32+a*.87,19.637,s*1.55,.058,1.064,.058)}i.box(14726770,-4.818,9.706,9.24,2.904,19.602,4.2),i.box(Mr,-4.818,19.91,9.24,4.266,3.624,5.017),i.box(rn,-4.818,21.83,9.24,4.691,.28,5.342),i.box(Ht,-2.655,20.374,9.24,.098,1.484,4.472),i.box(rn,-8,19.064,9.24,4.71,.796,1.409);for(let a=0;a<6;a++)i.box(Ht,-3.338,2.01+a*2.736,9.24,.092,1.201,1.816);for(const a of[-2.318,2.318]){for(const s of[-5.67,-3.34])i.box(Re,s,.206,a,.728,.58,.792),i.box(rn,s,5.34,a,.263,9.846,.288);i.box(rn,-2.382,7.61,a,7.69,.38,.28),i.line(rn,de(-3.34,5.15,a),de(-.49,7.61,a),.132),i.line(rn,de(-5.67,6.01,a),de(-3.34,3.79,a),.113),i.line(rn,de(-5.67,3.79,a),de(-3.34,6.01,a),.113),i.box(Mr,-2.34,9.97,a,7.824,.327,.216);for(let s=-4;s<=1;s++)i.line(Je,de(s-1,7.79,a),de(s,9.929,a),.067)}i.box(rn,-2.358,10.23,0,8.054,.247,5.21),i.box(rn,1.303,8.834,0,.211,2.285,4.985),Mt(i,"M · MAGTÁR",1.427,8.867,0,4.747,1.66,ve/2,"#164667"),i.line(Re,de(-4.77,15.53,7.64),de(-.015,10.24,0),.311),i.box(Mr,0,8.629,0,2.062,2.86,2.066),i.cyl(Mr,0,6.674,0,.512,1.124,"y",12,1.994),i.cyl(Re,0,5.964,0,.48,.843);const r=ye(i,0,0,0);r.cyl(he,0,5.526,0,.383,1.115);for(let a=0;a<5;a++)r.cyl(Re,0,5.029+a*.142,0,.414,.048);r.cyl(He,0,5.004,0,.462,.129),r.finish();const o=ye(i);o.cyl(15970875,0,4.42,0,.185,.517,"y",9,1.22);for(let a=0;a<11;a++)o.stone(16768642,.239*Math.cos(a*2.2),4.234+.034*a,.239*Math.sin(a*2.2),.053,.061,.054);o.finish(),i.box(Mr,-4.99,1.452,-5.584,3.285,3.046,4.746),i.box(Ht,-3.32,1.87,-5.584,.125,1.352,4.37);for(let a=-2;a<=2;a++)i.box(Je,-3.23,1.872,-5.584+a*.898,.086,1.428,.059);i.box(rn,-4.957,3.042,-5.584,3.817,.235,5.214),i.box(rn,-3.182,.532,-1.132,.424,1.179,.71),i.box(Re,-3.182,1.171,-1.132,.53,.149,.847),Fn(i,-3.872,-.047,-1.18,!0).rotation.y=ve/2,i.box(he,-3.46,1.344,-10.3,.107,3.104,.11),Vi(i,"M",-3.46,2.698,-10.3,.91,.91),i.box(11051669,-9,-.237,17.997,29,.205,5.16);for(let a=0;a<15;a++){const s=-22+a*1.94;i.box(9472889,s,.58,20.8,1.886,1.66,.112),i.box(11973796,s-.97,.685,20.8,.132,1.907,.165),a%2===1&&tn(i,s,23.2,9.1+a%5*1.33,!0),dn(i,s,19.877,.8+a%4*.18)}for(let a=0;a<12;a++){const s=-46+2.35*a;dn(i,a<5?2.91:4.64,s,.91+.265*(a%3)),a<6&&a%2===1&&tn(i,2.92,s,10.3+a*.72,!0)}for(let a=0;a<7;a++)dn(i,-7.3,-19.4-a*1.65,1.12);for(const a of[-14,14])i.cyl(he,-5.14,3.862,a,.092,8.16),i.line(he,de(-5.14,7.826,a),de(-3.06,8.409,a),.064),i.box(Re,-2.858,8.402,a,1.27,.176,.508),i.box(Je,-2.854,8.306,a,1.085,.066,.429);return i.finish(),a=>{const s=bp(a);r.position.y=-s.spout*.34,o.visible=s.flow,o.rotation.y=a.timer*9,e.lids.forEach((h,c)=>{const l=pc(c);h.position.z=l-(c===a.bays?Math.sign(l)*2.011*s.lid:0)})}}function Cy(){const n=new lr,e=[],t=Ko(n,Bi,!0,e),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(Je,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Re,0,3.72,0,3.08,.21,13.37),n.box(he,0,3.883,0,2.48,.17,12.54),n.box(Ce,0,3.998,0,1.85,.19,4.43);for(let s=-10;s<=10;s++)n.box(Re,0,4.119,s*.208,1.82,.073,.065);const a=[];for(const s of[-1,1]){const h=s*6.641;n.box(o,0,2.54,h,2.989,1.98,.087),n.box(r,0,2.969,h+s*.058,2.756,1.005,.092),n.box(r,0,3.535,h+s*.1,3.07,.094,.28),Mt(n,"V 43",0,2.069,h+s*.052,.939,.354,s>0?0:ve,"#173a60");const c=[];for(const l of[-1,1]){n.box(Ht,l*.671,2.97,h+s*.112,1.232,.809,.044),n.line(Ce,de(l*.253,2.591,h+s*.14),de(l*.971,3.095,h+s*.14),.022);const d=l*1.521;n.box(r,d,3,s*5.85,.031,1,1.22),n.box(Ht,l*1.546,3,s*5.85,.029,.846,1.075),n.box(r,d,2.592,s*4.592,.048,2.036,1),n.box(i,l*1.555,2.569,s*4.592,.042,1.966,.872),n.box(Ht,l*1.585,3,s*4.592,.04,.796,.66);for(const u of[-.54,.54])n.cyl(Re,l*1.59,1.82,s*4.592+u,.024,1.57);for(const u of[.6,.905,1.21])n.box(Re,1.41*l,u,s*4.592,.249,.068,.82)}for(const[l,d]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(he,l,d,h+s*.083,.19,.25,"z",12);const u=new wn,f=new St(new Gr(.138,12),u);f.position.set(l,d,h+s*.219),f.rotation.y=s>0?0:ve,n.add(f),c.push(u)}a.push(c);for(let l=-3;l<=3;l++){n.box(he,1.527*s,3,l*1.095,.042,.946,.945);for(let d=0;d<7;d++)n.box(Re,1.564*s,2.613+d*.123,l*1.095,.051,.053,.9)}Mt(n,"V 43",s*1.544,1.815,0,1.17,.423,s*ve/2,"#103e71");for(const l of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,s*.713,4.122,l,.088,.341);for(let d=0;d<4;d++)n.cyl(6566176,s*.713,4+d*.078,l,.139,.037)}n.box(he,0,4.317,s*3.96,1.872,.094,2.039)}for(const s of[-1,1]){const h=s*.558;for(const c of[-1,1]){const l=de(h,5.05,3.96+c*1.497);n.line(xt,de(h,4.367,3.96+c*.443),l,.055),n.line(xt,l,de(h,5.66,3.96+c*.132),.048),n.cyl(xt,0,5.05,3.96+c*1.497,.056,1.217,"x"),n.line(he,de(h,4.39,-3.96+c*.309),de(h,4.48,-3.96-c*1.37),.053)}n.line(Re,de(s*.96,5.727,3.96),de(s*1.2,5.54,3.96),.037)}return n.box(he,0,5.717,3.96,1.984,.1,.29),n.box(Ce,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:t,link:e[0],back:n.getObjectByName("Hood coupling"),lights(s){a.forEach((h,c)=>h.forEach((l,d)=>l.color.setHex(c===1===s?16774583:d===2?3487289:15868177)))}}}function kh(n,e,t,i,r){const o=ye(n,e,t,i);for(let a=0;a<5;a++)for(let s=0;s<5;s++){const h=(a-2)*.405,c=.196+s*.378;if(r){const l=8.6+(a*3+s*2)%5*.145;o.cyl([9521190,11295018,8470564][(a+s)%3],h,c,0,.202,l,"z",10);for(const d of[-1,1])o.cyl(15251321,h,c,d*l/2,.172,.011,"z",10),o.cyl(13207891,h,c,d*(l/2+.009),.088,.011,"z",10)}else o.box((a+s)%2?14259527:16104307,h,c,0,.393,.361,8.8)}for(const a of[-3.24,3.24])o.box(he,0,.963,a,2.071,1.971,.092),o.box(Re,0,1.965,a,.481,.06,.174);return o.finish()}function jp(n="G32"){const e=new lr,t=[],i=[],r=Ko(e,_t,!1,t);e.box(9983530,0,1.338,0,2.744,.114,11.22);for(const o of[-1,1]){e.box(zt,0,2.139,o*5.521,2.756,1.621,.171);for(let a=-2;a<=2;a++)e.box(he,a*.574,2.144,o*5.622,.106,1.62,.082);e.box(zt,o*1.378,1.339,0,.09,.328,11.21);for(const a of[-4.15,-2.13,0,2.13,4.15])e.box(zt,o*1.303,2.041,a,.137,2.313,.159),e.box(He,o*1.303,3.185,a,.143,.11,.165);Mt(e,n,o*1.456,1.29,3.052,1.272,.412,o*ve/2,"#123e35"),vc(e,o,i)}return{m:e.finish(),wheels:r,link:t[0],back:t[1],handwheels:i,logs:kh(e,0,1.414,0,!0),boards:kh(e,0,1.414,0,!1)}}function Py(n,e){const t=Ye(Ii),i=ye(n,t.x,0,t.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const l of[-9,9]){l<0&&i.box(o,-4.84,6.62,l,4.305,.374,.488);for(const d of[l<0?-6.75:-3.32,6.51]){i.box(10328201,d,.189,l,.79,.712,.849),i.box(o,d,3.447,l,.403,5.815,.458);for(const u of[-1,1])i.line(o,de(d,5.103,l),de(d,6.44,l+u*1.74),.114)}i.box(o,1.56,6.62,l,10.42,.374,.488);for(let d=0;d<4;d++)i.box(d%2?Ce:He,6.51,.66+d*.241,l,.431,.241,.502);Mt(i,"F   •   FATELEP",1.86,6.585,l+Math.sign(l)*.26,4.86,.764,l<0?ve:0,"#13554c")}for(const l of[-3.32,6.51])i.box(o,l,6.407,0,.509,.359,22.72),i.box(Re,l,6.636,0,.177,.101,22.65);for(const l of[-3.24,3.24])i.box(he,4.31,.04,l,2.41,.308,.357);for(const l of[-11.88,10.21])kh(i,4.402,-.069,l,!1);Fn(i,5.94,-.09,6.23,!0).rotation.y=ve;const a=ye(i);for(const l of[-.624,.624])a.box(r,1.58,7.084,l,10.45,.71,.339);for(const l of[-3.32,6.51]){a.box(he,l,6.88,0,.54,.36,2.33);for(const d of[-.87,.87])a.cyl(Re,l,6.865,d,.183,.694,"x")}a.box(r,5.98,5.915,0,1.31,1.96,1.621),a.box(Ht,5.95,6.021,0,1.383,1.26,1.682);for(const l of[-.84,.84])a.box(r,5.329,6.041,l,.082,1.28,.079);const s=ye(a);s.box(he,0,7.554,0,1.731,.282,1.958),s.cyl(r,0,7.967,0,.431,1.572,"z");const h=ye(s,0,7.43);for(const l of[-.508,.508])h.cyl(Ce,l,-.5,0,.029,1);const c=ye(s);c.box(r,0,0,0,1.57,.21,6.826);for(const l of[-3.24,3.24])for(let d=0;d<7;d++)c.box(d%2?He:Ce,(d-3)*.184,-.17,l,.184,.192,.216);for(const l of[h,c,s,a,i])l.finish();return l=>{const d=l.phase==="processing",u=ut(l),f=d?Math.max(0,15-l.timer*.6):u?l.millTime:0,m=(L,T)=>{const k=Ie((f-L)/T,0,1);return k*k*(3-2*k)},x=(l.tail-Ii)*m(0,1.8)*(1-m(6,3.6));a.position.z=x;const g=m(3.4,2.5),p=m(6,3.6),v=m(9.7,3.3),y=1.414+2.15*g-3.32*v;c.position.y=y+2.26+2.08*(1-m(1.8,1.6)+m(13,2)),h.scale.y=7.43-c.position.y,s.position.x=4.31*p,e.logs.visible=u&&!d,e.boards.visible=!e.logs.visible,(e.logs.visible?e.logs:e.boards).position.set(s.position.x,y,f>0?x+Ii-l.tail:0)}}function ky(n){const e=new mp({canvas:n,antialias:!0,powerPreference:"high-performance"}),t=new Yf,i=new An(41,1,.092,390),r=Up(t,i),o=Fp(t,e),a=Hp(),s=zp(a.m),h=Vp(),c=Wp(),l=Kp(),d=Ry(t,l);t.add(l.m);const u=jp(),f=Cy(),m=Py(t,u);t.add(u.m,f.m);const x=sy(t);co(c.m,_o,"three",3.75);const g=a.hose.clone();g.position.z=_t/2,h.m.add(g),t.add(a.m,h.m,c.m),iy(t);const p=ay(t),v=oy(t),y=gy(t),_=ty(t),L=Ty(t),T=My(t),k=()=>{const I=innerWidth,K=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(I*K)))),e.setSize(I,K,!1),i.aspect=I/K,i.updateProjectionMatrix()};k(),window.addEventListener("resize",k);let D=0,w;function M(I){const K=Xs(I);co(a.m,I.s,K,2.93);const J=Lt(I)?l:Ut(I)?c:h,j=Ut(I)?h:c,$=xd(I);if(co(J.m,I.car,$,3.75),l.m.visible=Lt(I),h.m.visible=!Lt(I),c.m.visible=!Fi(I)&&!Lt(I),u.m.visible=Fi(I),f.m.visible=vp(I),Fi(I)&&(co(u.m,I.tail,_h(I),3.75),rs(u,I.tail,_h(I)),u.handwheels.forEach(xe=>xe.rotation.x=I.tailBrake?0:7.78),u.link.position.x=I.paired?.14:0),f.m.visible){const xe=Za(I);co(f.m,I.electric,xe,4.04),rs(f,I.electric,xe),f.lights(S_(I)),f.link.rotation.x=ba(I)&&!xi(I)?-Math.PI/2:0,f.back.position.x=ba(I)&&xi(I)?.14:0,u.back.rotation.x=ba(I)&&xi(I)?-Math.PI/2:0}m(I),d(I),co(j.m,_o,"three",3.75),rs(a,I.s,K),rs(J,I.car,$),rs(j,_o,"three");const ce=w!==I.job||I.elapsed<=0||I.elapsed<D?1:I.elapsed-D;w=I.job,D=I.elapsed;const te=(xe,W,_e)=>xe+ri.clamp(W-xe,-ce*_e,ce*_e);if(a.link.rotation.x=te(a.link.rotation.x,I.coupled?-Math.PI/2:0,5),a.hose.visible=I.coupled,h.tail.rotation.x=te(h.tail.rotation.x,I.joined||I.paired?-Math.PI/2:0,5),j.link.position.x=I.joined?.14:0,g.visible=I.joined||I.paired,J.link.position.x=I.coupled||ba(I)&&!xi(I)?.14:0,j.handwheels.forEach(xe=>xe.rotation.x=0),J.handwheels.forEach(xe=>xe.rotation.x=te(xe.rotation.x,I.handbrake?0:7.78,14)),h.door.position.z=-3.13*I.door,a.lights(I.battery),s.update(I),y(I),p(I),v(I),L(I),T(I),_(I),ar(I)){const xe=Hr(I),W=Ye(xe.z,xe.path);o(W.x,W.z);return}const ge=Kt(I)?f.m:ai(I)&&I.phase==="done"?a.m:(I.phase==="done"||I.phase==="transfer")&&I.job!=="shed"?J.m:a.m;o(ge.position.x,ge.position.z)}function R(I,K,J){a.doors.forEach((j,$)=>{const ce=$===0?-1:1,te=I===ce?K:0,ge=ri.smoothstep(J*ce,1.08,1.35);a.panes[$].position.y=3.201-ge*1.14,j.position.set(-ce*Math.min(1,te*6)*.157,0,-1.11*te)})}return{scene:t,renderer:e,camera:i,loco:a.m,car:h.m,hopper:l.m,tank:c.m,flat:u.m,electric:f.m,worker:x,waypoint:r,controls:s,update:M,cabDoor:R}}function vi(n,e){const t=Ye(n,e);return{x:222+t.z*1.02,y:106-t.x*(t.x>0?3.65:2.48)}}function li(n,e,t){let i="";for(let r=e;r<=t;r++){const{x:o,y:a}=vi(r,n);i+=(r===e?"M":"L")+o.toFixed(1)+" "+a.toFixed(1)}return i}const Ly=n=>n==="main"||n==="relief"?269:n==="loop"?126:n==="three"?137:n==="oil"?Bn+15:n==="grain"?Ss:n?ws:190,Dy=li(!1,-97,190)+li("one",-210,268)+li("two",-210,268)+li("main",-210,266)+li("loop",-70,120)+li("three",jt,16)+li(!0,0,ws)+li("oil",on,Bn+15)+li("grain",nn,Ss),pl=vi(In,!1),mf=vi(rt,!1).x;function Sa(n,e,t,i,r=!1){const{x:o,y:a}=vi(n,e);return`<path d="M${o-12} ${a+i*12}h24" stroke="#b57929" stroke-width="5"/><text x="${r?o+25:o}" y="${a+i*(r?12:25)+4}">${t}</text>`}const Iy=Sa(or,!0,"W",1)+Sa(Ii,!0,"F",-1)+Sa(Bn,"oil","L",1)+Sa(Bo,"grain","M",-1);function lo(n,e,t,i){const{x:r,y:o}=vi(n,e),a=vi(n-1,e),s=vi(n+1,e);if(r<-12||r>512)return"";const h=Math.atan2(s.y-a.y,s.x-a.x)*180/Math.PI,c=i*1.02-.7;return`<rect fill="${t}" transform="translate(${r} ${o}) rotate(${h})" x="${-c/2}" y="-5.5" width="${c}" height="11" rx="2"/>`}function Yp(n){const e=Xs(n),t=Kt(n)||n.phase==="dispatch"||ai(n)&&n.phase==="done"||ut(n)&&n.phase==="request"?Za(n):e,i=Hr(n),r=t==="main"||t==="relief"?-210:t==="loop"?-78:-97,o=Ut(n),a=Lt(n),s="#803d21",h="#ca8417";return`<svg style="font-size:13px" viewBox="0 0 510 232" role="img" aria-label="Tracks 1 and 2 flank the island. Freight tracks 3 and 4 connect at both ends. Shed left, works below. Current route in green." text-anchor="middle">
 <path d="M${mf} 15V181" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <rect x="205" y="33" width="77" height="15" rx="3" fill="#dec89f"/>
 <text x="244" y="45">Island</text>
 <g stroke="#948670" stroke-width="3.6" fill="none">
   <path d="${Dy}"/>
   <path stroke="#116458" d="${li(t,r,Ly(t))}"/>
   <rect x="${pl.x-14}" y="${pl.y-9}" width="28" height="18" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="175" y="13">← 1</text><text x="171" y="51">2 →</text>
 <text x="321" y="75">Track 3</text><text x="369" y="101">Track 4</text>
 <text x="${pl.x}" y="131">Shed</text><text x="169" y="143">Neck</text>
 <text x="201" y="127">J3</text><text x="222" y="127">J</text>
 <text x="${mf+23}" y="13">Road</text><text x="${vi(on,!0).x}" y="138">I1</text><text x="${vi(nn,!0).x}" y="173">I2</text>
 <text x="${vi(Af,!0).x+20}" y="165">Storage</text>
 ${i?lo(i.z,i.path,"#177898",35):""}
 ${Iy}
 ${lo(n.s,e,"#bc3725",Mn)}
 ${lo(n.car,xd(n),a?"#1686aa":o?h:s,_t)}
 ${Fi(n)?lo(n.tail,_h(n),h,_t):a?"":lo(_o,"three",o?s:h,_t)}
 ${vp(n)?lo(n.electric,Za(n),"#163b81",Bi):""}
 </svg>`}function Uy(n,e,t,i=!0){var w;const r=n.phase,o=pt(n),a=vt(n),s=Ut(n),h=Lt(n),c=xs(n),l={processing:"Loading B17 and G32",bypass:"Setting the works lead",clearLoop:"Move the diesel past W signal",runround:n.timer<33?"Electric running around on 4":"Electric changing ends",arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:Xn(n)?n.exchangeDone?"Return freight leaving on 2":"Electric backing onto G32":n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:qn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",clearI2:ns(n)?"Set I2 for the elevator":"Pull H43 clear of I2",hatch:"Align hatch "+(n.bays+1)+" at elevator M",filling:"Loading hatch "+(n.bays+1),stow:Xn(n)?"Leave room beyond G32":h?"Leave H43 on track 3":"Leave both wagons on track 3",dispatch:Xn(n)?"Call for the run-around":"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:h?"Setting I2 for M":"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 4",request:h?"Collect H43 beyond I2":ut(n)?"Receive B17 and G32 on 3":Ui(n)?"Collect B17 and G32":s?"Track 4 → Oil depot L":a?"Shed → Track 4":o?"Warehouse W → Track 3":"Track 4 → Warehouse W",approach:Ns(n)?n.coupled?"Release "+c+"’s handbrake":"Couple "+c:"Approach "+c,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Oi(n)?"Stop clear of the road":o||ut(n)?"Pull clear of J3":"Pull clear of the points",setting:s||ut(n)?"Setting the works lead":o?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:s||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":qn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:s?"Pull clear of the pump":a?"Return to the shed":o?"Pull the diesel clear of J3":"Pull clear of the platform",done:Xn(n)?"B17 and G32 departed on 2":h?"H43 departed · 32 t of wheat":ut(n)?"G32 at F · B17 at W":Ui(n)?"Electric freight departed":s?"T21 empty at depot L":a?"Diesel secured in the shed":o?"B17 and T21 on track 3":"B17 delivered to warehouse W"},d=r==="spot"&&!s&&!n.paired&&!nt(n),u=r==="spot"&&(n.heldRoad||qs(n))&&!Qa(n),f=r==="returnGate"&&e.seated&&n.s>yo+4,m=f||!nt(n)&&(r==="shove"||d||u);let x=Fr(n)&&!d?"Reopen the road":l[r];f&&(x="Draw up short of the gate"),u&&(!nt(n)||!n.heldRoad)&&(x="Move clear of the works gate");const g=No(n);g&&nt(n)&&(x={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[g]);const p=(M,R,I)=>({objective:x,key:M,hint:R,metres:I});if(e.busy)return p("",e.isFlagman?n.signalling?"Boarding step":"Stepping down":e.seated?"Boarding":"Climbing down");if(t!=null&&t.changingSide)return p("","Walking around the train");if(n.gateMotion){const M=n.gateMotion>0;x=(M?"Opening ":"Closing ")+(a?"shed doors":"works gate");const R=a?n.shedDoors:n.worksGate;return p("",Math.round(100*(M?R:1-R))+"%")}if(n.overrun&&e.seated)return x=n.incident,n.v!==0?n.overrun.direction===n.dir?p("","Emergency braking"):p("Space","Brake once clear"):n.overrun.direction===n.dir?p("KeyX","Reverse to clear the limit"):p("KeyW","Move back clear");if(r==="processing")return x=n.timer<15?"Unloading B17 at W":"Loading the return freight",p("KeyC",(e.outside?"Cab view":"Watch loading")+" · "+Math.ceil(vh-n.timer)+" s");if(r==="bypass")return p("","Wait for J3 and J");if(Kt(n)){if(ar(n))return x="Waiting for passenger train",p("KeyC",e.outside?"Cab view":"Follow passenger train");const M=zi(n);if(t!=null&&t.manual&&!M)return p("KeyT","Return to driver");if(!M)return p("KeyC",e.outside?"Cab view":"Follow electric");if(x={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to "+(xi(n)?"G32":c),release:"Release "+c+"’s handbrake"}[M],t&&!t.clearsDeparture(n)&&!n.signalling)return p("KeyT","Step off the departing train");if(e.seated)return t!=null&&t.auto?p("","Flagman at work"):p("KeyK","Send flagman · T to take over")}if(r==="throw")return p("","Wait for the horizontal bar");if(r==="filling"){const M=bp(n);return x="Hatch "+(n.bays+1)+" · "+M.tonnes.toFixed(1)+" / "+2*yp+" t",p("KeyC",e.outside?"Cab view":"Watch the spout")}if(r==="transfer"){const{time:M,tonnes:R}=wp(n);return x=M<3?"Connecting the hose":M>=15?"Stowing the hose":"Oil received · "+R.toFixed(1)+" / "+Nh+" t",p("KeyC",e.outside?"Cab view":"Watch the pump")}if(r==="done")return p("KeyO",a?"Shed record":o?"Departure record":"Delivery record");if(r==="protect"&&!fn(n)||r==="setting")return p("",r==="protect"?"Wait for crossing green":"Wait for the signal");const v=m?null:e.workHere(n);if(t!=null&&t.returning&&e.seated)return p("",t.walking?"Flagman walking to the step":"Flagman boarding");if(t!=null&&t.auto)return p("","Flagman at work");if(n.signalling){if(nt(n)&&v)return p("KeyE",v==="points"?"Step down at "+(h?"I2":"I1"):Oi(n)?"Step down at the crossing":"Step down to work");if(!i)return p("KeyT","Return to driver");if(!Un(n)){if(r==="cold"||r==="shutdown"||n.parked)return p("KeyT","Return to driver");if(r==="hatch"&&$a(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(nt(n)&&(r==="request"||r==="dispatch"||r==="neck"||r==="draw"&&ns(n)))return p("KeyR","Call station");if(nt(n)&&Na(n)!==n.dir)return p("KeyX","Change direction");const I=(w=Fo(n))==null?void 0:w.gap;return n.v&&(ns(n)||v||I!==void 0&&I<=bh(n))?p("Space","Signal stop",I):I!==void 0&&Fa(n)==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",I):!n.power&&!n.v?p("KeyW","Signal approach",I):p("KeyT","Return to driver",I)}const M=Math.max(0,qt(n)-n.s);if(x=r==="fetch"?"Flagman · G32":"Flagman · T21",qn(n)&&nt(n))return p("KeyE","Step down to couple",0);if(n.flag==="stop"&&!nt(n))return p("","Stopping",M);const R=Fa(n);return R==="stop"?p("Space","Signal stop",M):R==="slow"&&n.flag!=="slow"?p("KeyS","Signal slow",M):n.flag==="stop"?p("KeyW","Signal approach",M):p("",n.flag==="slow"?"Watch the buffer gap":r==="fetch"?"Approaching G32":"Approaching T21",M)}if(!e.seated){if(e.outside)return p("KeyC","Return to first person");if(e.isFlagman&&!v){if(e.nearestStep(n))return p("KeyG","Board corner step");if(!nt(n)||r==="request"||r==="dispatch")return p("KeyT","Return to driver")}const M=e.destinationNow(n);if(M==="path"||M==="bend")return x=M==="bend"?"Follow the curve":o?"Walk to the crossing path":"Walk back across the road",p("KeyQ","Face the path",e.distance(M,n));const R={step:"corner step",points:h?"I2 lever":"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:r==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:Kt(n)?"electric coupling":"diesel coupling"};if(!e.near(M,n))return x="Walk to the "+R[M],p("KeyQ","Face "+R[M],e.distance(M,n));const I={step:"Board corner step",points:h?"Set I2 for M":"Set I1 for L",couple:"Couple "+(xi(n)?"G32":c)+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:Kt(n)?"Uncouple the electric":"Uncouple the diesel",join:r==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:r==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return p("KeyE",I[M])}if(Oi(n)&&Fr(n)&&nt(n))return p("KeyT","Work from the last wagon");if(r==="fetch"&&qn(n)&&nt(n))return p("KeyK","Send flagman to G32");if(g&&nt(n))return p("KeyE","Climb down");if(r==="cold"){if(!n.battery)return p("KeyY","Connect battery");if(n.starter)return p("","Cranking");if(!n.running)return p("KeyY","Start diesel");if(n.air<1)return p("","Building air · "+Math.floor(n.air*100)+"%")}if(r==="shutdown")return n.parked?p("KeyY",n.running?"Stop diesel":"Isolate battery"):p("KeyP","Set engine handbrake");if(n.parked)return p("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!nt(n))return p("Space","Set at least 50% brake");if(r==="hatch"&&$a(n)&&nt(n))return p("KeyR","Load hatch "+(n.bays+1));if(r==="neck"&&nt(n))return p("KeyR","Request the neck");if(r==="dispatch")return p("KeyR",Xn(n)?"Clear the electric via 4":"Call electric locomotive");if(r==="request")return p("KeyR",ut(n)?"Admit inbound freight":o?"Request "+c+" release":"Radio for track 4");const y=Un(n)&&Fa(n)==="stop",_=Math.abs(n.s-qt(n)),L=n.v*(qt(n)-n.s)>0,T=r==="approach"||Un(n),k=L&&_<=bh(n)+Math.abs(n.v)*.46&&(!T||Math.abs(n.v)*3.6>3);if(!nt(n)&&(!m&&ns(n)||v||y||k||m&&(_<1||n.v!==0&&(n.s-qt(n))*n.v>0)))return p(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-qt(n)));if(v==="points"&&t&&nt(n))return p("KeyT","Work "+(h?"I2":"I1")+" as flagman");if(v)return p("KeyE","Climb down");if(ns(n)&&r==="draw")return p("KeyR",o?"Request track 3":s||ut(n)?"Request works lead":"Request route to W");const D=Math.abs(n.s-qt(n));if(Na(n)!==n.dir)return nt(n)?p("KeyX",Na(n)===1?"Select reverse":"Select forward",D):p("Space","Stop to change direction",D);if(!n.power&&!n.v)return p("KeyW",n.dir===1?"Reverse slowly":"Apply power",D);if(n.brake===1)return p("","Braking",D);if(Math.abs(n.v)*3.6>yh(n)+.3&&n.brake<.5)return p("BracketRight","Ease down",D);if(r==="withdraw"&&!o&&!a&&D>16&&n.power===1)return p("","Pull clear",D);if(r==="approach"&&!Ns(n)&&D<16)return p("","Close the buffer gap",D);if((r==="stage"||r==="withdraw"&&a)&&D<4)return p("","Watch the buffers",D);if(r==="hatch"&&D<10)return p("","Creep to the spout",D);if(s&&r==="pump"&&D<4)return p("","Watch the pump",D);if((s||n.paired)&&r==="spot"&&D<3)return p("","Stop clear of the road",D);if(r==="spot"&&D<3)return p("","Watch the door mark",D);if(n.power<3&&D>16&&Math.abs(n.v)*3.6<10&&!n.brake)return p("KeyW","Increase power",D);if(Un(n)&&D>11&&!e.external){if(!e.rear)return p("KeyF","Look back for flags",D);const M=(t==null?void 0:t.person.corner.side)??1;if(e.stance!==M*2)return p(M>0?"LeftWindow":"RightWindow","Lean out for flags",D)}return Un(n)&&D<=11?p("","Watch the buffer gap",D):!e.external&&Math.abs(e.stance)<2&&n.dir===1&&n.coupled?p("KeyC","View leading wagon",D):!e.external&&e.rear!==(n.dir===1)?p("KeyF",e.rear?"Look ahead":"Look back",D):p("",r==="pump"?"Approaching pump L":r==="spot"?"Approaching the platform":r==="withdraw"?"Withdrawing":r==="assemble"?"Approaching T21":r==="fetch"?"Approaching G32":r==="mill"?"Approaching the crane":"Watch the clearance",D)}function Ny(n){const e=pt(n),t=Lt(n)?[["Couple H43 on the storage track and release its handbrake",["request","approach"]],["Pull clear of I2 and set the lever for M",["clearI2","throw"]],["Stop under the spout. Radio to fill hatch 1",n.bays===0?["hatch","filling"]:[]],["Advance 5.5 m. Stop and radio to fill hatch 2",n.bays===1?["hatch","filling"]:[]],["Draw up to the gate. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Cross, close the gate and release traffic",n.heldRoad?["draw"]:[]],["Pull clear of J3 and request track 3",n.heldRoad?[]:["draw","setting"]],["Secure H43 between T3 and the road, then detach",["stow"]],["Withdraw clear of J3 and call for pickup",["withdraw","dispatch"]],["Couple the electric and release H43",["departure"]]]:ut(n)?[["Radio for the electric freight on track 3",["request"]],["Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||qs(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:Ui(n)?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Couple the electric and release B17",["departure"]]]:Ut(n)?[["Request track 4 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:vt(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 4, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:e?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]];n.job==="roundtrip"&&(n.returning?(t.splice(-4,4,["Leave B17 and G32 at the T3 end, with room for the electric beyond G32",["stow"]],["Withdraw clear of J3 and wait for the works lead",["withdraw","bypass"]],["Park the diesel past W, short of the road",["clearLoop"]],["Radio for the run-around via track 4",["dispatch","runround"]],["Couple the electric to G32 and release B17 for track 2",["departure"]]),t.unshift(["Received B17 and G32 on 3 and exchanged both loads at F and W",[]])):t.push(["Wait for sawn boards and six return pallets",["processing"]],["Collect B17 and G32 for the return via track 2",[]]));const i=n.phase==="done",r=i?t.length:Fi(n)||Lt(n)?t.findIndex(([,m])=>m.includes(n.phase)):n.phase==="assemble"&&qn(n)?5:Oi(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:t.findIndex(([,m])=>m.includes(n.phase)),o=t.map(([m],x)=>`<div class="entry ${r>x?"done":r===x?"active":""}"><strong>${m}</strong><span>${r>x?"✓":r===x?"Current":""}</span></div>`).join(""),a=n.job==="roundtrip"?"<strong>1 → 3 → F and W → 3 → 2</strong><br>Deliver logs and packaging. Collect boards and six pallets. The electric runs around on 4.":Lt(n)?"<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.":ut(n)?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":Ui(n)?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Ut(n)?"<strong>Track 4 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":vt(n)?"<strong>Engine shed → Track 4 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":e?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 4</strong><br>B17 · 8 pallets of packaging · Warehouse W",s=Xn(n)?"B17 and G32 returned with the same electric via track 2.":Lt(n)?"Electric departed with H43 carrying 32 t of wheat.":ut(n)?"G32 delivered to F and B17 to W.":Ui(n)?"Electric departed with B17 and G32.":Ut(n)?"Depot L received 24 t. T21 empty, hose stowed.":vt(n)?"B17 secured on track 4. Diesel shut down and shed closed.":e?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.",h=i?`<p>${s} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:"<p>"+a+"</p>",c=Lt(n)?"Red diesel · Turquoise H43 · Blue electric · Green route":Fi(n)?"Red diesel · Blue electric · Brown B17 · Gold G32":"Red diesel · Brown B17 · Gold T21 · Green route",l=Hr(n),d=m=>Math.floor(m/60)+":"+String(Math.floor(m%60)).padStart(2,"0"),u=(n.booked-wo)/Us,f=i?"":"<p>Shift "+d(n.elapsed)+" · "+(l?"Passenger "+(l.docked?"at platform ":"on ")+(l.path==="one"?"1":"2")+" · ":"")+"Next passenger "+d(n.booked)+" on "+(gp(u)==="one"?"1":"2")+(n.booked<=n.elapsed?" · held":"")+"</p>";return h+Yp(n)+f+o+(i?"":"<p>"+c+"</p>")}const Fy=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio for a route or a hopper fill","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Switch driver and flagman at any time","T"],["Send flagman to the current task","K"],["Change riding side at rest","U"],["Board nearest corner step / step down","G"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,e])=>'<div class="entry"><span>'+n+"</span><strong>"+e+"</strong></div>").join("")+"<p>A and D follow the view. Press the opposite key to return to the desk. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. The gauge follows cylinder pressure. Allow time for it to build or release. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class Jp{constructor(){ze(this,"muted",!1);ze(this,"audio");ze(this,"bus");ze(this,"motor");ze(this,"tremolo");ze(this,"gain")}close(){var e;(e=this.audio)==null||e.close()}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=.3,t.connect(e.destination);const i=this.gain=e.createGain();i.gain.value=0,i.connect(t);const r=this.motor=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=e.createOscillator(),a=e.createGain();o.frequency.value=8.75,a.gain.value=.03,o.connect(a).connect(i.gain),this.tremolo=a,o.start()}update(e,t){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(t||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(e.running||e.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(e.starter?12+(1.7-e.starter)*6:31+e.power*5+Math.abs(e.v),r,.31),this.gain.gain.setTargetAtTime(e.running?.09+e.power*.014:e.starter?.106:0,r,.28)}tone(e,t=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),a=r.createGain(),s=r.currentTime;o.type="triangle",o.frequency.value=e,a.gain.value=0,a.gain.linearRampToValueAtTime(i,s+.012),a.gain.setValueAtTime(i*.81,s+t*.63),a.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(a).connect(this.bus),o.start(),o.stop(s+t)}}function Oy(){const n=U=>document.getElementById(U),e=(U,se)=>{U.textContent!==se&&(U.textContent=se)},t=n("game"),i=n("loading");function r(){try{return ky(t)}catch(U){throw i.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",U}}const o=r(),a=new Jp,s=Ia();o.update(s);const h=()=>new X_(o.camera,o.loco,Lt(s)?o.hopper:Ut(s)?o.tank:o.car,Fi(s)?o.flat:Ut(s)?o.car:o.tank,s,o.electric);let c=h(),l=new sf(h(),s);const d=()=>l.view(c,s),u=()=>Uy(s,d(),l,c.seated&&!c.busy),f=new Set,m=n("panel"),x=n("action"),g=n("primary"),p=n("secondary");let v=0,y=0,_=0,L=performance.now();function T(U,se=2.4){e(n("notice"),U),v=se}const k={delivery:{num:"07",name:"Deliver B17",desc:"Track 4 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 4 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 4 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup",next:"grain"},grain:{num:"13",name:"Load the grain hopper",desc:"Storage → Grain elevator M → Track 3 · 32 t of wheat",next:"roundtrip"},roundtrip:{num:"14",name:"Turn the freight around",desc:"Receive on 3 · Serve F and W · Run around via 4 · Return on 2"}},D=U=>k[U].num,w=U=>"industry/order-"+D(U)+"/v1",M="industry/last-order";function R(){try{localStorage.setItem(M,s.job),s.phase==="done"||s.phase==="request"&&!vt(s)&&!l.manual&&!s.signalling&&!c.seated&&!l.changingSide&&!l.moved||s.phase==="cold"&&!c.seated&&!s.battery&&!l.moved&&s.elapsed===0?localStorage.removeItem(w(s.job)):localStorage.setItem(w(s.job),JSON.stringify({sim:s,crew:l.save(),seated:c.seated,position:c.pos.toArray(),yaw:c.yaw,pitch:c.pitch,stance:c.stance}))}catch{}y=s.elapsed}function I(U){try{const se=localStorage.getItem(w(U));if(!se)return;const ae=JSON.parse(se),C=C_(U,ae.sim);return C.job!==U||!Object.keys(Ia()).every(ee=>typeof C[ee]==typeof s[ee])||!["arrival","processing","bypass","clearLoop","runround","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","clearI2","hatch","filling","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(C.phase)||!Array.isArray(C.traffic)||C.traffic.length!==3||!C.traffic.every(Number.isFinite)?void 0:{...ae,sim:C}}catch{return}}function K(U,se=!0){var C;j();const ae=se?I(U):void 0;Object.assign(s,Ia(U),ae==null?void 0:ae.sim),_=v=0,y=s.elapsed,o.update(s),c=h(),l=new sf(h(),s),l.restore(ae==null?void 0:ae.crew),document.title="Industry · Order "+D(U),e(n("wagonCode"),Fi(s)?"B17 + G32":xs(s)),e(n("orderNumber"),"Order "+D(U)),ae&&(ae.seated||!nt(s)?c.board(s,!0):(c.pos.copy(c.destination("ladder",s)),Array.isArray(ae.position)&&ae.position.length===3&&ae.position.every(Number.isFinite)&&c.restorePosition(ae.position,!((C=ae.crew)!=null&&C.corner)),c.fov=65),Number.isFinite(ae.yaw)&&Number.isFinite(ae.pitch)&&(c.yaw=ae.yaw,c.pitch=ae.pitch,c.seated&&[-2,-1,0,1,2].includes(ae.stance)&&(c.stance=ae.stance))),d().update(0,s,f),o.worker(s,l,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===l.person&&c.seated?l.person.corner.side*2:c.headX),R(),ae&&(o.renderer.render(o.scene,o.camera),Z(),$("saved"))}function J(){let U="delivery";try{const se=localStorage.getItem(M);se&&Object.hasOwn(k,se)&&(U=se)}catch{}K(U)}function j(){m.close(),f.clear(),L=performance.now(),a.update(s,!1)}function $(U){const se=s.phase==="done",ae=pt(s),C="Order "+D(s.job),ee={rules:"Yard rulebook",order:se?vt(s)?"Shed record":ae?"Departure record":"Delivery record":"Shunting order "+D(s.job),controls:"Controls",pause:"Paused",restart:"Restart order "+D(s.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};e(n("heading"),ee[U]);const X=n("content"),P=U==="jobs";if(m.classList.toggle("rules",U==="rules"),U==="rules"){X.replaceChildren();const N=document.createElement("a");N.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",N.target="_blank",N.rel="noopener",N.textContent="Illustrated rulebook (PDF)",X.append(N),X.insertAdjacentHTML("beforeend",Yp(s));for(const z of Sh.trim().split(/\n\n+/).slice(1)){const H=z.startsWith("## "),ie=document.createElement(H?"h2":"p"),ue=z.startsWith("Red above")?"red":z.startsWith("Vertical white")?"rail":z.startsWith("One yellow flag")?"flag":"";if(ue){const S=document.createElement("span");S.className="swatch "+ue,ie.append(S)}ie.append(z.replace(/^## /,"")),X.append(ie)}}else if(P){X.innerHTML="";const N=document.createElement("button");N.className="choice",N.innerHTML="<strong>Yard editor</strong><b>Open</b><span>Draw a layout or drive an open shift</span>",N.onclick=()=>n("yards").click(),X.append(N);for(const z of Object.keys(k)){const H=document.createElement("button");H.className="choice";const ie=z===s.job,ue=ie?se?"Complete":"Current":I(z)?"Resume":"Start",{name:S,desc:b}=k[z];H.innerHTML=`<strong>${D(z)} · ${S}</strong><b>${ue}</b><span>${b}</span>`,H.onclick=()=>ie?j():K(z),X.append(H)}}else X.innerHTML=U==="controls"?Fy:U==="pause"?"<p>"+C+" · "+u().objective+"</p>":U==="restart"?"<p>This clears your progress on "+C+".</p>":Ny(s);const A=se&&U==="order"?k[s.job].next:void 0;e(g,U==="restart"?"Restart":U==="controls"||U==="rules"||P?"Close":A?A==="collection"?"Collect B17":"Start order "+D(A):se?"Return to yard":"Resume"),g.onclick=U==="restart"?()=>K(s.job,!1):A?()=>K(A):j,p.hidden=!1,U==="rules"||U==="controls"?(e(p,U==="rules"?"Controls":"Rulebook"),p.onclick=()=>$(U==="rules"?"controls":"rules")):U==="restart"?(e(p,"Cancel"),p.onclick=j):U==="pause"||U==="saved"||P||se?(e(p,"Restart order"),p.onclick=se?()=>K(s.job,!1):()=>$("restart")):(e(p,U==="order"?"Controls":C),p.onclick=()=>$(U==="order"?"controls":"order")),f.clear(),R(),a.update(s,!0),n("tooltip").hidden=!0,m.open||m.showModal(),m.scrollTop=0,g.focus({preventScroll:!0})}m.oncancel=U=>{U.preventDefault(),j()},m.onclick=U=>{U.target===m&&!m.matches(":hover")&&j()};function ce(U){var se;if(((se=s.overrun)==null?void 0:se.direction)===s.dir&&U)return T("Reverse and move back clear first.");if((l.returning||l.changingSide||l.person.busy)&&U)return T("Wait for the flagman to board.");wd(s,U)?a.tone(122,.053,.09):T(s.parked?"Release the engine handbrake first.":s.phase==="request"?"Call by radio first.":s.handbrake&&s.coupled?"Release "+xs(s)+"’s handbrake first.":"Wait for the route.")}function te(U){if(a.start(),m.open){U==="KeyL"&&!m.classList.contains("rules")?$("rules"):U==="KeyJ"&&n("heading").textContent!=="Shunting jobs"?$("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(U)&&j();return}if(U==="KeyM"){a.muted=!a.muted,a.muted||a.start(),n("wave").setAttribute("d",a.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(U==="Escape")return $("pause");if(U==="KeyL")return $("rules");if(U==="KeyH")return $("controls");if(U==="KeyO")return $("order");if(U==="KeyT"){l.swap(s),f.clear(),fe=void 0,v=0,R();return}if(d().busy)return;if(U==="KeyC")return d().toggle();if(U==="KeyJ")return $("jobs");if(s.phase==="done")return;if(U==="KeyU"){l.changeSide(s)?(f.clear(),R()):T(nt(s)?"No clear path around the train.":"Stop and set the brake first.");return}if(U==="KeyK"){l.assign(s)?(f.clear(),R()):T("No work to assign here.");return}if(l.changingSide&&U!=="Space")return;const se=d().workHere(s);if(s.signalling){if(U==="KeyF")return l.person.watchDriver();if(U==="KeyE"||U==="KeyG"){l.stepDown(s)?(f.clear(),R()):T(nt(s)?"Move the step clear of the obstruction.":"Stop and set the brake first.");return}if(U==="Space"||U==="KeyW"||U==="KeyS"){if(!c.seated||c.busy)return T("The driver must be in the cab.");N_(s,U==="Space"?"stop":U==="KeyS"?"slow":"approach")?a.tone(488,.13):T("Check the route and brakes.");return}if(!c.seated||c.busy||U!=="KeyX"&&U!=="KeyR")return}if(l.manual&&U==="Space"&&c.seated){oi(s);return}if(l.manual&&U==="KeyR"&&c.seated&&!c.busy&&$u(s)){a.tone(774,.14),R();return}if(!(l.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow","Space"].includes(U))){if(!c.seated||l.manual){const ae=d(),C=ae.destinationNow(s);if(U==="KeyQ")return ae.face(C,s);if(U!=="KeyE"&&U!=="KeyG")return;if(ae.outside)return ae.toggle();if(l.manual&&(U==="KeyG"||!se&&ae.nearestStep(s))){l.board(s)?(f.clear(),R()):T("Stand beside a step on a stopped vehicle.");return}if(U!=="KeyE")return;if(!l.manual&&se&&!vt(s)&&ae.near("ladder",s)&&!ae.near(se,s)){ae.board(s),R();return}if(s.gateMotion||C==="path"||C==="bend")return;if(s.phase==="protect"&&!fn(s))return T("Wait for crossing green.");if(!ae.near(C,s))return T("Walk closer. Q faces the marker.");if(C==="step")return T("Stand closer to a corner step.");if(C==="ladder"){ae.board(s),R();return}if(se&&!l.clearsDeparture(s))return T("Step down from the departing train first.");se&&ae.operate(s)&&(se==="reopen"&&T("Road traffic released."),s.gateMotion&&ae.face(se,s),a.tone(184,.18),a.tone(77,.32),R());return}if(!(Kt(s)&&!["KeyE","KeyG","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(U))&&!(s.phase==="transfer"||s.phase==="filling"||s.phase==="throw"))switch(U){case"KeyP":I_(s)?(a.tone(110),R()):T(nt(s)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!vt(s)||!["cold","shutdown"].includes(s.phase))return T("Use the shed for start and shutdown.");if(U==="BatterySwitch"!=(s.phase==="cold"?!s.battery:!s.running))return T(s.phase==="cold"?s.battery?"Use the starter.":"Connect the battery first.":s.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":U_(s)?(a.tone(176),R()):s.phase==="shutdown"&&!s.parked&&T("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":oi(s,Math.round(s.brake*100+(U==="BracketRight"?20:-20))/100),a.tone(93,.069);return;case"KeyI":return c.toggleBuffers();case"KeyV":return c.togglePoints();case"KeyA":case"KeyD":return c.shift(c.viewSide(U==="KeyA"?-1:1),f.has("ShiftLeft")||f.has("ShiftRight"));case"KeyZ":return c.shift(0);case"LeftWindow":return c.shift(c.viewSide(-1),!0);case"RightWindow":return c.shift(c.viewSide(1),!0);case"KeyG":case"KeyE":if(!nt(s))return T("Stop and set the brake to climb down.");if(s.phase==="setting")return T("Wait for the signal.");if(!c.canLeave(s))return T("Move the cab clear of the crossing.");c.leave(s),R();return;case"KeyW":ce(s.power+1);return;case"KeyS":ce(s.power-1);return;case"Space":oi(s),a.tone(82,.15);return;case"KeyX":Tp(s)?a.tone(146):T(nt(s)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return c.turn();case"KeyB":a.tone(392,.74,.33),a.tone(311,.75,.32);return;case"KeyR":{const ae=s.phase==="hatch";$u(s)?(a.tone(774,.14),T(s.phase==="runround"?"Track 4 reserved. C to follow the electric.":ae?"Spout lowering. Keep the brake set.":Kt(s)?"Track 3 reserved for the electric. C for a lineside view.":s.phase==="approach"?pt(s)?xs(s)+" released. Check the rear window.":c.rear?"Track 4 clear.":"Track 4 clear. Press F to look back.":s.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),R()):T(s.phase==="hatch"?"Align the hatch under the spout and stop with at least 50% brake.":"Stop clear of the points before calling.");return}}}}for(const U of document.querySelectorAll("[data-key]"))U.onclick=()=>te(U.dataset.key);x.onclick=()=>te(u().key),window.addEventListener("keydown",U=>{U.altKey||U.ctrlKey||U.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLKU]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(U.code)||m.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(U.code)||(U.preventDefault(),!U.repeat&&(f.add(U.code),te(U.code)))}),window.addEventListener("keyup",U=>f.delete(U.code)),window.addEventListener("blur",()=>{f.clear(),!m.open&&(s.power||s.v)&&$("pause")}),document.addEventListener("visibilitychange",()=>{document.hidden&&!m.open&&s.phase!=="request"&&s.phase!=="done"&&$("pause")}),window.addEventListener("pagehide",R);const ge=new lp,xe=new Te,W=n("tooltip");function _e(U){if(!c.seated||l.occupied||s.signalling||c.busy||c.external||Math.abs(c.headX)>1.29||m.open)return;xe.set(2*U.clientX/innerWidth-1,1-2*U.clientY/innerHeight),ge.setFromCamera(xe,o.camera);const se=ge.intersectObjects(o.controls.targets,!1)[0];return se&&o.controls.keys.get(se.object)}let fe;t.onpointerdown=U=>{fe||U.button!==0||m.open||(a.start(),t.setPointerCapture(U.pointerId),fe={id:U.pointerId,x:U.clientX,y:U.clientY,start:U.clientY,control:_e(U),notch:s.power,brake:s.brake,moved:!1},W.hidden=!0)},t.onpointermove=U=>{if(!fe){const C=_e(U);t.style.cursor=C?"pointer":"grab",W.hidden=!C,C&&(e(W,C+(C==="Power"||C==="Brake"?" · Drag":"")),W.style.left=Math.min(innerWidth-130,U.clientX)+"px",W.style.top=Math.min(innerHeight-52,U.clientY)+"px");return}if(U.pointerId!==fe.id||m.open)return;const se=U.clientY-fe.start,ae=Math.max(13,innerHeight*.027);if(fe.control){if(fe.moved||(fe.moved=Math.abs(se)>4),fe.moved&&fe.control==="Power"){const C=Ie(fe.notch-Math.round(se/ae),0,5);s.power!==C&&ce(C)}fe.moved&&fe.control==="Brake"&&oi(s,fe.brake+se/(4*ae))}else d().drag(U.clientX-fe.x,U.clientY-fe.y);fe.x=U.clientX,fe.y=U.clientY},t.onpointerup=U=>{if((fe==null?void 0:fe.id)!==U.pointerId)return;const{control:se,moved:ae}=fe;fe=void 0,!ae&&se&&!m.open&&te({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[se])},t.onlostpointercapture=()=>{fe=void 0},t.onpointerleave=()=>{W.hidden=!0},t.onwheel=U=>{d().outside&&(d().zoom=Ie(d().zoom+U.deltaY*.0012,.51,2.42))};const ke=x.querySelector("b"),Ee=x.querySelector("kbd"),F=n("forward");F.onpointerdown=U=>{F.setPointerCapture(U.pointerId),f.add("KeyW")},F.onlostpointercapture=()=>f.delete("KeyW");const O=n("turn");function Z(){const{objective:U,key:se,hint:ae,metres:C}=u(),ee=s.phase==="done",X=d(),P=c.seated&&!c.busy&&!ee&&!l.manual&&s.phase!=="processing"&&s.phase!=="transfer"&&s.phase!=="filling"&&!Kt(s),A=P&&!s.signalling,N=!l.changingSide&&(!c.seated||l.manual)&&!X.busy&&!X.outside&&!ee&&!s.gateMotion&&!(s.phase==="protect"&&!fn(s)),z=l.showingFlag(s);n("crew").hidden=!1;const H=l.manual||s.signalling,ie=l.manual&&X.nearestStep(s);n("assign").hidden=!vs(s)||l.auto||l.changingSide||l.person.busy,n("flank").hidden=ee||!nt(s)||l.changingSide||l.auto||l.person.busy||s.gateMotion!==0||Kt(s)&&!zi(s)||l.deployed&&!ie,n("step").hidden=ee||!H||X.busy||l.changingSide||!nt(s)||!ie&&!s.signalling,e(n("step"),s.signalling?"G · Step down":"G · Board step"),e(n("swap"),H?"T · Driver":"T · Flagman");const ue=n("aspect");if(ue.hidden=!z,!ue.hidden){const Q=Sd(s);ue.dataset.flag!==Q&&(ue.dataset.flag=Q),e(ue.querySelector("span"),q_[Q]+(s.signalling||!Fo(s)?"":" · "+Fo(s).name))}n("flags").hidden=!s.signalling||!c.seated||c.busy||ee||Kt(s)||!!vs(s)||s.phase==="filling"||s.phase==="throw",n("park").setAttribute("aria-pressed",String(s.parked)),n("buffers").setAttribute("aria-pressed",String(c.buffers)),e(n("buffers"),c.buffers?"Cab":"Buffers"),e(n("objective"),U);const S=n("crossing");if(S.hidden=!(s.heldRoad||s.phase==="returnGate"||s.phase==="shove"||qs(s)),!S.hidden){const Q=fn(s);S.classList.toggle("clear",Q);const me=s.gateMotion?s.gateMotion>0?"opening":"closing":s.worksGate?"open":"closed";e(S,(Q?"Crossing green":s.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+me)}n("distance").hidden=C===void 0,C!==void 0&&e(n("distance"),C.toFixed(C<10?1:0)+" m"),n("drive").hidden=!A||l.auto||["cold","shutdown"].includes(s.phase),n("instruments").hidden=!P,n("look").hidden=!A&&!s.signalling,n("points").hidden=n("buffers").hidden=!A,n("leave").hidden=!A||!c.canLeave(s)||l.auto,s.signalling&&!P&&e(O,"Change view"),n("windows").hidden=!A||c.external,n("groundhelp").hidden=n("walk").hidden=!N;const b=d().workHere(s);n("inspect").hidden=l.auto||!N||!b||!X.near(b,s);const V=X.destinationNow(s);if(o.waypoint(N&&s.phase!=="throw"&&!l.auto&&!X.near(V,s)&&(V!=="step"||nt(s)&&s.phase!=="request"&&s.phase!=="dispatch")?X.destination(V,s):void 0),n("notice").hidden=v<=0||c.busy,(!A||c.external||Math.abs(c.headX)>1.29)&&(W.hidden=!0),P){e(n("amount"),Math.round(100*s.brake)+"%"),n("points").setAttribute("aria-pressed",String(c.points)),e(n("points"),c.crossing?"Cab":c.points?"Frog":md(s)?Lt(s)?"Points I2":"Points I1":cs(s)?"Points J3":"Points J");for(const[me,le]of["left","desk","right"].entries())n(le).setAttribute("aria-pressed",String(Math.sign(c.stance)===c.viewSide(me-1)));e(n("speed"),(Math.abs(s.v)*3.6).toFixed(1)),e(n("limit"),"Guide "+Number(yh(s).toFixed(1))+" km/h"),n("speed").classList.toggle("above",Math.abs(s.v)*3.6>yh(s)+.05),e(n("direction"),s.parked?"PARK":s.dir===1?"REV":"FWD"),n("power").style.width=s.power*20+"%",n("brake").style.width=Math.round(100*s.pressure)+"%";const Q=X.corner.vehicle==="engine"&&X.corner.end<0?X.rear:!X.rear;e(O,s.signalling?Q?"Look along track":"Look at driver":c.rear?"Look ahead":"Look back")}x.disabled=!se,Ee.hidden=!se,e(ke,ae),e(Ee,se==="BracketRight"?"]":se==="LeftWindow"?"A ×2":se==="RightWindow"?"D ×2":se.replace("Key",""))}function oe(U){const se=Ie((U-L)/1e3,0,.16);if(L=U,!m.open){_+=se;const ae=s.phase,C=s.holds,ee=s.violations,X=s.penalty;for(;_>=kt;)B_(s),l.update(s,kt)&&(a.tone(184,.16),R()),_-=kt;l.blocked&&(T("Flagman blocked. Press T to take over."),l.blocked=!1),ae!==s.phase&&((s.phase==="transfer"||s.phase==="done")&&(c.points=c.crossing=c.buffers=!1),s.phase==="done"&&(!vt(s)&&!Ut(s)&&!ai(s)&&T("C · "+(pt(s)?"View departure pair":"View unloading"),7),a.tone(780,.21)),s.phase==="approach"&&ae==="processing"&&T("Loads ready. Collect B17, then G32."),s.phase==="clearLoop"&&T("Works lead set. Move the diesel clear of track 4."),s.phase==="approach"&&ut(s)&&T("Electric clear. Collect both wagons on track 3."),(s.phase==="shove"||s.phase==="assemble"||s.phase==="stow")&&(T((pt(s)?"Track 3":Ut(s)||ut(s)?"Works lead":"Route W")+" set. Check the signal."),a.tone(780,.18)),s.phase==="hatch"&&T(s.bays?"16 t loaded. Advance to hatch 2.":"I2 set for M. Stop at hatch 1."),s.phase==="returnGate"&&Lt(s)&&T("32 t loaded. Spout clear."),s.phase==="pump"&&T("I1 set for L. Horizontal bar."),ae==="protect"&&(s.phase==="spot"||s.phase==="neck")&&T("Crossing clear. Gate open."),R()),X!==s.penalty?(a.tone(54,.35,.58),T((s.violations!==ee?s.incident:C===s.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(s.penalty-X)+" points",4)):C!==s.holds&&T("Movement limit reached. Brake applied."),s.phase!=="done"&&s.elapsed-y>1&&R(),v-=se,a.update(s,!1),o.update(s);const P=d()===c?l.person:c;P.busy&&P.update(se,s,new Set),d().update(se,s,l.changingSide&&l.manual?new Set:f),o.worker(s,l,d().external,c),o.cabDoor(c.side(s),c.doorOpen,d()===l.person&&c.seated?l.person.corner.side*2:c.headX),Z(),o.renderer.render(o.scene,o.camera),i.hidden=!0,n("hud").hidden=!1}requestAnimationFrame(oe)}J(),m.open&&(i.hidden=!0,n("hud").hidden=!1),requestAnimationFrame(oe)}const zy=1,By="Sajó industrial sidings",Gy=[{id:"A",start:0,end:282,y:0},{id:"B",start:145,end:269,y:-18},{id:"M",start:224,end:254,y:18}],Hy=[{id:"P1",from:"A",to:"B",at:86,dir:1},{id:"P2",from:"A",to:"M",at:165,dir:1}],Vy=[{id:"R1",x:12,y:-42,x2:284,y2:-42},{id:"R2",x:13,y:42,x2:281,y2:42},{id:"R3",x:76,y:-42,x2:76,y2:42}],Wy=[{id:"1",kind:"platform",rail:"A",x:36,side:-1},{id:"W",kind:"warehouse",rail:"B",x:241,side:-1},{id:"L",kind:"oil",rail:"A",x:209,side:-1},{id:"F",kind:"timber",rail:"A",x:254,side:-1},{id:"G",kind:"grain",rail:"M",x:234,side:1}],Xy=[{name:"Four hoppers, two spaces",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"H1",kind:"hopper",rail:"A",x:26,loaded:!1},{id:"H2",kind:"hopper",rail:"A",x:38.4,loaded:!1},{id:"H3",kind:"hopper",rail:"A",x:50.8,loaded:!1},{id:"H4",kind:"hopper",rail:"A",x:63.2,loaded:!1}],goals:[{car:"H1",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H2",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H3",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"},{car:"H4",work:[{site:"G",action:"load"}],rail:"B",loaded:!0,group:"Freight"}]},{name:"Warehouse delivery",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"B17",kind:"box",rail:"A",x:26,loaded:!0}],goals:[{car:"B17",work:[{site:"W",action:"unload"}],rail:"B",x:241,loaded:!1}]},{name:"Timber and oil exchange",stock:[{id:"D07",kind:"diesel",rail:"A",x:14,loaded:!1},{id:"T21",kind:"tank",rail:"A",x:26,loaded:!0},{id:"G32",kind:"flat",rail:"A",x:38.4,loaded:!0}],goals:[{car:"G32",work:[{site:"F",action:"unload"},{site:"F",action:"load"}],rail:"B",loaded:!0,group:"Out"},{car:"T21",work:[{site:"L",action:"unload"}],rail:"B",loaded:!1,group:"Out"}]}],qy={version:zy,name:By,tracks:Gy,switches:Hy,roads:Vy,sites:Wy,tasks:Xy},Pr=18,Eo=59,To={grain:"Grain elevator",warehouse:"Warehouse",timber:"Timber crane",oil:"Oil depot",platform:"Platform"},oc={diesel:"Diesel",hopper:"Grain hopper",box:"Boxcar",flat:"Timber wagon",tank:"Tank wagon"},zo={grain:"hopper",warehouse:"box",timber:"flat",oil:"tank",platform:null},ft=n=>n.kind==="diesel"?Mn:_t;function ot(n,e){const t=n.find(i=>i.id===e);if(!t)throw Error("Unknown reference “"+e+"”.");return t}function ei(n,e){const t=ot(n.tracks,e.from),i=ot(n.tracks,e.to),r=e.dir===1;return[{rail:r?t:i,x:r?e.at:e.at-Eo,dir:1},{rail:r?i:t,x:r?e.at+Eo:e.at,dir:-1}].map(o=>({...o,stub:o.x===(o.dir===1?o.rail.end:o.rail.start)}))}function Ks(n,e){const t=n.tracks.find(s=>s.id===e.rail);if(t)return{x:e.x,y:t.y,yaw:0};const[i,r]=ei(n,ot(n.switches,e.rail)),o=Math.sign(r.rail.y-i.rail.y),a=Ye(e.x,!0);return{x:i.x+a.z,y:i.rail.y-o*a.x,yaw:o*a.yaw}}const cr=(n,e)=>{const t=Ks(n,e);return{x:-t.y,z:t.x,yaw:t.yaw}};function Cd(n){return n.roads.flatMap(e=>n.tracks.filter(t=>e.x===e.x2&&t.start<e.x&&e.x<t.end&&t.y>=Math.min(e.y,e.y2)&&t.y<=Math.max(e.y,e.y2)).map(t=>({rail:t.id,x:e.x,id:e.id})))}function Tr(n,e){let t=1;for(;n.some(i=>i.id===e+t);)t++;return e+t}const hi=n=>[...n.tracks,...n.switches,...n.sites,...n.roads,...n.gates??[]];function gf(){return{version:1,name:"New yard",tracks:[],switches:[],roads:[],sites:[],tasks:[{name:"Open shift",stock:[],goals:[]}]}}function Ky(n,e,t,i,r,o){const a=e.y+r*Pr,s=t+i*Eo;let h=n.tracks.find(l=>l.y===a&&s>=l.start&&s<=l.end);h||(h={id:Tr(hi(n),"T"),start:Math.min(s,s+i*o),end:Math.max(s,s+i*o),y:a},n.tracks.push(h));const c={id:Tr(hi(n),"P"),from:e.id,to:h.id,at:t,dir:i};return n.switches.push(c),c.id}function Ao(n,e){const t=ot(n.tracks,e.rail).y,i=e.kind==="platform"?6:13;return{x:e.x,y:t+e.side*(3+i/2),w:e.kind==="platform"?34:20,h:i}}const sc=n=>n.kind==="platform"?[]:n.kind==="grain"?["load"]:["load","unload"];function xf(n,e){const t=[],i=c=>{t.includes(c)||t.push(c)},r=n.switches.flatMap(c=>ei(n,c).map(l=>({...l,sw:c})));n.tracks.length||i("Draw a track to begin.");for(const c of n.tracks){c.end-c.start<14&&i(c.id+" needs at least 14 m of straight track.");for(const l of n.tracks)c!==l&&Math.abs(c.y-l.y)<Pr&&c.end>=l.start-2&&l.end>=c.start-2&&i(c.id+" overlaps "+l.id+". Keep tracks one row apart.")}for(const c of n.switches){const[l,d]=ei(n,c);Math.abs(l.rail.y-d.rail.y)!==Pr&&i(c.id+" connects adjacent rows only.");for(const u of n.tracks)u.y>Math.min(l.rail.y,d.rail.y)&&u.y<Math.max(l.rail.y,d.rail.y)&&u.end>=l.x&&u.start<=d.x&&i(u.id+" fouls "+c.id+".");for(const u of n.switches){if(c===u)continue;const[f,m]=ei(n,u);Math.min(f.rail.y,m.rail.y)===Math.min(l.rail.y,d.rail.y)&&f.x<d.x&&m.x>l.x&&i(c.id+" overlaps "+u.id+".")}}for(const c of r){const l=c.rail;(c.x<l.start||c.x>l.end||(c.dir===1?c.x-l.start:l.end-c.x)<6||!c.stub&&(c.dir===1?l.end-c.x:c.x-l.start)<19)&&i(c.sw.id+" needs 6 m behind the points and 19 m ahead on "+l.id+".");for(const d of r)c!==d&&l===d.rail&&Math.abs(c.x-d.x)<(c.dir*(d.x-c.x)>0&&d.dir!==c.dir?38:22)&&i(c.sw.id+" is too close to "+d.sw.id+".")}const o=(c,l=0)=>r.some(d=>d.rail.id===c.rail&&!d.stub&&(c.x-d.x)*d.dir>=-l-2&&(c.x-d.x)*d.dir<=l+22),a=Cd(n);for(const c of n.roads){(c.x!==c.x2&&c.y!==c.y2||Math.hypot(c.x-c.x2,c.y-c.y2)<4)&&i(c.id+" needs a straight road of at least 4 m."),c.y===c.y2&&n.tracks.some(l=>Math.abs(l.y-c.y)<6&&Math.max(c.x,c.x2)>l.start&&Math.min(c.x,c.x2)<l.end)&&i(c.id+" runs along a track.");for(const l of n.switches){const[d,u]=ei(n,l);Math.max(c.x,c.x2)>d.x-4&&Math.min(c.x,c.x2)<u.x+4&&Math.max(c.y,c.y2)>Math.min(d.rail.y,u.rail.y)-5&&Math.min(c.y,c.y2)<Math.max(d.rail.y,u.rail.y)+5&&i(c.id+" crosses the curve at "+l.id+".")}}for(const c of n.sites){const l=ot(n.tracks,c.rail),d=Ao(n,c);(c.x-d.w/2<l.start||c.x+d.w/2>l.end||o(c,d.w/2))&&i(c.id+" needs "+d.w+" m of clear straight track.");for(const u of n.sites)if(c!==u){const f=Ao(n,u);Math.abs(d.x-f.x)<(d.w+f.w)/2+1&&Math.abs(d.y-f.y)<(d.h+f.h)/2+1&&i(c.id+" overlaps "+u.id+".")}for(const u of n.switches){const[f,m]=ei(n,u);d.y>Math.min(f.rail.y,m.rail.y)&&d.y<Math.max(f.rail.y,m.rail.y)&&d.x+d.w/2>f.x-2&&d.x-d.w/2<m.x+2&&i(c.id+" sits inside "+u.id+". Flip its side.")}for(const u of n.roads)Math.max(u.x,u.x2)>d.x-d.w/2-3&&Math.min(u.x,u.x2)<d.x+d.w/2+3&&Math.min(u.y,u.y2)<d.y+d.h/2+3&&Math.max(u.y,u.y2)>d.y-d.h/2-3&&i(c.id+" overlaps road "+u.id+".")}for(const c of n.gates??[]){const l=ot(n.tracks,c.rail),d=(u,f)=>u.rail===c.rail&&Math.abs(u.x-c.x)<f;(c.x<l.start+4||c.x>l.end-4||o(c,4)||a.some(u=>d(u,8))||n.sites.some(u=>d(u,Ao(n,u).w/2+4))||n.gates.some(u=>u!==c&&d(u,8)))&&i(c.id+" needs clear straight track away from points, roads, gates and sites.");for(const u of e.stock)d(u,ft(u)/2+1)&&i("Move "+u.id+" clear of gate "+c.id+".")}const s=e.stock.filter(c=>c.kind==="diesel");s.length!==1&&i("Place one diesel for this task.");const h=new Set(s.map(c=>c.rail));for(let c=0;c<n.switches.length;c++)for(const l of n.switches)(h.has(l.from)||h.has(l.to))&&(h.add(l.from),h.add(l.to));for(const c of e.stock){const l=ot(n.tracks,c.rail);!h.has(l.id)&&s.length&&i("Connect "+c.rail+" to the diesel."),(c.x-ft(c)/2<l.start||c.x+ft(c)/2>l.end||o(c,ft(c)/2)||a.some(d=>c.rail===d.rail&&Math.abs(c.x-d.x)<ft(c)/2+4))&&i("Move "+c.id+" clear of track ends, crossings and points.");for(const d of e.stock)d!==c&&d.rail===c.rail&&Math.abs(d.x-c.x)<(ft(c)+ft(d))/2-.001&&i(c.id+" overlaps "+d.id+".")}for(const c of e.goals){const l=ot(e.stock,c.car);let d=l.loaded;const u=f=>n.sites.some(m=>h.has(m.rail)&&zo[m.kind]===l.kind&&sc(m).includes(f?"load":"unload"));for(const f of c.work){const m=ot(n.sites,f.site);(zo[m.kind]!==l.kind||!sc(m).includes(f.action))&&i(l.id+" cannot "+f.action+" at "+m.id+"."),d===(f.action==="load")&&!u(!d)&&i(l.id+" is already "+(d?"loaded":"empty")+" before "+m.id+"."),d=f.action==="load",h.has(m.rail)||i("Connect "+m.id+" to the diesel.")}if(c.rail&&!h.has(c.rail)&&i("Connect destination "+c.rail+" to the diesel."),c.rail){const f=ot(n.tracks,c.rail),m=e.goals.filter(x=>x.rail===f.id).reduce((x,g)=>x+ft(ot(e.stock,g.car)),0);m>f.end-f.start+.001&&i("Final vehicles need "+Math.round(m*10)/10+" m on "+f.id+".")}if(c.rail&&c.x!==void 0){const f=ot(n.tracks,c.rail);(c.x<f.start+ft(l)/2||c.x>f.end-ft(l)/2)&&i(l.id+" cannot fit at its final position.")}c.loaded!==void 0&&c.loaded!==d&&!u(c.loaded)&&i("Check the final load for "+l.id+"."),l.kind==="diesel"&&c.group&&i("Only wagons can form a parked group."),c.group&&e.goals.some(f=>f.group===c.group&&f.rail&&c.rail&&f.rail!==c.rail)&&i("Set the same track for group "+c.group+".")}return t}function xn(n,e){if(!n)throw Error(e)}function vf(n){return typeof n=="string"&&n.trim().length>0&&n.length<=60}function Zp(n){return typeof n=="string"&&/^[\p{L}\d][\p{L}\d_-]{0,9}$/u.test(n)}function _r(n){return Number.isFinite(n)&&Math.abs(n)<=1e3}function Ri(n,e){xn(Array.isArray(n)&&n.length<=e&&n.every(t=>t&&typeof t=="object"&&!Array.isArray(t)),"Invalid list. Maximum "+e+" entries.")}function ml(n){xn(n.every(Zp)&&new Set(n).size===n.length,"Use distinct IDs of 1–10 letters or digits. Dashes and underscores are allowed after the first character.")}function ac(n){xn(n.length<1e6,"Choose a yard JSON under 1 MB.");const e=JSON.parse(n);if(xn((e==null?void 0:e.version)===1&&vf(e.name),"Expected a version 1 yard with a name."),Ri(e.tracks,40),Ri(e.switches,48),Ri(e.roads,64),Ri(e.sites,40),e.gates!==void 0){Ri(e.gates,40);for(const i of e.gates)ot(e.tracks,i.rail),xn(_r(i.x),"Invalid gate "+i.id+".")}Ri(e.tasks,32),xn(e.tasks.length,"Include at least one task."),ml(hi(e).map(i=>i.id));let t=0;for(const i of e.tracks)xn([i.start,i.end,i.y].every(_r)&&i.end>i.start,"Invalid track "+i.id+". Use metres between −1000 and 1000."),t+=i.end-i.start;xn(t<6e3,"Keep the total straight track under 6 km.");for(const i of e.switches)ot(e.tracks,i.from),ot(e.tracks,i.to),xn(i.from!==i.to&&_r(i.at)&&[1,-1].includes(i.dir),"Invalid switch "+i.id+".");for(const i of e.roads)xn([i.x,i.y,i.x2,i.y2].every(_r),"Invalid road "+i.id+".");for(const i of e.sites)ot(e.tracks,i.rail),xn(_r(i.x)&&[1,-1].includes(i.side)&&typeof i.kind=="string"&&Object.hasOwn(To,i.kind),"Invalid site "+i.id+".");for(const i of e.tasks){xn(vf(i.name),"Give the task a name of up to 60 characters."),Ri(i.stock,32),Ri(i.goals,32),ml(i.stock.map(r=>r.id)),ml(i.goals.map(r=>r.car));for(const r of i.stock)ot(e.tracks,r.rail),xn(_r(r.x)&&typeof r.loaded=="boolean"&&typeof r.kind=="string"&&Object.hasOwn(oc,r.kind)&&!(r.kind==="diesel"&&r.loaded),"Invalid vehicle "+r.id+".");for(const r of i.goals){ot(i.stock,r.car),r.rail!==void 0&&ot(e.tracks,r.rail),xn((r.x===void 0||r.rail&&_r(r.x))&&(r.group===void 0||Zp(r.group))&&(r.loaded===void 0||typeof r.loaded=="boolean"),"Invalid final state for "+r.car+"."),Ri(r.work,32);for(const o of r.work)ot(e.sites,o.site),xn(["load","unload"].includes(o.action),"Expected load or unload at "+o.site+".")}}return e}const gl=n=>JSON.stringify(n,null,2)+`
`,_s="industry/yard/v1",$p=(n,e)=>{var r;const t=JSON.stringify([n.tracks,n.switches,n.roads,n.sites,n.tasks[e],...(r=n.gates)!=null&&r.length?[n.gates]:[]]);let i=2166136261;for(const o of t)i=Math.imul(i^o.charCodeAt(0),16777619);return _s+"/shift/"+(i>>>0).toString(36)},It=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;"),Pd={diesel:"#ce4129",hopper:"#18779c",box:"#a6472e",flat:"#207563",tank:"#cc8922"},jy={grain:"#d58b24",warehouse:"#ac5238",timber:"#33785f",oil:"#28728a",platform:"#5c6d6a"};function cc(n){const e=n.tracks.flatMap(s=>[s.start,s.end]).concat(n.roads.flatMap(s=>[s.x,s.x2])),t=n.tracks.map(s=>s.y).concat(n.roads.flatMap(s=>[s.y,s.y2]));if(!e.length)return{x:120,y:0,w:280,h:126};const i=Math.min(...e),r=Math.max(...e),o=Math.min(...t),a=Math.max(...t);return{x:(i+r)/2,y:(o+a)/2,w:Math.max(105,r-i+37),h:Math.max(70,a-o+46)}}function Yy(n){const{x:e,y:t,w:i,h:r}=cc(n);return[e-i/2,t-r/2,i,r].join(" ")}function Jy(n){const e=Math.min(...n.tracks.map(o=>o.start))-18,t=Math.max(...n.tracks.map(o=>o.end))+12,i=Math.min(...n.tracks.map(o=>o.y))-17,r=Math.max(...n.tracks.map(o=>o.y))+17;return[e,i,t-e,r-i].join(" ")}function po(n,e,t,i="#183c40",r=6.1){const o=Math.max(8,n.length*r*.42+3);return'<g transform="translate('+e+" "+t+')"><rect x="'+-o/2+'" y="'+-r/2+'" width="'+o+'" height="'+r+'" rx="1.3" fill="'+i+'"/><text font-size="'+r*.6+'" fill="white" y=".34em">'+It(n)+"</text></g>"}function Zy(n,e,t=!1){const i=Ks(n,e),r=ft(e),o=e.kind==="diesel"?'<rect x=".8" y="-1.78" width="3" height="3.56" rx=".3" fill="#fff6d8"/><path d="M-4 -1.5v3m1-3v3" stroke="#fef8e5" stroke-width=".5"/>':e.loaded?'<path d="M-4 -1h8v2h-8z" fill="#ffce65"/>':'<path d="M-4 0h8" stroke="white" stroke-width=".4" stroke-dasharray="1 .5"/>';return'<g data-unit="'+e.id+'" transform="translate('+i.x+" "+i.y+") rotate("+-i.yaw*180/Math.PI+')">'+(t?'<rect x="-6.6" y="-3.1" width="13.2" height="6.2" rx="1.2" fill="#ffca37"/>':"")+'<rect x="'+(-r/2+.2)+'" y="-2.1" width="'+(r-.4)+'" height="4.2" rx=".78" fill="'+Pd[e.kind]+'" stroke="#172f34" stroke-width=".36"/>'+o+po(e.id,0,5.65,t?"#a83d1f":"#28464a",5.1)+"</g>"}function ys(n,e=!1){return'<path d="'+n+'" fill="none" stroke="'+(e?"#71cb99":"#d1c9b4")+'" stroke-width="4.25"/><path d="'+n+'" fill="none" stroke="#98856f" stroke-dasharray=".48 .96" stroke-width="3.3"/><path d="'+n+'" stroke="'+(e?"#076b49":"#3b4c51")+'" fill="none" stroke-width="2.17"/><path d="'+n+'" stroke="'+(e?"#9ae3a4":"#dad4bf")+'" fill="none" stroke-width="1.07"/><path d="'+n+'" fill="none" stroke="transparent" stroke-width="6"/>'}function $y(n,e,t,i){return"M"+n+" "+e+"c"+[t*.42,0,t*.58,i,t,i].join(" ")}function Qy(n){switch(n){case"grain":return'<g fill="#fbf0c7" stroke="#77462d" stroke-width=".3"><circle cx="-5" cy="0" r="2.3"/><circle cx="0" cy="0" r="2.3"/><circle cx="5" cy="0" r="2.3"/></g>';case"oil":return'<g fill="#e1f1ef"><circle cx="-4.3" r="3.5"/><circle cx="4.3" r="3.5"/></g>';case"platform":return'<path stroke="#fff3c9" stroke-width=".6" d="M-16 1.8h32M-16 -1.8h32"/>';case"warehouse":return'<path fill="none" stroke="#f1b283" stroke-width=".8" d="M-8 4v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8m3 8v-8"/>';case"timber":return'<path stroke="#fbbb66" stroke-width="1.5" d="M-8 0h16m-16 2.5h16M-8 -2.5h16"/>'}}function Lh(n,e,t="",i="",r){let o="",a="",s="",h="",c="";const l=(u,f)=>'<g data-piece="'+u+'" '+(t===u?'class="picked"':"")+">"+f+"</g>";for(const u of n.roads){const f="M"+u.x+" "+u.y+"L"+u.x2+" "+u.y2;h+=l(u.id,'<path d="'+f+'" stroke="#858e89" stroke-width="7"/><path d="'+f+'" stroke="#fff4cc" stroke-width=".47" stroke-dasharray="3.4 2"/>')}for(const u of n.tracks){o+=l(u.id,ys("M"+u.start+" "+u.y+"H"+u.end)),a+=l(u.id,po(u.id,u.start-6,u.y));for(const f of[u.start,u.end])n.switches.some(m=>ei(n,m).some(x=>x.rail===u&&f===x.x&&x.stub))||(o+=l(u.id,'<path d="M'+f+" "+(u.y-2.3)+'v4.6" stroke="#bc432d" stroke-width="1.4"/>'))}for(const u of n.switches){const[f,m]=ei(n,u),x=Array.from({length:31},(p,v)=>{const y=Ks(n,{rail:u.id,x:v*Wa/30});return(v?"L":"M")+y.x+" "+y.y}).join(""),g=r==null?void 0:r.s.points.includes(u.id);o+=l(u.id,ys(x,g));for(const p of[f,m])if(!p.stub){const v=p.rail.y<(p===f?m:f).rail.y?-1:1;a+=l(u.id,'<circle cx="'+p.x+'" cy="'+p.rail.y+'" r="1.36" stroke="#ffda6a" stroke-width=".59" fill="'+(g?"#087950":"#213e41")+'"/>'+po(u.id+(r?g?" ↗":" ┃":""),p.x,p.rail.y+v*6,g?"#12714e":"#805529"))}}for(const u of n.sites){const f=Ao(n,u);s+=l(u.id,'<g transform="translate('+f.x+" "+f.y+')"><rect x="'+-f.w/2+'" y="'+-f.h/2+'" width="'+f.w+'" height="'+f.h+'" rx="1" stroke="white" stroke-width=".5" fill="'+jy[u.kind]+'"/>'+Qy(u.kind)+po(u.id,0,0,"#213d3f",5.3)+'</g><path stroke="#db8521" stroke-width=".83" d="M'+u.x+" "+(ot(n.tracks,u.rail).y-2.7)+'v5.4"/>')}for(const u of Cd(n))a+=l(u.id,po(u.id,u.x,ot(n.tracks,u.rail).y-6,r!=null&&r.s.closed.includes(u.id)?"#167e4b":"#b33d27",5.6));for(const u of n.gates??[]){const f=ot(n.tracks,u.rail).y,m=r==null?void 0:r.s.openGates.includes(u.id);a+=l(u.id,'<g transform="translate('+u.x+" "+f+')"><path stroke="#233638" stroke-width="2" d="'+(m?"M0 -4h4M0 4h4":"M0 -4v8")+'"/><path stroke="#ffebac" stroke-width="1.3" stroke-dasharray="1 1" d="'+(m?"M0 -4h4M0 4h4":"M0 -4v8")+'"/>'+po(u.id,0,-7,m?"#167e4b":"#b33d27",5.6)+"</g>")}for(const u of(r==null?void 0:r.s.stock)??e.stock)c+=Zy(n,u,u.id===i);let d="";if(r){const u=r.s.command,f=u.target==="site"?ot(n.sites,u.id):u.target==="track"?{rail:u.id,x:u.x}:void 0;f&&(d='<path pointer-events="none" fill="#ffcc3e" stroke="#294044" stroke-width=".58" d="M'+f.x+" "+(ot(n.tracks,f.rail).y-2.9)+'l-3 -4h1.65v-3h2.7v3h1.65z"/>')}if(r)for(const u of["driver","flagman"]){const f=r.s.crew[u];if(!f)continue;const m=u===r.s.crew.active?"#ffca31":"#fff";d+='<g pointer-events="none" transform="translate('+f.z+" "+-f.x+") rotate("+(180-f.yaw*180/Math.PI)+')" stroke="#102f33" stroke-width=".52" fill="'+m+'"><path d="M0 -1.4L4.8 0 0 1.4Z"/><circle r="1.8"/></g>'}return h+s+o+a+c+d}const _f=(n,e)=>"M"+n.x+" "+n.y+" L"+e.x+" "+e.y,yt=n=>document.getElementById(n),Ge=(n,e,t="",i="")=>'<button type="button" data-act="'+n+'" class="'+t+'" title="'+It(i||e)+'">'+e+"</button>",wr=(n,e,t,i="text")=>"<label>"+e+'<input data-field="'+n+'" type="'+i+'" value="'+It(t)+'" '+(i==="number"?'min="-1000" max="1000" step="0.1"':'maxlength="60"')+"></label>",eb=(n,e,t)=>'<option value="'+It(n)+'"'+(t===n?" selected":"")+">"+It(e)+"</option>",Jt=(n,e,t,i)=>"<label>"+e+'<select data-field="'+n+'">'+t.map(([r,o])=>eb(r,o,i)).join("")+"</select></label>",Pi=(n,e)=>'<div class="pair">'+n+e+"</div>",hn=n=>Math.round(n*10)/10+" m",$i=(n,e,t="Close",i)=>{const r=document.createElement("dialog");r.className="yardDialog",r.innerHTML='<div class="head"><h1>'+It(n)+'</h1><button aria-label="Close">×</button></div>'+e+"<footer>"+(i?"<button>Cancel</button>":"")+'<button class="gold">'+t+"</button></footer>";for(const a of r.querySelectorAll("button"))a.onclick=()=>r.close();const o=r.querySelector(".gold");o.onclick=()=>{r.close(),i==null||i()},r.onclose=()=>r.remove(),document.body.append(r),r.showModal()},tb='<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M5 3v22M11 3v22M11 15C12 9 22 9 22 3M11 24C14 14 27 14 27 3M2 6h12M2 12h10M2 19h10M2 24h10M16 8l5 8M21 5l5 5"/></svg>',xl=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z);function bs(n,e,t=0){const i=e.kind==="diesel"?2.93:3.75,r=s=>cr(n.map,n.net.offset(e,t+s,n.s.points)),o=r(-i),a=r(i);return{x:(o.x+a.x)/2,z:(o.z+a.z)/2,yaw:Math.atan2(a.x-o.x,a.z-o.z)}}function os(n,e,t){const i=Math.cos(n.yaw),r=Math.sin(n.yaw);return{x:n.x+e*i+t*r,z:n.z+t*i-e*r}}function Qp(n,e,t){const i=n.x-e.x,r=n.z-e.z,o=Math.cos(e.yaw),a=Math.sin(e.yaw);return Math.abs(i*o-r*a)<2&&Math.abs(i*a+r*o)<t/2+.35}function yf(n,e=0){const t=n.s.crew.flagman;return t?n.train.some(i=>{const r=n.unit(i);return Qp(t,bs(n,r,e),ft(r))}):!1}function lc(n){const{perch:e}=n.s.crew;if(e)return e;const{command:t,dir:i}=n.s,r=t.target==="couple",o=t.target==="clear",a=r||o?r===(i===1)?n.train.at(-1):n.train[0]:t.car,s=a===n.engine.id?o?-i:i:n.train.indexOf(a)<n.train.indexOf(n.engine.id)?-1:1;return{id:a,end:s>0?1:-1}}const e0=4,t0=.65;function Dh(n){const e=[];for(const t of n.net.nodes){if(t.stub)continue;const i=n.net.nodes.find(r=>r.id===t.id&&r!==t);e.push({kind:"point",id:t.id,x:-t.rail.y+e0*Math.sign(i.rail.y-t.rail.y),z:t.x+t0*t.dir,label:t.id+(n.s.points.includes(t.id)?" · Set straight":" · Set diverging")})}for(const t of Li){for(const i of n.net.crossings)e.push({kind:"road",id:i.id,x:cr(n.map,i).x+t*3.72,z:i.x+t*5,label:i.id+(n.s.closed.includes(i.id)?" · Open road":" · Hold road")});for(const i of n.map.gates??[])e.push({kind:"gate",id:i.id,side:t,x:cr(n.map,i).x+t*3.6,z:i.x,label:i.id+(n.s.openGates.includes(i.id)?" · Close gate":" · Open gate")})}return e}class nb{constructor(e){ze(this,"moving",!1);ze(this,"lots");ze(this,"posts");ze(this,"limits");this.g=e,this.lots=e.map.sites.map(i=>Ao(e.map,i)),this.posts=Dh(e);const t=e.map.tracks.map(i=>-i.y);this.limits={left:Math.min(...t)-25,right:Math.max(...t)+25,low:Math.min(...e.map.tracks.map(i=>i.start))-15,high:Math.max(...e.map.tracks.map(i=>i.end))+15}}get crew(){return this.g.s.crew}get walker(){return this.crew[this.crew.active]}get driver(){return this.crew.active==="driver"}get role(){return this.driver?"Driver":"Flagman"}select(e){this.moving=!1,this.crew.active=e}returnTo(){return this.driver?{kind:"cab",id:this.g.engine.id}:{kind:"step",id:lc(this.g).id}}dismount(e=-1,t){const i=this.g,r=i.s;if(r.v)return"Stop before climbing down.";if(this.walker)return"";i.brake();const{id:o,end:a}=lc(i),s=this.driver?i.engine:i.unit(o),h=bs(i,s),c=kp*(this.driver?e:r.side),l=!this.driver&&t||os(h,c,this.driver?ni:a*rr(ft(s))),d=i.limit().stop,[u,f]=d.split(" "),m=i.held(i.train),x=m?{kind:"brake",id:m}:u==="Road"?{kind:"road",id:f}:u==="Gate"?{kind:"gate",id:f}:this.returnTo();return this.crew[this.crew.active]={x:l.x,z:l.z,yaw:h.yaw+(r.dir===1?Math.PI:0),pitch:-.14,aim:x},this.role+" · On foot"}steer(e,t){const i=this.walker;i&&(i.yaw+=e,i.pitch=Ie(i.pitch+t,-1.36,1.24))}walk(e,t,i,r=!1){const o=this.walker,a=this.g;if(this.moving=!1,!o||!(t||i))return;const s=(r?5.6:2.85)*e,h=Math.ceil(s/.1);if(!h)return;const c=s/(h*Math.hypot(t,i)),l=(i*Math.cos(o.yaw)-t*Math.sin(o.yaw))*c,d=(-i*Math.sin(o.yaw)-t*Math.cos(o.yaw))*c,u=a.s.stock.map(v=>({p:bs(a,v),len:ft(v)})),f=(a.map.gates??[]).filter(v=>!a.s.openGates.includes(v.id)).map(v=>cr(a.map,v)),m=this.limits,x=v=>v.x<m.left||v.x>m.right||v.z<m.low||v.z>m.high||this.posts.some(y=>xl(y,v)<(y.kind==="road"?.76:.57))||u.some(y=>Qp(v,y.p,y.len))||this.lots.some(y=>Math.abs(v.x+y.y)<y.h/2+.24&&Math.abs(v.z-y.x)<y.w/2+.24)||f.some(y=>Math.abs(v.x-y.x)<3.55&&Math.abs(v.z-y.z)<.34),{x:g,z:p}=o;for(let v=0;v<h;v++)x({x:o.x+l,z:o.z+d})?x({x:o.x+l,z:o.z})?x({x:o.x,z:o.z+d})||(o.z+=d):o.x+=l:(o.x+=l,o.z+=d);this.moving=xl({x:g,z:p},o)>.001}places(){const e=this.g,t=e.s,i=Dh(e);for(const r of t.cuts){const o=e.net.limit(t.stock,r,t.points,t.closed,1,t.openGates);for(const[a,s]of r.entries()){const h=e.unit(s),c=bs(e,h),l=r[a+1]??(o.distance<=.02?o.contact:"");for(const d of Li){if(this.driver&&h===e.engine&&i.push({kind:"cab",id:s,side:d,label:"Board cab",...os(c,d*1.62,ni)}),!this.driver)for(const u of Li)i.push({kind:"step",id:s,side:d,end:u,label:"Board "+s,...os(c,d*Fs,u*rr(ft(h)))});i.push({kind:"brake",id:s,side:d,label:(t.handbrakes.includes(s)?"Release ":"Apply ")+s+" brake",...os(c,d*1.55,h===e.engine?ni:-4.69)}),l&&i.push({kind:"joint",id:s,side:d,label:(r[a+1]?"Uncouple ":"Couple ")+s+" / "+l,...os(c,d*1.98,ft(h)/2)})}}}return i}choices(){const e=this.walker;if(!e)return{};const t=this.places().map(l=>({...l,distance:xl(l,e)})).sort((l,d)=>l.distance-d.distance),i=e.aim??this.returnTo(),r=t.find(l=>l.kind===i.kind&&l.id===i.id),o=t.filter(l=>l.distance<=(l.kind==="brake"?2.35:l.kind==="joint"?1.85:2.1)),a=o.find(l=>l.kind==="joint"),s=o.find(l=>l.kind==="brake"&&l===r)??(a&&o.find(l=>l.kind==="brake"&&l.id!==this.g.engine.id))??o.find(l=>l.kind==="brake"),h=o.find(l=>l.kind==="step"||l.kind==="cab");return{primary:r&&o.includes(r)&&r.kind!=="step"?r:o.find(l=>l.kind!=="brake")??s,brake:s,joint:a,board:h,target:r}}face(){const e=this.walker,t=this.choices().target;!e||!t||(e.yaw=Math.atan2(e.x-t.x,e.z-t.z),e.pitch=-Math.atan2(.55,Math.max(.5,t.distance)))}aim(e,t){const i=this.walker;return i?(i.aim={kind:e,id:t},this.choices().target?"Walk to "+t+" · Q to face":(i.aim=this.returnTo(),"No nearby connection.")):""}use(e="primary"){var l;const t=this.walker,i=this.g;if(!t)return"";const r=this.choices()[e];if(!r)return e==="brake"?"Stand by a yellow handwheel or cab ladder.":e==="joint"?"Stand beside touching buffers.":"Move closer to the equipment or a step.";if(i.s.v)return"Stop the train first.";if(r.kind==="cab"||r.kind==="step")return r.kind==="step"&&(this.crew.perch={id:r.id,end:r.end},i.s.side=r.side),delete this.crew[this.crew.active],this.moving=!1,this.role+" · Aboard "+r.id;if(i.free)return i.free;const{kind:o,id:a}=r,s=()=>{switch(o){case"road":return i.s.closed.includes(a);case"gate":return i.s.openGates.includes(a);case"point":return i.s.points.includes(a);case"brake":return i.s.handbrakes.includes(a);case"joint":return i.s.cuts.length}},h=s();let c="";if(o==="joint"){const d=i.cut(a),u=d.indexOf(a)+1;c=u<d.length?i.split(u,d,!0):i.join(1,d,!0)}else o==="brake"?c=i.handbrake(a):o==="road"?c=i.road(a):o==="point"?c=i.points(a):o==="gate"&&(c=i.gate(a));return((l=t.aim)==null?void 0:l.kind)===o&&t.aim.id===a&&s()!==h&&(t.aim=this.returnTo()),c}}const er=1e-7,Ea=(n,e)=>{for(const t of n.spans){const i=(e.x-t.start)*n.dir;if(e.rail===t.rail&&i>=-er&&i<=t.length+er)return t.offset+i}return 1/0};function ib(n,e){const t=n.spans.find(i=>i.offset+i.length>e+er)??n.spans.at(-1);return{rail:t.rail,x:t.start+n.dir*(Math.min(e,n.distance)-t.offset)}}class rb{constructor(e){ze(this,"crossings");ze(this,"nodes");ze(this,"links");this.map=e,this.nodes=e.switches.flatMap(t=>ei(e,t).map(i=>({...i,id:t.id}))),this.crossings=Cd(e),this.links=e.switches.filter(t=>ei(e,t).every(i=>i.stub)).map(t=>t.id)}trace(e,t,i){const r=[];let{rail:o,x:a}=e,s=0;const h=c=>{r.push({rail:o,start:a,offset:s,length:c}),s+=c};for(let c=0;c<=2*this.nodes.length+1;c++){const l=this.map.tracks.find(m=>m.id===o);if(!l){const m=this.nodes.find(x=>x.id===o&&x.dir===-t);h(t===1?Wa-a:a),o=m.rail.id,a=m.x;continue}let d=t===1?l.end-a:a-l.start,u,f="Buffers · "+l.id;for(const m of this.nodes){if(m.rail!==l)continue;const x=t*(m.x-a);if(x<-er||x>d+er||x<=er&&m.dir!==t)continue;const g=i.includes(m.id);t===m.dir&&(g||m.stub)?(d=Math.max(0,x),u=g?m.id:void 0,f=m.id):t!==m.dir&&g&&!m.stub&&x-22<d&&(d=Math.max(0,x-22.2),u=void 0,f=m.id)}if(h(Math.max(0,d)),!u)return{spans:r,distance:s,dir:t,stop:f};o=u,a=t===1?0:Wa}throw Error("Unbounded route.")}offset(e,t,i){return ib(this.trace(e,t<0?-1:1,i),Math.abs(t))}occupied(e,t){return t.find(i=>i.rail===e.id||this.nodes.some(r=>{if(r.id!==e.id||r.rail.id!==i.rail)return!1;const o=(i.x-r.x)*r.dir;return o>-ft(i)/2+.001&&o<22+ft(i)/2}))}parked(e){const t=this.map.tracks.find(i=>i.id===e.rail);return!!t&&e.x>=t.start+ft(e)/2-er&&e.x<=t.end-ft(e)/2+er&&!this.map.switches.some(i=>this.occupied(i,[e]))}clearance(e,t,i,r){let o=1/0;for(const a of this.nodes){if(a.id!==t||(r.includes(t)?i===a.dir:a.stub))continue;const s=a.x+i*((a.dir===i?22:0)+ft(e)/2+.8),h=this.pathDistance(e,{rail:a.rail.id,x:s},r);Number.isFinite(h)&&Math.abs(h)<Math.abs(o)&&(o=h)}return Number.isFinite(o)?i*Math.max(0,o*i):1/0}pathDistance(e,t,i){for(const r of[1,-1]){const o=Ea(this.trace(e,r,i),t);if(isFinite(o))return o*r}return 1/0}limit(e,t,i,r,o,a=[]){const s=ot(e,o===1?t.at(-1):t[0]),h=this.trace(s,o,i);let c=h.distance,l=h.stop,d="";for(const u of e)if(!t.includes(u.id)){const f=Ea(h,u)-ft(u)/2;f<c&&(c=f,l=d=u.id)}for(const u of this.crossings)if(!r.includes(u.id)){const f=Ea(h,u)-4.7;f<c&&(l="Road "+u.id,c=f,d="")}for(const u of this.map.gates??[]){if(a.includes(u.id))continue;const f=Ea(h,u)-1;f<c&&(l="Gate "+u.id,c=f,d="")}return{distance:Math.max(0,c-ft(s)/2),stop:l,contact:d,lead:s}}}const vl=1.25;function ob(n){const e=structuredClone(n.stock).sort((s,h)=>s.rail.localeCompare(h.rail)||s.x-h.x),t=[];let i;for(const s of e)i&&i.rail===s.rail&&Math.abs(s.x-i.x-(ft(s)+ft(i))/2)<.001?t.at(-1).push(s.id):t.push([s.id]),i=s;const r=e.find(s=>s.kind==="diesel"),o=t.find(s=>s.includes(r.id)),a=n.goals.find(s=>s.work.length&&o.includes(s.car));return{stock:e,cuts:t,points:[],closed:[],openGates:[],handbrakes:t.filter(s=>s!==o).map(s=>s[0]),crew:{active:"driver"},elapsed:0,power:0,brake:1,pressure:1,dir:1,v:0,penalty:0,travel:0,history:[],side:-1,finished:!1,command:a?{car:a.car,target:"site",id:a.work[0].site}:{car:r.id,target:"couple",id:""}}}class sb{constructor(e,t,i){ze(this,"net");ze(this,"s");ze(this,"message","");var r,o,a;if(this.map=e,this.task=t,this.net=new rb(e),this.s=i?JSON.parse(i):ob(t),i||(this.s.points=[...this.net.links]),i){if(this.s.stock.length!==t.stock.length||this.s.cuts.flat().length!==t.stock.length||new Set(this.s.cuts.flat()).size!==t.stock.length)throw Error("Invalid save.");for(const s of t.stock)Ks(e,this.unit(s.id)),this.cut(s.id);(r=this.s).crew??(r.crew={active:"driver"}),(o=this.s).openGates??(o.openGates=[]),(a=this.s).handbrakes??(a.handbrakes=this.s.cuts.filter(s=>s!==this.train).map(s=>s[0])),this.s.crew.perch&&this.unit(this.s.crew.perch.id),this.guidance()}}unit(e){return ot(this.s.stock,e)}cut(e){const t=this.s.cuts.find(i=>i.includes(e));if(!t)throw Error("No consist for "+e);return t}get engine(){return this.s.stock.find(e=>e.kind==="diesel")}get train(){return this.cut(this.engine.id)}get stopped(){return!this.s.v&&!this.s.power&&this.s.pressure>=.49&&this.s.brake>=.5}get free(){return this.stopped?this.s.service?"Wait for the crew to finish.":"":"Stop with power off and at least 50% brake."}limit(e=this.s.dir){const t=this.s;return this.net.limit(t.stock,this.train,t.points,t.closed,e,t.openGates)}points(e){if(this.free)return this.free;if(this.net.links.includes(e))return e+" joins two track ends. No switch to throw.";const t=this.s,i=ot(this.map.switches,e),r=this.net.occupied(i,t.stock);return r?r.id+" must clear "+e+".":(t.points=t.points.includes(e)?t.points.filter(o=>o!==e):[...t.points,e],e+" · "+(t.points.includes(e)?"Diverging":"Straight"))}road(e){if(this.free)return this.free;const t=this.s;return t.closed.includes(e)?this.net.crossings.some(r=>r.id===e&&t.stock.some(o=>o.rail===r.rail&&Math.abs(o.x-r.x)<ft(o)/2+4.5))?"Clear the whole crossing first.":(t.closed=t.closed.filter(r=>r!==e),e+" · Road open"):(t.closed.push(e),e+" · Road held")}gate(e){if(this.free)return this.free;const t=this.s,i=ot(this.map.gates??[],e);if(t.openGates.includes(e)){if(t.stock.some(o=>o.rail===i.rail&&Math.abs(o.x-i.x)<ft(o)/2+.95))return"Clear the gate first.";const r=-ot(this.map.tracks,i.rail).y;return[t.crew.flagman,t.crew.driver].some(o=>o&&Math.abs(o.x-r)<3.25&&Math.abs(o.z-i.x)<.45)?"Step clear of the gate.":(t.openGates=t.openGates.filter(o=>o!==e),e+" · Gate closed")}return t.openGates.push(e),e+" · Gate open"}held(e){return e.find(t=>this.s.handbrakes.includes(t))}handbrake(e){if(this.free)return this.free;const t=this.cut(e);return this.s.handbrakes.includes(e)?t!==this.train&&!this.held(t.filter(i=>i!==e))?"Keep a handbrake on until coupled to the diesel.":(this.s.handbrakes=this.s.handbrakes.filter(i=>i!==e),e+" · Handbrake released"):(this.s.handbrakes.push(e),e+" · Handbrake applied")}split(e,t=this.train,i=!1){if(this.free)return this.free;if(e<=0||e>=t.length)return"Select a joint.";const r=t[e-1],o=t[e];for(const a of[t.slice(0,e),t.slice(e)]){if(a.includes(this.engine.id)||this.held(a))continue;const s=a.includes(o)?o:r;if(i)return"Apply a handbrake on "+s+" first.";this.s.handbrakes.push(s)}return this.s.cuts.push(t.splice(e)),this.train.includes(this.s.command.car)||(this.s.command={car:this.engine.id,target:"couple",id:""}),"Secured and split "+r+" / "+o}join(e=this.s.dir,t=this.train,i=!1){if(this.free)return this.free;const r=this.s,{contact:o,distance:a}=this.net.limit(r.stock,t,r.points,r.closed,e,r.openGates);if(!o||a>.02)return"Bring the buffers into contact.";const s=this.cut(o);if(s===this.train)return this.join(e===1?-1:1,s,i);a>0&&t===this.train&&this.move(e*a),r.cuts=r.cuts.filter(c=>c!==s),e===1?t.push(...s):t.unshift(...s),i||(r.handbrakes=r.handbrakes.filter(c=>!s.includes(c)));const h=this.held(t);return"Coupled "+o+(h?" · Handbrake on "+h:" · Handbrake off")}available(){const e=[];for(const t of this.s.stock)for(const i of this.map.sites){if(t.rail!==i.rail||Math.abs(t.x-i.x)>vl||zo[i.kind]!==t.kind)continue;const r=t.loaded?"unload":"load";sc(i).includes(r)&&e.push({car:t.id,site:i.id,action:r})}return e}start(e){if(this.free)return this.free;const t=this.available().find(i=>!e||e.site===i.site&&e.car===i.car&&e.action===i.action);return t?(this.s.service={...t,time:0},t.car+" · "+t.action+" at "+t.site):"Align a compatible wagon within 1.25 m of the site."}progress(e){let t=0;for(const c of this.s.history){const l=e.work[t];l&&c.car===e.car&&c.action===l.action&&c.site===l.site&&t++}const i=this.unit(e.car),r=this.cut(i.id),o=!e.group||this.task.goals.filter(c=>c.group===e.group).every(c=>r.includes(c.car))&&r.every(c=>this.task.goals.some(l=>l.group===e.group&&l.car===c)),a=e.loaded===void 0||e.loaded===i.loaded,s=i.kind==="diesel"||r!==this.train,h=(!e.rail||e.rail===i.rail&&this.net.parked(i))&&(e.x===void 0||Math.abs(e.x-i.x)<=vl);return{count:t,grouped:o,detached:s,load:a,place:h,done:h&&s&&a&&o&&t===e.work.length}}get complete(){return!!this.task.goals.length&&!this.free&&!this.s.closed.length&&this.task.goals.every(e=>this.progress(e).done)}guidance(){const e=this.s,t=e.command,i=this.unit(t.car),r=e.dir,o=this.limit();let a=1/0,s=t.id;if(t.target==="couple")a=o.contact?o.distance*r:1/0,s="Couple · "+(o.contact||"No wagon");else if(t.target==="clear"){const g=this.unit(r===1?this.train[0]:this.train.at(-1));a=this.net.clearance(g,t.id,r,e.points),s="Clear "+t.id}else{const g=t.target==="site"?ot(this.map.sites,t.id):{rail:t.id,x:t.x};a=this.net.pathDistance(i,g,e.points),s=i.id+" → "+t.id+(t.target==="track"?" · "+t.x+" m":"")}const h=Number.isFinite(a)?a*r:1/0,c=h>o.distance+.04,l=c?o.distance:h,d=Math.abs(e.v),u=this.train.length-1,f=(t.target==="couple"&&!c?.015:.36)+d*.24+Cp(d,1.65/(1+.28*u),e.pressure,1.35+.43*u),m=f+6+d*1.3,x=l<=f?"stop":l<=m?"slow":"approach";return{label:s,flag:x,delta:a,blocked:c,distance:l,reason:c?o.stop:h<-vl?"Reverse":"",ahead:o}}throttle(e){if(this.s.service)return"Wait for the crew to finish.";if(e>0){if(this.s.crew.driver)return"Board the diesel at the cab ladder.";const t=this.held(this.train);if(t)return"Release the handbrake on "+t+".";if(yf(this))return"Move the flagman clear of the train.";this.s.brake=0}return this.s.power=Ie(this.s.power+e,0,5),""}brake(e=1){this.s.brake=Ie(e,0,1),this.s.power=0}reverse(){return this.free?this.free:(this.s.dir=this.s.dir===1?-1:1,"")}move(e){const t=this.s;for(const i of this.train){const r=this.unit(i);Object.assign(r,this.net.offset(r,e,t.points))}t.travel+=e}tick(){const e=this.s;if(e.finished)return;e.elapsed+=kt;const t=this.train.length-1,i=kt/(e.pressure<e.brake?1.35+.43*t:1.9+.58*t);if(e.pressure+=Ie(e.brake-e.pressure,-i,i),e.service){if(e.service.time+=kt,e.service.time>=6){const{car:l,action:d,site:u}=e.service;this.unit(l).loaded=d==="load",e.history.push({car:l,action:d,site:u}),this.message=l+" · "+(d==="load"?"Loaded":"Unloaded")+" at "+u,delete e.service}return}if(!e.v&&!e.power)return;const r=Math.abs(e.v),o=e.power===1?.165/(1+r*2.1):.31*Math.max(e.power-1,0)/(1+.36*t),a=.049+.009*r+.008*r*r+e.pressure*1.65/(1+.28*t),s=Math.max(0,r+(o-a)*kt),h=this.limit(),c=Math.min(s*kt,h.distance);if(c&&yf(this,c*e.dir)){this.brake(),e.v=0,this.message="Move the flagman clear of the train.";return}if(c&&this.move(c*e.dir),e.v=s*e.dir,s&&s*kt>=h.distance){const l=h.contact?Math.ceil(Math.max(0,s*3.6-3))*2:h.stop.startsWith("Road ")?40:30;e.penalty+=l,this.message=h.stop+(l?" · −"+l+" points":" · Buffers together"),e.v=0,this.brake()}}}function ab(n,e,t,i){t+=i*.38;for(const r of[-1,1]){const o=e+r*.73;n.box(Ce,o,.3,t,.15,1.33,.15),n.line(he,de(o,.805,t),de(o,.066,t+i*1.18),.151,.142),n.box(Ce,o,.038,t+i*.6,.182,.112,1.41),n.cyl(Ce,o,.891,t-i*.23,.24,.29,"z"),n.box(Je,o,.784,t-i*.122,.548,.418,.027)}n.box(xt,e,.784,t,2.622,.419,.218)}function Ih(n,e,t,i,r="#fff1d1",o="#172f34"){n.box(he,t,.86,i,.076,2.08,.076);const a=ye(n,t,2.06,i);a.scale.set(n.scale.x,1,n.scale.z),Vi(a,e,0,0,0,1.05,.61,r,o),a.finish()}function cb(n,e,t){const i=cr(t.map,e),r=ye(n,i.x,0,i.z);r.scale.x=-e.side;const o=2315648,a=16097834,s=e.kind==="warehouse"||e.kind==="platform",h=e.kind==="platform"?"#126987":"#ffcc3c";Ih(r,e.id,3.65,e.kind==="platform"?14:-8.9,h,e.kind==="platform"?"#ffffff":"#21241d");const c=ye(r),l=(d,u,f,m,x,g)=>{const p=Mt(r,d,u,f,0,m,x,-ve/2,g);p.scale.x*=r.scale.x};if(s){const d=e.kind==="platform",u=d?.65:1.366,f=d?6:10,m=d?34:20;r.box(11971479,3+f/2,u/2-.15,0,f,u+.3,m),r.box(14338476,3+f/2,u,0,f+.04,.13,m),r.box(He,3.35,u+.071,0,.14,.01,m),r.box(o,5.8,5.48,0,5.77,.27,m-.3);for(let x=-m/2+2;x<m/2;x+=5.4)r.box(o,6.87,2.87,x,.168,5.22,.165),r.box(o,5.52,5.17,x,4.51,.24,.165),r.line(o,de(6.86,3.71,x),de(4.21,5.14,x),.152,.152),r.box(16774077,4.59,5.084,x,1.63,.126,.29);if(d){for(const x of[-10,-4,7]){r.box(zt,5,1.09,x,.72,.152,2.91),r.box(zt,5.36,1.411,x,.108,.61,2.91);for(const g of[-1,1])r.box(he,5,.86,x+g,.26,.59,.1);Fn(r,4.45,u+.067,x+2.28).rotation.y=ve}l(e.id,2.866,5.486,2.47,.77,"#135d7b")}else{r.box(11292721,11.85,3.37,0,6.11,7.02,19.7),r.box(he,11.84,6.98,0,6.45,.235,20),r.box(Ce,8.75,3.11,0,.13,3.44,4.58);for(const x of[-1,1]){r.box(o,8.71,3.115,x*4.465,.14,3.49,4.25);for(let g=0;g<7;g++)r.box(Ht,8.73,5.934,x*(g*1.337+.76),.2,.82,1.198);for(let g=0;g<8;g++)r.box(g%2?14390091:12814407,5.37,u+.459+Math.floor(g/4)*.8,x*(4+g%4*1.15),1.03,.774,1.09)}c.box(a,0,1.83,0,1.3,.77,1);for(const x of[-1,1])c.box(he,0,1.44,x*.332,1.62,.117,.105);c.box(a,1.58,1.861,0,1.21,.954,1.36),c.box(he,.9,2.5,0,.177,2.3,1.1),c.box(he,1.51,3.63,0,1.36,.13,1.36);for(const x of[-1,1])for(const g of[1.27,1.86])c.cyl(Ce,g,1.62,x*.66,.27,.24,"z")}}else if(r.box(12563611,9,-.24,0,12,.35,19.9),e.kind==="grain"){for(const d of[-4.05,4.05]){r.cyl(Je,10.1,7.24,d,3.71,14.52,"y",18),r.cyl(a,10.1,11,d,3.747,2.24,"y",18),r.cyl(Re,10.1,15.23,d,3.813,1.51,"y",18,.164);for(const u of[1.65,6,9.58,14.5])r.torus(he,10.1,u,d,3.741,.059,"y");for(const u of[-1,1])r.box(Re,6.21,7.51,d+u*.39,.086,15,.075);for(let u=0;u<36;u++)r.box(Re,6.19,.3+u*.41,d,.08,.078,.8);r.line(Re,de(10,15.7,d),de(0,9.21,0),.31)}r.box(o,4.21,5.15,0,1.33,10.53,2.77),r.box(o,2.37,9.91,0,7.75,.382,3.3),r.box(a,0,8.36,0,2.2,2.95,2.27),r.cyl(a,0,6.42,0,.48,1.2,"y",12,2.18),c.cyl(he,0,5.45,0,.35,1.02);for(let d=0;d<5;d++)c.cyl(Re,0,5.04+.156*d,0,.41,.06);c.cyl(He,0,4.96,0,.43,.094)}else if(e.kind==="oil"){for(const d of[-4.41,4.41]){r.cyl(Je,10,4.31,d,3.8,8.87,"y",24);for(const u of[2.14,6.61])r.cyl(zt,10,u,d,3.83,.94,"y",24);r.torus(Re,10,9.38,d,3.72,.044,"y");for(let u=0;u<18;u++)r.cyl(he,10+3.72*Math.cos(u*ve/9),8.97,d+3.72*Math.sin(u*ve/9),.037,.89);r.line(Re,de(6.85,.58,d),de(4.38,.58,0),.135)}r.box(zt,4.38,.68,0,2.61,1.41,1.78),r.torus(xt,3.03,1.1,0,.36,.046,"x"),c.line(Ce,de(3.3,.78,0),de(1.22,1.4,0),.08)}else{for(const d of[-3.46,4.41]){for(const u of[-7.45,7.45])r.box(a,d,4,u,.43,8.33,.446);r.box(a,d,8.09,0,.652,.74,16.07)}r.box(o,1,8.65,0,10.94,.917,1.531);for(const d of[-2.5,2.5])c.box(Ce,0,5.83,d,.057,4.88,.055);c.box(a,0,3.791,0,.843,.309,6.78);for(let d=0;d<4;d++)for(let u=0;u<6;u++)r.box(u%2?15176515:16366183,7.36+.47*u,.13+d*.364,0,.451,.349,11.12)}if(e.kind!=="platform"){const d=e.kind==="warehouse"?5.49:6.91;Fn(r,4.13,e.kind==="warehouse"?1.434:-.063,d,!0).rotation.y=ve;for(const u of[-1,1])r.box(He,2.18,-.109,u*1.25,1.39,.053,.14);e.kind!=="oil"&&l(e.id+" · "+To[e.kind],e.kind==="warehouse"?2.86:e.kind==="timber"?-4.53:-1.527,e.kind==="warehouse"?5.49:e.kind==="timber"?8.62:8.87,4.96,.76,"#145556")}return c.finish(),r.finish(),()=>{const d=t.s.service,u=(d==null?void 0:d.site)===e.id,f=u?d.time/6:0,m=Math.sin(ve*f);c.visible=e.kind==="grain"||e.kind==="timber"||!!u,e.kind==="warehouse"&&(c.position.x=2.02+3.85*((d==null?void 0:d.action)==="load"?1-f:f)),e.kind==="grain"&&(c.position.y=-.855*m),e.kind==="timber"&&(c.position.y=.65*m),u&&(c.position.z=t.unit(d.car).x-e.x)}}function lb(n,e){const t=e.map,i=cc(t),r=ye(n),o=ye(n);r.box(9546298,-i.y,-.45,i.x,i.h+950,.54,i.w+950);for(const f of[-1,1])for(let m=0;m<i.w+140;m+=6){const x=-i.y+f*(i.h/2+De()*10),g=i.x-i.w/2-70+m;if(De()<.78&&tn(o,x,g,7+De()*8,De()<.59),dn(o,x-f*2,g,1.1+De()),m%36===0){const p=8+De()*13;o.box(m%72?14987892:15784110,x+f*23,p/2,g,13,p,27),o.box(12080177,x+f*23,p,g,13.6,.75,27.6);for(let v=2;v<p-1;v+=3.1)for(let y=-4;y<=4;y++)o.box(Ht,x+f*16.46,v,g+y*2.794,.11,1.58,1.283)}}for(const f of[-1,1])for(let m=0;m<i.h+90;m+=4)tn(o,-i.y-i.h/2-45+m,i.x+f*(i.w/2+De()*12),6+De()*11,De()<.38);const a=t.roads.map(f=>({x:(f.x+f.x2)/2,y:(f.y+f.y2)/2,w:Math.abs(f.x-f.x2)+8,h:Math.abs(f.y-f.y2)+8}));a.push(...t.sites.map(f=>Ao(t,f)));for(const f of t.switches){const[m,x]=ei(t,f);a.push({x:(m.x+x.x)/2,y:(m.rail.y+x.rail.y)/2,w:66,h:25})}const s=(f,m,x)=>!a.some(g=>Math.abs(g.x-f)<g.w/2+x&&Math.abs(g.y-m)<g.h/2+x),h=(f,m,x)=>s(f,m,x)&&!t.tracks.some(g=>Math.abs(g.y-m)<3+x&&f>=g.start-3-x&&f<=g.end+3+x);for(const f of t.tracks)for(const m of[-1,1])for(let x=f.start+6;x<f.end;x+=7){const g=-(f.y+m*(10+De()*3));h(x,-g,3.4)&&(m===-1&&De()<.65&&tn(o,g,x,7+De()*9,!0),De()<.65&&dn(o,g+m,x,1+De()*1.2))}for(const f of t.roads)if(f.y===f.y2){let m=!1;for(let x=Math.min(f.x,f.x2)+12;x<Math.max(f.x,f.x2)-7;x+=27){const g=f.y<=i.y?1:-1,p=-f.y+g*5;if(!h(x,-p,.55)||(o.cyl(he,p,3.27,x,.085,6.87),o.box(he,p-g*.9,6.67,x,1.94,.11,.12),o.box(Je,p-g*1.81,6.57,x,.95,.18,.35),m||!h(x+8,f.y-g*11,6.6)))continue;m=!0,o.box(9868423,p+g*3,-.24,x+8,8,.31,14);const v=Xp(f.y<=i.y?0:1);v.position.set(p+g*2,-.08,x+8),v.rotation.y=ve/2,n.add(v)}}const c=new Th,l=Math.min(72,Math.round(39e3/t.tracks.reduce((f,m)=>f+m.end-m.start,0)));for(const f of t.tracks)for(let m=0;m<(f.end-f.start)*l;m++){const x=f.start+De()*(f.end-f.start),g=(m%2?1:-1)*(1.85+De()**1.6*5.7),p=-f.y+g;if(!s(x,-p,.27))continue;const v=(.22+.37*De()**2)*Math.min(1,Math.abs(g)-1.15);Op(c,p,x,v,m%14===0)}c.build(n,!0);const d=t.sites.map(f=>cb(n,f,e));for(const f of t.switches){const m=e.net.nodes.filter(x=>x.id===f.id);for(const x of m){const g=ye(n,-x.rail.y,0,x.x),p=m.find(y=>y!==x);g.scale.set(Math.sign(p.rail.y-x.rail.y),1,x.dir);const v=uy(g,Wa/2,x.stub);if(v){Ih(g,f.id,3.92,1.78);const y=ye(g,e0,.18,t0);y.cyl(He,0,.676,0,.051,1.37),y.cyl(Ce,0,1.29,0,.078,.338),y.finish(),d.push(()=>{const _=+e.s.points.includes(f.id);v(_),y.rotation.z=(_-.5)*1.62})}g.finish()}}for(const f of t.tracks){const m=e.net.nodes.filter(g=>g.rail===f);let x=f.start;for(const g of m.filter(p=>!p.stub).sort((p,v)=>p.x-v.x))hf(n,-f.y,x,g.x-(g.dir===1?0:17)),x=g.x+(g.dir===1?17:0);hf(n,-f.y,x,f.end);for(const g of[-1,1]){const p=g===1?f.end:f.start;m.some(v=>v.stub&&v.x===p)||(ab(r,-f.y,p,g),Ih(r,f.id,-f.y+3.77,p,"#124a59","#fff4cd"))}}for(const f of t.roads){const m=f.x!==f.x2,x=Math.hypot(f.x-f.x2,f.y-f.y2),g=ye(n,-(f.y+f.y2)/2,m?-.071:-.064,(f.x+f.x2)/2);m||(g.rotation.y=ve/2),g.box(7764601,0,-.16,0,7.4,.32,x);for(let p=-x/2+2;p<x/2-1;p+=5)g.box(Je,0,.008,p,.109,.01,2.26);for(const p of[-1,1])g.box(12564908,3.58*p,.011,0,.22,.088,x);g.finish()}const u=Dh(e);for(const f of u){if(f.kind!=="gate")continue;const m=f.side,x=ye(n,f.x,0,f.z);x.box(he,0,.93,0,.16,2.04,.16),x.box(He,0,1.12,0,.32,.53,.35);for(const y of[-1,1])x.cyl(Ce,0,1.12,y*.2,.098,.1,"z");Vi(x,f.id,0,2.16,0,.91,.43);const g=ye(x),p=-m*1.78;for(const y of[.42,1.42]){g.box(xt,p,y,0,3.54,.16,.12);for(let _=0;_<4;_++)g.box(Je,-m*(.38+.87*_),y,0,.39,.162,.125)}for(const y of[-m*.18,-m*3.45])g.box(he,y,.9,0,.099,1.08,.098);g.line(he,de(-m*.18,.5,0),de(-m*3.45,1.34,0),.082),g.finish(),x.finish();const v=()=>e.s.openGates.includes(f.id)?m*ve/2:0;g.rotation.y=v(),d.push(()=>{g.rotation.y+=Math.max(-.103,Math.min(.103,v()-g.rotation.y))})}for(const f of e.net.crossings){const m=cr(t,f).x;r.box(6842984,m,-.045,f.x,5.9,.056,7.7)}for(const f of u){if(f.kind!=="road")continue;const m=ye(n,f.x,0,f.z);m.box(Ce,0,1.23,0,.12,2.63,.12),m.box(he,0,.87,0,.765,1.07,.41),m.box(He,0,.87,0,.7,.974,.427);for(const p of[-1,1]){m.box(2110776,0,.925,p*.22,.57,.31,.037),m.cyl(zt,-.14,.925,p*.26,.088,.099,"z"),m.cyl(xt,.14,.925,p*.26,.088,.099,"z");for(const v of[.55,.61,.67])m.box(Ce,0,v,p*.22,.43,.021,.031)}Vi(m,f.id,0,1.492,0,.82,.369);for(const p of[-1,1])m.box(Je,0,2.58,0,.136,1.36,.14,0,0,p*.85);const x=ye(m,0,1.921,0),g=new wn;x.add(new St(new Ws(.213,10,7),g)),d.push(()=>{g.color.set(e.s.closed.includes(f.id)?2490225:16721937)}),m.finish()}return r.finish(!1),o.finish(),()=>d.forEach(f=>f())}function hb(n,e,t){const i=e.s,r=new Yf,o=new An(51,1,.075,410),a=new mp({canvas:n,antialias:!0}),s=Fp(r,a),h=lb(r,e),c=Hp(e.engine.id),l=zp(c.m),d=Fn(c.m,0,1.74,3.17,!1),u=Ah(r),f=Ah(r,!1),m=Up(r,o),x=new Map,g=i.stock.map(W=>{const _e=W.kind==="box"?Vp(W.id):null,fe=W.kind==="hopper"?Kp(W.id):null,ke=W.kind==="flat"?jp(W.id):null,Ee=_e??fe??ke??(W.kind==="diesel"?c:Wp(W.id)),F=Ee.m;return x.set(W.id,F),r.add(F),()=>{var ee;const O=X=>cr(e.map,e.net.offset(W,X,i.points)),{x:Z,z:oe,yaw:U}=bs(e,W);F.position.set(Z,0,oe),F.rotation.y=U;for(const{axle:X,offset:P}of Ee.wheels){const A=O(P),N=A.x-F.position.x,z=A.z-F.position.z;X.position.set(N*Math.cos(U)-z*Math.sin(U),.46,z*Math.cos(U)+N*Math.sin(U)),X.rotation.set((e.train.includes(W.id)?i.travel:0)/.46,A.yaw-U,0,"YXZ")}const se=e.cut(W.id);if(Ee.link.rotation.x=se.indexOf(W.id)>0?-ve/2:0,"handwheels"in Ee)for(const X of Ee.handwheels)X.rotation.x=i.handbrakes.includes(W.id)?0:7.78;const ae=((ee=i.service)==null?void 0:ee.car)===W.id?i.service:null,C=ae?Math.min(1,ae.time,6-ae.time):0;if(_e){_e.crates.visible=W.loaded;const X=ae?ot(e.map.sites,ae.site).side:0;_e.door.position.z=X===1?-3.13*C:0,_e.otherDoor.position.z=X===-1?-3.13*C:0}if(fe)for(const[X,P]of fe.lids.entries())P.position.z=(X===0?1:-1)*(2.75-1.99*C);if(ke){const X=i.history.some(P=>P.car===W.id&&P.action==="load");ke.logs.visible=W.loaded&&!X,ke.boards.visible=W.loaded&&X}}}),p=new ResizeObserver(()=>{const W=n.clientWidth,_e=n.clientHeight;!W||!_e||(a.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(26e5/(W*_e)))),a.setSize(W,_e,!1),o.aspect=W/_e,o.updateProjectionMatrix())});p.observe(n);const v=(W,_e,fe,ke)=>{const Ee=x.get(W.id);return de(_e,fe,ke).applyQuaternion(Ee.quaternion).add(Ee.position)};let y=0,_=30,L=.34,T=-2.33,k=ve,D=-.21,w=.69,M=.69;const R=de(0,0,0);let I,K=i.dir===1?ve:0,J=1;const j=[];function $(W,_e){function fe(O,Z){const oe=O.end*rr(ft(O.car)),U=Z.end*rr(ft(Z.car)),se=e.net.pathDistance(O.car,Z.car,i.points)+U-oe;if(Number.isFinite(se)){const ae=Math.ceil(Math.abs(se)/3);for(let C=0;C<ae;C++){const ee=cr(e.map,e.net.offset(O.car,oe+se*C/ae,i.points));j.push(de(ee.x+O.side*2.39*Math.cos(ee.yaw),0,ee.z-O.side*2.39*Math.sin(ee.yaw)))}}j.push(v(Z.car,Z.side*2.39,0,U))}if(W.side===_e.side){fe(W,_e);return}const ke=[1,-1].map(O=>{const Z=e.unit(O>0?e.train.at(-1):e.train[0]),oe=Math.abs(e.net.pathDistance(W.car,Z,i.points))+Math.abs(e.net.pathDistance(Z,_e.car,i.points))+(e.limit(O).contact&&e.limit(O).distance<2?1e4:0);return{car:Z,end:O,score:oe}}),{car:Ee,end:F}=ke.sort((O,Z)=>O.score-Z.score)[0];fe(W,{car:Ee,end:F,side:W.side});for(const O of[W.side,_e.side])j.push(v(Ee,O*2.39,0,F*(ft(Ee)/2+1.3)));fe({car:Ee,end:F,side:_e.side},_e)}const ce=(W,_e)=>{const{id:fe,end:ke}=lc(e),Ee=e.unit(fe),F=x.get(fe),O=i.crew.flagman;if(O)return j.length=0,I=void 0,J=0,R.set(O.x,0,O.z),u({pos:R,side:i.side,end:ke,visible:y!==2,elapsed:i.elapsed,yaw:O.yaw,walking:!t.driver&&t.moving,climb:0,facing:0}),Ee;const Z=ke*rr(ft(Ee)),oe=v(Ee,i.side*Fs,0,Z);if((I==null?void 0:I.car)!==Ee||I.end!==ke||I.side!==i.side){const ee={car:Ee,side:i.side,end:ke===1?1:-1};I?$(I,ee):J===0&&R.copy(v(Ee,i.side*2.39,0,Z)),I=ee}const U=j[0];let se=!1;if(U){J=Math.max(0,J-W*3);const ee=R.distanceTo(U);ee<.07?j.shift():J||(se=!0,R.lerp(U,Math.min(1,W*3.6/ee)))}else J=Math.min(1,J+W*3),J===1?R.copy(oe):R.lerp(oe,Math.min(1,W*8));const ae=U?Math.atan2(R.x-U.x,R.z-U.z):F.rotation.y,C=(i.dir>0?ve:0)-K;return K+=Ie(C,-W*5.9,W*5.9),u({pos:R,side:i.side,end:ke,visible:y!==2,elapsed:i.elapsed,yaw:J?F.rotation.y:ae,walking:se,climb:J,facing:K,sign:J===1&&e.train.includes(fe)?_e:void 0,watch:!0}),Ee};function te(W,_e,fe){for(const Z of g)Z();h();const ke=t.walker,Ee=i.crew.driver;d.visible=y!==1&&!Ee,f({pos:Ee?de(Ee.x,0,Ee.z):R,side:-1,end:1,visible:!!Ee&&y!==1,elapsed:i.elapsed,yaw:(Ee==null?void 0:Ee.yaw)??0,walking:t.driver&&t.moving,climb:0,facing:0}),d.rotation.y=i.dir===1?-ve/2:ve/2,l.update({...i,running:!0,air:1,starter:0,battery:!0,parked:i.handbrakes.includes(e.engine.id)}),c.lights(!0),c.hose.visible=e.train.at(-1)!==e.engine.id;const F=ce(W,_e);let O=c.m.position;if(y===0||y===3)y===0&&ke?O=de(ke.x,0,ke.z):y===3?O=x.get(F.id).position:O=v(e.engine,0,0,e.train.length>1?e.train.indexOf(e.engine.id)<e.train.length/2?5:-5:0),o.position.set(Math.sin(T)*Math.cos(L)*_,Math.sin(L)*_,Math.cos(T)*Math.cos(L)*_).add(O),o.lookAt(O.x,1.48,O.z);else if(ke)O=o.position.set(ke.x,1.69,ke.z),o.rotation.set(ke.pitch,ke.yaw,0,"YXZ");else if(y===1){M+=(w-M)*(1-Math.exp(-10*W));const Z=Ie((Math.abs(M)-.77)/1.24,0,1);for(const[oe,U]of c.panes.entries())U.position.y=3.201-Ie((oe?1:-1)*M-.9,0,1)*1.15;o.position.copy(v(e.engine,M,3.49-.29*Z,3.087+Z*.29)),o.rotation.set(D,c.m.rotation.y+k,0,"YXZ")}else O=R,o.position.copy(R).setY(1.69+.573*J),o.rotation.set(D,x.get(F.id).rotation.y+k,0,"YXZ");o.fov=y===1||y===2?68:48,o.updateProjectionMatrix(),m(fe&&fe.distance>2.1?de(fe.x,0,fe.z):void 0,(fe==null?void 0:fe.kind)==="road"?2.83:(fe==null?void 0:fe.kind)==="gate"||(fe==null?void 0:fe.kind)==="point"?2.04:1.32),s(O.x,O.z),a.render(r,o)}let ge,xe;return n.onpointerdown=W=>{n.setPointerCapture(W.pointerId),ge={x:W.clientX,y:W.clientY,moved:!1}},n.onpointermove=W=>{if(!ge)return;const _e=W.clientX-ge.x,fe=W.clientY-ge.y;if(!(!ge.moved&&Math.hypot(_e,fe)<3))if(ge={x:W.clientX,y:W.clientY,moved:!0},y===1||y===2){if(t.walker)return t.steer(-_e*.005,-fe*.005);k-=_e*.005,D=Ie(D-fe*.005,-1.38,1.2)}else T-=_e*.006,L=Ie(L+fe*.006,.095,1.56)},n.onpointerup=W=>{if(y===1&&!t.walker&&ge&&!ge.moved){const _e=new lp,fe=n.getBoundingClientRect();_e.setFromCamera(new Te((W.clientX-fe.left)*2/fe.width-1,1-(W.clientY-fe.top)*2/fe.height),o);const ke=_e.intersectObjects(l.targets,!1)[0],Ee=ke&&l.keys.get(ke.object);Ee&&(xe==null||xe(Ee))}ge=void 0},n.onwheel=W=>{W.preventDefault(),_=Ie(_*Math.exp(W.deltaY*.0015),5,135)},{view:te,setLever(W){xe=W},camera(W){(W===1||W===2)&&t.select(W===1?"driver":"flagman"),y=W,k=i.dir>0?ve:0,D=-.18,W===3&&(_=13,L=.28,T=i.side*1.31),W===0&&(_=t.walker?8:30,L=.34,T=-2.33)},get mode(){return y},dismount(){const W=j.length?J&&R.distanceTo(j[0])<1.5?j[0]:R:void 0;return t.dismount(Math.abs(w)>1&&w>0?1:-1,W)},get walking(){return!i.crew.flagman&&(!!j.length||J<1)},window(W){if(y!==1)return;const _e=W*(Math.cos(k)<0?-1:1);w=W===0||w*_e<-1?.69:_e*2.02},flip(){if(t.walker)return t.steer(ve,0);k+=ve,D=-.18},dispose(){p.disconnect(),r.traverse(W=>{var _e;if(W instanceof Zh&&W.dispose(),W instanceof St){W.geometry.dispose();for(const fe of[W.material].flat())(_e=fe.map)==null||_e.dispose(),fe.dispose()}}),a.dispose()}}}const db="<h3>Crew</h3><p>T switches between driver and flagman. Stop, then press E to climb down. Walk with WASD. Hold Shift to hurry. Drag or use the arrow keys to look. Q faces the marked target. Press E at the cab ladder as driver or at any corner step as flagman to board.</p><h3>Ground work</h3><p>On foot, select a route control on the plan or panel to mark it. Walk to the lever, gate post or yellow crossing cabinet and press E. Hold road turns the rail lamp green. Reopen the road once clear.</p><p>Use B beside a yellow wheel to apply or release a handbrake. Secure the wagons you will leave behind. At touching buffers use E or J to split or couple. Release the brake after coupling. On board, J couples and the scissors split with automatic handbrakes. B operates the diesel handbrake in the cab.</p><h3>Driving</h3><p>W adds power and releases the air brake. S reduces power. [ and ] select 20% steps. Space requests full brake. Stop with power off and at least 50% brake to reverse with X or work equipment. Use the plan or Route buttons for shortcuts while aboard.</p><p>C changes view. F looks back. In the cab use A and D to lean, Z to centre. U sends the flagman to the other side when aboard. Select a wagon and a destination, then Send flagman. Circles mean approach, low sweeps mean slow, raised means stop. R starts a six-second transfer.</p><p>O shows the order. Tab toggles the crew panel. M toggles the plan. Esc pauses. Positions save in this browser.</p>",bf=["External","Driver","Flagman","Wagon"];function ub(n,e,t,i){const r=n.tasks[e],o=$p(n,e);let a;try{a=new sb(n,r,t)}catch{return $i("Unreadable shift","<p>The saved progress could not be loaded. Start again from the task positions?</p>","Restart",()=>{localStorage.removeItem(o),yt("launch").querySelector("button").click()}),!1}const s=new nb(a),h=new Set,c=a.s,l=document.createElement("div");l.id="openShift",l.innerHTML='<div class="yardTop">'+Ge("exit","‹ Editor")+'<div class="name"><small>'+It(n.name)+"</small><strong>"+It(r.name)+'</strong></div><span class="stretch"></span>'+Ge("order","Order · O")+Ge("map","Plan · M")+Ge("crew","Crew")+Ge("mute","Sound")+Ge("help","?","mini","Controls")+Ge("pause","Ⅱ","mini","Pause")+'</div><div class="workbench"><section id="driving"><div id="stage"><canvas aria-label="Open shift. Drag to look around." id="custom"></canvas><div id="cameraButtons">'+bf.map((F,O)=>Ge("cam:"+O,F)).join("")+'</div><div id="status" role="status" hidden></div><div id="readout"></div><div id="throttle">'+Ge("reverse","X · →")+Ge("down","−","mini","Reduce power")+Ge("up","+","mini","Increase power")+Ge("less","[","mini","Reduce brake")+Ge("stop","Brake","stopKey","Space")+Ge("more","]","mini","Increase brake")+'</div><div id="footPad"><span>WASD · Walk<br>Shift · Run</span>'+["A","W","S","D"].map(F=>'<button data-walk="Key'+F+'" aria-label="Walk '+F+'">'+F+"</button>").join("")+'</div></div><div id="actions"></div><div id="plan"><svg id="live" aria-label="Live yard plan" viewBox="'+Jy(n)+'"></svg><span id="planNote"></span></div></section><aside id="crewPanel"><div id="flag"></div><div id="team"></div><div id="controls"></div><div id="stock"></div><div id="ops"></div><div id="record"></div></aside></div>',document.body.append(l);const d=yt("custom");let u;try{u=hb(d,a,s)}catch(F){throw l.remove(),F}const f=new Jp,m=new AbortController,x=m.signal;let g=performance.now(),p=0,v=0,y=0,_=0,L=0;const T=F=>l.querySelector('[data-act="'+F+'"]'),k=F=>{if(!F)return;const O=yt("status");O.hidden=!1,O.textContent=F,L=performance.now()+2800};function D(){try{c.finished?localStorage.removeItem(o):localStorage.setItem(o,JSON.stringify(c))}catch{k("Browser storage full. This shift could not be saved.")}v=c.elapsed+2}function w(){D(),m.abort(),cancelAnimationFrame(_),f.close(),u.dispose(),l.remove(),i()}function M(){D(),$i("Shift paused","<p>"+It(r.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+' s</p><div class="controls">'+Ge("restart","Restart shift","remove")+Ge("exit","Return to editor","pale")+"</div>","Resume");const F=document.querySelector("dialog[open]");F.querySelector('[data-act="exit"]').onclick=()=>{F.close(),w()},F.querySelector('[data-act="restart"]').onclick=()=>{F.close(),$i("Restart shift?","<p>Clear progress for this task and restore its starting positions?</p>","Restart",()=>{c.finished=!0,w(),yt("launch").querySelector("button").click()})}}function R(){const F=r.goals.map(O=>{const Z=a.progress(O),oe=(U,se)=>'<div class="criterion '+(se?"met":"")+'">'+(se?"✓":"○")+" &nbsp;"+It(U)+"</div>";return"<h3>"+O.car+" · "+oc[a.unit(O.car).kind]+"</h3>"+O.work.map((U,se)=>oe((U.action==="load"?"Load":"Unload")+" at "+U.site,se<Z.count)).join("")+(O.rail?oe("Finish on "+O.rail+(O.x!==void 0?" at "+hn(O.x):""),Z.place):"")+(O.loaded!==void 0?oe(O.loaded?"Loaded":"Empty",Z.load):"")+(O.group?oe("Coupled group "+O.group,Z.grouped):"")+(a.unit(O.car).kind!=="diesel"?oe("Detached and secured",Z.detached):"")}).join("");$i(r.name,"<p>"+It(n.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+" s · "+c.penalty+' penalty points</p><svg class="orderPlan" viewBox="'+Yy(n)+'">'+Lh(n,r,"",c.command.car,a)+"</svg>"+(F?"<p>Finish stopped with the road open. Work in any order across wagons.</p>"+F:"<p>No fixed goals. Use the crew panel to split and assemble trains.</p>")+(c.history.length?"<h3>Completed work</h3>"+c.history.map(O=>"<div>"+O.car+" · "+O.action+" · "+O.site+"</div>").join(""):""))}function I(F){h.clear(),u.camera(F),bf.forEach((O,Z)=>T("cam:"+Z).classList.toggle("active",Z===F))}function K(){yt("live").innerHTML=Lh(n,r,"",c.command.car,a),y=c.elapsed+.13}function J(F,O){const Z=yt(F);Z.dataset.mark!==O&&(Z.innerHTML=O,Z.dataset.mark=O)}function j(F=c.command.car,O=c.command.target+":"+c.command.id){const Z=a.train.map(ae=>[ae,ae]),oe=a.unit(F),U=[...n.sites.filter(ae=>zo[ae.kind]===oe.kind).map(ae=>["site:"+ae.id,ae.id+" · "+To[ae.kind]]),["couple:","Buffer contact"],...n.tracks.map(ae=>["track:"+ae.id,"Spot on "+ae.id]),...n.switches.filter(ae=>!a.net.links.includes(ae.id)).map(ae=>["clear:"+ae.id,"Clear "+ae.id])];U.some(ae=>ae[0]===O)||(O=U[0][0]);let se="";if(O.startsWith("track:")){const ae=ot(n.tracks,O.slice(6));se=wr("place","Centre on "+ae.id+" (m)",c.command.target==="track"&&c.command.id===ae.id?c.command.x:Math.round((ae.start+ae.end)/2),"number")}yt("team").innerHTML="<h3>Flagman</h3>"+Pi(Jt("car","Vehicle",Z,F),Jt("target","Move to",U,O))+se+'<div class="controls">'+Ge("send","Send flagman","pale")+Ge("side","Other side","pale","Change side at rest (U)")+"</div>"}const $=F=>l.querySelector('[data-field="'+F+'"]').value;l.onchange=F=>{const O=F.target.dataset.field;(O==="car"||O==="target")&&j($("car"),$("target"))};const ce=F=>{if(a.free)return a.free;if(F.target==="track"){const O=ot(n.tracks,F.id);if(!Number.isFinite(F.x)||F.x<O.start||F.x>O.end)return"Enter a position between "+O.start+" and "+O.end+" m."}return c.crew.flagman?"Board a step before sending the flagman.":(delete c.crew.perch,c.command=F,j(),"Flagman · "+a.guidance().label)};function te(F,O){const{primary:Z,joint:oe,brake:U,board:se,target:ae}=O,C=s.walker;l.classList.toggle("onFoot",!!C);const ee=Ge("swap","T · "+(s.driver?"Flagman":"Driver"),"swap"),X="<strong>"+s.role+"</strong>";if(C){const P=ae?Ge("face","Q · Face "+ae.id+" · "+Math.ceil(ae.distance)+" m","face","Face "+ae.id):Ge("return","Find train","face");J("actions",X+ee+'<div class="options">'+(Z?Ge("use","E · "+Z.label,"gold"):ae?'<span class="toward">'+It(ae.label)+"</span>":"")+(U&&U!==Z?Ge("hand","B · "+U.label):"")+(oe&&oe!==Z?Ge("join","J · "+oe.label):"")+(se&&se!==Z?Ge("board","G · "+se.label):"")+"</div>"+P)}else{const[P,A]=F.stop.split(" "),N=a.held(a.train),z=P==="Road"||P==="Gate",H=N?N===a.engine.id?Ge("hand","B · Release diesel brake","gold"):"Handbrake on "+N:c.crew.driver?"Driver on foot":!c.v&&z?Ge((P==="Road"?"road:":"gate:")+A,A+(P==="Road"?" · Hold road":" · Open gate"),"gold"):!c.v&&F.contact&&F.distance<=.02?Ge("join","J · Couple "+F.contact,"gold"):"";J("actions",X+ee+(c.v?"":Ge("use","E · Climb down"))+'<span class="stretch"></span>'+H)}}function ge(F=s.choices()){const O=a.guidance(),Z=c.service,oe=O.ahead;te(oe,F);const U=c.crew.flagman?"On foot":a.train.includes(lc(a).id)?u.walking?"Walking":O.flag==="stop"?"Stop":O.flag==="slow"?"Slow":"Approach":"Off train",se=Z?Z.car+" · "+Z.action+" · "+Math.ceil(6-Z.time)+" s":O.label,ae=Number.isFinite(O.delta)?(O.delta<-.05?"← ":O.delta>.05?"→ ":"")+hn(Math.abs(O.delta)):c.command.target==="couple"?"No contact ahead":"Check route",C=O.reason==="Reverse"?"Reverse":O.reason?"Limit · "+O.reason+" · "+hn(oe.distance):"Limit · "+oe.stop+" · "+hn(oe.distance);J("flag",'<div class="reading"><b>⚑ '+U+"</b><span>"+It(ae)+"</span></div><strong>"+It(se)+"</strong><div>"+It(C)+"</div>"),J("readout",'<div class="speed">'+(Math.abs(c.v)*3.6).toFixed(1)+" <span>km/h</span></div><div><small>Power "+c.power+'</small><i><em style="width:'+c.power*20+'%"></em></i></div><div><small>Cylinder '+Math.round(c.pressure*100)+'%</small><i><em style="background:#f78756;width:'+c.pressure*100+'%"></em></i></div>'),T("reverse").textContent="X · "+(c.dir===1?"REV →":"← FWD"),T("stop").textContent="Brake "+Math.round(c.brake*100)+"%",J("controls","<h3>Route"+(s.walker?" · Mark a control":"")+'</h3><div class="routes">'+n.switches.filter(N=>!a.net.links.includes(N.id)).map(N=>{const z=c.points.includes(N.id),H=a.net.occupied(N,c.stock);return Ge("point:"+N.id,"<b>"+N.id+"</b> "+(z?"↗ "+N.to:"┃ "+N.from)+(H?" · "+H.id:""),z?"lined":"",H?"Locked by "+H.id:"Switch "+N.from+" / "+N.to)}).join("")+(n.gates??[]).map(N=>Ge("gate:"+N.id,N.id+(c.openGates.includes(N.id)?" · Close gate":" · Open gate"),c.openGates.includes(N.id)?"lined":"")).join("")+[...new Set(a.net.crossings.map(N=>N.id))].map(N=>Ge("road:"+N,N+(c.closed.includes(N)?" · Open road":" · Hold road"),c.closed.includes(N)?"lined":"")).join("")+"</div>");const ee=(N,z)=>'<div class="cut">'+N.map((H,ie)=>(ie>0&&z?Ge("cut:"+ie,"✂","joint","Secure and split "+N[ie-1]+" / "+H):"")+'<button data-act="watch:'+H+'" title="'+(a.unit(H).loaded?"Loaded":"Empty")+(c.handbrakes.includes(H)?" · Handbrake on":"")+'" class="chip" style="background:'+Pd[a.unit(H).kind]+'">'+H+(a.unit(H).loaded?" •":"")+(c.handbrakes.includes(H)?" ⓑ":"")+"</button>").join("")+"</div>",X=c.cuts.filter(N=>N!==a.train),P=[1,-1];J("stock",(s.walker?"<h3>Mark a brake or joint</h3>"+Ge("return",s.driver?"Find cab ladder":"Find step","pale"):"<h3>Consist · cut at a joint</h3>")+ee(a.train,!0)+P.map(N=>{const z=a.limit(N);return z.contact&&z.distance<=.02?Ge("join:"+N,(s.walker?"Find joint · ":"Couple ")+z.contact+(s.walker?"":" · J"),"gold"):""}).join("")+(X.length?"<h3>Secured</h3>"+X.map(N=>ee(N,!1)).join(""):"")),J("ops",Z?"<p>"+It(se)+"</p>":a.available().map((N,z)=>Ge("service:"+z,(N.action==="load"?"Load ":"Unload ")+N.car+" at "+N.site+(z===0?" · R":""),"gold")).join(""));const A=r.goals.filter(N=>a.progress(N).done).length;J("record",a.complete?Ge("finish","Finish shift","gold"):Ge("order",r.goals.length?A+" / "+r.goals.length+" goals · View order":"Free shunt · View record","pale")+(A&&A===r.goals.length&&c.closed.length?"<p>Reopen the road to finish.</p>":""))}function xe(F){const O=c.cuts.length,Z=c.crew.active==="flagman",oe=s.walker?s.use(F):u.dismount();if(!c.v&&(s.walker||F==="board"||F==="primary")){s.walker||h.clear();const U=Z?2:1;u.mode!==U&&I(U)}return c.cuts.length!==O&&j(),oe}function W(F){f.start();const[O,Z]=F.split(":");let oe="";switch(O){case"exit":w();return;case"pause":M();return;case"mute":f.muted=!f.muted,T("mute").textContent=f.muted?"Muted":"Sound";break;case"order":R();return;case"help":$i("Open shift controls",db+"<p>L opens the yard rules.</p>");return;case"rules":{const U=Sh.slice(Sh.indexOf("## Yard editor")).trim().split(/\n\n+/).map(se=>se.startsWith("## ")?"<h2>"+It(se.slice(3))+"</h2>":"<p>"+It(se)+"</p>").join("");$i("Yard rulebook",U);return}case"crew":l.classList.toggle("noCrew");break;case"map":l.classList.toggle("noMap");break;case"cam":I(Number(Z));break;case"swap":I(s.driver?2:1);break;case"use":case"board":oe=xe(O==="board"?"board":"primary");break;case"hand":oe=s.walker?xe("brake"):a.handbrake(a.engine.id);break;case"return":{const U=s.returnTo();oe=s.aim(U.kind,U.id);break}case"face":s.walker&&(u.mode!==1&&u.mode!==2&&I(s.driver?1:2),s.face());break;case"view":I(s.walker?u.mode===0?s.driver?1:2:0:(u.mode+1)%4);break;case"turn":u.flip();break;case"window":u.window(Number(Z));break;case"side":a.free?oe=a.free:c.crew.flagman?oe="Walk around the train to change sides.":c.side=c.side===1?-1:1;break;case"point":oe=s.walker?s.aim("point",Z):a.points(Z);break;case"road":oe=s.walker?s.aim("road",Z):a.road(Z);break;case"gate":oe=s.walker?s.aim("gate",Z):a.gate(Z);break;case"watch":if(s.walker){oe=s.aim("brake",Z);break}if(a.train.includes(Z))j(Z),l.classList.remove("noCrew"),yt("crewPanel").scrollTop=0,oe="Choose a move for "+Z;else{const U=a.unit(Z),se=Ks(n,U);oe=Z+" · "+U.rail+" · "+hn(se.x)+(U.loaded?" · Loaded":" · Empty")}break;case"send":{const[U,se]=$("target").split(":");oe=ce({car:$("car"),target:U,id:se,x:U==="track"?Number($("place")):void 0});break}case"cut":if(s.walker){oe=s.aim("joint",a.train[Number(Z)-1]);break}oe=a.split(Number(Z)),j();break;case"join":if(s.walker){Z?oe=s.aim("joint",Number(Z)===1?a.train.at(-1):a.limit(-1).contact):oe=xe("joint");break}oe=a.join(Z?Number(Z):a.limit().distance<=.02&&a.limit().contact?c.dir:c.dir===1?-1:1),j();break;case"service":oe=a.start(a.available()[Number(Z||0)]);break;case"up":oe=u.walking?"Wait for the flagman to board.":a.throttle(1);break;case"down":oe=a.throttle(-1);break;case"stop":a.brake();break;case"less":case"more":a.brake(Ie(Math.round(c.brake*5)+(O==="more"?1:-1),0,5)/5);break;case"reverse":oe=a.reverse();break;case"finish":if(!a.complete)break;c.finished=!0,D(),$i("Shift complete","<p>"+It(r.name)+" · "+Math.floor(c.elapsed/60)+" min "+Math.floor(c.elapsed%60)+" s</p><p>"+c.history.length+" operations · "+c.penalty+" penalty points · Score "+Math.max(0,100-c.penalty)+"/100</p>","Return to editor"),document.querySelector("dialog[open]").addEventListener("close",w,{once:!0});return}oe&&k(oe),ge(),K()}u.setLever(F=>{if(F==="Horn"){f.start(),f.tone(220,.5);return}const O={Brake:"stop",Power:"up",Reverser:"reverse",Order:"order",Radio:"service",Handbrake:"hand"}[F];O&&W(O)});const _e=l.querySelector("#live");function fe(F){var U;const O=(U=F.target.closest("[data-piece]"))==null?void 0:U.dataset.piece,Z=n.tracks.find(se=>se.id===O);if(!Z)return;const oe=new DOMPoint(F.clientX,F.clientY).matrixTransform(_e.getScreenCTM().inverse());return{rail:Z.id,x:Ie(Math.round(oe.x),Z.start,Z.end)}}_e.onpointerdown=()=>{y=c.elapsed+.5},_e.onpointermove=F=>{const O=fe(F);yt("planNote").textContent=O?$("car")+" → "+O.rail+" · "+hn(O.x):""},_e.onpointerleave=()=>{yt("planNote").textContent=""},l.onclick=F=>{var se,ae,C,ee;const O=F.target,Z=(se=O.closest("[data-act]"))==null?void 0:se.dataset.act;if(Z){W(Z);return}const oe=(ae=O.closest("[data-piece]"))==null?void 0:ae.dataset.piece,U=(C=O.closest("[data-unit]"))==null?void 0:C.dataset.unit;if(U)W("watch:"+U);else if(oe){if(n.switches.some(X=>X.id===oe))W("point:"+oe);else if((ee=n.gates)!=null&&ee.some(X=>X.id===oe))W("gate:"+oe);else if(a.net.crossings.some(X=>X.id===oe))W("road:"+oe);else if(n.tracks.some(X=>X.id===oe)){const X=fe(F);X&&k(ce({car:$("car"),target:"track",id:X.rail,x:X.x}))}else if(n.sites.some(X=>X.id===oe)){const X=ot(n.sites,oe),P=[$("car"),...a.train].find(A=>a.unit(A).kind===zo[X.kind]);P?(j(P,"site:"+X.id),W("send")):k("No compatible wagon in the consist.")}}};const ke={Space:"stop",KeyX:"reverse",KeyW:"up",KeyS:"down",KeyU:"side",KeyO:"order",KeyR:"service",KeyE:"use",KeyG:"board",KeyB:"hand",KeyJ:"join",KeyQ:"face",KeyC:"view",KeyT:"swap",KeyF:"turn",KeyM:"map",KeyK:"send",KeyA:"window:-1",KeyD:"window:1",KeyZ:"window:0",BracketLeft:"less",BracketRight:"more",Escape:"pause",KeyL:"rules",KeyH:"help",Tab:"crew"};window.addEventListener("keydown",F=>{if(!(document.querySelector("dialog[open]")||/INPUT|SELECT/.test(F.target.tagName)||F.altKey||F.metaKey||F.ctrlKey)){if(s.walker&&/^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(F.code)){F.preventDefault(),F.repeat||h.add(F.code);return}ke[F.code]&&(F.preventDefault(),F.repeat||W(ke[F.code]))}},{signal:x}),window.addEventListener("keyup",F=>h.delete(F.code),{signal:x});for(const F of l.querySelectorAll("[data-walk]"))F.onpointerdown=O=>{F.setPointerCapture(O.pointerId),h.add(F.dataset.walk)},F.onlostpointercapture=()=>h.delete(F.dataset.walk);window.addEventListener("pagehide",D,{signal:x}),window.addEventListener("blur",()=>{h.clear(),(c.power||c.v)&&!document.querySelector("dialog[open]")&&M()},{signal:x});function Ee(F){const O=!!document.querySelector("dialog[open]"),Z=Ie((F-g)/1e3,0,.1);if(g=F,O&&h.clear(),!O){if(s.walker){const U=(se,ae)=>+h.has(se)-+h.has(ae);s.steer(U("ArrowLeft","ArrowRight")*Z*2.2,U("ArrowUp","ArrowDown")*Z*1.65),s.walk(Z,U("KeyW","KeyS"),U("KeyD","KeyA"),h.has("ShiftLeft")||h.has("ShiftRight"))}for(p+=Z;p>=kt;)a.tick(),p-=kt;const oe=s.choices();u.view(Z,a.guidance().flag,oe.target),a.message&&(k(a.message),a.message=""),F>L&&(yt("status").hidden=!0),y<c.elapsed&&K(),ge(oe),v<=c.elapsed&&D()}f.update({...c,running:!0,starter:0},O),_=requestAnimationFrame(Ee)}return j(),I(s.walker||!s.driver?s.driver?1:2:0),K(),ge(),_=requestAnimationFrame(Ee),t&&(u.view(0,a.guidance().flag,s.choices().target),M()),!0}const Mf={select:["Select","M5 3l14 11-6 1 4 6-3 1-4-6-4 4z"],track:["Track","M2 8h20M2 16h20M5 5v14M12 5v14M19 5v14"],switch:["Switch","M2 17h20M2 17C14 17 12 6 22 6M5 14v6M16 14v6M15 5l4 6"],road:["Road","M2 6h20M2 18h20M2 12h4m4 0h4m4 0h4"],gate:["Gate","M3 5v15M21 5v15M3 8h18v9H3M3 17l9-9 9 9"],platform:["Platform","M3 6h18v3H3zM6 9v8m12-8v8M2 17h20v3H2z"],industry:["Industry","M2 20V9l6 4V9l6 4V9l3 2V4h3l2 16zM6 16h2m3 0h2m3 0h2"],car:["Vehicle","M2 5h20v11H2zM8 6v10M16 6v10M4 16v3h3v-3m10 0v3h3v-3"]},wf={select:"Click to edit. Drag a site, gate or vehicle to move it. Drag empty space to pan.",track:"Pick two ends on one row. Extend a track by drawing from its end.",switch:"Click a track to branch off. A second track one row away connects automatically.",road:"Pick two ends. Roads snap to a grid or an existing road. Cross a straight track to add a crossing.",gate:"Click a straight track to add a manual gate. It starts closed.",platform:"Click a track to attach a 34 m platform.",industry:"Choose a function, then click its loading point on a track.",car:"Click a track for the vehicle centre. Click near a buffer to snap onto that cut."},Ta=n=>Object.entries(n),Sf=[["-1","Above"],["1","Below"]],fb=n=>Math.round(n*10)/10,n0=()=>ac(JSON.stringify(qy));function pb(){try{const n=localStorage.getItem(_s);if(n)return ac(n)}catch{}return n0()}function mb(){document.title="Industry · Yard editor";let n=pb(),e=0;try{e=Ie(Number(localStorage.getItem(_s+"/index"))||0,0,n.tasks.length-1)}catch{}let t="select",i="",r="",o,a="layout",s=1,h=1,c=74,l="grain",d="hopper",u=cc(n),f=1;const m=[],x=[],g=()=>n.tasks[e],p=()=>{i=r="",t="select",o=void 0},v=document.createElement("div");document.body.append(v),v.id="editor",v.innerHTML='<div class="yardTop">'+Ge("home","‹ Jobs")+'<span class="brand">'+tb+'Yard editor</span><input aria-label="Yard name" maxlength="60" data-field="name" id="yardName"><span class="stretch"></span>'+Ge("new","New")+Ge("example","Example")+Ge("import","Open JSON")+Ge("export","Save JSON")+Ge("help","?","mini","Editor help")+'<input id="upload" type="file" accept="application/json,.json" hidden></div><div class="workbench"><section id="drawing"><div id="toolbar">'+Object.entries(Mf).map(([P,[A,N]])=>'<button data-act="tool:'+P+'"><svg viewBox="0 0 24 24"><path d="'+N+'"/></svg>'+A+"</button>").join("")+'<span class="stretch"></span>'+Ge("undo","↶","mini","Undo")+Ge("redo","↷","mini","Redo")+'</div><div id="sheet"><svg id="map" aria-label="Yard plan"><defs><pattern id="grid" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6V0H6" stroke="#bccdc1" stroke-width=".17" fill="none"/></pattern><pattern id="rows" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H18" stroke="#9caea1" stroke-width=".4"/></pattern></defs><rect x="-4000" y="-3000" width="8000" height="6000" fill="url(#grid)"/><rect x="-4000" y="-2988" width="8000" height="6000" fill="url(#rows)"/><g id="art"></g><g id="ghost" pointer-events="none" opacity=".7"></g></svg><div class="mapTools">'+Ge("out","−","mini","Zoom out")+Ge("fit","Fit")+Ge("in","+","mini","Zoom in")+'</div><div id="mapNote" hidden></div><div id="ruler"></div></div><div id="strip"><span id="hint"></span><span id="coords"></span></div></section><aside><div class="tabs">'+Ge("layout","Layout")+Ge("tasks","Tasks")+'</div><div id="inspector"></div><div id="launch"></div></aside></div>';const y=v.querySelector("#map"),_=(P="")=>{yt("mapNote").textContent=P,yt("mapNote").hidden=!P},L=()=>{const P=y.clientWidth/Math.max(y.clientHeight,1),A=Math.max(u.w,u.h*P)/f,N=A/P;y.setAttribute("viewBox",[u.x-A/2,u.y-N/2,A,N].join(" "));const z=[1,2,5,10,20,50,100,200,500].find(H=>H*y.clientWidth/A>=56)??500;yt("ruler").style.width=z*y.clientWidth/A+"px",yt("ruler").textContent=z+" m"};new ResizeObserver(L).observe(y);const k=()=>{u=cc(n),f=1,L()},D=()=>JSON.stringify({m:n,n:e});function w(){try{localStorage.setItem(_s,gl(n)),localStorage.setItem(_s+"/index",String(e))}catch{_("Browser storage unavailable. Use Save JSON to keep changes.")}}function M(P){const A=JSON.parse(P);n=A.m,e=A.n,p(),k(),w(),ke()}function R(P){const A=D();_();try{P(),n=ac(gl(n))}catch(N){const z=JSON.parse(A);n=z.m,e=z.n,p(),ke(),_(N.message);return}D()!==A&&(m.push(A),m.length>70&&m.shift(),x.length=0,w()),ke()}function I(P){R(()=>{n=P,e=0,a="layout",p()}),k()}const K=()=>n.tracks.map(P=>[P.id,P.id]),J=(P,A,N)=>wr(P,A,N,"number");function j(){const P=()=>Jt("side","Side",Sf,String(s));switch(t){case"switch":return Pi(Jt("dir","Branches",[["1","Right →"],["-1","← Left"]],String(h)),P())+J("length","New siding length (m)",c)+"<p>The curve runs 59 m. Allow 6 m behind the points. Extend either end in Select.</p>";case"platform":return P();case"industry":return Jt("facility","Site",Ta(To).filter(A=>A[0]!=="platform"),l)+P();case"car":return Jt("kind","Vehicle",Ta(oc),d)+"<p>Touching buffers couple at the start. Use Tasks to edit loads and destinations.</p>";default:return""}}function $(P){return Pi(Jt("rail","Track",K(),P.rail),J("x","Centre (m)",P.x))}function ce(){const P=ot(hi(n),i);let A=wr("id","ID",P.id);return"start"in P?A+=Pi(J("start","Left end (m)",P.start),J("end","Right end (m)",P.end))+J("y","Row (m)",P.y)+"<p>"+hn(P.end-P.start)+" · "+Math.floor((P.end-P.start)/12.4)+" wagon lengths before clearances</p>":"at"in P?A+=Pi(Jt("from","From",K(),P.from),Jt("to","To",K(),P.to))+J("at","First toe (m)",P.at)+Jt("dir","Direction",[["1","Right"],["-1","Left"]],String(P.dir))+"<p>Second toe at "+hn(P.at+P.dir*Eo)+". Both ends use the same control.</p>":"side"in P?A+=Jt("kind","Function",Ta(To),P.kind)+$(P)+Jt("side","Side",Sf,String(P.side)):"rail"in P?A+=$(P):A+=Pi(J("x","From X",P.x),J("y","From Y",P.y))+Pi(J("x2","To X",P.x2),J("y2","To Y",P.y2)),A+Ge("remove","Delete "+It(P.id),"remove")}const te=P=>n.sites.filter(A=>zo[A.kind]===P.kind);function ge(P,A){let N=Pi(wr("unit","Vehicle ID",P.id),Jt("vehicle","Type",Ta(oc),P.kind))+$(P);const z=[["0","Empty"],["1","Loaded"]];if(P.kind!=="diesel"&&(N+=Jt("loaded","Start load",z,P.loaded?"1":"0")),N+="<hr><h3>Work at industries</h3>",P.kind!=="diesel"){const H=te(P);for(const[ie,ue]of((A==null?void 0:A.work)??[]).entries()){const S=ot(n.sites,ue.site);N+='<div class="op">'+Jt("action:"+ie,"Operation",sc(S).map(b=>[b,b]),ue.action)+Jt("site:"+ie,"At",H.map(b=>[b.id,b.id]),ue.site)+Ge("drop:"+ie,"×","mini","Remove operation")+"</div>"}N+=H.length?Ge("work","+ Add operation","pale"):"<p>Add a compatible industry on the plan.</p>"}else N+="<p>The diesel can have a parking position.</p>";return N+="<h3>Final state</h3>"+Jt("goalRail","Destination",[["","Any track"],...K()],(A==null?void 0:A.rail)??""),A!=null&&A.rail&&(N+=wr("goalX","Centre (m) · blank for anywhere",A.x??"","number")),P.kind!=="diesel"&&(N+=Pi(Jt("goalLoad","End load",[["","Either"],...z],(A==null?void 0:A.loaded)===void 0?"":String(+A.loaded)),wr("group","Coupled group",(A==null?void 0:A.group)??""))+"<p>Use the same group ID to require wagons coupled together in any order. Goal wagons finish detached from the diesel.</p>"),N+(A?Ge("resetGoal","Clear goal","pale"):"")+Ge("removeUnit","Remove "+It(P.id),"remove")}function xe(){const P=g(),A=Jt("index","Active task",n.tasks.map((N,z)=>[String(z),N.name]),String(e));return a==="layout"?A:A+'<div class="controls">'+Ge("addTask","+ New")+Ge("copy","Duplicate")+(n.tasks.length>1?Ge("delTask","Delete","remove"):"")+"</div>"+wr("taskName","Task name",P.name)}const W=(P,A,N,z="")=>'<button class="item" data-act="'+P+'"><strong>'+(z?'<i style="background:'+z+'"></i>':"")+It(A)+"</strong><span>"+It(N)+"</span></button>";function _e(){var P;return t!=="select"?"<h2>"+Mf[t][0]+"</h2><p>"+wf[t]+"</p>"+j()+Ge("cancel","Done","pale"):i||r?Ge("cancel","‹ "+(r?"Vehicles":"Layout"),"back")+"<h2>"+It(i||r)+"</h2>"+(i?ce():ge(ot(g().stock,r),g().goals.find(A=>A.car===r))):a==="tasks"?xe()+"<h3>Initial positions and goals</h3>"+g().stock.map(A=>{const N=g().goals.find(z=>z.car===A.id);return W("unit:"+A.id,A.id,[A.rail+" · "+hn(A.x),...(N==null?void 0:N.work.map(z=>z.action+" "+z.site))??[],N==null?void 0:N.rail].filter(Boolean).join(" → "),Pd[A.kind])}).join("")+Ge("tool:car","+ Place vehicle","pale")+"<p>Select a vehicle to set its starting load, work and final state. Leave goals empty for free shunting.</p>":xe()+"<h3>Tracks</h3>"+n.tracks.map(A=>W("piece:"+A.id,A.id,hn(A.end-A.start))).join("")+(n.tracks.length?"":Ge("tool:track","+ Draw track","pale"))+"<h3>Switches</h3>"+n.switches.map(A=>W("piece:"+A.id,A.id,A.from+" → "+A.to)).join("")+((P=n.gates)!=null&&P.length?"<h3>Gates</h3>"+n.gates.map(A=>W("piece:"+A.id,A.id,A.rail+" · "+hn(A.x))).join(""):"")+"<h3>Sites</h3>"+n.sites.map(A=>W("piece:"+A.id,A.id,To[A.kind]+" · "+A.rail)).join("")+"<h3>Roads</h3>"+n.roads.map(A=>W("piece:"+A.id,A.id,hn(Math.hypot(A.x2-A.x,A.y2-A.y)))).join("")}function fe(){try{return localStorage.getItem($p(n,e))??""}catch{return""}}function ke(){yt("ghost").replaceChildren(),yt("yardName").value=n.name,yt("art").innerHTML=Lh(n,g(),i,r),yt("hint").textContent=o?"Pick the second end. Esc cancels.":wf[t];for(const A of v.querySelectorAll("#toolbar button,.tabs button"))A.classList.toggle("active",A.dataset.act===a||A.dataset.act==="tool:"+t),A.dataset.act==="undo"&&(A.disabled=!m.length),A.dataset.act==="redo"&&(A.disabled=!x.length);y.style.cursor=t==="select"?"grab":"crosshair",yt("inspector").innerHTML=_e();const P=xf(n,g());yt("launch").innerHTML=(P.length?'<p class="error">'+P.slice(0,2).map(It).join("<br>")+"</p>":"<small>"+It(g().name)+"</small>")+'<button class="gold" data-act="run" '+(P.length?"disabled":"")+">"+(fe()?"Resume shift":g().goals.length?"Start shift":"Free shunt")+"  →</button>"}function Ee(P="",A=""){p(),i=P,r=A,a=A?"tasks":"layout",yt("inspector").scrollTop=0}function F(P,A){ot(hi(n),P).id=A;for(const N of n.switches)N.from===P&&(N.from=A),N.to===P&&(N.to=A);for(const N of[...n.sites,...n.gates??[]])N.rail===P&&(N.rail=A);for(const N of n.tasks){for(const z of N.stock)z.rail===P&&(z.rail=A);for(const z of N.goals){z.rail===P&&(z.rail=A);for(const H of z.work)H.site===P&&(H.site=A)}}i=A}function O(P){let A=P.goals.find(N=>N.car===r);return A||(A={car:r,work:[]},P.goals.push(A)),A}v.onchange=P=>{const A=P.target,N=A.dataset.field;if(!N)return;const z=A.value.trim(),H=Number(z),ie=g();if(N==="index"){e=H,p(),w(),ke();return}R(()=>{if(N==="name")n.name=z;else if(N==="taskName")ie.name=z;else if(t!=="select")N==="dir"&&(h=H),N==="side"&&(s=H),N==="length"&&(c=Ie(H,14,500)),N==="kind"&&(d=z),N==="facility"&&(l=z);else if(i){const ue=ot(hi(n),i);N==="id"?F(i,z):Object.assign(ue,{[N]:["rail","to","from","kind"].includes(N)?z:H})}else if(r){const ue=ot(ie.stock,r);if(N==="unit"){for(const S of ie.goals)S.car===r&&(S.car=z);ue.id=r=z}else if(N==="vehicle")ue.kind=z,ue.loaded=!1,ie.goals=ie.goals.filter(S=>S.car!==r);else if(N==="rail")ue.rail=z;else if(N==="x")ue.x=H;else if(N==="loaded")ue.loaded=!!H;else{const S=O(ie),b=Number(N.split(":")[1]);N==="goalRail"&&(S.rail=z||void 0,delete S.x),N==="goalX"&&(S.x=z?H:void 0),N==="group"&&(S.group=z||void 0),N==="goalLoad"&&(S.loaded=z?!!H:void 0),N.startsWith("action:")&&(S.work[b].action=z),N.startsWith("site:")&&(S.work[b].site=z)}}})};const Z=yt("upload");Z.onchange=async()=>{var A;const P=(A=Z.files)==null?void 0:A[0];if(Z.value="",!!P)try{if(P.size>1e6)throw Error("Choose a JSON file under 1 MB.");I(ac(await P.text()))}catch(N){_("Could not open file. "+N.message)}};function oe(P){const[A,N]=P.split(":"),z=g();switch(_(),A){case"home":location.search="";return;case"help":$i("Yard editor","<h3>Layout</h3><p>Draw straight tracks with two clicks. Select Switch and click a track to branch onto the next row. Choose Above or Below and the direction first. Snap a second connection to make a loop. Select an object to change dimensions, rename it or delete it. Drag a vehicle or site with Select to move it along a track or onto another one.</p><p>Choose Industry or Platform and click a loading point. Draw roads with two clicks. Crossing a track adds road controls. Choose Gate and click a straight to add a separate manual gate.</p><h3>Tasks</h3><p>Place one diesel and any wagons. Touching vehicles start coupled. Select a vehicle to set its load, industry work and destination. Give vehicles a shared group ID if they must finish coupled. With no goals, drive freely.</p><p>Drag to pan, scroll to zoom, Esc to cancel. Changes save in this browser. Save JSON includes all tasks and their initial positions. Shifts resume separately.</p>");return;case"new":I(gf()),t="track",ke();return;case"example":I(n0());return;case"import":Z.click();return;case"export":{const H=document.createElement("a");H.href=URL.createObjectURL(new Blob([gl(n)],{type:"application/json"})),H.download=n.name.replace(/[^\p{L}\d-]+/gu,"-")+".json",H.click(),setTimeout(()=>URL.revokeObjectURL(H.href),3e3);return}case"in":case"out":f=Ie(f*(A==="in"?1.25:.8),.3,10),L();return;case"fit":k();return;case"undo":case"redo":{const H=A==="undo"?m:x,ie=A==="undo"?x:m;H.length&&(ie.push(D()),M(H.pop()));return}case"tool":p(),t=N,t==="car"&&!z.stock.some(H=>H.kind==="diesel")&&(d="diesel"),a=t==="car"?"tasks":"layout";break;case"cancel":p();break;case"layout":case"tasks":a=A,p();break;case"unit":Ee("",N);break;case"piece":Ee(N);break;case"remove":R(()=>{var H;if(n.tracks.some(ie=>ie.id===i)&&(n.switches.some(ie=>ie.from===i||ie.to===i)||(H=n.gates)!=null&&H.some(ie=>ie.rail===i)||n.sites.some(ie=>ie.rail===i)||n.tasks.some(ie=>ie.stock.some(ue=>ue.rail===i)||ie.goals.some(ue=>ue.rail===i))))throw Error("Move or delete connections, gates, sites and vehicle references to "+i+" first.");if(n.tasks.some(ie=>ie.goals.some(ue=>ue.work.some(S=>S.site===i))))throw Error("Remove the operations at "+i+" from Tasks first.");for(const ie of[n.tracks,n.sites,n.switches,n.roads,n.gates??[]]){const ue=ie.findIndex(S=>S.id===i);ue>=0&&ie.splice(ue,1)}p()});return;case"removeUnit":R(()=>{z.stock=z.stock.filter(H=>H.id!==r),z.goals=z.goals.filter(H=>H.car!==r),p()});return;case"resetGoal":R(()=>{z.goals=z.goals.filter(H=>H.car!==r)});return;case"drop":R(()=>{O(z).work.splice(+N,1)});return;case"work":R(()=>{const H=ot(z.stock,r),ie=O(z),ue=te(H)[0],S=ie.work.length?ie.work.at(-1).action==="load":H.loaded;ie.work.push({site:ue.id,action:S&&ue.kind!=="grain"?"unload":"load"})});return;case"copy":case"addTask":R(()=>{const H=A==="copy"?structuredClone(z):gf().tasks[0];H.name=A==="copy"?z.name.slice(0,54)+" copy":"Task "+(n.tasks.length+1),e=n.tasks.push(H)-1});return;case"delTask":R(()=>{n.tasks.splice(e,1),e=Math.max(0,e-1)});return;case"run":{if(xf(n,z).length)return;const H=fe();w();try{ub(n,e,H,()=>{v.hidden=!1,ke()})&&(v.hidden=!0)}catch(ie){_("Could not start shift. "+ie.message)}return}}yt("inspector").scrollTop=0,ke()}v.onclick=P=>{var N;const A=(N=P.target.closest("[data-act]"))==null?void 0:N.dataset.act;A&&oe(A)},window.addEventListener("keydown",P=>{var A;v.hidden||document.querySelector("dialog[open]")||/INPUT|SELECT/.test((A=P.target)==null?void 0:A.tagName)||(P.code==="Escape"&&oe("cancel"),(P.metaKey||P.ctrlKey)&&P.code==="KeyZ"&&(P.preventDefault(),oe(P.shiftKey?"redo":"undo")),P.code==="Delete"&&(i&&oe("remove"),r&&oe("removeUnit")))});const U=P=>{const A=new DOMPoint(P.clientX,P.clientY).matrixTransform(y.getScreenCTM().inverse());return{x:A.x,y:A.y}},se=(P,A)=>{let N=Math.round(P.x),z=Pr*Math.round(P.y/Pr);if(t==="road"){z=Math.round(P.y/3)*3;for(const ie of n.roads)ie.x===ie.x2&&Math.abs(N-ie.x)<3?N=ie.x:ie.y===ie.y2&&Math.abs(z-ie.y)<3&&(z=ie.y)}o&&(t==="road"&&Math.abs(o.y-z)>Math.abs(o.x-N)?N=o.x:z=o.y);const H=n.tracks.filter(ie=>N>=ie.start-2&&N<=ie.end+2&&Math.abs(P.y-ie.y)<=7).sort((ie,ue)=>Math.abs(ie.y-P.y)-Math.abs(ue.y-P.y))[0];if(H&&t!=="road"){if(o||(z=H.y),t==="track")for(const ie of[H.start,H.end])Math.abs(ie-N)<=3&&(N=ie);if(t==="car"||A){const ie=A?ft(A)/2:d==="diesel"?5.8:6.2;let ue=1/0;for(const S of g().stock.filter(b=>b!==A&&b.rail===H.id))for(const b of[1,-1]){const V=S.x+b*(ie+ft(S)/2),Q=Math.abs(V-P.x);Q<ue&&Q<=5.5&&(N=fb(V),ue=Q)}}}return{x:N,y:z,rail:H}};function ae(P,A,N){const{x:z,y:H,rail:ie}=se(P);if(t==="select"){N?Ee("",N):A?Ee(A):ie?Ee(ie.id):p(),ke();return}if(t==="road"||t==="track"){if(!o){o={x:z,y:H},ke(),C(P);return}const ue=o;if(Math.abs(z-ue.x)+Math.abs(H-ue.y)<(t==="road"?4:14)){_("Move the second end farther away.");return}R(()=>{if(t==="road")n.roads.push({id:Tr(hi(n),"R"),x:ue.x,y:ue.y,x2:z,y2:H});else{const S=Math.min(ue.x,z),b=Math.max(ue.x,z),V=n.tracks.find(Q=>Q.y===H&&(Q.start===b||Q.end===S));V?(V.start=Math.min(S,V.start),V.end=Math.max(b,V.end)):n.tracks.push({id:Tr(hi(n),"T"),start:S,end:b,y:H})}o=void 0});return}if(!ie){_("Click near the centre of a straight track.");return}R(()=>{if(t==="switch"){const ue=Ky(n,ie,z,h,s,c);Ee(ue)}else if(t==="gate"){const ue=Tr(hi(n),"K");n.gates??(n.gates=[]),n.gates.push({id:ue,rail:ie.id,x:z}),Ee(ue)}else if(t==="car"){const ue=Tr(g().stock,{diesel:"D",box:"B",tank:"T",flat:"G",hopper:"H"}[d]);g().stock.push({id:ue,rail:ie.id,x:z,kind:d,loaded:!1}),d==="diesel"&&(d="hopper")}else{const ue=t==="platform"?"platform":l,S=Tr(hi(n),{grain:"M",platform:"S",warehouse:"W",oil:"L",timber:"F"}[ue]);n.sites.push({id:S,kind:ue,rail:ie.id,x:z,side:s}),Ee(S)}})}function C(P){const{x:A,y:N,rail:z}=se(P);yt("coords").textContent=(z&&t!=="road"?z.id+" · ":"")+hn(A)+" / "+hn(N)+(o?" · "+hn(Math.hypot(A-o.x,N-o.y)):"");let H="";if(t==="track"||t==="road")H=o?t==="track"?ys(_f(o,{x:A,y:N}),!0):'<path d="'+_f(o,{x:A,y:N})+'" stroke="#39585c" stroke-width="7"/>':'<circle cx="'+A+'" cy="'+N+'" r="2" fill="#ce4328"/>';else if(z&&t!=="select")if(t==="switch"){const ie=A+h*Eo,ue=N+s*Pr;H=ys($y(A,N,h*Eo,s*Pr),!0),n.tracks.some(S=>S.y===ue&&ie>=S.start&&ie<=S.end)||(H+=ys("M"+ie+" "+ue+"h"+h*c,!0))}else if(t==="gate")H='<path stroke="#11745d" stroke-width="1.7" d="M'+A+" "+(N-4)+'v8"/>';else{const ie=t==="car"?12:t==="platform"?34:20,ue=t==="car"?4:t==="platform"?6:13,S=t==="car"?N:N+s*(3+ue/2);H='<rect x="'+(A-ie/2)+'" y="'+(S-ue/2)+'" width="'+ie+'" height="'+ue+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}yt("ghost").innerHTML=H}let ee;const X=(P,A,N=!1)=>{const z=U(P),H=A.piece,ie="loaded"in H,{rail:ue,x:S}=se({x:z.x-A.dx,y:z.y-A.dy},ie?H:void 0),b=yt("ghost");if(b.replaceChildren(),!ue){yt("coords").textContent="Drop on a straight track",N&&_("Move cancelled. Drop on a straight track.");return}if(N)R(()=>{H.x=S,H.rail=ue.id,ie?Ee("",H.id):Ee(H.id)});else{const V=ie?ft(H):"side"in H?H.kind==="platform"?34:20:1.7,Q=ie?4:"side"in H?H.kind==="platform"?6:13:8,me=ue.y+("side"in H?H.side*(3+Q/2):0);yt("coords").textContent=H.id+" → "+ue.id+" · "+hn(S),b.innerHTML='<rect x="'+(S-V/2)+'" y="'+(me-Q/2)+'" width="'+V+'" height="'+Q+'" rx="1" fill="#07825f" stroke="#fff" stroke-width=".7"/>'}};y.onpointerdown=P=>{var S,b,V;const A=P.target,N=U(P),z=(S=A.closest("[data-piece]"))==null?void 0:S.dataset.piece,H=(b=A.closest("[data-unit]"))==null?void 0:b.dataset.unit,ie=t==="select"?H?g().stock.find(Q=>Q.id===H):n.sites.find(Q=>Q.id===z)??((V=n.gates)==null?void 0:V.find(Q=>Q.id===z)):void 0,ue=ie?{piece:ie,dx:N.x-ie.x,dy:N.y-ot(n.tracks,ie.rail).y}:void 0;ee={x:P.clientX,y:P.clientY,cx:u.x,cy:u.y,drag:!1,hit:z,unit:H,move:ue},y.setPointerCapture(P.pointerId)},y.onpointermove=P=>{if(ee){const A=P.clientX-ee.x,N=P.clientY-ee.y;if(Math.hypot(A,N)>4&&(ee.drag=!0),ee.drag){if(ee.move){X(P,ee.move);return}const z=y.viewBox.baseVal.width/y.clientWidth;u.x=ee.cx-A*z,u.y=ee.cy-N*z,L()}}else C(U(P))},y.onpointerup=P=>{ee&&!ee.drag?(_(),ae(U(P),ee.hit,ee.unit)):ee!=null&&ee.move&&X(P,ee.move,!0),ee=void 0},y.onpointercancel=()=>{ee=void 0,yt("ghost").replaceChildren()},y.onpointerleave=()=>yt("ghost").replaceChildren(),y.onwheel=P=>{P.preventDefault();const A=U(P);f=Ie(f*Math.exp(-P.deltaY*.002),.3,10),L();const N=U(P);u.x+=A.x-N.x,u.y+=A.y-N.y,L()},ke(),k()}new URLSearchParams(location.search).has("yard")?(document.body.replaceChildren(),document.body.className="yards",mb()):(Oy(),document.getElementById("yards").onclick=()=>{location.search="?yard"});
