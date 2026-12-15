var Ep=Object.defineProperty;var Tp=(n,e,t)=>e in n?Ep(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var He=(n,e,t)=>Tp(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const Ap={step:2.8},ri=(n,e=.1)=>Ap.step+n+e,rs=ri(.3),Sn=2*rs,Zn=2*Sn,bn=Zn+10.4,lo=ri(1.04,.15),Pn=11.6,yt=12.4,Rn=(Pn+yt)/2,Rp=46,rr=106,mo=50.5,wn=70,Mu=15,Cp=rr-Rn,fs=1.2,en=1/60,Pp=wn+Pn/2+5.5,id=mo-yt-Rn,Be=(n,e,t)=>Math.min(t,Math.max(e,n)),un=(29.5**2+9**2)/18,Jt=-22;function vh(n,e){const t=Math.acos(1-Math.abs(e)/(2*un));return{start:n,offset:e,arc:t*un,length:2*un*Math.sin(t)}}const Lp=vh(0,-18),Mo=vh(Jt,Sn),hn=125,Wn=208,yh=24,an=167,rd=188,ds=198,Do=232,ps=Do+15,od=vh(0,10.4),Ui=151,zi=14.6,Mh=39,bu=22,os=18,La=26,Da=Jt+Mo.length,or=Mo.length-2*Mo.arc,ms={north:{sign:-1,bypass:28,freight:104,fast:160},south:{sign:1,bypass:78,freight:137,fast:193}},il=Mo.length,Su=od.length,rl=2*Mo.arc-il;function Dp(n,e,t){if(e==="one"||e==="two")return{x:(e==="one"?bn:Zn)+t,z:n,yaw:0};const i=n+or,{sign:r,bypass:o,freight:s,fast:a}=i<0?ms.north:ms.south,c=Math.abs(i),l=e==="loop"?o:s;let h=e==="loop"?0:Sn;if(c<=l)return{x:h+t,z:i,yaw:0};const u=e==="main"&&c>=a+rl,f=u?a:l;u&&(h=Zn);const p=We(c-f-(u?rl:0)+(u?0:Jt),u?"grainCurve":"three",t);return{x:h+p.x,z:r*(f+p.z-(u?0:Jt)),yaw:r*p.yaw}}const ol=n=>n+Math.sign(n)*rl,pt=n=>n.job==="inbound"||n.job==="roundtrip"&&!n.returning,Ni=n=>n.job==="outbound"||n.job==="roundtrip"&&n.returning;function We(n,e=!0,t=0){if(typeof e=="string"&&e!=="oil"&&e!=="three"&&e!=="grainCurve"&&e!=="grain")return Dp(n,e,t);if(e==="oil"&&n>hn||e==="grain"&&n>an){const u=e==="grain"?an:hn,f=We(u),p=We(n-u,e==="grain"?"grainCurve":!0,t);return{x:f.x+p.x,z:f.z+p.z,yaw:p.yaw}}let i=0,r=n,o=0;const{start:s,offset:a,arc:c,length:l}=e==="three"?Mo:e==="grainCurve"?od:Lp,h=n-s;if(e&&h>0)if(h>=2*c)i=a,r=s+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/un,p=Math.sign(a)*un*(1-Math.cos(f)),g=un*Math.sin(f);i=u?a-p:p,r=s+(u?l-g:g),o=Math.sign(a)*f}return{x:i+t*Math.cos(o),z:r-t*Math.sin(o),yaw:o}}function Ip(n,e,t){const i=We(n-t,e),r=We(n+t,e);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const er=3.35,it=We(wn).z,Rr=wn+8.3,ni=We(Rr).z,go=Rr+.5+Pn/2,pa=-14.68,so=n=>it+(n?13.6:-6.211),zn=-84,Up=36,Np=34,mt=n=>n.job==="collection"||Ni(n)||n.job==="grain",kn=n=>n.coupled?Rn+yt/2+(n.paired?yt:0):Pn/2,vt=n=>({low:n.s-Pn/2,high:n.s+kn(n)});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="180",Fp=0,wu=1,Op=2,sd=1,ad=2,Di=3,Gi=0,En=1,di=2,nr=0,xo=1,sl=2,Eu=3,Tu=4,kp=5,yr=100,Bp=101,zp=102,Gp=103,Hp=104,Vp=200,Wp=201,Xp=202,qp=203,al=204,cl=205,Kp=206,Yp=207,jp=208,Jp=209,Zp=210,$p=211,Qp=212,e0=213,t0=214,ll=0,hl=1,ul=2,bo=3,fl=4,dl=5,pl=6,ml=7,Ka=0,n0=1,i0=2,ir=0,r0=1,o0=2,s0=3,a0=4,c0=5,l0=6,h0=7,cd=300,So=301,wo=302,gl=303,xl=304,Ya=306,_l=1e3,br=1001,vl=1002,Vn=1003,u0=1004,ks=1005,mi=1006,cc=1007,Sr=1008,bi=1009,ld=1010,hd=1011,gs=1012,Sh=1013,Cr=1014,gi=1015,Rs=1016,wh=1017,Eh=1018,xs=1020,ud=35902,fd=35899,dd=1021,pd=1022,oi=1023,_s=1026,vs=1027,Th=1028,Ah=1029,md=1030,Rh=1031,Ch=1033,ma=33776,ga=33777,xa=33778,_a=33779,yl=35840,Ml=35841,bl=35842,Sl=35843,wl=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Ll=37812,Dl=37813,Il=37814,Ul=37815,Nl=37816,Fl=37817,Ol=37818,kl=37819,Bl=37820,zl=37821,Gl=36492,Hl=36494,Vl=36495,Wl=36283,Xl=36284,ql=36285,Kl=36286,f0=3200,d0=3201,Ph=0,p0=1,$i="",Fn="srgb",Eo="srgb-linear",Ia="linear",Et="srgb",Gr=7680,Au=519,m0=512,g0=513,x0=514,gd=515,_0=516,v0=517,y0=518,M0=519,Ru=35044,Cu="300 es",xi=2e3,Ua=2001;class Io{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pu=1234567;const ss=Math.PI/180,ys=180/Math.PI;function Ur(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function Lh(n,e){return(n%e+e)%e}function b0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function S0(n,e,t){return n!==e?(t-n)/(e-n):0}function as(n,e,t){return(1-t)*n+t*e}function w0(n,e,t,i){return as(n,e,1-Math.exp(-t*i))}function E0(n,e=1){return e-Math.abs(Lh(n,e*2)-e)}function T0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function A0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function R0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function C0(n,e){return n+Math.random()*(e-n)}function P0(n){return n*(.5-Math.random())}function L0(n){n!==void 0&&(Pu=n);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D0(n){return n*ss}function I0(n){return n*ys}function U0(n){return(n&n-1)===0&&n!==0}function N0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function F0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function O0(n,e,t,i,r){const o=Math.cos,s=Math.sin,a=o(t/2),c=s(t/2),l=o((e+i)/2),h=s((e+i)/2),u=o((e-i)/2),f=s((e-i)/2),p=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ao(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const si={DEG2RAD:ss,RAD2DEG:ys,generateUUID:Ur,clamp:ut,euclideanModulo:Lh,mapLinear:b0,inverseLerp:S0,lerp:as,damp:w0,pingpong:E0,smoothstep:T0,smootherstep:A0,randInt:R0,randFloat:C0,randFloatSpread:P0,seededRandom:L0,degToRad:D0,radToDeg:I0,isPowerOfTwo:U0,ceilPowerOfTwo:N0,floorPowerOfTwo:F0,setQuaternionFromProperEuler:O0,normalize:vn,denormalize:ao};class de{constructor(e=0,t=0){de.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=o[s+0],p=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a;const d=c*f+l*p+h*g+u*x,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const E=Math.sqrt(b),A=Math.atan2(E,d*_);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}const v=a*_;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,o,s){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=o[s],f=o[s+1],p=o[s+2],g=o[s+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(o/2),f=c(i/2),p=c(r/2),g=c(o/2);switch(s){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(s-r)*p}else if(i>a&&i>u){const p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-i-u);this._w=(o-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-i-a);this._w=(s-r)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+s*a+r*l-o*c,this._y=r*h+s*c+o*a-i*l,this._z=o*h+s*l+i*c-r*a,this._w=s*h-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=s*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,i=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*r-a*i),h=2*(a*t-o*r),u=2*(o*i-s*t);return this.x=t+c*l+s*u-a*h,this.y=i+c*h+a*l-o*u,this.z=r+c*u+o*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,c=t.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lc=new I,Lu=new Nr;class st{constructor(e,t,i,r,o,s,a,c,l){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l)}set(e,t,i,r,o,s,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],_=r[1],b=r[4],v=r[7],E=r[2],A=r[5],R=r[8];return o[0]=s*x+a*_+c*E,o[3]=s*m+a*b+c*A,o[6]=s*d+a*v+c*R,o[1]=l*x+h*_+u*E,o[4]=l*m+h*b+u*A,o[7]=l*d+h*v+u*R,o[2]=f*x+p*_+g*E,o[5]=f*m+p*b+g*A,o[8]=f*d+p*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*s*h-t*a*l-i*o*h+i*a*c+r*o*l-r*s*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*s-a*l,f=a*c-h*o,p=l*o-s*c,g=t*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*s)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*o-a*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(s*t-i*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-r*l,r*c,-r*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new st;function xd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function k0(){const n=Na("canvas");return n.style.display="block",n}const Du={};function Ms(n){n in Du||(Du[n]=!0,console.warn(n))}function B0(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const Iu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){const n={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===Et&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Et&&(r.r=_o(r.r),r.g=_o(r.g),r.b=_o(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Eo]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:Iu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Iu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),n}const xt=z0();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _o(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hr;class G0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Na("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Na("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Fi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H0=0;class Dh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(uc(r[s].image)):o.push(uc(r[s]))}else o=uc(r);i.url=o}return t||(e.images[this.uuid]=i),i}}function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?G0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let V0=0;const fc=new I;class gn extends Io{constructor(e=gn.DEFAULT_IMAGE,t=gn.DEFAULT_MAPPING,i=br,r=br,o=mi,s=Sr,a=oi,c=bi,l=gn.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ur(),this.name="",this.source=new Dh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _l:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _l:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=cd;gn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,i=0,r=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(p+1)/2,E=(d+1)/2,A=(h+f)/4,R=(u+x)/4,C=(g+m)/4;return b>v&&b>E?b<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(b),r=A/i,o=R/i):v>E?v<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(v),i=A/r,o=C/r):E<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(E),i=R/o,r=C/o),this.set(i,r,o,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class W0 extends Io{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const r={width:e,height:t,depth:i.depth},o=new gn(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pr extends W0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class _d extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class X0 extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fr{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Qn):Qn.fromBufferAttribute(o,s),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ho),zs.subVectors(this.max,Ho),Vr.subVectors(e.a,Ho),Wr.subVectors(e.b,Ho),Xr.subVectors(e.c,Ho),Xi.subVectors(Wr,Vr),qi.subVectors(Xr,Wr),hr.subVectors(Vr,Xr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-hr.z,hr.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,hr.z,0,-hr.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-hr.y,hr.x,0];return!dc(t,Vr,Wr,Xr,zs)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,Vr,Wr,Xr,zs))?!1:(Gs.crossVectors(Xi,qi),t=[Gs.x,Gs.y,Gs.z],dc(t,Vr,Wr,Xr,zs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ti=[new I,new I,new I,new I,new I,new I,new I,new I],Qn=new I,Bs=new Fr,Vr=new I,Wr=new I,Xr=new I,Xi=new I,qi=new I,hr=new I,Ho=new I,zs=new I,Gs=new I,ur=new I;function dc(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){ur.fromArray(n,o);const a=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const q0=new Fr,Vo=new I,pc=new I;class Cs{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):q0.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(pc)),this.expandByPoint(Vo.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ai=new I,mc=new I,Hs=new I,Ki=new I,gc=new I,Vs=new I,xc=new I;class vd{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mc.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(mc);const o=e.distanceTo(t)*.5,s=-this.direction.dot(Hs),a=Ki.dot(this.direction),c=-Ki.dot(Hs),l=Ki.lengthSq(),h=Math.abs(1-s*s);let u,f,p,g;if(h>0)if(u=s*c-a,f=s*a-c,g=o*h,u>=0)if(f>=-g)if(f<=g){const x=1/h;u*=x,f*=x,p=u*(u+s*f+2*a)+f*(s*u+f+2*c)+l}else f=o,u=Math.max(0,-(s*f+a)),p=-u*u+f*(f+2*c)+l;else f=-o,u=Math.max(0,-(s*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-s*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+l):(u=Math.max(0,-(s*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+f*(f+2*c)+l);else f=s>0?-o:o,u=Math.max(0,-(s*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mc).addScaledVector(Hs,f),p}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);const i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(o=(e.min.y-f.y)*h,s=(e.max.y-f.y)*h):(o=(e.max.y-f.y)*h,s=(e.min.y-f.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,r,o){gc.subVectors(t,e),Vs.subVectors(i,e),xc.crossVectors(gc,Vs);let s=this.direction.dot(xc),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ki.subVectors(this.origin,e);const c=a*this.direction.dot(Vs.crossVectors(Ki,Vs));if(c<0)return null;const l=a*this.direction.dot(gc.cross(Ki));if(l<0||c+l>s)return null;const h=-a*Ki.dot(xc);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rt{constructor(e,t,i,r,o,s,a,c,l,h,u,f,p,g,x,m){Rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,c,l,h,u,f,p,g,x,m)}set(e,t,i,r,o,s,a,c,l,h,u,f,p,g,x,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=o,d[5]=s,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),o=1/qr.setFromMatrixColumn(e,1).length(),s=1/qr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){const f=s*h,p=s*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){const f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=s*l,t[1]=s*u,t[5]=s*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=s*c}else if(e.order==="ZXY"){const f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-s*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=s*h,t[9]=x-f*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){const f=s*h,p=s*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){const f=s*c,p=s*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=s*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){const f=s*c,p=s*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=s*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,Y0)}lookAt(e,t,i){const r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Yi.crossVectors(i,Un),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Yi.crossVectors(i,Un)),Yi.normalize(),Ws.crossVectors(Un,Yi),r[0]=Yi.x,r[4]=Ws.x,r[8]=Un.x,r[1]=Yi.y,r[5]=Ws.y,r[9]=Un.y,r[2]=Yi.z,r[6]=Ws.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],b=i[7],v=i[11],E=i[15],A=r[0],R=r[4],C=r[8],S=r[12],y=r[1],P=r[5],N=r[9],G=r[13],j=r[2],V=r[6],q=r[10],J=r[14],W=r[3],ue=r[7],be=r[11],B=r[15];return o[0]=s*A+a*y+c*j+l*W,o[4]=s*R+a*P+c*V+l*ue,o[8]=s*C+a*N+c*q+l*be,o[12]=s*S+a*G+c*J+l*B,o[1]=h*A+u*y+f*j+p*W,o[5]=h*R+u*P+f*V+p*ue,o[9]=h*C+u*N+f*q+p*be,o[13]=h*S+u*G+f*J+p*B,o[2]=g*A+x*y+m*j+d*W,o[6]=g*R+x*P+m*V+d*ue,o[10]=g*C+x*N+m*q+d*be,o[14]=g*S+x*G+m*J+d*B,o[3]=_*A+b*y+v*j+E*W,o[7]=_*R+b*P+v*V+E*ue,o[11]=_*C+b*N+v*q+E*be,o[15]=_*S+b*G+v*J+E*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+o*c*u-r*l*u-o*a*f+i*l*f+r*a*p-i*c*p)+x*(+t*c*p-t*l*f+o*s*f-r*s*p+r*l*h-o*c*h)+m*(+t*l*u-t*a*p-o*s*u+i*s*p+o*a*h-i*l*h)+d*(-r*a*h-t*c*u+t*a*f+r*s*u-i*s*f+i*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,b=g*f*l-h*m*l-g*c*p+s*m*p+h*c*d-s*f*d,v=h*x*l-g*u*l+g*a*p-s*x*p-h*a*d+s*u*d,E=g*u*c-h*x*c-g*a*f+s*x*f+h*a*m-s*u*m,A=t*_+i*b+r*v+o*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=_*R,e[1]=(x*f*o-u*m*o-x*r*p+i*m*p+u*r*d-i*f*d)*R,e[2]=(a*m*o-x*c*o+x*r*l-i*m*l-a*r*d+i*c*d)*R,e[3]=(u*c*o-a*f*o-u*r*l+i*f*l+a*r*p-i*c*p)*R,e[4]=b*R,e[5]=(h*m*o-g*f*o+g*r*p-t*m*p-h*r*d+t*f*d)*R,e[6]=(g*c*o-s*m*o-g*r*l+t*m*l+s*r*d-t*c*d)*R,e[7]=(s*f*o-h*c*o+h*r*l-t*f*l-s*r*p+t*c*p)*R,e[8]=v*R,e[9]=(g*u*o-h*x*o-g*i*p+t*x*p+h*i*d-t*u*d)*R,e[10]=(s*x*o-g*a*o+g*i*l-t*x*l-s*i*d+t*a*d)*R,e[11]=(h*a*o-s*u*o-h*i*l+t*u*l+s*i*p-t*a*p)*R,e[12]=E*R,e[13]=(h*x*r-g*u*r+g*i*f-t*x*f-h*i*m+t*u*m)*R,e[14]=(g*a*r-s*x*r-g*i*c+t*x*c+s*i*m-t*a*m)*R,e[15]=(s*u*r-h*a*r+h*i*c-t*u*c-s*i*f+t*a*f)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,c=e.z,l=o*s,h=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*s,0,l*c-r*a,h*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,o=t._x,s=t._y,a=t._z,c=t._w,l=o+o,h=s+s,u=a+a,f=o*l,p=o*h,g=o*u,x=s*h,m=s*u,d=a*u,_=c*l,b=c*h,v=c*u,E=i.x,A=i.y,R=i.z;return r[0]=(1-(x+d))*E,r[1]=(p+v)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(p-v)*A,r[5]=(1-(f+d))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(g+b)*R,r[9]=(m-_)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let o=qr.set(r[0],r[1],r[2]).length();const s=qr.set(r[4],r[5],r[6]).length(),a=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);const l=1/o,h=1/s,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),i.x=o,i.y=s,i.z=a,this}makePerspective(e,t,i,r,o,s,a=xi,c=!1){const l=this.elements,h=2*o/(t-e),u=2*o/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(c)g=o/(s-o),x=s*o/(s-o);else if(a===xi)g=-(s+o)/(s-o),x=-2*s*o/(s-o);else if(a===Ua)g=-s/(s-o),x=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=xi,c=!1){const l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r);let g,x;if(c)g=1/(s-o),x=s/(s-o);else if(a===xi)g=-2/(s-o),x=-(s+o)/(s-o);else if(a===Ua)g=-1/(s-o),x=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const qr=new I,ei=new Rt,K0=new I(0,0,0),Y0=new I(1,1,1),Yi=new I,Ws=new I,Un=new I,Nu=new Rt,Fu=new Nr;class $n{constructor(e=0,t=0,i=0,r=$n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$n.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let j0=0;const Ou=new I,Kr=new Nr,Ri=new Rt,Xs=new I,Wo=new I,J0=new I,Z0=new Nr,ku=new I(1,0,0),Bu=new I(0,1,0),zu=new I(0,0,1),Gu={type:"added"},$0={type:"removed"},Yr={type:"childadded",child:null},_c={type:"childremoved",child:null};class tn extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new I,t=new $n,i=new Nr,r=new I(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new st}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Ou.copy(e).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xs.copy(e):Xs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Wo,Xs,this.up):Ri.lookAt(Xs,Wo,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),Kr.setFromRotationMatrix(Ri),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(e.shapes,u)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(o(e.animations,c))}}if(t){const a=s(e.geometries),c=s(e.materials),l=s(e.textures),h=s(e.images),u=s(e.shapes),f=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}tn.DEFAULT_UP=new I(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new I,Ci=new I,vc=new I,Pi=new I,jr=new I,Jr=new I,Hu=new I,yc=new I,Mc=new I,bc=new I,Sc=new At,wc=new At,Ec=new At;class ii{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){ti.subVectors(r,t),Ci.subVectors(i,t),vc.subVectors(e,t);const s=ti.dot(ti),a=ti.dot(Ci),c=ti.dot(vc),l=Ci.dot(Ci),h=Ci.dot(vc),u=s*l-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,g=(s*h-a*c)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,r,o,s,a,c){return this.getBarycoord(e,t,i,r,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Pi.x),c.addScaledVector(s,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(e,t,i,r,o,s){return Sc.setScalar(0),wc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Sc,o.x),s.addScaledVector(wc,o.y),s.addScaledVector(Ec,o.z),s}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Ci.subVectors(e,t),ti.cross(Ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ti.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return ii.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,o=this.c;let s,a;jr.subVectors(r,i),Jr.subVectors(o,i),yc.subVectors(e,i);const c=jr.dot(yc),l=Jr.dot(yc);if(c<=0&&l<=0)return t.copy(i);Mc.subVectors(e,r);const h=jr.dot(Mc),u=Jr.dot(Mc);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return s=c/(c-h),t.copy(i).addScaledVector(jr,s);bc.subVectors(e,o);const p=jr.dot(bc),g=Jr.dot(bc);if(g>=0&&p<=g)return t.copy(o);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Jr,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Hu.subVectors(o,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(Hu,a);const d=1/(m+x+f);return s=x*d,a=f*d,t.copy(i).addScaledVector(jr,s).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ct{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=Lh(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Tc(s,o,e+1/3),this.g=Tc(s,o,e),this.b=Tc(s,o,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){const i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return xt.workingToColorSpace(dn.copy(this),e),Math.round(ut(dn.r*255,0,255))*65536+Math.round(ut(dn.g*255,0,255))*256+Math.round(ut(dn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(dn.copy(this),t);const i=dn.r,r=dn.g,o=dn.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let c,l;const h=(a+s)/2;if(a===s)c=0,l=0;else{const u=s-a;switch(l=h<=.5?u/(s+a):u/(2-s-a),s){case i:c=(r-o)/u+(r<o?6:0);break;case r:c=(o-i)/u+2;break;case o:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Fn){xt.workingToColorSpace(dn.copy(this),e);const t=dn.r,i=dn.g,r=dn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(qs);const i=as(ji.h,qs.h,t),r=as(ji.s,qs.s,t),o=as(ji.l,qs.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new ct;ct.NAMES=yd;let Q0=0;class Uo extends Io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=xo,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=cl,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==al&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Au&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const c=o[a];delete c.metadata,s.push(c)}return s}if(t){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ln extends Uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new I,Ks=new de;let em=0;class ci{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ao(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ao(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ao(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ao(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ao(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array),o=vn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ru&&(e.usage=this.usage),e}}class Md extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class bd extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}let tm=0;const Kn=new Rt,Ac=new tn,Zr=new I,Nn=new Fr,Xo=new Fr,on=new I;class Tn extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?bd:Md)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new st().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const o=t[i];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){const a=t[o];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,Xo.min),Nn.expandByPoint(on),on.addVectors(Nn.max,Xo.max),Nn.expandByPoint(on)):(Nn.expandByPoint(Xo.min),Nn.expandByPoint(Xo.max))}Nn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)on.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(on));if(t)for(let o=0,s=t.length;o<s;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(e,l),on.add(Zr)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ci(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new I,c[C]=new I;const l=new I,h=new I,u=new I,f=new de,p=new de,g=new de,x=new I,m=new I;function d(C,S,y){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(o,C),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,y),h.sub(l),u.sub(l),p.sub(f),g.sub(f);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[S].add(x),a[y].add(x),c[C].add(m),c[S].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,S=_.length;C<S;++C){const y=_[C],P=y.start,N=y.count;for(let G=P,j=P+N;G<j;G+=3)d(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const b=new I,v=new I,E=new I,A=new I;function R(C){E.fromBufferAttribute(r,C),A.copy(E);const S=a[C];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(A,S);const P=v.dot(c[C])<0?-1:1;s.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,S=_.length;C<S;++C){const y=_[C],P=y.start,N=y.count;for(let G=P,j=P+N;G<j;G+=3)R(e.getX(G+0)),R(e.getX(G+1)),R(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new I,o=new I,s=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),h.subVectors(s,o),u.subVectors(r,o),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new ci(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,i);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const o=e.morphAttributes;for(const l in o){const h=[],u=o[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,h=s.length;l<h;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vu=new Rt,fr=new vd,Ys=new Cs,Wu=new I,js=new I,Js=new I,Zs=new I,Rc=new I,$s=new I,Xu=new I,Qs=new I;class Dt extends tn{constructor(e=new Tn,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){$s.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],u=o[c];h!==0&&(Rc.fromBufferAttribute(u,e),s?$s.addScaledVector(Rc,h):$s.addScaledVector(Rc.sub(t),h))}t.add($s)}return t}raycast(e,t){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(o),fr.copy(e.ray).recast(e.near),!(Ys.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ys,Wu)===null||fr.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Vu.copy(o).invert(),fr.copy(e.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let r;const o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=s[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=b;v<E;v+=3){const A=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);r=ea(this,d,e,i,l,h,u,A,R,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);r=ea(this,s,e,i,l,h,u,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,x=f.length;g<x;g++){const m=f[g],d=s[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=b;v<E;v+=3){const A=v,R=v+1,C=v+2;r=ea(this,d,e,i,l,h,u,A,R,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){const _=m,b=m+1,v=m+2;r=ea(this,s,e,i,l,h,u,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function nm(n,e,t,i,r,o,s,a){let c;if(e.side===En?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,e.side===Gi,a),c===null)return null;Qs.copy(a),Qs.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Qs);return l<t.near||l>t.far?null:{distance:l,point:Qs.clone(),object:n}}function ea(n,e,t,i,r,o,s,a,c,l){n.getVertexPosition(a,js),n.getVertexPosition(c,Js),n.getVertexPosition(l,Zs);const h=nm(n,e,t,i,js,Js,Zs,Xu);if(h){const u=new I;ii.getBarycoord(Xu,js,Js,Zs,u),r&&(h.uv=ii.getInterpolatedAttribute(r,a,c,l,u,new de)),o&&(h.uv1=ii.getInterpolatedAttribute(o,a,c,l,u,new de)),s&&(h.normal=ii.getInterpolatedAttribute(s,a,c,l,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};ii.getNormal(js,Js,Zs,f.normal),h.face=f,h.barycoord=u}return h}class Wi extends Tn{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const c=[],l=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,t,e,s,o,0),g("z","y","x",1,-1,i,t,-e,s,o,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,o,4),g("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(x,m,d,_,b,v,E,A,R,C,S){const y=v/R,P=E/C,N=v/2,G=E/2,j=A/2,V=R+1,q=C+1;let J=0,W=0;const ue=new I;for(let be=0;be<q;be++){const B=be*P-G;for(let Ge=0;Ge<V;Ge++){const $e=Ge*y-N;ue[x]=$e*_,ue[m]=B*b,ue[d]=j,l.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[d]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Ge/R),u.push(1-be/C),J+=1}}for(let be=0;be<C;be++)for(let B=0;B<R;B++){const Ge=f+B+V*be,$e=f+B+V*(be+1),lt=f+(B+1)+V*(be+1),rt=f+(B+1)+V*be;c.push(Ge,$e,rt),c.push($e,lt,rt),W+=6}a.addGroup(p,W,S),p+=W,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function To(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=To(n[t]);for(const r in i)e[r]=i[r]}return e}function im(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const rm={clone:To,merge:yn};var om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=To(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class wd extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new I,qu=new de,Ku=new de;class Bn extends wd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ss*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Ku),t.subVectors(Ku,qu)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ss*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;o+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $r=-90,Qr=1;class am extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bn($r,Qr,e,t);r.layers=this.layers,this.add(r);const o=new Bn($r,Qr,e,t);o.layers=this.layers,this.add(o);const s=new Bn($r,Qr,e,t);s.layers=this.layers,this.add(s);const a=new Bn($r,Qr,e,t);a.layers=this.layers,this.add(a);const c=new Bn($r,Qr,e,t);c.layers=this.layers,this.add(c);const l=new Bn($r,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,c]=t;for(const l of t)this.remove(l);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,o),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ed extends gn{constructor(e=[],t=So,i,r,o,s,a,c,l,h){super(e,t,i,r,o,s,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cm extends Pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ed(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),o=new Hi({name:"CubemapFromEquirect",uniforms:To(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:nr});o.uniforms.tEquirect.value=t;const s=new Dt(r,o),a=t.minFilter;return t.minFilter===Sr&&(t.minFilter=mi),new am(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}}class _i extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lm={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new _i;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Uh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=t}clone(){return new Uh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hm extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class um extends gn{constructor(e=null,t=1,i=1,r,o,s,a,c,l=Vn,h=Vn,u,f){super(null,s,a,c,l,h,r,o,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yu extends ci{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const eo=new Rt,ju=new Rt,ta=[],Ju=new Fr,fm=new Rt,qo=new Dt,Ko=new Cs;class Td extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),Ju.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Ju)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,eo),Ko.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(i),e.ray.intersectsSphere(Ko)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,eo),ju.multiplyMatrices(i,eo),qo.matrixWorld=ju,qo.raycast(e,ta);for(let s=0,a=ta.length;s<a;s++){const c=ta[s];c.instanceId=o,c.object=this,t.push(c)}ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new um(new Float32Array(r*this.count),r,this.count,Th,gi));const o=this.morphTexture.source.data.data;let s=0;for(let l=0;l<i.length;l++)s+=i[l];const a=this.geometry.morphTargetsRelative?1:1-s,c=r*e;o[c]=a,o.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pc=new I,dm=new I,pm=new st;class xr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Pc.subVectors(i,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Pc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||pm.getNormalMatrix(e),r=this.coplanarPoint(Pc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dr=new Cs,mm=new de(.5,.5),na=new I;class Nh{constructor(e=new xr,t=new xr,i=new xr,r=new xr,o=new xr,s=new xr){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],c=o[2],l=o[3],h=o[4],u=o[5],f=o[6],p=o[7],g=o[8],x=o[9],m=o[10],d=o[11],_=o[12],b=o[13],v=o[14],E=o[15];if(r[0].setComponents(l-s,p-h,d-g,E-_).normalize(),r[1].setComponents(l+s,p+h,d+g,E+_).normalize(),r[2].setComponents(l+a,p+u,d+x,E+b).normalize(),r[3].setComponents(l-a,p-u,d-x,E-b).normalize(),i)r[4].setComponents(c,f,m,v).normalize(),r[5].setComponents(l-c,p-f,d-m,E-v).normalize();else if(r[4].setComponents(l-c,p-f,d-m,E-v).normalize(),t===xi)r[5].setComponents(l+c,p+f,d+m,E+v).normalize();else if(t===Ua)r[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);const t=mm.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gm extends gn{constructor(e,t,i,r,o,s,a,c,l){super(e,t,i,r,o,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ad extends gn{constructor(e,t,i=Cr,r,o,s,a=Vn,c=Vn,l,h=_s,u=1){if(h!==_s&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,r,o,s,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Rd extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Or extends Tn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const o=[],s=[],a=[],c=[],l=new I,h=new de;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(s[f]/e+1)/2,h.y=(s[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lr extends Tn{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),o=Math.floor(o);const h=[],u=[],f=[],p=[];let g=0;const x=[],m=i/2;let d=0;_(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(p,2));function _(){const v=new I,E=new I;let A=0;const R=(t-e)/i;for(let C=0;C<=o;C++){const S=[],y=C/o,P=y*(t-e)+e;for(let N=0;N<=r;N++){const G=N/r,j=G*c+a,V=Math.sin(j),q=Math.cos(j);E.x=P*V,E.y=-y*i+m,E.z=P*q,u.push(E.x,E.y,E.z),v.set(V,R,q).normalize(),f.push(v.x,v.y,v.z),p.push(G,1-y),S.push(g++)}x.push(S)}for(let C=0;C<r;C++)for(let S=0;S<o;S++){const y=x[S][C],P=x[S+1][C],N=x[S+1][C+1],G=x[S][C+1];(e>0||S!==0)&&(h.push(y,P,G),A+=3),(t>0||S!==o-1)&&(h.push(P,N,G),A+=3)}l.addGroup(d,A,0),d+=A}function b(v){const E=g,A=new de,R=new I;let C=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const P=g;for(let N=0;N<=r;N++){const j=N/r*c+a,V=Math.cos(j),q=Math.sin(j);R.x=S*q,R.y=m*y,R.z=S*V,u.push(R.x,R.y,R.z),f.push(0,y,0),A.x=V*.5+.5,A.y=q*.5*y+.5,p.push(A.x,A.y),g++}for(let N=0;N<r;N++){const G=E+N,j=P+N;v===!0?h.push(j,j+1,G):h.push(j+1,j,G),C+=3}l.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fh extends Tn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const o=[],s=[];a(r),l(i),h(),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(o.slice(),3)),this.setAttribute("uv",new St(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const b=new I,v=new I,E=new I;for(let A=0;A<t.length;A+=3)p(t[A+0],b),p(t[A+1],v),p(t[A+2],E),c(b,v,E,_)}function c(_,b,v,E){const A=E+1,R=[];for(let C=0;C<=A;C++){R[C]=[];const S=_.clone().lerp(v,C/A),y=b.clone().lerp(v,C/A),P=A-C;for(let N=0;N<=P;N++)N===0&&C===A?R[C][N]=S:R[C][N]=S.clone().lerp(y,N/P)}for(let C=0;C<A;C++)for(let S=0;S<2*(A-C)-1;S++){const y=Math.floor(S/2);S%2===0?(f(R[C][y+1]),f(R[C+1][y]),f(R[C][y])):(f(R[C][y+1]),f(R[C+1][y+1]),f(R[C+1][y]))}}function l(_){const b=new I;for(let v=0;v<o.length;v+=3)b.x=o[v+0],b.y=o[v+1],b.z=o[v+2],b.normalize().multiplyScalar(_),o[v+0]=b.x,o[v+1]=b.y,o[v+2]=b.z}function h(){const _=new I;for(let b=0;b<o.length;b+=3){_.x=o[b+0],_.y=o[b+1],_.z=o[b+2];const v=m(_)/2/Math.PI+.5,E=d(_)/Math.PI+.5;s.push(v,1-E)}g(),u()}function u(){for(let _=0;_<s.length;_+=6){const b=s[_+0],v=s[_+2],E=s[_+4],A=Math.max(b,v,E),R=Math.min(b,v,E);A>.9&&R<.1&&(b<.2&&(s[_+0]+=1),v<.2&&(s[_+2]+=1),E<.2&&(s[_+4]+=1))}}function f(_){o.push(_.x,_.y,_.z)}function p(_,b){const v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){const _=new I,b=new I,v=new I,E=new I,A=new de,R=new de,C=new de;for(let S=0,y=0;S<o.length;S+=9,y+=6){_.set(o[S+0],o[S+1],o[S+2]),b.set(o[S+3],o[S+4],o[S+5]),v.set(o[S+6],o[S+7],o[S+8]),A.set(s[y+0],s[y+1]),R.set(s[y+2],s[y+3]),C.set(s[y+4],s[y+5]),E.copy(_).add(b).add(v).divideScalar(3);const P=m(E);x(A,y+0,_,P),x(R,y+2,b,P),x(C,y+4,v,P)}}function x(_,b,v,E){E<0&&_.x===1&&(s[b]=_.x-1),v.x===0&&v.z===0&&(s[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.vertices,e.indices,e.radius,e.details)}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const o=i.length;let s;t?s=t:s=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-s,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(o-1);const h=i[r],f=i[r+1]-h,p=(s-h)/f;return(r+p)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);const s=this.getPoint(r),a=this.getPoint(o),c=t||(s.isVector2?new de:new I);return c.copy(a).sub(s).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new I,r=[],o=[],s=[],a=new I,c=new Rt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new I)}o[0]=new I,s[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),s[p]=s[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ut(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,g))}s[p].crossVectors(r[p],o[p])}if(t===!0){let p=Math.acos(ut(o[0].dot(o[e]),-1,1));p/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let g=1;g<=e;g++)o[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),s[g].crossVectors(r[g],o[g])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Oh extends wi{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){const i=t,r=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);const a=this.aStartAngle+e*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xm extends Oh{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}}function kh(){let n=0,e=0,t=0,i=0;function r(o,s,a,c){n=o,e=a,t=-3*o+3*s-2*a-c,i=2*o-2*s+a+c}return{initCatmullRom:function(o,s,a,c,l){r(s,a,l*(a-o),l*(c-s))},initNonuniformCatmullRom:function(o,s,a,c,l,h,u){let f=(s-o)/l-(a-o)/(l+h)+(a-s)/h,p=(a-s)/h-(c-s)/(h+u)+(c-a)/u;f*=h,p*=h,r(s,a,f,p)},calc:function(o){const s=o*o,a=s*o;return n+e*o+t*s+i*a}}}const ia=new I,Lc=new kh,Dc=new kh,Ic=new kh;class _m extends wi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){const i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e;let a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%o]:(ia.subVectors(r[0],r[1]).add(r[0]),l=ia);const u=r[a%o],f=r[(a+1)%o];if(this.closed||a+2<o?h=r[(a+2)%o]:(ia.subVectors(r[o-1],r[o-2]).add(r[o-1]),h=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Dc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Ic.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Dc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ic.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Lc.calc(c),Dc.calc(c),Ic.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zu(n,e,t,i,r){const o=(i-e)*.5,s=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+o+s)*c+(-3*t+3*i-2*o-s)*a+o*n+t}function vm(n,e){const t=1-n;return t*t*e}function ym(n,e){return 2*(1-n)*n*e}function Mm(n,e){return n*n*e}function cs(n,e,t,i){return vm(n,e)+ym(n,t)+Mm(n,i)}function bm(n,e){const t=1-n;return t*t*t*e}function Sm(n,e){const t=1-n;return 3*t*t*n*e}function wm(n,e){return 3*(1-n)*n*n*e}function Em(n,e){return n*n*n*e}function ls(n,e,t,i,r){return bm(n,e)+Sm(n,t)+wm(n,i)+Em(n,r)}class Cd extends wi{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(ls(e,r.x,o.x,s.x,a.x),ls(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tm extends wi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){const i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(ls(e,r.x,o.x,s.x,a.x),ls(e,r.y,o.y,s.y,a.y),ls(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pd extends wi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Am extends wi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ld extends wi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(cs(e,r.x,o.x,s.x),cs(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dd extends wi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){const i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(cs(e,r.x,o.x,s.x),cs(e,r.y,o.y,s.y),cs(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Id extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,c=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(Zu(a,c.x,l.x,h.x,u.x),Zu(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var Yl=Object.freeze({__proto__:null,ArcCurve:xm,CatmullRomCurve3:_m,CubicBezierCurve:Cd,CubicBezierCurve3:Tm,EllipseCurve:Oh,LineCurve:Pd,LineCurve3:Am,QuadraticBezierCurve:Ld,QuadraticBezierCurve3:Dd,SplineCurve:Id});class Rm extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let o=0;for(;o<r.length;){if(r[o]>=i){const s=r[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,o=this.curves;r<o.length;r++){const s=o[r],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Yl[r.type]().fromJSON(r))}return this}}class $u extends Rm{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Pd(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const o=new Ld(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,s){const a=new Cd(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Id(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,s){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,o,s),this}absarc(e,t,i,r,o,s){return this.absellipse(e,t,i,i,r,o,s),this}ellipse(e,t,i,r,o,s,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,o,s,a,c),this}absellipse(e,t,i,r,o,s,a,c){const l=new Oh(e,t,i,r,o,s,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ja extends $u{constructor(e){super(e),this.uuid=Ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new $u().fromJSON(r))}return this}}function Cm(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let o=Ud(n,0,r,t,!0);const s=[];if(!o||o.next===o.prev)return s;let a,c,l;if(i&&(o=Um(n,e,o,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const p=n[f],g=n[f+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return bs(o,s,t,a,c,l,0),s}function Ud(n,e,t,i,r){let o;if(r===Xm(n,e,t,i)>0)for(let s=e;s<t;s+=i)o=Qu(s/i|0,n[s],n[s+1],o);else for(let s=t-i;s>=e;s-=i)o=Qu(s/i|0,n[s],n[s+1],o);return o&&Ao(o,o.next)&&(ws(o),o=o.next),o}function Dr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ao(t,t.next)||Ht(t.prev,t,t.next)===0)){if(ws(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function bs(n,e,t,i,r,o,s){if(!n)return;!s&&o&&Bm(n,i,r,o);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(o?Lm(n,i,r,o):Pm(n)){e.push(c.i,n.i,l.i),ws(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=Dm(Dr(n),e),bs(n,e,t,i,r,o,2)):s===2&&Im(n,e,t,i,r,o):bs(Dr(n),e,t,i,r,o,1);break}}}function Pm(n){const e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;const r=e.x,o=t.x,s=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,o,s),u=Math.min(a,c,l),f=Math.max(r,o,s),p=Math.max(a,c,l);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&$o(r,a,o,c,s,l,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lm(n,e,t,i){const r=n.prev,o=n,s=n.next;if(Ht(r,o,s)>=0)return!1;const a=r.x,c=o.x,l=s.x,h=r.y,u=o.y,f=s.y,p=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),d=jl(p,g,e,t,i),_=jl(x,m,e,t,i);let b=n.prevZ,v=n.nextZ;for(;b&&b.z>=d&&v&&v.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==s&&$o(a,h,c,u,l,f,b.x,b.y)&&Ht(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==s&&$o(a,h,c,u,l,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==s&&$o(a,h,c,u,l,f,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==s&&$o(a,h,c,u,l,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dm(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ao(i,r)&&Fd(i,t,t.next,r)&&Ss(i,r)&&Ss(r,i)&&(e.push(i.i,t.i,r.i),ws(t),ws(t.next),t=n=r),t=t.next}while(t!==n);return Dr(t)}function Im(n,e,t,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Hm(s,a)){let c=Od(s,a);s=Dr(s,s.next),c=Dr(c,c.next),bs(s,e,t,i,r,o,0),bs(c,e,t,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function Um(n,e,t,i){const r=[];for(let o=0,s=e.length;o<s;o++){const a=e[o]*i,c=o<s-1?e[o+1]*i:n.length,l=Ud(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Gm(l))}r.sort(Nm);for(let o=0;o<r.length;o++)t=Fm(r[o],t);return t}function Nm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Fm(n,e){const t=Om(n,e);if(!t)return e;const i=Od(t,n);return Dr(i,i.next),Dr(t,t.next)}function Om(n,e){let t=e;const i=n.x,r=n.y;let o=-1/0,s;if(Ao(n,t))return t;do{if(Ao(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>o&&(o=u,s=t.x<t.next.x?t:t.next,u===i))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Nd(r<l?i:o,r,c,l,r<l?o:i,r,t.x,t.y)){const u=Math.abs(r-t.y)/(i-t.x);Ss(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&km(s,t)))&&(s=t,h=u)}t=t.next}while(t!==a);return s}function km(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function Bm(n,e,t,i){let r=n;do r.z===0&&(r.z=jl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,zm(r)}function zm(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let l=0;l<t&&(a++,s=s.nextZ,!!s);l++);let c=t;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,c--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,t*=2}while(e>1);return n}function jl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Gm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Nd(n,e,t,i,r,o,s,a){return(r-s)*(e-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(r-s)*(i-a)}function $o(n,e,t,i,r,o,s,a){return!(n===s&&e===a)&&Nd(n,e,t,i,r,o,s,a)}function Hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vm(n,e)&&(Ss(n,e)&&Ss(e,n)&&Wm(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||Ao(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ao(n,e){return n.x===e.x&&n.y===e.y}function Fd(n,e,t,i){const r=oa(Ht(n,e,t)),o=oa(Ht(n,e,i)),s=oa(Ht(t,i,n)),a=oa(Ht(t,i,e));return!!(r!==o&&s!==a||r===0&&ra(n,t,e)||o===0&&ra(n,i,e)||s===0&&ra(t,n,i)||a===0&&ra(t,e,i))}function ra(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function oa(n){return n>0?1:n<0?-1:0}function Vm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ss(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function Wm(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Od(n,e){const t=Jl(n.i,n.x,n.y),i=Jl(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function Qu(n,e,t,i){const r=Jl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ws(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xm(n,e,t,i){let r=0;for(let o=e,s=t-i;o<t;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}class qm{static triangulate(e,t,i=2){return Cm(e,t,i)}}class ho{static area(e){const t=e.length;let i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return ho.area(e)<0}static triangulateShape(e,t){const i=[],r=[],o=[];ef(e),tf(i,e);let s=e.length;t.forEach(ef);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,tf(i,t[c]);const a=qm.triangulate(i,r);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function ef(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ps extends Tn{constructor(e=new ja([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];s(l)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(o,2)),this.computeVertexNormals();function s(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Km;let b,v=!1,E,A,R,C;d&&(b=d.getSpacedPoints(h),v=!0,f=!1,E=d.computeFrenetFrames(h,!1),A=new I,R=new I,C=new I),f||(m=0,p=0,g=0,x=0);const S=a.extractPoints(l);let y=S.shape;const P=S.holes;if(!ho.isClockWise(y)){y=y.reverse();for(let re=0,te=P.length;re<te;re++){const $=P[re];ho.isClockWise($)&&(P[re]=$.reverse())}}function G(re){const $=10000000000000001e-36;let Z=re[0];for(let ge=1;ge<=re.length;ge++){const se=ge%re.length,xe=re[se],tt=xe.x-Z.x,Qe=xe.y-Z.y,T=tt*tt+Qe*Qe,M=Math.max(Math.abs(xe.x),Math.abs(xe.y),Math.abs(Z.x),Math.abs(Z.y)),k=$*M*M;if(T<=k){re.splice(se,1),ge--;continue}Z=xe}}G(y),P.forEach(G);const j=P.length,V=y;for(let re=0;re<j;re++){const te=P[re];y=y.concat(te)}function q(re,te,$){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(te,$)}const J=y.length;function W(re,te,$){let Z,ge,se;const xe=re.x-te.x,tt=re.y-te.y,Qe=$.x-re.x,T=$.y-re.y,M=xe*xe+tt*tt,k=xe*T-tt*Qe;if(Math.abs(k)>Number.EPSILON){const X=Math.sqrt(M),ie=Math.sqrt(Qe*Qe+T*T),K=te.x-tt/X,Fe=te.y+xe/X,fe=$.x-T/ie,Ie=$.y+Qe/ie,Ue=((fe-K)*T-(Ie-Fe)*Qe)/(xe*T-tt*Qe);Z=K+xe*Ue-re.x,ge=Fe+tt*Ue-re.y;const ae=Z*Z+ge*ge;if(ae<=2)return new de(Z,ge);se=Math.sqrt(ae/2)}else{let X=!1;xe>Number.EPSILON?Qe>Number.EPSILON&&(X=!0):xe<-Number.EPSILON?Qe<-Number.EPSILON&&(X=!0):Math.sign(tt)===Math.sign(T)&&(X=!0),X?(Z=-tt,ge=xe,se=Math.sqrt(M)):(Z=xe,ge=tt,se=Math.sqrt(M/2))}return new de(Z/se,ge/se)}const ue=[];for(let re=0,te=V.length,$=te-1,Z=re+1;re<te;re++,$++,Z++)$===te&&($=0),Z===te&&(Z=0),ue[re]=W(V[re],V[$],V[Z]);const be=[];let B,Ge=ue.concat();for(let re=0,te=j;re<te;re++){const $=P[re];B=[];for(let Z=0,ge=$.length,se=ge-1,xe=Z+1;Z<ge;Z++,se++,xe++)se===ge&&(se=0),xe===ge&&(xe=0),B[Z]=W($[Z],$[se],$[xe]);be.push(B),Ge=Ge.concat(B)}let $e;if(m===0)$e=ho.triangulateShape(V,P);else{const re=[],te=[];for(let $=0;$<m;$++){const Z=$/m,ge=p*Math.cos(Z*Math.PI/2),se=g*Math.sin(Z*Math.PI/2)+x;for(let xe=0,tt=V.length;xe<tt;xe++){const Qe=q(V[xe],ue[xe],se);Ee(Qe.x,Qe.y,-ge),Z===0&&re.push(Qe)}for(let xe=0,tt=j;xe<tt;xe++){const Qe=P[xe];B=be[xe];const T=[];for(let M=0,k=Qe.length;M<k;M++){const X=q(Qe[M],B[M],se);Ee(X.x,X.y,-ge),Z===0&&T.push(X)}Z===0&&te.push(T)}}$e=ho.triangulateShape(re,te)}const lt=$e.length,rt=g+x;for(let re=0;re<J;re++){const te=f?q(y[re],Ge[re],rt):y[re];v?(R.copy(E.normals[0]).multiplyScalar(te.x),A.copy(E.binormals[0]).multiplyScalar(te.y),C.copy(b[0]).add(R).add(A),Ee(C.x,C.y,C.z)):Ee(te.x,te.y,0)}for(let re=1;re<=h;re++)for(let te=0;te<J;te++){const $=f?q(y[te],Ge[te],rt):y[te];v?(R.copy(E.normals[re]).multiplyScalar($.x),A.copy(E.binormals[re]).multiplyScalar($.y),C.copy(b[re]).add(R).add(A),Ee(C.x,C.y,C.z)):Ee($.x,$.y,u/h*re)}for(let re=m-1;re>=0;re--){const te=re/m,$=p*Math.cos(te*Math.PI/2),Z=g*Math.sin(te*Math.PI/2)+x;for(let ge=0,se=V.length;ge<se;ge++){const xe=q(V[ge],ue[ge],Z);Ee(xe.x,xe.y,u+$)}for(let ge=0,se=P.length;ge<se;ge++){const xe=P[ge];B=be[ge];for(let tt=0,Qe=xe.length;tt<Qe;tt++){const T=q(xe[tt],B[tt],Z);v?Ee(T.x,T.y+b[h-1].y,b[h-1].x+$):Ee(T.x,T.y,u+$)}}}Y(),ee();function Y(){const re=r.length/3;if(f){let te=0,$=J*te;for(let Z=0;Z<lt;Z++){const ge=$e[Z];Ce(ge[2]+$,ge[1]+$,ge[0]+$)}te=h+m*2,$=J*te;for(let Z=0;Z<lt;Z++){const ge=$e[Z];Ce(ge[0]+$,ge[1]+$,ge[2]+$)}}else{for(let te=0;te<lt;te++){const $=$e[te];Ce($[2],$[1],$[0])}for(let te=0;te<lt;te++){const $=$e[te];Ce($[0]+J*h,$[1]+J*h,$[2]+J*h)}}i.addGroup(re,r.length/3-re,0)}function ee(){const re=r.length/3;let te=0;Ae(V,te),te+=V.length;for(let $=0,Z=P.length;$<Z;$++){const ge=P[$];Ae(ge,te),te+=ge.length}i.addGroup(re,r.length/3-re,1)}function Ae(re,te){let $=re.length;for(;--$>=0;){const Z=$;let ge=$-1;ge<0&&(ge=re.length-1);for(let se=0,xe=h+m*2;se<xe;se++){const tt=J*se,Qe=J*(se+1),T=te+Z+tt,M=te+ge+tt,k=te+ge+Qe,X=te+Z+Qe;ht(T,M,k,X)}}}function Ee(re,te,$){c.push(re),c.push(te),c.push($)}function Ce(re,te,$){It(re),It(te),It($);const Z=r.length/3,ge=_.generateTopUV(i,r,Z-3,Z-2,Z-1);D(ge[0]),D(ge[1]),D(ge[2])}function ht(re,te,$,Z){It(re),It(te),It(Z),It(te),It($),It(Z);const ge=r.length/3,se=_.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);D(se[0]),D(se[1]),D(se[3]),D(se[1]),D(se[2]),D(se[3])}function It(re){r.push(c[re*3+0]),r.push(c[re*3+1]),r.push(c[re*3+2])}function D(re){o.push(re.x),o.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ym(t,i,e)}static fromJSON(e,t){const i=[];for(let o=0,s=e.shapes.length;o<s;o++){const a=t[e.shapes[o]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yl[r.type]().fromJSON(r)),new Ps(i,e.options)}}const Km={generateTopUV:function(n,e,t,i,r){const o=e[t*3],s=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new de(o,s),new de(a,c),new de(l,h)]},generateSideWallUV:function(n,e,t,i,r,o){const s=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[o*3],m=e[o*3+1],d=e[o*3+2];return Math.abs(a-h)<Math.abs(s-l)?[new de(s,1-c),new de(l,1-u),new de(f,1-g),new de(x,1-d)]:[new de(a,1-c),new de(h,1-u),new de(p,1-g),new de(m,1-d)]}};function Ym(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Bh extends Fh{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Bh(e.radius,e.detail)}}class Ls extends Tn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const o=e/2,s=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){const _=d*f-s;for(let b=0;b<l;b++){const v=b*u-o;g.push(v,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const b=_+l*d,v=_+l*(d+1),E=_+1+l*(d+1),A=_+1+l*d;p.push(b,v,A),p.push(v,E,A)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class zh extends Tn{constructor(e=.5,t=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/r,p=new I,g=new de;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const d=o+m/i*s;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){const m=x*(i+1);for(let d=0;d<i;d++){const _=d+m,b=_,v=_+i+1,E=_+i+2,A=_+1;a.push(b,v,A),a.push(v,E,A)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ja extends Tn{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const h=[],u=new I,f=new I,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){const _=[],b=d/i;let v=0;d===0&&s===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const A=E/t;u.x=-e*Math.cos(r+A*o)*Math.sin(s+b*a),u.y=e*Math.cos(s+b*a),u.z=e*Math.sin(r+A*o)*Math.sin(s+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+v,1-b),_.push(l++)}h.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){const b=h[d][_+1],v=h[d][_],E=h[d+1][_],A=h[d+1][_+1];(d!==0||s>0)&&p.push(b,v,A),(d!==i-1||c<Math.PI)&&p.push(v,E,A)}this.setIndex(p),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(x,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gh extends Tn{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const x=g/r*o,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,_=(r+1)*p+g;s.push(x,m,_),s.push(m,d,_)}this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class jm extends Uo{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ct(16777215),this.specular=new ct(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class No extends Uo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jm extends Uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zm extends Uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hh extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $m extends Hh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Uc=new Rt,nf=new I,rf=new I;class kd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const of=new Rt,Yo=new I,Nc=new I;class Qm extends kd{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Yo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Yo),Nc.copy(i.position),Nc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Nc),i.updateMatrixWorld(),r.makeTranslation(-Yo.x,-Yo.y,-Yo.z),of.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,i.coordinateSystem,i.reversedDepth)}}class Vh extends Hh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bd extends wd{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,s=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class e1 extends kd{constructor(){super(new Bd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class t1 extends Hh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new e1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class n1 extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const sf=new Rt;class i1{constructor(e,t,i=0,r=1/0){this.ray=new vd(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ih,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,i=[]){return Zl(e,this,i,t),i.sort(af),i}intersectObjects(e,t=!0,i=[]){for(let r=0,o=e.length;r<o;r++)Zl(e[r],this,i,t);return i.sort(af),i}}function af(n,e){return n.distance-e.distance}function Zl(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)Zl(o[s],e,t,!0)}}function cf(n,e,t,i){const r=r1(i);switch(t){case dd:return n*e;case Th:return n*e/r.components*r.byteLength;case Ah:return n*e/r.components*r.byteLength;case md:return n*e*2/r.components*r.byteLength;case Rh:return n*e*2/r.components*r.byteLength;case pd:return n*e*3/r.components*r.byteLength;case oi:return n*e*4/r.components*r.byteLength;case Ch:return n*e*4/r.components*r.byteLength;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xa:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case yl:case bl:return Math.max(n,8)*Math.max(e,8)/2;case wl:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ql:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r1(n){switch(n){case bi:case ld:return{byteLength:1,components:1};case gs:case hd:case Rs:return{byteLength:2,components:1};case wh:case Eh:return{byteLength:2,components:4};case Cr:case Sh:case gi:return{byteLength:4,components:1};case ud:case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function o1(n){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:o,update:s}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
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
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,P1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ig=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,og=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:s1,alphahash_pars_fragment:a1,alphamap_fragment:c1,alphamap_pars_fragment:l1,alphatest_fragment:h1,alphatest_pars_fragment:u1,aomap_fragment:f1,aomap_pars_fragment:d1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:x1,bsdfs:_1,iridescence_fragment:v1,bumpmap_pars_fragment:y1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:b1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:w1,color_fragment:E1,color_pars_fragment:T1,color_pars_vertex:A1,color_vertex:R1,common:C1,cube_uv_reflection_fragment:P1,defaultnormal_vertex:L1,displacementmap_pars_vertex:D1,displacementmap_vertex:I1,emissivemap_fragment:U1,emissivemap_pars_fragment:N1,colorspace_fragment:F1,colorspace_pars_fragment:O1,envmap_fragment:k1,envmap_common_pars_fragment:B1,envmap_pars_fragment:z1,envmap_pars_vertex:G1,envmap_physical_pars_fragment:$1,envmap_vertex:H1,fog_vertex:V1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:Y1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:J1,lights_pars_begin:Z1,lights_toon_fragment:Q1,lights_toon_pars_fragment:eg,lights_phong_fragment:tg,lights_phong_pars_fragment:ng,lights_physical_fragment:ig,lights_physical_pars_fragment:rg,lights_fragment_begin:og,lights_fragment_maps:sg,lights_fragment_end:ag,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:dg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:bg,normal_fragment_begin:Sg,normal_fragment_maps:wg,normal_pars_fragment:Eg,normal_pars_vertex:Tg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ig,packing:Ug,premultiplied_alpha_fragment:Ng,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:kg,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Vg,shadowmask_pars_fragment:Wg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Kg,skinnormal_vertex:Yg,specularmap_fragment:jg,specularmap_pars_fragment:Jg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Qg,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:rx,background_vert:ox,background_frag:sx,backgroundCube_vert:ax,backgroundCube_frag:cx,cube_vert:lx,cube_frag:hx,depth_vert:ux,depth_frag:fx,distanceRGBA_vert:dx,distanceRGBA_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:wx,meshnormal_vert:Ex,meshnormal_frag:Tx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Ix,points_frag:Ux,shadow_vert:Nx,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:kx},ye={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},fi={basic:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ct(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:yn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:yn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:yn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new ct(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:yn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:yn([ye.points,ye.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:yn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:yn([ye.common,ye.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:yn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:yn([ye.sprite,ye.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:yn([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:yn([ye.lights,ye.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};fi.physical={uniforms:yn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const sa={r:0,b:0,g:0},pr=new $n,Bx=new Rt;function zx(n,e,t,i,r,o,s){const a=new ct(0);let c=o===!0?0:1,l,h,u=null,f=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1;const E=g(b);E===null?d(a,c):E&&E.isColor&&(d(E,1),v=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){const E=g(v);E&&(E.isCubeTexture||E.mapping===Ya)?(h===void 0&&(h=new Dt(new Wi(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:To(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(pr)),h.material.toneMapped=xt.getTransfer(E.colorSpace)!==Et,(u!==E||f!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Dt(new Ls(2,2),new Hi({name:"BackgroundMaterial",uniforms:To(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,v){b.getRGB(sa,Sd(n)),i.buffers.color.setClear(sa.r,sa.g,sa.b,v,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:x,addToRenderList:m,dispose:_}}function Gx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let o=r,s=!1;function a(y,P,N,G,j){let V=!1;const q=u(G,N,P);o!==q&&(o=q,l(o.object)),V=p(y,G,N,j),V&&g(y,G,N,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,v(y,P,N,G),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,N){const G=N.wireframe===!0;let j=i[y.id];j===void 0&&(j={},i[y.id]=j);let V=j[P.id];V===void 0&&(V={},j[P.id]=V);let q=V[G];return q===void 0&&(q=f(c()),V[G]=q),q}function f(y){const P=[],N=[],G=[];for(let j=0;j<t;j++)P[j]=0,N[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,P,N,G){const j=o.attributes,V=P.attributes;let q=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){const be=j[W];let B=V[W];if(B===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(B=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(B=y.instanceColor)),be===void 0||be.attribute!==B||B&&be.data!==B.data)return!0;q++}return o.attributesNum!==q||o.index!==G}function g(y,P,N,G){const j={},V=P.attributes;let q=0;const J=N.getAttributes();for(const W in J)if(J[W].location>=0){let be=V[W];be===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(be=y.instanceColor));const B={};B.attribute=be,be&&be.data&&(B.data=be.data),j[W]=B,q++}o.attributes=j,o.attributesNum=q,o.index=G}function x(){const y=o.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){const N=o.newAttributes,G=o.enabledAttributes,j=o.attributeDivisors;N[y]=1,G[y]===0&&(n.enableVertexAttribArray(y),G[y]=1),j[y]!==P&&(n.vertexAttribDivisor(y,P),j[y]=P)}function _(){const y=o.newAttributes,P=o.enabledAttributes;for(let N=0,G=P.length;N<G;N++)P[N]!==y[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function b(y,P,N,G,j,V,q){q===!0?n.vertexAttribIPointer(y,P,N,j,V):n.vertexAttribPointer(y,P,N,G,j,V)}function v(y,P,N,G){x();const j=G.attributes,V=N.getAttributes(),q=P.defaultAttributeValues;for(const J in V){const W=V[J];if(W.location>=0){let ue=j[J];if(ue===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),ue!==void 0){const be=ue.normalized,B=ue.itemSize,Ge=e.get(ue);if(Ge===void 0)continue;const $e=Ge.buffer,lt=Ge.type,rt=Ge.bytesPerElement,Y=lt===n.INT||lt===n.UNSIGNED_INT||ue.gpuType===Sh;if(ue.isInterleavedBufferAttribute){const ee=ue.data,Ae=ee.stride,Ee=ue.offset;if(ee.isInstancedInterleavedBuffer){for(let Ce=0;Ce<W.locationSize;Ce++)d(W.location+Ce,ee.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ce=0;Ce<W.locationSize;Ce++)m(W.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let Ce=0;Ce<W.locationSize;Ce++)b(W.location+Ce,B/W.locationSize,lt,be,Ae*rt,(Ee+B/W.locationSize*Ce)*rt,Y)}else{if(ue.isInstancedBufferAttribute){for(let ee=0;ee<W.locationSize;ee++)d(W.location+ee,ue.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);n.bindBuffer(n.ARRAY_BUFFER,$e);for(let ee=0;ee<W.locationSize;ee++)b(W.location+ee,B/W.locationSize,lt,be,B*rt,B/W.locationSize*ee*rt,Y)}}else if(q!==void 0){const be=q[J];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(W.location,be);break;case 3:n.vertexAttrib3fv(W.location,be);break;case 4:n.vertexAttrib4fv(W.location,be);break;default:n.vertexAttrib1fv(W.location,be)}}}}_()}function E(){C();for(const y in i){const P=i[y];for(const N in P){const G=P[N];for(const j in G)h(G[j].object),delete G[j];delete P[N]}delete i[y]}}function A(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const N in P){const G=P[N];for(const j in G)h(G[j].object),delete G[j];delete P[N]}delete i[y.id]}function R(y){for(const P in i){const N=i[P];if(N[y.id]===void 0)continue;const G=N[y.id];for(const j in G)h(G[j].object),delete G[j];delete N[y.id]}}function C(){S(),s=!0,o!==r&&(o=r,l(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Hx(n,e,t){let i;function r(l){i=l}function o(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function s(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function c(l,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)s(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vx(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==oi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==bi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==gi&&!C)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:A}}function Wx(n){const e=this;let t=null,i=0,r=!1,o=!1;const s=new xr,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||o&&!m)o?h(null):l();else{const _=o?0:i,b=_*4;let v=d.clippingState||null;c.value=v,v=h(g,f,b,p);for(let E=0;E!==b;++E)v[E]=t[E];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,v=p;b!==x;++b,v+=4)s.copy(u[b]).applyMatrix4(_,a),s.normal.toArray(m,v),m[v+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Xx(n){let e=new WeakMap;function t(s,a){return a===gl?s.mapping=So:a===xl&&(s.mapping=wo),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===gl||a===xl)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new cm(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",r),t(l.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const uo=4,lf=[.125,.215,.35,.446,.526,.582],Mr=20,Fc=new Bd,hf=new ct;let Oc=null,kc=0,Bc=0,zc=!1;const _r=(1+Math.sqrt(5))/2,to=1/_r,uf=[new I(-_r,to,0),new I(_r,to,0),new I(-to,0,_r),new I(to,0,_r),new I(0,_r,-to),new I(0,_r,to),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],qx=new I;class ff{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,o={}){const{size:s=256,position:a=qx}=o;Oc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oc,kc,Bc),this._renderer.xr.enabled=zc,e.scissorTest=!1,aa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===So||e.mapping===wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Bc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:Rs,format:oi,colorSpace:Eo,depthBuffer:!1},r=df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kx(o)),this._blurMaterial=Yx(o,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Fc)}_sceneToCubeUV(e,t,i,r,o){const c=new Bn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(hf),u.toneMapping=ir,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new Ln({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new Dt(new Wi,x);let d=!1;const _=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,d=!0):(x.color.copy(hf),d=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+h[b],o.y,o.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+h[b],o.z)):(c.up.set(0,l[b],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+h[b]));const E=this._cubeSize;aa(r,v*E,b>2?E:0,E,E),u.setRenderTarget(r),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===So||e.mapping===wo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new Dt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;aa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,Fc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=uf[(r-o-1)%uf.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[r],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Mr-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):Mr;m>Mr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);const d=[];let _=0;for(let R=0;R<Mr;++R){const C=R/x,S=Math.exp(-C*C/2);d.push(S),R===0?_+=S:R<m&&(_+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=s==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;const v=this._sizeLods[r],E=3*v*(r>b-uo?r-b+uo:0),A=4*(this._cubeSize-v);aa(t,E,A,3*v,2*v),c.setRenderTarget(t),c.render(u,Fc)}}function Kx(n){const e=[],t=[],i=[];let r=n;const o=n-uo+1+lf.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);t.push(a);let c=1/a;s>n-uo?c=lf[s-n+uo-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),b=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,C=A>2?0:-1,S=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(S,x*g*A),b.set(f,m*g*A);const y=[A,A,A,A,A,A];v.set(y,d*g*A)}const E=new Tn;E.setAttribute("position",new ci(_,x)),E.setAttribute("uv",new ci(b,m)),E.setAttribute("faceIndex",new ci(v,d)),e.push(E),r>uo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function df(n,e,t){const i=new Pr(n,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Yx(n,e,t){const i=new Float32Array(Mr),r=new I(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function pf(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:nr,depthTest:!1,depthWrite:!1})}function mf(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:nr,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function jx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===gl||c===xl,h=c===So||c===wo;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ff(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new ff(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Jx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ms("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Zx(n,e,t,i){const r={},o=new WeakMap;function s(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",s),delete r[f.id];const p=o.get(f);p&&(e.remove(p),o.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(u){const f=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let b=0,v=_.length;b<v;b+=3){const E=_[b+0],A=_[b+1],R=_[b+2];f.push(E,A,A,R,R,E)}}else if(g!==void 0){const _=g.array;x=g.version;for(let b=0,v=_.length/3-1;b<v;b+=3){const E=b+0,A=b+1,R=b+2;f.push(E,A,A,R,R,E)}}else return;const m=new(xd(f)?bd:Md)(f,1);m.version=x;const d=o.get(u);d&&e.remove(d),o.set(u,m)}function h(u){const f=o.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function $x(n,e,t){let i;function r(f){i=f}let o,s;function a(f){o=f.type,s=f.bytesPerElement}function c(f,p){n.drawElements(i,p,o,f*s),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,o,f*s,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/s,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,o,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function e_(n,e,t){const i=new WeakMap,r=new At;function o(s,a,c){const l=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let E=a.attributes.position.count*v,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const R=new Float32Array(E*A*4*u),C=new _d(R,E,A,u);C.type=gi,C.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const N=d[P],G=_[P],j=b[P],V=E*A*4*P;for(let q=0;q<N.count;q++){const J=q*S;g===!0&&(r.fromBufferAttribute(N,q),R[V+J+0]=r.x,R[V+J+1]=r.y,R[V+J+2]=r.z,R[V+J+3]=0),x===!0&&(r.fromBufferAttribute(G,q),R[V+J+4]=r.x,R[V+J+5]=r.y,R[V+J+6]=r.z,R[V+J+7]=0),m===!0&&(r.fromBufferAttribute(j,q),R[V+J+8]=r.x,R[V+J+9]=r.y,R[V+J+10]=r.z,R[V+J+11]=j.itemSize===4?r.w:1)}}f={count:u,texture:C,size:new de(E,A)},i.set(a,f),a.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:o}}function t_(n,e,t,i){let r=new WeakMap;function o(c){const l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function s(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:s}}const Gd=new gn,gf=new Ad(1,1),Hd=new _d,Vd=new X0,Wd=new Ed,xf=[],_f=[],vf=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function Fo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let o=xf[r];if(o===void 0&&(o=new Float32Array(r),xf[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Za(n,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function n_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function i_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function r_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function o_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function s_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),rn(t,i)}}function a_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;yf.set(i),n.uniformMatrix3fv(this.addr,!1,yf),rn(t,i)}}function c_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),rn(t,i)}}function l_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function u_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function f_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function d_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function p_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function m_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function g_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function x_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=gd,o=gf):o=Gd,t.setTexture2D(e||o,r)}function __(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vd,r)}function v_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Wd,r)}function y_(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Hd,r)}function M_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return r_;case 35666:return o_;case 35674:return s_;case 35675:return a_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function b_(n,e){n.uniform1fv(this.addr,e)}function S_(n,e){const t=Fo(e,this.size,2);n.uniform2fv(this.addr,t)}function w_(n,e){const t=Fo(e,this.size,3);n.uniform3fv(this.addr,t)}function E_(n,e){const t=Fo(e,this.size,4);n.uniform4fv(this.addr,t)}function T_(n,e){const t=Fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function A_(n,e){const t=Fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function R_(n,e){const t=Fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function C_(n,e){n.uniform1iv(this.addr,e)}function P_(n,e){n.uniform2iv(this.addr,e)}function L_(n,e){n.uniform3iv(this.addr,e)}function D_(n,e){n.uniform4iv(this.addr,e)}function I_(n,e){n.uniform1uiv(this.addr,e)}function U_(n,e){n.uniform2uiv(this.addr,e)}function N_(n,e){n.uniform3uiv(this.addr,e)}function F_(n,e){n.uniform4uiv(this.addr,e)}function O_(n,e,t){const i=this.cache,r=e.length,o=Za(t,r);nn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Gd,o[s])}function k_(n,e,t){const i=this.cache,r=e.length,o=Za(t,r);nn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Vd,o[s])}function B_(n,e,t){const i=this.cache,r=e.length,o=Za(t,r);nn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Wd,o[s])}function z_(n,e,t){const i=this.cache,r=e.length,o=Za(t,r);nn(i,o)||(n.uniform1iv(this.addr,o),rn(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Hd,o[s])}function G_(n){switch(n){case 5126:return b_;case 35664:return S_;case 35665:return w_;case 35666:return E_;case 35674:return T_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return I_;case 36294:return U_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}class H_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}}class V_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}}class W_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,t[a.id],i)}}}const Gc=/(\w+)(\])?(\[|\.)?/g;function bf(n,e){n.seq.push(e),n.map[e.id]=e}function X_(n,e,t){const i=n.name,r=i.length;for(Gc.lastIndex=0;;){const o=Gc.exec(i),s=Gc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===r){bf(t,l===void 0?new H_(a,n,e):new V_(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new W_(a),bf(t,u)),t=u}}}class va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),s=e.getUniformLocation(t,o.name);X_(o,s,this)}}setValue(e,t,i,r){const o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){const a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function Sf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const q_=37297;let K_=0;function Y_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const wf=new st;function j_(n){xt._getMatrix(wf,xt.workingColorSpace,n);const e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ef(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+Y_(n.getShaderSource(e),a)}else return o}function J_(n,e){const t=j_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z_(n,e){let t;switch(e){case r0:t="Linear";break;case o0:t="Reinhard";break;case s0:t="Cineon";break;case a0:t="ACESFilmic";break;case l0:t="AgX";break;case h0:t="Neutral";break;case c0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new I;function $_(){xt.getLuminanceCoefficients(ca);const n=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function ev(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=n.getActiveAttrib(e,r),s=o.name;let a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Qo(n){return n!==""}function Tf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(n){return n.replace(nv,rv)}const iv=new Map;function rv(n,e){let t=at[e];if(t===void 0){const i=iv.get(e);if(i!==void 0)t=at[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $l(t)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(n){return n.replace(ov,sv)}function sv(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function av(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function cv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case So:case wo:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wo:e="ENVMAP_MODE_REFRACTION";break}return e}function hv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ka:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case i0:e="ENVMAP_BLENDING_ADD";break}return e}function uv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fv(n,e,t,i){const r=n.getContext(),o=t.defines;let s=t.vertexShader,a=t.fragmentShader;const c=av(t),l=cv(t),h=lv(t),u=hv(t),f=uv(t),p=Q_(t),g=ev(o),x=r.createProgram();let m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qo).join(`
`),d.length>0&&(d+=`
`)):(m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),d=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?at.tonemapping_pars_fragment:"",t.toneMapping!==ir?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,J_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),s=$l(s),s=Tf(s,t),s=Af(s,t),a=$l(a),a=Tf(a,t),a=Af(a,t),s=Rf(s),a=Rf(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=_+m+s,v=_+d+a,E=Sf(r,r.VERTEX_SHADER,b),A=Sf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(E)||"",j=r.getShaderInfoLog(A)||"",V=N.trim(),q=G.trim(),J=j.trim();let W=!0,ue=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,E,A);else{const be=Ef(r,E,"vertex"),B=Ef(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+be+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(q===""||J==="")&&(ue=!1);ue&&(P.diagnostics={runnable:W,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:J,prefix:d}})}r.deleteShader(E),r.deleteShader(A),C=new va(r,x),S=tv(r,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,q_)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let dv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new mv(e),t.set(e,i)),i}}class mv{constructor(e){this.id=dv++,this.code=e,this.usedTimes=0}}function gv(n,e,t,i,r,o,s){const a=new Ih,c=new pv,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,N,G){const j=N.fog,V=G.geometry,q=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),W=J&&J.mapping===Ya?J.image.height:null,ue=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,B=be!==void 0?be.length:0;let Ge=0;V.morphAttributes.position!==void 0&&(Ge=1),V.morphAttributes.normal!==void 0&&(Ge=2),V.morphAttributes.color!==void 0&&(Ge=3);let $e,lt,rt,Y;if(ue){const Mt=fi[ue];$e=Mt.vertexShader,lt=Mt.fragmentShader}else $e=S.vertexShader,lt=S.fragmentShader,c.update(S),rt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const ee=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ee=G.isInstancedMesh===!0,Ce=G.isBatchedMesh===!0,ht=!!S.map,It=!!S.matcap,D=!!J,re=!!S.aoMap,te=!!S.lightMap,$=!!S.bumpMap,Z=!!S.normalMap,ge=!!S.displacementMap,se=!!S.emissiveMap,xe=!!S.metalnessMap,tt=!!S.roughnessMap,Qe=S.anisotropy>0,T=S.clearcoat>0,M=S.dispersion>0,k=S.iridescence>0,X=S.sheen>0,ie=S.transmission>0,K=Qe&&!!S.anisotropyMap,Fe=T&&!!S.clearcoatMap,fe=T&&!!S.clearcoatNormalMap,Ie=T&&!!S.clearcoatRoughnessMap,Ue=k&&!!S.iridescenceMap,ae=k&&!!S.iridescenceThicknessMap,Te=X&&!!S.sheenColorMap,je=X&&!!S.sheenRoughnessMap,Oe=!!S.specularMap,Se=!!S.specularColorMap,ot=!!S.specularIntensityMap,U=ie&&!!S.transmissionMap,he=ie&&!!S.thicknessMap,_e=!!S.gradientMap,Le=!!S.alphaMap,ce=S.alphaTest>0,ne=!!S.alphaHash,Ne=!!S.extensions;let nt=ir;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(nt=n.toneMapping);const Ut={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:$e,fragmentShader:lt,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&G._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&G.instanceColor!==null,instancingMorph:Ee&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Eo,alphaToCoverage:!!S.alphaToCoverage,map:ht,matcap:It,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:W,aoMap:re,lightMap:te,bumpMap:$,normalMap:Z,displacementMap:f&&ge,emissiveMap:se,normalMapObjectSpace:Z&&S.normalMapType===p0,normalMapTangentSpace:Z&&S.normalMapType===Ph,metalnessMap:xe,roughnessMap:tt,anisotropy:Qe,anisotropyMap:K,clearcoat:T,clearcoatMap:Fe,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:M,iridescence:k,iridescenceMap:Ue,iridescenceThicknessMap:ae,sheen:X,sheenColorMap:Te,sheenRoughnessMap:je,specularMap:Oe,specularColorMap:Se,specularIntensityMap:ot,transmission:ie,transmissionMap:U,thicknessMap:he,gradientMap:_e,opaque:S.transparent===!1&&S.blending===xo&&S.alphaToCoverage===!1,alphaMap:Le,alphaTest:ce,alphaHash:ne,combine:S.combine,mapUv:ht&&x(S.map.channel),aoMapUv:re&&x(S.aoMap.channel),lightMapUv:te&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:ge&&x(S.displacementMap.channel),emissiveMapUv:se&&x(S.emissiveMap.channel),metalnessMapUv:xe&&x(S.metalnessMap.channel),roughnessMapUv:tt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Fe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(S.sheenRoughnessMap.channel),specularMapUv:Oe&&x(S.specularMap.channel),specularColorMapUv:Se&&x(S.specularColorMap.channel),specularIntensityMapUv:ot&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:he&&x(S.thicknessMap.channel),alphaMapUv:Le&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Z||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(ht||Le),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ae,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:ht&&S.map.isVideoTexture===!0&&xt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&xt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===di,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function d(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(y,S),b(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=g[S.type];let P;if(y){const N=fi[y];P=rm.clone(N.uniforms)}else P=S.uniforms;return P}function E(S,y){let P;for(let N=0,G=h.length;N<G;N++){const j=h[N];if(j.cacheKey===y){P=j,++P.usedTimes;break}}return P===void 0&&(P=new fv(n,y,S,o),h.push(P)),P}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:C}}function xv(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,c){n.get(s)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function _v(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lf(){const n=[];let e=0;const t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){const d=s(u,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function c(u,f,p,g,x,m){const d=s(u,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||_v),i.length>1&&i.sort(f||Pf),r.length>1&&r.sort(f||Pf)}function h(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:a,unshift:c,finish:h,sort:l}}function vv(){let n=new WeakMap;function e(i,r){const o=n.get(i);let s;return o===void 0?(s=new Lf,n.set(i,[s])):r>=o.length?(s=new Lf,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function yv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ct};break;case"SpotLight":t={position:new I,direction:new I,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Mv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let bv=0;function Sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wv(n){const e=new yv,t=Mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,o=new Rt,s=new Rt;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,b=0,v=0,E=0,A=0,R=0;l.sort(Sv);for(let S=0,y=l.length;S<y;S++){const P=l[S],N=P.color,G=P.intensity,j=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*G,u+=N.g*G,f+=N.b*G;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],G);R++}else if(P.isDirectionalLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,_++}i.directional[p]=q,p++}else if(P.isSpotLight){const q=e.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(N).multiplyScalar(G),q.distance=j,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[x]=q;const J=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,J.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=J.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=V,v++}x++}else if(P.isRectAreaLight){const q=e.get(P);q.color.copy(N).multiplyScalar(G),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=q,m++}else if(P.isPointLight){const q=e.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const J=P.shadow,W=t.get(P);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=q,g++}else if(P.isHemisphereLight){const q=e.get(P);q.skyColor.copy(P.color).multiplyScalar(G),q.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==_||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=_,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=R,i.version=bv++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){const b=l[d];if(b.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(b.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),s.identity(),o.copy(b.matrixWorld),o.premultiply(m),s.extractRotation(o),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),g++}else if(b.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Df(n){const e=new wv(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function s(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:s}}function Ev(n){let e=new WeakMap;function t(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Df(n),e.set(r,[a])):o>=s.length?(a=new Df(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Av=`uniform sampler2D shadow_pass;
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
}`;function Rv(n,e,t){let i=new Nh;const r=new de,o=new de,s=new At,a=new Jm({depthPacking:d0}),c=new Zm,l={},h=t.maxTextureSize,u={[Gi]:En,[En]:Gi,[di]:di},f=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Tv,fragmentShader:Av}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Tn;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let d=this.type;this.render=function(A,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(nr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=d!==Di&&this.type===Di,j=d===Di&&this.type!==Di;for(let V=0,q=A.length;V<q;V++){const J=A[V],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const ue=W.getFrameExtents();if(r.multiply(ue),o.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/ue.x),r.x=o.x*ue.x,W.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/ue.y),r.y=o.y*ue.y,W.mapSize.y=o.y)),W.map===null||G===!0||j===!0){const B=this.type!==Di?{minFilter:Vn,magFilter:Vn}:{};W.map!==null&&W.map.dispose(),W.map=new Pr(r.x,r.y,B),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const be=W.getViewportCount();for(let B=0;B<be;B++){const Ge=W.getViewport(B);s.set(o.x*Ge.x,o.y*Ge.y,o.x*Ge.z,o.y*Ge.w),N.viewport(s),W.updateMatrices(J,B),i=W.getFrustum(),v(R,C,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Di&&_(W,C),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,P)};function _(A,R){const C=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pr(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,C,f,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,C,p,x,null)}function b(A,R,C,S){let y=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=y.uuid,G=R.uuid;let j=l[N];j===void 0&&(j={},l[N]=j);let V=j[G];V===void 0&&(V=y.clone(),j[G]=V,R.addEventListener("dispose",E)),y=V}if(y.visible=R.visible,y.wireframe=R.wireframe,S===Di?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=n.properties.get(y);N.light=C}return y}function v(A,R,C,S,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Di)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const G=e.update(A),j=A.material;if(Array.isArray(j)){const V=G.groups;for(let q=0,J=V.length;q<J;q++){const W=V[q],ue=j[W.materialIndex];if(ue&&ue.visible){const be=b(A,ue,S,y);A.onBeforeShadow(n,A,R,C,G,be,W),n.renderBufferDirect(C,null,G,be,A,W),A.onAfterShadow(n,A,R,C,G,be,W)}}}else if(j.visible){const V=b(A,j,S,y);A.onBeforeShadow(n,A,R,C,G,V,null),n.renderBufferDirect(C,null,G,V,A,null),A.onAfterShadow(n,A,R,C,G,V,null)}}const N=A.children;for(let G=0,j=N.length;G<j;G++)v(N[G],R,C,S,y)}function E(A){A.target.removeEventListener("dispose",E);for(const C in l){const S=l[C],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Cv={[ll]:hl,[ul]:pl,[fl]:ml,[bo]:dl,[hl]:ll,[pl]:ul,[ml]:fl,[dl]:bo};function Pv(n,e){function t(){let U=!1;const he=new At;let _e=null;const Le=new At(0,0,0,0);return{setMask:function(ce){_e!==ce&&!U&&(n.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){U=ce},setClear:function(ce,ne,Ne,nt,Ut){Ut===!0&&(ce*=nt,ne*=nt,Ne*=nt),he.set(ce,ne,Ne,nt),Le.equals(he)===!1&&(n.clearColor(ce,ne,Ne,nt),Le.copy(he))},reset:function(){U=!1,_e=null,Le.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,_e=null,Le=null,ce=null;return{setReversed:function(ne){if(he!==ne){const Ne=e.get("EXT_clip_control");ne?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),he=ne;const nt=ce;ce=null,this.setClear(nt)}},getReversed:function(){return he},setTest:function(ne){ne?ee(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ne){_e!==ne&&!U&&(n.depthMask(ne),_e=ne)},setFunc:function(ne){if(he&&(ne=Cv[ne]),Le!==ne){switch(ne){case ll:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ne}},setLocked:function(ne){U=ne},setClear:function(ne){ce!==ne&&(he&&(ne=1-ne),n.clearDepth(ne),ce=ne)},reset:function(){U=!1,_e=null,Le=null,ce=null,he=!1}}}function r(){let U=!1,he=null,_e=null,Le=null,ce=null,ne=null,Ne=null,nt=null,Ut=null;return{setTest:function(Mt){U||(Mt?ee(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Mt){he!==Mt&&!U&&(n.stencilMask(Mt),he=Mt)},setFunc:function(Mt,Ei,hi){(_e!==Mt||Le!==Ei||ce!==hi)&&(n.stencilFunc(Mt,Ei,hi),_e=Mt,Le=Ei,ce=hi)},setOp:function(Mt,Ei,hi){(ne!==Mt||Ne!==Ei||nt!==hi)&&(n.stencilOp(Mt,Ei,hi),ne=Mt,Ne=Ei,nt=hi)},setLocked:function(Mt){U=Mt},setClear:function(Mt){Ut!==Mt&&(n.clearStencil(Mt),Ut=Mt)},reset:function(){U=!1,he=null,_e=null,Le=null,ce=null,ne=null,Ne=null,nt=null,Ut=null}}}const o=new t,s=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,v=null,E=null,A=null,R=new ct(0,0,0),C=0,S=!1,y=null,P=null,N=null,G=null,j=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=J>=2);let ue=null,be={};const B=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),$e=new At().fromArray(B),lt=new At().fromArray(Ge);function rt(U,he,_e,Le){const ce=new Uint8Array(4),ne=n.createTexture();n.bindTexture(U,ne),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<_e;Ne++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(he+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return ne}const Y={};Y[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),s.setFunc(bo),$(!1),Z(wu),ee(n.CULL_FACE),re(nr);function ee(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Ae(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ee(U,he){return u[U]!==he?(n.bindFramebuffer(U,he),u[U]=he,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(U,he){let _e=p,Le=!1;if(U){_e=f.get(he),_e===void 0&&(_e=[],f.set(he,_e));const ce=U.textures;if(_e.length!==ce.length||_e[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ne=ce.length;ne<Ne;ne++)_e[ne]=n.COLOR_ATTACHMENT0+ne;_e.length=ce.length,Le=!0}}else _e[0]!==n.BACK&&(_e[0]=n.BACK,Le=!0);Le&&n.drawBuffers(_e)}function ht(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const It={[yr]:n.FUNC_ADD,[Bp]:n.FUNC_SUBTRACT,[zp]:n.FUNC_REVERSE_SUBTRACT};It[Gp]=n.MIN,It[Hp]=n.MAX;const D={[Vp]:n.ZERO,[Wp]:n.ONE,[Xp]:n.SRC_COLOR,[al]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Yp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Qp]:n.ONE_MINUS_CONSTANT_COLOR,[e0]:n.CONSTANT_ALPHA,[t0]:n.ONE_MINUS_CONSTANT_ALPHA};function re(U,he,_e,Le,ce,ne,Ne,nt,Ut,Mt){if(U===nr){x===!0&&(Ae(n.BLEND),x=!1);return}if(x===!1&&(ee(n.BLEND),x=!0),U!==kp){if(U!==m||Mt!==S){if((d!==yr||v!==yr)&&(n.blendEquation(n.FUNC_ADD),d=yr,v=yr),Mt)switch(U){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,b=null,E=null,A=null,R.set(0,0,0),C=0,m=U,S=Mt}return}ce=ce||he,ne=ne||_e,Ne=Ne||Le,(he!==d||ce!==v)&&(n.blendEquationSeparate(It[he],It[ce]),d=he,v=ce),(_e!==_||Le!==b||ne!==E||Ne!==A)&&(n.blendFuncSeparate(D[_e],D[Le],D[ne],D[Ne]),_=_e,b=Le,E=ne,A=Ne),(nt.equals(R)===!1||Ut!==C)&&(n.blendColor(nt.r,nt.g,nt.b,Ut),R.copy(nt),C=Ut),m=U,S=!1}function te(U,he){U.side===di?Ae(n.CULL_FACE):ee(n.CULL_FACE);let _e=U.side===En;he&&(_e=!_e),$(_e),U.blending===xo&&U.transparent===!1?re(nr):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),o.setMask(U.colorWrite);const Le=U.stencilWrite;a.setTest(Le),Le&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),se(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){y!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),y=U)}function Z(U){U!==Fp?(ee(n.CULL_FACE),U!==P&&(U===wu?n.cullFace(n.BACK):U===Op?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),P=U}function ge(U){U!==N&&(q&&n.lineWidth(U),N=U)}function se(U,he,_e){U?(ee(n.POLYGON_OFFSET_FILL),(G!==he||j!==_e)&&(n.polygonOffset(he,_e),G=he,j=_e)):Ae(n.POLYGON_OFFSET_FILL)}function xe(U){U?ee(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function tt(U){U===void 0&&(U=n.TEXTURE0+V-1),ue!==U&&(n.activeTexture(U),ue=U)}function Qe(U,he,_e){_e===void 0&&(ue===null?_e=n.TEXTURE0+V-1:_e=ue);let Le=be[_e];Le===void 0&&(Le={type:void 0,texture:void 0},be[_e]=Le),(Le.type!==U||Le.texture!==he)&&(ue!==_e&&(n.activeTexture(_e),ue=_e),n.bindTexture(U,he||Y[U]),Le.type=U,Le.texture=he)}function T(){const U=be[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(U){$e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function je(U){lt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),lt.copy(U))}function Oe(U,he){let _e=l.get(he);_e===void 0&&(_e=new WeakMap,l.set(he,_e));let Le=_e.get(U);Le===void 0&&(Le=n.getUniformBlockIndex(he,U.name),_e.set(U,Le))}function Se(U,he){const Le=l.get(he).get(U);c.get(he)!==Le&&(n.uniformBlockBinding(he,Le,U.__bindingPointIndex),c.set(he,Le))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,be={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,v=null,E=null,A=null,R=new ct(0,0,0),C=0,S=!1,y=null,P=null,N=null,G=null,j=null,$e.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ee,disable:Ae,bindFramebuffer:Ee,drawBuffers:Ce,useProgram:ht,setBlending:re,setMaterial:te,setFlipSided:$,setCullFace:Z,setLineWidth:ge,setPolygonOffset:se,setScissorTest:xe,activeTexture:tt,bindTexture:Qe,unbindTexture:T,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Ue,texImage3D:ae,updateUBOMapping:Oe,uniformBlockBinding:Se,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:X,texSubImage3D:ie,compressedTexSubImage2D:K,compressedTexSubImage3D:Fe,scissor:Te,viewport:je,reset:ot}}function Lv(n,e,t,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):Na("canvas")}function x(T,M,k){let X=1;const ie=Qe(T);if((ie.width>k||ie.height>k)&&(X=k/Math.max(ie.width,ie.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const K=Math.floor(X*ie.width),Fe=Math.floor(X*ie.height);u===void 0&&(u=g(K,Fe));const fe=M?g(K,Fe):u;return fe.width=K,fe.height=Fe,fe.getContext("2d").drawImage(T,0,0,K,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Fe+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,M,k,X,ie=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=M;if(M===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),M===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){const Fe=ie?Ia:xt.getTransfer(X);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=Fe===Et?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(T,M){let k;return T?M===null||M===Cr||M===xs?k=n.DEPTH24_STENCIL8:M===gi?k=n.DEPTH32F_STENCIL8:M===gs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Cr||M===xs?k=n.DEPTH_COMPONENT24:M===gi?k=n.DEPTH_COMPONENT32F:M===gs&&(k=n.DEPTH_COMPONENT16),k}function E(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Vn&&T.minFilter!==mi?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function A(T){const M=T.target;M.removeEventListener("dispose",A),C(M),M.isVideoTexture&&h.delete(M)}function R(T){const M=T.target;M.removeEventListener("dispose",R),y(M)}function C(T){const M=i.get(T);if(M.__webglInit===void 0)return;const k=T.source,X=f.get(k);if(X){const ie=X[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(T),Object.keys(X).length===0&&f.delete(k)}i.remove(T)}function S(T){const M=i.get(T);n.deleteTexture(M.__webglTexture);const k=T.source,X=f.get(k);delete X[M.__cacheKey],s.memory.textures--}function y(T){const M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(M.__webglFramebuffer[X]))for(let ie=0;ie<M.__webglFramebuffer[X].length;ie++)n.deleteFramebuffer(M.__webglFramebuffer[X][ie]);else n.deleteFramebuffer(M.__webglFramebuffer[X]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[X])}else{if(Array.isArray(M.__webglFramebuffer))for(let X=0;X<M.__webglFramebuffer.length;X++)n.deleteFramebuffer(M.__webglFramebuffer[X]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let X=0;X<M.__webglColorRenderbuffer.length;X++)M.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[X]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const k=T.textures;for(let X=0,ie=k.length;X<ie;X++){const K=i.get(k[X]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),s.memory.textures--),i.remove(k[X])}i.remove(T)}let P=0;function N(){P=0}function G(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function j(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function V(T,M){const k=i.get(T);if(T.isVideoTexture&&xe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){const X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,T,M);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function q(T,M){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Y(k,T,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function J(T,M){const k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Y(k,T,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function W(T,M){const k=i.get(T);if(T.version>0&&k.__version!==T.version){ee(k,T,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}const ue={[_l]:n.REPEAT,[br]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},be={[Vn]:n.NEAREST,[u0]:n.NEAREST_MIPMAP_NEAREST,[ks]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},B={[m0]:n.NEVER,[M0]:n.ALWAYS,[g0]:n.LESS,[gd]:n.LEQUAL,[x0]:n.EQUAL,[y0]:n.GEQUAL,[_0]:n.GREATER,[v0]:n.NOTEQUAL};function Ge(T,M){if(M.type===gi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===mi||M.magFilter===cc||M.magFilter===ks||M.magFilter===Sr||M.minFilter===mi||M.minFilter===cc||M.minFilter===ks||M.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ue[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ue[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ue[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,be[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,be[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,B[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Vn||M.minFilter!==ks&&M.minFilter!==Sr||M.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function $e(T,M){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));const X=M.source;let ie=f.get(X);ie===void 0&&(ie={},f.set(X,ie));const K=j(M);if(K!==T.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,k=!0),ie[K].usedTimes++;const Fe=ie[T.__cacheKey];Fe!==void 0&&(ie[T.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(M)),T.__cacheKey=K,T.__webglTexture=ie[K].texture}return k}function lt(T,M,k){return Math.floor(Math.floor(T/k)/M)}function rt(T,M,k,X){const K=T.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,X,M.data);else{K.sort((ae,Te)=>ae.start-Te.start);let Fe=0;for(let ae=1;ae<K.length;ae++){const Te=K[Fe],je=K[ae],Oe=Te.start+Te.count,Se=lt(je.start,M.width,4),ot=lt(Te.start,M.width,4);je.start<=Oe+1&&Se===ot&&lt(je.start+je.count-1,M.width,4)===Se?Te.count=Math.max(Te.count,je.start+je.count-Te.start):(++Fe,K[Fe]=je)}K.length=Fe+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ae=0,Te=K.length;ae<Te;ae++){const je=K[ae],Oe=Math.floor(je.start/4),Se=Math.ceil(je.count/4),ot=Oe%M.width,U=Math.floor(Oe/M.width),he=Se,_e=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,ot,U,he,_e,k,X,M.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function Y(T,M,k){let X=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(X=n.TEXTURE_3D);const ie=$e(T,M),K=M.source;t.bindTexture(X,T.__webglTexture,n.TEXTURE0+k);const Fe=i.get(K);if(K.version!==Fe.__version||ie===!0){t.activeTexture(n.TEXTURE0+k);const fe=xt.getPrimaries(xt.workingColorSpace),Ie=M.colorSpace===$i?null:xt.getPrimaries(M.colorSpace),Ue=M.colorSpace===$i||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ae=x(M.image,!1,r.maxTextureSize);ae=tt(M,ae);const Te=o.convert(M.format,M.colorSpace),je=o.convert(M.type);let Oe=b(M.internalFormat,Te,je,M.colorSpace,M.isVideoTexture);Ge(X,M);let Se;const ot=M.mipmaps,U=M.isVideoTexture!==!0,he=Fe.__version===void 0||ie===!0,_e=K.dataReady,Le=E(M,ae);if(M.isDepthTexture)Oe=v(M.format===vs,M.type),he&&(U?t.texStorage2D(n.TEXTURE_2D,1,Oe,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Oe,ae.width,ae.height,0,Te,je,null));else if(M.isDataTexture)if(ot.length>0){U&&he&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,ot[0].width,ot[0].height);for(let ce=0,ne=ot.length;ce<ne;ce++)Se=ot[ce],U?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,je,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Oe,Se.width,Se.height,0,Te,je,Se.data);M.generateMipmaps=!1}else U?(he&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,ae.width,ae.height),_e&&rt(M,ae,Te,je)):t.texImage2D(n.TEXTURE_2D,0,Oe,ae.width,ae.height,0,Te,je,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Oe,ot[0].width,ot[0].height,ae.depth);for(let ce=0,ne=ot.length;ce<ne;ce++)if(Se=ot[ce],M.format!==oi)if(Te!==null)if(U){if(_e)if(M.layerUpdates.size>0){const Ne=cf(Se.width,Se.height,M.format,M.type);for(const nt of M.layerUpdates){const Ut=Se.data.subarray(nt*Ne/Se.data.BYTES_PER_ELEMENT,(nt+1)*Ne/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,nt,Se.width,Se.height,1,Te,Ut)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Te,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Oe,Se.width,Se.height,ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Se.width,Se.height,ae.depth,Te,je,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Oe,Se.width,Se.height,ae.depth,0,Te,je,Se.data)}else{U&&he&&t.texStorage2D(n.TEXTURE_2D,Le,Oe,ot[0].width,ot[0].height);for(let ce=0,ne=ot.length;ce<ne;ce++)Se=ot[ce],M.format!==oi?Te!==null?U?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Oe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Se.width,Se.height,Te,je,Se.data):t.texImage2D(n.TEXTURE_2D,ce,Oe,Se.width,Se.height,0,Te,je,Se.data)}else if(M.isDataArrayTexture)if(U){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,Oe,ae.width,ae.height,ae.depth),_e)if(M.layerUpdates.size>0){const ce=cf(ae.width,ae.height,M.format,M.type);for(const ne of M.layerUpdates){const Ne=ae.data.subarray(ne*ce/ae.data.BYTES_PER_ELEMENT,(ne+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,Te,je,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,je,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,ae.width,ae.height,ae.depth,0,Te,je,ae.data);else if(M.isData3DTexture)U?(he&&t.texStorage3D(n.TEXTURE_3D,Le,Oe,ae.width,ae.height,ae.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,je,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,ae.width,ae.height,ae.depth,0,Te,je,ae.data);else if(M.isFramebufferTexture){if(he)if(U)t.texStorage2D(n.TEXTURE_2D,Le,Oe,ae.width,ae.height);else{let ce=ae.width,ne=ae.height;for(let Ne=0;Ne<Le;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Oe,ce,ne,0,Te,je,null),ce>>=1,ne>>=1}}else if(ot.length>0){if(U&&he){const ce=Qe(ot[0]);t.texStorage2D(n.TEXTURE_2D,Le,Oe,ce.width,ce.height)}for(let ce=0,ne=ot.length;ce<ne;ce++)Se=ot[ce],U?_e&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Te,je,Se):t.texImage2D(n.TEXTURE_2D,ce,Oe,Te,je,Se);M.generateMipmaps=!1}else if(U){if(he){const ce=Qe(ae);t.texStorage2D(n.TEXTURE_2D,Le,Oe,ce.width,ce.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,je,ae)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Te,je,ae);m(M)&&d(X),Fe.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ee(T,M,k){if(M.image.length!==6)return;const X=$e(T,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const K=i.get(ie);if(ie.version!==K.__version||X===!0){t.activeTexture(n.TEXTURE0+k);const Fe=xt.getPrimaries(xt.workingColorSpace),fe=M.colorSpace===$i?null:xt.getPrimaries(M.colorSpace),Ie=M.colorSpace===$i||Fe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const Ue=M.isCompressedTexture||M.image[0].isCompressedTexture,ae=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let ne=0;ne<6;ne++)!Ue&&!ae?Te[ne]=x(M.image[ne],!0,r.maxCubemapSize):Te[ne]=ae?M.image[ne].image:M.image[ne],Te[ne]=tt(M,Te[ne]);const je=Te[0],Oe=o.convert(M.format,M.colorSpace),Se=o.convert(M.type),ot=b(M.internalFormat,Oe,Se,M.colorSpace),U=M.isVideoTexture!==!0,he=K.__version===void 0||X===!0,_e=ie.dataReady;let Le=E(M,je);Ge(n.TEXTURE_CUBE_MAP,M);let ce;if(Ue){U&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ot,je.width,je.height);for(let ne=0;ne<6;ne++){ce=Te[ne].mipmaps;for(let Ne=0;Ne<ce.length;Ne++){const nt=ce[Ne];M.format!==oi?Oe!==null?U?_e&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,nt.width,nt.height,Oe,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,ot,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,0,0,nt.width,nt.height,Oe,Se,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne,ot,nt.width,nt.height,0,Oe,Se,nt.data)}}}else{if(ce=M.mipmaps,U&&he){ce.length>0&&Le++;const ne=Qe(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,ot,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){U?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Te[ne].width,Te[ne].height,Oe,Se,Te[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ot,Te[ne].width,Te[ne].height,0,Oe,Se,Te[ne].data);for(let Ne=0;Ne<ce.length;Ne++){const Ut=ce[Ne].image[ne].image;U?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,Ut.width,Ut.height,Oe,Se,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,ot,Ut.width,Ut.height,0,Oe,Se,Ut.data)}}else{U?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Oe,Se,Te[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ot,Oe,Se,Te[ne]);for(let Ne=0;Ne<ce.length;Ne++){const nt=ce[Ne];U?_e&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,0,0,Oe,Se,nt.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ne+1,ot,Oe,Se,nt.image[ne])}}}m(M)&&d(n.TEXTURE_CUBE_MAP),K.__version=ie.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ae(T,M,k,X,ie,K){const Fe=o.convert(k.format,k.colorSpace),fe=o.convert(k.type),Ie=b(k.internalFormat,Fe,fe,k.colorSpace),Ue=i.get(M),ae=i.get(k);if(ae.__renderTarget=M,!Ue.__hasExternalTextures){const Te=Math.max(1,M.width>>K),je=Math.max(1,M.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,Ie,Te,je,M.depth,0,Fe,fe,null):t.texImage2D(ie,K,Ie,Te,je,0,Fe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),se(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,ie,ae.__webglTexture,0,ge(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,ie,ae.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(T,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){const X=M.depthTexture,ie=X&&X.isDepthTexture?X.type:null,K=v(M.stencilBuffer,ie),Fe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ge(M);se(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,K,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,T)}else{const X=M.textures;for(let ie=0;ie<X.length;ie++){const K=X[ie],Fe=o.convert(K.format,K.colorSpace),fe=o.convert(K.type),Ie=b(K.internalFormat,Fe,fe,K.colorSpace),Ue=ge(M);k&&se(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Ie,M.width,M.height):se(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Ie,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(M.depthTexture);X.__renderTarget=M,(!X.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const ie=X.__webglTexture,K=ge(M);if(M.depthTexture.format===_s)se(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(M.depthTexture.format===vs)se(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ht(T){const M=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const X=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),X){const ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,X.removeEventListener("dispose",ie)};X.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=X}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const X=T.texture.mipmaps;X&&X.length>0?Ce(M.__webglFramebuffer[0],T):Ce(M.__webglFramebuffer,T)}else if(k){M.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[X]),M.__webglDepthbuffer[X]===void 0)M.__webglDepthbuffer[X]=n.createRenderbuffer(),Ee(M.__webglDepthbuffer[X],T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else{const X=T.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Ee(M.__webglDepthbuffer,T,!1);else{const ie=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(T,M,k){const X=i.get(T);M!==void 0&&Ae(X.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ht(T)}function D(T){const M=T.texture,k=i.get(T),X=i.get(M);T.addEventListener("dispose",R);const ie=T.textures,K=T.isWebGLCubeRenderTarget===!0,Fe=ie.length>1;if(Fe||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=M.version,s.memory.textures++),K){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<M.mipmaps.length;Ie++)k.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else k.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)k.__webglFramebuffer[fe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let fe=0,Ie=ie.length;fe<Ie;fe++){const Ue=i.get(ie[fe]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&se(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Ie=ie[fe];k.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[fe]);const Ue=o.convert(Ie.format,Ie.colorSpace),ae=o.convert(Ie.type),Te=b(Ie.internalFormat,Ue,ae,Ie.colorSpace,T.isXRRenderTarget===!0),je=ge(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,k.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ie=0;Ie<M.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[fe][Ie],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else Ae(k.__webglFramebuffer[fe],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(M)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let fe=0,Ie=ie.length;fe<Ie;fe++){const Ue=ie[fe],ae=i.get(Ue);let Te=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,ae.__webglTexture),Ge(Te,Ue),Ae(k.__webglFramebuffer,T,Ue,n.COLOR_ATTACHMENT0+fe,Te,0),m(Ue)&&d(Te)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,X.__webglTexture),Ge(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let Ie=0;Ie<M.mipmaps.length;Ie++)Ae(k.__webglFramebuffer[Ie],T,M,n.COLOR_ATTACHMENT0,fe,Ie);else Ae(k.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,fe,0);m(M)&&d(fe),t.unbindTexture()}T.depthBuffer&&ht(T)}function re(T){const M=T.textures;for(let k=0,X=M.length;k<X;k++){const ie=M[k];if(m(ie)){const K=_(T),Fe=i.get(ie).__webglTexture;t.bindTexture(K,Fe),d(K),t.unbindTexture()}}}const te=[],$=[];function Z(T){if(T.samples>0){if(se(T)===!1){const M=T.textures,k=T.width,X=T.height;let ie=n.COLOR_BUFFER_BIT;const K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(T),fe=M.length>1;if(fe)for(let Ue=0;Ue<M.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const Ie=T.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ue=0;Ue<M.length;Ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const ae=i.get(M[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,k,X,0,0,k,X,ie,n.NEAREST),c===!0&&(te.length=0,$.length=0,te.push(n.COLOR_ATTACHMENT0+Ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(te.push(K),$.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ue=0;Ue<M.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ue]);const ae=i.get(M[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ge(T){return Math.min(r.maxSamples,T.samples)}function se(T){const M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xe(T){const M=s.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function tt(T,M){const k=T.colorSpace,X=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Eo&&k!==$i&&(xt.getTransfer(k)===Et?(X!==oi||ie!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Qe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=se}function Dv(n,e){function t(i,r=$i){let o;const s=xt.getTransfer(r);if(i===bi)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ud)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return n.BYTE;if(i===hd)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===Sh)return n.INT;if(i===Cr)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===dd)return n.ALPHA;if(i===pd)return n.RGB;if(i===oi)return n.RGBA;if(i===_s)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Th)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===md)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===ma||i===ga||i===xa||i===_a)if(s===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yl||i===Ml||i===bl||i===Sl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wl||i===El||i===Tl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===wl||i===El)return s===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Tl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Fl||i===Ol||i===kl||i===Bl||i===zl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Al)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Il)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return s===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Hl||i===Vl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Gl)return s===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Kl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Wl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Xl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ql)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Rd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hi({vertexShader:Iv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Ls(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fv extends Io{constructor(e,t){super();const i=this;let r=null,o=1,s=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Nv,d={},_=t.getContextAttributes();let b=null,v=null;const E=[],A=[],R=new de;let C=null;const S=new Bn;S.viewport=new At;const y=new Bn;y.viewport=new At;const P=[S,y],N=new n1;let G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Cc,E[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Cc,E[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=E[Y];return ee===void 0&&(ee=new Cc,E[Y]=ee),ee.getHandSpace()};function V(Y){const ee=A.indexOf(Y.inputSource);if(ee===-1)return;const Ae=E[ee];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,l||s),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",J);for(let Y=0;Y<E.length;Y++){const ee=A[Y];ee!==null&&(A[Y]=null,E[Y].disconnect(ee))}G=null,j=null,m.reset();for(const Y in d)delete d[Y];e.setRenderTarget(b),p=null,f=null,u=null,r=null,v=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",q),r.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ee=null,Ce=null;_.depth&&(Ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?vs:_s,Ee=_.stencil?xs:Cr);const ht={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:o};u=this.getBinding(),f=u.createProjectionLayer(ht),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Pr(f.textureWidth,f.textureHeight,{format:oi,type:bi,depthTexture:new Ad(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Pr(p.framebufferWidth,p.framebufferHeight,{format:oi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(a),rt.setContext(r),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let ee=0;ee<Y.removed.length;ee++){const Ae=Y.removed[ee],Ee=A.indexOf(Ae);Ee>=0&&(A[Ee]=null,E[Ee].disconnect(Ae))}for(let ee=0;ee<Y.added.length;ee++){const Ae=Y.added[ee];let Ee=A.indexOf(Ae);if(Ee===-1){for(let ht=0;ht<E.length;ht++)if(ht>=A.length){A.push(Ae),Ee=ht;break}else if(A[ht]===null){A[ht]=Ae,Ee=ht;break}if(Ee===-1)break}const Ce=E[Ee];Ce&&Ce.connect(Ae)}}const W=new I,ue=new I;function be(Y,ee,Ae){W.setFromMatrixPosition(ee.matrixWorld),ue.setFromMatrixPosition(Ae.matrixWorld);const Ee=W.distanceTo(ue),Ce=ee.projectionMatrix.elements,ht=Ae.projectionMatrix.elements,It=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),re=(Ce[9]+1)/Ce[5],te=(Ce[9]-1)/Ce[5],$=(Ce[8]-1)/Ce[0],Z=(ht[8]+1)/ht[0],ge=It*$,se=It*Z,xe=Ee/(-$+Z),tt=xe*-$;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(tt),Y.translateZ(xe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Qe=It+xe,T=D+xe,M=ge-tt,k=se+(Ee-tt),X=re*D/T*Qe,ie=te*D/T*Qe;Y.projectionMatrix.makePerspective(M,k,X,ie,Qe,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function B(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,Ae=Y.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),N.near=y.near=S.near=ee,N.far=y.far=S.far=Ae,(G!==N.near||j!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,j=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&3,y.layers.mask=N.layers.mask&5;const Ee=Y.parent,Ce=N.cameras;B(N,Ee);for(let ht=0;ht<Ce.length;ht++)B(Ce[ht],Ee);Ce.length===2?be(N,S,y):N.projectionMatrix.copy(S.projectionMatrix),Ge(Y,N,Ee)};function Ge(Y,ee,Ae){Ae===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ys*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return d[Y]};let $e=null;function lt(Y,ee){if(h=ee.getViewerPose(l||s),g=ee,h!==null){const Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ee=!1;Ae.length!==N.cameras.length&&(N.cameras.length=0,Ee=!0);for(let D=0;D<Ae.length;D++){const re=Ae[D];let te=null;if(p!==null)te=p.getViewport(re);else{const Z=u.getViewSubImage(f,re);te=Z.viewport,D===0&&(e.setRenderTargetTextures(v,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(v))}let $=P[D];$===void 0&&($=new Bn,$.layers.enable(D),$.viewport=new At,P[D]=$),$.matrix.fromArray(re.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(re.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(te.x,te.y,te.width,te.height),D===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ee===!0&&N.cameras.push($)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const D=u.getDepthInformation(Ae[0]);D&&D.isValid&&D.texture&&m.init(D,r.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<Ae.length;D++){const re=Ae[D].camera;if(re){let te=d[re];te||(te=new Rd,d[re]=te);const $=u.getCameraImage(re);te.sourceTexture=$}}}}for(let Ae=0;Ae<E.length;Ae++){const Ee=A[Ae],Ce=E[Ae];Ee!==null&&Ce!==void 0&&Ce.update(Ee,ee,l||s)}$e&&$e(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const rt=new zd;rt.setAnimationLoop(lt),this.setAnimationLoop=function(Y){$e=Y},this.dispose=function(){}}}const mr=new $n,Ov=new Rt;function kv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Sd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,b,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?o(m,d):d.isMeshToonMaterial?(o(m,d),u(m,d)):d.isMeshPhongMaterial?(o(m,d),h(m,d)):d.isMeshStandardMaterial?(o(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),x(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(s(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===En&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===En&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=e.get(d),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(mr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function s(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===En&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Bv(n,e,t,i){let r={},o={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){const v=b.program;i.uniformBlockBinding(_,v)}function l(_,b){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));const E=b.program;i.updateUBOMapping(_,E);const A=e.render.frame;o[_.id]!==A&&(f(_),o[_.id]=A)}function h(_){const b=u();_.__bindingPointIndex=b;const v=n.createBuffer(),E=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<a;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=r[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,R=v.length;A<R;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,y=C.length;S<y;S++){const P=C[S];if(p(P,A,S,E)===!0){const N=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let V=0;V<G.length;V++){const q=G[V],J=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,N+j,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,j),j+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,v,E){const A=_.value,R=b+"_"+v;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const C=E[R];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return E[R]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const b=_.uniforms;let v=0;const E=16;for(let R=0,C=b.length;R<C;R++){const S=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,P=S.length;y<P;y++){const N=S[y],G=Array.isArray(N.value)?N.value:[N.value];for(let j=0,V=G.length;j<V;j++){const q=G[j],J=x(q),W=v%E,ue=W%J.boundary,be=W+ue;v+=ue,be!==0&&E-be<J.storage&&(v+=E-be),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=J.storage}}}const A=v%E;return A>0&&(v+=E-A),_.__size=v,_.__cache={},this}function x(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function d(){for(const _ in r)n.deleteBuffer(r[_]);s=[],r={},o={}}return{bind:c,update:l,dispose:d}}class zv{constructor(e={}){const{canvas:t=k0(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const _=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Fn;let A=0,R=0,C=null,S=-1,y=null;const P=new At,N=new At;let G=null;const j=new ct(0);let V=0,q=t.width,J=t.height,W=1,ue=null,be=null;const B=new At(0,0,q,J),Ge=new At(0,0,q,J);let $e=!1;const lt=new Nh;let rt=!1,Y=!1;const ee=new Rt,Ae=new I,Ee=new At,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function It(){return C===null?W:1}let D=i;function re(w,F){return t.getContext(w,F)}try{const w={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ce,!1),D===null){const F="webgl2";if(D=re(F,w),D===null)throw re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let te,$,Z,ge,se,xe,tt,Qe,T,M,k,X,ie,K,Fe,fe,Ie,Ue,ae,Te,je,Oe,Se,ot;function U(){te=new Jx(D),te.init(),Oe=new Dv(D,te),$=new Vx(D,te,e,Oe),Z=new Pv(D,te),$.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),ge=new Qx(D),se=new xv,xe=new Lv(D,te,Z,se,$,Oe,ge),tt=new Xx(v),Qe=new jx(v),T=new o1(D),Se=new Gx(D,T),M=new Zx(D,T,ge,Se),k=new t_(D,M,T,ge),ae=new e_(D,$,xe),fe=new Wx(se),X=new gv(v,tt,Qe,te,$,Se,fe),ie=new kv(v,se),K=new vv,Fe=new Ev(te),Ue=new zx(v,tt,Qe,Z,k,p,c),Ie=new Rv(v,k,$),ot=new Bv(D,ge,$,Z),Te=new Hx(D,te,ge),je=new $x(D,te,ge),ge.programs=X.programs,v.capabilities=$,v.extensions=te,v.properties=se,v.renderLists=K,v.shadowMap=Ie,v.state=Z,v.info=ge}U();const he=new Fv(v,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,J,!1))},this.getSize=function(w){return w.set(q,J)},this.setSize=function(w,F,z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,J=F,t.width=Math.floor(w*W),t.height=Math.floor(F*W),z===!0&&(t.style.width=w+"px",t.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(q*W,J*W).floor()},this.setDrawingBufferSize=function(w,F,z){q=w,J=F,W=z,t.width=Math.floor(w*z),t.height=Math.floor(F*z),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(B)},this.setViewport=function(w,F,z,H){w.isVector4?B.set(w.x,w.y,w.z,w.w):B.set(w,F,z,H),Z.viewport(P.copy(B).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,F,z,H){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,F,z,H),Z.scissor(N.copy(Ge).multiplyScalar(W).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){Z.setScissorTest($e=w)},this.setOpaqueSort=function(w){ue=w},this.setTransparentSort=function(w){be=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,z=!0){let H=0;if(w){let O=!1;if(C!==null){const le=C.texture.format;O=le===Ch||le===Rh||le===Ah}if(O){const le=C.texture.type,we=le===bi||le===Cr||le===gs||le===xs||le===wh||le===Eh,De=Ue.getClearColor(),Pe=Ue.getClearAlpha(),Ye=De.r,Je=De.g,qe=De.b;we?(g[0]=Ye,g[1]=Je,g[2]=qe,g[3]=Pe,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ye,x[1]=Je,x[2]=qe,x[3]=Pe,D.clearBufferiv(D.COLOR,0,x))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT),z&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ue.dispose(),K.dispose(),Fe.dispose(),se.dispose(),tt.dispose(),Qe.dispose(),k.dispose(),Se.dispose(),ot.dispose(),X.dispose(),he.dispose(),he.removeEventListener("sessionstart",hi),he.removeEventListener("sessionend",mu),cr.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ge.autoReset,F=Ie.enabled,z=Ie.autoUpdate,H=Ie.needsUpdate,O=Ie.type;U(),ge.autoReset=w,Ie.enabled=F,Ie.autoUpdate=z,Ie.needsUpdate=H,Ie.type=O}function ce(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ne(w){const F=w.target;F.removeEventListener("dispose",ne),Ne(F)}function Ne(w){nt(w),se.remove(w)}function nt(w){const F=se.get(w).programs;F!==void 0&&(F.forEach(function(z){X.releaseProgram(z)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,z,H,O,le){F===null&&(F=Ce);const we=O.isMesh&&O.matrixWorld.determinant()<0,De=vp(w,F,z,H,O);Z.setMaterial(H,we);let Pe=z.index,Ye=1;if(H.wireframe===!0){if(Pe=M.getWireframeAttribute(z),Pe===void 0)return;Ye=2}const Je=z.drawRange,qe=z.attributes.position;let ft=Je.start*Ye,wt=(Je.start+Je.count)*Ye;le!==null&&(ft=Math.max(ft,le.start*Ye),wt=Math.min(wt,(le.start+le.count)*Ye)),Pe!==null?(ft=Math.max(ft,0),wt=Math.min(wt,Pe.count)):qe!=null&&(ft=Math.max(ft,0),wt=Math.min(wt,qe.count));const Vt=wt-ft;if(Vt<0||Vt===1/0)return;Se.setup(O,H,De,z,Pe);let Bt,Ct=Te;if(Pe!==null&&(Bt=T.get(Pe),Ct=je,Ct.setIndex(Bt)),O.isMesh)H.wireframe===!0?(Z.setLineWidth(H.wireframeLinewidth*It()),Ct.setMode(D.LINES)):Ct.setMode(D.TRIANGLES);else if(O.isLine){let Ke=H.linewidth;Ke===void 0&&(Ke=1),Z.setLineWidth(Ke*It()),O.isLineSegments?Ct.setMode(D.LINES):O.isLineLoop?Ct.setMode(D.LINE_LOOP):Ct.setMode(D.LINE_STRIP)}else O.isPoints?Ct.setMode(D.POINTS):O.isSprite&&Ct.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ke=O._multiDrawStarts,zt=O._multiDrawCounts,gt=O._multiDrawCount,Dn=Pe?T.get(Pe).bytesPerElement:1,zr=se.get(H).currentProgram.getUniforms();for(let In=0;In<gt;In++)zr.setValue(D,"_gl_DrawID",In),Ct.render(Ke[In]/Dn,zt[In])}else if(O.isInstancedMesh)Ct.renderInstances(ft,Vt,O.count);else if(z.isInstancedBufferGeometry){const Ke=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,zt=Math.min(z.instanceCount,Ke);Ct.renderInstances(ft,Vt,zt)}else Ct.render(ft,Vt)};function Ut(w,F,z){w.transparent===!0&&w.side===di&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,Os(w,F,z),w.side=Gi,w.needsUpdate=!0,Os(w,F,z),w.side=di):Os(w,F,z)}this.compile=function(w,F,z=null){z===null&&(z=w),d=Fe.get(z),d.init(F),b.push(d),z.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),w!==z&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const H=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const le=O.material;if(le)if(Array.isArray(le))for(let we=0;we<le.length;we++){const De=le[we];Ut(De,z,O),H.add(De)}else Ut(le,z,O),H.add(le)}),d=b.pop(),H},this.compileAsync=function(w,F,z=null){const H=this.compile(w,F,z);return new Promise(O=>{function le(){if(H.forEach(function(we){se.get(we).currentProgram.isReady()&&H.delete(we)}),H.size===0){O(w);return}setTimeout(le,10)}te.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Mt=null;function Ei(w){Mt&&Mt(w)}function hi(){cr.stop()}function mu(){cr.start()}const cr=new zd;cr.setAnimationLoop(Ei),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(w){Mt=w,he.setAnimationLoop(w),w===null?cr.stop():cr.start()},he.addEventListener("sessionstart",hi),he.addEventListener("sessionend",mu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,F,C),d=Fe.get(w,b.length),d.init(F),b.push(d),ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),lt.setFromProjectionMatrix(ee,xi,F.reversedDepth),Y=this.localClippingEnabled,rt=fe.init(this.clippingPlanes,Y),m=K.get(w,_.length),m.init(),_.push(m),he.enabled===!0&&he.isPresenting===!0){const le=v.xr.getDepthSensingMesh();le!==null&&sc(le,F,-1/0,v.sortObjects)}sc(w,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,be),ht=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ht&&Ue.addToRenderList(m,w),this.info.render.frame++,rt===!0&&fe.beginShadows();const z=d.state.shadowsArray;Ie.render(z,w,F),rt===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(d.setupLights(),F.isArrayCamera){const le=F.cameras;if(O.length>0)for(let we=0,De=le.length;we<De;we++){const Pe=le[we];xu(H,O,w,Pe)}ht&&Ue.render(w);for(let we=0,De=le.length;we<De;we++){const Pe=le[we];gu(m,w,Pe,Pe.viewport)}}else O.length>0&&xu(H,O,w,F),ht&&Ue.render(w),gu(m,w,F);C!==null&&R===0&&(xe.updateMultisampleRenderTarget(C),xe.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,F),Se.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],rt===!0&&fe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function sc(w,F,z,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||lt.intersectsSprite(w)){H&&Ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ee);const we=k.update(w),De=w.material;De.visible&&m.push(w,we,De,z,Ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||lt.intersectsObject(w))){const we=k.update(w),De=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ee.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ee.copy(we.boundingSphere.center)),Ee.applyMatrix4(w.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){const Pe=we.groups;for(let Ye=0,Je=Pe.length;Ye<Je;Ye++){const qe=Pe[Ye],ft=De[qe.materialIndex];ft&&ft.visible&&m.push(w,we,ft,z,Ee.z,qe)}}else De.visible&&m.push(w,we,De,z,Ee.z,null)}}const le=w.children;for(let we=0,De=le.length;we<De;we++)sc(le[we],F,z,H)}function gu(w,F,z,H){const O=w.opaque,le=w.transmissive,we=w.transparent;d.setupLightsView(z),rt===!0&&fe.setGlobalState(v.clippingPlanes,z),H&&Z.viewport(P.copy(H)),O.length>0&&Fs(O,F,z),le.length>0&&Fs(le,F,z),we.length>0&&Fs(we,F,z),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function xu(w,F,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new Pr(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Rs:bi,minFilter:Sr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const le=d.state.transmissionRenderTarget[H.id],we=H.viewport||P;le.setSize(we.z*v.transmissionResolutionScale,we.w*v.transmissionResolutionScale);const De=v.getRenderTarget(),Pe=v.getActiveCubeFace(),Ye=v.getActiveMipmapLevel();v.setRenderTarget(le),v.getClearColor(j),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),ht&&Ue.render(z);const Je=v.toneMapping;v.toneMapping=ir;const qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),rt===!0&&fe.setGlobalState(v.clippingPlanes,H),Fs(w,z,H),xe.updateMultisampleRenderTarget(le),xe.updateRenderTargetMipmap(le),te.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let wt=0,Vt=F.length;wt<Vt;wt++){const Bt=F[wt],Ct=Bt.object,Ke=Bt.geometry,zt=Bt.material,gt=Bt.group;if(zt.side===di&&Ct.layers.test(H.layers)){const Dn=zt.side;zt.side=En,zt.needsUpdate=!0,_u(Ct,z,H,Ke,zt,gt),zt.side=Dn,zt.needsUpdate=!0,ft=!0}}ft===!0&&(xe.updateMultisampleRenderTarget(le),xe.updateRenderTargetMipmap(le))}v.setRenderTarget(De,Pe,Ye),v.setClearColor(j,V),qe!==void 0&&(H.viewport=qe),v.toneMapping=Je}function Fs(w,F,z){const H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=w.length;O<le;O++){const we=w[O],De=we.object,Pe=we.geometry,Ye=we.group;let Je=we.material;Je.allowOverride===!0&&H!==null&&(Je=H),De.layers.test(z.layers)&&_u(De,F,z,Pe,Je,Ye)}}function _u(w,F,z,H,O,le){w.onBeforeRender(v,F,z,H,O,le),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(v,F,z,H,w,le),O.transparent===!0&&O.side===di&&O.forceSinglePass===!1?(O.side=En,O.needsUpdate=!0,v.renderBufferDirect(z,F,H,O,w,le),O.side=Gi,O.needsUpdate=!0,v.renderBufferDirect(z,F,H,O,w,le),O.side=di):v.renderBufferDirect(z,F,H,O,w,le),w.onAfterRender(v,F,z,H,O,le)}function Os(w,F,z){F.isScene!==!0&&(F=Ce);const H=se.get(w),O=d.state.lights,le=d.state.shadowsArray,we=O.state.version,De=X.getParameters(w,O.state,le,F,z),Pe=X.getProgramCacheKey(De);let Ye=H.programs;H.environment=w.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(w.isMeshStandardMaterial?Qe:tt).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ye===void 0&&(w.addEventListener("dispose",ne),Ye=new Map,H.programs=Ye);let Je=Ye.get(Pe);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===we)return yu(w,De),Je}else De.uniforms=X.getUniforms(w),w.onBeforeCompile(De,v),Je=X.acquireProgram(De,Pe),Ye.set(Pe,Je),H.uniforms=De.uniforms;const qe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=fe.uniform),yu(w,De),H.needsLights=Mp(w),H.lightsStateVersion=we,H.needsLights&&(qe.ambientLightColor.value=O.state.ambient,qe.lightProbe.value=O.state.probe,qe.directionalLights.value=O.state.directional,qe.directionalLightShadows.value=O.state.directionalShadow,qe.spotLights.value=O.state.spot,qe.spotLightShadows.value=O.state.spotShadow,qe.rectAreaLights.value=O.state.rectArea,qe.ltc_1.value=O.state.rectAreaLTC1,qe.ltc_2.value=O.state.rectAreaLTC2,qe.pointLights.value=O.state.point,qe.pointLightShadows.value=O.state.pointShadow,qe.hemisphereLights.value=O.state.hemi,qe.directionalShadowMap.value=O.state.directionalShadowMap,qe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,qe.spotShadowMap.value=O.state.spotShadowMap,qe.spotLightMatrix.value=O.state.spotLightMatrix,qe.spotLightMap.value=O.state.spotLightMap,qe.pointShadowMap.value=O.state.pointShadowMap,qe.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Je,H.uniformsList=null,Je}function vu(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=va.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function yu(w,F){const z=se.get(w);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function vp(w,F,z,H,O){F.isScene!==!0&&(F=Ce),xe.resetTextureUnits();const le=F.fog,we=H.isMeshStandardMaterial?F.environment:null,De=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Eo,Pe=(H.isMeshStandardMaterial?Qe:tt).get(H.envMap||we),Ye=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Je=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qe=!!z.morphAttributes.position,ft=!!z.morphAttributes.normal,wt=!!z.morphAttributes.color;let Vt=ir;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Vt=v.toneMapping);const Bt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ct=Bt!==void 0?Bt.length:0,Ke=se.get(H),zt=d.state.lights;if(rt===!0&&(Y===!0||w!==y)){const _n=w===y&&H.id===S;fe.setState(H,w,_n)}let gt=!1;H.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==zt.state.version||Ke.outputColorSpace!==De||O.isBatchedMesh&&Ke.batching===!1||!O.isBatchedMesh&&Ke.batching===!0||O.isBatchedMesh&&Ke.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ke.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ke.instancing===!1||!O.isInstancedMesh&&Ke.instancing===!0||O.isSkinnedMesh&&Ke.skinning===!1||!O.isSkinnedMesh&&Ke.skinning===!0||O.isInstancedMesh&&Ke.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ke.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ke.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ke.instancingMorph===!1&&O.morphTexture!==null||Ke.envMap!==Pe||H.fog===!0&&Ke.fog!==le||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==fe.numPlanes||Ke.numIntersection!==fe.numIntersection)||Ke.vertexAlphas!==Ye||Ke.vertexTangents!==Je||Ke.morphTargets!==qe||Ke.morphNormals!==ft||Ke.morphColors!==wt||Ke.toneMapping!==Vt||Ke.morphTargetsCount!==Ct)&&(gt=!0):(gt=!0,Ke.__version=H.version);let Dn=Ke.currentProgram;gt===!0&&(Dn=Os(H,F,O));let zr=!1,In=!1,Go=!1;const Gt=Dn.getUniforms(),Xn=Ke.uniforms;if(Z.useProgram(Dn.program)&&(zr=!0,In=!0,Go=!0),H.id!==S&&(S=H.id,In=!0),zr||y!==w){Z.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Gt.setValue(D,"projectionMatrix",w.projectionMatrix),Gt.setValue(D,"viewMatrix",w.matrixWorldInverse);const An=Gt.map.cameraPosition;An!==void 0&&An.setValue(D,Ae.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&Gt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Gt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,In=!0,Go=!0)}if(O.isSkinnedMesh){Gt.setOptional(D,O,"bindMatrix"),Gt.setOptional(D,O,"bindMatrixInverse");const _n=O.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Gt.setValue(D,"boneTexture",_n.boneTexture,xe))}O.isBatchedMesh&&(Gt.setOptional(D,O,"batchingTexture"),Gt.setValue(D,"batchingTexture",O._matricesTexture,xe),Gt.setOptional(D,O,"batchingIdTexture"),Gt.setValue(D,"batchingIdTexture",O._indirectTexture,xe),Gt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Gt.setValue(D,"batchingColorTexture",O._colorsTexture,xe));const qn=z.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ae.update(O,z,Dn),(In||Ke.receiveShadow!==O.receiveShadow)&&(Ke.receiveShadow=O.receiveShadow,Gt.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Xn.envMap.value=Pe,Xn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Xn.envMapIntensity.value=F.environmentIntensity),In&&(Gt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ke.needsLights&&yp(Xn,Go),le&&H.fog===!0&&ie.refreshFogUniforms(Xn,le),ie.refreshMaterialUniforms(Xn,H,W,J,d.state.transmissionRenderTarget[w.id]),va.upload(D,vu(Ke),Xn,xe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(va.upload(D,vu(Ke),Xn,xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Gt.setValue(D,"center",O.center),Gt.setValue(D,"modelViewMatrix",O.modelViewMatrix),Gt.setValue(D,"normalMatrix",O.normalMatrix),Gt.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const _n=H.uniformsGroups;for(let An=0,ac=_n.length;An<ac;An++){const lr=_n[An];ot.update(lr,Dn),ot.bind(lr,Dn)}}return Dn}function yp(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Mp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,F,z){const H=se.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=F,se.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const z=se.get(w);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const bp=D.createFramebuffer();this.setRenderTarget=function(w,F=0,z=0){C=w,A=F,R=z;let H=!0,O=null,le=!1,we=!1;if(w){const Pe=se.get(w);if(Pe.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(Pe.__webglFramebuffer===void 0)xe.setupRenderTarget(w);else if(Pe.__hasExternalTextures)xe.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const qe=w.depthTexture;if(Pe.__boundDepthTexture!==qe){if(qe!==null&&se.has(qe)&&(w.width!==qe.image.width||w.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(w)}}const Ye=w.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(we=!0);const Je=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?O=Je[F][z]:O=Je[F],le=!0):w.samples>0&&xe.useMultisampledRTT(w)===!1?O=se.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?O=Je[z]:O=Je,P.copy(w.viewport),N.copy(w.scissor),G=w.scissorTest}else P.copy(B).multiplyScalar(W).floor(),N.copy(Ge).multiplyScalar(W).floor(),G=$e;if(z!==0&&(O=bp),Z.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&Z.drawBuffers(w,O),Z.viewport(P),Z.scissor(N),Z.setScissorTest(G),le){const Pe=se.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,z)}else if(we){const Pe=F;for(let Ye=0;Ye<w.textures.length;Ye++){const Je=se.get(w.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,Je.__webglTexture,z,Pe)}}else if(w!==null&&z!==0){const Pe=se.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,F,z,H,O,le,we,De=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){Z.bindFramebuffer(D.FRAMEBUFFER,Pe);try{const Ye=w.textures[De],Je=Ye.format,qe=Ye.type;if(!$.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&z>=0&&z<=w.height-O&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(F,z,H,O,Oe.convert(Je),Oe.convert(qe),le))}finally{const Ye=C!==null?se.get(C).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(w,F,z,H,O,le,we,De=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(F>=0&&F<=w.width-H&&z>=0&&z<=w.height-O){Z.bindFramebuffer(D.FRAMEBUFFER,Pe);const Ye=w.textures[De],Je=Ye.format,qe=Ye.type;if(!$.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(F,z,H,O,Oe.convert(Je),Oe.convert(qe),0);const wt=C!==null?se.get(C).__webglFramebuffer:null;Z.bindFramebuffer(D.FRAMEBUFFER,wt);const Vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await B0(D,Vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(ft),D.deleteSync(Vt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,z=0){const H=Math.pow(2,-z),O=Math.floor(w.image.width*H),le=Math.floor(w.image.height*H),we=F!==null?F.x:0,De=F!==null?F.y:0;xe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,we,De,O,le),Z.unbindTexture()};const Sp=D.createFramebuffer(),wp=D.createFramebuffer();this.copyTextureToTexture=function(w,F,z=null,H=null,O=0,le=null){le===null&&(O!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let we,De,Pe,Ye,Je,qe,ft,wt,Vt;const Bt=w.isCompressedTexture?w.mipmaps[le]:w.image;if(z!==null)we=z.max.x-z.min.x,De=z.max.y-z.min.y,Pe=z.isBox3?z.max.z-z.min.z:1,Ye=z.min.x,Je=z.min.y,qe=z.isBox3?z.min.z:0;else{const qn=Math.pow(2,-O);we=Math.floor(Bt.width*qn),De=Math.floor(Bt.height*qn),w.isDataArrayTexture?Pe=Bt.depth:w.isData3DTexture?Pe=Math.floor(Bt.depth*qn):Pe=1,Ye=0,Je=0,qe=0}H!==null?(ft=H.x,wt=H.y,Vt=H.z):(ft=0,wt=0,Vt=0);const Ct=Oe.convert(F.format),Ke=Oe.convert(F.type);let zt;F.isData3DTexture?(xe.setTexture3D(F,0),zt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(xe.setTexture2DArray(F,0),zt=D.TEXTURE_2D_ARRAY):(xe.setTexture2D(F,0),zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const gt=D.getParameter(D.UNPACK_ROW_LENGTH),Dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),zr=D.getParameter(D.UNPACK_SKIP_PIXELS),In=D.getParameter(D.UNPACK_SKIP_ROWS),Go=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,Je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qe);const Gt=w.isDataArrayTexture||w.isData3DTexture,Xn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const qn=se.get(w),_n=se.get(F),An=se.get(qn.__renderTarget),ac=se.get(_n.__renderTarget);Z.bindFramebuffer(D.READ_FRAMEBUFFER,An.__webglFramebuffer),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let lr=0;lr<Pe;lr++)Gt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(w).__webglTexture,O,qe+lr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,se.get(F).__webglTexture,le,Vt+lr)),D.blitFramebuffer(Ye,Je,we,De,ft,wt,we,De,D.DEPTH_BUFFER_BIT,D.NEAREST);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||se.has(w)){const qn=se.get(w),_n=se.get(F);Z.bindFramebuffer(D.READ_FRAMEBUFFER,Sp),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,wp);for(let An=0;An<Pe;An++)Gt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qn.__webglTexture,O,qe+An):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qn.__webglTexture,O),Xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_n.__webglTexture,le,Vt+An):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_n.__webglTexture,le),O!==0?D.blitFramebuffer(Ye,Je,we,De,ft,wt,we,De,D.COLOR_BUFFER_BIT,D.NEAREST):Xn?D.copyTexSubImage3D(zt,le,ft,wt,Vt+An,Ye,Je,we,De):D.copyTexSubImage2D(zt,le,ft,wt,Ye,Je,we,De);Z.bindFramebuffer(D.READ_FRAMEBUFFER,null),Z.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Xn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(zt,le,ft,wt,Vt,we,De,Pe,Ct,Ke,Bt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,le,ft,wt,Vt,we,De,Pe,Ct,Bt.data):D.texSubImage3D(zt,le,ft,wt,Vt,we,De,Pe,Ct,Ke,Bt):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,ft,wt,we,De,Ct,Ke,Bt.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,ft,wt,Bt.width,Bt.height,Ct,Bt.data):D.texSubImage2D(D.TEXTURE_2D,le,ft,wt,we,De,Ct,Ke,Bt);D.pixelStorei(D.UNPACK_ROW_LENGTH,gt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,zr),D.pixelStorei(D.UNPACK_SKIP_ROWS,In),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Go),le===0&&F.generateMipmaps&&D.generateMipmap(zt),Z.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&xe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?xe.setTextureCube(w,0):w.isData3DTexture?xe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?xe.setTexture2DArray(w,0):xe.setTexture2D(w,0),Z.unbindTexture()},this.resetState=function(){A=0,R=0,C=null,Z.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const vo=32,Es=60,Xh=9,wr=20,Gv=19,Ql=17.6,Hv=wr*2+Xh,Xd=n=>n%2===0?"two":"one";function kr(n){if(!n.service)return;const e=Xd(n.service-1),t=e==="one"?-1:1,i=n.serviceTime,r=i<wr?-1:1,o=Be((r<0?wr-i:i-wr-Xh)/wr,0,1),s=Gv+r*t*271*o*o;return{path:e,z:s,sign:t,docked:o===0,holding:Math.abs(s-it)<Ql+6||(it-s)*t>0&&(it-s)*t<Ql+102}}const qh=n=>n.phase==="arrival"||n.phase==="departure"||n.phase==="runround",sr=n=>qh(n)&&!!n.service,Fa=n=>{const e=kr(n);return e?e.holding:n.phase==="arrival"?We(n.tail+yt/2,"main").z>it-5.5:n.job!=="roundtrip"?!1:n.phase==="runround"?n.electric>-18:n.phase==="departure"&&(n.exchangeDone?We(n.car-yt/2,"relief").z<it+5.5:We(n.electric+zi/2,"relief").z>it-5.5)},eh=[10,6,5];function xn(n,e=!1){if(e?!Fa(n)||n.warning<2.8:!n.heldRoad||n.timer<2.8)return!1;const t=e?0:-18,i=e?bn:-18;return n.traffic.every((r,o)=>r<t-4.8-eh[o]/2||r>i+4.8+eh[o]/2)}function Vv(n){if(n.service){const i=kr(n),r=(it-i.z)*i.sign-Ql;(r>9||r<0||xn(n,!0))&&(n.serviceTime+=en),n.serviceTime>=Hv&&(n.service=0,n.serviceTime=0)}else!qh(n)&&n.elapsed>=n.booked&&n.phase!=="done"&&(n.service=1+Math.round((n.booked-vo)/Es),n.booked+=Es);const e=Fa(n);n.warning=e?n.warning+en:0;const t=[7.2,-8.5,7.2];for(let i=0;i<3;i++){const r=t[i],o=n.traffic[i],s=Math.sign(r),a=o+s*eh[i]/2,c=i!==1&&n.traffic[i===0?2:0]-o>0&&n.traffic[i===0?2:0]-o<10,l=u=>{const f=(u-a)*s;return f>5.8&&f<7};if(c||e&&l(s>0?-18:bn)||n.heldRoad&&l(-18))continue;const h=o+r*en;n.traffic[i]=h>96?-102:h<-104?89:h}}const Kh=-78,th=125,ya=245,qd=-225,fo=(yt+zi)/2,Oa=n=>n.phase==="runround"?"loop":(n.phase==="departure"||n.phase==="dispatch"||n.phase==="done")&&n.job!=="inbound"&&(n.job==="roundtrip"||!n.exchangeDone)?"relief":"main",Kd=n=>n.job==="roundtrip"||(n.job==="inbound"?n.phase==="request"||n.phase==="arrival":n.phase==="departure"&&!sr(n)),Wv=n=>n.phase==="runround"||n.phase==="departure"&&(n.job==="roundtrip"?n.exchangeDone:!n.exchangeDone);function Xv(n){const e=ol(Kh),t=ol(th),i=Be((n.timer-2)/31,0,1);if(n.electric>42&&n.electric<50&&!xn(n,!0)){n.timer-=en;return}n.electric=e+(t-e)*i*i*(3-2*i),n.timer>=36&&(n.phase="departure",n.timer=0,n.electric=th)}const Hc=n=>n.job==="shed"&&n.phase==="approach",If=n=>n.job==="shed"&&n.phase==="withdraw",Uf=n=>n.phase==="clearLoop"||n.phase==="shove"||n.phase==="spot"&&n.heldRoad,qv=n=>pt(n)&&n.phase==="draw"||mt(n)&&n.phase==="withdraw",Kv=n=>n.phase==="assemble"||n.phase==="stow"||pt(n)&&n.phase==="approach",Nf=(n,e)=>n.phase==="runround"&&!sr(n)&&n.timer>=1.7&&n.electric+or+zi/2<=e,Yd=[{code:"D",at:-67,route:!1,direction:1,offset:ri(.32),clear:n=>Hc(n)&&vt(n).high<=-67},{code:"J3",at:Jt-4,route:!1,direction:1,offset:ri(.3,.36),clear:n=>Nf(n,Jt-4)||(Hc(n)||Uf(n)||Kv(n))&&vt(n).high<=Jt-4},{code:"J",at:-3.9,route:!1,direction:1,offset:ri(.3,.36),clear:n=>Nf(n,-3.9)||(Hc(n)||Uf(n))&&vt(n).high<=-3.9},{code:"T4",at:bu,route:!1,direction:-1,offset:rs,clear:n=>(If(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&vt(n).low>=bu},{code:"T3",at:os,route:"three",direction:-1,offset:rs+.055,clear:n=>qv(n)&&vt(n).low>=os||(n.phase==="arrival"||n.phase==="departure"&&n.job!=="roundtrip")&&n.exchangeDone&&n.electric-zi/2>=os},{code:"W",at:La,route:!0,direction:-1,offset:ri(.3,.45),clear:n=>mt(n)&&n.phase==="draw"&&vt(n).low>=La},{code:"S",at:-67,route:!1,direction:-1,offset:rs,clear:n=>If(n)&&vt(n).low>=-67}];function Yv(n){const e=We(n.at,n.route,-n.direction*n.offset);return{...e,yaw:e.yaw+(n.direction>0?Math.PI:0)}}function $a(n="delivery"){const e=n==="collection"||n==="outbound",t=n==="inbound"||n==="roundtrip",i=n==="shed";return{job:n,returning:!1,service:0,serviceTime:0,booked:vo,warning:0,bays:0,s:n==="grain"?140:t?-49:i?zn:e?86.5:28,car:n==="grain"?rd:t?ya+fo:i?Np:e?rr:Rp,tail:t?ya+fo+yt:Ui,paired:t,tailBrake:n==="outbound",electric:t?ya:qd,millTime:0,violations:0,incident:"",overrun:null,exchangeDone:!1,electricCoupled:t,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flagControl:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!t,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function jv(n,e){const t={...$a(n),...e};if(e.booked===void 0&&t.elapsed>vo&&(t.booked=vo+Math.ceil((t.elapsed-vo)/Es)*Es),e.electricCoupled===void 0&&Oi(t)&&(t.exchangeDone=Zt(t)&&t.timer>=21,t.electricCoupled=pt(t)?t.phase==="request"||t.phase==="arrival"&&!t.exchangeDone:t.phase==="done"||t.exchangeDone,(Zt(t)||pt(t)&&t.phase==="request")&&(t.handbrake=!t.electricCoupled)),e.shedDoors===void 0&&_t(t)&&(t.phase!=="cold"||t.battery)&&(t.shedDoors=1),e.worksGate===void 0&&Si(t)){const i=vt(t).low<Rr+.5&&vt(t).high>Rr-.5;(t.heldRoad&&t.phase!=="protect"||i)&&(t.worksGate=1)}return t}const kt=n=>n.job==="oil",Lt=n=>n.job==="grain",li=n=>Ni(n)||Lt(n),Yh=n=>Lt(n)&&(n.phase==="hatch"||n.phase==="filling"||n.bays===2),jh=n=>vt(n).high<=an-4,Ff=2.75,Jh=.55,jd=16,Ma=11,Qa=n=>n===0?Ff:-Ff,ka=n=>Math.abs(n.car+Qa(n.bays)-Do)<=Jh;function Jd(n){const e=n.phase==="filling"?n.timer:0,t=(i,r)=>Be(Math.min(e-i,Ma-i-e)/r,0,1);return{lid:t(0,1),spout:t(1,1),flow:e>=2&&e<Ma-2,tonnes:jd*(n.bays+Be((e-2)/(Ma-4),0,1))}}const Ds=n=>Lt(n)?"H43":kt(n)?"T21":"B17",Zh=n=>Math.abs(n.car-Wn)<=fs,Zd=n=>kt(n)&&["pump","withdraw","transfer","done"].includes(n.phase),$h=n=>Lt(n)&&!Br(n)&&n.s>115||kt(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),Qh=18;function $d(n){const e=kt(n)?n.phase==="done"?Qh:n.phase==="transfer"?n.timer:0:0;return{time:e,hose:Be(Math.min((e-1.5)/1.5,(16.5-e)/1.5),0,1),tonnes:yh*Be((e-3)/12,0,1)}}const _t=n=>n.job==="shed",Oi=n=>pt(n)||Ni(n),Zt=qh,jn=n=>n.job==="roundtrip"&&n.returning,vi=n=>jn(n)&&n.phase==="departure",nh=31,ec=n=>vt(n).low>=La+1&&vt(n).high<=wn-5.5,Br=n=>pt(n)?["approach","draw","setting"].includes(n.phase):mt(n)&&(jn(n)?["assemble","stow","withdraw","bypass"]:["assemble","stow","withdraw","dispatch","departure","done"]).includes(n.phase),es=n=>mt(n)||pt(n)&&!Si(n),Si=n=>_t(n)?!1:mt(n)?!Br(n):["shove","protect","spot","mill","withdraw","processing","done"].includes(n.phase)||$h(n),Is=n=>Yh(n)&&Si(n)?"grain":Zd(n)?"oil":Br(n)?"three":Si(n),eu=n=>jn(n)&&["clearLoop","dispatch","runround","departure","done"].includes(n.phase)?"relief":Zt(n)||pt(n)&&n.phase==="request"||li(n)&&n.phase==="done"?"main":Is(n),ih=n=>n.paired?eu(n):!0,Gn=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,Jn=n=>n.phase==="fetch"?Math.abs(n.car+yt-n.tail)<1e-4:Qd(n),Jv=n=>Math.abs(n.tail-Ui)<=2.4,tu=n=>n.phase==="mill"&&Jv(n),tc=n=>jn(n)?n.car-yt/2>=os&&n.tail+yt/2+zi+or<=it-5.75:vt(n).low-(zi-Pn)>=os&&vt(n).high<=it-5.5-or,et=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,Ts=n=>Math.abs(n.s+Rn-n.car)<1e-4,Qd=n=>Math.abs(n.car+yt-mo)<1e-4,nu=n=>Math.abs(n.car-rr)<=fs,Ro=n=>!n.gateMotion&&(n.phase!=="request"||_t(n))&&(!_t(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["processing","bypass","runround","arrival","dispatch","departure","line","throw","filling","transfer","cold","shutdown","setting","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),nc=n=>n.car-yt/2>=32&&vt(n).high<=it-5.5,ep=n=>vt(n).low>=zn-9.17&&vt(n).high<=zn+9.9,ki=n=>mt(n)&&(n.phase==="draw"||n.phase==="neck")&&n.heldRoad,Ir=n=>n.heldRoad&&(ki(n)?vt(n).high<=wn-5.5:n.phase==="spot"&&vt(n).low>=wn+5.5&&vt(n).high<=hn-1),Ba=n=>vt(n).low>=Rr+.5,Us=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function Co(n,e=!1){return n.gateMotion?null:_t(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&ep(n)&&n.shedDoors===1?"closeShed":null:e&&n.phase==="returnGate"&&Ba(n)&&n.worksGate===0||n.phase==="protect"&&xn(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(ki(n)?Ir(n):Us(n)&&Ba(n))?"closeWorks":null}function Zv(n){const e=_t(n),t=e?"shedDoors":"worksGate",i=n.gateMotion;n[t]=Be(n[t]+i*en/(e?2.6:2.25),0,1),!(n[t]>0&&n[t]<1)&&(n.gateMotion=0,!(i>0)&&(e?(n.phase="done",n.timer=0):kt(n)?n.phase="line":pt(n)&&(n.phase="mill")))}const za=n=>mt(n)||pt(n)?Jt:0,iu=n=>vt(n).high<=za(n)-4&&vt(n).low>=-67,ru=n=>vt(n).low>=0&&vt(n).high<=wn-5.5,ou=n=>kt(n)?vt(n).high<=n.car-yt/2-10:_t(n)?ep(n):mt(n)?iu(n):vt(n).high<=n.car-yt/2-3;function Kt(n){switch(n.phase){case"clearI2":return an-7-kn(n);case"hatch":case"filling":return Do-Qa(n.bays)-Rn;case"stage":return Up;case"clearLoop":return 41;case"stow":return jn(n)?26-Rn:Mh-Rn;case"request":case"approach":return n.car-Rn;case"returnGate":return go+3;case"neck":case"draw":case"setting":if(ki(n)){const e=wn-8-kn(n);return n.phase==="neck"?Math.max(e,La+Pn/2+1):e}return Math.max(-59,za(n)-10-kn(n));case"protect":return mt(n)?go+3:wn-13-kn(n);case"shove":return wn-13-kn(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(kt(n)||n.paired)?go+4:Cp;case"assemble":return id;case"fetch":return n.tail-yt-Rn;case"mill":return Ui-yt-Rn;case"pump":return Wn-Rn;case"withdraw":return kt(n)?Wn-27:_t(n)?zn:mt(n)?Jt-13:87;default:return n.s}}function ba(n){return n.phase==="clearI2"?-1:n.phase==="clearLoop"?n.s>Kt(n)?-1:1:n.phase==="hatch"?n.s>Kt(n)+Jh?-1:1:_t(n)&&n.phase==="withdraw"?n.s<zn?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>Kt(n)+fs?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&mt(n)?-1:1}function jo(n){return n.phase==="clearLoop"&&ec(n)||n.phase==="clearI2"&&jh(n)||n.phase==="hatch"&&ka(n)||Ir(n)||Us(n)&&Ba(n)||n.phase==="stage"&&nc(n)||n.phase==="stow"&&tc(n)||n.phase==="draw"&&!n.heldRoad&&iu(n)||n.phase==="shove"&&ru(n)||n.phase==="spot"&&!n.heldRoad&&nu(n)||n.phase==="pump"&&Zh(n)||tu(n)||Gn(n)&&Jn(n)||n.phase==="withdraw"&&ou(n)}function Of(n){if(!et(n)||n.parked||!n.running||n.air<1||n.gateMotion||_t(n)&&n.shedDoors<1||n.overrun)return!1;if(n.phase==="hatch"&&ka(n))n.phase="filling",n.timer=0,ai(n);else if(n.phase==="request"&&pt(n)||n.phase==="dispatch"){if(n.phase==="dispatch"&&jn(n)){if(!ec(n))return!1;n.phase="runround",n.electric=ol(Kh)}else n.phase=n.phase==="dispatch"?"departure":"arrival";n.timer=0}else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&(xn(n)&&n.worksGate===1||!n.heldRoad&&!n.worksGate&&vt(n).high<=wn-5.5))n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&iu(n))n.phase="setting",n.timer=0;else return!1;return!0}function tp(n){return!et(n)||!Ro(n)?!1:(n.dir*=-1,!0)}function su(n,e){var t;return!Ro(n)||e>0&&((t=n.overrun)==null?void 0:t.direction)===n.dir?!1:(n.power=Be(Math.round(e),0,5),n.power&&(n.brake=0),!0)}function ai(n,e=1){var t;n.brake=((t=n.overrun)==null?void 0:t.direction)===n.dir?1:Be(e,0,1),n.brake&&(n.power=0)}function $v(n,e=!1){if(!et(n)||n.gateMotion||n.overrun)return!1;const t=Co(n,e),i=Bi(n);if(i)i==="secure"&&(n.handbrake=!0),i==="split"&&(n.electricCoupled=!1),i==="couple"&&(n.electricCoupled=!0),i==="release"&&(n.handbrake=!1),(i==="release"||i==="split")&&(n.exchangeDone=!0,n.timer=21);else if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(Ir(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="clearI2"&&jh(n)||n.phase==="line"&&kt(n)&&!n.heldRoad&&n.car+yt/2<hn)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&Ts(n))n.coupled?(n.handbrake=!1,n.phase=Lt(n)?"clearI2":_t(n)?"stage":Ni(n)?"fetch":mt(n)?"returnGate":"draw"):n.coupled=!0;else if(tu(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&Jn(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&ru(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&nc(n)||n.phase==="stow"&&tc(n)||n.phase==="spot"&&nu(n)&&!kt(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&Zh(n)||n.phase==="assemble"&&Qd(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function rh(n){const e=Math.abs(n.s-Kt(n));return Gn(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:Be(3+(e-6)*.61,3,Mu):Ro(n)?n.phase==="withdraw"&&!mt(n)&&!_t(n)?6:Be(2.5+(e-4)*.55,2.5,Mu):0}function np(n,e=!1){const t=n.coupled?n.paired?2:1:0;return e?1.9+.58*t:1.35+.43*t}const ip=n=>n.coupled?n.paired||n.bays>0?1.02:1.34:1.65;function Qv(n){const e=n.brake*n.air-n.pressure,t=en/np(n,e<0);n.pressure+=Be(e,-t,t)}function oh(n){const e=Math.abs(n.v),t=ip(n),i=n.pressure,r=np(n),o=Math.min((1-i)*r,Math.sqrt((i*r)**2+2*r*e/t)-i*r),s=Math.max(0,e-t*(i*o+.5*o*o/r));return e*o-t*(i*o*o/2+o**3/(6*r))+s**2/(2*t)}function e2(n){return n.gateMotion||_t(n)&&!n.shedDoors||!et(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")?!1:(ai(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function t2(n){if(!n.parked||!et(n)||!_t(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=0);else return!1;return!0}function Po(n){if(n.overrun||n.joined&&n.coupled)return null;if(n.phase==="approach"&&!n.coupled)return{name:Ds(n),gap:Kt(n)-n.s};if(n.phase==="clearLoop")return{name:"Track 4",gap:ec(n)?0:Math.abs(Kt(n)-n.s)};if(n.phase==="withdraw"&&!n.coupled)return{name:_t(n)?"Shed":mt(n)?"J3":kt(n)?"L":"W",gap:ou(n)?0:Math.abs(Kt(n)-n.s)};if(!n.coupled)return null;const e=vt(n).high;return Gn(n)?{name:n.phase==="fetch"?"G32":"T21",gap:Kt(n)-n.s}:n.phase==="clearI2"?{name:"I2",gap:Math.max(0,e-an+4)}:n.phase==="hatch"?{name:"M · "+(n.bays+1),gap:Math.max(0,Math.abs(n.s-Kt(n))-Jh)}:n.phase==="mill"?{name:"G32 · F",gap:Math.max(0,Math.abs(n.tail-Ui)-2.4)}:n.phase==="pump"?{name:"T21 · L",gap:Math.max(0,Math.abs(n.car-Wn)-fs)}:ki(n)?{name:"Road",gap:Math.max(0,e-wn+5.5)}:n.phase==="draw"?{name:za(n)===Jt?"J3":"J",gap:Math.max(0,e-za(n)+4)}:n.phase==="shove"?{name:"Road",gap:Math.max(0,Kt(n)-n.s)}:n.phase==="spot"?n.paired||kt(n)?{name:"Gate",gap:Math.max(0,go-n.s)}:{name:"B17 · W",gap:Math.max(0,Math.abs(n.car-rr)-fs)}:n.phase==="stow"?{name:"Track 3",gap:tc(n)?0:Math.abs(Kt(n)-n.s)}:n.phase==="stage"?{name:"Track 4",gap:nc(n)?0:Math.abs(Kt(n)-n.s)}:null}function Sa(n){if(!Gn(n)){const t=Po(n);return!t||t.gap<=1e-6?"stop":t.gap<=11+oh(n)?"slow":"approach"}const e=Kt(n)-n.s;return Jn(n)||e<=.35&&n.v>.15?"stop":e<=11?"slow":"approach"}function au(n){return n.signalling?n.flag:Sa(n)}function n2(n,e){if(!n.signalling||e!=="stop"&&(!Ro(n)||Gn(n)&&Jn(n)||n.phase==="approach"&&Ts(n)||n.overrun))return!1;if(e==="stop")ai(n);else if(Gn(n)&&n.dir<0&&!tp(n)||!su(n,e==="slow"?1:4))return!1;return n.flagControl=!0,n.flag=e,!0}const la=n=>n.electricCoupled;function Bi(n){return!Zt(n)||n.phase==="runround"||n.timer<19||n.exchangeDone?null:n.phase==="arrival"?n.handbrake?"split":"secure":n.electricCoupled?"release":"couple"}function i2(n){if(sr(n)){n.timer=0;return}if(n.phase==="runround"){Xv(n);return}const e=n.phase==="arrival",t=vi(n),i=t?n.tail+fo:(e?Mh:n.car)-fo;if(Bi(n)&&(n.timer=19),t&&n.exchangeDone&&n.timer>23&&n.electric<it&&!xn(n,!0)&&(n.timer=23),n.timer<19){const r=e?ya:t?th:qd,o=n.timer/19,s=t?o*o*(3-2*o):o<.75?o/.875:1-(1-o)**2/.4375;if((e||t)&&n.electric<92&&n.electric>84&&!xn(n,!0)){n.timer-=en;return}n.electric=r+(i-r)*s}else if(n.timer<=23)n.electric=i;else if(e&&n.job==="roundtrip"){const r=Be((n.timer-23)/16,0,1);n.electric=i+(Kh-i)*r*r*(3-2*r)}else n.electric+=(t?1:-1)*Math.min(14,(n.timer-23)*1.44)*en;(e?n.timer<=23:n.timer>23)&&(t?(n.tail=n.electric-fo,n.car=n.tail-yt):(n.car=n.electric+fo,n.tail=n.car+yt)),n.timer>23&&(t?n.car>256:e&&n.job==="roundtrip"?n.timer>=39:n.electric<-240)&&(n.phase=e?"approach":"done",n.timer=0)}function r2(n){const e=Pn/2,t=-68+e,i=wn-5.5-kn(n)+1,r=it-5.5+1-kn(n)-(Br(n)?or:0),o=zn-9.17+e,s=n.worksGate===1||n.gateMotion?Pp-1:go,a=(Yh(n)?ps:ds)-.4-kn(n),c=n.car-Rn;switch(n.phase){case"request":return _t(n)?[o,c]:[n.s,n.s];case"returnGate":return[s,a];case"neck":return[t,a];case"protect":return mt(n)?[s,a]:[t,Rr-.5-kn(n)];case"approach":return[_t(n)?o:mt(n)?s:t,c];case"draw":return[t,mt(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?a:i:r];case"clearLoop":case"shove":return[t,i];case"spot":return[n.heldRoad?t:s,pt(n)&&!n.paired?n.tail-yt-Rn:hn-1-kn(n)];case"stage":case"stow":return[t,r];case"clearI2":case"hatch":case"mill":return[s,a];case"assemble":return[t,id];case"fetch":return[s,Kt(n)];case"pump":return[s,Wn+14.6-kn(n)];case"withdraw":return[_t(n)?o:mt(n)?t:kt(n)?hn+e:s,c];default:return[n.s,n.s]}}function kf(n,e,t){const i=Math.abs(e)*3.6;t||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function o2(n,e){const t=n.dir,i=t>0?vt(n).high:vt(n).low,r=h=>t*(h-i)>=-1e-8&&t*(e-n.s+i-h)>1e-8,o=Si(n)?!0:Is(n);for(const h of Yd)if(!(h.direction!==t||!r(h.at))&&!(h.at>0&&o!==h.route)&&!(h.code==="J"&&o==="three")&&!h.clear(n))return{at:h.at,reason:"Passed "+h.code+" at red",points:30,space:3.5};const s=Si(n),c=(s?wn:it-(Br(n)?or:0))-t*5.5;if(r(c)&&(!s||!xn(n)))return{at:c,reason:"Entered an unprotected crossing",points:40,space:1};const l=Rr-t*.5;return s&&n.worksGate<1&&r(l)?{at:l,reason:"Hit the closed works gate",points:50,space:0}:null}function s2(n){if(n.phase!=="done"&&(n.phase!=="request"||_t(n))&&(n.elapsed+=en),n.timer+=en,Vv(n),n.phase==="done")return;if(Qv(n),Zt(n)){i2(n);return}if(n.phase==="processing"){n.door=Be(Math.min(n.timer,nh-n.timer)*.55,0,1),n.timer>=nh&&(n.returning=!0,n.phase="approach",n.door=n.timer=0,n.exchangeDone=!1);return}if(n.phase==="bypass"&&n.timer>=2.2&&(n.phase="clearLoop"),n.phase==="clearLoop"&&et(n)&&ec(n)&&!n.overrun){n.phase="dispatch",n.timer=0;return}pt(n)&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+en)),n.gateMotion&&Zv(n);const e=mt(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase=Lt(n)?"hatch":"pump"),n.phase==="filling"){n.timer>=Ma&&(n.bays++,n.phase=n.bays===2?"returnGate":"hatch",n.timer=0);return}if(n.phase==="transfer"){n.timer>=Qh&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=li(n)?"stow":e?"assemble":"shove"),n.phase==="protect"&&xn(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-en),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+en/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+en*.46)),!n.overrun&&ou(n)&&et(n))){n.phase=n.job==="roundtrip"?n.returning?"bypass":"processing":kt(n)?"transfer":_t(n)?"shutdown":li(n)?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flagControl&&n.flag!=="stop"&&Ro(n)&&!n.overrun){const f=n.flag==="slow"?2.35:12;Math.abs(n.v)*3.6>f+.13?ai(n,n.flag==="slow"?.78:.25):Math.abs(n.v)*3.6<f-.09?su(n,n.flag==="slow"?1:4):(n.power=0,ai(n,0))}const t=n.coupled&&(n.paired||n.bays>0),i=Math.abs(n.v),r=n.power===1?.165/(1+i*2.1):.31*(n.power-1),o=Ro(n)&&n.power?r*(n.power===1?1:t?.53:n.coupled?.71:1):0,s=.049+.009*i+.008*i*i+n.pressure*ip(n),a=Math.max(0,i+(o-s)*en);n.v=a===0?0:a*n.dir;const[c,l]=r2(n),h=n.s+n.v*en,u=n.v&&!n.overrun?o2(n,h):null;if(n.s=h,u){const f=u.at-(n.dir>0?kn(n):-Pn/2);n.overrun={direction:n.dir,limit:f,space:u.space},n.incident=u.reason,n.violations++,n.penalty+=u.points,kf(n,n.v,!1),ai(n)}if(n.overrun&&n.overrun.direction===n.dir){const f=Be(n.overrun.limit+n.dir*n.overrun.space,c,l);(n.s-f)*n.dir>=0&&(n.s=f,n.v=0)}else if(n.s<c-1e-8||n.s>l+1e-8){const f=n.dir===1&&(n.phase==="approach"||Gn(n)||n.phase==="withdraw");kf(n,n.v,f),n.s=Be(n.s,c,l),n.v=0,ai(n)}n.overrun&&(n.s-n.overrun.limit)*n.overrun.direction<-1e-7&&(n.overrun=null),n.coupled&&(n.car=n.s+Rn),n.paired&&(n.tail=n.car+yt),n.signalling&&(n.overrun||n.v===0&&n.brake===1||Gn(n)&&Jn(n))&&(n.flag="stop")}function Bf(n,e,t,i){if((t.z-it)*(i.z-it)<0&&!xn(e))return null;const r=new I,o=.045,s=(f,p)=>{const g=Math.ceil(f.distanceTo(p)/.08);for(let x=1;x<=g;x++)if(!n.walkable(r.lerpVectors(f,p,x/g),e,o))return!1;return!0};if(!n.walkable(i,e))return null;if(s(t,i))return[i];const a=.42,l=[{p:t,key:0,distance:0,score:0}],h=new Map([[0,0]]),u=[-1,0,1].flatMap(f=>[-1,0,1].filter(p=>p||f).map(p=>({x:f,z:p,cost:Math.hypot(f,p)*a})));for(;l.length&&h.size<14e3;){let f=0;for(let g=1;g<l.length;g++)l[g].score<l[f].score&&(f=g);const p=l[f];if(l[f]=l[l.length-1],l.pop(),p.distance===h.get(p.key)){if(p.p.distanceTo(i)<a*1.5&&s(p.p,i)){const g=[i];for(let x=p;x.prev;x=x.prev)s(x.prev.p,g[0])||g.unshift(x.p);return g}for(const g of u){const x=p.key+g.x+1024*g.z,m=p.distance+g.cost;if((h.get(x)??1/0)<=m+1e-6)continue;const d=p.p.clone();d.x+=g.x*a,d.z+=g.z*a,!(!n.walkable(d,e,o)||!s(p.p,d))&&(h.set(x,m),l.push({p:d,key:x,distance:m,score:m+1.14*d.distanceTo(i),prev:p}))}}}return null}const po=[-1,1],Vc=n=>n==="engine"?Pn:n==="electric"?zi:yt,sh=n=>n/2-.995,ah=1.862,rp=.573,a2=2.39,Ga=1.609,ch=.302,zf=(n,e)=>n.vehicle===e.vehicle&&n.side===e.side&&n.end===e.end,qt=.752,Ha=6,op=.18,yo=.076,Tr=[{start:0,side:-1,route:!0,name:"J"},{start:Jt,side:1,route:"three",name:"J3"}],ha={...Tr[0],name:"I1"},ts={start:0,side:1,route:"grainCurve",name:"I2"},Lo=Math.sqrt(4*un*qt),Ii=n=>n?un*Math.asin(Lo/(un+qt)):Lo;function sp(n,e){if(e.name==="I2")return Lt(n)&&n.phase==="throw"?Be(n.timer/1.6,0,1):Number(Yh(n));if(e.name==="I1")return n.job==="oil"&&n.phase==="throw"?Be(n.timer/1.6,0,1):Number(Zd(n));if(n.phase==="bypass"){const r=Be((n.timer-.38)/1.42,0,1);return e.route==="three"?1-r:r}if(n.job==="roundtrip"&&n.returning&&["runround","departure","done"].includes(n.phase))return+(e.route===!0&&n.phase==="runround")*(1-Be(n.timer/1.6,0,1));const t=n.phase==="setting",i=Be((n.timer-.38)/1.42,0,1);return e.route==="three"?n.phase==="dispatch"||n.phase==="departure"||li(n)&&n.phase==="done"?0:t?mt(n)?i:pt(n)?1-i:0:Number(Br(n)):t?mt(n)?1-i:i:Number(Si(n))}function Gf(n,e,t,i){const r=e?-n.side:n.side,o=We(n.start+t,e&&n.route,r*qt),s=yo*(.145+.855*Be(t/3.6,0,1)),a=e?1-i:i,c=We(n.start+t,n.route,r*qt).x,h=Math.max(0,(yo+s)/2-Math.abs(c-r*qt))+op*a*(1-t/Ha)**2;return{x:o.x-r*h,z:o.z,width:s}}const ap=-1.2,co=1.45,Hf=(n,e)=>n?un*Math.asin((Lo+e)/(un+qt)):Lo+e,Wc=n=>un-Math.sqrt((un+qt)**2-(Lo+n)**2);function c2(){const n=yo/2,e=.144,t=l=>Math.sqrt((un+qt)**2-(un-l)**2)-Lo,i=t(qt-e),r=t(qt+yo),o=[ap,i,0,.48,.94,co],s=[-1,1].map(l=>{const h=u=>o.map(f=>{const p=Wc(f),g=l===1?Math.max(qt,p+e):Math.min(p,qt-e),x=Math.max(0,f-.94)*.22;return[g+l*x+u,f]});return[...h(-n),...h(n).reverse()]}),a=t(qt-yo+.018),c=[[qt-n,a],[qt-n,co],[qt+n,co],[qt+n,r]];for(const l of[.75,1.1,co])c.push([Wc(l)-n,l]);for(const l of[co,1.1,.75,r,a])c.push([Wc(l)+n,l]);return[...s,c]}const ua=Math.PI,Yn=(n,e,t)=>new I(n,e,t);function cu(n){if(n.gateMotion||n.overrun)return null;if(Zt(n))return Bi(n);const e=Co(n);return e||(n.phase==="line"||n.phase==="clearI2"&&jh(n)?"points":n.phase==="pump"&&Zh(n)?n.handbrake?"split":"secure":Ir(n)?"reopen":n.phase==="fetch"&&Jn(n)?n.paired?"releaseTail":"join":tu(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&tc(n)||n.phase==="stage"&&nc(n)?n.handbrake?"split":"secure":n.phase==="approach"&&Ts(n)?n.coupled?"release":"couple":n.phase==="shove"&&ru(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&Jn(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&nu(n)?n.handbrake?"split":"secure":null)}const no=.738,l2=1.12,h2=2.02,pn=n=>n*n*(3-2*n),Wt=(n,e,t,i)=>Yn(e,t,i).applyQuaternion(n.quaternion).add(n.position),$t=1.84,Xc=Yn(-8.7,$t,8),ns=Yn(0,1,0),Vf=(n,e)=>new Nr().setFromRotationMatrix(new Rt().lookAt(n,e,ns));function u2(n){const e=Math.abs(n.v);if(!e)return 0;const t=Is(n),i=n.s,r=Math.sin(i*2.67)*.46+Math.sin(i*4.51)*.31+Math.sin(i*1.307)*.23,o=a=>{const c=Math.abs(i-a);if(c>4.6)return 0;const l=(c-2.93)/.41;return(1-2*l*l)*Math.exp(-l*l)};let s=o(Jt)+o(Jt+Ii(t==="three"));return t==="three"?s+=o(Da-or)+o(Da-or-Ii(!0)):s+=o(0)+o(Ii(!!t)),(t===!0||t==="grain")&&Si(n)&&(s+=o(an)+o(an+Ii(t==="grain"))),(t===!0||t==="oil"||t==="grain")&&(s+=o(hn)+o(hn+Ii(t==="oil"))),r*.0015*Math.min(2,(e/4.2)**2)+s*.0032*Math.min(1.5,e/3)}class f2{constructor(e,t,i,r,o,s){He(this,"seated",!1);He(this,"outside",!1);He(this,"pos",Xc.clone());He(this,"yaw",0);He(this,"pitch",0);He(this,"fov",65);He(this,"isFlagman",!1);He(this,"corner",{vehicle:"wagon",side:1,end:1});He(this,"orbit",0);He(this,"elevation",0);He(this,"zoom",1);He(this,"headX",no);He(this,"stance",0);He(this,"hold",0);He(this,"centering",!1);He(this,"inspect",!1);He(this,"lift",0);He(this,"points",!1);He(this,"crossing",!1);He(this,"buffers",!1);He(this,"doorTravel",3);He(this,"boarding",!1);He(this,"path",[]);He(this,"stage",0);He(this,"from",Xc.clone());He(this,"rot",new Nr);He(this,"previousFov",65);He(this,"age",0);He(this,"facingRear",!1);this.camera=e,this.engine=t,this.wagon=i,this.tank=r,this.electric=s,pt(o)?(this.pos.set(2.54,$t,-36),this.look(this.pos,Wt(this.engine,0,2.09,2.22))):_t(o)?(this.pos.set(-2.48,$t,zn+6.15),this.look(this.pos,Yn(-1.41,1.97,zn+10.52)),this.fov=67):Lt(o)?(this.pos.set(-15.47,$t,We(140).z+9),this.look(this.pos,Wt(this.engine,.53,2.14,2.32)),this.fov=65):mt(o)?(this.pos.set(-14.99,$t,it+22),this.look(this.pos,Wt(this.engine,.45,2.21,2.25)),this.fov=63):this.look(Xc,Wt(this.engine,.25,1.948,1.9))}get stepCar(){return this[this.corner.vehicle]??this.wagon}stepPoint(e=this.corner,t=!1){const i=this[e.vehicle]??this.wagon;return Wt(i,e.side*(t?a2:ah),$t,e.end*sh(Vc(e.vehicle)))}defaultStep(e){const t=!e.coupled&&(e.phase==="withdraw"||e.phase==="shutdown"||e.phase==="cold"||e.phase==="done"||e.phase==="transfer");return{vehicle:t?"engine":e.paired?"tank":"wagon",end:t?-1:1,side:this.corner.side}}ascendStep(e){const t=this.stepEye();this.inspect=!1,this.lift=0,this.enqueue(t,t.clone().add(Yn(-Math.sin(e),-.24,-Math.cos(e))),73,.49),this.pos.copy(this.stepPoint()),this.fov=67}nearestStep(e,t=1.06){var r;if(!et(e)||this.busy||!this.isFlagman)return;let i;for(const o of["engine","wagon","tank","electric"])if((r=this[o])!=null&&r.visible&&!(o!=="engine"&&(Zt(e)&&!Bi(e)||pt(e)&&e.phase==="request")))for(const s of po)for(const a of po){const c={vehicle:o,side:s,end:a},l=this.pos.distanceTo(this.stepPoint(c,!0));l<t&&this.walkable(this.stepPoint(c,!0),e)&&(i=c,t=l)}return i}stepEye(){const{vehicle:e,side:t,end:i}=this.corner;return Wt(this.stepCar,t*1.99,rp+1.621,i*(sh(Vc(e))+.192))}get doorOpen(){const e=this.doorTravel;return this.boarding?pn(Be((e-.55)*2,0,1))*pn(Be((2.34-e)*2.9,0,1)):pn(Be(e*6,0,1))*pn(Be((.97-e)*2.9,0,1))}restorePosition(e,t){this.pos.fromArray(e);const i=5.45;t&&this.pos.z>=Da&&this.pos.x>i&&(this.pos.x+=Sn-i)}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(e,t){const i=new $n().setFromQuaternion(Vf(e,t),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(e,t,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:e,rotation:Vf(e,t),fov:i,time:r}),this.pos.copy(e),this.look(e,t),this.fov=i}side(e){return this.isFlagman?this.corner.side:pt(e)||Si(e)||Br(e)?1:-1}workHere(e){if(e.phase==="returnGate"&&!e.overrun&&this.near("openWorks",e)){const t=Co(e,!0);if(t)return t}return cu(e)}destinationNow(e){const t=this.workHere(e);return!this.isFlagman&&e.phase==="returnGate"&&e.s>100&&this.pos.z>=this.destination("ladder",e).z-1.4?"ladder":this.nextStop(t??(this.isFlagman?"step":"ladder"),e)}nextStop(e,t){const i=this.pos.z;return mt(t)&&(t.phase==="draw"||t.phase==="neck")&&t.s<6&&(e==="closeWorks"&&i<18.8||e==="ladder"&&i>21.2)?"bend":xn(t)&&(e==="ladder"&&t.phase==="spot"&&i>it-6.8&&this.destination("ladder",t).z<it-7||e==="closeWorks"&&mt(t)&&i<it-9.2)?"path":e}destination(e,t){if(e==="step")return this.stepPoint(this.nearestStep(t)??this.defaultStep(t),!0);if(e==="bend")return Yn(2.56,$t,20);if(e==="path")return Yn(-15.66,$t,it-8);const i=this.side(t);if(e==="points")return Yn(-18+lo-.71,$t,We(Lt(t)?an:hn).z-.42);if(e==="ladder")return Wt(this.engine,i*2.56,$t,er);if(e==="openShed"||e==="closeShed")return Yn(-2.36,$t,zn+9.16);if(e==="openWorks"||e==="closeWorks"){const l=mt(t)===(e==="openWorks");return Yn(-15.38,$t,ni+(l?1:-1)*1.57)}if(e==="holdRoad"||e==="reopen"){const l=mt(t)!==(e==="reopen");return Yn(-15.54,$t,so(l)+(l?1:-1)*1.72)}if(e==="couple"&&vi(t)){const l=this.pos.x-this.tank.position.x;return Wt(this.tank,(Math.abs(l)<3.25&&Math.abs(l)>1.7?Math.sign(l):i)*2.48,$t,6.2)}const r=e==="secureTail"||e==="releaseTail",o=r?this.tank:this.wagon,s=this.pos.clone().sub(o.position).applyAxisAngle(ns,-o.rotation.y).x,a=Math.abs(s)<3.25&&Math.abs(s)>1.7?Math.sign(s):i;if(r)return Wt(this.tank,a*2.48,$t,-4.69);const c=e==="join"||e==="splitTail"?6.2:e==="couple"||e==="split"?-6.2:-4.69;return Wt(this.wagon,a*2.48,$t,c)}distance(e,t){const i=this.destination(e,t);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(e,t){return!this.seated&&!this.busy&&this.distance(e,t)<(e==="ladder"?1.37:1.12)}face(e,t){this.outside=!1,this.inspect=!1;const i=this.destination(e,t);if(this.near(e,t)){if(e==="path"||e==="bend")return;e==="openShed"||e==="closeShed"?i.set(-2.49,1.43,zn+10):e==="openWorks"||e==="closeWorks"?i.set(-14.65,1.32,ni):e==="holdRoad"||e==="reopen"?i.set(pa,1.238,so(mt(t)!==(e==="reopen"))):e==="points"?i.set(-18+lo,.85,We(Lt(t)?an:hn).z+1.05):e==="step"?i.copy(this.stepPoint(this.nearestStep(t)??this.defaultStep(t))).setY(1.15):e==="ladder"?i.copy(Wt(this.engine,this.side(t)*1.44,1.63,er)):(this.inspect=e==="splitTail"||e==="join"||e==="split"||e==="couple",i.copy(Wt(e==="secureTail"||e==="releaseTail"||e==="couple"&&vi(t)?this.tank:this.wagon,this.side(t)*(this.inspect?0:1.55),1.04,e==="join"||e==="splitTail"||e==="couple"&&vi(t)?6.2:e==="couple"||e==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(ns,.32):this.pos,i)}operate(e){const t=this.workHere(e);return!!t&&!(this.isFlagman&&e.signalling)&&!this.external&&this.near(t,e)&&$v(e,t==="openWorks")}board(e,t=!1){if(!t&&(e.gateMotion||Co(e)&&_t(e)||this.isFlagman||!this.near("ladder",e)||this.external||!et(e)))return;const i=this.side(e),r=this.engine,o=(s,a,c=er)=>Wt(r,s*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=no,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(e.phase)&&ba(e)===1,!t){this.boarding=!0,this.doorTravel=0,this.enqueue(o(2.55,$t),o(1.427,1.695),69,.45),this.enqueue(o(2.02,2.71),o(1.221,2.027),72,.54),this.enqueue(o(1.889,3.27),o(.584,3.074),68,.24);const s=Wt(r,no,3.49,3.087);this.enqueue(s,Wt(r,no,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?ua:0,this.pitch=this.facingRear?-.084:-.243}canLeave(e){const t=this.destination("ladder",e);return et(e)&&e.phase!=="transfer"&&e.phase!=="filling"&&e.phase!=="setting"&&Math.abs(t.z-it)>5.66&&(Math.abs(t.x-pa)>.58||Math.abs(t.z-so(!0))>.48&&Math.abs(t.z-so(!1))>.48)}leave(e){if(!this.seated||this.busy||!this.canLeave(e))return;const t=this.side(e),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,e,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(o,s,a=er)=>Wt(i,o*t,s,a);(Math.abs(this.headX)>1.25||t*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=no,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",e),r(1.407,1.26),65,.637)}descendStep(){const e=this.pos.clone(),t=Wt(this.stepCar,0,1.04,this.corner.end*Vc(this.corner.vehicle)/2);this.enqueue(e,t,67,.52),this.look(e.clone().addScaledVector(ns,.32),t)}shift(e,t=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.centering=e*this.stance<0,this.stance=e===0||this.centering?0:e*(t||this.stance*e>0?2:1),e===0&&(this.yaw=0,this.pitch=-.243)}viewSide(e){return this.rear?-e:e}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){this.outside=!1;const{side:e,end:t,vehicle:i}=this.corner,r=i==="engine"&&t<0;if(this.rear===r){this.yaw=r?e*.156:e*(ua-.156),this.pitch=-.289;return}this.look(this.stepEye(),Wt(this.engine,e*1.86,3.17,3.37)),this.yaw-=this.stepCar.rotation.y}turn(){this.yaw=this.rear?0:ua,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(e,t){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=e*.006,this.elevation=Be(this.elevation+t*.005,-1.11,1.11)):(this.yaw-=e*.0047,this.pitch=Be(this.pitch-t*.0047,-1.34,1.29)))}update(e,t,i){this.doorTravel+=e;const r=this.camera,o=h=>Number(i.has(h)),s=o("ArrowRight")-o("ArrowLeft"),a=o("ArrowDown")-o("ArrowUp");(s||a)&&this.drag(s*375*e,a*315*e);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=e;const u=pn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(this.isFlagman&&t.signalling&&!this.outside)r.position.copy(this.stepEye()),r.rotation.set(this.pitch,this.stepCar.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=t.coupled&&this.rear,f=u?t.paired?this.tank:this.wagon:this.engine,p=Math.sign(this.headX)||1,g=h*(u?6.2:5.8);r.position.copy(Wt(f,p*2.11,2.38,g-h*.59)),r.lookAt(Wt(f,.24*p,.94,g+h*.32)),c=69}else if(this.points&&$h(t)){const h=We(Lt(t)?an:hn),u=h.z+(this.crossing?Ii(!1):0),f=h.x+(this.crossing?Lt(t)?.752:-.752:0);r.position.set(f+(this.crossing?0:1.56),3.5,u-(this.crossing?2.24:3.21)),r.lookAt(f,0,u+(this.crossing?0:1.38)),c=this.crossing?46:52}else if(this.crossing){const h=(es(t)?Jt:0)+Ii(!1),u=es(t)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=es(t)?Jt:0;r.position.set(es(t)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&sr(t)){const h=kr(t),{x:u,z:f}=We(h.z,h.path),p=this.orbit-1.05,g=30*this.zoom;r.position.set(u+Math.sin(p)*g,13.5+this.elevation*6,f+Math.cos(p)*g),r.lookAt(u,1.8,f),c=48}else if(this.outside&&Zt(t)){const{x:h,z:u}=We(t.electric,Oa(t)),f=this.zoom*25.5,p=pt(t)?1-pn(Be((t.timer-21)/4,0,1)):pn(Be((t.timer-16)/6,0,1)),g=Be(u+p*(t.job==="roundtrip"&&t.returning?-4:4),-231,237),x=pn(Be(Math.max((g-51)/31,(-g-22)/26),0,1)),m=this.orbit+(t.phase==="departure"?-.56+.26*x:-2.586-.26*x);r.position.set(h+Math.sin(m)*f,7.34+x*11+this.elevation*5,g+Math.cos(m)*f),r.lookAt(h,2.5,g),c=37+5*x}else if(this.outside&&pt(t)&&(t.phase==="processing"&&t.timer<16||t.phase==="mill"&&t.tail>=Ui-12||t.millTime>0&&t.millTime<15)){const h=this.orbit-.75,u=16*this.zoom,f=this.tank.position;r.position.set(f.x+Math.sin(h)*u,7.6+this.elevation*5,f.z+Math.cos(h)*u),r.lookAt(f.x+1.36,2.73,f.z),c=51}else if(this.outside&&kt(t)&&(t.phase==="transfer"||t.phase==="done")){const h=We(Wn,"oil"),u=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*u,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*u),r.lookAt(h.x+2.88,1.87,h.z+.29),c=57}else if(this.outside&&(t.phase==="processing"||t.phase==="done"&&(t.job==="delivery"||pt(t)))){const h=We(t.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&_t(t)&&this.engine.position.z<-69){const h=Be(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(t.phase==="done"&&!li(t)?this.wagon:this.engine).position.clone();t.phase==="done"&&!li(t)&&h.lerp(this.tank.position,.5),t.coupled&&h.lerp(t.paired?this.tank.position:this.wagon.position,.48);const u=t.phase==="fetch"?pn(Be((t.s-96)/29,0,1)):t.phase==="assemble"?pn(Be((t.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=Si(t)?pn(Be((h.z+26)/36,0,1)):0,p=pn(Be((h.z-56)/30,0,1)),g=Lt(t)&&t.coupled?pn(Be((t.car-an-14)/41,0,1)):0;if(g){const b=this.wagon.position.clone();b.y=3.66,b.z+=Be((We(Do,"grain").z-b.z)*.48,-2.5,2.5),h.lerp(b,g)}const x=this.orbit-1.19-2.84*f+.61*p-.18*u-1.69*g,m=Be(.356+.284*f+.352*p+.09*u+.32*Math.sin(f*ua)-.482*g+this.elevation,.052,1.47),d=(t.phase==="done"?24:t.coupled?(t.paired?30:20.45)+f*5.2+p*2.6+7.5*u-15.35*g:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),_=d*Math.cos(m);r.position.set(h.x+_*Math.sin(x),h.y+d*Math.sin(m),h.z+_*Math.cos(x)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(o("KeyD")-o("KeyA"));this.hold=h&&!this.centering?this.hold+e:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?no:Math.sign(this.stance)*(Math.abs(this.stance)===1?l2:h2);this.headX+=Be((u-this.headX)*(1-Math.exp(-12*e)),-e*5.4,e*5.4);const f=pn(Be((Math.abs(this.headX)-.8)/.5,0,1)),p=pn(Be((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Wt(this.engine,this.headX,3.49-p*.29+u2(t),3.087+f*.29)),r.rotation.set(this.pitch-p*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=p*8}else{const h=o("KeyW")-o("KeyS"),u=o("KeyD")-o("KeyA");if((h||u)&&!t.gateMotion){this.inspect=!1,this.age+=e;const f=o("ShiftLeft")||o("ShiftRight")?5.6:3.3,p=Yn(u,0,-h).applyAxisAngle(ns,this.yaw).normalize().multiplyScalar(e*f),g=Math.max(1,Math.ceil(p.length()/.14));for(let x=0;x<g;x++)for(const m of["x","z"]){const d=this.pos.clone();d[m]+=p[m]/g,this.walkable(d,t)&&(this.pos[m]=d[m])}this.pos.y=$t+.032*Math.sin(this.age*12)}this.lift+=Be((this.inspect?1:0)-this.lift,-e*4,e*4),r.position.copy(this.pos),r.position.y+=pn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(e,t,i=0){if(Math.abs(e.z-it)<4.74&&(!xn(t)||Math.abs(e.x+18)>3.64)||e.x>Sn+3.65||e.x<(e.z>122?-39.5:-22.42)||e.z>253||Math.abs(e.z-ni-.06)<.6&&e.x<-3.7&&(Math.abs(e.x+18)>3.05||t.worksGate<1)||Math.abs(e.z-zn-10.63)<.36&&Math.abs(e.x)<5&&(Math.abs(e.x)>2.74||t.shedDoors<1)||e.z<-95.4||e.z<-73.5&&Math.abs(e.x)>3.02&&Math.abs(e.x)<3.91||e.z<-11.8&&e.x<-10.25||e.z>82&&e.z<122&&e.x<-20.64||e.z>80&&e.x>-14.36&&e.x<-6.67&&e.z<162||e.z>180&&(e.x<-38.7||e.x>-33.29&&e.x<-20.72)||e.z>209&&e.z<245&&e.x<-10.19&&e.x>-24)return!1;for(const r of[!1,!0])if(Math.abs(e.x-pa)<.57&&Math.abs(e.z-so(r))<.47)return!1;return![this.engine,this.wagon,this.tank,this.electric].some(r=>{if(!r||!r.visible)return!1;const o=e.x-r.position.x,s=e.z-r.position.z,a=Math.cos(r.rotation.y),c=Math.sin(r.rotation.y);return Math.abs(o*a-s*c)<2.04+i&&Math.abs(s*a+o*c)<i+(r===this.electric?7.56:r===this.engine?6.08:6.46)})}}function hs(n){if(!et(n)||n.overrun)return null;const e=cu(n);return ki(n)&&Ir(n)||e&&!Co(n)&&e!=="holdRoad"&&e!=="reopen"?e:null}const lh=n=>!!Po(n),d2={approach:"Approach",slow:"Slow",stop:"Stop"};class cp{constructor(e,t){He(this,"moved",!1);He(this,"manual",!1);He(this,"auto",!1);He(this,"deployed",!0);He(this,"working",0);He(this,"walking",!1);He(this,"initialized",!1);He(this,"returning",!1);He(this,"climb",0);He(this,"facing",0);He(this,"chosen",!1);He(this,"crossing");He(this,"path",[]);He(this,"walkingTo");He(this,"retry",0);He(this,"blocked",!1);this.person=e,e.fov=67,e.isFlagman=!0,t&&this.init(t)}get changingSide(){return!!this.crossing}watch(e,t){const i=this.person.corner.side,r=e.signalling?this.person.yaw:i*((e.v||e.dir)>0?Math.PI-.14:.07),o=Math.atan2(Math.sin(r-this.facing),Math.cos(r-this.facing));this.facing+=Math.sign(o)*Math.min(Math.abs(o),t*6.5)}init(e){if(this.initialized)return;const t=this.person;this.initialized=!0,this.watch(e,1),pt(e)&&["request","arrival"].includes(e.phase)?t.pos.set(Sn+2.48,$t,We(Mh,"main").z-5):e.coupled&&!e.joined&&e.phase!=="approach"?(this.deployed=!1,t.corner=t.defaultStep(e),this.climb=1,t.pos.copy(t.stepPoint())):t.pos.copy(t.destination("couple",e)),t.yaw=Math.PI/2}showingFlag(e){return this.deployed?e.phase==="approach"&&!!Po(e)&&!this.occupied&&!this.walking&&this.person.near("couple",e):lh(e)||e.signalling&&e.flagControl}forgetPath(){this.walkingTo=void 0,this.path=[],this.retry=0}walkTo(e,t,i){const r=this.person;if(r.pos.distanceTo(t)<.04)return!0;(!this.walkingTo||t.distanceTo(this.walkingTo)>.04)&&(this.walkingTo=t,this.path=Bf(r,e,r.pos,t)??[],this.retry=1);const o=this.path[0];if(!o)return this.retry-=i,this.retry<=0&&this.forgetPath(),(this.auto||this.crossing)&&(this.blocked=!0,this.auto=!1,this.crossing=void 0),this.returning=!1,!1;const s=o.clone().sub(r.pos),a=s.length();r.yaw=Math.atan2(-s.x,-s.z);const c=r.pos.clone().addScaledVector(s.normalize(),Math.min(i*2.35,a));return r.walkable(c,e)?(r.pos.copy(c),this.walking=!0,a<=i*2.35+1e-4&&this.path.shift(),!1):(this.forgetPath(),!1)}get occupied(){return this.manual||this.auto}view(e,t){return t.signalling||this.manual?this.person:e}swap(e){this.init(e);const t=this.person;this.moved=!0;const i=!(this.manual||e.signalling);return this.auto=!1,this.working=0,this.walking=!1,this.forgetPath(),i&&(this.crossing=void 0),e.flagControl=!1,i&&!this.deployed&&(t.yaw=this.facing,t.pitch=-.25,t.outside=!1,e.flag=e.brake||!e.v&&!e.power?"stop":au(e)),this.manual=i&&this.deployed,e.signalling=i&&!this.deployed,this.returning=!!this.crossing||!i&&this.needsStep(e),!0}clearsDeparture(e){var r;const t=Bi(e);if(t!=="split"&&t!=="release"||this.deployed&&!this.climb&&!this.changingSide)return!0;const i=((r=this.crossing)==null?void 0:r.vehicle)??this.person.corner.vehicle;return i==="engine"||t==="split"&&i!=="electric"}canLand(e){const t=this.person;return et(e)&&!t.busy&&(!Zt(e)||!!Bi(e)||t.stepCar===t.engine)&&t.walkable(t.stepPoint(t.corner,!0),e)}stepDown(e){if(this.init(e),!e.signalling||this.deployed||!this.canLand(e))return!1;const t=this.person;return e.signalling=e.flagControl=!1,this.deployed=this.manual=!0,this.chosen=!1,this.climb=0,t.pos.copy(t.stepPoint(t.corner,!0)),t.outside=!1,t.descendStep(),!0}board(e){const t=this.person,i=t.nearestStep(e);return!this.manual||!i||this.changingSide||this.climb>0||t.outside?!1:(t.corner=i,this.chosen=!0,this.deployed=this.manual=!1,this.climb=1,this.watch(e,1),t.ascendStep(this.facing),e.signalling=!0,e.flagControl=!1,e.flag="stop",!0)}changeSide(e){this.init(e);const t=this.person;if(!et(e)||this.auto||this.changingSide||t.busy||e.gateMotion||Zt(e)&&!Bi(e))return!1;const i=this.deployed?t.nearestStep(e)??t.defaultStep(e):t.corner,r={...i,side:i.side===1?-1:1},o=this.deployed?t.pos:t.stepPoint(i,!0),s=t.stepPoint(r,!0);if(!this.deployed&&!this.canLand(e))return!1;const a=Bf(t,e,o,s);return a?(this.walkingTo=s,this.path=a,this.crossing=r,this.chosen||(this.chosen=this.deployed),this.moved=!0,this.manual||(this.manual=e.signalling),e.signalling=e.flagControl=!1,this.deployed=this.returning=!0,t.outside=!1,!0):!1}assign(e){return this.init(e),!hs(e)||this.auto||this.changingSide||this.person.busy||!this.deployed&&!this.canLand(e)?!1:(this.manual=e.signalling=e.flagControl=!1,this.moved=!0,this.deployed=this.auto=!0,this.working=0,this.chosen=!1,this.forgetPath(),!0)}needsStep(e){return!this.deployed||this.occupied||this.person.busy||e.gateMotion||!et(e)?!1:e.phase==="withdraw"?!li(e):e.phase==="returnGate"?!0:e.coupled&&!cu(e)&&!e.joined&&e.phase!=="approach"}update(e,t){this.walking=!1,this.init(e);const i=this.person;if(this.returning=!1,i.busy)return!1;if(!this.deployed){i.pos.copy(i.stepPoint()),this.watch(e,t);const a=e.phase==="withdraw"&&i.corner.vehicle!=="engine"||e.phase==="processing"&&!this.chosen||pt(e)&&e.phase==="spot"&&!e.paired&&i.corner.vehicle==="tank";if(e.signalling||!et(e)||!a&&(this.chosen||!e.coupled||zf(i.corner,i.defaultStep(e))))return!1;this.deployed=!0,this.chosen=!1,this.forgetPath()}const r=!!this.crossing||this.needsStep(e),o=this.crossing??i.defaultStep(e),s=r&&zf(o,i.corner)&&!this.walkingTo;if(this.climb>0&&(!s||this.climb===1))return this.climb=Math.max(0,this.climb-t*2),i.pos.lerpVectors(i.stepPoint(i.corner,!0),i.stepPoint(),this.climb),i.yaw=i.stepCar.rotation.y+i.corner.side*Math.PI/2,this.returning=r,!1;if(this.auto){if(e.gateMotion)return!1;const a=hs(e);if(!a)return this.auto=!1,!1;const c=i.nextStop(a,e);if(!this.walkTo(e,i.destination(c,e),t)||a!==c||(i.face(a,e),this.working+=t,this.working<1.32))return!1;this.working=0;const l=i.operate(e);return this.auto=l&&(!!hs(e)||!!e.gateMotion),this.returning=l&&this.needsStep(e),l}if(r){this.returning=!0;const a=i.stepPoint(o,!0);(this.climb>0||this.walkTo(e,a,t))&&(i.corner=o,this.forgetPath(),this.climb=Math.min(1,this.climb+t*2),i.pos.lerpVectors(a,i.stepPoint(),this.climb),this.climb===1&&(this.watch(e,1),this.returning=this.deployed=!1,this.crossing=void 0,this.manual&&(this.manual=!1,e.signalling=!0,e.flag="stop",i.yaw=this.facing,i.pitch=-.25)))}else!this.manual&&(e.phase==="approach"&&!e.coupled||e.phase==="processing"||e.phase==="withdraw"&&li(e))&&this.walkTo(e,i.destination("couple",e),t)&&(i.yaw=i.wagon.rotation.y);return!1}save(){const e=this.person;return{corner:e.corner,chosen:this.chosen,crossing:this.crossing,working:this.working,manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:e.pos.toArray(),yaw:e.yaw,pitch:e.pitch}}restore(e){var t;!e||((t=e.pos)==null?void 0:t.length)!==3||![...e.pos,e.yaw,e.pitch].every(Number.isFinite)||e.climb===void 0&&!e.manual&&!e.auto||(this.initialized=!0,Number.isFinite(e.facing)&&(this.facing=e.facing),this.moved=!0,this.person.corner=e.corner??{vehicle:e.tailStep?"tank":"wagon",side:1,end:1},this.chosen=!!e.chosen,this.crossing=e.crossing,this.working=e.working??0,this.climb=e.climb??0,this.returning=!!e.returning,this.person.restorePosition(e.pos,!e.corner),this.person.yaw=e.yaw,this.person.pitch=e.pitch,this.manual=!!e.manual,this.auto=!!e.auto,this.deployed=!!e.deployed)}}function p2(n,e){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(e*3.7),y:-.305,tilt:-.38};const t=e*3.95;return{x:.38+.238*Math.cos(t),y:.238*Math.sin(t),tilt:0}}const m2=`# Yard rulebook

Edition 8 · Orders 07–14. These rules apply only to this fictional game yard.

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
`,pe=Math.PI,lu=I,Q=3421760,Re=2106669,Me=9016217,tr=12503496,Xe=16759067,Ze=16772552,Tt=14103842,Wf=15087392,Yt=2376792,g2=1190965,sn=1271901,x2=new No({side:Gi}),qc=new Map;function Jo(n,e){return qc.has(n)||qc.set(n,e()),qc.get(n)}const hh=new Wi,_2=new lu(0,1,0),Zi=new tn,Kc=new lu,oe=(n,e,t)=>new lu(n,e,t);class ar extends _i{constructor(){super(...arguments);He(this,"batches",new Map)}push(t,i){let r=this.batches.get(t.uuid);r||this.batches.set(t.uuid,r={geom:t,transforms:[],colors:[]}),Zi.updateMatrix(),r.transforms.push(...Zi.matrix.elements),r.colors.push(i)}part(t,i,r,o,s,a=1,c=1,l=1,h=0,u=0,f=0){Zi.position.set(r,o,s),Zi.scale.set(a,c,l),Zi.rotation.set(h,u,f,"YXZ"),this.push(t,i)}box(t,i,r,o,s,a,c,l=0,h=0,u=0){this.part(hh,t,i,r,o,s,a,c,l,h,u)}cyl(t,i,r,o,s,a,c="y",l=12,h=1){const u=Jo("c"+l+":"+h,()=>{const f=new Lr(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,t,i,r,o,s,a,s,c==="z"?pe/2:0,0,c==="x"?pe/2:0)}stone(t,i,r,o,s,a,c,l=0,h=0){this.part(Jo("f"+l,()=>{const u=new Bh(1,l);return u.computeVertexNormals(),u}),t,i,r,o,s,a,c,0,h)}line(t,i,r,o,s=0){Kc.subVectors(r,i);const a=Kc.length();a<1e-4||(Zi.position.lerpVectors(i,r,.5),Zi.scale.set(o,a,s||o),Zi.quaternion.setFromUnitVectors(_2,Kc.normalize()),this.push(s?hh:Jo("rail",()=>new Lr(1,1,1,8)),t))}torus(t,i,r,o,s,a,c="z"){this.part(Jo("t"+s+":"+a,()=>new Gh(s,a,6,20)),t,i,r,o,1,1,1,c==="y"?pe/2:0,c==="x"?pe/2:0)}profile(t,i,r,o,s,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=Jo(h,()=>{const f=new ja(i.map(([p,g])=>new de(p,g)));return new Ps(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,t,r,o,s,1,1,1,0,l)}finish(t=!0){for(const{geom:i,transforms:r,colors:o}of this.batches.values()){const s=new Td(i,x2,o.length);s.instanceMatrix.array.set(r),o.forEach((a,c)=>s.setColorAt(c,v2.setHex(a))),s.castShadow=t,s.receiveShadow=!0,this.add(s)}return this.batches.clear(),this}}const v2=new ct;function me(n,e=0,t=0,i=0){const r=new ar;return r.position.set(e,t,i),n.add(r),r}function Yc(n,e,t,i,r,o,s,a,c=0){const l=new Dt(hh,typeof e=="number"?new No({color:e}):e);return l.position.set(t,i,r),l.scale.set(o,s,a),l.rotation.y=c,n.add(l),l}function Oo(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new gm(i);return r.colorSpace=Fn,r.anisotropy=4,r}const y2=new Ls(1,1);function ko(n,e,t,i,r,o,s,a=0,c=!1){const l={map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new Dt(y2,c?new No(l):new Ln(l));return h.position.set(t,i,r),h.scale.set(o,s,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const jc=new Map;function bt(n,e,t,i,r,o,s,a=0,c="#123640",l="#fff4dd"){const h=[e,c,l,o/s].join("|"),u=Math.min(512,Math.round(128*o/s));return jc.has(h)||jc.set(h,Oo(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(e,u/2,69,u*.916)})),ko(n,jc.get(h),t,i,r,o,s,a,!0)}function Bo(n,e,t,i,r,o,s,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(Q,t+l*(o+.02)/2,i,r,.02,s+.04,.2),n.box(Q,t,i+l*(s+.02)/2,r,o,.02,.2);const h=bt(n,e,t,i,r+l*.1,o,s,l===1?0:pe,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}let M2;const b2=()=>M2??(M2=Oo(128,128,n=>{const e=n.createRadialGradient(64,64,1,64,64,64);e.addColorStop(0,"rgba(29,20,26,.79)"),e.addColorStop(.55,"rgba(35,23,33,.5)"),e.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)}));function As(n,e,t,i,r,o,s=1){const a=ko(n,b2(),e,t,i,r,o);return a.rotation.x=-pe/2,a.material.opacity=s,a}let Jc=783;const ke=()=>(Jc=Math.imul(1664525,Jc)+1013904223>>>0,Jc/4294967296),Hn=n=>n[Math.floor(ke()*n.length)];function lp(n,e,t,i,r=!1){const o=me(n,e,t,i),s=2309476,a=r?16740886:s;if(r)for(const c of[-1,1])o.box(Ze,.145,1.188,c*.136,.024,.469,.048);return o.box(a,0,1.097,0,.295,.668,.421),o.box(r?Ze:Q,0,.943,0,.307,.068,.438),o.cyl(13207889,0,1.563,0,.147,.279,"y",8),o.box(14590318,.13,1.543,0,.086,.062,.054),o.cyl(r?s:Xe,0,1.739,0,.178,.166,"y",10,.746),o.cyl(r?s:Xe,.027,1.685,0,.208,.039),o}function yi(n,e,t,i,r=!1){const o=lp(n,e,t,i,r),s=2309476;for(const a of[-1,1])o.box(Re,.046,.083,a*.128,.309,.169,.151),o.box(s,0,.474,a*.122,.212,.693,.182,0,0,a*.068),o.box(Ze,0,.296,a*.121,.221,.047,.191),o.box(s,-.024,1.131,a*.258,.159,.431,.145,0,0,-.128),o.box(s,.09,.864,a*.257,.35,.15,.14,0,0,-.4),o.box(Xe,.263,.82,a*.253,.138,.143,.128);return o.finish()}function S2(n){const e=me(n),t=[],i=[],r=[],o=1334162,s=16758312,a=1455180;for(const c of[-1,1]){const l=me(e,0,0,c*8.8);l.box(Q,0,.91,0,2.52,.65,16.95);for(const h of[-6,6]){l.box(Re,0,.58,h,2.21,.64,3.2);for(const u of[-1,1]){const f=me(l,0,.442,h+u);for(const p of[-1,1])f.cyl(Me,p*.757,0,0,.44,.15,"x",16),f.cyl(Q,p*1.094,0,0,.331,.16,"x"),f.box(Me,p*1.181,0,0,.031,.083,.329);r.push(f.finish(!1))}}l.box(o,0,1.33,0,2.95,.62,17.12),l.box(Ze,0,2.67,0,2.96,2.23,17.08),l.box(Tt,0,1.76,0,2.974,.146,17.13),l.box(a,0,2.83,0,2.982,1.09,17.12),l.box(Me,0,3.87,0,2.88,.25,17.13),l.box(Q,0,4.09,0,2.23,.21,5.46);for(let h=-6;h<=6;h++)l.box(Me,0,4.2,h*.355,2.29,.052,.116);l.box(Re,0,2.36,-c*8.567,2.324,2.72,.415),l.box(s,0,2.36,c*8.572,2.914,2.38,.123),l.box(a,0,2.902,c*8.655,2.808,1.265,.083),l.box(Re,0,1.01,c*8.688,1.011,.31,.21),bt(l,"GÖMÖRI",0,3.42,c*8.711,1.496,.256,c>0?0:pe,"#142131","#ffce4f");for(const h of[-1,1]){l.box(Yt,h*.668,2.82,c*8.71,1.205,.854,.04),l.cyl(c>0?Ze:Tt,h*1.045,1.862,c*8.676,.165,.099,"z");for(const u of[-7.77,-6.52,-3.22,-1.61,0,1.61,3.22,6.52,7.77])l.box(u===1.61||u===-3.22?6718357:Yt,h*1.499,2.84,u,.027,.885,Math.abs(u)>4?1.12:1.48),l.box(Re,h*1.517,3.02,u,.015,.039,Math.abs(u)>4?1.12:1.48);bt(l,"2",h*1.5,2.034,-3.53,.31,.334,h*pe/2,"#145b92");for(const u of[-4.91,4.91]){l.box(Re,h*1.511,2.39,u,.055,2.493,1.586);const f=me(l,h*1.489,1.207,u);f.box(Me,h*.727,-.414,0,1.464,.096,1.602,0,0,-h*.46);for(let p=0;p<4;p++)f.box(p%2?Q:s,h*(.173+p*.354),-.16-p*.163,0,.369,.061,1.59);i.push({tread:f.finish(),side:h});for(const p of[-1,1]){const g=me(l,h*1.553,0,u);g.box(Tt,0,2.389,0,.068,2.425,.734),g.box(Yt,h*.039,2.827,0,.02,.89,.55),g.box(s,h*.065,1.989,p*-.185,.036,.078,.176),t.push({door:g.finish(),side:h,dir:p,z:u})}}}if(c<0){for(const h of[-1,1]){const u=h*.52;l.line(Tt,oe(u,4.23,1),oe(u,5.081,-.57),.067),l.line(Tt,oe(u,5.081,-.57),oe(u,5.697,1.31),.055)}l.box(Re,0,5.71,1.31,2.1,.106,.221)}l.finish()}return e.finish(),c=>{const l=kr(c);if(e.visible=!!l,!l)return;e.position.set(l.sign>0?Zn:bn,0,l.z),e.rotation.y=l.sign>0?0:pe;const h=Be(Math.min(c.serviceTime-wr,wr+Xh-c.serviceTime)*1.4,0,1);for(const{door:u,side:f,dir:p,z:g}of t)u.position.z=g+p*(.385+(f>0?.699*h:0));for(const{tread:u,side:f}of i)u.visible=f>0&&h>0,u.scale.x=h;for(const u of r)u.rotation.x=l.sign*l.z/.442}}function w2(n){const e=me(n,(Zn+bn)/2,0,19);e.box(11181708,0,.006,0,4.59,.69,71),e.box(14338998,0,.372,0,4.67,.11,71);for(const t of[-1,1]){e.box(16762966,t*1.949,.438,0,.115,.018,70.88);for(let i=-34;i<=34;i+=2)e.box(Ze,t*2.332,.263,i,.042,.279,1.86);e.box(3369840,t*.92,4.426,0,2.018,.128,30,0,0,t*.157),e.box(1524568,t*1.91,4.502,0,.075,.285,30.12);for(const i of[-12,0,12])e.line(sn,oe(0,3.079,i),oe(t*1.833,4.371,i),.104),e.box(16777197,t*1.17,4.237,i+2,.15,.067,2.574);for(const i of[-27,27])e.box(Q,t*.88,3.045,i,1.841,.101,.094),Bo(e,t>0?"1":"2",t*1.19,2.555,i,.687,.699,"#134677","#fff7d4");bt(e,"GÖMÖRI",t*.078,2.34,0,4.36,.752,t*pe/2,"#154879")}for(const t of[-27,-12,0,12,27])e.box(sn,0,2.328,t,.124,3.881,.174),e.box(Re,0,.64,t,.292,.429,.331),Math.abs(t)>20&&e.box(Ze,0,4.184,t,.359,.234,1.216);for(const t of[-8,8]){e.box(12740653,0,.949,t,.94,.112,3.461),e.box(12277284,0,1.15,t,.105,.631,3.461);for(const i of[-1,1])e.box(Q,0,.637,t+i*1.263,.67,.48,.077)}for(const[t,i]of[[-1,6],[1.06,11],[-.88,-14],[.55,-20],[.98,-12.6]])yi(e,t,.425,i).rotation.y=t<0?pe:0;e.finish()}function E2(n,e){n.background=new ct(10476287),n.fog=new Uh(12641535,.005),n.add(new $m(14741247,16763582,1.39));const t=new t1(16773333,3.77);t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),t.shadow.camera.updateProjectionMatrix(),t.shadow.bias=-12e-5,t.shadow.normalBias=.023,n.add(t,t.target),e.shadowMap.enabled=!0,e.shadowMap.type=ad;const i=new Dt(new Ja(385,32,18),new Hi({side:En,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=me(i);for(let o=0;o<28;o++){const s=ke()*pe*2,a=23+ke()*67,c=Math.cos(s)*224,l=Math.sin(s)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+ke()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(s)*58,a+f*.57,l-u*Math.cos(s)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(o,s)=>{i.position.set(o,0,s);const a=Math.round(o*2)/2,c=Math.round(s*2)/2;t.position.set(a-49,68,c-42),t.target.position.set(a,0,c)}}class Xf{constructor(){He(this,"p",[]);He(this,"colors",[])}add(e,t,i,r,o=1){const s=new ct(r);this.p.push(...e.toArray(),...t.toArray(),...i.toArray()),this.colors.push(...s.toArray(),...s.toArray(),...s.multiplyScalar(o).toArray())}build(e,t){const i=new Tn;i.setAttribute("position",new St(this.p,3)),i.setAttribute("color",new St(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:di},o=new Dt(i,t?new No(r):new Ln(r));o.receiveShadow=t,e.add(o)}}const hu=[7840039,6327317,9023525,10008351,4487457,3372832];function Mn(n,e,t,i,r=!1){const o=i*(r?.092:.286);n.cyl(6902070,e,i*.24,t,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,e,i*.484,t,o*.927,i*.291,o*.958,1);const s=r?10:8;for(let a=0;a<s;a++){const c=a/s,l=a*2.39,h=r?(.9-.37*c)*o:o*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*o:o*(1-c*.86);if(n.stone(Hn(a<3?[4284707,3626786,5270818]:hu),e+f*Math.sin(l),u,t+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&e>-34&&e<33){const p=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],e+f*Math.sin(l)+h*.812*Math.sin(p),u+h*.31,t+f*Math.cos(l)+h*.846*Math.cos(p),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function Cn(n,e,t,i){for(let r=-1;r<=1;r++)n.stone(Hn(hu),e+ke()*.35,i*.305,t+r*i*.48,i*.64,i*(.58+ke()*.29),i*.66,1,ke()*pe)}function T2(n){const e=new Xf;for(let r=0;r<2;r++){const o=[];for(let s=0;s<4;s++){const a=[];for(let c=0;c<132;c++){const l=c*pe/66,h=108+r*69+s*24+ke()*12,u=s===0?-6:s*(4+r*1.9+Math.sin(l*5+r)*1.74+Math.cos(9*l)*1.16)+ke()*6;a.push(oe(Math.cos(l)*h,u,Math.sin(l)*h+38+Math.max(0,Math.sin(l))**4*145-Math.max(0,-Math.sin(l))**6*163))}a.push(a[0]),o.push(a)}for(let s=0;s<3;s++)for(let a=0;a<132;a++){const[c,l,h,u]=[o[s][a],o[s+1][a],o[s+1][a+1],o[s][a+1]],f=r?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];e.add(c,l,h,Hn(f)),e.add(c,u,h,Hn(f))}}e.build(n,!1);const t=me(n);t.box(9546298,0,-.522,30,479,.5,650);for(let r=0;r<300;r++){const o=ke()*2*pe,s=88+ke()*18,a=s*Math.sin(o);t.stone(Hn(hu),a>-10&&a<34?a<5?-11:35:Math.cos(o)>0&&a<-24?Math.min(-48,a):a,3,s*Math.cos(o)*1.72+33+Math.max(0,Math.cos(o))**4*98,3+ke()*3,4+ke()*8,6,1,r)}t.finish(!1);for(let r=-75;r<155;r+=25){const o=me(n);for(let s=0;s<7;s++){const a=r+ke()*25;Math.abs(a-it)>7&&Mn(o,35+ke()*8,a,7+ke()*10,s%2===0),Math.abs(a-it)>6&&Mn(o,-50-ke()*10,a,7+ke()*11,s%2===1)}for(let s=0;s<3;s++){const a=r+s*8.1+2;a<55&&Mn(o,-28-ke()*4,a,10+ke()*9,!0),(a<3||a>49&&Math.abs(a-it)>7)&&Mn(o,31+ke()*7,a,7+ke()*9,!0),a>44&&a<141&&Math.abs(a-it)>7&&Math.abs(a-89)>10&&Math.abs(a-119)>11&&Mn(o,a<60?-26.55:-6.55,a,8+ke()*5,!0),a<-6&&Mn(o,-23-ke()*7,a,8+ke()*8,s%2===0)}for(let s=0;s<13;s++){const a=r+ke()*25;(a>38||a<0)&&Cn(o,29.2,a,.83+ke()),(a<4||a>37&&a<58)&&Cn(o,-25,a,1.05+ke()),a>36&&Math.abs(a-it)>6&&Cn(o,-4.35,a,.65+ke()*.68)}o.finish()}const i=me(n);for(let r=0;r<15;r++){const o=181+r*5.2;Mn(i,33+ke()*6,o,9+ke()*8,r%2===0),Cn(i,29.2,o,1.2+ke())}for(let r=0;r<6;r++)Cn(i,-8.7,172+r*2.1,1.26);for(let r=0;r<4;r++)Mn(i,-25,161+4.68*r,9+r*1.81,!0);i.finish();for(let r=-55;r<248;r+=18){const o=new Xf;for(let s=0;s<2900;s++){const a=r+ke()*18,c=a>0&&s%2===0,l=(ke()>.5?1:-1)*(1.63+ke()**1.65*5.76),{x:h,z:u}=We(a,c&&a>an?"grain":c,l);if(a>149&&(h<-15&&u<197||h<-9.24&&u>203||h<-6&&u<167||h<-1.7&&u>241||h<-4&&Math.abs(h-We(u+5.1,"grain").x)<2.2||a>191&&h>-1.8)||Math.abs(h)<1.68||u>Jt&&Math.abs(h-We(u+Math.min(.62,(u-Jt)*.021),"three").x)<1.8||Math.abs(h-Sn)<1.78||Math.abs(h-Zn)<1.73||h<-6.3&&Math.abs(u-it)<5.4||h<-19.8&&u>80||u>77.95&&u<102.14&&Math.abs(h+15.384)<.91||h<-5.8&&u>2&&u<24||!c&&a>0&&Math.abs(h-We(a+a/65*3).x)<1.86)continue;const f=(.102+ke()**2*.389)*Math.min(1,Math.abs(l)-1.25),p=Hn([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let g=0;g<4;g++){const x=ke()*pe*2,m=f*(.58+ke()*.73),d=h+g*.067-.115,_=u+ke()*.12;o.add(oe(d-.044,-.278,_),oe(d+.051,-.274,_-.033),oe(d+.134*Math.sin(x),m-.273,_+.13*Math.cos(x)),p,1.68)}if(s%15===0){const g=f-.28;o.add(oe(h-.016,-.27,u),oe(h+.016,-.27,u),oe(h,g,u),6058788),o.add(oe(h-.082,g+.036,u),oe(h+.075,g+.063,u),oe(h,g-.024,u+.051),Hn([16758042,16767555,16770448,14765856]))}}o.build(n,!0)}}function A2(n){const e=lp(n,0,-.051,0,!0),t=2309476,i=.34,r=1.3,o=[-1,1].map(s=>{const a=me(e,0,.8,s*.12);a.box(t,0,-.34,0,.213,.734,.176),a.box(Ze,0,-.51,0,.216,.046,.182),a.box(Re,.045,-.72,0,.309,.163,.154),a.finish();const c=me(e,0,r,s*.245);c.box(t,i/2,0,0,i+.085,.157,.151),c.finish();const l=me(c,i);return l.line(t,oe(0,0,0),oe(i,0,-s*.117),.136),l.box(Xe,i,0,-s*.117,.149,.147,.14),l.finish(),{side:s,leg:a,arm:c,elbow:l}});return e.finish(),(s,a)=>{const c=Math.min(a,Qh-a,3),l=Be(c/1.5,0,1),h=Math.sin((c<1.5?2:4)*pe*c/1.5),u=Be((c-.9)/.6,0,1),f=pe-.93,p=.496;e.position.x=si.lerp(4.99,s.x-p*Math.cos(f),l),e.position.z=si.lerp(2.346,s.z+p*Math.sin(f),l),e.rotation.y=pe-.93*u;const g=s.y-e.position.y-r,x=Math.acos(Be(Math.hypot(p,g)/(2*i),0,1));for(const{side:m,leg:d,arm:_,elbow:b}of o)d.rotation.z=m*h*.34,_.rotation.z=si.lerp(-1.62-m*h*.24,Math.atan2(g,p)-x,u),b.rotation.z=si.lerp(1.04,2*x,u)}}function R2(n){const e=We(Wn,"oil"),t=me(n,e.x,0,e.z),i=1474161;t.box(11972e3,8.6,-.224,0,13.6,.332,33),t.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let u=-8;u<=8;u++)t.box(9799540,8.6,-.057,u*2,13.6,.01,.022);for(let u=0;u<19;u++)t.box(10130824,14.88,.74,u*2-19,.23,2.09,1.959),t.box(11445399,14.88,1.723,u*2-19,.332,.15,2);t.cyl(sn,7.62,1.017,0,.16,18.6,"z");for(let u=-1;u<=1;u++){const f=u*8.83;t.cyl(9471094,11.13,.27,f,3.51,.68,"y",24),t.cyl(16773072,11.13,6.11,f,3.23,11,"y",24),t.cyl(i,11.13,8.61,f,3.254,1.729,"y",24);for(const p of[1.38,3.57,6.32,11.54])t.torus(12433060,11.13,p,f,3.248,.04,"y");t.cyl(Me,11.13,12,f,3.27,.84,"y",24,.191),t.cyl(Q,11.13,12.51,f,.61,.184);for(const p of[12.13,12.64])t.torus(Xe,11.13,p,f,3.123,.038,"y");for(let p=0;p<14;p++)t.cyl(Xe,11.13+Math.cos(p*pe/7)*3.123,12.14,f+Math.sin(p*pe/7)*3.123,.036,1.08);bt(t,"L 0"+(u+2),7.836,8.617,f,1.835,.934,-pe/2,"#126256"),t.cyl(sn,8.075,1.017,f,.128,.97,"x"),t.cyl(Xe,7.967,1.017,f,.221,.09,"x");for(const p of[-1,1])t.cyl(Me,11.13+p*.353,6.329,f-3.424,.047,12.72);for(let p=0;p<33;p++)t.cyl(Me,11.13,p*.374+.34,f-3.424,.032,.71,"x")}for(const u of[-4.24,4.24]){t.box(i,6.8,2.777,u,.199,5.74,.229),t.box(i,4.64,5.48,u,5.136,.227,.229),t.line(i,oe(6.8,3.175,u),oe(4.72,5.486,u),.16,.16);for(let f=0;f<8;f++)t.box(f%2?Re:Xe,6.8,.127+f*.208,u,.224,.209,.247);t.box(Me,4.048,5.279,u,1.505,.12,.32),t.box(Ze,4.048,5.21,u,1.475,.053,.293)}t.box(3114872,4.77,5.74,0,5.93,.28,9.8),t.box(sn,4.77,5.508,-4.858,5.918,.963,.13),bt(t,"L   •   ÉTOLAJ",4.77,5.52,-4.958,5.463,.784,pe,"#125549"),t.box(sn,1.85,5.47,0,.146,.833,9.873),bt(t,"L   •   OLAJ",1.746,5.47,0,3.589,.674,-pe/2,"#125549"),t.box(9209986,5.49,.198,1,3.15,.534,1.695),t.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let u=0;u<8;u++)t.cyl(3233408,5.27+.126*u,.934,1,.468,.048,"x",12);t.cyl(sn,6.87,1.017,1,.131,1.535,"x"),t.cyl(Me,4.384,1.179,1,.187,.914,"x"),t.cyl(Xe,3.918,1.179,1,.249,.095,"x"),t.cyl(Q,4.67,1.56,1,.055,.728),t.torus(Tt,4.67,1.936,1,.206,.032,"y"),t.box(Q,5.73,.84,-1.495,.126,1.838,.12),t.box(Me,5.73,1.437,-1.495,.669,.848,.429),t.box(Yt,5.73,1.574,-1.725,.516,.232,.06);for(const u of[-.14,.14])t.cyl(u<0?Tt:sn,5.73+u,1.292,-1.737,.069,.104,"z");const r=me(t,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),t.box(Q,-ri(.52),.682,0,.099,1.84,.105),Bo(t,"L",-ri(.52),1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const u of[-1.2,1.2])t.box(Xe,2.567,-.09,u,1.611,.036,.144);t.box(11227951,-8,3.65,29,37,7.83,12),t.box(4547957,-8,7.79,29,38,.351,13.54);for(let u=-3;u<=3;u++){t.box(Yt,u*5-8,4.4,22.93,4.316,3.89,.172);for(let f=-3;f<=3;f++)t.box(Me,u*5-8+.61*f,4.4,22.817,.071,3.92,.089);t.box(Me,u*5-8,4.4,22.812,4.423,.083,.091)}for(let u=0;u<22;u++){const f=-72+4.19*u;u%2===0&&Mn(t,-9.89,f,10+Math.sin(u)*3,!0),Cn(t,-7.84,f,1.859)}t.box(Q,3.829,.475,2.186,.078,1.071,.086),t.box(Me,3.829,.019,2.186,.283,.1,.242),t.cyl(Xe,3.809,1.08,2.186,.143,.168,"x");const o=A2(t);yi(t,5.332,-.053,-2.2).rotation.y=-1.141,t.finish();const s=Array.from({length:18},(u,f)=>{const p=new Dt(new Lr(.084,.084,1,9),new No({color:f%5===0?12749880:2961972}));return t.add(p),p}),a=oe(0,1,0),c=me(t);c.cyl(Me,0,0,0,.136,.224,"x"),c.finish();let l=-1,h=0;return u=>{const{time:f,hose:p,tonnes:g}=$d(u);if(f===l&&(!f||u.car===h))return;l=f,h=u.car,r.scale.x=Math.max(.01,g/yh);const x=f>0?u.car-Wn:0,m=oe(3.889,1.179,1),d=oe(3.618-1.868*p,1.08+.335*p,2.186+p*(x-1.186));c.position.copy(d),o(d,f);const _=m.clone().lerp(d,.5);_.y=-.42+.623*p,_.x-=.47*(1-p);const v=new Dd(m,_,d).getPoints(s.length);s.forEach((E,A)=>{const R=v[A],C=v[A+1];E.position.lerpVectors(R,C,.5),E.scale.y=R.distanceTo(C)+.018,E.quaternion.setFromUnitVectors(a,C.clone().sub(R).normalize())})}}const Va=oe(0,1,0),gr=.34;function qf(n,e){const t=me(n),i=me(n),r=me(n);t.name=e+" shoulder",i.name=e+" elbow",r.name=e+" glove",t.box(2373972,0,gr/2,0,.165,gr+.057,.162),t.box(Ze,0,.215,0,.171,.054,.168),i.box(2373972,0,gr/2,0,.149,gr+.064,.153),r.box(Xe,0,0,0,.154,.145,.148),t.finish(),i.finish(),r.finish();const o=oe(0,0,0);return(s,a,c)=>{o.subVectors(a,s);const l=Math.min(o.length(),2*gr);return o.normalize(),r.position.copy(s).addScaledVector(o,l),c.addScaledVector(o,-o.dot(c)).normalize(),i.position.copy(s).addScaledVector(o,l/2).addScaledVector(c,Math.sqrt(Math.max(0,gr*gr-l*l/4))),t.position.copy(s),t.quaternion.setFromUnitVectors(Va,o.subVectors(i.position,s).normalize()),i.quaternion.setFromUnitVectors(Va,o.subVectors(r.position,i.position).normalize()),r.position}}function C2(n){const e=me(n),t=me(n),i=yi(t,0,-.84,0,!1),r=2373972,o=[-1,1].map(f=>{const p=me(e,f*.102,.819,0);return p.box(r,0,-.34,0,.176,.731,.227),p.box(Ze,0,-.511,0,.18,.049,.23),p.box(Re,0,-.735,-.041,.173,.16,.318),p.finish()}),s=me(e,0,.826,0);s.box(r,0,.112,0,.427,.364,.298),s.box(16738321,0,.309,0,.455,.553,.326),s.box(Ze,0,.181,0,.461,.061,.337);for(const f of[-.139,.139])s.box(Ze,f,.389,0,.048,.407,.337);s.cyl(13337922,0,.645,0,.085,.186);const a=me(s,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const f of[-.068,.068])a.box(Re,f,.15,-.136,.028,.032,.023);a.cyl(r,0,.271,0,.177,.154,"y",10,.78),a.cyl(r,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const c=qf(e,"Grip"),l=qf(e,"Flag"),h=me(e);h.cyl(Q,0,.273,0,.02,.865);const u=new Dt(new Wi(.475,.461,.03),new Ln({color:16764185}));u.position.set(.238,.464,0),h.add(u);for(const f of[.66,.268])h.box(2106674,.238,f,0,.478,.038,.041);return h.finish(),h.scale.setScalar(.78),s.rotation.order="YXZ",s.finish(),e.finish(),(f,p,g,x)=>{const m=p.person.stepCar,d=f.signalling||p.manual;if(t.visible=!!x&&(g||d),x&&t.visible)if(x.seated){const S=f.signalling||p.manual&&lh(f)?1:si.smoothstep(Math.abs(x.headX),1.12,2),y=d?p.person.corner.side:Math.sign(x.headX);t.position.set(y*(.664+.44*S),2.481+.136*S,3.255+.115*S).applyQuaternion(x.engine.quaternion).add(x.engine.position),t.rotation.set(0,x.engine.rotation.y,-y*.884*S,"YXZ"),i.rotation.y=f.dir>0||f.signalling?-pe/2:pe/2}else t.position.copy(x.pos),t.position.y=.712,t.rotation.set(0,x.yaw,0),i.rotation.y=pe/2;const _=!p.deployed;if(e.visible=g||!d,!e.visible)return;h.visible=p.showingFlag(f);const b=p.person,{end:v}=b.corner,E=_?1:p.climb;s.position.x=E*.08;const A=E?b.corner.side:Math.sign(b.pos.clone().sub(b.wagon.position).applyAxisAngle(Va,-b.wagon.rotation.y).x)||b.corner.side,R=p.walking?Math.sin(f.elapsed*9):0;e.position.copy(_?b.stepPoint():b.pos).setY(-.128+(rp+.128)*E);const C=S=>oe(S,.49,0).applyQuaternion(s.quaternion).add(s.position);if(a.rotation.x=_&&lh(f)?-.2:p.working?-.42:0,E||h.visible){const S=E?-Math.cos(p.facing)*v:-v,y=S<0?-1:1,P=si.smoothstep(Math.abs(S),0,.98),N=y*P;e.scale.set(A,1,v),e.rotation.y=E?m.rotation.y:b.wagon.rotation.y,s.rotation.set(0,pe/2+1.42*N,0),a.rotation.y=.155*N,o.forEach((Y,ee)=>{Y.position.set((ee?1:-1)*.079*N,.819,(ee?-1:1)*(.112-P*.039)),Y.rotation.set(E<1&&ee===1?-.45*Math.sin(E*pe):0,pe/2+1.19*N,0,"YXZ")});const G=1.42*P,j=oe(Math.sin(G),0,y*Math.cos(G)),V=oe(-Math.cos(G),0,y*Math.sin(G)),q=E?oe(Ga-ah-(1-E)*.52,1.14+(1-E)*.41,ch*N):oe(-.3,.693,.09*y),J=C(y*.246),W=Y=>oe(-.36,-1,Y*y*.8);c(J,q,W(-1));const ue=h.visible?p2(au(f),f.elapsed):{x:.15,y:-.625,tilt:0},be=C(-y*.246),B=si.smoothstep(P,0,.87),Ge=h.visible?.37:.14,$e=ue.y,lt=oe(0,1.316+$e,0).addScaledVector(j,.319+ue.x*.49).addScaledVector(V,Ge),rt=j.clone().multiplyScalar(.19).addScaledVector(Va,-Ge).addScaledVector(V,$e);B<1&&(lt.lerp(oe(0,q.y,0).addScaledVector(V,ah-Ga+(1-E)*.52),1-B),rt.lerp(W(1),1-B)),h.position.copy(l(be,lt,rt)),h.scale.x=.78*(.06+.94*B),h.rotation.set(0,-.54*N,ue.tilt*.32*P,"YXZ")}else{e.scale.set(1,1,1),e.rotation.y=b.yaw,a.rotation.y=0,s.rotation.set(p.working?-.41:0,0,0),o.forEach((y,P)=>{y.position.set(P?.102:-.102,.819,0),y.rotation.set((P?-1:1)*R*.49,0,0)});const S=p.working?.57+Math.sin(p.working*11)*.043:0;for(const y of[-1,1]){const P=C(y*.248),N=oe(y*.306,.692+.05*R**2+S*.53,-.06-y*R*.235-S);(y>0?c:l)(P,N,oe(y*.43,-.5,1))}}}}function P2(n){const e=me(n,0,0,zn),t=10765609,i=14923654,r=3557976;e.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const c of[-1,1]){e.box(12564130,c*2.34,-.12,0,2.32,.164,20.6),e.box(Xe,c*1.99,-.031,0,.061,.008,20.6),e.box(7616289,c*3.195,2.83,0,.338,5.99,20.7),e.box(t,c*3.199,2.801,10.25,.365,5.89,.31),e.box(Me,c*3.087,2.62,10.624,.276,5.29,.24),e.box(i,c*3.065,2.592,10.422,.19,5.415,.167);for(let l=0;l<6;l++){const h=l*4-10;if(e.box(i,c*3.2,2.895,h,.331,5.97,.39),e.box(6903629,c*3.162,.418,h,.44,1.005,.5),l!==5){e.box(1455426,c*3.287,3.283,h+2,.168,2.838,2.97);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)e.box(9682120,c*3.152,3.283+.92*f,h+2+.944*u,.06,.858,.879);e.box(i,c*3.12,1.833,h+2,.299,.119,3.19),e.box(Me,c*2.284,5.54,h+2,.36,.185,2.4),e.box(16774353,c*2.284,5.419,h+2,.273,.074,2.28)}}for(let l=0;l<5;l++)e.box(l%2?Re:Xe,c*3.027,.16+l*.278,10.526,.217,.275,.123);e.box(r,c*1.89,6.531,0,4.04,.22,21.9,0,0,-c*.393),e.box(Me,c*1.89,6.534,10.976,4.04,.295,.086,0,0,-c*.393);for(const l of[-10,-6,-2,2,6,10])c===1&&e.box(Q,0,5.843,l,6.98,.19,.173),e.line(Q,oe(c*3.22,5.841,l),oe(0,7.18,l),.138,.119),e.line(Q,oe(c*2.17,5.83,l),oe(0,7.06,l),.092,.086)}for(const c of[-1,1])e.profile(t,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,c*10.24,.333),e.box(1650489,0,5.196,10.478*c,5,.18,.216);e.box(t,0,2.81,-10.25,6.704,5.825,.324),bt(e,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),bt(e,"D",0,3.55,-10.004,1.541,.711),e.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const c of[-1,1]){e.box(Q,c*.752,.477,-9.62,.149,1.089,.451),e.box(Ze,c*.842,1.013,-9.228,.57,.321,.035);for(const l of[-6.8,-4.1,3.2]){c===1&&e.box(sn,2.977,.634,l,.211,1.302,1.874),c===1&&e.box(11302983,2.977,1.32,l,.251,.105,1.974);for(let h=0;h<4;h++)e.box(Me,2.865,.312+h*.232,l+c*.431,.092,.045,.214)}}e.cyl(Q,0,5.196,9.895,.065,5.94,"x"),e.cyl(Xe,-2.92,5.196,9.895,.245,.136,"x"),e.box(Q,-2.942,3.1,10.116,.272,4.26,.09);for(const c of[-1,1])e.cyl(Me,-2.925+.085*c,3.118,9.87,.018,4.1);e.torus(Xe,-2.925,1.04,9.87,.085,.023);const o=me(e,-2.876,1.54,9.87);o.cyl(Xe,0,0,0,.056,.424);for(const c of[-1,1])o.cyl(Re,0,c*.19,0,.065,.042);o.finish();const s=new Vh(16770222,32,13);s.position.set(-1,5.11,2),e.add(s),e.finish();const a=[-1,1].map(c=>{const l=me(e,0,0,10.725);l.box(sn,0,2.59,0,3.06,5.23,.158);for(let h=0;h<9;h++)l.box(2380871,0,.34+.554*h,0,3.06,.036,.194);for(const h of[.148,2.6,5.067])l.box(Q,0,h,0,3.065,.084,.221);l.box(Re,-c*1.304,1.427,0,.106,.452,.263);for(const h of[-1,1])l.box(9289674,h*.496,3.682,0,.93,.954,.214);return l.finish()});return c=>{const l=c.shedDoors;o.position.y=1.54-.29*Math.sin(l*Math.PI*6)**2,a.forEach((h,u)=>{const f=u?1:-1;h.rotation.y=f*l*Math.PI/2,h.position.set(f*(3.063-1.53*Math.cos(h.rotation.y)),0,10.725+1.53*Math.sin(l*Math.PI/2))})}}const Kf=2383954,L2=3569512;function Zc(n,e,t,i,r=!1){const o=Oo(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,pe*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*pe*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(Re,e,t,.014,i*1.144,.052,"z",32),n.torus(Me,e,t,.043,i*1.037,.006),ko(n,o,e,t,.048,2*i,2*i);const s=me(n,e,t,.052);return s.box(Ze,0,.338*i,0,.054*i,1.11*i,.003),s.cyl(6839376,0,0,.006,i*.127,.012,"z"),s.finish(!1)}function D2(n){const e=new Map;function t(_,b,v,E,A,R,C,S){const y=new Dt(new Wi(R,C,S),new Ln({visible:!1}));y.position.set(v,E,A),_.add(y),e.set(y,b)}n.box(Q,-.731,2.511,1.639,.104,.625,.108),n.cyl(Q,-.731,2.673,1.765,.047,.352,"z");const i=me(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let _=0;_<3;_++)i.box(15504922,0,0,0,.02,.46,.019,0,0,_*pe/3);i.cyl(tr,0,0,0,.049,.058,"z"),i.cyl(Re,0,.203,.051,.021,.14,"z"),i.finish(),t(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=me(n,.603,2.554,1.958),o=new Vh(16772558,1.43,2.22,1.65);o.position.set(.61,3.633,2.692),n.add(o),r.box(Kf,-.15,-.413,-.185,1.793,.811,.711),r.box(L2,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const s=me(r,0,.206,-.287);s.rotation.x=-.36,s.box(Kf,-.15,0,-.04,1.81,.412,.09),s.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let _=-5;_<=3;_++)for(const b of[-.172,.175])s.cyl(12227671,_*.19,b,.017,.009,.016,"z",6);for(const[_,b,v]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){s.box(1653560,_,b,.014,v,v,.023);for(const E of[-1,1])for(const A of[-1,1])s.cyl(14921059,_+E*(v/2-.016),b+A*(v/2-.016),.032,.011,.015,"z",6)}const a=Zc(s,-.071,.005,.154,!0),c=Zc(s,.231,.047,.092),l=Zc(s,.457,.047,.092);for(const[_,b]of[Ze,Tt,Xe].entries()){const v=-.584+_*.105;s.cyl(Re,v,-.071,.02,.043,.03,"z"),s.cyl(b,v,-.071,.046,.036,.042,"z"),s.cyl(Q,v,.049,.016,.031,.022,"z"),s.line(tr,oe(v,.046,.02),oe(v,.105,.08),.013),s.stone(15315288,v,.106,.082,.022,.022,.022)}t(s,"Battery",-.584,-.071,.067,.096,.105,.079),t(s,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(_=>{const b=new Dt(new Or(.027,16),new Ln);return b.position.set(_,-.071,.069),s.add(b),b.material.color});t(s,"Horn",-.375,-.07,.064,.109,.12,.08),s.box(Re,-.817,.026,.042,.116,.294,.083);for(const _ of[-.085,.125])s.box(Q,-.817,_,.091,.143,.097,.07);for(let _=0;_<5;_++)s.box(Re,-.817,.094+_*.014,.128,.113,.008,.009);for(let _=0;_<20;_++)r.torus(Re,-.83+.041*Math.sin(_*.22),.045,-.118+_*.014,.021,.006);t(s,"Radio",-.817,.013,.106,.15,.315,.124),s.finish(!1),r.box(Q,.369,.035,.046,.234,.06,.331);for(let _=0;_<6;_++)r.box(Ze,.28,.071,.161-_*.045,.045,.004,.007);const u=me(r,.392,.069,.047);u.box(Re,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),t(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const _ of[-1,1])for(const b of[-1,1])r.cyl(Me,-.395+_*.061,.06,.078+b*.061,.012,.018,"y",6),r.cyl(Me,.369+_*.101,.071,.046+b*.143,.013,.018,"y",6);const f=me(r,-.395,.064,.078);f.cyl(Tt,0,.066,0,.053,.117),f.box(Tt,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(Q,0,.16,0,.023,.019),f.finish(!1),t(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Me,-.032,.038,.152,.258,.029,.146),r.box(Re,-.032,.055,.152,.21,.008,.039);const p=me(r,-.032,.056,.152);p.cyl(tr,0,.063,0,.013,.118),p.stone(tr,0,.13,0,.031,.031,.031,1),p.finish(!1),t(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(Ze,.636,.048,.003,.185,.005,.278);const g=Oo(256,256,_=>{_.strokeStyle="#493a32",_.lineWidth=4,_.strokeRect(22,27,212,74),_.strokeRect(99,33,58,68),_.beginPath(),_.moveTo(100,34),_.lineTo(156,98),_.moveTo(156,34),_.lineTo(100,98),_.stroke(),_.beginPath(),_.roundRect(23,157,210,56,25),_.stroke();for(const b of[116,227])for(const v of[47,70,186,209])_.beginPath(),_.arc(v,b,11,0,pe*2),_.stroke()}),x=ko(r,g,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-pe/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const m=Object.entries({delivery:"07   B17",collection:"08   B17",shed:"09   B17",oil:"10   T21",inbound:"11   B17 + G32",outbound:"12   B17 + G32",grain:"13   H43",roundtrip:"14   B17 + G32"}).map(([_,b])=>{const v=bt(r,b,.636,.053,-.095,.151,.042,0,"","#162e32");return v.rotation.x=-pe/2,{job:_,sheet:v}});return t(r,"Order",.635,.055,.003,.188,.042,.296),bt(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(g2,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(e.keys()),keys:e,update(_){i.rotation.z+=Math.max(-.45,Math.min(.45,(_.parked?7.8:0)-i.rotation.z)),h[0].setHex(_.battery?16774574:7365455),h[1].setHex(_.starter?16755220:_.running?4582023:8006689);for(const{job:b,sheet:v}of m)v.visible=b===_.job;o.intensity=_.battery?1.43:0,u.rotation.x=.81-_.power*.28,f.rotation.y=(_.brake-.6)*1.42,p.position.x=-.032-.081*_.dir,a.rotation.z=(.5-Math.abs(_.v)*.18)*1.52*pe,c.rotation.z=(.5-Math.max(0,5*_.air-1.5*_.pressure)/8)*1.52*pe,l.rotation.z=(.5-.48*_.pressure)*1.52*pe}}}const I2=[7361344,8544331,7689538,9728865,8938577],U2=[8615271,10917766,7366758,9799801,6445139,10914420],hp=7882290,wa=We(wn).z;function Ea(n,e,t,i=yo){const r=Math.hypot(t.x-e.x,t.z-e.z)+.003,o=Math.atan2(t.x-e.x,t.z-e.z),s=(e.x+t.x)/2,a=(e.z+t.z)/2;n.box(hp,s,-.068,a,i*.83,.09,r,0,o),n.box(9670279,s,-.019,a,i,.036,r,0,o),n.box(13684176,s,.001,a,i*.7,.004,r,0,o)}function pi(n,e,t,i,r,o=!1,s,a=!1){const c=(r==null?void 0:r.route)??!1,l=a?[]:s?[s]:Tr,h=s?-1/0:wa;for(let u=t;u<i;u+=28){const f=me(n),p=Math.min(i,u+28);for(let g=0;g<40;g++){const x=u+g*.7;if(x>=p)break;const m=We(x,c,e),d=Math.abs(m.z-h)<4.25,_=(E,A,R,C,S,y)=>{const P=We(x,c,e+A);f.box(E,P.x,R,P.z,C,S,y,0,m.yaw)};if(d)continue;const b=!c&&!e?l.find(E=>x>=E.start&&x<E.start+17):void 0,v=b?We(x,b.route).x:0;if(a||!r||m.z>r.start+16.95){_(9732203,v/2,-.287,3.66+Math.abs(v),.23,.821),_(Hn(I2),v/2,-.169,2.63+Math.abs(v),.153,.239);for(const E of[-1,1])if(_(9929575,E*1.88+(E*v>0?v:0),-.318,.394,.131,.798),!o){const A=b&&x-b.start<Ha,R=E*qt;_(A?4277831:5062968,R+v/2,-.097,(A?.77:.286)+Math.abs(v),.037,.167);for(const C of[-1,1])A&&C!==E||_(6641483,R+C*.099+(C*v>0?v:0),-.067,.046,.045,.057)}}if(!(!a&&r&&x-r.start<7))for(let E=0;E<(o?4:15);E++){const A=(ke()-.5)*4.1,R=We(x+(ke()-.5)*.612,c,e+A);if(Math.abs(A)<1.28&&Math.abs(R.z-m.z)<.164)continue;const C=.037+ke()*.073;f.stone(Hn(U2),R.x,-.172-Math.max(0,Math.abs(A)-1.512)*.208,R.z,C,C*.71,C*.93,0,ke()*pe)}}for(const g of[-1,1]){const x=m=>We(m,c,e+g*qt);for(let m=u;m<p;m+=.5){const d=a?void 0:r??(e?void 0:l.find(_=>m>=_.start&&m<_.start+17));if(d&&g===(r?-d.side:d.side)){const _=m-d.start;if(_<Ha)continue;const b=Hf(!!r,ap),v=Hf(!!r,co);if(_+.5>b&&_<v){_<b&&Ea(f,x(m),x(d.start+b)),_+.5>v&&Ea(f,x(d.start+v),x(m+.5));continue}}Ea(f,x(m),x(Math.min(p,m+.5)))}}f.finish(!1)}}function N2(n,e){for(const t of[!1,!0]){const i=e.start+Ii(t),r=t?-e.side:e.side,o=(s,a)=>We(i+s,t&&e.route,r*a);for(let s=-5;s<5;s++){const a=c=>o(c*.4,-qt+.131+(Math.abs(c)===5?.106:0));Ea(n,a(s),a(s+1),.064)}}for(const t of c2()){const i=new ja(t.map(([r,o])=>new de(r*e.side,-o)));for(const[r,o,s]of[[.081,-.11,hp],[.032,-.029,13684176]]){const a=new Ps(i,{depth:r,bevelEnabled:!1});n.part(a,s,0,o,e.start+Ii(!1),1,1,1,-pe/2)}}}function Wa(n,e,t=!1,i){const r=me(n);N2(r,e);const o=t?e===Tr[1]&&n.scale.x>0?-3.78:-3.2:e.name==="J3"?-3.76:-ri(.35,.65),s=e.start+1.04,a=t?e.start-8.75:s;t&&(r.box(Q,o,-.08,(s+a)/2,.076,.064,s-a),r.box(Me,o,.005,a,.304,.267,1.83)),r.box(5326907,o,.024,a,.482,.334,1.58),r.box(Q,o,.197,a,.492,.042,1.61);for(const d of[-1,1])r.box(Me,o+.198*d,.225,a,.033,.021,1.56),r.box(Q,(o+1.45)/2,-.122,e.start+.94+d*.49,1.45-o,.09,.212);r.finish(),As(n,o,-.087,a,1.28,2.16);const c=me(n,0,0,s);for(const d of[-.47,.37]){c.box(Re,(o+.75)/2,-.07,d,.75-o,.044,.075);for(const _ of[-1,1])c.cyl(11308908,_*.54,-.046,d,.054,.028)}c.finish();const l=me(n,o,.572,a);l.cyl(Q,0,-.216,0,.037,.519),l.box(Re,0,.014,0,.391,.388,.391);const h=me(l,0,.014),u=me(l,0,.014);for(const d of[-1,1])h.box(Ze,0,0,d*.202,.067,.291,.012),u.box(Ze,d*.202,0,0,.012,.291,.067);h.finish(),u.finish(),l.finish();const f=!i&&(e.name==="I1"||e.name==="I2")?me(n,lo,.45,1.05):null;if(f){const d=me(n,lo,0,1.05);d.box(Q,0,.118,0,1.04,.57,.5),d.cyl(Re,0,.45,0,.172,.37,"z");for(const _ of[.06,.25])d.box(Xe,0,_,0,1.052,.074,.527);d.box(Q,.52,.55,1.48,.071,1.49,.071),Bo(d,e.name,.52,1.384,1.48,.657,.423),d.box(Re,-lo/2,-.068,0,lo,.05,.094),d.finish(),f.cyl(Xe,0,.507,0,.042,1.081),f.cyl(Re,0,1.06,0,.059,.293),f.cyl(Tt,0,.311,0,.162,.16,"z"),f.name=e.name+" lever",f.finish()}const p=32,g=new Td(new Wi,new No,p*4);g.receiveShadow=!0,n.add(g);const x=new tn;let m=-1;return d=>{const _=i?i(d):sp(d,e);if(_===m)return;m=_,f&&(f.rotation.z=e.side*(_-.5)*1.74),h.rotation.z=u.rotation.x=e.side*pe*_/2,c.position.x=e.side*op*(.5-_);let b=0;for(const v of[!1,!0]){let E=Gf(e,v,0,_);for(let A=1;A<=p;A++){const R=Gf(e,v,A*Ha/p,_),C=Math.hypot(R.x-E.x,R.z-E.z);x.rotation.y=Math.atan2(R.x-E.x,R.z-E.z);for(const S of[!1,!0])x.position.set((E.x+R.x)/2,S?-.011:-.063,(E.z+R.z)/2),x.scale.set((E.width+R.width)*(S?.5:.425),S?.03:.082,C+.004),x.updateMatrix(),g.setMatrixAt(b,x.matrix),g.setColorAt(b++,new ct(S?15066847:6373945));E=R}}g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere()}}function F2(n,e,t,i,r){const o=me(n,e,0,t);o.rotation.y=i,o.box(10065297,0,.043,0,.486,.479,.51),o.cyl(Q,0,.451,0,.081,.663),o.box(Re,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])o.cyl(4014915,0,l,.094,.147,.17,"z",16),o.box(Q,0,l+.142,.169,.279,.024,.301,.113);if(r==="T4"||r==="T3"){o.box(Q,0,1.385,0,.067,.225,.064),o.box(Re,0,1.59,0,.483,.348,.086),o.box(Ze,.022,1.59,.05,.369,.054,.019);for(const l of[-1,1])o.box(Ze,-.13,1.59+l*.057,.052,.185,.052,.022,0,0,l*.72)}bt(o,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),o.finish();const s=l=>{const h=new Dt(new Or(.117,24),new Ln);return h.position.set(0,l,.187),o.add(h),h.material.color},a=s(1.08),c=s(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function O2(n){const e=[],t=new Map,i=me(n);function r(s,a,c,l,h,u=!1){const f=l===Su,p=f?bn-Zn:Sn,g=f?ts:Tr[1],x=Math.asin(l/(2*un))*un;for(const m of[!1,!0]){const d=m?-1:1,_=s+(m?p:0),b=a+(m?l*c:0),v=new _i;v.scale.set(d,1,c*d),v.position.set(_,0,b-g.start*c*d),n.add(v);const E=u&&!m;if(pi(v,0,g.start,g.start+x,g,!0,g,E),!E){pi(v,0,g.start,g.start+17,void 0,!0,g),e.push(Wa(v,g,!0,h));const R=b+17*c*d;t.has(_)||t.set(_,[]),t.get(_).push([Math.min(b,R),Math.max(b,R)])}const A=R=>{const C=We(g.start+x*R/12,g.route);return oe(_+C.x*d,5.78,b+(C.z-g.start)*c*d)};for(let R=0;R<12;R++)i.line(Q,A(R),A(R+1),.008)}}for(const{sign:s,bypass:a,freight:c,fast:l}of Object.values(ms)){r(0,s*a,s,il,u=>u.phase==="runround"&&!sr(u)?si.smoothstep(u.timer,0,1.7)*(1-si.smoothstep(u.timer,33,35)):0);const h=u=>!sr(u)&&(s===1?u.phase==="arrival"&&!u.exchangeDone||u.phase==="departure"&&u.job==="roundtrip":u.phase==="departure"&&u.job!=="roundtrip"||u.phase==="arrival"&&u.exchangeDone&&u.job!=="roundtrip");r(Sn,s*c,s,il,u=>Number(h(u)),!0),r(Zn,s*l,s,Su,u=>Number(h(u)&&(s===1?u.phase==="arrival":u.exchangeDone)))}r(0,Jt,1,Da-Jt,s=>sp(s,Tr[1]));const o=Tr[0];pi(n,0,0,17,void 0,!1,o),t.get(0).push([0,17]),e.push(Wa(n,o));for(const[s,a,c]of[[0,-115,192],[Sn,-104,ms.south.freight],[Zn,-273,304],[bn,-273,304]]){let l=a;for(const[h,u]of t.get(s).sort((f,p)=>f[0]-p[0]))h>l&&pi(n,s,l,h,void 0,s!==0,!1,!0),l=u;pi(n,s,l,c,void 0,s!==0,!1,!0)}return i.finish(!1),e}function k2(n){const e=[-272,-239,-206,-173,-140,-107,-74,-44,-10,26,57,87,118,150,182,214,246,278,304],t=3695686;for(const[i,r]of e.entries()){const o=r>120?3.26:r===26?-11.8:r<-69?-5.4:-4.38,s=bn+3.7;for(const a of[o,s]){n.box(9539457,a,.15,r,.46,.82,.5);for(const c of[-1,1])n.box(t,a+c*.155,3.85,r,.074,7.28,.164);for(let c=1;c<14;c++)n.box(t,a,.32+c*.51,r,.042,.62,.05,0,0,c%2?.55:-.55)}for(const a of[6.92,7.46])n.box(t,(o+s)/2,a,r,s-o+.47,.086,.15);for(let a=0;a<32;a++)n.box(t,o+(s-o)*(a+.5)/32,7.19,r,1.127,.049,.064,0,0,a%2?.501:-.501);for(const[a,c,l]of[[0,-69,119],[Sn,-104,ms.south.freight],[Zn,-272,304],[bn,-272,304]]){r>=c&&r<=l&&(n.cyl(Re,a,6.62,r,.083,.45),n.cyl(t,a,6.14,r,.03,.644),n.box(t,a,5.946,r,1.12,.048,.066));const h=Math.max(r,c),u=Math.min(e[i+1]??r,l);if(!(u<=h)){n.box(5391927,a,5.78,(h+u)/2,.021,.019,u-h);for(let f=0;f<4;f++){const p=x=>oe(a,6.13+.1*(x-2)**2,h+(u-h)*x/4),g=p(f);n.line(Q,g,p(f+1),.013),n.line(Q,g,oe(a,5.79,g.z),.01)}}}}}function B2(n){const e=O2(n);pi(n,0,0,hn,Tr[0]);const t=We(hn),i=new _i;i.position.set(t.x,0,t.z),n.add(i),pi(i,0,0,an-hn,void 0,!1,ha),pi(i,0,0,Wn-hn+16,ha,!1,ha),e.push(Wa(i,ha));const r=We(an),o=new _i;o.position.set(r.x,0,r.z),n.add(o),pi(o,0,0,ds+1-an,void 0,!1,ts),pi(o,0,0,ps+1-an,ts,!1,ts),e.push(Wa(o,ts));const s=me(n);for(const l of[-18,0,Sn,Zn,bn])for(const h of[-1,1]){const u=l+h*.754;s.box(Q,u,-.061,wa,.182,.09,8.6),s.box(12830400,u,.002,wa,.075,.011,8.6),s.box(Re,u-h*.082,.001,wa,.064,.006,8.62)}k2(s);for(const l of[We(190,!1),We(ds),We(Wn+15,"oil"),We(ps,"grain")]){const{x:h,z:u}=l;for(const f of[-1,1]){s.box(Re,h+f*.73,.301,u,.151,1.33,.15);const p=h+f*.73;s.line(Q,oe(p,.805,u),oe(p,.066,u+1.18),.151,.142),s.box(Re,p,.038,u+.6,.182,.112,1.41),s.cyl(Re,h+f*.73,.891,u-.23,.24,.29,"z"),s.box(Ze,h+f*.77,.784,u-.122,.548,.418,.027)}s.box(Tt,h,.784,u,2.622,.419,.218)}s.finish();const a=me(n,-ri(.36),0,-43);a.box(9142387,0,.497,0,.11,1.573,.11),Bo(a,"15",0,1.24,0,.67,.44),a.finish();const c=Yd.map(l=>{const h=Yv(l),u=F2(n,h.x,h.z,h.yaw,l.code);return f=>u(l.clear(f))});return l=>{e.forEach(h=>h(l)),c.forEach(h=>h(l))}}const io=1974567,Ta=3618104,z2=Oo(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let e=-1;e<5;e++)for(const t of[-1,1])n.beginPath(),n.moveTo(384+t*(e*147+10),-10),n.lineTo(384+t*(e*147+140),202),n.stroke()}),up=new Ln({color:16774342}),G2=Oo(128,128,n=>{const e=n.createRadialGradient(64,64,2,64,64,64);e.addColorStop(0,"#fffefa"),e.addColorStop(.3,"#ffca6399"),e.addColorStop(1,"#ff9b2600"),n.fillStyle=e,n.fillRect(0,0,128,128)}),$c=new jm({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function zo(n,e,t=!1,i){V2(n,e);const r=e/2-.63;n.box(Q,0,1.14,0,2.64,.34,r*2),n.box(Re,0,.86,0,1.16,.5,r*1.9);const o=[],s=t?e>Pn?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of s){const c=me(n,0,.46,a);c.cyl(Q,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(tr,l*.748,0,0,.46,.14,"x",32),c.cyl(Q,l*.685,0,0,.489,.035,"x",32),c.cyl(Re,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(Me,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(Ta,l*1.06,.665,a,.19,.37,1.3),n.box(Re,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(Ta,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(Q,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?Q:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}o.push({axle:c.finish(),offset:a}),As(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(Ta,a*1.32,1.2,0,.12,.23,r*2),n.box(t?10102813:Q,0,.91,a*(r-.087),2.8,.73,.17),t&&ko(n,z2,0,.914,a*(r+.003),2.8,.715,a>0?0:pe,!0);for(const l of[-1,1]){const h=l*.88;n.box(Re,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(Me,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(Q,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(Me,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(Q,0,.988,a*(r+.063),.33,.38,.13),n.cyl(Me,0,.99,a*(r+.2),.097,.22,"z"),n.torus(Re,0,.988,a*(r+.317),.094,.047,"x");const c=me(n,0,.983,a*(r+.317));c.torus(Me,0,-.153,0,.074,.026),c.cyl(Q,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(Me,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),!t||a===1?i==null||i.push(c):c.name="Hood coupling";for(let l=0;l<8;l++){const h=pe*l/8;n.cyl(Re,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(Tt,.393,.918,a*(r+.12),.22,.055,.09)}return As(n,0,-.086,0,5.2,e*1.32),o}function Yf(n,e,t,i,r){n.cyl(Re,e,t,i,.173,.18,"z",24),n.cyl(Me,e,t,i+r*.098,.146,.035,"z",24);const o=new Dt(new Or(.118,28),up);o.position.set(e,t,i+r*.12),o.rotation.y=r>0?0:pe,n.add(o);const s=ko(n,G2,e,t,i+r*.128,.64,.64,o.rotation.y);return s.material.blending=sl,s}function H2(){const n=[],e=new ar,t=zo(e,Pn,!0,n);e.box(4802378,0,1.38,0,2.94,.17,10.36),e.box(Me,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){e.box(Ta,c*1.13,.65,0,.5,.76,2.17),e.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])e.box(Q,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])e.box(Q,c*1.08,.69,l,.21,.244,2.48)}const i=me(e,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(Tt,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(Tt,0,2.236,-4.668,.06,1.06,.052);const r=[Yf(e,0,2.41,-4.625,-1)];e.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(Yf(e,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?Wf:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(Ze,c*1.022,2.367,-1.6,.023,.207,5.796),e.box(Ze,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(Q,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])e.cyl(Xe,c*1.411,1.972,l,.027,1.051);e.line(Xe,oe(c*1.411,2.49,-5.04),oe(c*1.411,2.49,1.21),.03),e.line(Xe,oe(c*1.411,2.49,4.03),oe(c*1.411,2.49,4.974),.03);for(const l of[er-.298,er+.298]){e.box(Q,c*1.45,.902,l,.087,1.21,.051),e.cyl(Xe,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])e.cyl(Xe,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])e.box(Q,c*1.423,l,er,.142,.067,.566),e.box(Xe,c*1.498,l+.008,er,.015,.046,.566)}i.finish(),e.cyl(12198171,-.385,3.052,.892,.109,1.29),e.cyl(7743261,-.385,3.65,.892,.13,.059),e.cyl(Q,-.385,3.82,.892,.106,.264),e.cyl(Re,-.385,3.96,.892,.163,.048);const o=[],s=[];e.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;e.box(Tt,0,2.06,l,2.895,1.084,.113),e.box(8725787,0,2.593,l,2.87,.071,.141),e.box(Tt,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])e.box(Tt,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])e.box(io,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){e.box(io,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])e.box(io,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}Yc(e,$c,0,3.214,l,2.54,1.11,.007),e.line(Re,oe(.938,3.795,l-.092),oe(1.194,3.106,l-.092),.015),e.line(Re,oe(1.075,3.459,l-.104),oe(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])e.box(io,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])e.box(io,u+f,3.215,l,.039,1.16,.131);Yc(e,$c,u,3.214,l,1.195,1.134,.007),e.line(Re,oe(u+.225,3.796,l+c*.082),oe(u+.481,3.131,l+c*.082),.013),e.line(Re,oe(u+.437,3.483,l+c*.089),oe(u+.514,2.855,l+c*.089),.016)}e.box(Tt,c*1.399,2.055,2.114,.105,1.09,1.477);const h=me(e);h.box(Tt,c*1.399,2.055,3.387,.105,1.09,1.1),e.box(Tt,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])e.box(Tt,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,p=u<3?e:h;for(const x of[2.62,3.785])p.box(io,c*1.396,x,u,.122,.048,f);const g=Yc(p,$c,c*1.395,3.201,u,.007,1.16,f);u>3&&s.push(g)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(Wf,c*1.484,2.065,3.35,.025,1.014,.893),h.box(Q,c*1.509,2.423,3.702,.062,.047,.203),o.push(h.finish()),bt(e,"D  07",c*1.458,2.245,2.112,.696,.214,c*pe/2,"#351e18")}e.profile(Ze,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),e.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])e.box(2174002,c,2.024,3.01,.595,.18,.578),e.cyl(Q,c,1.843,3.01,.081,.49),e.box(2043447,c,2.401,3.249,.557,.786,.137);const a=me(e,.398,.499,Pn/2);for(let c=0;c<12;c++){const l=h=>oe(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(Re,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:e.finish(),wheels:t,link:n[0],hose:a,doors:o,panes:s,lights:c=>{up.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const uh=10044970,Aa=6893344;function jf(n,e){const t=me(n,e*1.52,2.54);t.box(Aa,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)t.box(i%2?12080177:uh,e*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])t.box(7418913,e*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])t.box(7615778,e*.096,0,i,.077,2.34,.125);for(const i of[-1,1])t.box(8470568,e*.111,0,0,.073,.114,3.62,i*.665);return t.box(Q,e*.178,-.481,1.401,.056,.36,.045),t.finish()}function uu(n,e,t,i){n.box(12219715,e,t+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const o of[-.38,.38])n.box(15446643,e+r*.528,t+.46,i+o,.047,.79,.092),n.box(15051107,e+o,t+.46,i+r*.476,.104,.79,.053);for(const o of[.194,.727])n.box(15315324,e+r*.552,t+o,i,.056,.098,1),n.box(16764297,e,t+o,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,e+r*.429,t+.048,i,.112,.096,1)}function ic(n,e,t){const i=me(n,e*1.55,1.043,-4.69);i.torus(Xe,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(Xe,0,0,0,.035,.45,.021,r*pe/3);i.cyl(Me,0,0,0,.04,.064,"x"),i.cyl(Re,e*.044,.192,0,.022,.098,"x"),n.cyl(Q,e*1.433,1.043,-4.69,.061,.202,"x"),t.push(i.finish())}function V2(n,e){for(const t of po)for(const i of po){const r=sh(e)*i;n.box(Q,t*1.68,.51,r,.554,.089,.687),n.box(Xe,t*1.959,.51,r,.029,.081,.685);for(const o of po){const s=r+o*.275;n.line(Q,oe(t*1.33,1.144,s),oe(t*1.79,.502,s),.047)}for(let o=0;o<8;o++)n.box(Me,t*1.716,.565,r-.259+o*.073,.421,.016,.024);for(const o of po){const s=r+o*ch;n.box(Q,t*1.434,1.932,s,.09,1.355,.096),n.cyl(Xe,t*Ga,1.949,s,.029,1.278);for(const a of[1.33,2.561])n.cyl(Xe,t*1.543,a,s,.028,.17,"x")}n.cyl(Xe,t*Ga,1.713,r,.029,2*ch,"z")}}function W2(){const n=[],e=[],t=new ar,i=zo(t,yt,!1,n);t.box(8802872,0,1.334,0,2.933,.109,11.17);const r=jf(t,-1);jf(t,1);for(const s of[-1,1]){t.box(uh,0,2.543,s*5.543,2.876,2.438,.102),t.box(Aa,0,3.83,s*5.55,2.42,.222,.11);for(const a of[-1.338,-.53,.53,1.338])t.box(Aa,a,2.565,s*5.598,.118,2.4,.1);for(const a of[-1,1]){for(let c=0;c<13;c++)t.box(c%2?uh:10373675,s*1.412,1.458+c*.184,a*3.516,.109,.18,4.07);for(let c=0;c<5;c++)t.box(Aa,s*1.478,2.536,a*(1.506+c*1.013),.081,2.467,.092)}for(const a of[1.36,3.766])t.box(6763043,s*1.495,a,0,.122,.114,11.186);bt(t,"B17",s*1.563,2.965,4.541,1.269,.514,s*pe/2,"#673125"),bt(t,"21 55   150  0417-8",s*1.559,1.74,4.541,1.69,.193,s*pe/2,"#673125"),ic(t,s,e);for(const a of[-1,1])for(let c=0;c<2;c++)(s<0||a<0||c>0)&&uu(t,s*.649,1.394,a*(2.281+c*1.234))}const o=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];t.profile(10067620,o,0,3.783,0,11.357);for(let s=-5;s<=5;s++)t.profile(7502210,o,0,3.801,s*1.125,.045);return{m:t.finish(),wheels:i,door:r,handwheels:e,link:n[0],tail:n[1]}}function X2(){const n=new ar,e=[],t=zo(n,yt,!1,e),i=[];n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const r of[-1,1]){n.part(new Lr(.897,1.316,.56,16),16043150,0,2.635,r*4.559,1,1,1,r*pe/2),n.cyl(16768678,0,2.635,r*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,r*3.39,1.305,.037),n.box(Q,r*1.106,1.528,0,.114,.421,7.222);for(const o of[-.332,.332])n.cyl(Me,r*1.435,2.557,o,.027,3.2),n.line(Me,oe(r*1.435,4.15,o),oe(r*.66,4.56,o),.03);for(let o=0;o<11;o++)n.box(Me,r*1.45,1.213+o*.282,0,.054,.043,.701);for(const o of[-1,1])n.cyl(Me,r*.659,4.295,o,.035,.831),n.box(Me,0,4.697,o,1.344,.057,.056);n.box(Me,r*.658,4.7,0,.052,.041,2),ic(n,r,i),n.cyl(Me,r*1.34,1.415,1,.105,.562,"x"),n.cyl(Q,r*1.615,1.415,1,.158,.091,"x"),n.cyl(Xe,r*1.667,1.415,1,.108,.038,"x"),bt(n,"T21",r*1.325,2.63,1.882,.87,.373,r*pe/2,"#4a4841")}return n.box(Q,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:e[0],wheels:t,handwheels:i}}function ro(n,e,t,i){const r=Ip(e,t,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function Zo(n,e,t){const i=n.m.rotation.y;for(const{axle:r,offset:o}of n.wheels){const s=We(e+o,t),a=s.x-n.m.position.x,c=s.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(e/.46,s.yaw-i,0,"YXZ")}}function q2(n){const e=n===0,t=n===1,i=e?1341877:t?2262135:14109474,r=new ar,o=[10,6,4.2][n],s=e||t?2.34:1.73;if(r.box(i,0,.833,0,o,1.08,s),e){r.box(Ze,0,2.168,0,o,1.59,s),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(Yt,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(Q,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(Q,a,1.673,1.213,1.016,2.369,.066)}else if(t){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(Yt,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(Yt,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(e||t)&&r.box(Yt,o/2,e?2.122:1.987,.542*a,.071,e?1.192:.726,1.03),r.box(Ze,o/2,.883,.632*a,.055,.157,.314),r.box(Tt,-o/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*o*.318;r.cyl(Re,h,l,a*s*.447,l,.285,"z",16),r.cyl(Me,h,l,a*(s*.447+.155),l*.6,.061,"z",12)}}return r.box(Q,o/2,.529,0,.162,.142,s+.032),As(r,0,.009,0,o*1.423,s*1.5),r.finish()}function K2(n){const e=me(n);e.box(Xe,0,.5,0,1.963,.712,1.03),e.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const o of[-1,1])e.cyl(Re,r*.663,.297,o*.469,.293,.18,"z",16),e.cyl(Q,r*.663,.297,o*.571,.162,.073,"z"),e.box(Q,r*.639,1.458,o*.436,.062,1.479,.063);e.box(Q,1.021,1.023,r*.359,.134,2.046,.104),e.box(Re,1.572,.175,r*.285,1.138,.058,.141)}e.box(Q,0,2.165,0,1.553,.09,1.112),e.box(3157813,-.396,1.129,0,.124,.652,.672),e.box(Re,.433,1.024,0,.351,.25,.809),e.cyl(Me,.308,1.256,0,.037,.346),e.torus(Re,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){e.box(16773090,.786,2.066,r*.411,.09,.163,.18),e.box(13383457,-.968,.862,r*.353,.033,.091,.15),e.box(16563218,-.248,.481,r*.529,.814,.425,.034),e.cyl(Me,.664,.294,r*.607,.126,.08,"z");for(let o=0;o<5;o++)e.box(4929828,-.765,.812+.059*o,r*.517,.186,.022,.014)}As(e,0,-.019,0,3.27,1.893,.89),yi(e,-.111,.592,0).scale.set(.845,.84,.845);const i=me(n);return uu(i,0,0,0),i.finish(),e.finish(),{m:e,load:i}}const Ra=-18+3.347;function Y2(n,e,t){const i=e!==-18,r=!i&&t<0,o=e-t*(i?rs:3.39),s=r?me(n,Ra,.54,ni+.71):me(n,o,0,it-t*5.78);s.rotation.y=t>0?pe:0,r?(s.box(Q,0,2.08,-.14,.1,1.28,.17),s.box(Q,0,2.36,-.4,.14,.124,.64)):(s.box(9866624,0,.029,0,.44,.54,.4),s.cyl(Q,0,1.27,0,.068,2.48)),s.box(Ze,0,2.58,0,.556,1.095,.175),s.box(Re,0,2.58,.082,.538,1.038,.112),s.box(Q,0,2.58,-.131,.534,1.027,.113),s.box(Re,0,1.662,0,.452,.52,.16);for(const c of[-1,1])s.box(Ze,0,1.662,.09,.062,.49,.024,0,0,c*.63);const a=[2.81,2.35].map(c=>{s.cyl(4278096,0,c,.139,.212,.142,"z",16),s.box(Re,0,c+.21,.259,.434,.036,.302,.083);const l=new Dt(new Or(.17,20),new Ln);return l.position.set(0,c,.215),s.add(l),l.material.color});return s.finish(),c=>{const l=xn(c,i);a[0].setHex(l?4791062:16720662),a[1].setHex(l?1179509:1060643)}}function j2(n){const e=[-18,0,Sn,Zn,bn].flatMap(c=>[-1,1].map(l=>Y2(n,c,l))),t=me(n);t.box(5657944,0,-.152,it,232,.275,8.416);for(let c=-25;c<=25;c++){const l=c*4.14;(l<-20||l>-15&&l<-2||l>bn+2)&&t.box(Ze,l,-.009,it,2,.009,.1)}for(const c of[-1,1]){for(const l of[-62,65])t.box(11971473,l,-.118,it+c*4.96,77,.39,1.45),t.box(Ze,l,-.011,it+c*3.93,77,.018,.11);for(const l of[-18,Sn]){const h=l<0?l+c*4.244:c>0?bn+4.3:-4.3,u=it-c*4.78;t.cyl(Q,h,1.646,u,.047,3.39);for(const f of[-1,1])t.box(Tt,h,2.68,u,.086,1.845,.247,f*.59),t.box(Ze,h,2.68,u,.094,1.721,.158,f*.59);t.box(Q,h,1.537,u,.296,.506,.667)}t.box(Me,-18+3.347*c,1.44,ni,.31,3.46,.312);for(let l=0;l<6;l++)t.box(l%2?Xe:Re,-18+3.347*c,.071+l*.244,ni,.334,.236,.345)}for(const c of[-1,1])t.box(Q,Ra,.594,ni+c*.503,.118,1.45,.09),t.cyl(Q,Ra,1.31,ni+c*.514,.067,.125,"z");const i=[-1,1].map(c=>{const l=me(n,Ra,1.31,ni+c*.54);l.torus(Xe,0,0,0,.304,.036);for(const h of[0,pe/3,2*pe/3])l.box(Xe,0,0,0,.56,.036,.035,0,0,h);return l.cyl(Q,0,0,0,.092,.17,"z"),l.cyl(Re,0,.272,c*.107,.039,.224,"z"),l.finish()}),r=[-1,1].map(c=>{const l=me(n);l.box(sn,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)l.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return l.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-c*.746),l.finish()});for(const c of[-1,1]){const l=me(n,pa,0,so(c===1));c===1&&(l.rotation.y=pe),l.box(7571330,0,.626,0,.77,1.873,.43),l.box(2636346,0,1.239,-.231,.535,.402,.044),l.cyl(Tt,-.138,1.238,-.289,.075,.092,"z"),l.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),bt(l,"W",0,.773,-.233,.487,.338,pe),l.finish()}yi(t,-14.582,-.196,it-8.354,!0).rotation.y=2.421,yi(t,-21.452,1.383,We(rr).z+3.289,!0).rotation.y=1.951,yi(t,17.76,.362,14.82,!0).rotation.y=pe;for(let c=0;c<3;c++){const l=-26.3-c*.89,h=it+5.51+ke()*.31,u=yi(t,l,.084,h,c%2===1);u.rotation.y=1.35+ke()*.33}t.box(2120092,-27.4,2.61,it+5.836,5.161,.164,1.903);for(const c of[-29.6,-25.2])t.box(Q,c,1.298,it+6.577,.093,2.465,.107);t.finish();const o=[0,1,2].map(c=>{const l=q2(c);return n.add(l),l.position.z=it+(c===1?-2:2),c===1&&(l.rotation.y=pe),l}),s=[-18,Sn].map(c=>[-1,1].map(l=>{const h=new Ln({color:11147281});for(const u of[-1,1]){const f=new Dt(new Ja(.113,8,6),h);f.position.set((c<0?c+l*4.244:l>0?bn+4.3:-4.3)+l*.16,1.555,it-l*4.78+u*.166),n.add(f)}return h})),a=K2(n);return c=>{for(const x of e)x(c);for(const x of i)x.rotation.z=c.worksGate*pe*4;r.forEach((x,m)=>x.position.set(-18+(m?1:-1)*(1.644+c.worksGate*3.35),0,ni-.28)),o.forEach((x,m)=>{x.position.x=c.traffic[m]}),s.forEach((x,m)=>x.forEach((d,_)=>d.color.setHex((m?Fa(c):c.heldRoad||!_&&Fa(c))&&Math.floor(c.elapsed*2.5)%2===_?16719891:4397851)));const l=c.phase==="processing"&&c.timer>15,h=c.phase==="processing"?l?6.2-Be((c.timer-16)/2,0,6.2):Be((c.timer-2)/2,0,6.2):c.phase==="done"&&(c.job==="delivery"||c.job==="inbound")?c.timer:0,u=Be(h/3,0,1),f=Be((h-3.2)/3,0,1),p=c.door?We(c.car).z:We(rr).z,g=-23.513+4.226*(u-f);a.m.position.set(g,1.402,p),a.load.visible=c.door>0,a.load.position.set(-17.597-4.226*f,1.394+.22*Be((h-2.92)/.28,0,1),p)}}const fh=15840868,fp=13060900,Xa=12080432,Ca=2255021,Qc=11182740;function dh(n,e,t,i,r,o,s=Ze){n.box(s,e,t,i,r+.207,o+.212,.137),n.box(2639195,e,t,i+.087,r,o,.051),n.box(5334646,e-r*.236,t,i+.121,r*.42,o-.081,.016),n.box(s,e,t,i+.124,.057,o,.051),n.box(s,e,t+o*.184,i+.134,r,.054,.05),n.box(s,e,t-o*.5-.071,i+.073,r+.33,.131,.383)}function J2(n){const e=me(n,bn+11.36,0,21);e.rotation.y=-pe/2,e.box(11642522,0,.05,4,70,.59,8),e.box(Ze,0,.24,8,70,.27,.451);for(let t=-34;t<35;t+=2)e.box(8486521,t,.348,6.283,.018,.012,3.417);e.box(fh,0,4.032,0,23,8.01,8),e.box(11240035,0,.734,0,23.2,.839,8.198);for(const t of[4.04,7.876])e.box(Ze,0,t,0,23.33,.271,8.28);for(let t=-3;t<=3;t++)if(dh(e,3.06*t,6,4,1.51,2.22),t%2===0){e.box(7684916,t*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])e.box(Yt,t*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else dh(e,t*3.06,2.293,4,1.47,1.846,9916208);for(const t of[-1,1]){e.box(Ze,t*11.12,4.092,4.079,.523,7.78,.254),e.box(fp,0,9.075,t*2.2,24.39,.206,5.04,t*.458);for(let i=-20;i<=20;i++)e.box(11420198,i*.581,9.149,t*2.2,.055,.123,5.09,t*.458);e.profile(fh,[[-4,0],[0,2.093],[4,0]],t*11.47,7.97,0,.08,0,pe/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])e.box(Yt,t*11.523,r,i,.115,1.94,1.42);e.box(9782577,t*6.53,9.89,-.897,.743,2.29,.755),e.box(6567723,t*6.53,11.114,-.897,.9,.221,.903)}for(const t of[-8,-4,0,4,8])e.box(8796713,t,9.544,2.94,1.65,1.419,1.093),e.box(Yt,t,9.595,3.498,1.33,1.108,.041),e.box(5254949,t,9.595,3.54,.09,1.105,.092),e.box(6437425,t,10.318,2.788,2.04,.16,1.862,.079);e.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const t of[-9.8,-6,-2.19,2.19,6,9.8])e.line(Q,oe(t,2.65,4.1),oe(t,3.621,5.727),.062),e.box(Q,t,3.664,5.06,.101,.096,2.03);bt(e,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const t of[-15,14,20]){e.box(sn,t,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)e.box(sn,t,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])e.box(Q,t+i*.931,.593,6.109,.09,.51,.451);e.box(9667702,t+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)e.stone(Hn([4618025,6787363,15751212]),t+1.717+ke()*.535,1+ke()*.249,5.75+ke()*.523,.197,.161,.18)}for(const t of[-25,-13,13,25])e.cyl(sn,t,2.62,7.142,.052,5.123),e.box(Q,t,5.123,7.142,.834,.14,.349),e.box(Ze,t,5.047,7.142,.713,.071,.281),e.box(Ca,t,2.921,7.13,.596,.661,.063),bt(e,"1",t,2.922,7.175,.528,.59,0,"#154879");e.finish()}function Z2(n){for(let e=-3;e<6;e++){const t=me(n,52+ke()*14,0,e*31);t.rotation.y=-pe/2;const i=Hn([15061169,12235941,14604737]),r=4+Math.floor(ke()*4);t.box(i,0,r*1.464,0,24.36,r*2.929,9.83),t.box(Q,0,r*2.928,0,24.58,.247,10.121);for(let s=0;s<r;s++)for(let a=-3;a<=3;a++){const c=1.485+s*2.93;t.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),t.box(Ze,a*3.176,c,5.01,.073,1.593,.091),t.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(t.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),t.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}t.finish(!1);const o=me(n,43,0,e*26+5+(e===2?-3:0));o.rotation.y=-pe/2,o.box(Hn([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const s of[-4,-1,2,5])dh(o,s,2.15,3.54,1.388,1.916,8409660);for(const s of[-1,1])o.box(fp,1,4.946,s*1.885,15.07,.182,4.122,s*.416);o.profile(fh,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,pe/2),o.box(Xa,4.781,5.65,.565,.918,2.04,.731),o.finish()}}function fa(n,e,t,i){const r=me(n,e,0,t);r.box(Xa,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let o=0;o<i;o++){const s=(o-i/2)*6+3;r.profile(Xa,[[-3,0],[2.98,2.73],[3,0]],s,7.79,0,14.017),r.box(8558240,s,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,s+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,s,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,s-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,s,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,s-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(Hn([12937797,11029801,11356714]),s-2.642+ke()*5.24,6.797+ke()*.954,c-.048*a,.396,.147,.087)}}for(const o of[-1,1]){const s=(i*3+.09)*o;for(let a=0;a<3;a++){r.box(Yt,s,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,s,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,s+o*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,s+o*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,o*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let o=0;o<10;o++)r.cyl(10191466,(o/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function Jf(n,e,t,i){const r=me(n,e,0,t);for(let o=0;o<12;o++)r.cyl(o%2?14177330:16768954,0,i*(o+.5)/12,0,1.62-.056*o,i/12+.025,"y",16,1-.056/(1.62-.056*o));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function Zf(n,e,t){const i=me(n,e,0,t);for(let r=0;r<3;r++){const o=r*6-6;i.cyl(9009512,0,.25,o,2.756,.928,"y",20),i.cyl(Ze,0,5.489,o,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,o,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,o,.481,.25);for(const s of[1.042,5.693,10.356])i.torus(11311225,0,s,o,2.576,.04,"y");i.torus(Xe,0,11.39,o,2.403,.046,"y");for(let s=0;s<12;s++)i.cyl(Xe,Math.sin(s*pe/6)*2.403,10.881,o+Math.cos(s*pe/6)*2.401,.026,1.017);i.cyl(Xe,2.78,5.789,o,.113,11.81),i.cyl(Xe,1.415,11.675,o,.114,2.94,"x")}i.cyl(sn,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Me,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Me,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function $2(n){const e=We(rr).z,t=me(n,-18,0,e);t.box(12103586,-5.409,.541,0,4.802,1.442,32),t.box(13878441,-5.435,1.307,0,4.88,.133,32);for(let s=-32;s<32;s++)t.box(s%2?Xe:Re,-2.992,1.238,.245+s*.5,.044,.224,.49);t.box(Xa,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){t.box(Ca,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),t.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),t.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let a=0;a<19;a++)t.box(Q,-7.501,7.48,s*(.418+a*.835),.081,2.453,.063);t.box(Q,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const a=s*6.669;if(t.box(s===0?2432800:2512248,-7.534,3.434,a,.228,4.144,4.394),t.box(Ca,-7.248,5.5,a,.466,.309,4.829),s!==-1&&s!==0)for(let c=0;c<3;c++)uu(t,-6.26+c*1.223,1.39,a+2.122)}t.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),t.box(Ca,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const a=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);t.box(1394557,-3.328,4.27275,a,.157,3.3985,.17),t.box(1857418,-4.663,5.849,a,6.303,.222,.161,0,0,-.065),t.line(1856384,oe(-3.328,4.296,a),oe(-4.506,5.83,a),.082);for(let c=0;c<6;c++)t.box(c%2?Xe:Re,-3.328,1.4735+c*.2,a,.157,.2,.17)}for(const s of[-12,-6,0,6,12])t.box(Q,-4.165,5.981,s,.5,.09,1.76),t.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new Vh(16771519,11,8);i.position.set(-4.165,5.704,0),t.add(i),bt(t,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,pe,"#11518b"),bt(t,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,pe/2,"#144889");const r=ri(.49,.22);for(const s of[-1,1])t.box(Xe,r,.533,s*1.2,.137,1.63,.159),t.box(Re,r,.659,s*1.2,.173,.294,.191),t.box(Xe,r,-.238,s*1.2,1.02,.064,.16);Bo(t,"W",r,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),t.finish();const o=me(n,-20.24,1.404,e);return o.box(Me,0,0,0,1.723,.039,1.903),o.finish(!1),o}function Q2(n){J2(n),w2(n),Z2(n),fa(n,-38,41,4),fa(n,-10.51,89,1),fa(n,-36,-18,5),fa(n,-7.5,147,1),Jf(n,-11,104,30),Jf(n,-39,51,38),Zf(n,-11,119),Zf(n,-34,6);const e=$2(n),t=me(n);for(let r=0;r<34;r++){const o=r*2-5;Math.abs(o-it)<7||(t.box(9602939,-24,.743,o,.213,2.018,1.977),t.box(Qc,-24,1.727,o,.32,.127,2.02),t.box(11249043,-24,.811,o-.98,.329,2.199,.182),r%5===0?Mn(t,-23.204,o,12+ke()*4,!0):r%3===0&&Cn(t,-23.177,o,1.516))}for(let r=0;r<23;r++){const o=r*2.92+27;o<39||o>57&&o<76||r%3===0&&Mn(t,o<58?-25.63:-5.77,o,10+ke()*6,!0)}const i=ni+.41;for(const r of[-1,1])for(let o=0;o<(r<0?11:5);o++){const s=-18+r*(3.35+o*2.16);t.box(8486e3,s,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)t.box(a===0?9340282:11775384,s+r*1.08,.008+a*.439,i,2.087,.428,.092);t.box(Qc,s+r*1.08,2.022,i,2.16,.084,.233),o>2&&o%3===0&&Cn(t,s,i-.94,1.26)}t.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)t.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);t.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const o=-12-r*2.75;t.box(Qc,-10.6,.752,o,.121,2.06,.121);for(let s=0;s<6;s++)t.box(5268044,-10.6,.028+s*.326,o-1.375,.023,.021,2.75);r%3===1&&Mn(t,-13.8,o,10+ke()*4,!0),r%4!==0&&Cn(t,-11.33,o,1.1+ke()*.66)}for(let r=0;r<9;r++){const o=r%2?-16.5:-8.63;Mn(t,o,-82-r*1.61,8.9+ke()*4.2,!0),Cn(t,o*.87,-78-r*1.84,1.26)}t.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)t.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const o=We(r,!0,-3.65);t.cyl(5661540,o.x,3.296,o.z,.073,7.1),t.line(Me,oe(o.x,6.81,o.z),oe(o.x+1.21,7.44,o.z),.061),t.box(Q,o.x+1.45,7.451,o.z,.824,.138,.291),t.box(Ze,o.x+1.45,7.377,o.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const o=We(r,!0,-6).x;r<79&&r!==22&&Cn(t,o,r,1.092)}return t.finish(),r=>{e.visible=r.door>.85,e.position.z=We(r.car).z}}const ey=556708,el=1088193,ln=1394535,vr=15897369;function ty(){const n=new ar,e=[],t=[],i=zo(n,yt,!1,e);n.box(ey,0,2.86,0,2.77,1.67,9.83),n.box(ln,0,2.074,0,2.9,.14,9.94),n.box(Ze,0,3.34,0,2.8,.21,9.86),n.box(el,0,3.7,0,2.96,.14,10),n.box(tr,0,3.91,0,1.6,.31,9.94);const r=new Lr(1,.29,1,4,1).rotateY(pe/4).toNonIndexed();r.computeVertexNormals();for(const s of[-1,1]){n.part(r,el,0,1.635,s*2.46,1.96,.862,3.44),n.box(Q,0,1.252,s*2.46,.86,.18,1.57),n.box(tr,s*1.096,3.906,0,.716,.11,9.93,0,0,-s*.346),n.box(Me,s*1.255,1.452,0,.102,.115,10.94);for(let a=-4;a<=4;a++){const c=a*1.211;n.box(el,s*1.408,2.877,c,.111,1.587,.082),a%2===0&&n.line(ln,oe(s*1.36,2.03,c),oe(s*1.27,1.37,c),.064)}for(const a of[-1,1])n.line(ln,oe(s*1.17,2.26,a*4.89),oe(s*1.17,1.4,a*5.46),.077),n.cyl(Xe,s*1.29,1.911,a*5.45,.034,1.25);n.cyl(Xe,0,2.49,s*5.45,.034,2.58,"x"),bt(n,"H43",s*1.409,2.724,-1.815,.98,.46,s*pe/2,"#124360");for(let a=0;a<3;a++)n.box(Ze,s*1.399,2.71-a*.102,-4.225,.021,.045,.712-a*.145);ic(n,s,t),n.cyl(Me,s*.345,2.9,-5.209,.033,3.17),n.line(Me,oe(s*.345,4.475,-5.209),oe(s*.345,4.087,-4.88),.034)}for(let s=0;s<10;s++)n.cyl(Me,0,1.56+s*.3,-5.209,.03,.7,"x");const o=[0,1].map(s=>{const a=Qa(s);n.box(ln,0,4.105,a,1.48,.103,1.916),n.box(Re,0,4.161,a,1.25,.024,1.74);for(const h of[-1,1])n.box(Q,h*.708,4.123,a-Math.sign(a)*1.01,.05,.064,4.032);const c=me(n,0,4.24,a);c.box(vr,0,0,0,1.535,.108,1.973);for(const h of[-.826,0,.826])c.box(Xe,0,.066,h,1.472,.057,.068);for(const h of[-1,1])bt(n,String(s+1),h*1.401,2.855,Math.sign(a)*3.025,.433,.433,h*pe/2,"#ffbf25","#14364c");return bt(c,String(s+1),0,.062,Math.sign(a)*.427,.49,.51,0,"#ffca30","#1a3644").rotation.set(-pe/2,0,pe/2,"XYZ"),c.finish()});return{m:n.finish(),wheels:i,handwheels:t,link:e[0],lids:o}}function ny(n,e){const t=We(Do,"grain"),i=me(n,t.x,0,t.z);i.box(12103319,-8.3,-.248,0,13.09,.379,32);for(let s=-1;s<=1;s++){const a=s*8.14,c=-10.32;i.cyl(9799800,c,.464,a,3.92,1.044,"y",24),i.cyl(15588023,c,8.73,a,3.67,15.56,"y",24),i.cyl(vr,c,12.79,a,3.706,2.22,"y",24),i.cyl(ln,c,16.52,a,3.79,.287,"y",24),i.cyl(tr,c,17.44,a,3.79,1.61,"y",24,.14),i.cyl(Q,c,18.431,a,.508,.413);for(const l of[1.43,5.36,9.29,15.74])i.torus(Me,c,l,a,3.677,.048,"y");bt(i,"M 0"+(s+2),c+3.75,12.8,a,2.6,1.16,pe/2,"#f29319","#173e5b");for(const l of[-1,1]){const h=a+l*.365;i.cyl(Me,c+3.917,8.829,h,.038,16.75),i.line(Me,oe(c+3.917,17.19,h),oe(c,18.64,h),.039)}for(let l=0;l<43;l++)i.cyl(Me,c+3.917,l*.382+.79,a,.024,.81,"z")}i.box(ln,-10.32,18.929,0,1.851,.51,19.1),i.box(Me,-10.32,19.38,0,.81,.46,19.02);for(const s of[-1,1]){for(const a of[19.68,20.12])i.box(Xe,-10.32+s*.87,a,0,.061,.059,19.13);for(let a=-6;a<=6;a++)i.box(Xe,-10.32+s*.87,19.637,a*1.55,.058,1.064,.058)}i.box(14726770,-4.818,9.706,9.24,2.904,19.602,4.2),i.box(vr,-4.818,19.91,9.24,4.266,3.624,5.017),i.box(ln,-4.818,21.83,9.24,4.691,.28,5.342),i.box(Yt,-2.655,20.374,9.24,.098,1.484,4.472),i.box(ln,-8,19.064,9.24,4.71,.796,1.409);for(let s=0;s<6;s++)i.box(Yt,-3.338,2.01+s*2.736,9.24,.092,1.201,1.816);for(const s of[-2.318,2.318]){for(const a of[-5.67,-3.34])i.box(Me,a,.206,s,.728,.58,.792),i.box(ln,a,5.34,s,.263,9.846,.288);i.box(ln,-2.382,7.61,s,7.69,.38,.28),i.line(ln,oe(-3.34,5.15,s),oe(-.49,7.61,s),.132),i.line(ln,oe(-5.67,6.01,s),oe(-3.34,3.79,s),.113),i.line(ln,oe(-5.67,3.79,s),oe(-3.34,6.01,s),.113),i.box(vr,-2.34,9.97,s,7.824,.327,.216);for(let a=-4;a<=1;a++)i.line(Ze,oe(a-1,7.79,s),oe(a,9.929,s),.067)}i.box(ln,-2.358,10.23,0,8.054,.247,5.21),i.box(ln,1.303,8.834,0,.211,2.285,4.985),bt(i,"M · MAGTÁR",1.427,8.867,0,4.747,1.66,pe/2,"#164667"),i.line(Me,oe(-4.77,15.53,7.64),oe(-.015,10.24,0),.311),i.box(vr,0,8.629,0,2.062,2.86,2.066),i.cyl(vr,0,6.674,0,.512,1.124,"y",12,1.994),i.cyl(Me,0,5.964,0,.48,.843);const r=me(i,0,0,0);r.cyl(Q,0,5.526,0,.383,1.115);for(let s=0;s<5;s++)r.cyl(Me,0,5.029+s*.142,0,.414,.048);r.cyl(Xe,0,5.004,0,.462,.129),r.finish();const o=me(i);o.cyl(15970875,0,4.42,0,.185,.517,"y",9,1.22);for(let s=0;s<11;s++)o.stone(16768642,.239*Math.cos(s*2.2),4.234+.034*s,.239*Math.sin(s*2.2),.053,.061,.054);o.finish(),i.box(vr,-4.99,1.452,-5.584,3.285,3.046,4.746),i.box(Yt,-3.32,1.87,-5.584,.125,1.352,4.37);for(let s=-2;s<=2;s++)i.box(Ze,-3.23,1.872,-5.584+s*.898,.086,1.428,.059);i.box(ln,-4.957,3.042,-5.584,3.817,.235,5.214),i.box(ln,-3.182,.532,-1.132,.424,1.179,.71),i.box(Me,-3.182,1.171,-1.132,.53,.149,.847),yi(i,-3.872,-.047,-1.18,!0).rotation.y=pe/2,i.box(Q,-3.46,1.344,-10.3,.107,3.104,.11),Bo(i,"M",-3.46,2.698,-10.3,.91,.91),i.box(11051669,-9,-.237,17.997,29,.205,5.16);for(let s=0;s<15;s++){const a=-22+s*1.94;i.box(9472889,a,.58,20.8,1.886,1.66,.112),i.box(11973796,a-.97,.685,20.8,.132,1.907,.165),s%2===1&&Mn(i,a,23.2,9.1+s%5*1.33,!0),Cn(i,a,19.877,.8+s%4*.18)}for(let s=0;s<12;s++){const a=-46+2.35*s;Cn(i,s<5?2.91:4.64,a,.91+.265*(s%3)),s<6&&s%2===1&&Mn(i,2.92,a,10.3+s*.72,!0)}for(let s=0;s<7;s++)Cn(i,-7.3,-19.4-s*1.65,1.12);for(const s of[-14,14])i.cyl(Q,-5.14,3.862,s,.092,8.16),i.line(Q,oe(-5.14,7.826,s),oe(-3.06,8.409,s),.064),i.box(Me,-2.858,8.402,s,1.27,.176,.508),i.box(Ze,-2.854,8.306,s,1.085,.066,.429);return i.finish(),s=>{const a=Jd(s);r.position.y=-a.spout*.34,o.visible=a.flow,o.rotation.y=s.timer*9,e.lids.forEach((c,l)=>{const h=Qa(l);c.position.z=h-(l===s.bays?Math.sign(h)*2.011*a.lid:0)})}}function iy(){const n=new ar,e=[],t=zo(n,zi,!0,e),i=1530780,r=1457770,o=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(Ze,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Me,0,3.72,0,3.08,.21,13.37),n.box(Q,0,3.883,0,2.48,.17,12.54),n.box(Re,0,3.998,0,1.85,.19,4.43);for(let a=-10;a<=10;a++)n.box(Me,0,4.119,a*.208,1.82,.073,.065);const s=[];for(const a of[-1,1]){const c=a*6.641;n.box(o,0,2.54,c,2.989,1.98,.087),n.box(r,0,2.969,c+a*.058,2.756,1.005,.092),n.box(r,0,3.535,c+a*.1,3.07,.094,.28),bt(n,"V 43",0,2.069,c+a*.052,.939,.354,a>0?0:pe,"#173a60");const l=[];for(const h of[-1,1]){n.box(Yt,h*.671,2.97,c+a*.112,1.232,.809,.044),n.line(Re,oe(h*.253,2.591,c+a*.14),oe(h*.971,3.095,c+a*.14),.022);const u=h*1.521;n.box(r,u,3,a*5.85,.031,1,1.22),n.box(Yt,h*1.546,3,a*5.85,.029,.846,1.075),n.box(r,u,2.592,a*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,a*4.592,.042,1.966,.872),n.box(Yt,h*1.585,3,a*4.592,.04,.796,.66);for(const f of[-.54,.54])n.cyl(Me,h*1.59,1.82,a*4.592+f,.024,1.57);for(const f of[.6,.905,1.21])n.box(Me,1.41*h,f,a*4.592,.249,.068,.82)}for(const[h,u]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(Q,h,u,c+a*.083,.19,.25,"z",12);const f=new Ln,p=new Dt(new Or(.138,12),f);p.position.set(h,u,c+a*.219),p.rotation.y=a>0?0:pe,n.add(p),l.push(f)}s.push(l);for(let h=-3;h<=3;h++){n.box(Q,1.527*a,3,h*1.095,.042,.946,.945);for(let u=0;u<7;u++)n.box(Me,1.564*a,2.613+u*.123,h*1.095,.051,.053,.9)}bt(n,"V 43",a*1.544,1.815,0,1.17,.423,a*pe/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,a*.713,4.122,h,.088,.341);for(let u=0;u<4;u++)n.cyl(6566176,a*.713,4+u*.078,h,.139,.037)}n.box(Q,0,4.317,a*3.96,1.872,.094,2.039)}for(const a of[-1,1]){const c=a*.558;for(const l of[-1,1]){const h=oe(c,5.05,3.96+l*1.497);n.line(Tt,oe(c,4.367,3.96+l*.443),h,.055),n.line(Tt,h,oe(c,5.66,3.96+l*.132),.048),n.cyl(Tt,0,5.05,3.96+l*1.497,.056,1.217,"x"),n.line(Q,oe(c,4.39,-3.96+l*.309),oe(c,4.48,-3.96-l*1.37),.053)}n.line(Me,oe(a*.96,5.727,3.96),oe(a*1.2,5.54,3.96),.037)}return n.box(Q,0,5.717,3.96,1.984,.1,.29),n.box(Re,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:t,link:e[0],back:n.getObjectByName("Hood coupling"),lights(a){s.forEach((c,l)=>c.forEach((h,u)=>h.color.setHex(l===1===a?16774583:u===2?3487289:15868177)))}}}function ph(n,e,t,i,r){const o=me(n,e,t,i);for(let s=0;s<5;s++)for(let a=0;a<5;a++){const c=(s-2)*.405,l=.196+a*.378;if(r){const h=8.6+(s*3+a*2)%5*.145;o.cyl([9521190,11295018,8470564][(s+a)%3],c,l,0,.202,h,"z",10);for(const u of[-1,1])o.cyl(15251321,c,l,u*h/2,.172,.011,"z",10),o.cyl(13207891,c,l,u*(h/2+.009),.088,.011,"z",10)}else o.box((s+a)%2?14259527:16104307,c,l,0,.393,.361,8.8)}for(const s of[-3.24,3.24])o.box(Q,0,.963,s,2.071,1.971,.092),o.box(Me,0,1.965,s,.481,.06,.174);return o.finish()}function ry(){const n=new ar,e=[],t=[],i=zo(n,yt,!1,e);n.box(9983530,0,1.338,0,2.744,.114,11.22);for(const r of[-1,1]){n.box(sn,0,2.139,r*5.521,2.756,1.621,.171);for(let o=-2;o<=2;o++)n.box(Q,o*.574,2.144,r*5.622,.106,1.62,.082);n.box(sn,r*1.378,1.339,0,.09,.328,11.21);for(const o of[-4.15,-2.13,0,2.13,4.15])n.box(sn,r*1.303,2.041,o,.137,2.313,.159),n.box(Xe,r*1.303,3.185,o,.143,.11,.165);bt(n,"G32",r*1.456,1.29,3.052,1.272,.412,r*pe/2,"#123e35"),ic(n,r,t)}return{m:n.finish(),wheels:i,link:e[0],back:e[1],handwheels:t,logs:ph(n,0,1.414,0,!0),boards:ph(n,0,1.414,0,!1)}}function oy(n,e){const t=We(Ui),i=me(n,t.x,0,t.z),r=15693078,o=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){h<0&&i.box(o,-4.84,6.62,h,4.305,.374,.488);for(const u of[h<0?-6.75:-3.32,6.51]){i.box(10328201,u,.189,h,.79,.712,.849),i.box(o,u,3.447,h,.403,5.815,.458);for(const f of[-1,1])i.line(o,oe(u,5.103,h),oe(u,6.44,h+f*1.74),.114)}i.box(o,1.56,6.62,h,10.42,.374,.488);for(let u=0;u<4;u++)i.box(u%2?Re:Xe,6.51,.66+u*.241,h,.431,.241,.502);bt(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?pe:0,"#13554c")}for(const h of[-3.32,6.51])i.box(o,h,6.407,0,.509,.359,22.72),i.box(Me,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(Q,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,10.21])ph(i,4.402,-.069,h,!1);yi(i,5.94,-.09,6.23,!0).rotation.y=pe;const s=me(i);for(const h of[-.624,.624])s.box(r,1.58,7.084,h,10.45,.71,.339);for(const h of[-3.32,6.51]){s.box(Q,h,6.88,0,.54,.36,2.33);for(const u of[-.87,.87])s.cyl(Me,h,6.865,u,.183,.694,"x")}s.box(r,5.98,5.915,0,1.31,1.96,1.621),s.box(Yt,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])s.box(r,5.329,6.041,h,.082,1.28,.079);const a=me(s);a.box(Q,0,7.554,0,1.731,.282,1.958),a.cyl(r,0,7.967,0,.431,1.572,"z");const c=me(a,0,7.43);for(const h of[-.508,.508])c.cyl(Re,h,-.5,0,.029,1);const l=me(a);l.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let u=0;u<7;u++)l.box(u%2?Xe:Re,(u-3)*.184,-.17,h,.184,.192,.216);for(const h of[c,l,a,s,i])h.finish();return h=>{const u=h.phase==="processing",f=pt(h),p=u?Math.max(0,15-h.timer*.6):f?h.millTime:0,g=(E,A)=>{const R=Be((p-E)/A,0,1);return R*R*(3-2*R)},x=(h.tail-Ui)*g(0,1.8)*(1-g(6,3.6));s.position.z=x;const m=g(3.4,2.5),d=g(6,3.6),_=g(9.7,3.3),b=1.414+2.15*m-3.32*_;l.position.y=b+2.26+2.08*(1-g(1.8,1.6)+g(13,2)),c.scale.y=7.43-l.position.y,a.position.x=4.31*d,e.logs.visible=f&&!u,e.boards.visible=!e.logs.visible,(e.logs.visible?e.logs:e.boards).position.set(a.position.x,b,p>0?x+Ui-h.tail:0)}}function sy(n){const e=new zv({canvas:n,antialias:!0,powerPreference:"high-performance"}),t=new hm,i=new Bn(41,1,.092,390),r=new _i,o=new _i,s=new ja([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([B,Ge])=>new de(B,Ge))),a=new Ps(s,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new Ln({color:1256242}),l=new Ln({color:16763441}),h=new Dt(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,o.add(h,new Dt(a,[l,c]));const u=new Dt(new zh(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(o,u),t.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function p(B){r.visible=!!B,B&&(r.position.set(B.x,0,B.z),o.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),o.rotation.y=Math.atan2(i.position.x-B.x,i.position.z-B.z))}const g=E2(t,e),x=H2(),m=D2(x.m),d=W2(),_=X2(),b=ty(),v=ny(t,b);t.add(b.m);const E=ry(),A=iy(),R=oy(t,E);t.add(E.m,A.m);const C=C2(t);ro(_.m,mo,"three",3.75);const S=x.hose.clone();S.position.z=yt/2,d.m.add(S),t.add(x.m,d.m,_.m),T2(t);const y=P2(t),P=R2(t),N=B2(t),G=S2(t),j=Q2(t),V=j2(t),q=()=>{const B=innerWidth,Ge=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(B*Ge)))),e.setSize(B,Ge,!1),i.aspect=B/Ge,i.updateProjectionMatrix()};q(),window.addEventListener("resize",q);let J=0,W;function ue(B){const Ge=Is(B);ro(x.m,B.s,Ge,2.93);const $e=Lt(B)?b:kt(B)?_:d,lt=kt(B)?d:_,rt=eu(B);if(ro($e.m,B.car,rt,3.75),b.m.visible=Lt(B),d.m.visible=!Lt(B),_.m.visible=!Oi(B)&&!Lt(B),E.m.visible=Oi(B),A.m.visible=Kd(B),Oi(B)&&(ro(E.m,B.tail,ih(B),3.75),Zo(E,B.tail,ih(B)),E.handwheels.forEach(Ee=>Ee.rotation.x=B.tailBrake?0:7.78),E.link.position.x=B.paired?.14:0),A.m.visible){const Ee=Oa(B);ro(A.m,B.electric,Ee,4.04),Zo(A,B.electric,Ee),A.lights(Wv(B)),A.link.rotation.x=la(B)&&!vi(B)?-Math.PI/2:0,A.back.position.x=la(B)&&vi(B)?.14:0,E.back.rotation.x=la(B)&&vi(B)?-Math.PI/2:0}R(B),v(B),ro(lt.m,mo,"three",3.75),Zo(x,B.s,Ge),Zo($e,B.car,rt),Zo(lt,mo,"three");const Y=W!==B.job||B.elapsed<=0||B.elapsed<J?1:B.elapsed-J;W=B.job,J=B.elapsed;const ee=(Ee,Ce,ht)=>Ee+si.clamp(Ce-Ee,-Y*ht,Y*ht);if(x.link.rotation.x=ee(x.link.rotation.x,B.coupled?-Math.PI/2:0,5),x.hose.visible=B.coupled,d.tail.rotation.x=ee(d.tail.rotation.x,B.joined||B.paired?-Math.PI/2:0,5),lt.link.position.x=B.joined?.14:0,S.visible=B.joined||B.paired,$e.link.position.x=B.coupled||la(B)&&!vi(B)?.14:0,lt.handwheels.forEach(Ee=>Ee.rotation.x=0),$e.handwheels.forEach(Ee=>Ee.rotation.x=ee(Ee.rotation.x,B.handbrake?0:7.78,14)),d.door.position.z=-3.13*B.door,x.lights(B.battery),m.update(B),N(B),y(B),P(B),j(B),V(B),G(B),sr(B)){const Ee=kr(B),Ce=We(Ee.z,Ee.path);g(Ce.x,Ce.z);return}const Ae=Zt(B)?A.m:li(B)&&B.phase==="done"?x.m:(B.phase==="done"||B.phase==="transfer")&&B.job!=="shed"?$e.m:x.m;g(Ae.position.x,Ae.position.z)}function be(B,Ge,$e){x.doors.forEach((lt,rt)=>{const Y=rt===0?-1:1,ee=B===Y?Ge:0,Ae=si.smoothstep($e*Y,1.08,1.35);x.panes[rt].position.y=3.201-Ae*1.14,lt.position.set(-Y*Math.min(1,ee*6)*.157,0,-1.11*ee)})}return{scene:t,renderer:e,camera:i,loco:x.m,car:d.m,hopper:b.m,tank:_.m,flat:E.m,electric:A.m,worker:C,waypoint:p,controls:m,update:ue,cabDoor:be}}function Mi(n,e){const t=We(n,e);return{x:222+t.z*1.02,y:106-t.x*(t.x>0?3.65:2.48)}}function ui(n,e,t){let i="";for(let r=e;r<=t;r++){const{x:o,y:s}=Mi(r,n);i+=(r===e?"M":"L")+o.toFixed(1)+" "+s.toFixed(1)}return i}const ay=n=>n==="main"||n==="relief"?269:n==="loop"?126:n==="three"?137:n==="oil"?Wn+15:n==="grain"?ps:n?ds:190,cy=ui(!1,-97,190)+ui("one",-210,268)+ui("two",-210,268)+ui("main",-210,266)+ui("loop",-70,120)+ui("three",Jt,16)+ui(!0,0,ds)+ui("oil",hn,Wn+15)+ui("grain",an,ps),tl=Mi(zn,!1),$f=Mi(it,!1).x;function da(n,e,t,i,r=!1){const{x:o,y:s}=Mi(n,e);return`<path d="M${o-12} ${s+i*12}h24" stroke="#b57929" stroke-width="5"/><text x="${r?o+25:o}" y="${s+i*(r?12:25)+4}">${t}</text>`}const ly=da(rr,!0,"W",1)+da(Ui,!0,"F",-1)+da(Wn,"oil","L",1)+da(Do,"grain","M",-1);function oo(n,e,t,i){const{x:r,y:o}=Mi(n,e),s=Mi(n-1,e),a=Mi(n+1,e);if(r<-12||r>512)return"";const c=Math.atan2(a.y-s.y,a.x-s.x)*180/Math.PI,l=i*1.02-.7;return`<rect fill="${t}" transform="translate(${r} ${o}) rotate(${c})" x="${-l/2}" y="-5.5" width="${l}" height="11" rx="2"/>`}function dp(n){const e=Is(n),t=Zt(n)||n.phase==="dispatch"||li(n)&&n.phase==="done"||pt(n)&&n.phase==="request"?Oa(n):e,i=kr(n),r=t==="main"||t==="relief"?-210:t==="loop"?-78:-97,o=kt(n),s=Lt(n),a="#803d21",c="#ca8417";return`<svg style="font-size:13px" viewBox="0 0 510 232" role="img" aria-label="Tracks 1 and 2 flank the island. Freight tracks 3 and 4 connect at both ends. Shed left, works below. Current route in green." text-anchor="middle">
 <path d="M${$f} 15V181" stroke="#beac91" stroke-width="9" stroke-dasharray="6 5" stroke-linecap="butt"/>
 <rect x="205" y="33" width="77" height="15" rx="3" fill="#dec89f"/>
 <text x="244" y="45">Island</text>
 <g stroke="#948670" stroke-width="3.6" fill="none">
   <path d="${cy}"/>
   <path stroke="#116458" d="${ui(t,r,ay(t))}"/>
   <rect x="${tl.x-14}" y="${tl.y-9}" width="28" height="18" stroke="#315454" stroke-width="2"/>
 </g>
 <text x="175" y="13">← 1</text><text x="171" y="51">2 →</text>
 <text x="321" y="75">Track 3</text><text x="369" y="101">Track 4</text>
 <text x="${tl.x}" y="131">Shed</text><text x="169" y="143">Neck</text>
 <text x="201" y="127">J3</text><text x="222" y="127">J</text>
 <text x="${$f+23}" y="13">Road</text><text x="${Mi(hn,!0).x}" y="138">I1</text><text x="${Mi(an,!0).x}" y="173">I2</text>
 <text x="${Mi(rd,!0).x+20}" y="165">Storage</text>
 ${i?oo(i.z,i.path,"#177898",35):""}
 ${ly}
 ${oo(n.s,e,"#bc3725",Pn)}
 ${oo(n.car,eu(n),s?"#1686aa":o?c:a,yt)}
 ${Oi(n)?oo(n.tail,ih(n),c,yt):s?"":oo(mo,"three",o?a:c,yt)}
 ${Kd(n)?oo(n.electric,Oa(n),"#163b81",zi):""}
 </svg>`}function hy(n,e,t,i=!0){var S;const r=n.phase,o=mt(n),s=_t(n),a=kt(n),c=Lt(n),l=Ds(n),h={processing:"Loading B17 and G32",bypass:"Setting the works lead",clearLoop:"Move the diesel past W signal",runround:n.timer<33?"Electric running around on 4":"Electric changing ends",arrival:n.exchangeDone?"Wait for the electric to clear":"Electric freight arriving on 3",departure:jn(n)?n.exchangeDone?"Return freight leaving on 2":"Electric backing onto G32":n.exchangeDone?"Freight departing on 3":"Electric approaching on 3",fetch:Jn(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",clearI2:jo(n)?"Set I2 for the elevator":"Pull H43 clear of I2",hatch:"Align hatch "+(n.bays+1)+" at elevator M",filling:"Loading hatch "+(n.bays+1),stow:jn(n)?"Leave room beyond G32":c?"Leave H43 on track 3":"Leave both wagons on track 3",dispatch:jn(n)?"Call for the run-around":"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:c?"Setting I2 for M":"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 4",request:c?"Collect H43 beyond I2":pt(n)?"Receive B17 and G32 on 3":Ni(n)?"Collect B17 and G32":a?"Track 4 → Oil depot L":s?"Shed → Track 4":o?"Warehouse W → Track 3":"Track 4 → Warehouse W",approach:Ts(n)?n.coupled?"Release "+l+"’s handbrake":"Couple "+l:"Approach "+l,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:ki(n)?"Stop clear of the road":o||pt(n)?"Pull clear of J3":"Pull clear of the points",setting:a||pt(n)?"Setting the works lead":o?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:a||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":Jn(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:a?"Pull clear of the pump":s?"Return to the shed":o?"Pull the diesel clear of J3":"Pull clear of the platform",done:jn(n)?"B17 and G32 departed on 2":c?"H43 departed · 32 t of wheat":pt(n)?"G32 at F · B17 at W":Ni(n)?"Electric freight departed":a?"T21 empty at depot L":s?"Diesel secured in the shed":o?"B17 and T21 on track 3":"B17 delivered to warehouse W"},u=r==="spot"&&!a&&!n.paired&&!et(n),f=r==="spot"&&(n.heldRoad||Us(n))&&!Ba(n),p=r==="returnGate"&&e.seated&&n.s>go+4,g=p||!et(n)&&(r==="shove"||u||f);let x=Ir(n)&&!u?"Reopen the road":h[r];p&&(x="Draw up short of the gate"),f&&(!et(n)||!n.heldRoad)&&(x="Move clear of the works gate");const m=Co(n);m&&et(n)&&(x={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[m]);const d=(y,P,N)=>({objective:x,key:y,hint:P,metres:N});if(e.busy)return d("",e.isFlagman?n.signalling?"Boarding step":"Stepping down":e.seated?"Boarding":"Climbing down");if(t!=null&&t.changingSide)return d("","Walking around the train");if(n.gateMotion){const y=n.gateMotion>0;x=(y?"Opening ":"Closing ")+(s?"shed doors":"works gate");const P=s?n.shedDoors:n.worksGate;return d("",Math.round(100*(y?P:1-P))+"%")}if(n.overrun&&e.seated)return x=n.incident,n.v!==0?n.overrun.direction===n.dir?d("","Emergency braking"):d("Space","Brake once clear"):n.overrun.direction===n.dir?d("KeyX","Reverse to clear the limit"):d("KeyW","Move back clear");if(r==="processing")return x=n.timer<15?"Unloading B17 at W":"Loading the return freight",d("KeyC",(e.outside?"Cab view":"Watch loading")+" · "+Math.ceil(nh-n.timer)+" s");if(r==="bypass")return d("","Wait for J3 and J");if(Zt(n)){if(sr(n))return x="Waiting for passenger train",d("KeyC",e.outside?"Cab view":"Follow passenger train");const y=Bi(n);if(t!=null&&t.manual&&!y)return d("KeyT","Return to driver");if(!y)return d("KeyC",e.outside?"Cab view":"Follow electric");if(x={secure:"Set B17’s handbrake",split:"Detach the electric",couple:"Couple the electric to "+(vi(n)?"G32":l),release:"Release "+l+"’s handbrake"}[y],t&&!t.clearsDeparture(n)&&!n.signalling)return d("KeyT","Step off the departing train");if(e.seated)return t!=null&&t.auto?d("","Flagman at work"):d("KeyK","Send flagman · T to take over")}if(r==="throw")return d("","Wait for the horizontal bar");if(r==="filling"){const y=Jd(n);return x="Hatch "+(n.bays+1)+" · "+y.tonnes.toFixed(1)+" / "+2*jd+" t",d("KeyC",e.outside?"Cab view":"Watch the spout")}if(r==="transfer"){const{time:y,tonnes:P}=$d(n);return x=y<3?"Connecting the hose":y>=15?"Stowing the hose":"Oil received · "+P.toFixed(1)+" / "+yh+" t",d("KeyC",e.outside?"Cab view":"Watch the pump")}if(r==="done")return d("KeyO",s?"Shed record":o?"Departure record":"Delivery record");if(r==="protect"&&!xn(n)||r==="setting")return d("",r==="protect"?"Wait for crossing green":"Wait for the signal");const _=g?null:e.workHere(n);if(t!=null&&t.returning&&e.seated)return d("",t.walking?"Flagman walking to the step":"Flagman boarding");if(t!=null&&t.auto)return d("","Flagman at work");if(n.signalling){if(et(n)&&_)return d("KeyE",_==="points"?"Step down at "+(c?"I2":"I1"):ki(n)?"Step down at the crossing":"Step down to work");if(!i)return d("KeyT","Return to driver");if(!Gn(n)){if(r==="cold"||r==="shutdown"||n.parked)return d("KeyT","Return to driver");if(r==="hatch"&&ka(n)&&et(n))return d("KeyR","Load hatch "+(n.bays+1));if(et(n)&&(r==="request"||r==="dispatch"||r==="neck"||r==="draw"&&jo(n)))return d("KeyR","Call station");if(et(n)&&ba(n)!==n.dir)return d("KeyX","Change direction");const N=(S=Po(n))==null?void 0:S.gap;return n.v&&(jo(n)||_||N!==void 0&&N<=oh(n))?d("Space","Signal stop",N):N!==void 0&&Sa(n)==="slow"&&n.flag!=="slow"?d("KeyS","Signal slow",N):!n.power&&!n.v?d("KeyW","Signal approach",N):d("KeyT","Return to driver",N)}const y=Math.max(0,Kt(n)-n.s);if(x=r==="fetch"?"Flagman · G32":"Flagman · T21",Jn(n)&&et(n))return d("KeyE","Step down to couple",0);if(n.flag==="stop"&&!et(n))return d("","Stopping",y);const P=Sa(n);return P==="stop"?d("Space","Signal stop",y):P==="slow"&&n.flag!=="slow"?d("KeyS","Signal slow",y):n.flag==="stop"?d("KeyW","Signal approach",y):d("",n.flag==="slow"?"Watch the buffer gap":r==="fetch"?"Approaching G32":"Approaching T21",y)}if(!e.seated){if(e.outside)return d("KeyC","Return to first person");if(e.isFlagman&&!_){if(e.nearestStep(n))return d("KeyG","Board corner step");if(!et(n)||r==="request"||r==="dispatch")return d("KeyT","Return to driver")}const y=e.destinationNow(n);if(y==="path"||y==="bend")return x=y==="bend"?"Follow the curve":o?"Walk to the crossing path":"Walk back across the road",d("KeyQ","Face the path",e.distance(y,n));const P={step:"corner step",points:c?"I2 lever":"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:r==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:Zt(n)?"electric coupling":"diesel coupling"};if(!e.near(y,n))return x="Walk to the "+P[y],d("KeyQ","Face "+P[y],e.distance(y,n));const N={step:"Board corner step",points:c?"Set I2 for M":"Set I1 for L",couple:"Couple "+(vi(n)?"G32":l)+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:Zt(n)?"Uncouple the electric":"Uncouple the diesel",join:r==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:r==="returnGate"?"Board or walk to the cabinet":"Board the shunter"};return d("KeyE",N[y])}if(ki(n)&&Ir(n)&&et(n))return d("KeyT","Work from the last wagon");if(r==="fetch"&&Jn(n)&&et(n))return d("KeyK","Send flagman to G32");if(m&&et(n))return d("KeyE","Climb down");if(r==="cold"){if(!n.battery)return d("KeyY","Connect battery");if(n.starter)return d("","Cranking");if(!n.running)return d("KeyY","Start diesel");if(n.air<1)return d("","Building air · "+Math.floor(n.air*100)+"%")}if(r==="shutdown")return n.parked?d("KeyY",n.running?"Stop diesel":"Isolate battery"):d("KeyP","Set engine handbrake");if(n.parked)return d("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!et(n))return d("Space","Set at least 50% brake");if(r==="hatch"&&ka(n)&&et(n))return d("KeyR","Load hatch "+(n.bays+1));if(r==="neck"&&et(n))return d("KeyR","Request the neck");if(r==="dispatch")return d("KeyR",jn(n)?"Clear the electric via 4":"Call electric locomotive");if(r==="request")return d("KeyR",pt(n)?"Admit inbound freight":o?"Request "+l+" release":"Radio for track 4");const b=Gn(n)&&Sa(n)==="stop",v=Math.abs(n.s-Kt(n)),E=n.v*(Kt(n)-n.s)>0,A=r==="approach"||Gn(n),R=E&&v<=oh(n)+Math.abs(n.v)*.46&&(!A||Math.abs(n.v)*3.6>3);if(!et(n)&&(!g&&jo(n)||_||b||R||g&&(v<1||n.v!==0&&(n.s-Kt(n))*n.v>0)))return d(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-Kt(n)));if(_==="points"&&t&&et(n))return d("KeyT","Work "+(c?"I2":"I1")+" as flagman");if(_)return d("KeyE","Climb down");if(jo(n)&&r==="draw")return d("KeyR",o?"Request track 3":a||pt(n)?"Request works lead":"Request route to W");const C=Math.abs(n.s-Kt(n));if(ba(n)!==n.dir)return et(n)?d("KeyX",ba(n)===1?"Select reverse":"Select forward",C):d("Space","Stop to change direction",C);if(!n.power&&!n.v)return d("KeyW",n.dir===1?"Reverse slowly":"Apply power",C);if(n.brake===1)return d("","Braking",C);if(Math.abs(n.v)*3.6>rh(n)+.3&&n.brake<.5)return d("BracketRight","Ease down",C);if(r==="withdraw"&&!o&&!s&&C>16&&n.power===1)return d("","Pull clear",C);if(r==="approach"&&!Ts(n)&&C<16)return d("","Close the buffer gap",C);if((r==="stage"||r==="withdraw"&&s)&&C<4)return d("","Watch the buffers",C);if(r==="hatch"&&C<10)return d("","Creep to the spout",C);if(a&&r==="pump"&&C<4)return d("","Watch the pump",C);if((a||n.paired)&&r==="spot"&&C<3)return d("","Stop clear of the road",C);if(r==="spot"&&C<3)return d("","Watch the door mark",C);if(n.power<3&&C>16&&Math.abs(n.v)*3.6<10&&!n.brake)return d("KeyW","Increase power",C);if(Gn(n)&&C>11&&!e.external){if(!e.rear)return d("KeyF","Look back for flags",C);const y=(t==null?void 0:t.person.corner.side)??1;if(e.stance!==y*2)return d(y>0?"LeftWindow":"RightWindow","Lean out for flags",C)}return Gn(n)&&C<=11?d("","Watch the buffer gap",C):!e.external&&Math.abs(e.stance)<2&&n.dir===1&&n.coupled?d("KeyC","View leading wagon",C):!e.external&&e.rear!==(n.dir===1)?d("KeyF",e.rear?"Look ahead":"Look back",C):d("",r==="pump"?"Approaching pump L":r==="spot"?"Approaching the platform":r==="withdraw"?"Withdrawing":r==="assemble"?"Approaching T21":r==="fetch"?"Approaching G32":r==="mill"?"Approaching the crane":"Watch the clearance",C)}function uy(n){const e=mt(n),t=Lt(n)?[["Couple H43 on the storage track and release its handbrake",["request","approach"]],["Pull clear of I2 and set the lever for M",["clearI2","throw"]],["Stop under the spout. Radio to fill hatch 1",n.bays===0?["hatch","filling"]:[]],["Advance 5.5 m. Stop and radio to fill hatch 2",n.bays===1?["hatch","filling"]:[]],["Draw up to the gate. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Cross, close the gate and release traffic",n.heldRoad?["draw"]:[]],["Pull clear of J3 and request track 3",n.heldRoad?[]:["draw","setting"]],["Secure H43 between T3 and the road, then detach",["stow"]],["Withdraw clear of J3 and call for pickup",["withdraw","dispatch"]],["Couple the electric and release H43",["departure"]]]:pt(n)?[["Radio for the electric freight on track 3",["request"]],["Secure B17 and detach the electric",["arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||Us(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:Ni(n)?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple and release G32",["fetch"]],["Draw up or walk to the cabinet. Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for electric pickup",["dispatch"]],["Couple the electric and release B17",["departure"]]]:kt(n)?[["Request track 4 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:_t(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 4, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:e?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 4",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]];n.job==="roundtrip"&&(n.returning?(t.splice(-4,4,["Leave B17 and G32 at the T3 end, with room for the electric beyond G32",["stow"]],["Withdraw clear of J3 and wait for the works lead",["withdraw","bypass"]],["Park the diesel past W, short of the road",["clearLoop"]],["Radio for the run-around via track 4",["dispatch","runround"]],["Couple the electric to G32 and release B17 for track 2",["departure"]]),t.unshift(["Received B17 and G32 on 3 and exchanged both loads at F and W",[]])):t.push(["Wait for sawn boards and six return pallets",["processing"]],["Collect B17 and G32 for the return via track 2",[]]));const i=n.phase==="done",r=i?t.length:Oi(n)||Lt(n)?t.findIndex(([,g])=>g.includes(n.phase)):n.phase==="assemble"&&Jn(n)?5:ki(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:t.findIndex(([,g])=>g.includes(n.phase)),o=t.map(([g],x)=>`<div class="entry ${r>x?"done":r===x?"active":""}"><strong>${g}</strong><span>${r>x?"✓":r===x?"Current":""}</span></div>`).join(""),s=n.job==="roundtrip"?"<strong>1 → 3 → F and W → 3 → 2</strong><br>Deliver logs and packaging. Collect boards and six pallets. The electric runs around on 4.":Lt(n)?"<strong>Storage → Grain elevator M → Track 3</strong><br>H43 · Wheat · Two hatches, 16 t each. Electric pickup.":pt(n)?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":Ni(n)?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":kt(n)?"<strong>Track 4 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":_t(n)?"<strong>Engine shed → Track 4 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":e?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 4</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=jn(n)?"B17 and G32 returned with the same electric via track 2.":Lt(n)?"Electric departed with H43 carrying 32 t of wheat.":pt(n)?"G32 delivered to F and B17 to W.":Ni(n)?"Electric departed with B17 and G32.":kt(n)?"Depot L received 24 t. T21 empty, hose stowed.":_t(n)?"B17 secured on track 4. Diesel shut down and shed closed.":e?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.",c=i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Violations · ${n.violations}${n.incident?" · "+n.incident:""}<br>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:"<p>"+s+"</p>",l=Lt(n)?"Red diesel · Turquoise H43 · Blue electric · Green route":Oi(n)?"Red diesel · Blue electric · Brown B17 · Gold G32":"Red diesel · Brown B17 · Gold T21 · Green route",h=kr(n),u=g=>Math.floor(g/60)+":"+String(Math.floor(g%60)).padStart(2,"0"),f=(n.booked-vo)/Es,p=i?"":"<p>Shift "+u(n.elapsed)+" · "+(h?"Passenger "+(h.docked?"at platform ":"on ")+(h.path==="one"?"1":"2")+" · ":"")+"Next passenger "+u(n.booked)+" on "+(Xd(f)==="one"?"1":"2")+(n.booked<=n.elapsed?" · held":"")+"</p>";return c+dp(n)+p+o+(i?"":"<p>"+l+"</p>")}const fy=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio for a route or a hopper fill","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Switch driver and flagman at any time","T"],["Send flagman to the current task","K"],["Change riding side at rest","U"],["Board nearest corner step / step down","G"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,e])=>'<div class="entry"><span>'+n+"</span><strong>"+e+"</strong></div>").join("")+"<p>A and D follow the view. Press the opposite key to return to the desk. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. The gauge follows cylinder pressure. Allow time for it to build or release. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class dy{constructor(){He(this,"muted",!1);He(this,"audio");He(this,"bus");He(this,"motor");He(this,"tremolo");He(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const e=this.audio=new AudioContext,t=this.bus=e.createGain();t.gain.value=.3,t.connect(e.destination);const i=this.gain=e.createGain();i.gain.value=0,i.connect(t);const r=this.motor=e.createOscillator();r.setPeriodicWave(e.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const o=e.createOscillator(),s=e.createGain();o.frequency.value=8.75,s.gain.value=.03,o.connect(s).connect(i.gain),this.tremolo=s,o.start()}update(e,t){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(t||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(e.running||e.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(e.starter?12+(1.7-e.starter)*6:31+e.power*5+Math.abs(e.v),r,.31),this.gain.gain.setTargetAtTime(e.running?.09+e.power*.014:e.starter?.106:0,r,.28)}tone(e,t=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const o=r.createOscillator(),s=r.createGain(),a=r.currentTime;o.type="triangle",o.frequency.value=e,s.gain.value=0,s.gain.linearRampToValueAtTime(i,a+.012),s.gain.setValueAtTime(i*.81,a+t*.63),s.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(s).connect(this.bus),o.start(),o.stop(a+t)}}const Ve=n=>document.getElementById(n),Ft=(n,e)=>{n.textContent!==e&&(n.textContent=e)},Vi=Ve("game"),fu=Ve("loading");function py(){try{return sy(Vi)}catch(n){throw fu.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const Ot=py(),Pt=new dy,L=$a();Ot.update(L);const qa=()=>new f2(Ot.camera,Ot.loco,Lt(L)?Ot.hopper:kt(L)?Ot.tank:Ot.car,Oi(L)?Ot.flat:kt(L)?Ot.car:Ot.tank,L,Ot.electric);let ve=qa(),ze=new cp(qa(),L);const cn=()=>ze.view(ve,L),du=()=>hy(L,cn(),ze,ve.seated&&!ve.busy),mn=new Set,jt=Ve("panel"),rc=Ve("action"),nl=Ve("primary"),Li=Ve("secondary");let Ns=0,pu=0,Pa=0,mh=performance.now();function dt(n,e=2.4){Ft(Ve("notice"),n),Ns=e}const us={delivery:{num:"07",name:"Deliver B17",desc:"Track 4 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 4 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 4 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup",next:"grain"},grain:{num:"13",name:"Load the grain hopper",desc:"Storage → Grain elevator M → Track 3 · 32 t of wheat",next:"roundtrip"},roundtrip:{num:"14",name:"Turn the freight around",desc:"Receive on 3 · Serve F and W · Run around via 4 · Return on 2"}},Qi=n=>us[n].num,gh=n=>"industry/order-"+Qi(n)+"/v1",pp="industry/last-order";function Qt(){try{localStorage.setItem(pp,L.job),L.phase==="done"||L.phase==="request"&&!_t(L)&&!ze.manual&&!L.signalling&&!ve.seated&&!ze.changingSide&&!ze.moved||L.phase==="cold"&&!ve.seated&&!L.battery&&!ze.moved&&L.elapsed===0?localStorage.removeItem(gh(L.job)):localStorage.setItem(gh(L.job),JSON.stringify({sim:L,crew:ze.save(),seated:ve.seated,position:ve.pos.toArray(),yaw:ve.yaw,pitch:ve.pitch,stance:ve.stance}))}catch{}pu=L.elapsed}function mp(n){try{const e=localStorage.getItem(gh(n));if(!e)return;const t=JSON.parse(e),i=jv(n,t.sim);return i.job!==n||!Object.keys($a()).every(r=>typeof i[r]==typeof L[r])||!["arrival","processing","bypass","clearLoop","runround","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","clearI2","hatch","filling","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...t,sim:i}}catch{return}}function is(n,e=!0){var i;Ar();const t=e?mp(n):void 0;Object.assign(L,$a(n),t==null?void 0:t.sim),Pa=Ns=0,pu=L.elapsed,Ot.update(L),ve=qa(),ze=new cp(qa(),L),ze.restore(t==null?void 0:t.crew),document.title="Industry · Order "+Qi(n),Ft(Ve("wagonCode"),Oi(L)?"B17 + G32":Ds(L)),Ft(Ve("orderNumber"),"Order "+Qi(n)),t&&(t.seated||!et(L)?ve.board(L,!0):(ve.pos.copy(ve.destination("ladder",L)),Array.isArray(t.position)&&t.position.length===3&&t.position.every(Number.isFinite)&&ve.restorePosition(t.position,!((i=t.crew)!=null&&i.corner)),ve.fov=65),Number.isFinite(t.yaw)&&Number.isFinite(t.pitch)&&(ve.yaw=t.yaw,ve.pitch=t.pitch,ve.seated&&[-2,-1,0,1,2].includes(t.stance)&&(ve.stance=t.stance))),cn().update(0,L,mn),Ot.worker(L,ze,cn().external,ve),Ot.cabDoor(ve.side(L),ve.doorOpen,cn()===ze.person&&ve.seated?ze.person.corner.side*2:ve.headX),Qt(),t&&(Ot.renderer.render(Ot.scene,Ot.camera),xp(),On("saved"))}function my(){let n="delivery";try{const e=localStorage.getItem(pp);e&&Object.hasOwn(us,e)&&(n=e)}catch{}is(n)}function Ar(){jt.close(),mn.clear(),mh=performance.now(),Pt.update(L,!1)}function On(n){const e=L.phase==="done",t=mt(L),i="Order "+Qi(L.job),r={rules:"Yard rulebook",order:e?_t(L)?"Shed record":t?"Departure record":"Delivery record":"Shunting order "+Qi(L.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Qi(L.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};Ft(Ve("heading"),r[n]);const o=Ve("content"),s=n==="jobs";if(jt.classList.toggle("rules",n==="rules"),n==="rules"){o.replaceChildren();const c=document.createElement("a");c.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",c.target="_blank",c.rel="noopener",c.textContent="Illustrated rulebook (PDF)",o.append(c),o.insertAdjacentHTML("beforeend",dp(L));for(const l of m2.trim().split(/\n\n+/).slice(1)){const h=l.startsWith("## "),u=document.createElement(h?"h2":"p"),f=l.startsWith("Red above")?"red":l.startsWith("Vertical white")?"rail":l.startsWith("One yellow flag")?"flag":"";if(f){const p=document.createElement("span");p.className="swatch "+f,u.append(p)}u.append(l.replace(/^## /,"")),o.append(u)}}else if(s){o.innerHTML="";for(const c of Object.keys(us)){const l=document.createElement("button");l.className="choice";const h=c===L.job,u=h?e?"Complete":"Current":mp(c)?"Resume":"Start",{name:f,desc:p}=us[c];l.innerHTML=`<strong>${Qi(c)} · ${f}</strong><b>${u}</b><span>${p}</span>`,l.onclick=()=>h?Ar():is(c),o.append(l)}}else o.innerHTML=n==="controls"?fy:n==="pause"?"<p>"+i+" · "+du().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":uy(L);const a=e&&n==="order"?us[L.job].next:void 0;Ft(nl,n==="restart"?"Restart":n==="controls"||n==="rules"||s?"Close":a?a==="collection"?"Collect B17":"Start order "+Qi(a):e?"Return to yard":"Resume"),nl.onclick=n==="restart"?()=>is(L.job,!1):a?()=>is(a):Ar,Li.hidden=!1,n==="rules"||n==="controls"?(Ft(Li,n==="rules"?"Controls":"Rulebook"),Li.onclick=()=>On(n==="rules"?"controls":"rules")):n==="restart"?(Ft(Li,"Cancel"),Li.onclick=Ar):n==="pause"||n==="saved"||s||e?(Ft(Li,"Restart order"),Li.onclick=e?()=>is(L.job,!1):()=>On("restart")):(Ft(Li,n==="order"?"Controls":i),Li.onclick=()=>On(n==="order"?"controls":"order")),mn.clear(),Qt(),Pt.update(L,!0),Ve("tooltip").hidden=!0,jt.open||jt.showModal(),jt.scrollTop=0,nl.focus({preventScroll:!0})}jt.oncancel=n=>{n.preventDefault(),Ar()};jt.onclick=n=>{n.target===jt&&!jt.matches(":hover")&&Ar()};function xh(n){var e;if(((e=L.overrun)==null?void 0:e.direction)===L.dir&&n)return dt("Reverse and move back clear first.");if((ze.returning||ze.changingSide||ze.person.busy)&&n)return dt("Wait for the flagman to board.");su(L,n)?Pt.tone(122,.053,.09):dt(L.parked?"Release the engine handbrake first.":L.phase==="request"?"Call by radio first.":L.handbrake&&L.coupled?"Release "+Ds(L)+"’s handbrake first.":"Wait for the route.")}function oc(n){if(Pt.start(),jt.open){n==="KeyL"&&!jt.classList.contains("rules")?On("rules"):n==="KeyJ"&&Ve("heading").textContent!=="Shunting jobs"?On("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&Ar();return}if(n==="KeyM"){Pt.muted=!Pt.muted,Pt.muted||Pt.start(),Ve("wave").setAttribute("d",Pt.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return On("pause");if(n==="KeyL")return On("rules");if(n==="KeyH")return On("controls");if(n==="KeyO")return On("order");if(n==="KeyT"){ze.swap(L),mn.clear(),Nt=void 0,Ns=0,Qt();return}if(cn().busy)return;if(n==="KeyC")return cn().toggle();if(n==="KeyJ")return On("jobs");if(L.phase==="done")return;if(n==="KeyU"){ze.changeSide(L)?(mn.clear(),Qt()):dt(et(L)?"No clear path around the train.":"Stop and set the brake first.");return}if(n==="KeyK"){ze.assign(L)?(mn.clear(),Qt()):dt("No work to assign here.");return}if(ze.changingSide&&n!=="Space")return;const e=cn().workHere(L);if(L.signalling){if(n==="KeyF")return ze.person.watchDriver();if(n==="KeyE"||n==="KeyG"){ze.stepDown(L)?(mn.clear(),Qt()):dt(et(L)?"Move the step clear of the obstruction.":"Stop and set the brake first.");return}if(n==="Space"||n==="KeyW"||n==="KeyS"){if(!ve.seated||ve.busy)return dt("The driver must be in the cab.");n2(L,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Pt.tone(488,.13):dt("Check the route and brakes.");return}if(!ve.seated||ve.busy||n!=="KeyX"&&n!=="KeyR")return}if(ze.manual&&n==="Space"&&ve.seated){ai(L);return}if(ze.manual&&n==="KeyR"&&ve.seated&&!ve.busy&&Of(L)){Pt.tone(774,.14),Qt();return}if(!(ze.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow","Space"].includes(n))){if(!ve.seated||ze.manual){const t=cn(),i=t.destinationNow(L);if(n==="KeyQ")return t.face(i,L);if(n!=="KeyE"&&n!=="KeyG")return;if(t.outside)return t.toggle();if(ze.manual&&(n==="KeyG"||!e&&t.nearestStep(L))){ze.board(L)?(mn.clear(),Qt()):dt("Stand beside a step on a stopped vehicle.");return}if(n!=="KeyE")return;if(!ze.manual&&e&&!_t(L)&&t.near("ladder",L)&&!t.near(e,L)){t.board(L),Qt();return}if(L.gateMotion||i==="path"||i==="bend")return;if(L.phase==="protect"&&!xn(L))return dt("Wait for crossing green.");if(!t.near(i,L))return dt("Walk closer. Q faces the marker.");if(i==="step")return dt("Stand closer to a corner step.");if(i==="ladder"){t.board(L),Qt();return}if(e&&!ze.clearsDeparture(L))return dt("Step down from the departing train first.");e&&t.operate(L)&&(e==="reopen"&&dt("Road traffic released."),L.gateMotion&&t.face(e,L),Pt.tone(184,.18),Pt.tone(77,.32),Qt());return}if(!(Zt(L)&&!["KeyE","KeyG","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))&&!(L.phase==="transfer"||L.phase==="filling"||L.phase==="throw"))switch(n){case"KeyP":e2(L)?(Pt.tone(110),Qt()):dt(et(L)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!_t(L)||!["cold","shutdown"].includes(L.phase))return dt("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(L.phase==="cold"?!L.battery:!L.running))return dt(L.phase==="cold"?L.battery?"Use the starter.":"Connect the battery first.":L.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":t2(L)?(Pt.tone(176),Qt()):L.phase==="shutdown"&&!L.parked&&dt("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":ai(L,Math.round(L.brake*100+(n==="BracketRight"?20:-20))/100),Pt.tone(93,.069);return;case"KeyI":return ve.toggleBuffers();case"KeyV":return ve.togglePoints();case"KeyA":case"KeyD":return ve.shift(ve.viewSide(n==="KeyA"?-1:1),mn.has("ShiftLeft")||mn.has("ShiftRight"));case"KeyZ":return ve.shift(0);case"LeftWindow":return ve.shift(ve.viewSide(-1),!0);case"RightWindow":return ve.shift(ve.viewSide(1),!0);case"KeyG":case"KeyE":if(!et(L))return dt("Stop and set the brake to climb down.");if(L.phase==="setting")return dt("Wait for the signal.");if(!ve.canLeave(L))return dt("Move the cab clear of the crossing.");ve.leave(L),Qt();return;case"KeyW":xh(L.power+1);return;case"KeyS":xh(L.power-1);return;case"Space":ai(L),Pt.tone(82,.15);return;case"KeyX":tp(L)?Pt.tone(146):dt(et(L)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return ve.turn();case"KeyB":Pt.tone(392,.74,.33),Pt.tone(311,.75,.32);return;case"KeyR":{const t=L.phase==="hatch";Of(L)?(Pt.tone(774,.14),dt(L.phase==="runround"?"Track 4 reserved. C to follow the electric.":t?"Spout lowering. Keep the brake set.":Zt(L)?"Track 3 reserved for the electric. C for a lineside view.":L.phase==="approach"?mt(L)?Ds(L)+" released. Check the rear window.":ve.rear?"Track 4 clear.":"Track 4 clear. Press F to look back.":L.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),Qt()):dt(L.phase==="hatch"?"Align the hatch under the spout and stop with at least 50% brake.":"Stop clear of the points before calling.");return}}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>oc(n.dataset.key);rc.onclick=()=>oc(du().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLKU]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||jt.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(mn.add(n.code),oc(n.code)))});window.addEventListener("keyup",n=>mn.delete(n.code));window.addEventListener("blur",()=>{mn.clear(),!jt.open&&(L.power||L.v)&&On("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!jt.open&&L.phase!=="request"&&L.phase!=="done"&&On("pause")});window.addEventListener("pagehide",Qt);const Qf=new i1,ed=new de,Er=Ve("tooltip");function gp(n){if(!ve.seated||ze.occupied||L.signalling||ve.busy||ve.external||Math.abs(ve.headX)>1.29||jt.open)return;ed.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),Qf.setFromCamera(ed,Ot.camera);const e=Qf.intersectObjects(Ot.controls.targets,!1)[0];return e&&Ot.controls.keys.get(e.object)}let Nt;Vi.onpointerdown=n=>{Nt||n.button!==0||jt.open||(Pt.start(),Vi.setPointerCapture(n.pointerId),Nt={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:gp(n),notch:L.power,brake:L.brake,moved:!1},Er.hidden=!0)};Vi.onpointermove=n=>{if(!Nt){const i=gp(n);Vi.style.cursor=i?"pointer":"grab",Er.hidden=!i,i&&(Ft(Er,i+(i==="Power"||i==="Brake"?" · Drag":"")),Er.style.left=Math.min(innerWidth-130,n.clientX)+"px",Er.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==Nt.id||jt.open)return;const e=n.clientY-Nt.start,t=Math.max(13,innerHeight*.027);if(Nt.control){if(Nt.moved||(Nt.moved=Math.abs(e)>4),Nt.moved&&Nt.control==="Power"){const i=Be(Nt.notch-Math.round(e/t),0,5);L.power!==i&&xh(i)}Nt.moved&&Nt.control==="Brake"&&ai(L,Nt.brake+e/(4*t))}else cn().drag(n.clientX-Nt.x,n.clientY-Nt.y);Nt.x=n.clientX,Nt.y=n.clientY};Vi.onpointerup=n=>{if((Nt==null?void 0:Nt.id)!==n.pointerId)return;const{control:e,moved:t}=Nt;Nt=void 0,!t&&e&&!jt.open&&oc({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[e])};Vi.onlostpointercapture=()=>{Nt=void 0};Vi.onpointerleave=()=>{Er.hidden=!0};Vi.onwheel=n=>{cn().outside&&(cn().zoom=Be(cn().zoom+n.deltaY*.0012,.51,2.42))};const gy=rc.querySelector("b"),td=rc.querySelector("kbd"),_h=Ve("forward");_h.onpointerdown=n=>{_h.setPointerCapture(n.pointerId),mn.add("KeyW")};_h.onlostpointercapture=()=>mn.delete("KeyW");const nd=Ve("turn");function xp(){const{objective:n,key:e,hint:t,metres:i}=du(),r=L.phase==="done",o=cn(),s=ve.seated&&!ve.busy&&!r&&!ze.manual&&L.phase!=="processing"&&L.phase!=="transfer"&&L.phase!=="filling"&&!Zt(L),a=s&&!L.signalling,c=!ze.changingSide&&(!ve.seated||ze.manual)&&!o.busy&&!o.outside&&!r&&!L.gateMotion&&!(L.phase==="protect"&&!xn(L)),l=ze.showingFlag(L);Ve("crew").hidden=!1;const h=ze.manual||L.signalling,u=ze.manual&&o.nearestStep(L);Ve("assign").hidden=!hs(L)||ze.auto||ze.changingSide||ze.person.busy,Ve("flank").hidden=r||!et(L)||ze.changingSide||ze.auto||ze.person.busy||L.gateMotion!==0||Zt(L)&&!Bi(L)||ze.deployed&&!u,Ve("step").hidden=r||!h||o.busy||ze.changingSide||!et(L)||!u&&!L.signalling,Ft(Ve("step"),L.signalling?"G · Step down":"G · Board step"),Ft(Ve("swap"),h?"T · Driver":"T · Flagman");const f=Ve("aspect");if(f.hidden=!l,!f.hidden){const m=au(L);f.dataset.flag!==m&&(f.dataset.flag=m),Ft(f.querySelector("span"),d2[m]+(L.signalling||!Po(L)?"":" · "+Po(L).name))}Ve("flags").hidden=!L.signalling||!ve.seated||ve.busy||r||Zt(L)||!!hs(L)||L.phase==="filling"||L.phase==="throw",Ve("park").setAttribute("aria-pressed",String(L.parked)),Ve("buffers").setAttribute("aria-pressed",String(ve.buffers)),Ft(Ve("buffers"),ve.buffers?"Cab":"Buffers"),Ft(Ve("objective"),n);const p=Ve("crossing");if(p.hidden=!(L.heldRoad||L.phase==="returnGate"||L.phase==="shove"||Us(L)),!p.hidden){const m=xn(L);p.classList.toggle("clear",m);const d=L.gateMotion?L.gateMotion>0?"opening":"closing":L.worksGate?"open":"closed";Ft(p,(m?"Crossing green":L.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+d)}Ve("distance").hidden=i===void 0,i!==void 0&&Ft(Ve("distance"),i.toFixed(i<10?1:0)+" m"),Ve("drive").hidden=!a||ze.auto||["cold","shutdown"].includes(L.phase),Ve("instruments").hidden=!s,Ve("look").hidden=!a&&!L.signalling,Ve("points").hidden=Ve("buffers").hidden=!a,Ve("leave").hidden=!a||!ve.canLeave(L)||ze.auto,L.signalling&&!s&&Ft(nd,"Change view"),Ve("windows").hidden=!a||ve.external,Ve("groundhelp").hidden=Ve("walk").hidden=!c;const g=cn().workHere(L);Ve("inspect").hidden=ze.auto||!c||!g||!o.near(g,L);const x=o.destinationNow(L);if(Ot.waypoint(c&&L.phase!=="throw"&&!ze.auto&&!o.near(x,L)&&(x!=="step"||et(L)&&L.phase!=="request"&&L.phase!=="dispatch")?o.destination(x,L):void 0),Ve("notice").hidden=Ns<=0||ve.busy,(!a||ve.external||Math.abs(ve.headX)>1.29)&&(Er.hidden=!0),s){Ft(Ve("amount"),Math.round(100*L.brake)+"%"),Ve("points").setAttribute("aria-pressed",String(ve.points)),Ft(Ve("points"),ve.crossing?"Cab":ve.points?"Frog":$h(L)?Lt(L)?"Points I2":"Points I1":es(L)?"Points J3":"Points J");for(const[d,_]of["left","desk","right"].entries())Ve(_).setAttribute("aria-pressed",String(Math.sign(ve.stance)===ve.viewSide(d-1)));Ft(Ve("speed"),(Math.abs(L.v)*3.6).toFixed(1)),Ft(Ve("limit"),"Guide "+Number(rh(L).toFixed(1))+" km/h"),Ve("speed").classList.toggle("above",Math.abs(L.v)*3.6>rh(L)+.05),Ft(Ve("direction"),L.parked?"PARK":L.dir===1?"REV":"FWD"),Ve("power").style.width=L.power*20+"%",Ve("brake").style.width=Math.round(100*L.pressure)+"%";const m=o.corner.vehicle==="engine"&&o.corner.end<0?o.rear:!o.rear;Ft(nd,L.signalling?m?"Look along track":"Look at driver":ve.rear?"Look ahead":"Look back")}rc.disabled=!e,td.hidden=!e,Ft(gy,t),Ft(td,e==="BracketRight"?"]":e==="LeftWindow"?"A ×2":e==="RightWindow"?"D ×2":e.replace("Key",""))}function _p(n){const e=Be((n-mh)/1e3,0,.16);if(mh=n,!jt.open){Pa+=e;const t=L.phase,i=L.holds,r=L.violations,o=L.penalty;for(;Pa>=en;)s2(L),ze.update(L,en)&&(Pt.tone(184,.16),Qt()),Pa-=en;ze.blocked&&(dt("Flagman blocked. Press T to take over."),ze.blocked=!1),t!==L.phase&&((L.phase==="transfer"||L.phase==="done")&&(ve.points=ve.crossing=ve.buffers=!1),L.phase==="done"&&(!_t(L)&&!kt(L)&&!li(L)&&dt("C · "+(mt(L)?"View departure pair":"View unloading"),7),Pt.tone(780,.21)),L.phase==="approach"&&t==="processing"&&dt("Loads ready. Collect B17, then G32."),L.phase==="clearLoop"&&dt("Works lead set. Move the diesel clear of track 4."),L.phase==="approach"&&pt(L)&&dt("Electric clear. Collect both wagons on track 3."),(L.phase==="shove"||L.phase==="assemble"||L.phase==="stow")&&(dt((mt(L)?"Track 3":kt(L)||pt(L)?"Works lead":"Route W")+" set. Check the signal."),Pt.tone(780,.18)),L.phase==="hatch"&&dt(L.bays?"16 t loaded. Advance to hatch 2.":"I2 set for M. Stop at hatch 1."),L.phase==="returnGate"&&Lt(L)&&dt("32 t loaded. Spout clear."),L.phase==="pump"&&dt("I1 set for L. Horizontal bar."),t==="protect"&&(L.phase==="spot"||L.phase==="neck")&&dt("Crossing clear. Gate open."),Qt()),o!==L.penalty?(Pt.tone(54,.35,.58),dt((L.violations!==r?L.incident:i===L.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(L.penalty-o)+" points",4)):i!==L.holds&&dt("Movement limit reached. Brake applied."),L.phase!=="done"&&L.elapsed-pu>1&&Qt(),Ns-=e,Pt.update(L,!1),Ot.update(L);const s=cn()===ve?ze.person:ve;s.busy&&s.update(e,L,new Set),cn().update(e,L,ze.changingSide&&ze.manual?new Set:mn),Ot.worker(L,ze,cn().external,ve),Ot.cabDoor(ve.side(L),ve.doorOpen,cn()===ze.person&&ve.seated?ze.person.corner.side*2:ve.headX),xp(),Ot.renderer.render(Ot.scene,Ot.camera),fu.hidden=!0,Ve("hud").hidden=!1}requestAnimationFrame(_p)}my();jt.open&&(fu.hidden=!0,Ve("hud").hidden=!1);requestAnimationFrame(_p);
