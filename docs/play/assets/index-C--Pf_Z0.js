var $f=Object.defineProperty;var Zf=(n,t,e)=>t in n?$f(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Yt=(n,t,e)=>Zf(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="180",Qf=0,oh=1,td=2,Iu=1,Uu=2,di=3,_i=0,cn=1,jn=2,Ni=0,Fr=1,Za=2,ah=3,ch=4,ed=5,Ki=100,nd=101,id=102,rd=103,sd=104,od=200,ad=201,cd=202,ld=203,Qa=204,tc=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,xd=213,_d=214,ec=0,nc=1,ic=2,kr=3,rc=4,sc=5,oc=6,ac=7,qo=0,vd=1,Md=2,Fi=0,yd=1,bd=2,Sd=3,Ed=4,wd=5,Td=6,Ad=7,Nu=300,zr=301,Hr=302,cc=303,lc=304,Yo=306,hc=1e3,$i=1001,uc=1002,wn=1003,Rd=1004,Ks=1005,Kn=1006,ra=1007,Zi=1008,ti=1009,Fu=1010,Ou=1011,ws=1012,ol=1013,rr=1014,Jn=1015,Fs=1016,al=1017,cl=1018,Ts=1020,Bu=35902,ku=35899,zu=1021,Hu=1022,Gn=1023,As=1026,Rs=1027,ll=1028,hl=1029,Gu=1030,ul=1031,fl=1033,So=33776,Eo=33777,wo=33778,To=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,vc=37808,Mc=37809,yc=37810,bc=37811,Sc=37812,Ec=37813,wc=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Lc=37820,Dc=37821,Ic=36492,Uc=36494,Nc=36495,Fc=36283,Oc=36284,Bc=36285,kc=36286,Cd=3200,Pd=3201,dl=0,Ld=1,Pi="",Mn="srgb",Gr="srgb-linear",Oo="linear",_e="srgb",dr=7680,lh=519,Dd=512,Id=513,Ud=514,Vu=515,Nd=516,Fd=517,Od=518,Bd=519,hh=35044,uh="300 es",$n=2e3,Bo=2001;class Zr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fh=1234567;const Ms=Math.PI/180,Cs=180/Math.PI;function ar(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function pl(n,t){return(n%t+t)%t}function kd(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function zd(n,t,e){return n!==t?(e-n)/(t-n):0}function ys(n,t,e){return(1-e)*n+e*t}function Hd(n,t,e,i){return ys(n,t,1-Math.exp(-e*i))}function Gd(n,t=1){return t-Math.abs(pl(n,t*2)-t)}function Vd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qd(n,t){return n+Math.random()*(t-n)}function Yd(n){return n*(.5-Math.random())}function jd(n){n!==void 0&&(fh=n);let t=fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kd(n){return n*Ms}function Jd(n){return n*Cs}function $d(n){return(n&n-1)===0&&n!==0}function Zd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Qd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tp(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),m=o((i-t)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Qi={DEG2RAD:Ms,RAD2DEG:Cs,generateUUID:ar,clamp:se,euclideanModulo:pl,mapLinear:kd,inverseLerp:zd,lerp:ys,damp:Hd,pingpong:Gd,smoothstep:Vd,smootherstep:Wd,randInt:Xd,randFloat:qd,randFloatSpread:Yd,seededRandom:jd,degToRad:Kd,radToDeg:Jd,isPowerOfTwo:$d,ceilPowerOfTwo:Zd,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:tp,normalize:on,denormalize:Lr};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cr{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3];const f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a;const p=c*f+l*d+h*m+u*x,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const M=Math.sqrt(b),T=Math.atan2(M,p*E);g=Math.sin(g*T)/M,a=Math.sin(a*T)/M}const _=a*E;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sa.copy(this).projectOnVector(t),this.sub(sa)}reflect(t){return this.sub(sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new D,dh=new cr;class te{constructor(t,e,i,r,s,o,a,c,l){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=r[0],g=r[3],p=r[6],E=r[1],b=r[4],_=r[7],M=r[2],T=r[5],R=r[8];return s[0]=o*x+a*E+c*M,s[3]=o*g+a*b+c*T,s[6]=o*p+a*_+c*R,s[1]=l*x+h*E+u*M,s[4]=l*g+h*b+u*T,s[7]=l*p+h*_+u*R,s[2]=f*x+d*E+m*M,s[5]=f*g+d*b+m*T,s[8]=f*p+d*_+m*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=e*u+i*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(r*l-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oa.makeScale(t,e)),this}rotate(t){return this.premultiply(oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new te;function Wu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ep(){const n=ko("canvas");return n.style.display="block",n}const ph={};function Ps(n){n in ph||(ph[n]=!0,console.warn(n))}function np(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const mh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){const n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_e&&(r.r=xi(r.r),r.g=xi(r.g),r.b=xi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?Oo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:t,whitePoint:i,transfer:Oo,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}const ue=ip();function xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let pr;class rp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pr===void 0&&(pr=ko("canvas")),pr.width=t.width,pr.height=t.height;const r=pr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xi(e[i]/255)*255):e[i]=xi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sp=0;class ml{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(aa(r[o].image)):s.push(aa(r[o]))}else s=aa(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let op=0;const ca=new D;class en extends Zr{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,i=$i,r=$i,s=Kn,o=Zi,a=Gn,c=ti,l=en.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ar(),this.name="",this.source=new ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hc:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hc:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Nu;en.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,i=0,r=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,_=(d+1)/2,M=(p+1)/2,T=(h+f)/4,R=(u+x)/4,P=(m+g)/4;return b>_&&b>M?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=T/i,s=R/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=T/r,s=P/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=R/s,r=P/s),this.set(i,r,s,e),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ap extends Zr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const r={width:t,height:e,depth:i.depth},s=new en(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ml(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends ap{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xu extends en{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cp extends en{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Js.copy(i.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),$s.subVectors(this.max,ss),mr.subVectors(t.a,ss),gr.subVectors(t.b,ss),xr.subVectors(t.c,ss),bi.subVectors(gr,mr),Si.subVectors(xr,gr),Hi.subVectors(mr,xr);let e=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Hi.y,Hi.x,0];return!la(e,mr,gr,xr,$s)||(e=[1,0,0,0,1,0,0,0,1],!la(e,mr,gr,xr,$s))?!1:(Zs.crossVectors(bi,Si),e=[Zs.x,Zs.y,Zs.z],la(e,mr,gr,xr,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new D,new D,new D,new D,new D,new D,new D,new D],On=new D,Js=new lr,mr=new D,gr=new D,xr=new D,bi=new D,Si=new D,Hi=new D,ss=new D,$s=new D,Zs=new D,Gi=new D;function la(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gi.fromArray(n,s);const a=r.x*Math.abs(Gi.x)+r.y*Math.abs(Gi.y)+r.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=i.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const lp=new lr,os=new D,ha=new D;class Os{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lp.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(os,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(ha)),this.expandByPoint(os.copy(t.center).sub(ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ci=new D,ua=new D,Qs=new D,Ei=new D,fa=new D,to=new D,da=new D;class qu{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ua.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(ua);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=Ei.dot(this.direction),c=-Ei.dot(Qs),l=Ei.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ua).addScaledVector(Qs,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,r,s){fa.subVectors(e,t),to.subVectors(i,t),da.crossVectors(fa,to);let o=this.direction.dot(da),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const c=a*this.direction.dot(to.crossVectors(Ei,to));if(c<0)return null;const l=a*this.direction.dot(fa.cross(Ei));if(l<0||c+l>o)return null;const h=-a*Ei.dot(da);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,r,s,o,a,c,l,h,u,f,d,m,x,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,i,r,s,o,a,c,l,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/_r.setFromMatrixColumn(t,0).length(),s=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,i){const r=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),wi.crossVectors(i,_n),wi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),wi.crossVectors(i,_n)),wi.normalize(),eo.crossVectors(_n,wi),r[0]=wi.x,r[4]=eo.x,r[8]=_n.x,r[1]=wi.y,r[5]=eo.y,r[9]=_n.y,r[2]=wi.z,r[6]=eo.z,r[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],E=i[3],b=i[7],_=i[11],M=i[15],T=r[0],R=r[4],P=r[8],w=r[12],y=r[1],L=r[5],B=r[9],H=r[13],j=r[2],V=r[6],q=r[10],$=r[14],I=r[3],at=r[7],mt=r[11],vt=r[15];return s[0]=o*T+a*y+c*j+l*I,s[4]=o*R+a*L+c*V+l*at,s[8]=o*P+a*B+c*q+l*mt,s[12]=o*w+a*H+c*$+l*vt,s[1]=h*T+u*y+f*j+d*I,s[5]=h*R+u*L+f*V+d*at,s[9]=h*P+u*B+f*q+d*mt,s[13]=h*w+u*H+f*$+d*vt,s[2]=m*T+x*y+g*j+p*I,s[6]=m*R+x*L+g*V+p*at,s[10]=m*P+x*B+g*q+p*mt,s[14]=m*w+x*H+g*$+p*vt,s[3]=E*T+b*y+_*j+M*I,s[7]=E*R+b*L+_*V+M*at,s[11]=E*P+b*B+_*q+M*mt,s[15]=E*w+b*H+_*$+M*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+s*c*u-r*l*u-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+e*l*u-e*a*d-s*o*u+i*o*d+s*a*h-i*l*h)+p*(-r*a*h-e*c*u+e*a*f+r*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],E=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,b=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,_=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,T=e*E+i*b+r*_+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=E*R,t[1]=(x*f*s-u*g*s-x*r*d+i*g*d+u*r*p-i*f*p)*R,t[2]=(a*g*s-x*c*s+x*r*l-i*g*l-a*r*p+i*c*p)*R,t[3]=(u*c*s-a*f*s-u*r*l+i*f*l+a*r*d-i*c*d)*R,t[4]=b*R,t[5]=(h*g*s-m*f*s+m*r*d-e*g*d-h*r*p+e*f*p)*R,t[6]=(m*c*s-o*g*s-m*r*l+e*g*l+o*r*p-e*c*p)*R,t[7]=(o*f*s-h*c*s+h*r*l-e*f*l-o*r*d+e*c*d)*R,t[8]=_*R,t[9]=(m*u*s-h*x*s-m*i*d+e*x*d+h*i*p-e*u*p)*R,t[10]=(o*x*s-m*a*s+m*i*l-e*x*l-o*i*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=M*R,t[13]=(h*x*r-m*u*r+m*i*f-e*x*f-h*i*g+e*u*g)*R,t[14]=(m*a*r-o*x*r-m*i*c+e*x*c+o*i*g-e*a*g)*R,t[15]=(o*u*r-h*a*r+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,E=c*l,b=c*h,_=c*u,M=i.x,T=i.y,R=i.z;return r[0]=(1-(x+p))*M,r[1]=(d+_)*M,r[2]=(m-b)*M,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(f+p))*T,r[6]=(g+E)*T,r[7]=0,r[8]=(m+b)*R,r[9]=(g-E)*R,r[10]=(1-(f+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=_r.set(r[0],r[1],r[2]).length();const o=_r.set(r[4],r[5],r[6]).length(),a=_r.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Bn.copy(this);const l=1/s,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=$n,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r);let m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===$n)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Bo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=$n,c=!1){const l=this.elements,h=2/(e-t),u=2/(i-r),f=-(e+t)/(e-t),d=-(i+r)/(i-r);let m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===$n)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===Bo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const _r=new D,Bn=new Me,hp=new D(0,0,0),up=new D(1,1,1),wi=new D,eo=new D,_n=new D,xh=new Me,_h=new cr;class Fn{constructor(t=0,e=0,i=0,r=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fp=0;const vh=new D,vr=new cr,li=new Me,no=new D,as=new D,dp=new D,pp=new cr,Mh=new D(1,0,0),yh=new D(0,1,0),bh=new D(0,0,1),Sh={type:"added"},mp={type:"removed"},Mr={type:"childadded",child:null},pa={type:"childremoved",child:null};class Xe extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new D,e=new Fn,i=new cr,r=new D(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new te}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(as,no,this.up):li.lookAt(no,as,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(li),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Xe.DEFAULT_UP=new D(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new D,hi=new D,ma=new D,ui=new D,yr=new D,br=new D,Eh=new D,ga=new D,xa=new D,_a=new D,va=new ve,Ma=new ve,ya=new ve;class Hn{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),kn.subVectors(t,e),r.cross(kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){kn.subVectors(r,e),hi.subVectors(i,e),ma.subVectors(t,e);const o=kn.dot(kn),a=kn.dot(hi),c=kn.dot(ma),l=hi.dot(hi),h=hi.dot(ma),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(t,e,i,r,s,o){return va.setScalar(0),Ma.setScalar(0),ya.setScalar(0),va.fromBufferAttribute(t,e),Ma.fromBufferAttribute(t,i),ya.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(va,s.x),o.addScaledVector(Ma,s.y),o.addScaledVector(ya,s.z),o}static isFrontFacing(t,e,i,r){return kn.subVectors(i,e),hi.subVectors(t,e),kn.cross(hi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),kn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return Hn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;yr.subVectors(r,i),br.subVectors(s,i),ga.subVectors(t,i);const c=yr.dot(ga),l=br.dot(ga);if(c<=0&&l<=0)return e.copy(i);xa.subVectors(t,r);const h=yr.dot(xa),u=br.dot(xa);if(h>=0&&u<=h)return e.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(yr,o);_a.subVectors(t,s);const d=yr.dot(_a),m=br.dot(_a);if(m>=0&&d<=m)return e.copy(s);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(br,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Eh.subVectors(s,r),a=(u-h)/(u-h+(d-m)),e.copy(r).addScaledVector(Eh,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(yr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},io={h:0,s:0,l:0};function ba(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ue.workingColorSpace){if(t=pl(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=ba(o,s,t+1/3),this.g=ba(o,s,t),this.b=ba(o,s,t-1/3)}return ue.colorSpaceToWorking(this,r),this}setStyle(t,e=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return ue.workingToColorSpace(Qe.copy(this),t),Math.round(se(Qe.r*255,0,255))*65536+Math.round(se(Qe.g*255,0,255))*256+Math.round(se(Qe.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Qe.copy(this),e);const i=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Mn){ue.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,i=Qe.g,r=Qe.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(io);const i=ys(Ti.h,io.h,e),r=ys(Ti.s,io.s,e),s=ys(Ti.l,io.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new ie;ie.NAMES=Yu;let gp=0;class Qr extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Fr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=tc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qa&&(i.blendSrc=this.blendSrc),this.blendDst!==tc&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mn extends Qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ge=new D,ro=new ut;let xp=0;class Vn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hh,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hh&&(t.usage=this.usage),t}}class ju extends Vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ku extends Vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ge extends Vn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let _p=0;const Cn=new Me,Sa=new Xe,Sr=new D,vn=new lr,cs=new lr,je=new D;class hn extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?Ku:ju)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new te().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{const i=Math.min(t.length,e.count);for(let r=0;r<i;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(vn.min,cs.min),vn.expandByPoint(je),je.addVectors(vn.max,cs.max),vn.expandByPoint(je)):(vn.expandByPoint(cs.min),vn.expandByPoint(cs.max))}vn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)je.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(je));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)je.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(t,l),je.add(Sr)),r=Math.max(r,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new D,c[P]=new D;const l=new D,h=new D,u=new D,f=new ut,d=new ut,m=new ut,x=new D,g=new D;function p(P,w,y){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[P].add(x),a[w].add(x),a[y].add(x),c[P].add(g),c[w].add(g),c[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,w=E.length;P<w;++P){const y=E[P],L=y.start,B=y.count;for(let H=L,j=L+B;H<j;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const b=new D,_=new D,M=new D,T=new D;function R(P){M.fromBufferAttribute(r,P),T.copy(M);const w=a[P];b.copy(w),b.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(T,w);const L=_.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,w=E.length;P<w;++P){const y=E[P],L=y.start,B=y.count;for(let H=L,j=L+B;H<j;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Vn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new Me,Vi=new qu,so=new Os,Th=new D,oo=new D,ao=new D,co=new D,Ea=new D,lo=new D,Ah=new D,ho=new D;class be extends Xe{constructor(t=new hn,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){lo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Ea.fromBufferAttribute(u,t),o?lo.addScaledVector(Ea,h):lo.addScaledVector(Ea.sub(e),h))}e.add(lo)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(s),Vi.copy(t.ray).recast(t.near),!(so.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(so,Th)===null||Vi.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(wh.copy(s).invert(),Vi.copy(t.ray).applyMatrix4(wh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=E,M=b;_<M;_+=3){const T=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);r=uo(this,p,t,i,l,h,u,T,R,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const E=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);r=uo(this,o,t,i,l,h,u,E,b,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=E,M=b;_<M;_+=3){const T=_,R=_+1,P=_+2;r=uo(this,p,t,i,l,h,u,T,R,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const E=g,b=g+1,_=g+2;r=uo(this,o,t,i,l,h,u,E,b,_),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}}function vp(n,t,e,i,r,s,o,a){let c;if(t.side===cn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===_i,a),c===null)return null;ho.copy(a),ho.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ho);return l<e.near||l>e.far?null:{distance:l,point:ho.clone(),object:n}}function uo(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,oo),n.getVertexPosition(c,ao),n.getVertexPosition(l,co);const h=vp(n,t,e,i,oo,ao,co,Ah);if(h){const u=new D;Hn.getBarycoord(Ah,oo,ao,co,u),r&&(h.uv=Hn.getInterpolatedAttribute(r,a,c,l,u,new ut)),s&&(h.uv1=Hn.getInterpolatedAttribute(s,a,c,l,u,new ut)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};Hn.getNormal(oo,ao,co,f.normal),h.face=f,h.barycoord=u}return h}class yi extends hn{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,s,0),m("z","y","x",1,-1,i,e,-t,o,s,1),m("x","z","y",1,1,t,i,e,r,o,2),m("x","z","y",1,-1,t,i,-e,r,o,3),m("x","y","z",1,-1,t,e,i,r,s,4),m("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function m(x,g,p,E,b,_,M,T,R,P,w){const y=_/R,L=M/P,B=_/2,H=M/2,j=T/2,V=R+1,q=P+1;let $=0,I=0;const at=new D;for(let mt=0;mt<q;mt++){const vt=mt*L-H;for(let Vt=0;Vt<V;Vt++){const $t=Vt*y-B;at[x]=$t*E,at[g]=vt*b,at[p]=j,l.push(at.x,at.y,at.z),at[x]=0,at[g]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(Vt/R),u.push(1-mt/P),$+=1}}for(let mt=0;mt<P;mt++)for(let vt=0;vt<R;vt++){const Vt=f+vt+V*mt,$t=f+vt+V*(mt+1),oe=f+(vt+1)+V*(mt+1),re=f+(vt+1)+V*mt;c.push(Vt,$t,re),c.push($t,oe,re),I+=6}a.addGroup(d,I,w),d+=I,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function an(n){const t={};for(let e=0;e<n.length;e++){const i=Vr(n[e]);for(const r in i)t[r]=i[r]}return t}function Mp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ju(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const yp={clone:Vr,merge:an};var bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vi extends Qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class $u extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new D,Rh=new ut,Ch=new ut;class bn extends $u{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ch),e.subVectors(Ch,Rh)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Er=-90,wr=1;class Ep extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new bn(Er,wr,t,e);r.layers=this.layers,this.add(r);const s=new bn(Er,wr,t,e);s.layers=this.layers,this.add(s);const o=new bn(Er,wr,t,e);o.layers=this.layers,this.add(o);const a=new bn(Er,wr,t,e);a.layers=this.layers,this.add(a);const c=new bn(Er,wr,t,e);c.layers=this.layers,this.add(c);const l=new bn(Er,wr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Zu extends en{constructor(t=[],e=zr,i,r,s,o,a,c,l,h){super(t,e,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class wp extends sr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Zu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),s=new vi({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ni});s.uniforms.tEquirect.value=e;const o=new be(r,s),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=Kn),new Ep(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}class gi extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Tp={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class xl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ie(t),this.density=e}clone(){return new xl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ap extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rp extends en{constructor(t=null,e=1,i=1,r,s,o,a,c,l=wn,h=wn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ph extends Vn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Tr=new Me,Lh=new Me,fo=[],Dh=new lr,Cp=new Me,ls=new be,hs=new Os;class Qu extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ph(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Cp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new lr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),Dh.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Dh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Tr),hs.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){const i=this.matrixWorld,r=this.count;if(ls.geometry=this.geometry,ls.material=this.material,ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(i),t.ray.intersectsSphere(hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),Lh.multiplyMatrices(i,Tr),ls.matrixWorld=Lh,ls.raycast(t,fo);for(let o=0,a=fo.length;o<a;o++){const c=fo[o];c.instanceId=s,c.object=this,e.push(c)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rp(new Float32Array(r*this.count),r,this.count,ll,Jn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ta=new D,Pp=new D,Lp=new te;class Yi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ta.subVectors(i,e).cross(Pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ta),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Lp.getNormalMatrix(t),r=this.coplanarPoint(Ta).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new Os,Dp=new ut(.5,.5),po=new D;class _l{constructor(t=new Yi,e=new Yi,i=new Yi,r=new Yi,s=new Yi,o=new Yi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],E=s[12],b=s[13],_=s[14],M=s[15];if(r[0].setComponents(l-o,d-h,p-m,M-E).normalize(),r[1].setComponents(l+o,d+h,p+m,M+E).normalize(),r[2].setComponents(l+a,d+u,p+x,M+b).normalize(),r[3].setComponents(l-a,d-u,p-x,M-b).normalize(),i)r[4].setComponents(c,f,g,_).normalize(),r[5].setComponents(l-c,d-f,p-g,M-_).normalize();else if(r[4].setComponents(l-c,d-f,p-g,M-_).normalize(),e===$n)r[5].setComponents(l+c,d+f,p+g,M+_).normalize();else if(e===Bo)r[5].setComponents(c,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=Dp.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(po.x=r.normal.x>0?t.max.x:t.min.x,po.y=r.normal.y>0?t.max.y:t.min.y,po.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ip extends en{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tf extends en{constructor(t,e,i=rr,r,s,o,a=wn,c=wn,l,h=As,u=1){if(h!==As&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ef extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hr extends hn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new D,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Wr extends hn{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=i/2;let p=0;E(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function E(){const _=new D,M=new D;let T=0;const R=(e-t)/i;for(let P=0;P<=s;P++){const w=[],y=P/s,L=y*(e-t)+t;for(let B=0;B<=r;B++){const H=B/r,j=H*c+a,V=Math.sin(j),q=Math.cos(j);M.x=L*V,M.y=-y*i+g,M.z=L*q,u.push(M.x,M.y,M.z),_.set(V,R,q).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-y),w.push(m++)}x.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){const y=x[w][P],L=x[w+1][P],B=x[w+1][P+1],H=x[w][P+1];(t>0||w!==0)&&(h.push(y,L,H),T+=3),(e>0||w!==s-1)&&(h.push(L,B,H),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){const M=m,T=new ut,R=new D;let P=0;const w=_===!0?t:e,y=_===!0?1:-1;for(let B=1;B<=r;B++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const L=m;for(let B=0;B<=r;B++){const j=B/r*c+a,V=Math.cos(j),q=Math.sin(j);R.x=w*q,R.y=g*y,R.z=w*V,u.push(R.x,R.y,R.z),f.push(0,y,0),T.x=V*.5+.5,T.y=q*.5*y+.5,d.push(T.x,T.y),m++}for(let B=0;B<r;B++){const H=M+B,j=L+B;_===!0?h.push(j,j+1,H):h.push(j+1,j,H),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vl extends hn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(s.slice(),3)),this.setAttribute("uv",new ge(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new D,_=new D,M=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],b),d(e[T+1],_),d(e[T+2],M),c(b,_,M,E)}function c(E,b,_,M){const T=M+1,R=[];for(let P=0;P<=T;P++){R[P]=[];const w=E.clone().lerp(_,P/T),y=b.clone().lerp(_,P/T),L=T-P;for(let B=0;B<=L;B++)B===0&&P===T?R[P][B]=w:R[P][B]=w.clone().lerp(y,B/L)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const y=Math.floor(w/2);w%2===0?(f(R[P][y+1]),f(R[P+1][y]),f(R[P][y])):(f(R[P][y+1]),f(R[P+1][y+1]),f(R[P+1][y]))}}function l(E){const b=new D;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(E),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){const E=new D;for(let b=0;b<s.length;b+=3){E.x=s[b+0],E.y=s[b+1],E.z=s[b+2];const _=g(E)/2/Math.PI+.5,M=p(E)/Math.PI+.5;o.push(_,1-M)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){const b=o[E+0],_=o[E+2],M=o[E+4],T=Math.max(b,_,M),R=Math.min(b,_,M);T>.9&&R<.1&&(b<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),M<.2&&(o[E+4]+=1))}}function f(E){s.push(E.x,E.y,E.z)}function d(E,b){const _=E*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){const E=new D,b=new D,_=new D,M=new D,T=new ut,R=new ut,P=new ut;for(let w=0,y=0;w<s.length;w+=9,y+=6){E.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),_.set(s[w+6],s[w+7],s[w+8]),T.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),M.copy(E).add(b).add(_).divideScalar(3);const L=g(M);x(T,y+0,E,L),x(R,y+2,b,L),x(P,y+4,_,L)}}function x(E,b,_,M){M<0&&E.x===1&&(o[b]=E.x-1),_.x===0&&_.z===0&&(o[b]=M/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.vertices,t.indices,t.radius,t.details)}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const h=i[r],f=i[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ut:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new D,r=[],s=[],o=[],a=new D,c=new Me;for(let d=0;d<=t;d++){const m=d/t;r[d]=this.getTangentAt(m,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(se(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(se(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let m=1;m<=t;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ml extends si{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){const i=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Up extends Ml{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yl(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const mo=new D,Aa=new yl,Ra=new yl,Ca=new yl;class Np extends si{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new D){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(mo.subVectors(r[0],r[1]).add(r[0]),l=mo);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(mo.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Aa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Ra.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ca.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ra.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ca.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Aa.calc(c),Ra.calc(c),Ca.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ih(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function Fp(n,t){const e=1-n;return e*e*t}function Op(n,t){return 2*(1-n)*n*t}function Bp(n,t){return n*n*t}function bs(n,t,e,i){return Fp(n,t)+Op(n,e)+Bp(n,i)}function kp(n,t){const e=1-n;return e*e*e*t}function zp(n,t){const e=1-n;return 3*e*e*n*t}function Hp(n,t){return 3*(1-n)*n*n*t}function Gp(n,t){return n*n*n*t}function Ss(n,t,e,i,r){return kp(n,t)+zp(n,e)+Hp(n,i)+Gp(n,r)}class nf extends si{constructor(t=new ut,e=new ut,i=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ut){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ss(t,r.x,s.x,o.x,a.x),Ss(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vp extends si{constructor(t=new D,e=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ss(t,r.x,s.x,o.x,a.x),Ss(t,r.y,s.y,o.y,a.y),Ss(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rf extends si{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends si{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sf extends si{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(bs(t,r.x,s.x,o.x),bs(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class of extends si{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(bs(t,r.x,s.x,o.x),bs(t,r.y,s.y,o.y),bs(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Ih(a,c.x,l.x,h.x,u.x),Ih(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new ut().fromArray(r))}return this}}var zc=Object.freeze({__proto__:null,ArcCurve:Up,CatmullRomCurve3:Np,CubicBezierCurve:nf,CubicBezierCurve3:Vp,EllipseCurve:Ml,LineCurve:rf,LineCurve3:Wp,QuadraticBezierCurve:sf,QuadraticBezierCurve3:of,SplineCurve:af});class Xp extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new zc[r.type]().fromJSON(r))}return this}}class Uh extends Xp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new rf(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new sf(this.currentPoint.clone(),new ut(t,e),new ut(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new nf(this.currentPoint.clone(),new ut(t,e),new ut(i,r),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new af(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new Ml(t,e,i,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class jo extends Uh{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new Uh().fromJSON(r))}return this}}function qp(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=cf(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=$p(n,t,s,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<r;f+=e){const d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ls(s,o,e,a,c,l,0),o}function cf(n,t,e,i,r){let s;if(r===c0(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=Nh(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=Nh(o/i|0,n[o],n[o+1],s);return s&&Xr(s,s.next)&&(Is(s),s=s.next),s}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xr(e,e.next)||ke(e.prev,e,e.next)===0)){if(Is(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ls(n,t,e,i,r,s,o){if(!n)return;!o&&s&&n0(n,i,r,s);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(s?jp(n,i,r,s):Yp(n)){t.push(c.i,n.i,l.i),Is(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Kp(or(n),t),Ls(n,t,e,i,r,s,2)):o===2&&Jp(n,t,e,i,r,s):Ls(or(n),t,e,i,r,s,1);break}}}function Yp(n){const t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ps(r,a,s,c,o,l,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function jp(n,t,e,i){const r=n.prev,s=n,o=n.next;if(ke(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Hc(d,m,t,e,i),E=Hc(x,g,t,e,i);let b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=E;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&ps(a,h,c,u,l,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ps(a,h,c,u,l,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&ps(a,h,c,u,l,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=E;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&ps(a,h,c,u,l,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Kp(n,t){let e=n;do{const i=e.prev,r=e.next.next;!Xr(i,r)&&hf(i,e,e.next,r)&&Ds(i,r)&&Ds(r,i)&&(t.push(i.i,e.i,r.i),Is(e),Is(e.next),e=n=r),e=e.next}while(e!==n);return or(e)}function Jp(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s0(o,a)){let c=uf(o,a);o=or(o,o.next),c=or(c,c.next),Ls(o,t,e,i,r,s,0),Ls(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function $p(n,t,e,i){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=cf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(r0(l))}r.sort(Zp);for(let s=0;s<r.length;s++)e=Qp(r[s],e);return e}function Zp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Qp(n,t){const e=t0(n,t);if(!e)return t;const i=uf(e,n);return or(i,i.next),or(e,e.next)}function t0(n,t){let e=t;const i=n.x,r=n.y;let s=-1/0,o;if(Xr(n,e))return e;do{if(Xr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&lf(r<l?i:s,r,c,l,r<l?s:i,r,e.x,e.y)){const u=Math.abs(r-e.y)/(i-e.x);Ds(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&e0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function e0(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function n0(n,t,e,i){let r=n;do r.z===0&&(r.z=Hc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,i0(r)}function i0(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function Hc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function r0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lf(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ps(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&lf(n,t,e,i,r,s,o,a)}function s0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!o0(n,t)&&(Ds(n,t)&&Ds(t,n)&&a0(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Xr(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xr(n,t){return n.x===t.x&&n.y===t.y}function hf(n,t,e,i){const r=xo(ke(n,t,e)),s=xo(ke(n,t,i)),o=xo(ke(e,i,n)),a=xo(ke(e,i,t));return!!(r!==s&&o!==a||r===0&&go(n,e,t)||s===0&&go(n,i,t)||o===0&&go(e,n,i)||a===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xo(n){return n>0?1:n<0?-1:0}function o0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ds(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function a0(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function uf(n,t){const e=Gc(n.i,n.x,n.y),i=Gc(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Nh(n,t,e,i){const r=Gc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Is(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c0(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class l0{static triangulate(t,e,i=2){return qp(t,e,i)}}class Ur{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return Ur.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Fh(t),Oh(i,t);let o=t.length;e.forEach(Fh);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Oh(i,e[c]);const a=l0.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Fh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Oh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Bs extends hn{constructor(t=new jo([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ge(r,3)),this.setAttribute("uv",new ge(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:h0;let b,_=!1,M,T,R,P;p&&(b=p.getSpacedPoints(h),_=!0,f=!1,M=p.computeFrenetFrames(h,!1),T=new D,R=new D,P=new D),f||(g=0,d=0,m=0,x=0);const w=a.extractPoints(l);let y=w.shape;const L=w.holes;if(!Ur.isClockWise(y)){y=y.reverse();for(let nt=0,Z=L.length;nt<Z;nt++){const J=L[nt];Ur.isClockWise(J)&&(L[nt]=J.reverse())}}function H(nt){const J=10000000000000001e-36;let K=nt[0];for(let ft=1;ft<=nt.length;ft++){const rt=ft%nt.length,dt=nt[rt],Kt=dt.x-K.x,jt=dt.y-K.y,A=Kt*Kt+jt*jt,v=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),k=J*v*v;if(A<=k){nt.splice(rt,1),ft--;continue}K=dt}}H(y),L.forEach(H);const j=L.length,V=y;for(let nt=0;nt<j;nt++){const Z=L[nt];y=y.concat(Z)}function q(nt,Z,J){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Z,J)}const $=y.length;function I(nt,Z,J){let K,ft,rt;const dt=nt.x-Z.x,Kt=nt.y-Z.y,jt=J.x-nt.x,A=J.y-nt.y,v=dt*dt+Kt*Kt,k=dt*A-Kt*jt;if(Math.abs(k)>Number.EPSILON){const W=Math.sqrt(v),et=Math.sqrt(jt*jt+A*A),X=Z.x-Kt/W,It=Z.y+dt/W,ht=J.x-A/et,Pt=J.y+jt/et,Lt=((ht-X)*A-(Pt-It)*jt)/(dt*A-Kt*jt);K=X+dt*Lt-nt.x,ft=It+Kt*Lt-nt.y;const st=K*K+ft*ft;if(st<=2)return new ut(K,ft);rt=Math.sqrt(st/2)}else{let W=!1;dt>Number.EPSILON?jt>Number.EPSILON&&(W=!0):dt<-Number.EPSILON?jt<-Number.EPSILON&&(W=!0):Math.sign(Kt)===Math.sign(A)&&(W=!0),W?(K=-Kt,ft=dt,rt=Math.sqrt(v)):(K=dt,ft=Kt,rt=Math.sqrt(v/2))}return new ut(K/rt,ft/rt)}const at=[];for(let nt=0,Z=V.length,J=Z-1,K=nt+1;nt<Z;nt++,J++,K++)J===Z&&(J=0),K===Z&&(K=0),at[nt]=I(V[nt],V[J],V[K]);const mt=[];let vt,Vt=at.concat();for(let nt=0,Z=j;nt<Z;nt++){const J=L[nt];vt=[];for(let K=0,ft=J.length,rt=ft-1,dt=K+1;K<ft;K++,rt++,dt++)rt===ft&&(rt=0),dt===ft&&(dt=0),vt[K]=I(J[K],J[rt],J[dt]);mt.push(vt),Vt=Vt.concat(vt)}let $t;if(g===0)$t=Ur.triangulateShape(V,L);else{const nt=[],Z=[];for(let J=0;J<g;J++){const K=J/g,ft=d*Math.cos(K*Math.PI/2),rt=m*Math.sin(K*Math.PI/2)+x;for(let dt=0,Kt=V.length;dt<Kt;dt++){const jt=q(V[dt],at[dt],rt);Ft(jt.x,jt.y,-ft),K===0&&nt.push(jt)}for(let dt=0,Kt=j;dt<Kt;dt++){const jt=L[dt];vt=mt[dt];const A=[];for(let v=0,k=jt.length;v<k;v++){const W=q(jt[v],vt[v],rt);Ft(W.x,W.y,-ft),K===0&&A.push(W)}K===0&&Z.push(A)}}$t=Ur.triangulateShape(nt,Z)}const oe=$t.length,re=m+x;for(let nt=0;nt<$;nt++){const Z=f?q(y[nt],Vt[nt],re):y[nt];_?(R.copy(M.normals[0]).multiplyScalar(Z.x),T.copy(M.binormals[0]).multiplyScalar(Z.y),P.copy(b[0]).add(R).add(T),Ft(P.x,P.y,P.z)):Ft(Z.x,Z.y,0)}for(let nt=1;nt<=h;nt++)for(let Z=0;Z<$;Z++){const J=f?q(y[Z],Vt[Z],re):y[Z];_?(R.copy(M.normals[nt]).multiplyScalar(J.x),T.copy(M.binormals[nt]).multiplyScalar(J.y),P.copy(b[nt]).add(R).add(T),Ft(P.x,P.y,P.z)):Ft(J.x,J.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){const Z=nt/g,J=d*Math.cos(Z*Math.PI/2),K=m*Math.sin(Z*Math.PI/2)+x;for(let ft=0,rt=V.length;ft<rt;ft++){const dt=q(V[ft],at[ft],K);Ft(dt.x,dt.y,u+J)}for(let ft=0,rt=L.length;ft<rt;ft++){const dt=L[ft];vt=mt[ft];for(let Kt=0,jt=dt.length;Kt<jt;Kt++){const A=q(dt[Kt],vt[Kt],K);_?Ft(A.x,A.y+b[h-1].y,b[h-1].x+J):Ft(A.x,A.y,u+J)}}}Y(),tt();function Y(){const nt=r.length/3;if(f){let Z=0,J=$*Z;for(let K=0;K<oe;K++){const ft=$t[K];Ct(ft[2]+J,ft[1]+J,ft[0]+J)}Z=h+g*2,J=$*Z;for(let K=0;K<oe;K++){const ft=$t[K];Ct(ft[0]+J,ft[1]+J,ft[2]+J)}}else{for(let Z=0;Z<oe;Z++){const J=$t[Z];Ct(J[2],J[1],J[0])}for(let Z=0;Z<oe;Z++){const J=$t[Z];Ct(J[0]+$*h,J[1]+$*h,J[2]+$*h)}}i.addGroup(nt,r.length/3-nt,0)}function tt(){const nt=r.length/3;let Z=0;St(V,Z),Z+=V.length;for(let J=0,K=L.length;J<K;J++){const ft=L[J];St(ft,Z),Z+=ft.length}i.addGroup(nt,r.length/3-nt,1)}function St(nt,Z){let J=nt.length;for(;--J>=0;){const K=J;let ft=J-1;ft<0&&(ft=nt.length-1);for(let rt=0,dt=h+g*2;rt<dt;rt++){const Kt=$*rt,jt=$*(rt+1),A=Z+K+Kt,v=Z+ft+Kt,k=Z+ft+jt,W=Z+K+jt;ae(A,v,k,W)}}}function Ft(nt,Z,J){c.push(nt),c.push(Z),c.push(J)}function Ct(nt,Z,J){Ee(nt),Ee(Z),Ee(J);const K=r.length/3,ft=E.generateTopUV(i,r,K-3,K-2,K-1);C(ft[0]),C(ft[1]),C(ft[2])}function ae(nt,Z,J,K){Ee(nt),Ee(Z),Ee(K),Ee(Z),Ee(J),Ee(K);const ft=r.length/3,rt=E.generateSideWallUV(i,r,ft-6,ft-3,ft-2,ft-1);C(rt[0]),C(rt[1]),C(rt[3]),C(rt[1]),C(rt[2]),C(rt[3])}function Ee(nt){r.push(c[nt*3+0]),r.push(c[nt*3+1]),r.push(c[nt*3+2])}function C(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return u0(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new zc[r.type]().fromJSON(r)),new Bs(i,t.options)}}const h0={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],h=t[r*3+1];return[new ut(s,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],d=t[r*3+1],m=t[r*3+2],x=t[s*3],g=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-u),new ut(f,1-m),new ut(x,1-p)]:[new ut(a,1-c),new ut(h,1-u),new ut(d,1-m),new ut(g,1-p)]}};function u0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bl extends vl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bl(t.radius,t.detail)}}class ks extends hn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const E=p*f-o;for(let b=0;b<l;b++){const _=b*u-s;m.push(_,-E,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){const b=E+l*p,_=E+l*(p+1),M=E+1+l*(p+1),T=E+1+l*p;d.push(b,_,T),d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sl extends hn{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/r,d=new D,m=new ut;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){const p=s+g/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<r;x++){const g=x*(i+1);for(let p=0;p<i;p++){const E=p+g,b=E,_=E+i+1,M=E+i+2,T=E+1;a.push(b,_,T),a.push(_,M,T)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ko extends hn{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){const E=[],b=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){const T=M/e;u.x=-t*Math.cos(r+T*s)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(r+T*s)*Math.sin(o+b*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-b),E.push(l++)}h.push(E)}for(let p=0;p<i;p++)for(let E=0;E<e;E++){const b=h[p][E+1],_=h[p][E],M=h[p+1][E],T=h[p+1][E+1];(p!==0||o>0)&&d.push(b,_,T),(p!==i-1||c<Math.PI)&&d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class El extends hn{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let m=0;m<=r;m++){const x=m/r*s,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=r;m++){const x=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,E=(r+1)*d+m;o.push(x,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class f0 extends Qr{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ie(16777215),this.specular=new ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ts extends Qr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class d0 extends Qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class p0 extends Qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wl extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class m0 extends wl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Pa=new Me,Bh=new D,kh=new D;class ff{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zh=new Me,us=new D,La=new D;class g0 extends ff{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),i.position.copy(us),La.copy(i.position),La.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(La),i.updateMatrixWorld(),r.makeTranslation(-us.x,-us.y,-us.z),zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,i.coordinateSystem,i.reversedDepth)}}class Tl extends wl{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new g0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class df extends $u{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class x0 extends ff{constructor(){super(new df(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _0 extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new x0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class v0 extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Hh=new Me;class M0{constructor(t,e,i=0,r=1/0){this.ray=new qu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(t,e=!0,i=[]){return Vc(t,this,i,e),i.sort(Gh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Vc(t[r],this,i,e);return i.sort(Gh),i}}function Gh(n,t){return n.distance-t.distance}function Vc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Vc(s[o],t,e,!0)}}function Vh(n,t,e,i){const r=y0(i);switch(e){case zu:return n*t;case ll:return n*t/r.components*r.byteLength;case hl:return n*t/r.components*r.byteLength;case Gu:return n*t*2/r.components*r.byteLength;case ul:return n*t*2/r.components*r.byteLength;case Hu:return n*t*3/r.components*r.byteLength;case Gn:return n*t*4/r.components*r.byteLength;case fl:return n*t*4/r.components*r.byteLength;case So:case Eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(n){switch(n){case ti:case Fu:return{byteLength:1,components:1};case ws:case Ou:case Fs:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case rr:case ol:case Jn:return{byteLength:4,components:1};case Bu:case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pf(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function b0(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,D0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pm=`uniform bool receiveShadow;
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
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,bm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,c1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g1=`#ifdef USE_TRANSMISSION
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
#endif`,x1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const b1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`#include <common>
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
}`,C1=`#if DEPTH_PACKING == 3200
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
}`,P1=`#define DISTANCE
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
}`,L1=`#define DISTANCE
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#define LAMBERT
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
}`,k1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,H1=`#define MATCAP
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
}`,G1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,W1=`#define PHONG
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
}`,X1=`#define PHONG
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define STANDARD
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
}`,j1=`#define TOON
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
}`,K1=`#define TOON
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
}`,J1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:S0,alphahash_pars_fragment:E0,alphamap_fragment:w0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:D0,begin_vertex:I0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:H0,color_fragment:G0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:j0,displacementmap_pars_vertex:K0,displacementmap_vertex:J0,emissivemap_fragment:$0,emissivemap_pars_fragment:Z0,colorspace_fragment:Q0,colorspace_pars_fragment:tm,envmap_fragment:em,envmap_common_pars_fragment:nm,envmap_pars_fragment:im,envmap_pars_vertex:rm,envmap_physical_pars_fragment:mm,envmap_vertex:sm,fog_vertex:om,fog_pars_vertex:am,fog_fragment:cm,fog_pars_fragment:lm,gradientmap_pars_fragment:hm,lightmap_pars_fragment:um,lights_lambert_fragment:fm,lights_lambert_pars_fragment:dm,lights_pars_begin:pm,lights_toon_fragment:gm,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:Mm,lights_physical_pars_fragment:ym,lights_fragment_begin:bm,lights_fragment_maps:Sm,lights_fragment_end:Em,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Um,morphinstance_vertex:Nm,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:Bm,morphtarget_vertex:km,normal_fragment_begin:zm,normal_fragment_maps:Hm,normal_pars_fragment:Gm,normal_pars_vertex:Vm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Km,opaque_fragment:Jm,packing:$m,premultiplied_alpha_fragment:Zm,project_vertex:Qm,dithering_fragment:t1,dithering_pars_fragment:e1,roughnessmap_fragment:n1,roughnessmap_pars_fragment:i1,shadowmap_pars_fragment:r1,shadowmap_pars_vertex:s1,shadowmap_vertex:o1,shadowmask_pars_fragment:a1,skinbase_vertex:c1,skinning_pars_vertex:l1,skinning_vertex:h1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:p1,tonemapping_pars_fragment:m1,transmission_fragment:g1,transmission_pars_fragment:x1,uv_pars_fragment:_1,uv_pars_vertex:v1,uv_vertex:M1,worldpos_vertex:y1,background_vert:b1,background_frag:S1,backgroundCube_vert:E1,backgroundCube_frag:w1,cube_vert:T1,cube_frag:A1,depth_vert:R1,depth_frag:C1,distanceRGBA_vert:P1,distanceRGBA_frag:L1,equirect_vert:D1,equirect_frag:I1,linedashed_vert:U1,linedashed_frag:N1,meshbasic_vert:F1,meshbasic_frag:O1,meshlambert_vert:B1,meshlambert_frag:k1,meshmatcap_vert:z1,meshmatcap_frag:H1,meshnormal_vert:G1,meshnormal_frag:V1,meshphong_vert:W1,meshphong_frag:X1,meshphysical_vert:q1,meshphysical_frag:Y1,meshtoon_vert:j1,meshtoon_frag:K1,points_vert:J1,points_frag:$1,shadow_vert:Z1,shadow_frag:Q1,sprite_vert:tg,sprite_frag:eg},gt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},qn={basic:{uniforms:an([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:an([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:an([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:an([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:an([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new ie(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:an([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:an([gt.points,gt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:an([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:an([gt.common,gt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:an([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:an([gt.sprite,gt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:an([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:an([gt.lights,gt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};qn.physical={uniforms:an([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const _o={r:0,b:0,g:0},Xi=new Fn,ng=new Me;function ig(n,t,e,i,r,s,o){const a=new ie(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function x(b){let _=!1;const M=m(b);M===null?p(a,c):M&&M.isColor&&(p(M,1),_=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,_){const M=m(_);M&&(M.isCubeTexture||M.mapping===Yo)?(h===void 0&&(h=new be(new yi(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Vr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Xi.copy(_.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Xi)),h.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new ks(2,2),new vi({name:"BackgroundMaterial",uniforms:Vr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ue.getTransfer(M.colorSpace)!==_e,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(_o,Ju(n)),i.buffers.color.setClear(_o.r,_o.g,_o.b,_,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:x,addToRenderList:g,dispose:E}}function rg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(y,L,B,H,j){let V=!1;const q=u(H,B,L);s!==q&&(s=q,l(s.object)),V=d(y,H,B,j),V&&m(y,H,B,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,L,B,H),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,L,B){const H=B.wireframe===!0;let j=i[y.id];j===void 0&&(j={},i[y.id]=j);let V=j[L.id];V===void 0&&(V={},j[L.id]=V);let q=V[H];return q===void 0&&(q=f(c()),V[H]=q),q}function f(y){const L=[],B=[],H=[];for(let j=0;j<e;j++)L[j]=0,B[j]=0,H[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:H,object:y,attributes:{},index:null}}function d(y,L,B,H){const j=s.attributes,V=L.attributes;let q=0;const $=B.getAttributes();for(const I in $)if($[I].location>=0){const mt=j[I];let vt=V[I];if(vt===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor)),mt===void 0||mt.attribute!==vt||vt&&mt.data!==vt.data)return!0;q++}return s.attributesNum!==q||s.index!==H}function m(y,L,B,H){const j={},V=L.attributes;let q=0;const $=B.getAttributes();for(const I in $)if($[I].location>=0){let mt=V[I];mt===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(mt=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(mt=y.instanceColor));const vt={};vt.attribute=mt,mt&&mt.data&&(vt.data=mt.data),j[I]=vt,q++}s.attributes=j,s.attributesNum=q,s.index=H}function x(){const y=s.newAttributes;for(let L=0,B=y.length;L<B;L++)y[L]=0}function g(y){p(y,0)}function p(y,L){const B=s.newAttributes,H=s.enabledAttributes,j=s.attributeDivisors;B[y]=1,H[y]===0&&(n.enableVertexAttribArray(y),H[y]=1),j[y]!==L&&(n.vertexAttribDivisor(y,L),j[y]=L)}function E(){const y=s.newAttributes,L=s.enabledAttributes;for(let B=0,H=L.length;B<H;B++)L[B]!==y[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function b(y,L,B,H,j,V,q){q===!0?n.vertexAttribIPointer(y,L,B,j,V):n.vertexAttribPointer(y,L,B,H,j,V)}function _(y,L,B,H){x();const j=H.attributes,V=B.getAttributes(),q=L.defaultAttributeValues;for(const $ in V){const I=V[$];if(I.location>=0){let at=j[$];if(at===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const mt=at.normalized,vt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;const $t=Vt.buffer,oe=Vt.type,re=Vt.bytesPerElement,Y=oe===n.INT||oe===n.UNSIGNED_INT||at.gpuType===ol;if(at.isInterleavedBufferAttribute){const tt=at.data,St=tt.stride,Ft=at.offset;if(tt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<I.locationSize;Ct++)p(I.location+Ct,tt.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Ct=0;Ct<I.locationSize;Ct++)g(I.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let Ct=0;Ct<I.locationSize;Ct++)b(I.location+Ct,vt/I.locationSize,oe,mt,St*re,(Ft+vt/I.locationSize*Ct)*re,Y)}else{if(at.isInstancedBufferAttribute){for(let tt=0;tt<I.locationSize;tt++)p(I.location+tt,at.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let tt=0;tt<I.locationSize;tt++)g(I.location+tt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let tt=0;tt<I.locationSize;tt++)b(I.location+tt,vt/I.locationSize,oe,mt,vt*re,vt/I.locationSize*tt*re,Y)}}else if(q!==void 0){const mt=q[$];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(I.location,mt);break;case 3:n.vertexAttrib3fv(I.location,mt);break;case 4:n.vertexAttrib4fv(I.location,mt);break;default:n.vertexAttrib1fv(I.location,mt)}}}}E()}function M(){P();for(const y in i){const L=i[y];for(const B in L){const H=L[B];for(const j in H)h(H[j].object),delete H[j];delete L[B]}delete i[y]}}function T(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const B in L){const H=L[B];for(const j in H)h(H[j].object),delete H[j];delete L[B]}delete i[y.id]}function R(y){for(const L in i){const B=i[L];if(B[y.id]===void 0)continue;const H=B[y.id];for(const j in H)h(H[j].object),delete H[j];delete B[y.id]}}function P(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function sg(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function og(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const P=R===Fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ti&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!P)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function ag(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Yi,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{const E=s?0:i,b=E*4;let _=p.clippingState||null;c.value=_,_=h(m,f,b,d);for(let M=0;M!==b;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(E,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function cg(n){let t=new WeakMap;function e(o,a){return a===cc?o.mapping=zr:a===lc&&(o.mapping=Hr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===cc||a===lc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new wp(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Nr=4,Wh=[.125,.215,.35,.446,.526,.582],Ji=20,Da=new df,Xh=new ie;let Ia=null,Ua=0,Na=0,Fa=!1;const ji=(1+Math.sqrt(5))/2,Ar=1/ji,qh=[new D(-ji,Ar,0),new D(ji,Ar,0),new D(-Ar,0,ji),new D(Ar,0,ji),new D(0,ji,-Ar),new D(0,ji,Ar),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],lg=new D;class Yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){const{size:o=256,position:a=lg}=s;Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===Hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Fs,format:Gn,colorSpace:Gr,depthBuffer:!1},r=jh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(s)),this._blurMaterial=ug(s,t,e)}return r}_compileMaterial(t){const e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,i,r,s){const c=new bn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Xh),u.toneMapping=Fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const x=new mn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new be(new yi,x);let p=!1;const E=t.background;E?E.isColor&&(x.color.copy(E),t.background=null,p=!0):(x.color.copy(Xh),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));const M=this._cubeSize;vo(r,_*M,b>2?M:0,M,M),u.setRenderTarget(r),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=E}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===zr||t.mapping===Hr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;vo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Da)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qh[(r-s-1)%qh.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new be(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Ji;g>Ji&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ji}`);const p=[];let E=0;for(let R=0;R<Ji;++R){const P=R/x,w=Math.exp(-P*P/2);p.push(w),R===0?E+=w:R<g&&(E+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;const _=this._sizeLods[r],M=3*_*(r>b-Nr?r-b+Nr:0),T=4*(this._cubeSize-_);vo(e,M,T,3*_,2*_),c.setRenderTarget(e),c.render(u,Da)}}function hg(n){const t=[],e=[],i=[];let r=n;const s=n-Nr+1+Wh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-Nr?c=Wh[o-n+Nr-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*d),b=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,P=T>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];E.set(w,x*m*T),b.set(f,g*m*T);const y=[T,T,T,T,T,T];_.set(y,p*m*T)}const M=new hn;M.setAttribute("position",new Vn(E,x)),M.setAttribute("uv",new Vn(b,g)),M.setAttribute("faceIndex",new Vn(_,p)),t.push(M),r>Nr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function jh(n,t,e){const i=new sr(n,t,e);return i.texture.mapping=Yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vo(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function ug(n,t,e){const i=new Float32Array(Ji),r=new D(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Kh(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Jh(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function fg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===cc||c===lc,h=c===zr||c===Hr;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yh(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(e===null&&(e=new Yh(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function dg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function pg(n,t,e,i){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const E=d.array;x=d.version;for(let b=0,_=E.length;b<_;b+=3){const M=E[b+0],T=E[b+1],R=E[b+2];f.push(M,T,T,R,R,M)}}else if(m!==void 0){const E=m.array;x=m.version;for(let b=0,_=E.length/3-1;b<_;b+=3){const M=b+0,T=b+1,R=b+2;f.push(M,T,T,R,R,M)}}else return;const g=new(Wu(f)?Ku:ju)(f,1);g.version=x;const p=s.get(u);p&&t.remove(p),s.set(u,g)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function mg(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),e.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*x[E];e.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function xg(n,t,e){const i=new WeakMap,r=new ve;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(a);if(f===void 0||f.count!==u){let y=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let M=a.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const R=new Float32Array(M*T*4*u),P=new Xu(R,M,T,u);P.type=Jn,P.needsUpdate=!0;const w=_*4;for(let L=0;L<u;L++){const B=p[L],H=E[L],j=b[L],V=M*T*4*L;for(let q=0;q<B.count;q++){const $=q*w;m===!0&&(r.fromBufferAttribute(B,q),R[V+$+0]=r.x,R[V+$+1]=r.y,R[V+$+2]=r.z,R[V+$+3]=0),x===!0&&(r.fromBufferAttribute(H,q),R[V+$+4]=r.x,R[V+$+5]=r.y,R[V+$+6]=r.z,R[V+$+7]=0),g===!0&&(r.fromBufferAttribute(j,q),R[V+$+8]=r.x,R[V+$+9]=r.y,R[V+$+10]=r.z,R[V+$+11]=j.itemSize===4?r.w:1)}}f={count:u,texture:P,size:new ut(M,T)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function _g(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const mf=new en,$h=new tf(1,1),gf=new Xu,xf=new cp,_f=new Zu,Zh=[],Qh=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function es(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Zh[r];if(s===void 0&&(s=new Float32Array(r),Zh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Jo(n,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function yg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Sg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;nu.set(i),n.uniformMatrix2fv(this.addr,!1,nu),Ye(e,i)}}function Eg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;eu.set(i),n.uniformMatrix3fv(this.addr,!1,eu),Ye(e,i)}}function wg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;tu.set(i),n.uniformMatrix4fv(this.addr,!1,tu),Ye(e,i)}}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Pg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Lg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Ig(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Ug(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?($h.compareFunction=Vu,s=$h):s=mf,e.setTexture2D(t||s,r)}function Ng(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||xf,r)}function Fg(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||_f,r)}function Og(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||gf,r)}function Bg(n){switch(n){case 5126:return vg;case 35664:return Mg;case 35665:return yg;case 35666:return bg;case 35674:return Sg;case 35675:return Eg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Og}}function kg(n,t){n.uniform1fv(this.addr,t)}function zg(n,t){const e=es(t,this.size,2);n.uniform2fv(this.addr,e)}function Hg(n,t){const e=es(t,this.size,3);n.uniform3fv(this.addr,e)}function Gg(n,t){const e=es(t,this.size,4);n.uniform4fv(this.addr,e)}function Vg(n,t){const e=es(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wg(n,t){const e=es(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xg(n,t){const e=es(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qg(n,t){n.uniform1iv(this.addr,t)}function Yg(n,t){n.uniform2iv(this.addr,t)}function jg(n,t){n.uniform3iv(this.addr,t)}function Kg(n,t){n.uniform4iv(this.addr,t)}function Jg(n,t){n.uniform1uiv(this.addr,t)}function $g(n,t){n.uniform2uiv(this.addr,t)}function Zg(n,t){n.uniform3uiv(this.addr,t)}function Qg(n,t){n.uniform4uiv(this.addr,t)}function tx(n,t,e){const i=this.cache,r=t.length,s=Jo(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||mf,s[o])}function ex(n,t,e){const i=this.cache,r=t.length,s=Jo(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||xf,s[o])}function nx(n,t,e){const i=this.cache,r=t.length,s=Jo(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||_f,s[o])}function ix(n,t,e){const i=this.cache,r=t.length,s=Jo(e,r);qe(i,s)||(n.uniform1iv(this.addr,s),Ye(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||gf,s[o])}function rx(n){switch(n){case 5126:return kg;case 35664:return zg;case 35665:return Hg;case 35666:return Gg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return jg;case 35669:case 35673:return Kg;case 5125:return Jg;case 36294:return $g;case 36295:return Zg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class sx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bg(e.type)}}class ox{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}}class ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function iu(n,t){n.seq.push(t),n.map[t.id]=t}function cx(n,t,e){const i=n.name,r=i.length;for(Oa.lastIndex=0;;){const s=Oa.exec(i),o=Oa.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){iu(e,l===void 0?new sx(a,n,t):new ox(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ax(a),iu(e,u)),e=u}}}class Ao{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);cx(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function ru(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const lx=37297;let hx=0;function ux(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const su=new te;function fx(n){ue._getMatrix(su,ue.workingColorSpace,n);const t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Oo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ou(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ux(n.getShaderSource(t),a)}else return s}function dx(n,t){const e=fx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(n,t){let e;switch(t){case yd:e="Linear";break;case bd:e="Reinhard";break;case Sd:e="Cineon";break;case Ed:e="ACESFilmic";break;case Td:e="AgX";break;case Ad:e="Neutral";break;case wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mo=new D;function mx(){ue.getLuminanceCoefficients(Mo);const n=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function xx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _x(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ms(n){return n!==""}function au(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(vx,yx)}const Mx=new Map;function yx(n,t){let e=ne[t];if(e===void 0){const i=Mx.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(n){return n.replace(bx,Sx)}function Sx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Hr:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ax(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qo:t="ENVMAP_BLENDING_MULTIPLY";break;case vd:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Cx(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ex(e),l=wx(e),h=Tx(e),u=Ax(e),f=Rx(e),d=gx(e),m=xx(s),x=r.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ms).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(g=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Fi?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=Wc(o),o=au(o,e),o=cu(o,e),a=Wc(a),a=au(a,e),a=cu(a,e),o=lu(o),a=lu(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+g+o,_=E+p+a,M=ru(r,r.VERTEX_SHADER,b),T=ru(r,r.FRAGMENT_SHADER,_);r.attachShader(x,M),r.attachShader(x,T),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(x)||"",H=r.getShaderInfoLog(M)||"",j=r.getShaderInfoLog(T)||"",V=B.trim(),q=H.trim(),$=j.trim();let I=!0,at=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,T);else{const mt=ou(r,M,"vertex"),vt=ou(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+mt+`
`+vt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(q===""||$==="")&&(at=!1);at&&(L.diagnostics={runnable:I,programLog:V,vertexShader:{log:q,prefix:g},fragmentShader:{log:$,prefix:p}})}r.deleteShader(M),r.deleteShader(T),P=new Ao(r,x),w=_x(r,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,lx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Dx(t),e.set(t,i)),i}}class Dx{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}}function Ix(n,t,e,i,r,s,o){const a=new gl,c=new Lx,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,L,B,H){const j=B.fog,V=H.geometry,q=w.isMeshStandardMaterial?B.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),I=$&&$.mapping===Yo?$.image.height:null,at=m[w.type];w.precision!==null&&(d=r.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,vt=mt!==void 0?mt.length:0;let Vt=0;V.morphAttributes.position!==void 0&&(Vt=1),V.morphAttributes.normal!==void 0&&(Vt=2),V.morphAttributes.color!==void 0&&(Vt=3);let $t,oe,re,Y;if(at){const pe=qn[at];$t=pe.vertexShader,oe=pe.fragmentShader}else $t=w.vertexShader,oe=w.fragmentShader,c.update(w),re=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const tt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Ft=H.isInstancedMesh===!0,Ct=H.isBatchedMesh===!0,ae=!!w.map,Ee=!!w.matcap,C=!!$,nt=!!w.aoMap,Z=!!w.lightMap,J=!!w.bumpMap,K=!!w.normalMap,ft=!!w.displacementMap,rt=!!w.emissiveMap,dt=!!w.metalnessMap,Kt=!!w.roughnessMap,jt=w.anisotropy>0,A=w.clearcoat>0,v=w.dispersion>0,k=w.iridescence>0,W=w.sheen>0,et=w.transmission>0,X=jt&&!!w.anisotropyMap,It=A&&!!w.clearcoatMap,ht=A&&!!w.clearcoatNormalMap,Pt=A&&!!w.clearcoatRoughnessMap,Lt=k&&!!w.iridescenceMap,st=k&&!!w.iridescenceThicknessMap,Mt=W&&!!w.sheenColorMap,Wt=W&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,xt=!!w.specularColorMap,Zt=!!w.specularIntensityMap,N=et&&!!w.transmissionMap,lt=et&&!!w.thicknessMap,pt=!!w.gradientMap,At=!!w.alphaMap,ot=w.alphaTest>0,Q=!!w.alphaHash,Dt=!!w.extensions;let Jt=Fi;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Jt=n.toneMapping);const we={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:$t,fragmentShader:oe,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&H._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&H.instanceColor!==null,instancingMorph:Ft&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Gr,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:Ee,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:I,aoMap:nt,lightMap:Z,bumpMap:J,normalMap:K,displacementMap:f&&ft,emissiveMap:rt,normalMapObjectSpace:K&&w.normalMapType===Ld,normalMapTangentSpace:K&&w.normalMapType===dl,metalnessMap:dt,roughnessMap:Kt,anisotropy:jt,anisotropyMap:X,clearcoat:A,clearcoatMap:It,clearcoatNormalMap:ht,clearcoatRoughnessMap:Pt,dispersion:v,iridescence:k,iridescenceMap:Lt,iridescenceThicknessMap:st,sheen:W,sheenColorMap:Mt,sheenRoughnessMap:Wt,specularMap:Nt,specularColorMap:xt,specularIntensityMap:Zt,transmission:et,transmissionMap:N,thicknessMap:lt,gradientMap:pt,opaque:w.transparent===!1&&w.blending===Fr&&w.alphaToCoverage===!1,alphaMap:At,alphaTest:ot,alphaHash:Q,combine:w.combine,mapUv:ae&&x(w.map.channel),aoMapUv:nt&&x(w.aoMap.channel),lightMapUv:Z&&x(w.lightMap.channel),bumpMapUv:J&&x(w.bumpMap.channel),normalMapUv:K&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:rt&&x(w.emissiveMap.channel),metalnessMapUv:dt&&x(w.metalnessMap.channel),roughnessMapUv:Kt&&x(w.roughnessMap.channel),anisotropyMapUv:X&&x(w.anisotropyMap.channel),clearcoatMapUv:It&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(w.sheenRoughnessMap.channel),specularMapUv:Nt&&x(w.specularMap.channel),specularColorMapUv:xt&&x(w.specularColorMap.channel),specularIntensityMapUv:Zt&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:lt&&x(w.thicknessMap.channel),alphaMapUv:At&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(K||jt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(ae||At),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Jt,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&ue.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&ue.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===jn,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(E(y,w),b(y,w),y.push(n.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function E(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const y=m[w.type];let L;if(y){const B=qn[y];L=yp.clone(B.uniforms)}else L=w.uniforms;return L}function M(w,y){let L;for(let B=0,H=h.length;B<H;B++){const j=h[B];if(j.cacheKey===y){L=j,++L.usedTimes;break}}return L===void 0&&(L=new Cx(n,y,w,s),h.push(L)),L}function T(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function Ux(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function uu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fu(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Nx),i.length>1&&i.sort(f||uu),r.length>1&&r.sort(f||uu)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Fx(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new fu,n.set(i,[o])):r>=s.length?(o=new fu,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ox(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ie};break;case"SpotLight":e={position:new D,direction:new D,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Bx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let kx=0;function zx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hx(n){const t=new Ox,e=Bx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const r=new D,s=new Me,o=new Me;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,E=0,b=0,_=0,M=0,T=0,R=0;l.sort(zx);for(let w=0,y=l.length;w<y;w++){const L=l[w],B=L.color,H=L.intensity,j=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],H);R++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,i.directionalShadow[d]=I,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=L.shadow.matrix,E++}i.directional[d]=q,d++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(B).multiplyScalar(H),q.distance=j,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[x]=q;const $=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,$.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=$.matrix,L.castShadow){const I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,i.spotShadow[x]=I,i.spotShadowMap[x]=V,_++}x++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(B).multiplyScalar(H),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=q,g++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const $=L.shadow,I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,I.shadowCameraNear=$.camera.near,I.shadowCameraFar=$.camera.far,i.pointShadow[m]=I,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=q,m++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(H),q.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==E||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==M||P.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=E,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=M,P.numLightProbes=R,i.version=kx++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(b.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function du(n){const t=new Hx(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Gx(n){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new du(n),t.set(r,[a])):s>=o.length?(a=new du(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(n,t,e){let i=new _l;const r=new ut,s=new ut,o=new ve,a=new d0({depthPacking:Pd}),c=new p0,l={},h=e.maxTextureSize,u={[_i]:cn,[cn]:_i,[jn]:jn},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new be(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(T,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=p!==di&&this.type===di,j=p===di&&this.type!==di;for(let V=0,q=T.length;V<q;V++){const $=T[V],I=$.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const at=I.getFrameExtents();if(r.multiply(at),s.copy(I.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,I.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,I.mapSize.y=s.y)),I.map===null||H===!0||j===!0){const vt=this.type!==di?{minFilter:wn,magFilter:wn}:{};I.map!==null&&I.map.dispose(),I.map=new sr(r.x,r.y,vt),I.map.texture.name=$.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const mt=I.getViewportCount();for(let vt=0;vt<mt;vt++){const Vt=I.getViewport(vt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),B.viewport(o),I.updateMatrices($,vt),i=I.getFrustum(),_(R,P,I.camera,$,this.type)}I.isPointLightShadow!==!0&&this.type===di&&E(I,P),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(w,y,L)};function E(T,R){const P=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new sr(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,P,d,x,null)}function b(T,R,P,w){let y=null;const L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const B=y.uuid,H=R.uuid;let j=l[B];j===void 0&&(j={},l[B]=j);let V=j[H];V===void 0&&(V=y.clone(),j[H]=V,R.addEventListener("dispose",M)),y=V}if(y.visible=R.visible,y.wireframe=R.wireframe,w===di?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=P}return y}function _(T,R,P,w,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===di)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const H=t.update(T),j=T.material;if(Array.isArray(j)){const V=H.groups;for(let q=0,$=V.length;q<$;q++){const I=V[q],at=j[I.materialIndex];if(at&&at.visible){const mt=b(T,at,w,y);T.onBeforeShadow(n,T,R,P,H,mt,I),n.renderBufferDirect(P,null,H,mt,T,I),T.onAfterShadow(n,T,R,P,H,mt,I)}}}else if(j.visible){const V=b(T,j,w,y);T.onBeforeShadow(n,T,R,P,H,V,null),n.renderBufferDirect(P,null,H,V,T,null),T.onAfterShadow(n,T,R,P,H,V,null)}}const B=T.children;for(let H=0,j=B.length;H<j;H++)_(B[H],R,P,w,y)}function M(T){T.target.removeEventListener("dispose",M);for(const P in l){const w=l[P],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const qx={[ec]:nc,[ic]:oc,[rc]:ac,[kr]:sc,[nc]:ec,[oc]:ic,[ac]:rc,[sc]:kr};function Yx(n,t){function e(){let N=!1;const lt=new ve;let pt=null;const At=new ve(0,0,0,0);return{setMask:function(ot){pt!==ot&&!N&&(n.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){N=ot},setClear:function(ot,Q,Dt,Jt,we){we===!0&&(ot*=Jt,Q*=Jt,Dt*=Jt),lt.set(ot,Q,Dt,Jt),At.equals(lt)===!1&&(n.clearColor(ot,Q,Dt,Jt),At.copy(lt))},reset:function(){N=!1,pt=null,At.set(-1,0,0,0)}}}function i(){let N=!1,lt=!1,pt=null,At=null,ot=null;return{setReversed:function(Q){if(lt!==Q){const Dt=t.get("EXT_clip_control");Q?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),lt=Q;const Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return lt},setTest:function(Q){Q?tt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Q){pt!==Q&&!N&&(n.depthMask(Q),pt=Q)},setFunc:function(Q){if(lt&&(Q=qx[Q]),At!==Q){switch(Q){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case oc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=Q}},setLocked:function(Q){N=Q},setClear:function(Q){ot!==Q&&(lt&&(Q=1-Q),n.clearDepth(Q),ot=Q)},reset:function(){N=!1,pt=null,At=null,ot=null,lt=!1}}}function r(){let N=!1,lt=null,pt=null,At=null,ot=null,Q=null,Dt=null,Jt=null,we=null;return{setTest:function(pe){N||(pe?tt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(pe){lt!==pe&&!N&&(n.stencilMask(pe),lt=pe)},setFunc:function(pe,oi,Xn){(pt!==pe||At!==oi||ot!==Xn)&&(n.stencilFunc(pe,oi,Xn),pt=pe,At=oi,ot=Xn)},setOp:function(pe,oi,Xn){(Q!==pe||Dt!==oi||Jt!==Xn)&&(n.stencilOp(pe,oi,Xn),Q=pe,Dt=oi,Jt=Xn)},setLocked:function(pe){N=pe},setClear:function(pe){we!==pe&&(n.clearStencil(pe),we=pe)},reset:function(){N=!1,lt=null,pt=null,At=null,ot=null,Q=null,Dt=null,Jt=null,we=null}}}const s=new e,o=new i,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,b=null,_=null,M=null,T=null,R=new ie(0,0,0),P=0,w=!1,y=null,L=null,B=null,H=null,j=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,$=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=$>=1):I.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=$>=2);let at=null,mt={};const vt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),$t=new ve().fromArray(vt),oe=new ve().fromArray(Vt);function re(N,lt,pt,At){const ot=new Uint8Array(4),Q=n.createTexture();n.bindTexture(N,Q),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<pt;Dt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(lt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return Q}const Y={};Y[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(kr),J(!1),K(oh),tt(n.CULL_FACE),nt(Ni);function tt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function St(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ft(N,lt){return u[N]!==lt?(n.bindFramebuffer(N,lt),u[N]=lt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ct(N,lt){let pt=d,At=!1;if(N){pt=f.get(lt),pt===void 0&&(pt=[],f.set(lt,pt));const ot=N.textures;if(pt.length!==ot.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Dt=ot.length;Q<Dt;Q++)pt[Q]=n.COLOR_ATTACHMENT0+Q;pt.length=ot.length,At=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,At=!0);At&&n.drawBuffers(pt)}function ae(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const Ee={[Ki]:n.FUNC_ADD,[nd]:n.FUNC_SUBTRACT,[id]:n.FUNC_REVERSE_SUBTRACT};Ee[rd]=n.MIN,Ee[sd]=n.MAX;const C={[od]:n.ZERO,[ad]:n.ONE,[cd]:n.SRC_COLOR,[Qa]:n.SRC_ALPHA,[pd]:n.SRC_ALPHA_SATURATE,[fd]:n.DST_COLOR,[hd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[tc]:n.ONE_MINUS_SRC_ALPHA,[dd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[md]:n.CONSTANT_COLOR,[gd]:n.ONE_MINUS_CONSTANT_COLOR,[xd]:n.CONSTANT_ALPHA,[_d]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(N,lt,pt,At,ot,Q,Dt,Jt,we,pe){if(N===Ni){x===!0&&(St(n.BLEND),x=!1);return}if(x===!1&&(tt(n.BLEND),x=!0),N!==ed){if(N!==g||pe!==w){if((p!==Ki||_!==Ki)&&(n.blendEquation(n.FUNC_ADD),p=Ki,_=Ki),pe)switch(N){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFunc(n.ONE,n.ONE);break;case ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ah:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}E=null,b=null,M=null,T=null,R.set(0,0,0),P=0,g=N,w=pe}return}ot=ot||lt,Q=Q||pt,Dt=Dt||At,(lt!==p||ot!==_)&&(n.blendEquationSeparate(Ee[lt],Ee[ot]),p=lt,_=ot),(pt!==E||At!==b||Q!==M||Dt!==T)&&(n.blendFuncSeparate(C[pt],C[At],C[Q],C[Dt]),E=pt,b=At,M=Q,T=Dt),(Jt.equals(R)===!1||we!==P)&&(n.blendColor(Jt.r,Jt.g,Jt.b,we),R.copy(Jt),P=we),g=N,w=!1}function Z(N,lt){N.side===jn?St(n.CULL_FACE):tt(n.CULL_FACE);let pt=N.side===cn;lt&&(pt=!pt),J(pt),N.blending===Fr&&N.transparent===!1?nt(Ni):nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const At=N.stencilWrite;a.setTest(At),At&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){y!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),y=N)}function K(N){N!==Qf?(tt(n.CULL_FACE),N!==L&&(N===oh?n.cullFace(n.BACK):N===td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),L=N}function ft(N){N!==B&&(q&&n.lineWidth(N),B=N)}function rt(N,lt,pt){N?(tt(n.POLYGON_OFFSET_FILL),(H!==lt||j!==pt)&&(n.polygonOffset(lt,pt),H=lt,j=pt)):St(n.POLYGON_OFFSET_FILL)}function dt(N){N?tt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Kt(N){N===void 0&&(N=n.TEXTURE0+V-1),at!==N&&(n.activeTexture(N),at=N)}function jt(N,lt,pt){pt===void 0&&(at===null?pt=n.TEXTURE0+V-1:pt=at);let At=mt[pt];At===void 0&&(At={type:void 0,texture:void 0},mt[pt]=At),(At.type!==N||At.texture!==lt)&&(at!==pt&&(n.activeTexture(pt),at=pt),n.bindTexture(N,lt||Y[N]),At.type=N,At.texture=lt)}function A(){const N=mt[at];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(N){$t.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Wt(N){oe.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),oe.copy(N))}function Nt(N,lt){let pt=l.get(lt);pt===void 0&&(pt=new WeakMap,l.set(lt,pt));let At=pt.get(N);At===void 0&&(At=n.getUniformBlockIndex(lt,N.name),pt.set(N,At))}function xt(N,lt){const At=l.get(lt).get(N);c.get(lt)!==At&&(n.uniformBlockBinding(lt,At,N.__bindingPointIndex),c.set(lt,At))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,mt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,b=null,_=null,M=null,T=null,R=new ie(0,0,0),P=0,w=!1,y=null,L=null,B=null,H=null,j=null,$t.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:St,bindFramebuffer:Ft,drawBuffers:Ct,useProgram:ae,setBlending:nt,setMaterial:Z,setFlipSided:J,setCullFace:K,setLineWidth:ft,setPolygonOffset:rt,setScissorTest:dt,activeTexture:Kt,bindTexture:jt,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:Lt,texImage3D:st,updateUBOMapping:Nt,uniformBlockBinding:xt,texStorage2D:ht,texStorage3D:Pt,texSubImage2D:W,texSubImage3D:et,compressedTexSubImage2D:X,compressedTexSubImage3D:It,scissor:Mt,viewport:Wt,reset:Zt}}function jx(n,t,e,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,v){return d?new OffscreenCanvas(A,v):ko("canvas")}function x(A,v,k){let W=1;const et=jt(A);if((et.width>k||et.height>k)&&(W=k/Math.max(et.width,et.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(W*et.width),It=Math.floor(W*et.height);u===void 0&&(u=m(X,It));const ht=v?m(X,It):u;return ht.width=X,ht.height=It,ht.getContext("2d").drawImage(A,0,0,X,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+X+"x"+It+")."),ht}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(A,v,k,W,et=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=v;if(v===n.RED&&(k===n.FLOAT&&(X=n.R32F),k===n.HALF_FLOAT&&(X=n.R16F),k===n.UNSIGNED_BYTE&&(X=n.R8)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.R8UI),k===n.UNSIGNED_SHORT&&(X=n.R16UI),k===n.UNSIGNED_INT&&(X=n.R32UI),k===n.BYTE&&(X=n.R8I),k===n.SHORT&&(X=n.R16I),k===n.INT&&(X=n.R32I)),v===n.RG&&(k===n.FLOAT&&(X=n.RG32F),k===n.HALF_FLOAT&&(X=n.RG16F),k===n.UNSIGNED_BYTE&&(X=n.RG8)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RG8UI),k===n.UNSIGNED_SHORT&&(X=n.RG16UI),k===n.UNSIGNED_INT&&(X=n.RG32UI),k===n.BYTE&&(X=n.RG8I),k===n.SHORT&&(X=n.RG16I),k===n.INT&&(X=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGB8UI),k===n.UNSIGNED_SHORT&&(X=n.RGB16UI),k===n.UNSIGNED_INT&&(X=n.RGB32UI),k===n.BYTE&&(X=n.RGB8I),k===n.SHORT&&(X=n.RGB16I),k===n.INT&&(X=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),k===n.UNSIGNED_INT&&(X=n.RGBA32UI),k===n.BYTE&&(X=n.RGBA8I),k===n.SHORT&&(X=n.RGBA16I),k===n.INT&&(X=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),v===n.RGBA){const It=et?Oo:ue.getTransfer(W);k===n.FLOAT&&(X=n.RGBA32F),k===n.HALF_FLOAT&&(X=n.RGBA16F),k===n.UNSIGNED_BYTE&&(X=It===_e?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(A,v){let k;return A?v===null||v===rr||v===Ts?k=n.DEPTH24_STENCIL8:v===Jn?k=n.DEPTH32F_STENCIL8:v===ws&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===rr||v===Ts?k=n.DEPTH_COMPONENT24:v===Jn?k=n.DEPTH_COMPONENT32F:v===ws&&(k=n.DEPTH_COMPONENT16),k}function M(A,v){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==Kn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function T(A){const v=A.target;v.removeEventListener("dispose",T),P(v),v.isVideoTexture&&h.delete(v)}function R(A){const v=A.target;v.removeEventListener("dispose",R),y(v)}function P(A){const v=i.get(A);if(v.__webglInit===void 0)return;const k=A.source,W=f.get(k);if(W){const et=W[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(A),Object.keys(W).length===0&&f.delete(k)}i.remove(A)}function w(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const k=A.source,W=f.get(k);delete W[v.__cacheKey],o.memory.textures--}function y(A){const v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let et=0;et<v.__webglFramebuffer[W].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[W][et]);else n.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)n.deleteFramebuffer(v.__webglFramebuffer[W]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=A.textures;for(let W=0,et=k.length;W<et;W++){const X=i.get(k[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(k[W])}i.remove(A)}let L=0;function B(){L=0}function H(){const A=L;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),L+=1,A}function j(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function V(A,v){const k=i.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function q(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function $(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Y(k,A,v);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function I(A,v){const k=i.get(A);if(A.version>0&&k.__version!==A.version){tt(k,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}const at={[hc]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[uc]:n.MIRRORED_REPEAT},mt={[wn]:n.NEAREST,[Rd]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},vt={[Dd]:n.NEVER,[Bd]:n.ALWAYS,[Id]:n.LESS,[Vu]:n.LEQUAL,[Ud]:n.EQUAL,[Od]:n.GEQUAL,[Nd]:n.GREATER,[Fd]:n.NOTEQUAL};function Vt(A,v){if(v.type===Jn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Kn||v.magFilter===ra||v.magFilter===Ks||v.magFilter===Zi||v.minFilter===Kn||v.minFilter===ra||v.minFilter===Ks||v.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,at[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,at[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,at[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,mt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===wn||v.minFilter!==Ks&&v.minFilter!==Zi||v.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function $t(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",T));const W=v.source;let et=f.get(W);et===void 0&&(et={},f.set(W,et));const X=j(v);if(X!==A.__cacheKey){et[X]===void 0&&(et[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[X].usedTimes++;const It=et[A.__cacheKey];It!==void 0&&(et[A.__cacheKey].usedTimes--,It.usedTimes===0&&w(v)),A.__cacheKey=X,A.__webglTexture=et[X].texture}return k}function oe(A,v,k){return Math.floor(Math.floor(A/k)/v)}function re(A,v,k,W){const X=A.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,W,v.data);else{X.sort((st,Mt)=>st.start-Mt.start);let It=0;for(let st=1;st<X.length;st++){const Mt=X[It],Wt=X[st],Nt=Mt.start+Mt.count,xt=oe(Wt.start,v.width,4),Zt=oe(Mt.start,v.width,4);Wt.start<=Nt+1&&xt===Zt&&oe(Wt.start+Wt.count-1,v.width,4)===xt?Mt.count=Math.max(Mt.count,Wt.start+Wt.count-Mt.start):(++It,X[It]=Wt)}X.length=It+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Pt=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let st=0,Mt=X.length;st<Mt;st++){const Wt=X[st],Nt=Math.floor(Wt.start/4),xt=Math.ceil(Wt.count/4),Zt=Nt%v.width,N=Math.floor(Nt/v.width),lt=xt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),e.texSubImage2D(n.TEXTURE_2D,0,Zt,N,lt,pt,k,W,v.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function Y(A,v,k){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);const et=$t(A,v),X=v.source;e.bindTexture(W,A.__webglTexture,n.TEXTURE0+k);const It=i.get(X);if(X.version!==It.__version||et===!0){e.activeTexture(n.TEXTURE0+k);const ht=ue.getPrimaries(ue.workingColorSpace),Pt=v.colorSpace===Pi?null:ue.getPrimaries(v.colorSpace),Lt=v.colorSpace===Pi||ht===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let st=x(v.image,!1,r.maxTextureSize);st=Kt(v,st);const Mt=s.convert(v.format,v.colorSpace),Wt=s.convert(v.type);let Nt=b(v.internalFormat,Mt,Wt,v.colorSpace,v.isVideoTexture);Vt(W,v);let xt;const Zt=v.mipmaps,N=v.isVideoTexture!==!0,lt=It.__version===void 0||et===!0,pt=X.dataReady,At=M(v,st);if(v.isDepthTexture)Nt=_(v.format===Rs,v.type),lt&&(N?e.texStorage2D(n.TEXTURE_2D,1,Nt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Nt,st.width,st.height,0,Mt,Wt,null));else if(v.isDataTexture)if(Zt.length>0){N&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Zt[0].width,Zt[0].height);for(let ot=0,Q=Zt.length;ot<Q;ot++)xt=Zt[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,ot,Nt,xt.width,xt.height,0,Mt,Wt,xt.data);v.generateMipmaps=!1}else N?(lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,st.width,st.height),pt&&re(v,st,Mt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Nt,st.width,st.height,0,Mt,Wt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,Zt[0].width,Zt[0].height,st.depth);for(let ot=0,Q=Zt.length;ot<Q;ot++)if(xt=Zt[ot],v.format!==Gn)if(Mt!==null)if(N){if(pt)if(v.layerUpdates.size>0){const Dt=Vh(xt.width,xt.height,v.format,v.type);for(const Jt of v.layerUpdates){const we=xt.data.subarray(Jt*Dt/xt.data.BYTES_PER_ELEMENT,(Jt+1)*Dt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Jt,xt.width,xt.height,1,Mt,we)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,st.depth,Mt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,Nt,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,st.depth,Mt,Wt,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,Nt,xt.width,xt.height,st.depth,0,Mt,Wt,xt.data)}else{N&&lt&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Zt[0].width,Zt[0].height);for(let ot=0,Q=Zt.length;ot<Q;ot++)xt=Zt[ot],v.format!==Gn?Mt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,Nt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt.width,xt.height,Mt,Wt,xt.data):e.texImage2D(n.TEXTURE_2D,ot,Nt,xt.width,xt.height,0,Mt,Wt,xt.data)}else if(v.isDataArrayTexture)if(N){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,st.width,st.height,st.depth),pt)if(v.layerUpdates.size>0){const ot=Vh(st.width,st.height,v.format,v.type);for(const Q of v.layerUpdates){const Dt=st.data.subarray(Q*ot/st.data.BYTES_PER_ELEMENT,(Q+1)*ot/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,st.width,st.height,1,Mt,Wt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Wt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,st.width,st.height,st.depth,0,Mt,Wt,st.data);else if(v.isData3DTexture)N?(lt&&e.texStorage3D(n.TEXTURE_3D,At,Nt,st.width,st.height,st.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Wt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,st.width,st.height,st.depth,0,Mt,Wt,st.data);else if(v.isFramebufferTexture){if(lt)if(N)e.texStorage2D(n.TEXTURE_2D,At,Nt,st.width,st.height);else{let ot=st.width,Q=st.height;for(let Dt=0;Dt<At;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Nt,ot,Q,0,Mt,Wt,null),ot>>=1,Q>>=1}}else if(Zt.length>0){if(N&&lt){const ot=jt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,At,Nt,ot.width,ot.height)}for(let ot=0,Q=Zt.length;ot<Q;ot++)xt=Zt[ot],N?pt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,Mt,Wt,xt):e.texImage2D(n.TEXTURE_2D,ot,Nt,Mt,Wt,xt);v.generateMipmaps=!1}else if(N){if(lt){const ot=jt(st);e.texStorage2D(n.TEXTURE_2D,At,Nt,ot.width,ot.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,Wt,st)}else e.texImage2D(n.TEXTURE_2D,0,Nt,Mt,Wt,st);g(v)&&p(W),It.__version=X.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function tt(A,v,k){if(v.image.length!==6)return;const W=$t(A,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const X=i.get(et);if(et.version!==X.__version||W===!0){e.activeTexture(n.TEXTURE0+k);const It=ue.getPrimaries(ue.workingColorSpace),ht=v.colorSpace===Pi?null:ue.getPrimaries(v.colorSpace),Pt=v.colorSpace===Pi||It===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Lt&&!st?Mt[Q]=x(v.image[Q],!0,r.maxCubemapSize):Mt[Q]=st?v.image[Q].image:v.image[Q],Mt[Q]=Kt(v,Mt[Q]);const Wt=Mt[0],Nt=s.convert(v.format,v.colorSpace),xt=s.convert(v.type),Zt=b(v.internalFormat,Nt,xt,v.colorSpace),N=v.isVideoTexture!==!0,lt=X.__version===void 0||W===!0,pt=et.dataReady;let At=M(v,Wt);Vt(n.TEXTURE_CUBE_MAP,v);let ot;if(Lt){N&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Zt,Wt.width,Wt.height);for(let Q=0;Q<6;Q++){ot=Mt[Q].mipmaps;for(let Dt=0;Dt<ot.length;Dt++){const Jt=ot[Dt];v.format!==Gn?Nt!==null?N?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Jt.width,Jt.height,Nt,Jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Zt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,0,0,Jt.width,Jt.height,Nt,xt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt,Zt,Jt.width,Jt.height,0,Nt,xt,Jt.data)}}}else{if(ot=v.mipmaps,N&&lt){ot.length>0&&At++;const Q=jt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Zt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(st){N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,xt,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,Mt[Q].width,Mt[Q].height,0,Nt,xt,Mt[Q].data);for(let Dt=0;Dt<ot.length;Dt++){const we=ot[Dt].image[Q].image;N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,we.width,we.height,Nt,xt,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Zt,we.width,we.height,0,Nt,xt,we.data)}}else{N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,xt,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Zt,Nt,xt,Mt[Q]);for(let Dt=0;Dt<ot.length;Dt++){const Jt=ot[Dt];N?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,0,0,Nt,xt,Jt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt+1,Zt,Nt,xt,Jt.image[Q])}}}g(v)&&p(n.TEXTURE_CUBE_MAP),X.__version=et.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function St(A,v,k,W,et,X){const It=s.convert(k.format,k.colorSpace),ht=s.convert(k.type),Pt=b(k.internalFormat,It,ht,k.colorSpace),Lt=i.get(v),st=i.get(k);if(st.__renderTarget=v,!Lt.__hasExternalTextures){const Mt=Math.max(1,v.width>>X),Wt=Math.max(1,v.height>>X);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,X,Pt,Mt,Wt,v.depth,0,It,ht,null):e.texImage2D(et,X,Pt,Mt,Wt,0,It,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,et,st.__webglTexture,0,ft(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,et,st.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(A,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const W=v.depthTexture,et=W&&W.isDepthTexture?W.type:null,X=_(v.stencilBuffer,et),It=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=ft(v);rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,X,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,X,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,X,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,A)}else{const W=v.textures;for(let et=0;et<W.length;et++){const X=W[et],It=s.convert(X.format,X.colorSpace),ht=s.convert(X.type),Pt=b(X.internalFormat,It,ht,X.colorSpace),Lt=ft(v);k&&rt(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Pt,v.width,v.height):rt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Pt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=i.get(v.depthTexture);W.__renderTarget=v,(!W.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const et=W.__webglTexture,X=ft(v);if(v.depthTexture.format===As)rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===Rs)rt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function ae(A){const v=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const W=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",et)};W.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=W}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const W=A.texture.mipmaps;W&&W.length>0?Ct(v.__webglFramebuffer[0],A):Ct(v.__webglFramebuffer,A)}else if(k){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),Ft(v.__webglDepthbuffer[W],A,!1);else{const et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}else{const W=A.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ft(v.__webglDepthbuffer,A,!1);else{const et=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(A,v,k){const W=i.get(A);v!==void 0&&St(W.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ae(A)}function C(A){const v=A.texture,k=i.get(A),W=i.get(v);A.addEventListener("dispose",R);const et=A.textures,X=A.isWebGLCubeRenderTarget===!0,It=et.length>1;if(It||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,o.memory.textures++),X){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)k.__webglFramebuffer[ht][Pt]=n.createFramebuffer()}else k.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)k.__webglFramebuffer[ht]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(It)for(let ht=0,Pt=et.length;ht<Pt;ht++){const Lt=i.get(et[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&rt(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const Pt=et[ht];k.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);const Lt=s.convert(Pt.format,Pt.colorSpace),st=s.convert(Pt.type),Mt=b(Pt.internalFormat,Lt,st,Pt.colorSpace,A.isXRRenderTarget===!0),Wt=ft(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ft(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)St(k.__webglFramebuffer[ht][Pt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt);else St(k.__webglFramebuffer[ht],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ht=0,Pt=et.length;ht<Pt;ht++){const Lt=et[ht],st=i.get(Lt);let Mt=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Mt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),Vt(Mt,Lt),St(k.__webglFramebuffer,A,Lt,n.COLOR_ATTACHMENT0+ht,Mt,0),g(Lt)&&p(Mt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,W.__webglTexture),Vt(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)St(k.__webglFramebuffer[Pt],A,v,n.COLOR_ATTACHMENT0,ht,Pt);else St(k.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,ht,0);g(v)&&p(ht),e.unbindTexture()}A.depthBuffer&&ae(A)}function nt(A){const v=A.textures;for(let k=0,W=v.length;k<W;k++){const et=v[k];if(g(et)){const X=E(A),It=i.get(et).__webglTexture;e.bindTexture(X,It),p(X),e.unbindTexture()}}}const Z=[],J=[];function K(A){if(A.samples>0){if(rt(A)===!1){const v=A.textures,k=A.width,W=A.height;let et=n.COLOR_BUFFER_BIT;const X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(A),ht=v.length>1;if(ht)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const Pt=A.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const st=i.get(v[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,k,W,0,0,k,W,et,n.NEAREST),c===!0&&(Z.length=0,J.length=0,Z.push(n.COLOR_ATTACHMENT0+Lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Z.push(X),J.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,J)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);const st=i.get(v[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ft(A){return Math.min(r.maxSamples,A.samples)}function rt(A){const v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(A){const v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Kt(A,v){const k=A.colorSpace,W=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Gr&&k!==Pi&&(ue.getTransfer(k)===_e?(W!==Gn||et!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function jt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=I,this.rebindTextures=Ee,this.setupRenderTarget=C,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=St,this.useMultisampledRTT=rt}function Kx(n,t){function e(i,r=Pi){let s;const o=ue.getTransfer(r);if(i===ti)return n.UNSIGNED_BYTE;if(i===al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Ou)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===ol)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Gn)return n.RGBA;if(i===As)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===ll)return n.RED;if(i===hl)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===ul)return n.RG_INTEGER;if(i===fl)return n.RGBA_INTEGER;if(i===So||i===Eo||i===wo||i===To)if(o===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===So)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===So)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===xc||i===_c)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gc||i===xc)return o===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_c)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===Mc||i===yc||i===bc||i===Sc||i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Dc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Uc||i===Nc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ic)return o===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===Bc||i===kc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ef(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new vi({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ks(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends Zr{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Zx,p={},E=e.getContextAttributes();let b=null,_=null;const M=[],T=[],R=new ut;let P=null;const w=new bn;w.viewport=new ve;const y=new bn;y.viewport=new ve;const L=[w,y],B=new v0;let H=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=M[Y];return tt===void 0&&(tt=new wa,M[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=M[Y];return tt===void 0&&(tt=new wa,M[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=M[Y];return tt===void 0&&(tt=new wa,M[Y]=tt),tt.getHandSpace()};function V(Y){const tt=T.indexOf(Y.inputSource);if(tt===-1)return;const St=M[tt];St!==void 0&&(St.update(Y.inputSource,Y.frame,l||o),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){const tt=T[Y];tt!==null&&(T[Y]=null,M[Y].disconnect(tt))}H=null,j=null,g.reset();for(const Y in p)delete p[Y];t.setRenderTarget(b),d=null,f=null,u=null,r=null,_=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",q),r.addEventListener("inputsourceschange",$),E.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ft=null,Ct=null;E.depth&&(Ct=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=E.stencil?Rs:As,Ft=E.stencil?Ts:rr);const ae={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ae),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new sr(f.textureWidth,f.textureHeight,{format:Gn,type:ti,depthTexture:new tf(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,St),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new sr(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Y){for(let tt=0;tt<Y.removed.length;tt++){const St=Y.removed[tt],Ft=T.indexOf(St);Ft>=0&&(T[Ft]=null,M[Ft].disconnect(St))}for(let tt=0;tt<Y.added.length;tt++){const St=Y.added[tt];let Ft=T.indexOf(St);if(Ft===-1){for(let ae=0;ae<M.length;ae++)if(ae>=T.length){T.push(St),Ft=ae;break}else if(T[ae]===null){T[ae]=St,Ft=ae;break}if(Ft===-1)break}const Ct=M[Ft];Ct&&Ct.connect(St)}}const I=new D,at=new D;function mt(Y,tt,St){I.setFromMatrixPosition(tt.matrixWorld),at.setFromMatrixPosition(St.matrixWorld);const Ft=I.distanceTo(at),Ct=tt.projectionMatrix.elements,ae=St.projectionMatrix.elements,Ee=Ct[14]/(Ct[10]-1),C=Ct[14]/(Ct[10]+1),nt=(Ct[9]+1)/Ct[5],Z=(Ct[9]-1)/Ct[5],J=(Ct[8]-1)/Ct[0],K=(ae[8]+1)/ae[0],ft=Ee*J,rt=Ee*K,dt=Ft/(-J+K),Kt=dt*-J;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Kt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const jt=Ee+dt,A=C+dt,v=ft-Kt,k=rt+(Ft-Kt),W=nt*C/A*jt,et=Z*C/A*jt;Y.projectionMatrix.makePerspective(v,k,W,et,jt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function vt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let tt=Y.near,St=Y.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),B.near=y.near=w.near=tt,B.far=y.far=w.far=St,(H!==B.near||j!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,j=B.far),B.layers.mask=Y.layers.mask|6,w.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;const Ft=Y.parent,Ct=B.cameras;vt(B,Ft);for(let ae=0;ae<Ct.length;ae++)vt(Ct[ae],Ft);Ct.length===2?mt(B,w,y):B.projectionMatrix.copy(w.projectionMatrix),Vt(Y,B,Ft)};function Vt(Y,tt,St){St===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(Y){return p[Y]};let $t=null;function oe(Y,tt){if(h=tt.getViewerPose(l||o),m=tt,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ft=!1;St.length!==B.cameras.length&&(B.cameras.length=0,Ft=!0);for(let C=0;C<St.length;C++){const nt=St[C];let Z=null;if(d!==null)Z=d.getViewport(nt);else{const K=u.getViewSubImage(f,nt);Z=K.viewport,C===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let J=L[C];J===void 0&&(J=new bn,J.layers.enable(C),J.viewport=new ve,L[C]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ft===!0&&B.cameras.push(J)}const Ct=r.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const C=u.getDepthInformation(St[0]);C&&C.isValid&&C.texture&&g.init(C,r.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<St.length;C++){const nt=St[C].camera;if(nt){let Z=p[nt];Z||(Z=new ef,p[nt]=Z);const J=u.getCameraImage(nt);Z.sourceTexture=J}}}}for(let St=0;St<M.length;St++){const Ft=T[St],Ct=M[St];Ft!==null&&Ct!==void 0&&Ct.update(Ft,tt,l||o)}$t&&$t(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const re=new pf;re.setAnimationLoop(oe),this.setAnimationLoop=function(Y){$t=Y},this.dispose=function(){}}}const qi=new Fn,t_=new Me;function e_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ju(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,E,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),b=E.envMap,_=E.envMapRotation;b&&(g.envMap.value=b,qi.copy(_),qi.x*=-1,qi.y*=-1,qi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),g.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(qi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function n_(n,t,e,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const _=b.program;i.uniformBlockBinding(E,_)}function l(E,b){let _=r[E.id];_===void 0&&(m(E),_=h(E),r[E.id]=_,E.addEventListener("dispose",g));const M=b.program;i.updateUBOMapping(E,M);const T=t.render.frame;s[E.id]!==T&&(f(E),s[E.id]=T)}function h(E){const b=u();E.__bindingPointIndex=b;const _=n.createBuffer(),M=E.__size,T=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const b=r[E.id],_=E.uniforms,M=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,R=_.length;T<R;T++){const P=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,y=P.length;w<y;w++){const L=P[w];if(d(L,T,w,M)===!0){const B=L.__offset,H=Array.isArray(L.value)?L.value:[L.value];let j=0;for(let V=0;V<H.length;V++){const q=H[V],$=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+j,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,b,_,M){const T=E.value,R=b+"_"+_;if(M[R]===void 0)return typeof T=="number"||typeof T=="boolean"?M[R]=T:M[R]=T.clone(),!0;{const P=M[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return M[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(E){const b=E.uniforms;let _=0;const M=16;for(let R=0,P=b.length;R<P;R++){const w=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,L=w.length;y<L;y++){const B=w[y],H=Array.isArray(B.value)?B.value:[B.value];for(let j=0,V=H.length;j<V;j++){const q=H[j],$=x(q),I=_%M,at=I%$.boundary,mt=I+at;_+=at,mt!==0&&M-mt<$.storage&&(_+=M-mt),B.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=$.storage}}}const T=_%M;return T>0&&(_+=M-T),E.__size=_,E.__cache={},this}function x(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){const b=E.target;b.removeEventListener("dispose",g);const _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class i_{constructor(t={}){const{canvas:e=ep(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let M=!1;this._outputColorSpace=Mn;let T=0,R=0,P=null,w=-1,y=null;const L=new ve,B=new ve;let H=null;const j=new ie(0);let V=0,q=e.width,$=e.height,I=1,at=null,mt=null;const vt=new ve(0,0,q,$),Vt=new ve(0,0,q,$);let $t=!1;const oe=new _l;let re=!1,Y=!1;const tt=new Me,St=new D,Ft=new ve,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Ee(){return P===null?I:1}let C=i;function nt(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sl}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ot,!1),C===null){const F="webgl2";if(C=nt(F,S),C===null)throw nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Z,J,K,ft,rt,dt,Kt,jt,A,v,k,W,et,X,It,ht,Pt,Lt,st,Mt,Wt,Nt,xt,Zt;function N(){Z=new dg(C),Z.init(),Nt=new Kx(C,Z),J=new og(C,Z,t,Nt),K=new Yx(C,Z),J.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ft=new gg(C),rt=new Ux,dt=new jx(C,Z,K,rt,J,Nt,ft),Kt=new cg(_),jt=new fg(_),A=new b0(C),xt=new rg(C,A),v=new pg(C,A,ft,xt),k=new _g(C,v,A,ft),st=new xg(C,J,dt),ht=new ag(rt),W=new Ix(_,Kt,jt,Z,J,xt,ht),et=new e_(_,rt),X=new Fx,It=new Gx(Z),Lt=new ig(_,Kt,jt,K,k,d,c),Pt=new Xx(_,k,J),Zt=new n_(C,ft,J,K),Mt=new sg(C,Z,ft),Wt=new mg(C,Z,ft),ft.programs=W.programs,_.capabilities=J,_.extensions=Z,_.properties=rt,_.renderLists=X,_.shadowMap=Pt,_.state=K,_.info=ft}N();const lt=new Qx(_,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Z.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Z.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(S){S!==void 0&&(I=S,this.setSize(q,$,!1))},this.getSize=function(S){return S.set(q,$)},this.setSize=function(S,F,z=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,$=F,e.width=Math.floor(S*I),e.height=Math.floor(F*I),z===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(q*I,$*I).floor()},this.setDrawingBufferSize=function(S,F,z){q=S,$=F,I=z,e.width=Math.floor(S*z),e.height=Math.floor(F*z),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(vt)},this.setViewport=function(S,F,z,G){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,F,z,G),K.viewport(L.copy(vt).multiplyScalar(I).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,F,z,G){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,F,z,G),K.scissor(B.copy(Vt).multiplyScalar(I).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(S){K.setScissorTest($t=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,z=!0){let G=0;if(S){let O=!1;if(P!==null){const ct=P.texture.format;O=ct===fl||ct===ul||ct===hl}if(O){const ct=P.texture.type,_t=ct===ti||ct===rr||ct===ws||ct===Ts||ct===al||ct===cl,Rt=Lt.getClearColor(),Et=Lt.getClearAlpha(),Gt=Rt.r,qt=Rt.g,kt=Rt.b;_t?(m[0]=Gt,m[1]=qt,m[2]=kt,m[3]=Et,C.clearBufferuiv(C.COLOR,0,m)):(x[0]=Gt,x[1]=qt,x[2]=kt,x[3]=Et,C.clearBufferiv(C.COLOR,0,x))}else G|=C.COLOR_BUFFER_BIT}F&&(G|=C.DEPTH_BUFFER_BIT),z&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Lt.dispose(),X.dispose(),It.dispose(),rt.dispose(),Kt.dispose(),jt.dispose(),k.dispose(),xt.dispose(),Zt.dispose(),W.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Xn),lt.removeEventListener("sessionend",th),ki.stop()};function pt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=ft.autoReset,F=Pt.enabled,z=Pt.autoUpdate,G=Pt.needsUpdate,O=Pt.type;N(),ft.autoReset=S,Pt.enabled=F,Pt.autoUpdate=z,Pt.needsUpdate=G,Pt.type=O}function ot(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){const F=S.target;F.removeEventListener("dispose",Q),Dt(F)}function Dt(S){Jt(S),rt.remove(S)}function Jt(S){const F=rt.get(S).programs;F!==void 0&&(F.forEach(function(z){W.releaseProgram(z)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,z,G,O,ct){F===null&&(F=Ct);const _t=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Xf(S,F,z,G,O);K.setMaterial(G,_t);let Et=z.index,Gt=1;if(G.wireframe===!0){if(Et=v.getWireframeAttribute(z),Et===void 0)return;Gt=2}const qt=z.drawRange,kt=z.attributes.position;let ce=qt.start*Gt,xe=(qt.start+qt.count)*Gt;ct!==null&&(ce=Math.max(ce,ct.start*Gt),xe=Math.min(xe,(ct.start+ct.count)*Gt)),Et!==null?(ce=Math.max(ce,0),xe=Math.min(xe,Et.count)):kt!=null&&(ce=Math.max(ce,0),xe=Math.min(xe,kt.count));const He=xe-ce;if(He<0||He===1/0)return;xt.setup(O,G,Rt,z,Et);let Ae,ye=Mt;if(Et!==null&&(Ae=A.get(Et),ye=Wt,ye.setIndex(Ae)),O.isMesh)G.wireframe===!0?(K.setLineWidth(G.wireframeLinewidth*Ee()),ye.setMode(C.LINES)):ye.setMode(C.TRIANGLES);else if(O.isLine){let zt=G.linewidth;zt===void 0&&(zt=1),K.setLineWidth(zt*Ee()),O.isLineSegments?ye.setMode(C.LINES):O.isLineLoop?ye.setMode(C.LINE_LOOP):ye.setMode(C.LINE_STRIP)}else O.isPoints?ye.setMode(C.POINTS):O.isSprite&&ye.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))ye.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const zt=O._multiDrawStarts,Fe=O._multiDrawCounts,he=O._multiDrawCount,gn=Et?A.get(Et).bytesPerElement:1,fr=rt.get(G).currentProgram.getUniforms();for(let xn=0;xn<he;xn++)fr.setValue(C,"_gl_DrawID",xn),ye.render(zt[xn]/gn,Fe[xn])}else if(O.isInstancedMesh)ye.renderInstances(ce,He,O.count);else if(z.isInstancedBufferGeometry){const zt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Fe=Math.min(z.instanceCount,zt);ye.renderInstances(ce,He,Fe)}else ye.render(ce,He)};function we(S,F,z){S.transparent===!0&&S.side===jn&&S.forceSinglePass===!1?(S.side=cn,S.needsUpdate=!0,js(S,F,z),S.side=_i,S.needsUpdate=!0,js(S,F,z),S.side=jn):js(S,F,z)}this.compile=function(S,F,z=null){z===null&&(z=S),p=It.get(z),p.init(F),b.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ct=O.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const Rt=ct[_t];we(Rt,z,O),G.add(Rt)}else we(ct,z,O),G.add(ct)}),p=b.pop(),G},this.compileAsync=function(S,F,z=null){const G=this.compile(S,F,z);return new Promise(O=>{function ct(){if(G.forEach(function(_t){rt.get(_t).currentProgram.isReady()&&G.delete(_t)}),G.size===0){O(S);return}setTimeout(ct,10)}Z.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let pe=null;function oi(S){pe&&pe(S)}function Xn(){ki.stop()}function th(){ki.start()}const ki=new pf;ki.setAnimationLoop(oi),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(S){pe=S,lt.setAnimationLoop(S),S===null?ki.stop():ki.start()},lt.addEventListener("sessionstart",Xn),lt.addEventListener("sessionend",th),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,P),p=It.get(S,b.length),p.init(F),b.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),oe.setFromProjectionMatrix(tt,$n,F.reversedDepth),Y=this.localClippingEnabled,re=ht.init(this.clippingPlanes,Y),g=X.get(S,E.length),g.init(),E.push(g),lt.enabled===!0&&lt.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&na(ct,F,-1/0,_.sortObjects)}na(S,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(at,mt),ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ae&&Lt.addToRenderList(g,S),this.info.render.frame++,re===!0&&ht.beginShadows();const z=p.state.shadowsArray;Pt.render(z,S,F),re===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(O.length>0)for(let _t=0,Rt=ct.length;_t<Rt;_t++){const Et=ct[_t];nh(G,O,S,Et)}ae&&Lt.render(S);for(let _t=0,Rt=ct.length;_t<Rt;_t++){const Et=ct[_t];eh(g,S,Et,Et.viewport)}}else O.length>0&&nh(G,O,S,F),ae&&Lt.render(S),eh(g,S,F);P!==null&&R===0&&(dt.updateMultisampleRenderTarget(P),dt.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,F),xt.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],re===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function na(S,F,z,G){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||oe.intersectsSprite(S)){G&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(tt);const _t=k.update(S),Rt=S.material;Rt.visible&&g.push(S,_t,Rt,z,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||oe.intersectsObject(S))){const _t=k.update(S),Rt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(tt)),Array.isArray(Rt)){const Et=_t.groups;for(let Gt=0,qt=Et.length;Gt<qt;Gt++){const kt=Et[Gt],ce=Rt[kt.materialIndex];ce&&ce.visible&&g.push(S,_t,ce,z,Ft.z,kt)}}else Rt.visible&&g.push(S,_t,Rt,z,Ft.z,null)}}const ct=S.children;for(let _t=0,Rt=ct.length;_t<Rt;_t++)na(ct[_t],F,z,G)}function eh(S,F,z,G){const O=S.opaque,ct=S.transmissive,_t=S.transparent;p.setupLightsView(z),re===!0&&ht.setGlobalState(_.clippingPlanes,z),G&&K.viewport(L.copy(G)),O.length>0&&Ys(O,F,z),ct.length>0&&Ys(ct,F,z),_t.length>0&&Ys(_t,F,z),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function nh(S,F,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new sr(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Fs:ti,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const ct=p.state.transmissionRenderTarget[G.id],_t=G.viewport||L;ct.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget(),Et=_.getActiveCubeFace(),Gt=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(j),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ae&&Lt.render(z);const qt=_.toneMapping;_.toneMapping=Fi;const kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),re===!0&&ht.setGlobalState(_.clippingPlanes,G),Ys(S,z,G),dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct),Z.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let xe=0,He=F.length;xe<He;xe++){const Ae=F[xe],ye=Ae.object,zt=Ae.geometry,Fe=Ae.material,he=Ae.group;if(Fe.side===jn&&ye.layers.test(G.layers)){const gn=Fe.side;Fe.side=cn,Fe.needsUpdate=!0,ih(ye,z,G,zt,Fe,he),Fe.side=gn,Fe.needsUpdate=!0,ce=!0}}ce===!0&&(dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct))}_.setRenderTarget(Rt,Et,Gt),_.setClearColor(j,V),kt!==void 0&&(G.viewport=kt),_.toneMapping=qt}function Ys(S,F,z){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=S.length;O<ct;O++){const _t=S[O],Rt=_t.object,Et=_t.geometry,Gt=_t.group;let qt=_t.material;qt.allowOverride===!0&&G!==null&&(qt=G),Rt.layers.test(z.layers)&&ih(Rt,F,z,Et,qt,Gt)}}function ih(S,F,z,G,O,ct){S.onBeforeRender(_,F,z,G,O,ct),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,F,z,G,S,ct),O.transparent===!0&&O.side===jn&&O.forceSinglePass===!1?(O.side=cn,O.needsUpdate=!0,_.renderBufferDirect(z,F,G,O,S,ct),O.side=_i,O.needsUpdate=!0,_.renderBufferDirect(z,F,G,O,S,ct),O.side=jn):_.renderBufferDirect(z,F,G,O,S,ct),S.onAfterRender(_,F,z,G,O,ct)}function js(S,F,z){F.isScene!==!0&&(F=Ct);const G=rt.get(S),O=p.state.lights,ct=p.state.shadowsArray,_t=O.state.version,Rt=W.getParameters(S,O.state,ct,F,z),Et=W.getProgramCacheKey(Rt);let Gt=G.programs;G.environment=S.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(S.isMeshStandardMaterial?jt:Kt).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",Q),Gt=new Map,G.programs=Gt);let qt=Gt.get(Et);if(qt!==void 0){if(G.currentProgram===qt&&G.lightsStateVersion===_t)return sh(S,Rt),qt}else Rt.uniforms=W.getUniforms(S),S.onBeforeCompile(Rt,_),qt=W.acquireProgram(Rt,Et),Gt.set(Et,qt),G.uniforms=Rt.uniforms;const kt=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(kt.clippingPlanes=ht.uniform),sh(S,Rt),G.needsLights=Yf(S),G.lightsStateVersion=_t,G.needsLights&&(kt.ambientLightColor.value=O.state.ambient,kt.lightProbe.value=O.state.probe,kt.directionalLights.value=O.state.directional,kt.directionalLightShadows.value=O.state.directionalShadow,kt.spotLights.value=O.state.spot,kt.spotLightShadows.value=O.state.spotShadow,kt.rectAreaLights.value=O.state.rectArea,kt.ltc_1.value=O.state.rectAreaLTC1,kt.ltc_2.value=O.state.rectAreaLTC2,kt.pointLights.value=O.state.point,kt.pointLightShadows.value=O.state.pointShadow,kt.hemisphereLights.value=O.state.hemi,kt.directionalShadowMap.value=O.state.directionalShadowMap,kt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,kt.spotShadowMap.value=O.state.spotShadowMap,kt.spotLightMatrix.value=O.state.spotLightMatrix,kt.spotLightMap.value=O.state.spotLightMap,kt.pointShadowMap.value=O.state.pointShadowMap,kt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=qt,G.uniformsList=null,qt}function rh(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Ao.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function sh(S,F){const z=rt.get(S);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function Xf(S,F,z,G,O){F.isScene!==!0&&(F=Ct),dt.resetTextureUnits();const ct=F.fog,_t=G.isMeshStandardMaterial?F.environment:null,Rt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Gr,Et=(G.isMeshStandardMaterial?jt:Kt).get(G.envMap||_t),Gt=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,qt=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!z.morphAttributes.position,ce=!!z.morphAttributes.normal,xe=!!z.morphAttributes.color;let He=Fi;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(He=_.toneMapping);const Ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ye=Ae!==void 0?Ae.length:0,zt=rt.get(G),Fe=p.state.lights;if(re===!0&&(Y===!0||S!==y)){const rn=S===y&&G.id===w;ht.setState(G,S,rn)}let he=!1;G.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Fe.state.version||zt.outputColorSpace!==Rt||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Et||G.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==qt||zt.morphTargets!==kt||zt.morphNormals!==ce||zt.morphColors!==xe||zt.toneMapping!==He||zt.morphTargetsCount!==ye)&&(he=!0):(he=!0,zt.__version=G.version);let gn=zt.currentProgram;he===!0&&(gn=js(G,F,O));let fr=!1,xn=!1,rs=!1;const Oe=gn.getUniforms(),An=zt.uniforms;if(K.useProgram(gn.program)&&(fr=!0,xn=!0,rs=!0),G.id!==w&&(w=G.id,xn=!0),fr||y!==S){K.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Oe.setValue(C,"projectionMatrix",S.projectionMatrix),Oe.setValue(C,"viewMatrix",S.matrixWorldInverse);const un=Oe.map.cameraPosition;un!==void 0&&un.setValue(C,St.setFromMatrixPosition(S.matrixWorld)),J.logarithmicDepthBuffer&&Oe.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Oe.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,xn=!0,rs=!0)}if(O.isSkinnedMesh){Oe.setOptional(C,O,"bindMatrix"),Oe.setOptional(C,O,"bindMatrixInverse");const rn=O.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Oe.setValue(C,"boneTexture",rn.boneTexture,dt))}O.isBatchedMesh&&(Oe.setOptional(C,O,"batchingTexture"),Oe.setValue(C,"batchingTexture",O._matricesTexture,dt),Oe.setOptional(C,O,"batchingIdTexture"),Oe.setValue(C,"batchingIdTexture",O._indirectTexture,dt),Oe.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Oe.setValue(C,"batchingColorTexture",O._colorsTexture,dt));const Rn=z.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&st.update(O,z,gn),(xn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,Oe.setValue(C,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(An.envMap.value=Et,An.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),xn&&(Oe.setValue(C,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&qf(An,rs),ct&&G.fog===!0&&et.refreshFogUniforms(An,ct),et.refreshMaterialUniforms(An,G,I,$,p.state.transmissionRenderTarget[S.id]),Ao.upload(C,rh(zt),An,dt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ao.upload(C,rh(zt),An,dt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Oe.setValue(C,"center",O.center),Oe.setValue(C,"modelViewMatrix",O.modelViewMatrix),Oe.setValue(C,"normalMatrix",O.normalMatrix),Oe.setValue(C,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const rn=G.uniformsGroups;for(let un=0,ia=rn.length;un<ia;un++){const zi=rn[un];Zt.update(zi,gn),Zt.bind(zi,gn)}}return gn}function qf(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Yf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,z){const G=rt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),rt.get(S.texture).__webglTexture=F,rt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){const z=rt.get(S);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};const jf=C.createFramebuffer();this.setRenderTarget=function(S,F=0,z=0){P=S,T=F,R=z;let G=!0,O=null,ct=!1,_t=!1;if(S){const Et=rt.get(S);if(Et.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Et.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(Et.__hasExternalTextures)dt.rebindTextures(S,rt.get(S.texture).__webglTexture,rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const kt=S.depthTexture;if(Et.__boundDepthTexture!==kt){if(kt!==null&&rt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}const Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(_t=!0);const qt=rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?O=qt[F][z]:O=qt[F],ct=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?O=rt.get(S).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[z]:O=qt,L.copy(S.viewport),B.copy(S.scissor),H=S.scissorTest}else L.copy(vt).multiplyScalar(I).floor(),B.copy(Vt).multiplyScalar(I).floor(),H=$t;if(z!==0&&(O=jf),K.bindFramebuffer(C.FRAMEBUFFER,O)&&G&&K.drawBuffers(S,O),K.viewport(L),K.scissor(B),K.setScissorTest(H),ct){const Et=rt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,z)}else if(_t){const Et=F;for(let Gt=0;Gt<S.textures.length;Gt++){const qt=rt.get(S.textures[Gt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,z,Et)}}else if(S!==null&&z!==0){const Et=rt.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Et.__webglTexture,z)}w=-1},this.readRenderTargetPixels=function(S,F,z,G,O,ct,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){K.bindFramebuffer(C.FRAMEBUFFER,Et);try{const Gt=S.textures[Rt],qt=Gt.format,kt=Gt.type;if(!J.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-G&&z>=0&&z<=S.height-O&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(F,z,G,O,Nt.convert(qt),Nt.convert(kt),ct))}finally{const Gt=P!==null?rt.get(P).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,F,z,G,O,ct,_t,Rt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et)if(F>=0&&F<=S.width-G&&z>=0&&z<=S.height-O){K.bindFramebuffer(C.FRAMEBUFFER,Et);const Gt=S.textures[Rt],qt=Gt.format,kt=Gt.type;if(!J.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.bufferData(C.PIXEL_PACK_BUFFER,ct.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(F,z,G,O,Nt.convert(qt),Nt.convert(kt),0);const xe=P!==null?rt.get(P).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,xe);const He=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await np(C,He,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ce),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ct),C.deleteBuffer(ce),C.deleteSync(He),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,z=0){const G=Math.pow(2,-z),O=Math.floor(S.image.width*G),ct=Math.floor(S.image.height*G),_t=F!==null?F.x:0,Rt=F!==null?F.y:0;dt.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,_t,Rt,O,ct),K.unbindTexture()};const Kf=C.createFramebuffer(),Jf=C.createFramebuffer();this.copyTextureToTexture=function(S,F,z=null,G=null,O=0,ct=null){ct===null&&(O!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=O,O=0):ct=0);let _t,Rt,Et,Gt,qt,kt,ce,xe,He;const Ae=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(z!==null)_t=z.max.x-z.min.x,Rt=z.max.y-z.min.y,Et=z.isBox3?z.max.z-z.min.z:1,Gt=z.min.x,qt=z.min.y,kt=z.isBox3?z.min.z:0;else{const Rn=Math.pow(2,-O);_t=Math.floor(Ae.width*Rn),Rt=Math.floor(Ae.height*Rn),S.isDataArrayTexture?Et=Ae.depth:S.isData3DTexture?Et=Math.floor(Ae.depth*Rn):Et=1,Gt=0,qt=0,kt=0}G!==null?(ce=G.x,xe=G.y,He=G.z):(ce=0,xe=0,He=0);const ye=Nt.convert(F.format),zt=Nt.convert(F.type);let Fe;F.isData3DTexture?(dt.setTexture3D(F,0),Fe=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(dt.setTexture2DArray(F,0),Fe=C.TEXTURE_2D_ARRAY):(dt.setTexture2D(F,0),Fe=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const he=C.getParameter(C.UNPACK_ROW_LENGTH),gn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),fr=C.getParameter(C.UNPACK_SKIP_PIXELS),xn=C.getParameter(C.UNPACK_SKIP_ROWS),rs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ae.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ae.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Gt),C.pixelStorei(C.UNPACK_SKIP_ROWS,qt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,kt);const Oe=S.isDataArrayTexture||S.isData3DTexture,An=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Rn=rt.get(S),rn=rt.get(F),un=rt.get(Rn.__renderTarget),ia=rt.get(rn.__renderTarget);K.bindFramebuffer(C.READ_FRAMEBUFFER,un.__webglFramebuffer),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let zi=0;zi<Et;zi++)Oe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rt.get(S).__webglTexture,O,kt+zi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rt.get(F).__webglTexture,ct,He+zi)),C.blitFramebuffer(Gt,qt,_t,Rt,ce,xe,_t,Rt,C.DEPTH_BUFFER_BIT,C.NEAREST);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||rt.has(S)){const Rn=rt.get(S),rn=rt.get(F);K.bindFramebuffer(C.READ_FRAMEBUFFER,Kf),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,Jf);for(let un=0;un<Et;un++)Oe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,O,kt+un):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,O),An?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,rn.__webglTexture,ct,He+un):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,rn.__webglTexture,ct),O!==0?C.blitFramebuffer(Gt,qt,_t,Rt,ce,xe,_t,Rt,C.COLOR_BUFFER_BIT,C.NEAREST):An?C.copyTexSubImage3D(Fe,ct,ce,xe,He+un,Gt,qt,_t,Rt):C.copyTexSubImage2D(Fe,ct,ce,xe,Gt,qt,_t,Rt);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else An?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Fe,ct,ce,xe,He,_t,Rt,Et,ye,zt,Ae.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Fe,ct,ce,xe,He,_t,Rt,Et,ye,Ae.data):C.texSubImage3D(Fe,ct,ce,xe,He,_t,Rt,Et,ye,zt,Ae):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ct,ce,xe,_t,Rt,ye,zt,Ae.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ct,ce,xe,Ae.width,Ae.height,ye,Ae.data):C.texSubImage2D(C.TEXTURE_2D,ct,ce,xe,_t,Rt,ye,zt,Ae);C.pixelStorei(C.UNPACK_ROW_LENGTH,he),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,gn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,fr),C.pixelStorei(C.UNPACK_SKIP_ROWS,xn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,rs),ct===0&&F.generateMipmaps&&C.generateMipmap(Fe),K.unbindTexture()},this.initRenderTarget=function(S){rt.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),K.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,K.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const ei=11.6,ze=12.4,Dn=(ei+ze)/2,r_=40,qr=106,er=50.5,ni=70,pu=15,s_=qr-Dn,Rl=1.2,fn=1/60,o_=ni+ei/2+5.5,vf=er-ze-Dn,Qt=(n,t,e)=>Math.min(e,Math.max(t,n)),ln=(29.5**2+9**2)/18,nn=-22;function Mf(n,t){const e=Math.acos(1-Math.abs(t)/(2*ln));return{start:n,offset:t,arc:e*ln,length:2*ln*Math.sin(e)}}const a_=Mf(0,-18),Yr=Mf(nn,5.45),$e=125,Wn=208,Cl=24,nr=151,zs=14.6,Pl=39,Ro=16.2,mu=nn+Yr.arc,yf=nn+Yr.length,Ll=Yr.length-2*Yr.arc;function ee(n,t=!0,e=0){if(t==="main")return{x:Yr.offset+e,z:n+Ll,yaw:0};if(t==="oil"&&n>$e){const u=ee($e),f=ee(n-$e,!0,e);return{x:u.x+f.x,z:u.z+f.z,yaw:f.yaw}}let i=0,r=n,s=0;const{start:o,offset:a,arc:c,length:l}=t==="three"?Yr:a_,h=n-o;if(t&&h>0)if(h>=2*c)i=a,r=o+l+h-2*c;else{const u=h>c,f=(u?2*c-h:h)/ln,d=Math.sign(a)*ln*(1-Math.cos(f)),m=ln*Math.sin(f);i=u?a-d:d,r=o+(u?l-m:m),s=Math.sign(a)*f}return{x:i+e*Math.cos(s),z:r-e*Math.sin(s),yaw:s}}function c_(n,t,e){const i=ee(n-e,t),r=ee(n+e,t);return{x:(i.x+r.x)/2,z:(i.z+r.z)/2,yaw:Math.atan2(r.x-i.x,r.z-i.z)}}const Ii=3.35,fe=ee(ni).z,Us=ni+8.3,zn=ee(Us).z,bf=Us+.5+ei/2,Co=-14.68,Dr=n=>fe+(n?13.6:-6.211),In=-84,l_=36,h_=28;function $o(n="delivery"){const t=n==="collection"||n==="outbound",e=n==="inbound",i=n==="shed";return{job:n,s:e?-49:i?In:t?86.5:20,car:e?204:i?h_:t?qr:r_,tail:e?204+ze:nr,paired:e,tailBrake:n==="outbound",electric:e?204-(ze+zs)/2:-173,millTime:0,impacts:0,worst:0,penalty:0,v:0,dir:1,power:0,brake:1,pressure:i?0:1,battery:!i,running:!i,starter:0,air:i?0:1,parked:i,signalling:!1,flag:"stop",phase:i?"cold":"request",coupled:!1,joined:!1,handbrake:!0,elapsed:0,timer:0,heldRoad:!1,worksGate:0,shedDoors:0,gateMotion:0,door:0,holds:0,traffic:[-58,28,-103]}}function u_(n,t){const e={...$o(n),...t};if(t.shedDoors===void 0&&Se(e)&&(e.phase!=="cold"||e.battery)&&(e.shedDoors=1),t.worksGate===void 0&&Kr(e)){const i=Ue(e).low<Us+.5&&Ue(e).high>Us-.5;(e.heldRoad&&e.phase!=="protect"||i)&&(e.worksGate=1)}return e}const Pe=n=>n.job==="oil",Dl=n=>Pe(n)?"T21":"B17",Il=n=>Math.abs(n.car-Wn)<=Rl,Sf=n=>Pe(n)&&["pump","withdraw","transfer","done"].includes(n.phase),Ul=n=>Pe(n)&&["line","throw","pump","withdraw","transfer","done"].includes(n.phase),Nl=18;function Ef(n){const t=Pe(n)?n.phase==="done"?Nl:n.phase==="transfer"?n.timer:0:0;return{time:t,hose:Qt(Math.min((t-1.5)/1.5,(16.5-t)/1.5),0,1),tonnes:Cl*Qt((t-3)/12,0,1)}}const Se=n=>n.job==="shed",Zn=n=>n.job==="inbound"||n.job==="outbound",me=n=>n.job==="collection"||n.job==="outbound",ii=n=>n.phase==="arrival"||n.phase==="departure",jr=n=>n.job==="inbound"?["approach","draw","setting"].includes(n.phase):me(n)&&["assemble","stow","withdraw","dispatch","departure","done"].includes(n.phase),gs=n=>me(n)||n.job==="inbound"&&!Kr(n),Kr=n=>Se(n)?!1:me(n)?!jr(n):["shove","protect","spot","mill","withdraw","done"].includes(n.phase)||Ul(n),Fl=n=>Sf(n)?"oil":jr(n)?"three":Kr(n),Ol=n=>ii(n)||n.job==="inbound"&&n.phase==="request"||n.job==="outbound"&&n.phase==="done"?"main":Fl(n),Xc=n=>n.paired?Ol(n):!0,pi=n=>n.coupled?Dn+ze/2+(n.paired?ze:0):ei/2,Ue=n=>({low:n.s-ei/2,high:n.s+pi(n)}),Qn=n=>n.phase==="assemble"||n.phase==="fetch"&&!n.paired,Un=n=>n.phase==="fetch"?Math.abs(n.car+ze-n.tail)<1e-4:wf(n),f_=n=>Math.abs(n.tail-nr)<=2.4,Bl=n=>n.phase==="mill"&&f_(n),kl=n=>Ue(n).low-(zs-ei)>=Ro&&Ue(n).high<=fe-5.5-Ll,Ie=n=>n.v===0&&(n.brake>=.5||n.parked)&&!n.power,zo=n=>Math.abs(n.s+Dn-n.car)<1e-4,wf=n=>Math.abs(n.car+ze-er)<1e-4,zl=n=>Math.abs(n.car-qr)<=Rl,Hs=n=>!n.gateMotion&&(!Se(n)||n.shedDoors===1)&&!n.parked&&n.running&&n.air>=1&&!["arrival","dispatch","departure","line","throw","transfer","cold","shutdown","request","returnGate","neck","setting","protect","done"].includes(n.phase)&&!(n.coupled&&(n.handbrake||n.joined||n.paired&&n.tailBrake)),Hl=n=>n.car-ze/2>=32&&Ue(n).high<=fe-5.5,Tf=n=>Ue(n).low>=In-9.17&&Ue(n).high<=In+9.9,Gs=n=>me(n)&&n.phase==="draw"&&n.heldRoad,Vs=n=>n.heldRoad&&(Gs(n)?Ue(n).high<=ni-5.5:n.phase==="spot"&&Ue(n).low>=ni+5.5&&Ue(n).high<=$e-1),Gl=n=>Ue(n).low>=Us+.5,Ws=n=>n.phase==="spot"&&!n.heldRoad&&n.worksGate>0;function Jr(n){return n.gateMotion?null:Se(n)?n.phase==="cold"&&n.shedDoors===0?"openShed":n.phase==="shutdown"&&n.parked&&!n.battery&&!n.running&&Tf(n)&&n.shedDoors===1?"closeShed":null:n.phase==="protect"&&ri(n)&&n.worksGate===0?"openWorks":n.worksGate===1&&(Gs(n)?Vs(n):Ws(n)&&Gl(n))?"closeWorks":null}function d_(n){const t=Se(n),e=t?"shedDoors":"worksGate",i=n.gateMotion;n[e]=Qt(n[e]+i*fn/(t?2.6:2.25),0,1),!(n[e]>0&&n[e]<1)&&(n.gateMotion=0,!(i>0)&&(t?(n.phase="done",n.timer=0):Pe(n)?n.phase="line":n.job==="inbound"&&(n.phase="mill")))}const Af=n=>me(n)||n.job==="inbound"?nn:0,Vl=n=>Ue(n).high<=Af(n)-4&&Ue(n).low>=-67,Wl=n=>Ue(n).low>=0&&Ue(n).high<=ni-5.5,Rf=n=>Pe(n)?Ue(n).high<=n.car-ze/2-10:Se(n)?Tf(n):me(n)?Vl(n):Ue(n).high<=n.car-ze/2-3;function Yn(n){switch(n.phase){case"stage":return l_;case"stow":return Pl-Dn;case"request":case"approach":return n.car-Dn;case"draw":case"setting":return Gs(n)?ni-8-pi(n):Math.max(-59,Af(n)-10-pi(n));case"shove":case"protect":return ni-13-pi(n);case"spot":return(n.heldRoad||n.worksGate>0)&&(Pe(n)||n.paired)?bf+4:s_;case"assemble":return vf;case"fetch":return n.tail-ze-Dn;case"mill":return nr-ze-Dn;case"pump":return Wn-Dn;case"withdraw":return Pe(n)?Wn-27:Se(n)?In:me(n)?nn-13:87;default:return n.s}}function qc(n){return Se(n)&&n.phase==="withdraw"?n.s<In?1:-1:["stage","stow","pump","spot","mill"].includes(n.phase)?n.s>Yn(n)+Rl?-1:1:["draw","withdraw","neck","returnGate"].includes(n.phase)||n.phase==="protect"&&me(n)?-1:1}function gu(n){return Vs(n)||Ws(n)&&Gl(n)||n.phase==="stage"&&Hl(n)||n.phase==="stow"&&kl(n)||n.phase==="draw"&&!n.heldRoad&&Vl(n)||n.phase==="shove"&&Wl(n)||n.phase==="spot"&&!n.heldRoad&&zl(n)||n.phase==="pump"&&Il(n)||Bl(n)||Qn(n)&&Un(n)||n.phase==="withdraw"&&Rf(n)}function p_(n){if(!Ie(n)||n.parked||!n.running||n.air<1||n.gateMotion||Se(n)&&n.shedDoors<1)return!1;if(n.phase==="request"&&n.job==="inbound"||n.phase==="dispatch")n.phase=n.phase==="dispatch"?"departure":"arrival",n.timer=0;else if(n.phase==="request")n.phase="approach";else if(n.phase==="neck"&&ri(n)&&n.worksGate===1)n.phase="draw";else if(n.phase==="draw"&&!n.heldRoad&&Vl(n))n.phase="setting",n.timer=0;else return!1;return!0}function Cf(n){return!Ie(n)||!Hs(n)?!1:(n.dir*=-1,!0)}function Xl(n,t){return Hs(n)?(n.power=Qt(Math.round(t),0,5),n.power&&(n.brake=0),!0):!1}function Oi(n,t=1){n.brake=Qt(t,0,1),n.brake&&(n.power=0)}function m_(n){if(!Ie(n)||n.gateMotion)return!1;const t=Jr(n);if(t)n.gateMotion=t==="openShed"||t==="openWorks"?1:-1;else if(Vs(n))n.heldRoad=!1,n.timer=0;else if(n.phase==="line"&&Pe(n)&&!n.heldRoad&&n.car+ze/2<$e)n.phase="throw",n.timer=0;else if(n.phase==="approach"&&zo(n))n.coupled?(n.handbrake=!1,n.phase=Se(n)?"stage":n.job==="outbound"?"fetch":me(n)?"returnGate":"draw"):n.coupled=!0;else if(Bl(n))n.tailBrake?(n.paired=!1,n.phase="spot"):n.tailBrake=!0;else if(n.phase==="fetch"&&Un(n))n.paired?(n.tailBrake=!1,n.phase="returnGate"):n.paired=!0;else if(n.phase==="shove"&&Wl(n)||n.phase==="returnGate")n.phase="protect",n.timer=0,n.heldRoad=!0;else if(n.phase==="stage"&&Hl(n)||n.phase==="stow"&&kl(n)||n.phase==="spot"&&zl(n)&&!Pe(n)&&!n.heldRoad&&!n.worksGate||n.phase==="pump"&&Il(n)||n.phase==="assemble"&&wf(n))n.phase==="assemble"&&!n.joined?n.joined=!0:n.handbrake?(n.coupled=!1,n.phase="withdraw"):n.handbrake=!0;else return!1;return!0}function Yc(n){const t=Math.abs(n.s-Yn(n));return Qn(n)||n.phase==="approach"?n.signalling&&n.flag==="slow"?2.5:Qt(3+(t-6)*.61,3,pu):Hs(n)?n.phase==="withdraw"&&!me(n)&&!Se(n)?6:Qt(2.5+(t-4)*.55,2.5,pu):0}function g_(n){const t=Math.abs(n.v);return t*(n.coupled?.19:.12)+t*t/(n.paired&&n.coupled?2.08:n.coupled?2.74:3.36)}function x_(n){return n.gateMotion||Se(n)&&!n.shedDoors||!Ie(n)||n.parked&&(!n.running||n.air<1||n.phase==="shutdown")||n.signalling?!1:(Oi(n),n.parked=!n.parked,n.phase==="cold"&&!n.parked&&(n.phase="request"),!0)}function __(n){if(!n.parked||!Ie(n)||!Se(n)||n.shedDoors!==1||n.gateMotion)return!1;if(n.phase==="cold")if(!n.battery)n.battery=!0;else if(!n.starter&&!n.running)n.starter=1.7;else return!1;else if(n.phase==="shutdown"&&n.battery)n.running?n.running=!1:(n.battery=!1,n.air=n.pressure=0);else return!1;return!0}function jc(n){const t=Yn(n)-n.s;return Un(n)||t<=.35&&n.v>.15?"stop":t<=11?"slow":"approach"}function ql(n){return n.signalling?n.flag:jc(n)}function Pf(n,t){if(!n.signalling||!Qn(n)||t!=="stop"&&(Un(n)||!Hs(n)))return!1;if(t==="stop")Oi(n);else if(n.dir<0&&!Cf(n)||!Xl(n,t==="slow"?1:4))return!1;return n.flag=t,!0}const Ho=n=>n.phase==="arrival"&&ee(n.tail+ze/2,"main").z>fe-5.5,Lf=[10,6,5];function ri(n,t=!1){return!(t?Ho(n):n.heldRoad)||n.timer<2.8?!1:n.traffic.every((e,i)=>Math.abs(e-(t?5.45:-18))>4.8+Lf[i]/2)}const Ba=(ze+zs)/2;function xu(n){return n.job==="inbound"&&(n.phase==="request"||n.phase==="arrival"&&n.timer<21)||n.phase==="departure"&&n.timer>=21||n.job==="outbound"&&n.phase==="done"}function v_(n){const t=n.phase==="arrival",e=(t?Pl:n.car)-Ba;if(n.timer<19){const i=t?204-Ba:-173,r=n.timer/19;n.electric=e+(i-e)*(1-r)**2}else n.timer<=23?n.electric=e:n.electric-=Math.min(16,(n.timer-23)*1.6)*fn;!t&&n.timer>=22&&(n.handbrake=!1),(t?n.timer<=23:n.timer>23)&&(n.car=n.electric+Ba,n.tail=n.car+ze),n.timer>23&&n.electric<-200&&(n.phase=t?"approach":"done",n.timer=0)}function M_(n){const t=ei/2,e=-67+t,i=ni-5.5-pi(n),r=fe-5.5-pi(n)-(jr(n)?Ll:0),s=In-9.17+t,o=n.worksGate===1||n.gateMotion?o_:bf,a=$e+42-.4-pi(n),c=n.car-Dn;switch(n.phase){case"approach":return[Se(n)?s:me(n)?o:jr(n)?e:8.32+t,c];case"draw":return[e,me(n)?n.heldRoad&&n.worksGate===1&&!n.gateMotion?a:i:r];case"shove":return[e,i];case"spot":return[n.heldRoad?e:o,n.job==="inbound"&&!n.paired?n.tail-ze-Dn:$e-1-pi(n)];case"stage":return[8.32+t,r];case"stow":return[e,r];case"mill":return[o,a];case"assemble":return[e,vf];case"fetch":return[o,Yn(n)];case"pump":return[o,Wn+14.6-pi(n)];case"withdraw":return[Se(n)?s:me(n)?e:Pe(n)?$e+t:o,c];default:return[n.s,n.s]}}function y_(n,t,e){const i=Math.abs(t)*3.6;e||n.holds++,!(i<=3)&&(n.impacts++,n.worst=Math.max(n.worst,i),n.penalty+=Math.ceil((i-3)*2))}function b_(n){n.phase!=="done"&&n.phase!=="request"&&(n.elapsed+=fn),n.timer+=fn;const t=[7.2,-8.5,7.2];for(let u=0;u<3;u++){const f=t[u],d=n.traffic[u],m=(d-(Ho(n)?5.45:-18))*Math.sign(f)+Lf[u]/2;if(u!==1&&n.traffic[u===0?2:0]-d>0&&n.traffic[u===0?2:0]-d<10||(n.heldRoad||Ho(n))&&m<-5.8&&m>-7)continue;const g=d+fn*f;n.traffic[u]=g>96?-102:g<-104?89:g}if(n.phase==="done")return;if(ii(n)){v_(n);return}n.job==="inbound"&&!n.paired&&!n.heldRoad&&(n.millTime=Math.min(15,n.millTime+fn)),n.gateMotion&&d_(n);const e=me(n);if(n.phase==="throw"&&n.timer>=1.6&&(n.phase="pump"),n.phase==="transfer"){n.timer>=Nl&&(n.phase="done",n.timer=0);return}if(n.phase==="setting"&&n.timer>=2.2&&(n.phase=n.job==="outbound"?"stow":e?"assemble":"shove"),n.phase==="protect"&&ri(n)&&n.worksGate===1&&(n.phase=e?"neck":"spot"),n.starter>0&&(n.starter=Math.max(0,n.starter-fn),n.starter||(n.running=!0)),n.running&&n.air<1&&(n.air=Math.min(1,n.air+fn/5)),n.phase==="withdraw"&&((n.job==="delivery"||n.job==="inbound")&&(n.door=Math.min(1,n.door+fn*.46)),Rf(n)&&Ie(n))){n.phase=Pe(n)?"transfer":Se(n)?"shutdown":n.job==="outbound"?"dispatch":"done",n.timer=0;return}if(n.signalling&&n.flag!=="stop"&&Qn(n)){const u=n.flag==="slow"?2.35:12;n.v*3.6>u+.13?Oi(n,n.flag==="slow"?.78:.25):n.v*3.6<u-.09?Xl(n,n.flag==="slow"?1:4):(n.power=0,Oi(n,0))}n.pressure+=(n.brake*n.air-n.pressure)*(n.coupled?.095:.14);const i=n.coupled&&n.paired,r=Math.abs(n.v),s=n.power===1?.165/(1+r*2.1):.31*(n.power-1),o=Hs(n)&&n.power?s*(n.power===1?1:i?.53:n.coupled?.71:1):0,a=.049+.009*r+.008*r*r+n.pressure*(i?1.02:n.coupled?1.34:1.65),c=Math.max(0,r+(o-a)*fn);n.v=c===0?0:c*n.dir,n.s+=n.v*fn;const[l,h]=M_(n);if(n.s<l-1e-8||n.s>h+1e-8){const u=n.dir===1&&(n.phase==="approach"||Qn(n)||n.phase==="withdraw");y_(n,n.v,u),n.s=Qt(n.s,l,h),n.v=0,Oi(n)}n.coupled&&(n.car=n.s+Dn),n.paired&&(n.tail=n.car+ze),n.signalling&&Un(n)&&(n.flag="stop")}const Ve=.752,Go=6,Df=.18,Br=.076,Li=[{start:0,side:-1,route:!0,name:"J"},{start:nn,side:1,route:"three",name:"J3"}],Kc={...Li[0],name:"I1"},$r=Math.sqrt(4*ln*Ve),Vo=n=>n?ln*Math.asin($r/(ln+Ve)):$r;function S_(n,t){if(t.name==="I1")return n.phase==="throw"?Qt(n.timer/1.6,0,1):Number(Sf(n));const e=n.phase==="setting",i=Qt((n.timer-.38)/1.42,0,1);return t.route==="three"?n.phase==="dispatch"||n.phase==="departure"||n.job==="outbound"&&n.phase==="done"?0:e?me(n)?i:n.job==="inbound"?1-i:0:Number(jr(n)):e?me(n)?1-i:i:Number(Kr(n))}function _u(n,t,e,i){const r=t?-n.side:n.side,s=ee(n.start+e,t&&n.route,r*Ve),o=Br*(.145+.855*Qt(e/3.6,0,1)),a=t?1-i:i,c=ee(n.start+e,n.route,r*Ve).x,h=Math.max(0,(Br+o)/2-Math.abs(c-r*Ve))+Df*a*(1-e/Go)**2;return{x:s.x-r*h,z:s.z,width:o}}const If=-1.2,Ir=1.45,vu=(n,t)=>n?ln*Math.asin(($r+t)/(ln+Ve)):$r+t,ka=n=>ln-Math.sqrt((ln+Ve)**2-($r+n)**2);function E_(){const n=Br/2,t=.144,e=l=>Math.sqrt((ln+Ve)**2-(ln-l)**2)-$r,i=e(Ve-t),r=e(Ve+Br),s=[If,i,0,.48,.94,Ir],o=[-1,1].map(l=>{const h=u=>s.map(f=>{const d=ka(f),m=l===1?Math.max(Ve,d+t):Math.min(d,Ve-t),x=Math.max(0,f-.94)*.22;return[m+l*x+u,f]});return[...h(-n),...h(n).reverse()]}),a=e(Ve-Br+.018),c=[[Ve-n,a],[Ve-n,Ir],[Ve+n,Ir],[Ve+n,r]];for(const l of[.75,1.1,Ir])c.push([ka(l)-n,l]);for(const l of[Ir,1.1,.75,r,a])c.push([ka(l)+n,l]);return[...o,c]}const yo=Math.PI,Pn=(n,t,e)=>new D(n,t,e);function Xs(n){if(n.gateMotion)return null;const t=Jr(n);return t||(n.phase==="line"?"points":n.phase==="pump"&&Il(n)?n.handbrake?"split":"secure":Vs(n)?"reopen":n.phase==="fetch"&&Un(n)?n.paired?"releaseTail":"join":Bl(n)?n.tailBrake?"splitTail":"secureTail":n.phase==="stow"&&kl(n)||n.phase==="stage"&&Hl(n)?n.handbrake?"split":"secure":n.phase==="approach"&&zo(n)?n.coupled?"release":"couple":n.phase==="shove"&&Wl(n)||n.phase==="returnGate"?"holdRoad":n.phase==="assemble"&&Un(n)?n.joined?n.handbrake?"split":"secure":"join":n.phase==="spot"&&!n.heldRoad&&!n.worksGate&&zl(n)?n.handbrake?"split":"secure":null)}const Rr=.738,w_=1.12,T_=2.02,sn=n=>n*n*(3-2*n),Ke=(n,t,e,i)=>Pn(t,e,i).applyQuaternion(n.quaternion).add(n.position),Je=1.84,za=Pn(-8.7,Je,8),xs=Pn(0,1,0),Mu=(n,t)=>new cr().setFromRotationMatrix(new Me().lookAt(n,t,xs));class A_{constructor(t,e,i,r,s){Yt(this,"seated",!1);Yt(this,"outside",!1);Yt(this,"pos",za.clone());Yt(this,"yaw",0);Yt(this,"pitch",0);Yt(this,"fov",65);Yt(this,"isFlagman",!1);Yt(this,"orbit",0);Yt(this,"elevation",0);Yt(this,"zoom",1);Yt(this,"headX",Rr);Yt(this,"stance",0);Yt(this,"hold",0);Yt(this,"inspect",!1);Yt(this,"lift",0);Yt(this,"points",!1);Yt(this,"crossing",!1);Yt(this,"buffers",!1);Yt(this,"doorTravel",3);Yt(this,"boarding",!1);Yt(this,"path",[]);Yt(this,"stage",0);Yt(this,"from",za.clone());Yt(this,"rot",new cr);Yt(this,"previousFov",65);Yt(this,"age",0);Yt(this,"facingRear",!1);this.camera=t,this.engine=e,this.wagon=i,this.tank=r,s.job==="inbound"?(this.pos.set(2.54,Je,-36),this.look(this.pos,Ke(this.engine,0,2.09,2.22))):Se(s)?(this.pos.set(-2.48,Je,In+6.15),this.look(this.pos,Pn(-1.41,1.97,In+10.52)),this.fov=67):me(s)?(this.pos.set(-14.99,Je,fe+22),this.look(this.pos,Ke(this.engine,.45,2.21,2.25)),this.fov=63):this.look(za,Pn(.25,1.948,21.9))}get doorOpen(){const t=this.doorTravel;return this.boarding?sn(Qt((t-.55)*2,0,1))*sn(Qt((2.34-t)*2.9,0,1)):sn(Qt(t*6,0,1))*sn(Qt((.97-t)*2.9,0,1))}get busy(){return this.path.length>0}get rear(){return Math.cos(this.yaw)<0}get external(){return this.outside||this.points||this.buffers}look(t,e){const i=new Fn().setFromQuaternion(Mu(t,e),"YXZ");this.yaw=i.y,this.pitch=i.x}enqueue(t,e,i,r){this.busy||(this.from.copy(this.camera.position),this.rot.copy(this.camera.quaternion),this.previousFov=this.camera.fov,this.stage=0),this.path.push({end:t,rotation:Mu(t,e),fov:i,time:r}),this.pos.copy(t),this.look(t,e),this.fov=i}side(t){return this.isFlagman||t.job==="inbound"||Kr(t)||jr(t)?1:-1}nextStop(t,e){if(this.isFlagman)return t;const i=this.pos.z;return me(e)&&e.phase==="draw"&&e.s<6&&(t==="closeWorks"&&i<18.8||t==="ladder"&&i>21.2)?"bend":ri(e)&&(t==="ladder"&&e.phase==="spot"&&i>fe-6.8&&this.destination("ladder",e).z<fe-7||t==="closeWorks"&&me(e)&&i<fe-9.2)?"path":t}destination(t,e){if(t==="bend")return Pn(2.56,Je,20);if(t==="path")return Pn(-15.66,Je,fe-8);const i=this.side(e);if(t==="points")return Pn(-15.41,Je,ee($e).z-.42);if(t==="ladder")return Ke(this.engine,i*2.56,Je,Ii);if(t==="openShed"||t==="closeShed")return Pn(-2.36,Je,In+9.16);if(t==="openWorks"||t==="closeWorks"){const s=me(e)===(t==="openWorks");return Pn(-15.38,Je,zn+(s?1:-1)*1.57)}if(t==="holdRoad"||t==="reopen"){const s=me(e)!==(t==="reopen");return Pn(-15.54,Je,Dr(s)+(s?1:-1)*1.72)}if(t==="secureTail"||t==="releaseTail")return Ke(this.tank,i*2.48,Je,-4.69);const r=t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69;return Ke(this.wagon,i*2.48,Je,r)}distance(t,e){const i=this.destination(t,e);return Math.hypot(i.x-this.pos.x,i.z-this.pos.z)}near(t,e){return!this.seated&&!this.busy&&this.distance(t,e)<(t==="ladder"?1.37:1.12)}face(t,e){this.outside=!1,this.inspect=!1;const i=this.destination(t,e);if(this.near(t,e)){if(t==="path"||t==="bend")return;t==="openShed"||t==="closeShed"?i.set(-2.49,1.43,In+10):t==="openWorks"||t==="closeWorks"?i.set(-14.65,1.32,zn):t==="holdRoad"||t==="reopen"?i.set(Co,1.238,Dr(me(e)!==(t==="reopen"))):t==="points"?i.set(-16.77,.85,ee($e).z+1.13):t==="ladder"?i.copy(Ke(this.engine,this.side(e)*1.44,1.63,Ii)):(this.inspect=t==="splitTail"||t==="join"||t==="split"||t==="couple",i.copy(Ke(t==="secureTail"||t==="releaseTail"?this.tank:this.wagon,this.side(e)*(this.inspect?0:1.55),1.04,t==="join"||t==="splitTail"?6.2:t==="couple"||t==="split"?-6.2:-4.69)))}else i.y-=Math.min(1.16,.15*this.pos.distanceTo(i));this.look(this.inspect?this.pos.clone().addScaledVector(xs,.32):this.pos,i)}operate(t){const e=Xs(t);return!!e&&!(this.isFlagman&&(Jr(t)||e==="holdRoad"||e==="reopen"||e==="points"))&&!this.external&&this.near(e,t)&&m_(t)}board(t,e=!1){if(!e&&(t.gateMotion||t.phase==="protect"||Jr(t)||!this.near("ladder",t)||this.external||!Ie(t)))return;const i=this.side(t),r=this.engine,s=(o,a,c=Ii)=>Ke(r,o*i,a,c);if(this.inspect=!1,this.lift=0,this.seated=!0,this.outside=!1,this.fov=61,this.headX=Rr,this.stance=0,this.hold=0,this.facingRear=!["request","cold","shutdown"].includes(t.phase)&&qc(t)===1,!e){this.boarding=!0,this.doorTravel=0,this.enqueue(s(2.55,Je),s(1.427,1.695),69,.45),this.enqueue(s(2.02,2.71),s(1.221,2.027),72,.54),this.enqueue(s(1.889,3.27),s(.584,3.074),68,.24);const o=Ke(r,Rr,3.49,3.087);this.enqueue(o,Ke(r,Rr,this.facingRear?3.335:2.905,this.facingRear?4.94:.726),61,.46)}this.yaw=this.facingRear?yo:0,this.pitch=this.facingRear?-.084:-.243}canLeave(t){const e=this.destination("ladder",t);return Ie(t)&&t.phase!=="transfer"&&!ii(t)&&t.phase!=="setting"&&Math.abs(e.z-fe)>5.66&&(Math.abs(e.x-Co)>.58||Math.abs(e.z-Dr(!0))>.48&&Math.abs(e.z-Dr(!1))>.48)}leave(t){if(!this.seated||this.busy||!this.canLeave(t))return;const e=this.side(t),i=this.engine;this.outside=this.points=this.buffers=this.crossing=!1,this.update(0,t,new Set),this.boarding=!1,this.seated=!1,this.doorTravel=0;const r=(s,o,a=Ii)=>Ke(i,s*e,o,a);(Math.abs(this.headX)>1.25||e*this.headX<0)&&(this.enqueue(r(.68,3.27),r(1.9,2.8),64,.46),this.doorTravel=-.46),this.headX=Rr,this.stance=0,this.enqueue(r(1.932,3.18),r(1.423,1.423),69,.42),this.enqueue(this.destination("ladder",t),r(1.407,1.26),65,.637)}descendStep(){const t=this.pos.clone(),e=Ke(this.wagon,0,1.04,6.2);this.enqueue(t,e,67,.52),this.look(t.clone().addScaledVector(xs,.32),e)}shift(t,e=!1){this.outside=this.points=this.buffers=this.crossing=!1,this.hold=0,this.stance=t===0?0:t*(e||this.stance*t>0?2:1),t===0&&(this.yaw=0,this.pitch=-.243)}viewSide(t){return this.rear?-t:t}toggleBuffers(){this.buffers=!this.buffers,this.outside=this.points=this.crossing=!1}togglePoints(){this.crossing?this.points=this.crossing=!1:this.points?this.crossing=!0:this.points=!0,this.outside=this.buffers=!1}toggle(){if(this.points||this.buffers){this.points=this.crossing=this.buffers=!1;return}this.outside=!this.outside,this.orbit=this.elevation=0,this.zoom=1}watchDriver(){if(this.outside=!1,!this.rear){this.yaw=yo-.156,this.pitch=-.289;return}this.look(Ke(this.wagon,1.99,2.194,5.397),Ke(this.engine,1.86,3.17,3.37)),this.yaw-=this.wagon.rotation.y}turn(){this.yaw=this.rear?0:yo,this.pitch=Math.abs(this.stance)===2?-.23:this.rear?-.084:-.243,this.outside=this.points=this.crossing=!1}drag(t,e){this.busy||this.points||this.buffers||(this.outside?(this.orbit-=t*.006,this.elevation=Qt(this.elevation+e*.005,-1.11,1.11)):(this.yaw-=t*.0047,this.pitch=Qt(this.pitch-e*.0047,-1.34,1.29)))}update(t,e,i){this.doorTravel+=t;const r=this.camera,s=h=>Number(i.has(h)),o=s("ArrowRight")-s("ArrowLeft"),a=s("ArrowDown")-s("ArrowUp");(o||a)&&this.drag(o*375*t,a*315*t);let c=this.fov;if(this.busy){const h=this.path[0];this.stage+=t;const u=sn(Math.min(1,this.stage/h.time));r.position.lerpVectors(this.from,h.end,u),r.quaternion.slerpQuaternions(this.rot,h.rotation,u),c=this.previousFov*(1-u)+u*h.fov,u===1&&(this.stage=0,this.path.shift(),this.from.copy(h.end),this.rot.copy(h.rotation),this.previousFov=h.fov)}else if(e.signalling&&!this.outside)r.position.copy(Ke(this.wagon,1.99,2.194,5.397)),r.rotation.set(this.pitch,this.wagon.rotation.y+this.yaw,0,"YXZ"),c=73;else if(this.buffers){const h=this.rear?1:-1,u=e.coupled&&this.rear,f=u?e.paired?this.tank:this.wagon:this.engine,d=Math.sign(this.headX)||1,m=h*(u?6.2:5.8);r.position.copy(Ke(f,d*2.11,2.38,m-h*.59)),r.lookAt(Ke(f,.24*d,.94,m+h*.32)),c=69}else if(this.points&&Ul(e)){const h=ee($e),u=h.z+(this.crossing?Vo(!1):0),f=h.x-(this.crossing?.752:0);r.position.set(f+(this.crossing?0:1.56),3.5,u-(this.crossing?2.24:3.21)),r.lookAt(f,0,u+(this.crossing?0:1.38)),c=this.crossing?46:52}else if(this.crossing){const h=(gs(e)?nn:0)+Vo(!1),u=gs(e)?.752:-.752;r.position.set(u,3.42,h-2.24),r.lookAt(u,0,h),c=46}else if(this.points){const h=gs(e)?nn:0;r.position.set(gs(e)?-1.52:1.52,3.1,h-3.07),r.lookAt(0,0,h+1.38),c=48}else if(this.outside&&ii(e)){const h=ee(e.electric,"main").z,u=this.zoom*25.5,f=e.job==="inbound"?1-sn(Qt((e.timer-21)/4,0,1)):sn(Qt((e.timer-16)/6,0,1)),d=Qt(h+f*4,-136,166),m=sn(Qt(Math.max((d-51)/31,(-d-22)/26),0,1)),x=this.orbit+(e.phase==="departure"?-.56+.26*m:-2.586-.26*m);r.position.set(5.45+Math.sin(x)*u,5.34+m*8+this.elevation*5,d+Math.cos(x)*u),r.lookAt(5.45,2.5,d),c=37+5*m}else if(this.outside&&e.job==="inbound"&&(e.phase==="mill"&&e.tail>=nr-12||e.millTime>0&&e.millTime<15)){const h=this.orbit-.75,u=16*this.zoom,f=this.tank.position;r.position.set(f.x+Math.sin(h)*u,7.6+this.elevation*5,f.z+Math.cos(h)*u),r.lookAt(f.x+1.36,2.73,f.z),c=51}else if(this.outside&&Pe(e)&&(e.phase==="transfer"||e.phase==="done")){const h=ee(Wn,"oil"),u=7.85*this.zoom;r.position.set(h.x+3+Math.sin(this.orbit+.31)*u,3.91+this.elevation*2.4,h.z-Math.cos(this.orbit+.31)*u),r.lookAt(h.x+2.88,1.87,h.z+.29),c=57}else if(this.outside&&e.phase==="done"&&(e.job==="delivery"||e.job==="inbound")){const h=ee(e.car).z,u=6.1*this.zoom;r.position.set(-20.834+Math.sin(this.orbit-.37)*u,3.754+this.elevation*2,h-Math.cos(this.orbit-.37)*u),r.lookAt(-20.834,2.545,h),c=64}else if(this.outside&&Se(e)&&this.engine.position.z<-69){const h=Qt(this.zoom*12.8,9.5,26);r.position.set(-5.9+Math.sin(this.orbit)*h,4.05+this.elevation*3,Math.max(-73,this.engine.position.z+10)+h*.68),r.lookAt(0,2.21,Math.max(-77,this.engine.position.z)),c=57}else if(this.outside){const h=(e.phase==="done"&&e.job!=="outbound"?this.wagon:this.engine).position.clone();e.phase==="done"&&e.job!=="outbound"&&h.lerp(this.tank.position,.5),e.coupled&&h.lerp(e.paired?this.tank.position:this.wagon.position,.48);const u=e.phase==="fetch"?sn(Qt((e.s-96)/29,0,1)):e.phase==="assemble"?sn(Qt((e.s+13)/28,0,1)):0;u&&h.lerp(this.tank.position,.44*u),h.y=1.77;const f=Kr(e)?sn(Qt((h.z+26)/36,0,1)):0,d=sn(Qt((h.z-56)/30,0,1)),m=this.orbit-1.19-2.84*f+.61*d-.18*u,x=Qt(.356+.284*f+.352*d+.09*u+.32*Math.sin(f*yo)+this.elevation,.052,1.47),g=(e.phase==="done"?24:e.coupled?(e.paired?30:20.45)+f*5.2+d*2.6+7.5*u:15.81+f*3.5)*this.zoom*Math.max(1,1.49/r.aspect),p=g*Math.cos(x);r.position.set(h.x+p*Math.sin(m),h.y+g*Math.sin(x),h.z+p*Math.cos(m)),r.lookAt(h),c=51}else if(this.seated){const h=this.viewSide(s("KeyD")-s("KeyA"));this.hold=h?this.hold+t:0,this.hold>.42&&(this.stance=h*2);const u=this.stance===0?Rr:Math.sign(this.stance)*(Math.abs(this.stance)===1?w_:T_);this.headX+=Qt((u-this.headX)*(1-Math.exp(-12*t)),-t*5.4,t*5.4);const f=sn(Qt((Math.abs(this.headX)-.8)/.5,0,1)),d=sn(Qt((Math.abs(this.headX)-1.2)/.8,0,1));r.position.copy(Ke(this.engine,this.headX,3.49-d*.29+Math.sin(e.elapsed*13)*Math.abs(e.v)*.0018,3.087+f*.29)),r.rotation.set(this.pitch-d*.054,this.engine.rotation.y+this.yaw,0,"YXZ"),c+=d*8}else{const h=s("KeyW")-s("KeyS"),u=s("KeyD")-s("KeyA");if((h||u)&&!e.gateMotion){this.inspect=!1,this.age+=t;const f=s("ShiftLeft")||s("ShiftRight")?5.6:3.3,d=Pn(u,0,-h).applyAxisAngle(xs,this.yaw).normalize().multiplyScalar(t*f),m=Math.max(1,Math.ceil(d.length()/.14));for(let x=0;x<m;x++)for(const g of["x","z"]){const p=this.pos.clone();p[g]+=d[g]/m,this.walkable(p,e)&&(this.pos[g]=p[g])}this.pos.y=Je+.032*Math.sin(this.age*12)}this.lift+=Qt((this.inspect?1:0)-this.lift,-t*4,t*4),r.position.copy(this.pos),r.position.y+=sn(this.lift)*.32,r.rotation.set(this.pitch,this.yaw,0,"YXZ")}const l=Math.min(99,c*Math.max(1,(c<40?1.62:1.41)/r.aspect));Math.abs(l-r.fov)>.004&&(r.fov=l,r.updateProjectionMatrix())}walkable(t,e){if(Math.abs(t.z-fe)<4.74&&(!ri(e)||Math.abs(t.x+18)>3.64)||t.x>9.1||t.x<(t.z>122?-39.5:-22.42)||t.distanceTo(this.engine.position)>138||Math.abs(t.z-zn-.06)<.6&&t.x<-3.7&&(Math.abs(t.x+18)>3.05||e.worksGate<1)||Math.abs(t.z-In-10.63)<.36&&Math.abs(t.x)<5&&(Math.abs(t.x)>2.15||e.shedDoors<1)||t.z<-95.4||t.z<-73.5&&Math.abs(t.x)>3.02&&Math.abs(t.x)<3.91||t.z<-11.8&&t.x<-10.25||t.z>82&&t.z<122&&t.x<-19.71||t.z>80&&t.x>-14.36&&t.x<-6.67||t.z>180&&(t.x<-38.3||t.x>-32.67&&t.x<-18.85))return!1;for(const i of[!1,!0])if(Math.abs(t.x-Co)<.57&&Math.abs(t.z-Dr(i))<.47)return!1;return![this.engine,this.wagon,this.tank].some(i=>{const r=t.clone().sub(i.position).applyAxisAngle(xs,-i.rotation.y);return Math.abs(r.x)<1.82&&Math.abs(r.z)<(i===this.engine?6:6.46)})}}function Ln(n){const t=Xs(n);return t&&!Jr(n)&&t!=="holdRoad"&&t!=="reopen"&&t!=="points"&&Ie(n)?t:null}const Bi=n=>Qn(n)&&!n.joined,R_={approach:"Approach",slow:"Slow",stop:"Stop"};class Uf{constructor(t,e){Yt(this,"manual",!1);Yt(this,"auto",!1);Yt(this,"deployed",!0);Yt(this,"working",0);Yt(this,"walking",!1);Yt(this,"initialized",!1);Yt(this,"returning",!1);Yt(this,"climb",0);Yt(this,"facing",0);this.person=t,t.fov=67,t.isFlagman=!0,e&&this.init(e)}watch(t,e){const i=t.signalling?this.person.yaw:(t.v||t.dir)>0?Math.PI-.14:-.07,r=Math.atan2(Math.sin(i-this.facing),Math.cos(i-this.facing));this.facing+=Math.sign(r)*Math.min(Math.abs(r),e*6.5)}init(t){if(this.initialized)return;const e=this.person;this.initialized=!0,this.watch(t,1),t.job==="inbound"&&["request","arrival"].includes(t.phase)?e.pos.set(7.93,Je,ee(Pl,"main").z-5):t.coupled&&!t.joined&&t.phase!=="approach"?(this.deployed=!1,this.climb=1,e.pos.copy(this.step())):e.pos.copy(e.destination("couple",t)),e.yaw=Math.PI/2}step(){const t=this.person;return t.pos.clone().set(1.835,Je,5.205).applyQuaternion(t.wagon.quaternion).add(t.wagon.position)}walkTo(t,e){const i=this.person,r=t.sub(i.pos);r.y=0;const s=r.length();return s<.04?!0:(this.walking=!0,i.yaw=Math.atan2(-r.x,-r.z),i.pos.addScaledVector(r.normalize(),Math.min(e*2.35,s)),!1)}get occupied(){return this.manual||this.auto}view(t,e){return e.signalling||this.manual?this.person:t}available(t,e=!0){return this.occupied||!!Ln(t)||e&&Bi(t)&&!t.parked&&!this.deployed}deploy(t){const e=Ln(t);if(!e)return;const i=this.person;this.init(t),this.deployed||(this.deployed=!0,i.pos.set(2.391,Je,5.86).applyQuaternion(i.wagon.quaternion).add(i.wagon.position)),i.face(e,t),this.working=0,this.walking=!1}swap(t){if(this.init(t),this.auto||!this.available(t))return!1;if(this.manual)return this.manual=!1,this.returning=this.needsStep(t),!0;if(t.signalling)return t.signalling=!1,!0;if(Ln(t))this.deploy(t),this.manual=!0;else if(Bi(t)){t.signalling=!0,this.person.pitch=-.289,this.person.yaw=(t.v||t.dir)<0?-.156:Math.PI-.156,this.person.outside=!1;const e=t.brake||t.dir<0||!t.power?"stop":ql({...t,signalling:!1});Pf(t,e)}else return!1;return!0}stepDown(t){if(!t.signalling||!Ln(t))return!1;t.signalling=!1;const e=this.person.outside;return this.swap(t)?(e||this.person.descendStep(),!0):!1}assign(t){return!Ln(t)||this.auto?!1:(this.manual=t.signalling=!1,this.auto=!0,this.deploy(t),!0)}needsStep(t){return this.deployed&&!this.occupied&&t.coupled&&!Ln(t)&&!t.joined&&t.phase!=="approach"&&Ie(t)}update(t,e){this.walking=!1,this.init(t);const i=Ln(t),r=this.person;if(this.returning=!1,!this.deployed)if(this.watch(t,e),r.pos.copy(this.step()),!t.coupled&&t.phase==="withdraw")this.deployed=!0,r.yaw=Math.PI/2;else return!1;const s=this.needsStep(t);if(this.climb>0&&!s&&(this.climb=Math.max(0,this.climb-e*2),this.auto))return!1;if(!this.occupied){if(!t.coupled&&t.phase==="withdraw"&&!t.joined&&r.distance("join",t)<1.9&&this.walkTo(r.destination("join",t),e),s){this.returning=!0;const a=this.step();this.walkTo(a.clone(),e)&&(this.climb=Math.min(1,this.climb+e*2),this.climb>=1&&(this.watch(t,1),this.returning=!1,this.deployed=!1,r.pos.copy(a)))}return!1}if(!this.auto)return!1;if(!i)return this.auto=!1,!1;if(!this.walkTo(r.destination(i,t),e)||(r.yaw=r.side(t)*Math.PI/2,this.working+=e,this.working<1.32))return!1;this.working=0;const o=r.operate(t);return this.auto=o&&!!Ln(t),this.returning=o&&this.needsStep(t),o}save(){const t=this.person;return{manual:this.manual,auto:this.auto,deployed:this.deployed,climb:this.climb,facing:this.facing,returning:this.returning,pos:t.pos.toArray(),yaw:t.yaw,pitch:t.pitch}}restore(t){var e;!t||((e=t.pos)==null?void 0:e.length)!==3||![...t.pos,t.yaw,t.pitch].every(Number.isFinite)||t.climb===void 0&&!t.manual&&!t.auto||(this.initialized=!0,Number.isFinite(t.facing)&&(this.facing=t.facing),this.climb=t.climb??0,this.returning=!!t.returning,this.person.pos.fromArray(t.pos),this.person.yaw=t.yaw,this.person.pitch=t.pitch,this.manual=!!t.manual,this.auto=!!t.auto,this.deployed=!!t.deployed)}}function C_(n,t){if(n==="stop")return{x:.147,y:.614,tilt:0};if(n==="slow")return{x:.355+.192*Math.sin(t*3.7),y:-.305,tilt:-.91};const e=t*3.95;return{x:.38+.238*Math.cos(e),y:.238*Math.sin(e),tilt:0}}const P_=`# Yard rulebook

Edition 4 · Orders 07–12. These rules apply only to this fictional game yard.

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

## Road crossing and works gate

The red-edged cross marks the road. Flashing red lamps stop road traffic. Dark lamps release it. The station controls the separate crossing on the electric line.

Look for the white X below the rail lights. Upper red means stop while the road is open or clearing. Lower green means traffic is held and the crossing is clear. Check the gate and your route separately.

Stop short and climb down. Press E at the approach cabinet marked W. Wait for green, then walk to the yellow handwheel on the gatepost. Press E once to open both leaves. Walk back to the cab. In 08 and 12 call for the neck with R before moving.

Entering the works in 07, 10 and 11, stop once the last buffer clears the road. Press E at the far cabinet to release traffic. If the diesel still straddles the gate, move it clear. Press E at the wheel to shut the gate.

Leaving in 08 and 12, stop with the last wagon clear of the road. Keep traffic stopped. Walk back across the road to shut the gate, then return to the station-side cabinet and press E to release traffic.

## One flag, three signals

One yellow flag carries all three commands. Circle it to approach. Sweep it sideways below shoulder height to slow. Hold it still above your head to stop.

On the step the flagman watches the direction of travel. In 08 and 12, press F and hold A to watch the flagman from the rear window. Use T to take his place on the step. Send W for approach, S for slow or Space for stop. F looks between the driver and buffers. Use E to step down at contact.

Stop with at least 50% brake for ground work. For wagon work, press E to leave the cab yourself, T to work as the flagman or K to send him. Work within reach. Couple before releasing a brake. Secure before detaching. T returns control to the driver. Give the flagman time to walk back to the step.

## Warehouse and shed

In 07 align B17’s side door with the yellow marks at W. Secure the boxcar, detach and pull clear. In 08 collect B17 with its door closed. On track 3 join it to T21, secure the pair and withdraw.

P toggles the diesel handbrake when stopped. In 09 walk to the yellow chain beside the doors and press E to open them. Board and press Y for the battery and again for the starter. Wait for air, then release P. Move B17 into the staging area on track 2. Stay clear of the road. Detach and return fully inside the shed. Set P, stop the diesel with Y and press Y again to isolate. Climb down and press E at the chain to close the shed.

## Oil depot L

In 10 take T21 from track 2 via the neck. Open the works gate and cross. Stop clear of the gate and short of I1. Release traffic, close the gate, then walk to the I1 lever and press E. Wait for the horizontal bar before pushing onto the branch.

Centre T21 between the yellow marks at L. If you pass them, stop and ease back. Secure T21, detach, pull clear and stop. Use C to watch the crew transfer 24 t of vegetable oil and stow the hose.

## Through freight and timber yard F

In 11 board the diesel and call with R. Use C to watch the electric arrive on track 3. Wait until it clears. Couple to B17 and draw both wagons clear of J3. Call for the works lead. Protect the crossing and open the gate. Push through, release the road and close the gate.

Leave I1 straight. Stop G32 beneath the crane at F. Set its brake and split it from B17. Pull B17 back to the door at W, secure it, detach and pull clear.

In 12 collect B17 at W, push it up to G32 at F and couple both. Release G32’s brake. Protect the road, open the gate and call for the neck. Draw both wagons out. Close the gate, reopen the road, clear J3 and request track 3.

Push the entire train between T3 and the road. Secure the pair and detach. Pull the diesel clear of J3. Stop, radio with R and watch the electric collect both wagons. Each order has its own save.
`,bt=Math.PI,Yl=D,it=3421760,Ut=2106669,Ot=9016217,_s=12503496,Xt=16759067,le=16772552,Be=14103842,yu=15087392,pn=2376792,L_=1190965,tn=1271901,D_=new ts({side:_i}),Ha=new Map;function fs(n,t){return Ha.has(n)||Ha.set(n,t()),Ha.get(n)}const Jc=new yi,I_=new Yl(0,1,0),Ri=new Xe,Ga=new Yl,wt=(n,t,e)=>new Yl(n,t,e);class ur extends gi{constructor(){super(...arguments);Yt(this,"batches",new Map)}push(e,i){let r=this.batches.get(e.uuid);r||this.batches.set(e.uuid,r={geom:e,transforms:[],colors:[]}),Ri.updateMatrix(),r.transforms.push(...Ri.matrix.elements),r.colors.push(i)}part(e,i,r,s,o,a=1,c=1,l=1,h=0,u=0,f=0){Ri.position.set(r,s,o),Ri.scale.set(a,c,l),Ri.rotation.set(h,u,f,"YXZ"),this.push(e,i)}box(e,i,r,s,o,a,c,l=0,h=0,u=0){this.part(Jc,e,i,r,s,o,a,c,l,h,u)}cyl(e,i,r,s,o,a,c="y",l=12,h=1){const u=fs("c"+l+":"+h,()=>{const f=new Wr(h,1,1,l,1).toNonIndexed();return f.computeVertexNormals(),f});this.part(u,e,i,r,s,o,a,o,c==="z"?bt/2:0,0,c==="x"?bt/2:0)}stone(e,i,r,s,o,a,c,l=0,h=0){this.part(fs("f"+l,()=>{const u=new bl(1,l);return u.computeVertexNormals(),u}),e,i,r,s,o,a,c,0,h)}line(e,i,r,s,o=0){Ga.subVectors(r,i);const a=Ga.length();a<1e-4||(Ri.position.lerpVectors(i,r,.5),Ri.scale.set(s,a,o||s),Ri.quaternion.setFromUnitVectors(I_,Ga.normalize()),this.push(o?Jc:fs("rail",()=>new Wr(1,1,1,8)),e))}torus(e,i,r,s,o,a,c="z"){this.part(fs("t"+o+":"+a,()=>new El(o,a,6,20)),e,i,r,s,1,1,1,c==="y"?bt/2:0,c==="x"?bt/2:0)}profile(e,i,r,s,o,a,c=0,l=0){const h="profile"+JSON.stringify(i)+a+":"+c,u=fs(h,()=>{const f=new jo(i.map(([d,m])=>new ut(d,m)));return new Bs(f,{depth:a,bevelEnabled:!!c,bevelThickness:c,bevelSize:c,bevelSegments:1}).translate(0,0,-a/2)});this.part(u,e,r,s,o,1,1,1,0,l)}finish(e=!0){for(const{geom:i,transforms:r,colors:s}of this.batches.values()){const o=new Qu(i,D_,s.length);o.instanceMatrix.array.set(r),s.forEach((a,c)=>o.setColorAt(c,U_.setHex(a))),o.castShadow=e,o.receiveShadow=!0,this.add(o)}return this.batches.clear(),this}}const U_=new ie;function yt(n,t=0,e=0,i=0){const r=new ur;return r.position.set(t,e,i),n.add(r),r}function Va(n,t,e,i,r,s,o,a,c=0){const l=new be(Jc,typeof t=="number"?new ts({color:t}):t);return l.position.set(e,i,r),l.scale.set(s,o,a),l.rotation.y=c,n.add(l),l}function ns(n,t,e){const i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));const r=new Ip(i);return r.colorSpace=Mn,r.anisotropy=4,r}const N_=new ks(1,1);function is(n,t,e,i,r,s,o,a=0,c=!1){const l={map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},h=new be(N_,c?new ts(l):new mn(l));return h.position.set(e,i,r),h.scale.set(s,o,1),h.rotation.y=a,h.receiveShadow=!0,n.add(h),h}const Wa=new Map;function Ce(n,t,e,i,r,s,o,a=0,c="#123640",l="#fff4dd"){const h=[t,c,l,s/o].join("|"),u=Math.min(512,Math.round(128*s/o));return Wa.has(h)||Wa.set(h,ns(u,128,f=>{c&&(f.fillStyle=c,f.fillRect(0,0,u,128)),f.fillStyle=l,f.textAlign="center",f.textBaseline="middle",f.font="bold 88px Helvetica, Arial, sans-serif",f.fillText(t,u/2,69,u*.916)})),is(n,Wa.get(h),e,i,r,s,o,a,!0)}function Zo(n,t,e,i,r,s,o,a="#fff6e8",c="#241912"){for(const l of[-1,1]){n.box(it,e+l*(s+.02)/2,i,r,.02,o+.04,.2),n.box(it,e,i+l*(o+.02)/2,r,s,.02,.2);const h=Ce(n,t,e,i,r+l*.1,s,o,l===1?0:bt,a,c);h.material.transparent=!1,h.material.depthWrite=!0,h.material.polygonOffset=!1}}let F_;const O_=()=>F_??(F_=ns(128,128,n=>{const t=n.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"rgba(29,20,26,.79)"),t.addColorStop(.55,"rgba(35,23,33,.5)"),t.addColorStop(1,"rgba(40,23,17,0)"),n.fillStyle=t,n.fillRect(0,0,128,128)}));function Ns(n,t,e,i,r,s,o=1){const a=is(n,O_(),t,e,i,r,s);return a.rotation.x=-bt/2,a.material.opacity=o,a}let Xa=783;const Bt=()=>(Xa=Math.imul(1664525,Xa)+1013904223>>>0,Xa/4294967296),En=n=>n[Math.floor(Bt()*n.length)];function Nf(n,t,e,i,r=!1){const s=yt(n,t,e,i),o=2309476,a=r?16740886:o;if(r)for(const c of[-1,1])s.box(le,.145,1.188,c*.136,.024,.469,.048);return s.box(a,0,1.097,0,.295,.668,.421),s.box(r?le:it,0,.943,0,.307,.068,.438),s.cyl(13207889,0,1.563,0,.147,.279,"y",8),s.box(14590318,.13,1.543,0,.086,.062,.054),s.cyl(r?o:Xt,0,1.739,0,.178,.166,"y",10,.746),s.cyl(r?o:Xt,.027,1.685,0,.208,.039),s}function Ui(n,t,e,i,r=!1){const s=Nf(n,t,e,i,r),o=2309476;for(const a of[-1,1])s.box(Ut,.046,.083,a*.128,.309,.169,.151),s.box(o,0,.474,a*.122,.212,.693,.182,0,0,a*.068),s.box(le,0,.296,a*.121,.221,.047,.191),s.box(o,-.024,1.131,a*.258,.159,.431,.145,0,0,-.128),s.box(o,.09,.864,a*.257,.35,.15,.14,0,0,-.4),s.box(Xt,.263,.82,a*.253,.138,.143,.128);return s.finish()}function B_(n,t){n.background=new ie(10476287),n.fog=new xl(12641535,.005),n.add(new m0(14741247,16763582,1.39));const e=new _0(16773333,3.77);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-35,right:35,top:35,bottom:-35,near:8,far:164}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-12e-5,e.shadow.normalBias=.023,n.add(e,e.target),t.shadowMap.enabled=!0,t.shadowMap.type=Uu;const i=new be(new Ko(385,32,18),new vi({side:cn,depthWrite:!1,vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec3 p;
        void main(){vec3 dir=normalize(p);
          vec3 sky=mix(vec3(.65,.886,1.),vec3(.04,.345,.985),smoothstep(-.052,.328,dir.y));
          float halo=max(0.,dot(dir,normalize(vec3(-.63,.84,-.51))));
          gl_FragColor=vec4(sky+vec3(.85,.79,.67)*pow(halo,13.),1.);
          #include <colorspace_fragment>
        }`}));i.renderOrder=-5,n.add(i);const r=yt(i);for(let s=0;s<28;s++){const o=Bt()*bt*2,a=23+Bt()*67,c=Math.cos(o)*224,l=Math.sin(o)*224;for(let h=0;h<13;h++){const u=h/13-.5,f=4+Bt()*9*(1-Math.abs(u)*1.82);r.stone(16776181,c+u*Math.sin(o)*58,a+f*.57,l-u*Math.cos(o)*58,f*1.39,f*.89,f,1,h)}}return r.finish(!1),(s,o)=>{i.position.set(s,0,o);const a=Math.round(s*2)/2,c=Math.round(o*2)/2;e.position.set(a-49,68,c-42),e.target.position.set(a,0,c)}}class bu{constructor(){Yt(this,"p",[]);Yt(this,"colors",[])}add(t,e,i,r,s=1){const o=new ie(r);this.p.push(...t.toArray(),...e.toArray(),...i.toArray()),this.colors.push(...o.toArray(),...o.toArray(),...o.multiplyScalar(s).toArray())}build(t,e){const i=new hn;i.setAttribute("position",new ge(this.p,3)),i.setAttribute("color",new ge(this.colors,3)),i.computeVertexNormals();const r={vertexColors:!0,side:jn},s=new be(i,e?new ts(r):new mn(r));s.receiveShadow=e,t.add(s)}}const jl=[7840039,6327317,9023525,10008351,4487457,3372832];function Sn(n,t,e,i,r=!1){const s=i*(r?.092:.286);n.cyl(6902070,t,i*.24,e,.135+i*.01,i*.58,"y",7,.54),n.stone(3560476,t,i*.484,e,s*.927,i*.291,s*.958,1);const o=r?10:8;for(let a=0;a<o;a++){const c=a/o,l=a*2.39,h=r?(.9-.37*c)*s:s*(c<.64?.71:.82),u=i*(r?.289+c*.663:.515+c*.293),f=r?.41*s:s*(1-c*.86);if(n.stone(En(a<3?[4284707,3626786,5270818]:jl),t+f*Math.sin(l),u,e+f*Math.cos(l),h,h*(r?2.31:1.035),h,1,l),i>8&&t>-34&&t<33){const d=l+.788;n.stone(a<3?5669153:[7970849,10141218,8760856,11386661][a%4],t+f*Math.sin(l)+h*.812*Math.sin(d),u+h*.31,e+f*Math.cos(l)+h*.846*Math.cos(d),h*.55,h*(r?1.34:.741),h*.533,0,l)}}}function mi(n,t,e,i){for(let r=-1;r<=1;r++)n.stone(En(jl),t+Bt()*.35,i*.305,e+r*i*.48,i*.64,i*(.58+Bt()*.29),i*.66,1,Bt()*bt)}function k_(n){const t=new bu;for(let i=0;i<2;i++){const r=[];for(let s=0;s<4;s++){const o=[];for(let a=0;a<132;a++){const c=a*bt/66,l=108+i*69+s*24+Bt()*12,h=s===0?-6:s*(4+i*1.9+Math.sin(c*5+i)*1.74+Math.cos(9*c)*1.16)+Bt()*6;o.push(wt(Math.cos(c)*l,h,Math.sin(c)*l+38+Math.max(0,Math.sin(c))**4*97-Math.max(0,-Math.sin(c))**6*46))}o.push(o[0]),r.push(o)}for(let s=0;s<3;s++)for(let o=0;o<132;o++){const[a,c,l,h]=[r[s][o],r[s+1][o],r[s+1][o+1],r[s][o+1]],u=i?[3562370,3103871,3762316,3298675]:[4481356,5666647,3431512,4220507,5272404];t.add(a,c,l,En(u)),t.add(a,h,l,En(u))}}t.build(n,!1);const e=yt(n);e.box(9546298,0,-.522,30,479,.5,486);for(let i=0;i<300;i++){const r=Bt()*2*bt,s=88+Bt()*18;e.stone(En(jl),s*Math.sin(r),3,s*Math.cos(r)*1.72+33+Math.max(0,Math.cos(r))**4*63,3+Bt()*3,4+Bt()*8,6,1,i)}e.finish(!1);for(let i=-75;i<155;i+=25){const r=yt(n);for(let s=0;s<7;s++){const o=i+Bt()*25;Math.abs(o-fe)>7&&Sn(r,35+Bt()*8,o,7+Bt()*10,s%2===0),Math.abs(o-fe)>6&&Sn(r,-50-Bt()*10,o,7+Bt()*11,s%2===1)}for(let s=0;s<3;s++){const o=i+s*8.1+2;o<55&&Sn(r,-28-Bt()*4,o,10+Bt()*9,!0),(o<3||o>49&&Math.abs(o-fe)>7)&&Sn(r,21+Bt()*7,o,7+Bt()*9,!0),o>44&&o<141&&Math.abs(o-fe)>7&&Math.abs(o-89)>10&&Math.abs(o-119)>11&&Sn(r,o<60?-26.55:-6.55,o,8+Bt()*5,!0),o<-6&&Sn(r,-23-Bt()*7,o,8+Bt()*8,s%2===0)}for(let s=0;s<13;s++){const o=i+Bt()*25;(o>38||o<0)&&mi(r,17,o,.83+Bt()),(o<4||o>37&&o<58)&&mi(r,-25,o,1.05+Bt()),o>36&&Math.abs(o-fe)>6&&mi(r,-4.35,o,.65+Bt()*.68)}r.finish()}for(let i=-55;i<128;i+=18){const r=new bu;for(let s=0;s<2900;s++){const o=i+Bt()*18,a=o>0&&s%2===0,c=(Bt()>.5?1:-1)*(1.63+Bt()**1.65*5.76),{x:l,z:h}=ee(o,a,c);if(Math.abs(l)<1.68||h>nn&&Math.abs(l-ee(h+Math.min(.62,(h-nn)*.021),"three").x)<1.8||Math.abs(l-5.45)<1.78||Math.abs(l-10.91)<1.73||l<-6.3&&Math.abs(h-fe)<5.4||l<-19.8&&h>80||h>77.95&&h<102.14&&Math.abs(l+15.384)<.91||l<-5.8&&h>2&&h<24||!a&&o>0&&Math.abs(l-ee(o+o/65*3).x)<1.86)continue;const u=(.102+Bt()**2*.389)*Math.min(1,Math.abs(c)-1.25),f=En([7963947,7766310,8165933,10132525,7375147,6521128,11376175,6125860]);for(let d=0;d<4;d++){const m=Bt()*bt*2,x=u*(.58+Bt()*.73),g=l+d*.067-.115,p=h+Bt()*.12;r.add(wt(g-.044,-.278,p),wt(g+.051,-.274,p-.033),wt(g+.134*Math.sin(m),x-.273,p+.13*Math.cos(m)),f,1.68)}if(s%15===0){const d=u-.28;r.add(wt(l-.016,-.27,h),wt(l+.016,-.27,h),wt(l,d,h),6058788),r.add(wt(l-.082,d+.036,h),wt(l+.075,d+.063,h),wt(l,d-.024,h+.051),En([16758042,16767555,16770448,14765856]))}}r.build(n,!0)}}function z_(n){const t=Nf(n,0,-.051,0,!0),e=2309476,i=.34,r=1.3,s=[-1,1].map(o=>{const a=yt(t,0,.8,o*.12);a.box(e,0,-.34,0,.213,.734,.176),a.box(le,0,-.51,0,.216,.046,.182),a.box(Ut,.045,-.72,0,.309,.163,.154),a.finish();const c=yt(t,0,r,o*.245);c.box(e,i/2,0,0,i+.085,.157,.151),c.finish();const l=yt(c,i);return l.line(e,wt(0,0,0),wt(i,0,-o*.117),.136),l.box(Xt,i,0,-o*.117,.149,.147,.14),l.finish(),{side:o,leg:a,arm:c,elbow:l}});return t.finish(),(o,a)=>{const c=Math.min(a,Nl-a,3),l=Qt(c/1.5,0,1),h=Math.sin((c<1.5?2:4)*bt*c/1.5),u=Qt((c-.9)/.6,0,1),f=bt-.93,d=.496;t.position.x=Qi.lerp(4.99,o.x-d*Math.cos(f),l),t.position.z=Qi.lerp(2.346,o.z+d*Math.sin(f),l),t.rotation.y=bt-.93*u;const m=o.y-t.position.y-r,x=Math.acos(Qt(Math.hypot(d,m)/(2*i),0,1));for(const{side:g,leg:p,arm:E,elbow:b}of s)p.rotation.z=g*h*.34,E.rotation.z=Qi.lerp(-1.62-g*h*.24,Math.atan2(m,d)-x,u),b.rotation.z=Qi.lerp(1.04,2*x,u)}}function H_(n){const t=ee(Wn,"oil"),e=yt(n,t.x,0,t.z),i=1474161;e.box(11972e3,11,-.224,0,18.4,.332,33),e.box(14272682,2.56,-.216,-5,1.71,.228,27);for(let u=-8;u<=8;u++)e.box(9799540,11,-.057,u*2,18.4,.01,.022);for(let u=0;u<19;u++)e.box(10130824,20,.74,u*2-19,.23,2.09,1.959),e.box(11445399,20,1.723,u*2-19,.332,.15,2),u%4===0&&Sn(e,22.6,u*2-20,11+u%5,!0);e.cyl(tn,7.62,1.017,0,.16,18.6,"z");for(let u=-1;u<=1;u++){const f=u*8.83;e.cyl(9471094,12,.27,f,3.51,.68,"y",24),e.cyl(16773072,12,6.11,f,3.23,11,"y",24),e.cyl(i,12,8.61,f,3.254,1.729,"y",24);for(const d of[1.38,3.57,6.32,11.54])e.torus(12433060,12,d,f,3.248,.04,"y");e.cyl(Ot,12,12,f,3.27,.84,"y",24,.191),e.cyl(it,12,12.51,f,.61,.184);for(const d of[12.13,12.64])e.torus(Xt,12,d,f,3.123,.038,"y");for(let d=0;d<14;d++)e.cyl(Xt,12+Math.cos(d*bt/7)*3.123,12.14,f+Math.sin(d*bt/7)*3.123,.036,1.08);Ce(e,"L 0"+(u+2),8.706,8.617,f,1.835,.934,-bt/2,"#126256"),e.cyl(tn,8.51,1.017,f,.128,1.84,"x"),e.cyl(Xt,8.14,1.017,f,.221,.09,"x");for(const d of[-1,1])e.cyl(Ot,12+d*.353,6.329,f-3.424,.047,12.72);for(let d=0;d<33;d++)e.cyl(Ot,12,d*.374+.34,f-3.424,.032,.71,"x")}for(const u of[-4.24,4.24]){e.box(i,6.8,2.587,u,.199,5.36,.229),e.box(i,4.64,5.05,u,5.136,.227,.229),e.line(i,wt(6.8,3.175,u),wt(4.72,5.056,u),.16,.16);for(let f=0;f<8;f++)e.box(f%2?Ut:Xt,6.8,.127+f*.208,u,.224,.209,.247);e.box(Ot,4.048,4.849,u,1.505,.12,.32),e.box(le,4.048,4.78,u,1.475,.053,.293)}e.box(3114872,4.77,5.31,0,5.93,.28,9.8),e.box(tn,4.77,5.078,-4.858,5.918,.963,.13),Ce(e,"L   •   ÉTOLAJ",4.77,5.09,-4.958,5.463,.784,bt,"#125549"),e.box(tn,1.85,5.04,0,.146,.833,9.873),Ce(e,"L   •   OLAJ",1.746,5.04,0,3.589,.674,-bt/2,"#125549"),e.box(9209986,5.49,.198,1,3.15,.534,1.695),e.cyl(2319252,5.521,.934,1,.437,1.511,"x",12);for(let u=0;u<8;u++)e.cyl(3233408,5.27+.126*u,.934,1,.468,.048,"x",12);e.cyl(tn,6.87,1.017,1,.131,1.535,"x"),e.cyl(Ot,4.384,1.179,1,.187,.914,"x"),e.cyl(Xt,3.918,1.179,1,.249,.095,"x"),e.cyl(it,4.67,1.56,1,.055,.728),e.torus(Be,4.67,1.936,1,.206,.032,"y"),e.box(it,5.73,.84,-1.495,.126,1.838,.12),e.box(Ot,5.73,1.437,-1.495,.669,.848,.429),e.box(pn,5.73,1.574,-1.725,.516,.232,.06);for(const u of[-.14,.14])e.cyl(u<0?Be:tn,5.73+u,1.292,-1.737,.069,.104,"z");const r=yt(e,5.503,1.573,-1.771);r.box(9759347,.23,0,0,.46,.121,.032),r.finish(),e.box(it,-2.3,.682,0,.099,1.84,.105),Zo(e,"L",-2.3,1.67,0,1.027,.511,"#ffbc1c","#2f2420");for(const u of[-1.2,1.2])e.box(Xt,2.567,-.09,u,1.611,.036,.144);e.box(11227951,0,3.65,29,37,7.83,12),e.box(4547957,0,7.79,29,38,.351,13.54);for(let u=-3;u<=3;u++){e.box(pn,u*5,4.4,22.93,4.316,3.89,.172);for(let f=-3;f<=3;f++)e.box(Ot,u*5+.61*f,4.4,22.817,.071,3.92,.089);e.box(Ot,u*5,4.4,22.812,4.423,.083,.091)}for(let u=0;u<22;u++){const f=-72+4.19*u;u%2===0&&Sn(e,-9.89,f,10+Math.sin(u)*3,!0),mi(e,-7.84,f,1.859),f<-19&&u%2===1&&Sn(e,27,f,10.793,!0)}e.box(it,3.829,.475,2.186,.078,1.071,.086),e.box(Ot,3.829,.019,2.186,.283,.1,.242),e.cyl(Xt,3.809,1.08,2.186,.143,.168,"x");const s=z_(e);Ui(e,5.332,-.053,-2.2).rotation.y=-1.141,e.finish();const o=Array.from({length:18},(u,f)=>{const d=new be(new Wr(.084,.084,1,9),new ts({color:f%5===0?12749880:2961972}));return e.add(d),d}),a=wt(0,1,0),c=yt(e);c.cyl(Ot,0,0,0,.136,.224,"x"),c.finish();let l=-1,h=0;return u=>{const{time:f,hose:d,tonnes:m}=Ef(u);if(f===l&&(!f||u.car===h))return;l=f,h=u.car,r.scale.x=Math.max(.01,m/Cl);const x=f>0?u.car-Wn:0,g=wt(3.889,1.179,1),p=wt(3.618-1.868*d,1.08+.335*d,2.186+d*(x-1.186));c.position.copy(p),s(p,f);const E=g.clone().lerp(p,.5);E.y=-.42+.623*d,E.x-=.47*(1-d);const _=new of(g,E,p).getPoints(o.length);o.forEach((M,T)=>{const R=_[T],P=_[T+1];M.position.lerpVectors(R,P,.5),M.scale.y=R.distanceTo(P)+.018,M.quaternion.setFromUnitVectors(a,P.clone().sub(R).normalize())})}}function G_(n){const t=yt(n),e=yt(n),i=Ui(e,0,-.84,0,!1),r=2373972,s=[-1,1].map(m=>{const x=yt(t,m*.102,.819,0);return x.box(r,0,-.34,0,.176,.731,.227),x.box(le,0,-.511,0,.18,.049,.23),x.box(Ut,0,-.735,-.041,.173,.16,.318),x.finish()}),o=yt(t,0,.826,0);o.box(r,0,.112,0,.427,.364,.298),o.box(16738321,0,.309,0,.455,.553,.326),o.box(le,0,.181,0,.461,.061,.337);for(const m of[-.139,.139])o.box(le,m,.389,0,.048,.407,.337);o.cyl(13337922,0,.645,0,.085,.186);const a=yt(o,0,.67,0);a.cyl(15246948,0,.122,0,.154,.273,"y",9),a.box(14323033,0,.101,-.144,.061,.067,.074);for(const m of[-.068,.068])a.box(Ut,m,.15,-.136,.028,.032,.023);a.cyl(r,0,.271,0,.177,.154,"y",10,.78),a.cyl(r,0,.226,-.059,.197,.031),a.name="Flagman head",a.rotation.order="YXZ",a.finish();const c=yt(o,-.245,.476,0);c.line(r,wt(0,0,0),wt(-.056,-.315,-.076),.087),c.line(r,wt(-.056,-.315,-.076),wt(-.018,-.214,-.309),.074),c.box(Xt,-.019,-.209,-.307,.131,.142,.136),c.finish();const l=yt(o,.244,.492,0),h=.32;l.box(r,.16,0,0,.366,.165,.157),l.box(le,.203,0,0,.053,.173,.163),l.finish();const u=yt(l,h,0,0);u.box(r,.149,0,0,.376,.149,.152),u.box(Xt,h,0,0,.157,.14,.138),u.finish();const f=yt(u,h,0,0);f.cyl(it,0,.273,0,.02,.865);const d=new be(new yi(.627,.461,.03),new mn({color:16764185}));d.position.set(.314,.464,0),f.add(d);for(const m of[.66,.268])f.box(2106674,.313,m,0,.629,.038,.041);return f.finish(),o.finish(),t.finish(),(m,x,g,p)=>{const E=x.person.wagon,b=m.signalling||x.manual;if(e.visible=!!p&&(g||b),p&&e.visible)if(p.seated){const M=m.signalling||x.manual&&Bi(m)?1:Qi.smoothstep(Math.abs(p.headX),1.12,2),T=m.signalling||x.manual?1:Math.sign(p.headX);e.position.set(T*(.664+.51*M),2.481+.136*M,3.255+.115*M).applyQuaternion(p.engine.quaternion).add(p.engine.position),e.rotation.set(0,p.engine.rotation.y,-T*.884*M,"YXZ"),i.rotation.y=m.dir>0||m.signalling?-bt/2:bt/2}else e.position.copy(p.pos),e.position.y=.712,e.rotation.set(0,p.yaw,0),i.rotation.y=bt/2;const _=!x.deployed;if(t.visible=g||!b,!!t.visible){f.visible=_&&Bi(m),a.rotation.y=_?x.facing:0,a.rotation.x=_&&Bi(m)?-.24:x.working?-.42:0;for(const M of s)M.rotation.y=_?x.facing:0;if(_){t.position.set(1.835,.573,5.205).applyQuaternion(E.quaternion).add(E.position),t.rotation.y=E.rotation.y;const{x:M,y:T,tilt:R}=f.visible?C_(ql(m),m.elapsed):{x:.13,y:-.581,tilt:0},P=Math.acos(Math.hypot(M,T)/(2*h));l.rotation.set(0,0,Math.atan2(T,M)-P),u.rotation.z=2*P,f.rotation.z=R-l.rotation.z-u.rotation.z}else{if(u.rotation.z=0,t.position.copy(x.person.pos),x.climb>0){const M=new D(1.835,0,5.205).applyQuaternion(E.quaternion).add(E.position);t.position.lerp(M,x.climb)}t.position.y=-.128+x.climb*.701,t.rotation.y=x.person.yaw,l.rotation.set(0,x.working?1.29:.15,x.working?-.44+.17*Math.sin(x.working*11):-bt*.475)}o.rotation.x=x.working?-.41:0,s.forEach((M,T)=>M.rotation.x=x.walking?Math.sin(m.elapsed*9+T*bt)*.49:0)}}}function V_(n){const t=yt(n,0,0,In),e=10765609,i=14923654,r=3557976;t.box(10392190,0,-.317,-.15,7.55,.352,26.6);for(const c of[-1,1]){t.box(12564130,c*2.34,-.12,0,2.32,.164,20.6),t.box(Xt,c*1.99,-.031,0,.061,.008,20.6),t.box(7616289,c*3.5,2.83,0,.338,5.99,20.7),t.box(e,c*3.05,2.801,10.25,1.31,5.89,.31),t.box(Ot,c*2.478,2.62,10.624,.276,5.29,.24),t.box(i,c*2.434,2.592,10.422,.19,5.415,.167);for(let l=0;l<6;l++){const h=l*4-10;if(t.box(i,c*3.2,2.895,h,.331,5.97,.39),t.box(6903629,c*3.162,.418,h,.44,1.005,.5),l!==5){t.box(1455426,c*4.556,3.283,h+2,.168,2.838,2.97);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)t.box(9682120,c*3.152,3.283+.92*f,h+2+.944*u,.06,.858,.879);t.box(i,c*3.12,1.833,h+2,.299,.119,3.19),t.box(Ot,c*2.284,5.54,h+2,.36,.185,2.4),t.box(16774353,c*2.284,5.419,h+2,.273,.074,2.28)}}for(let l=0;l<5;l++)t.box(l%2?Ut:Xt,c*2.418,.16+l*.278,10.526,.217,.275,.123);t.box(r,c*1.89,6.531,0,4.04,.22,21.9,0,0,-c*.393),t.box(Ot,c*1.89,6.534,10.976,4.04,.295,.086,0,0,-c*.393);for(const l of[-10,-6,-2,2,6,10])c===1&&t.box(it,0,5.843,l,6.98,.19,.173),t.line(it,wt(c*3.22,5.841,l),wt(0,7.18,l),.138,.119),t.line(it,wt(c*2.17,5.83,l),wt(0,7.06,l),.092,.086)}for(const c of[-1,1])t.profile(e,[[-3.66,0],[3.66,0],[3.66,.52],[0,2.04],[-3.66,.52]],0,5.151,c*10.24,.333),t.box(1650489,0,5.196,10.478*c,5,.18,.216);t.box(e,0,2.81,-10.25,7.15,5.825,.324),Ce(t,"FŰTŐHÁZ",0,6.033,10.459,3.416,.734,0,"#154879"),Ce(t,"D",0,3.55,-10.004,1.541,.711),t.box(11415581,0,1.013,-9.377,2.76,.323,.269);for(const c of[-1,1]){t.box(it,c*.752,.477,-9.62,.149,1.089,.451),t.box(le,c*.842,1.013,-9.228,.57,.321,.035);for(const l of[-6.8,-4.1,3.2]){c===1&&t.box(tn,2.73,.634,l,.707,1.302,1.874),c===1&&t.box(11302983,2.73,1.32,l,.861,.105,1.974);for(let h=0;h<4;h++)t.box(Ot,2.39,.312+h*.232,l+c*.431,.092,.045,.214)}}t.cyl(it,0,5.196,9.895,.065,5.29,"x"),t.cyl(Xt,-2.5,5.196,9.895,.245,.136,"x"),t.box(it,-2.52,3.1,10.116,.272,4.26,.09);for(const c of[-1,1])t.cyl(Ot,-2.51+.085*c,3.118,9.87,.018,4.1);t.torus(Xt,-2.51,1.04,9.87,.085,.023);const s=yt(t,-2.436,1.54,9.87);s.cyl(Xt,0,0,0,.056,.424);for(const c of[-1,1])s.cyl(Ut,0,c*.19,0,.065,.042);s.finish();const o=new Tl(16770222,32,13);o.position.set(-1,5.11,2),t.add(o),t.finish();const a=[-1,1].map(c=>{const l=yt(t,0,0,10.725);l.box(tn,0,2.59,0,2.38,5.23,.158);for(let h=0;h<9;h++)l.box(2380871,0,.34+.554*h,0,2.38,.036,.194);for(const h of[.148,2.6,5.067])l.box(it,0,h,0,2.385,.084,.221);l.box(Ut,-c*.964,1.427,0,.106,.452,.263);for(const h of[-1,1])l.box(9289674,h*.496,3.682,0,.93,.954,.214);return l.finish()});return c=>{const l=c.shedDoors;s.position.y=1.54-.29*Math.sin(l*Math.PI*6)**2,a.forEach((h,u)=>{const f=u?1:-1;h.rotation.y=f*l*Math.PI/2,h.position.set(f*(2.383-1.19*Math.cos(h.rotation.y)),0,10.725+1.19*Math.sin(l*Math.PI/2))})}}const Su=2383954,W_=3569512;function qa(n,t,e,i,r=!1){const s=ns(384,384,a=>{a.translate(192,192),a.fillStyle="#171e23",a.beginPath(),a.arc(0,0,192,0,bt*2),a.fill(),a.strokeStyle="#fef9df",a.lineWidth=3,a.fillStyle="#fff9ee",a.textAlign="center",a.textBaseline="middle",a.font="bold 36px Arial";for(let c=0;c<=40;c++){const l=(c/40-.5)*bt*1.52,h=Math.sin(l),u=-Math.cos(l),f=c%5?164:152;a.beginPath(),a.moveTo(h*f,u*f),a.lineTo(h*180,u*180),a.stroke(),c%10===0&&a.fillText(String(c/(r?2:5)),h*123,u*123)}a.font="22px Arial",a.fillStyle="#ffdeb9",a.fillText(r?"km/h":"bar",0,72)});n.cyl(Ut,t,e,.014,i*1.144,.052,"z",32),n.torus(Ot,t,e,.043,i*1.037,.006),is(n,s,t,e,.048,2*i,2*i);const o=yt(n,t,e,.052);return o.box(le,0,.338*i,0,.054*i,1.11*i,.003),o.cyl(6839376,0,0,.006,i*.127,.012,"z"),o.finish(!1)}function X_(n){const t=new Map;function e(M,T,R,P,w,y,L,B){const H=new be(new yi(y,L,B),new mn({visible:!1}));H.position.set(R,P,w),M.add(H),t.set(H,T)}n.box(it,-.731,2.511,1.639,.104,.625,.108),n.cyl(it,-.731,2.673,1.765,.047,.352,"z");const i=yt(n,-.731,2.673,1.949);i.torus(16166430,0,0,0,.233,.024);for(let M=0;M<3;M++)i.box(15504922,0,0,0,.02,.46,.019,0,0,M*bt/3);i.cyl(_s,0,0,0,.049,.058,"z"),i.cyl(Ut,0,.203,.051,.021,.14,"z"),i.finish(),e(n,"Handbrake",-.731,2.673,1.968,.492,.49,.124);const r=yt(n,.603,2.554,1.958),s=new Tl(16772558,1.43,2.22,1.65);s.position.set(.61,3.633,2.692),n.add(s),r.box(Su,-.15,-.413,-.185,1.793,.811,.711),r.box(W_,-.15,-.013,-.142,1.816,.062,.81),r.box(1390643,-.15,-.09,.254,1.804,.042,.04);const o=yt(r,0,.206,-.287);o.rotation.x=-.36,o.box(Su,-.15,0,-.04,1.81,.412,.09),o.box(1325363,-.15,.204,-.02,1.818,.021,.123);for(let M=-5;M<=3;M++)for(const T of[-.172,.175])o.cyl(12227671,M*.19,T,.017,.009,.016,"z",6);for(const[M,T,R]of[[-.071,.005,.384],[.231,.047,.215],[.457,.047,.215]]){o.box(1653560,M,T,.014,R,R,.023);for(const P of[-1,1])for(const w of[-1,1])o.cyl(14921059,M+P*(R/2-.016),T+w*(R/2-.016),.032,.011,.015,"z",6)}const a=qa(o,-.071,.005,.154,!0),c=qa(o,.231,.047,.092),l=qa(o,.457,.047,.092);for(const[M,T]of[le,Be,Xt].entries()){const R=-.584+M*.105;o.cyl(Ut,R,-.071,.02,.043,.03,"z"),o.cyl(T,R,-.071,.046,.036,.042,"z"),o.cyl(it,R,.049,.016,.031,.022,"z"),o.line(_s,wt(R,.046,.02),wt(R,.105,.08),.013),o.stone(15315288,R,.106,.082,.022,.022,.022)}e(o,"Battery",-.584,-.071,.067,.096,.105,.079),e(o,"Diesel",-.479,-.071,.067,.096,.105,.079);const h=[-.584,-.479].map(M=>{const T=new be(new hr(.027,16),new mn);return T.position.set(M,-.071,.069),o.add(T),T.material.color});e(o,"Horn",-.375,-.07,.064,.109,.12,.08),o.box(Ut,-.817,.026,.042,.116,.294,.083);for(const M of[-.085,.125])o.box(it,-.817,M,.091,.143,.097,.07);for(let M=0;M<5;M++)o.box(Ut,-.817,.094+M*.014,.128,.113,.008,.009);for(let M=0;M<20;M++)r.torus(Ut,-.83+.041*Math.sin(M*.22),.045,-.118+M*.014,.021,.006);e(o,"Radio",-.817,.013,.106,.15,.315,.124),o.finish(!1),r.box(it,.369,.035,.046,.234,.06,.331);for(let M=0;M<6;M++)r.box(le,.28,.071,.161-M*.045,.045,.004,.007);const u=yt(r,.392,.069,.047);u.box(Ut,0,.06,0,.075,.132,.077),u.box(2499626,.019,.138,0,.223,.066,.073),u.box(5459272,.019,.17,0,.195,.007,.056),u.finish(!1),e(r,"Power",.397,.132,.036,.302,.248,.354),r.cyl(9707542,-.395,.034,.078,.11,.047);for(const M of[-1,1])for(const T of[-1,1])r.cyl(Ot,-.395+M*.061,.06,.078+T*.061,.012,.018,"y",6),r.cyl(Ot,.369+M*.101,.071,.046+T*.143,.013,.018,"y",6);const f=yt(r,-.395,.064,.078);f.cyl(Be,0,.066,0,.053,.117),f.box(Be,-.082,.127,0,.219,.047,.079),f.box(16732976,-.189,.123,0,.055,.067,.08),f.cyl(it,0,.16,0,.023,.019),f.finish(!1),e(r,"Brake",-.455,.11,.082,.382,.212,.351),r.box(Ot,-.032,.038,.152,.258,.029,.146),r.box(Ut,-.032,.055,.152,.21,.008,.039);const d=yt(r,-.032,.056,.152);d.cyl(_s,0,.063,0,.013,.118),d.stone(_s,0,.13,0,.031,.031,.031,1),d.finish(!1),e(r,"Reverser",-.023,.117,.163,.273,.174,.156),r.box(9131046,.635,.036,.003,.191,.017,.296),r.box(le,.636,.048,.003,.185,.005,.278);const m=ns(256,256,M=>{M.strokeStyle="#493a32",M.lineWidth=4,M.strokeRect(22,27,212,74),M.strokeRect(99,33,58,68),M.beginPath(),M.moveTo(100,34),M.lineTo(156,98),M.moveTo(156,34),M.lineTo(100,98),M.stroke(),M.beginPath(),M.roundRect(23,157,210,56,25),M.stroke();for(const T of[116,227])for(const R of[47,70,186,209])M.beginPath(),M.arc(R,T,11,0,bt*2),M.stroke()}),x=is(r,m,.636,.053,.032,.153,.174,0,!0);x.rotation.x=-bt/2,r.box(11699263,.636,.067,-.132,.093,.014,.028);const g=Ce(r,"07   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),p=Ce(r,"08   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),E=Ce(r,"09   B17",.636,.053,-.095,.151,.042,0,"","#162e32"),b=Ce(r,"10   T21",.636,.053,-.095,.151,.042,0,"","#162e32");return b.rotation.x=g.rotation.x=p.rotation.x=E.rotation.x=-bt/2,e(r,"Order",.635,.055,.003,.188,.042,.296),Ce(r,"D 07",-.152,-.117,.279,.112,.037,0,"#253834","#f1e6cd"),r.box(L_,0,-.425,.204,.217,.391,.093),r.finish(!1),{targets:Array.from(t.keys()),keys:t,update(M){i.rotation.z+=Math.max(-.45,Math.min(.45,(M.parked?7.8:0)-i.rotation.z)),h[0].setHex(M.battery?16774574:7365455),h[1].setHex(M.starter?16755220:M.running?4582023:8006689),g.visible=M.job==="delivery",p.visible=M.job==="collection",E.visible=M.job==="shed",b.visible=M.job==="oil",s.intensity=M.battery?1.43:0,u.rotation.x=.81-M.power*.28,f.rotation.y=(M.brake-.6)*1.42,d.position.x=-.032-.081*M.dir,a.rotation.z=(.5-Math.abs(M.v)*.18)*1.52*bt,c.rotation.z=(.5-(5*M.air-1.5*M.pressure)/8)*1.52*bt,l.rotation.z=(.5-.48*M.pressure)*1.52*bt}}}const Ya=n=>n.job==="shed"&&n.phase==="approach",Eu=n=>n.job==="shed"&&n.phase==="withdraw",wu=n=>n.phase==="shove"||n.phase==="spot"&&n.heldRoad,q_=n=>n.job==="inbound"&&n.phase==="draw"||me(n)&&n.phase==="withdraw",Y_=n=>n.phase==="assemble"||n.phase==="stow"||n.job==="inbound"&&n.phase==="approach",j_=[{code:"D",at:-67,route:!1,direction:1,offset:2.42,clear:n=>Ya(n)&&Ue(n).high<=-67},{code:"J3",at:nn-4,route:!1,direction:1,offset:2.39,clear:n=>(Ya(n)||wu(n)||Y_(n))&&Ue(n).high<=nn-4},{code:"J",at:-3.9,route:!1,direction:1,offset:2.36,clear:n=>(Ya(n)||wu(n))&&Ue(n).high<=-3.9},{code:"T2",at:8.32,route:!1,direction:-1,offset:2.169,clear:n=>(Eu(n)||(n.job==="delivery"||n.job==="oil")&&n.phase==="draw")&&Ue(n).low>=8.32},{code:"T3",at:Ro,route:"three",direction:-1,offset:2.33,clear:n=>q_(n)&&Ue(n).low>=Ro||(n.phase==="arrival"||n.phase==="departure"&&n.timer>=21)&&n.electric-zs/2>=Ro},{code:"W",at:26,route:!0,direction:-1,offset:2.38,clear:n=>me(n)&&n.phase==="draw"&&Ue(n).low>=26},{code:"S",at:-67,route:!1,direction:-1,offset:2.42,clear:n=>Eu(n)&&Ue(n).low>=-67}];function K_(n){const t=ee(n.at,n.route,-n.direction*n.offset);return{...t,yaw:t.yaw+(n.direction>0?Math.PI:0)}}const J_=[7361344,8544331,7689538,9728865,8938577],$_=[8615271,10917766,7366758,9799801,6445139,10914420],Ff=7882290,Es=ee(ni).z;function Po(n,t,e,i=Br){const r=Math.hypot(e.x-t.x,e.z-t.z)+.003,s=Math.atan2(e.x-t.x,e.z-t.z),o=(t.x+e.x)/2,a=(t.z+e.z)/2;n.box(Ff,o,-.068,a,i*.83,.09,r,0,s),n.box(9670279,o,-.019,a,i,.036,r,0,s),n.box(13684176,o,.001,a,i*.7,.004,r,0,s)}function Ci(n,t,e,i,r,s=!1,o=!1,a=!1){const c=(r==null?void 0:r.route)??!1,l=o?[Kc]:a?[Li[1]]:Li,h=o?-1/0:a?yf+nn-Es:Es;for(let u=e;u<i;u+=28){const f=yt(n),d=Math.min(i,u+28);for(let m=0;m<40;m++){const x=u+m*.7;if(x>=d)break;const g=ee(x,c,t),p=Math.abs(g.z-h)<4.25,E=(M,T,R,P,w,y)=>{const L=ee(x,c,t+T);f.box(M,L.x,R,L.z,P,w,y,0,g.yaw)};if(p)continue;const b=!c&&!t?l.find(M=>x>=M.start&&x<M.start+17):void 0,_=b?ee(x,b.route).x:0;if(!r||g.z>r.start+16.95){E(9732203,_/2,-.287,3.66+Math.abs(_),.23,.821),E(En(J_),_/2,-.169,2.63+Math.abs(_),.153,.239);for(const M of[-1,1])if(E(9929575,M*1.88+(M*_>0?_:0),-.318,.394,.131,.798),!s){const T=b&&x-b.start<Go,R=M*Ve;E(T?4277831:5062968,R+_/2,-.097,(T?.77:.286)+Math.abs(_),.037,.167);for(const P of[-1,1])T&&P!==M||E(6641483,R+P*.099+(P*_>0?_:0),-.067,.046,.045,.057)}}if(!(r&&x-r.start<7))for(let M=0;M<(s?4:15);M++){const T=(Bt()-.5)*4.1,R=ee(x+(Bt()-.5)*.612,c,t+T);if(Math.abs(T)<1.28&&Math.abs(R.z-g.z)<.164)continue;const P=.037+Bt()*.073;f.stone(En($_),R.x,-.172-Math.max(0,Math.abs(T)-1.512)*.208,R.z,P,P*.71,P*.93,0,Bt()*bt)}}for(const m of[-1,1]){const x=g=>ee(g,c,t+m*Ve);for(let g=u;g<d;g+=.5){const p=r??(t?void 0:l.find(E=>g>=E.start&&g<E.start+17));if(p&&m===(r?-p.side:p.side)){const E=g-p.start;if(E<Go)continue;const b=vu(!!r,If),_=vu(!!r,Ir);if(E+.5>b&&E<_){E<b&&Po(f,x(g),x(p.start+b)),E+.5>_&&Po(f,x(p.start+_),x(g+.5));continue}}Po(f,x(g),x(Math.min(d,g+.5)))}}f.finish(!1)}}function Z_(n,t){for(const e of[!1,!0]){const i=t.start+Vo(e),r=e?-t.side:t.side,s=(o,a)=>ee(i+o,e&&t.route,r*a);for(let o=-5;o<5;o++){const a=c=>s(c*.4,-Ve+.131+(Math.abs(c)===5?.106:0));Po(n,a(o),a(o+1),.064)}}for(const e of E_()){const i=new jo(e.map(([r,s])=>new ut(r*t.side,-s)));for(const[r,s,o]of[[.081,-.11,Ff],[.032,-.029,13684176]]){const a=new Bs(i,{depth:r,bevelEnabled:!1});n.part(a,o,0,s,t.start+Vo(!1),1,1,1,-bt/2)}}}function ja(n,t){const e=yt(n);Z_(e,t);const i=t.side*1.79,r=t.start+1.04;e.box(5326907,i,.024,r,.68,.334,1.58),e.box(it,i,.197,r,.7,.042,1.61);for(const m of[-1,1])e.box(Ot,i+.198*m,.225,r,.033,.021,1.56),e.box(it,0,-.122,t.start+.94+m*.49,3.73,.09,.212);e.finish(),Ns(n,i,-.087,r,1.28,2.16);const s=yt(n,0,0,r);for(const m of[-.47,.37]){s.box(Ut,t.side*.55,-.07,m,2.36,.044,.075);for(const x of[-1,1])s.cyl(11308908,x*.54,-.046,m,.054,.028)}s.finish();const o=yt(n,i,.572,r);o.cyl(it,0,-.216,0,.037,.519),o.box(Ut,0,.014,0,.391,.388,.391);const a=yt(o,0,.014),c=yt(o,0,.014);for(const m of[-1,1])a.box(le,0,0,m*.202,.067,.291,.012),c.box(le,m*.202,0,0,.012,.291,.067);a.finish(),c.finish(),o.finish();const l=t.name==="I1"?yt(n,2.05,.45,1.05):null;if(l){const m=yt(n,2.05,0,1.05);m.box(it,0,.118,0,.5,.57,1.04),m.cyl(Ut,0,.45,0,.172,.37,"x");for(const x of[.06,.25])m.box(Xt,0,x,0,.527,.074,1.052);m.box(it,.52,.55,1.48,.071,1.49,.071),Zo(m,"I1",.52,1.384,1.48,.657,.423),m.finish(),l.cyl(Xt,0,.507,0,.042,1.081),l.cyl(Ut,0,1.06,0,.059,.293),l.cyl(Be,0,.311,0,.162,.16,"x"),l.finish()}const h=32,u=new Qu(new yi,new ts,h*4);u.receiveShadow=!0,n.add(u);const f=new Xe;let d=-1;return m=>{const x=S_(m,t);if(x===d)return;d=x,l&&(l.rotation.x=(x-.5)*1.74),a.rotation.z=c.rotation.x=t.side*bt*x/2,s.position.x=t.side*Df*(.5-x);let g=0;for(const p of[!1,!0]){let E=_u(t,p,0,x);for(let b=1;b<=h;b++){const _=_u(t,p,b*Go/h,x),M=Math.hypot(_.x-E.x,_.z-E.z);f.rotation.y=Math.atan2(_.x-E.x,_.z-E.z);for(const T of[!1,!0])f.position.set((E.x+_.x)/2,T?-.011:-.063,(E.z+_.z)/2),f.scale.set((E.width+_.width)*(T?.5:.425),T?.03:.082,M+.004),f.updateMatrix(),u.setMatrixAt(g,f.matrix),u.setColorAt(g++,new ie(T?15066847:6373945));E=_}}u.instanceMatrix.needsUpdate=!0,u.computeBoundingSphere()}}function Q_(n,t,e,i,r){const s=yt(n,t,0,e);s.rotation.y=i,s.box(10065297,0,.043,0,.57,.479,.51),s.cyl(it,0,.451,0,.081,.663),s.box(Ut,0,.914,0,.462,.787,.197);for(const l of[.743,1.08])s.cyl(4014915,0,l,.094,.147,.17,"z",16),s.box(it,0,l+.142,.169,.279,.024,.301,.113);Ce(s,r,0,.426,.13,.419,.162,0,"#fbebda","#18242e"),s.finish();const o=l=>{const h=new be(new hr(.117,24),new mn);return h.position.set(0,l,.187),s.add(h),h.material.color},a=o(1.08),c=o(.743);return l=>{a.setHex(l?4528153:16719890),c.setHex(l?16776417:2107436)}}function tv(n){Ci(n,0,-115,191),Ci(n,10.91,-146,193,void 0,!0),Ci(n,0,0,$e,Li[0]),Ci(n,0,nn,mu,Li[1]);const t=new gi;t.position.set(5.45,0,yf+nn),t.rotation.y=bt,n.add(t),Ci(t,0,nn,mu,Li[1],!1,!1,!0),Ci(t,0,-244,218,void 0,!1,!1,!0);const e=Li.map(c=>ja(n,c));e.push(ja(t,Li[1]));const i=ee($e),r=new gi;r.position.set(i.x,0,i.z),n.add(r),Ci(r,0,0,43,void 0,!1,!0),Ci(r,0,0,Wn-$e+16,Kc,!1,!0),e.push(ja(r,Kc));const s=yt(n);for(const c of[-18,0,5.45,10.91])for(const l of[-1,1]){const h=c+l*.754;s.box(it,h,-.061,Es,.182,.09,8.6),s.box(12830400,h,.002,Es,.075,.011,8.6),s.box(Ut,h-l*.082,.001,Es,.064,.006,8.62)}for(let c=-212;c<230;c+=26){for(const l of[3.057,13.624]){if(l<5&&(c>-28&&c<20||c<-67&&c>-100))continue;const h=l<5?1:-1,u=4024139;s.box(9539457,l,.148,c,.492,.772,.558);for(const f of[-1,1])s.box(u,l+f*.136,4,c,.062,7.5,.146);for(let f=1;f<14;f++)s.box(u,l,.29+f*.52,c,.039,.608,.047,0,0,f%2?.51:-.51);s.box(u,l+h*1.34,6.59,c,3.116,.08,.077),s.line(u,wt(l,5.259,c),wt(l+h*2.445,6.59,c),.046),s.cyl(Ut,l+h*2.388,6.138,c,.071,.348),s.cyl(u,l+h*2.388,6.664,c,.041,1.79)}for(const l of[5.45,10.91]){s.box(5391927,l,5.78,c+13,.021,.019,26);for(let h=0;h<4;h++){const u=f=>6.63+.79*((f-2)/2)**2;s.line(it,wt(l,u(h),c+h*6.5),wt(l,u(h+1),c+(h+1)*6.5),.012),s.box(Ot,l,2.89+u(h)/2,c+h*6.5,.011,u(h)-5.78,.011)}}}for(const c of[ee($e+42),ee(Wn+15,"oil")]){const{x:l,z:h}=c;for(const u of[-1,1])s.box(Ut,l+u*.73,.301,h,.151,1.33,.15),s.box(it,l+u*.73,.24,h+.6,.151,1.71,.142,.812),s.cyl(Ut,l+u*.73,.891,h-.23,.24,.29,"z"),s.box(le,l+u*.77,.784,h-.122,.548,.418,.027);s.box(Be,l,.784,h,2.622,.419,.218)}s.finish();const o=yt(n,-2.66,0,-43);o.box(9142387,0,.497,0,.11,1.573,.11),Zo(o,"15",0,1.24,0,.67,.44),o.finish();const a=j_.map(c=>{const l=K_(c),h=Q_(n,l.x,l.z,l.yaw,c.code);return u=>h(c.clear(u))});return c=>{e.forEach(l=>l(c)),a.forEach(l=>l(c))}}const Cr=1974567,Lo=3618104,ev=ns(768,192,n=>{n.fillStyle="#bc2417",n.fillRect(0,0,768,192),n.strokeStyle="#fff3d7",n.lineWidth=63;for(let t=-1;t<5;t++)for(const e of[-1,1])n.beginPath(),n.moveTo(384+e*(t*147+10),-10),n.lineTo(384+e*(t*147+140),202),n.stroke()}),Of=new mn({color:16774342}),nv=ns(128,128,n=>{const t=n.createRadialGradient(64,64,2,64,64,64);t.addColorStop(0,"#fffefa"),t.addColorStop(.3,"#ffca6399"),t.addColorStop(1,"#ff9b2600"),n.fillStyle=t,n.fillRect(0,0,128,128)}),Ka=new f0({color:4423074,specular:7639718,shininess:14,transparent:!0,opacity:.116,depthWrite:!1});function qs(n,t,e=!1,i){const r=t/2-.63;n.box(it,0,1.14,0,2.64,.34,r*2),n.box(Ut,0,.86,0,1.16,.5,r*1.9);const s=[],o=e?t>ei?[-5.18,-2.97,2.97,5.18]:[-3.8,-2.05,2.05,3.8]:[-3.75,3.75];for(const a of o){const c=yt(n,0,.46,a);c.cyl(it,0,0,0,.098,2.2,"x");for(const l of[-1,1]){c.cyl(_s,l*.748,0,0,.46,.14,"x",32),c.cyl(it,l*.685,0,0,.489,.035,"x",32),c.cyl(Ut,l*.825,0,0,.418,.04,"x",32),c.cyl(4735298,l*.849,0,0,.335,.05,"x",24),c.cyl(Ot,l*.887,0,0,.165,.14,"x",16),c.box(11903346,l*.883,.278,0,.02,.077,.038),n.box(Lo,l*1.06,.665,a,.19,.37,1.3),n.box(Ut,l*1.06,.49,a,.32,.41,.43),n.box(5460308,l*1.23,.48,a,.048,.33,.34),n.cyl(Lo,l*1.27,.48,a,.115,.06,"x",8);for(const h of[-1,1]){n.box(it,l*1.12,.55,a+h*.255,.1,.46,.065);for(let u=0;u<5;u++)n.cyl(u%2?it:6116688,l*1.087,.788+u*.046,a+h*.41,.139,.035,"y",10)}}s.push({axle:c.finish(),offset:a}),Ns(n,0,-.082,a,4.7,2,.7)}for(const a of[-1,1]){n.box(Lo,a*1.32,1.2,0,.12,.23,r*2),n.box(e?10102813:it,0,.91,a*(r-.087),2.8,.73,.17),e&&is(n,ev,0,.914,a*(r+.003),2.8,.715,a>0?0:bt,!0);for(const l of[-1,1]){const h=l*.88;n.box(Ut,h,1.02,a*(r+.05),.42,.41,.11);for(const u of[-.155,.155])for(const f of[.875,1.165])n.cyl(Ot,h+u,f,a*(r+.119),.026,.032,"z",6);n.cyl(it,h,1.02,a*(r+.205),.17,.26,"z",16),n.cyl(Ot,h,1.02,a*(r+.425),.127,.24,"z",16),n.cyl(3486779,h,1.02,a*(r+.58),.286,.1,"z",24),n.cyl(4802379,h,1.02,a*(r+.62),.262,.022,"z",24)}n.box(it,0,.988,a*(r+.063),.33,.38,.13),n.cyl(Ot,0,.99,a*(r+.2),.097,.22,"z"),n.torus(Ut,0,.988,a*(r+.317),.094,.047,"x");const c=yt(n,0,.983,a*(r+.317));c.torus(Ot,0,-.153,0,.074,.026),c.cyl(it,0,-.312,0,.048,.247);for(let l=0;l<5;l++)c.cyl(Ot,0,-.234-l*.035,0,.049,.012);c.torus(5392706,0,-.505,0,.102,.037),c.cyl(15248698,0,-.311,.082,.019,.252,"z"),c.finish(),(!e||a===1)&&(i==null||i.push(c));for(let l=0;l<8;l++){const h=bt*l/8;n.cyl(Ut,.394+.087*Math.sin(h),.937-l*.065,a*(r+.096+.182*Math.sin(h)),.035,.096,"y")}n.box(Be,.393,.918,a*(r+.12),.22,.055,.09)}return Ns(n,0,-.086,0,5.2,t*1.32),s}function Tu(n,t,e,i,r){n.cyl(Ut,t,e,i,.173,.18,"z",24),n.cyl(Ot,t,e,i+r*.098,.146,.035,"z",24);const s=new be(new hr(.118,28),Of);s.position.set(t,e,i+r*.12),s.rotation.y=r>0?0:bt,n.add(s);const o=is(n,nv,t,e,i+r*.128,.64,.64,s.rotation.y);return o.material.blending=Za,o}function iv(){const n=[],t=new ur,e=qs(t,ei,!0,n);t.box(4802378,0,1.38,0,2.94,.17,10.36),t.box(Ot,0,1.48,0,2.92,.042,10.32);for(const c of[-1,1]){t.box(Lo,c*1.13,.65,0,.5,.76,2.17),t.box(5591380,c*1.385,.65,0,.035,.616,1.98);for(const l of[-.84,.84])t.box(it,c*1.404,.65,l,.035,.725,.063);for(const l of[-2.92,2.92])t.box(it,c*1.08,.69,l,.21,.244,2.48)}const i=yt(t,0,1.5*(1-.59),0);i.scale.set(.63,.59,1),i.profile(Be,[[-.964,0],[.964,0],[.964,1.42],[.767,1.574],[-.767,1.574],[-.964,1.42]],0,1.51,-1.617,5.84,.018),i.box(11675162,0,2.23,-4.575,1.54,1.106,.037),i.box(4332313,0,2.24,-4.6,1.43,1.014,.035);for(let c=0;c<12;c++)i.box(11019289,0,1.76+.085*c,-4.632,1.48,.034,.087,-.12);i.box(Be,0,2.236,-4.668,.06,1.06,.052);const r=[Tu(t,0,2.41,-4.625,-1)];t.box(12526365,0,1.764,4.51,1.36,.55,1.01);for(const c of[-1,1]){for(const l of[-1,1])r.push(Tu(t,l*.568,1.67,c*5.037,c));for(let l=0;l<6;l++){const h=-3.996+l*.954;i.box(8855833,c*.984,2.22,h,.03,1.3,.927),i.box(l%2?yu:14035997,c*1.002,2.22,h,.03,1.279,.902);for(const u of[1.8,2.58])i.box(7086363,c*1.03,u,h-.423,.041,.128,.034);for(let u=0;u<9;u++){const f=1.86+u*.098;f>2.18&&f<2.53||(i.box(7412758,c*1.021,f,h,.016,.054,.625),i.box(15417895,c*1.044,f+.025,h,.059,.034,.67,0,0,c*.26))}i.box(7282972,c*1.039,2.1,h+.377,.036,.194,.026),i.box(10494233,0,3.105,h,1.435,.016,.025)}i.box(le,c*1.022,2.367,-1.6,.023,.207,5.796),t.box(le,c*.685,1.866,4.527,.04,.123,.96);for(const l of[-4.37,-3.41,-2.45,-1.49,-.53,.43])i.cyl(7020826,c*1.026,2.7,l,.025,.042,"x",6),i.cyl(7020826,c*1.026,1.7,l,.025,.042,"x",6),i.box(15877158,c*.736,3.098,l+.21,.019,.013,.91);for(const l of[-3.84,-1.17,.525])i.torus(it,c*.535,3.114,l,.068,.019,"x");for(const l of[-5.04,-3.55,-1.79,.015,1.21,4.971])t.cyl(Xt,c*1.411,1.972,l,.027,1.051);t.line(Xt,wt(c*1.411,2.49,-5.04),wt(c*1.411,2.49,1.21),.03),t.line(Xt,wt(c*1.411,2.49,4.03),wt(c*1.411,2.49,4.974),.03);for(const l of[Ii-.298,Ii+.298]){t.box(it,c*1.45,.902,l,.087,1.21,.051),t.cyl(Xt,c*1.532,2.33,l,.023,1.81);for(const h of[1.48,3.222])t.cyl(Xt,c*1.471,h,l,.026,.165,"x")}for(const l of[.35,.712,1.073,1.439])t.box(it,c*1.423,l,Ii,.142,.067,.566),t.box(Xt,c*1.498,l+.008,Ii,.015,.046,.566)}i.finish(),t.cyl(12198171,-.385,3.052,.892,.109,1.29),t.cyl(7743261,-.385,3.65,.892,.13,.059),t.cyl(it,-.385,3.82,.892,.106,.264),t.cyl(Ut,-.385,3.96,.892,.163,.048);const s=[],o=[];t.box(4669755,0,1.542,2.685,2.886,.1,2.81);for(const c of[-1,1]){const l=2.685+c*1.352;t.box(Be,0,2.06,l,2.895,1.084,.113),t.box(8725787,0,2.593,l,2.87,.071,.141),t.box(Be,0,3.923,l,2.886,.216,.136);for(const u of c===1?[-1.373,0,1.373]:[-1.373,1.373])t.box(Be,u,3.18,l,.134,1.32,.121);if(c===-1){for(const u of[2.645,3.785])t.box(Cr,0,u,l,2.61,.056,.146);for(const u of[-1.284,1.284]){t.box(Cr,u,3.214,l,.052,1.16,.149);for(const f of[-1,1])t.box(Cr,u*.977,3.214+f*.538,l,.06,.148,.148,0,0,-Math.sign(u)*f*.78)}Va(t,Ka,0,3.214,l,2.54,1.11,.007),t.line(Ut,wt(.938,3.795,l-.092),wt(1.194,3.106,l-.092),.015),t.line(Ut,wt(1.075,3.459,l-.104),wt(1.222,2.86,l-.104),.018)}else for(const u of[-.68,.68]){for(const f of[2.645,3.785])t.box(Cr,u,f,l,1.22,.045,.13);for(const f of[-.601,.601])t.box(Cr,u+f,3.215,l,.039,1.16,.131);Va(t,Ka,u,3.214,l,1.195,1.134,.007),t.line(Ut,wt(u+.225,3.796,l+c*.082),wt(u+.481,3.131,l+c*.082),.013),t.line(Ut,wt(u+.437,3.483,l+c*.089),wt(u+.514,2.855,l+c*.089),.016)}t.box(Be,c*1.399,2.055,2.114,.105,1.09,1.477);const h=yt(t);h.box(Be,c*1.399,2.055,3.387,.105,1.09,1.1),t.box(Be,c*1.399,3.91,2.69,.116,.23,2.68);for(const u of[1.42,2.82,3.93])t.box(Be,c*1.398,3.195,u,.114,1.288,.095);for(const u of[2.12,3.377]){const f=u<3?1.259:1.013,d=u<3?t:h;for(const x of[2.62,3.785])d.box(Cr,c*1.396,x,u,.122,.048,f);const m=Va(d,Ka,c*1.395,3.201,u,.007,1.16,f);u>3&&o.push(m)}h.box(10100761,c*1.461,2.064,3.35,.028,1.051,.94),h.box(yu,c*1.484,2.065,3.35,.025,1.014,.893),h.box(it,c*1.509,2.423,3.702,.062,.047,.203),s.push(h.finish()),Ce(t,"D  07",c*1.458,2.245,2.112,.696,.214,c*bt/2,"#351e18")}t.profile(le,[[-1.545,0],[1.545,0],[1.37,.175],[-1.37,.175]],0,4.01,2.685,3.022,.025),t.box(5197638,0,3.962,2.68,2.711,.079,2.59);for(const c of[-.728,.728])t.box(2174002,c,2.024,3.01,.595,.18,.578),t.cyl(it,c,1.843,3.01,.081,.49),t.box(2043447,c,2.401,3.249,.557,.786,.137);const a=yt(t,.398,.499,ei/2);for(let c=0;c<12;c++){const l=h=>wt(0,.14*(h/6-1)**2-.108,(h-6)*.091);a.line(Ut,l(c),l(c+1),.036)}return a.cyl(15049524,0,-.108,0,.055,.12,"z"),a.finish(),{m:t.finish(),wheels:e,link:n[0],hose:a,doors:s,panes:o,lights:c=>{Of.color.setHex(c?16774342:5395545),r.forEach(l=>l.visible=c)}}}const $c=10044970,Do=6893344;function Au(n,t){const e=yt(n,t*1.52,2.54);e.box(Do,0,0,0,.076,2.482,3.167);for(let i=0;i<16;i++)e.box(i%2?12080177:$c,t*.052,0,-1.42+i*.189,.057,2.355,.181);for(const i of[-1.157,1.157])e.box(7418913,t*.095,i,0,.079,.122,3.19);for(const i of[-1.52,1.52])e.box(7615778,t*.096,0,i,.077,2.34,.125);for(const i of[-1,1])e.box(8470568,t*.111,0,0,.073,.114,3.62,i*.665);return e.box(it,t*.178,-.481,1.401,.056,.36,.045),e.finish()}function Kl(n,t,e,i){n.box(12219715,t,e+.46,i,1.044,.79,.944);for(const r of[-1,1]){for(const s of[-.38,.38])n.box(15446643,t+r*.528,e+.46,i+s,.047,.79,.092),n.box(15051107,t+s,e+.46,i+r*.476,.104,.79,.053);for(const s of[.194,.727])n.box(15315324,t+r*.552,e+s,i,.056,.098,1),n.box(16764297,t,e+s,i+r*.51,1.1,.098,.054)}for(const r of[-1,0,1])n.box(9523501,t+r*.429,e+.048,i,.112,.096,1)}function Jl(n,t,e){const i=yt(n,t*1.55,1.043,-4.69);i.torus(Xt,0,0,0,.225,.025,"x");for(let r=0;r<3;r++)i.box(Xt,0,0,0,.035,.45,.021,r*bt/3);i.cyl(Ot,0,0,0,.04,.064,"x"),i.cyl(Ut,t*.044,.192,0,.022,.098,"x"),n.cyl(it,t*1.433,1.043,-4.69,.061,.202,"x"),e.push(i.finish())}function Bf(n){n.box(it,1.68,.51,5.205,.554,.089,.687),n.box(Xt,1.959,.51,5.205,.029,.081,.685);for(const t of[4.93,5.48])n.line(it,wt(1.33,1.144,t),wt(1.79,.502,t),.047);for(let t=0;t<8;t++)n.box(Ot,1.716,.565,4.946+t*.073,.421,.016,.024);n.cyl(Xt,1.609,1.949,4.903,.029,1.278);for(const t of[1.33,2.561])n.cyl(Xt,1.543,t,4.903,.028,.163,"x")}function rv(){const n=[],t=[],e=new ur,i=qs(e,ze,!1,n);e.box(8802872,0,1.334,0,2.933,.109,11.17),Bf(e);const r=Au(e,-1);Au(e,1);for(const o of[-1,1]){e.box($c,0,2.543,o*5.543,2.876,2.438,.102),e.box(Do,0,3.83,o*5.55,2.42,.222,.11);for(const a of[-1.338,-.53,.53,1.338])e.box(Do,a,2.565,o*5.598,.118,2.4,.1);for(const a of[-1,1]){for(let c=0;c<13;c++)e.box(c%2?$c:10373675,o*1.412,1.458+c*.184,a*3.516,.109,.18,4.07);for(let c=0;c<5;c++)e.box(Do,o*1.478,2.536,a*(1.506+c*1.013),.081,2.467,.092)}for(const a of[1.36,3.766])e.box(6763043,o*1.495,a,0,.122,.114,11.186);Ce(e,"B17",o*1.563,2.965,4.541,1.269,.514,o*bt/2,"#673125"),Ce(e,"21 55   150  0417-8",o*1.559,1.74,4.541,1.69,.193,o*bt/2,"#673125"),Jl(e,o,t);for(const a of[-1,1])for(let c=0;c<2;c++)(o<0||a<0||c>0)&&Kl(e,o*.649,1.394,a*(2.281+c*1.234))}const s=[[-1.54,0],[-1.48,.126],[-1.152,.294],[-.63,.41],[.63,.41],[1.152,.294],[1.48,.126],[1.54,0]];e.profile(10067620,s,0,3.783,0,11.357);for(let o=-5;o<=5;o++)e.profile(7502210,s,0,3.801,o*1.125,.045);return{m:e.finish(),wheels:i,door:r,handwheels:t,link:n[0],tail:n[1]}}function sv(){const n=new ur,t=[],e=qs(n,ze,!1,t),i=[];Bf(n),n.cyl(16768678,0,2.635,0,1.316,8.562,"z",16);for(const r of[-1,1]){n.part(new Wr(.897,1.316,.56,16),16043150,0,2.635,r*4.559,1,1,1,r*bt/2),n.cyl(16768678,0,2.635,r*4.64,.898,.656,"z",16),n.torus(15253642,0,2.635,r*3.39,1.305,.037),n.box(it,r*1.106,1.528,0,.114,.421,7.222);for(const s of[-.332,.332])n.cyl(Ot,r*1.435,2.557,s,.027,3.2),n.line(Ot,wt(r*1.435,4.15,s),wt(r*.66,4.56,s),.03);for(let s=0;s<11;s++)n.box(Ot,r*1.45,1.213+s*.282,0,.054,.043,.701);for(const s of[-1,1])n.cyl(Ot,r*.659,4.295,s,.035,.831),n.box(Ot,0,4.697,s,1.344,.057,.056);n.box(Ot,r*.658,4.7,0,.052,.041,2),Jl(n,r,i),n.cyl(Ot,r*1.34,1.415,1,.105,.562,"x"),n.cyl(it,r*1.615,1.415,1,.158,.091,"x"),n.cyl(Xt,r*1.667,1.415,1,.108,.038,"x"),Ce(n,"T21",r*1.325,2.63,1.882,.87,.373,r*bt/2,"#4a4841")}return n.box(it,0,3.973,0,1.389,.091,2.049),n.cyl(11046508,0,4.088,0,.392,.177),{m:n.finish(),link:t[0],wheels:e,handwheels:i}}function Pr(n,t,e,i){const r=c_(t,e,i);n.position.set(r.x,0,r.z),n.rotation.y=r.yaw}function ds(n,t,e){const i=n.m.rotation.y;for(const{axle:r,offset:s}of n.wheels){const o=ee(t+s,e),a=o.x-n.m.position.x,c=o.z-n.m.position.z;r.position.set(a*Math.cos(i)-c*Math.sin(i),.46,c*Math.cos(i)+a*Math.sin(i)),r.rotation.set(t/.46,o.yaw-i,0,"YXZ")}}function ov(n){const t=n===0,e=n===1,i=t?1341877:e?2262135:14109474,r=new ur,s=[10,6,4.2][n],o=t||e?2.34:1.73;if(r.box(i,0,.833,0,s,1.08,o),t){r.box(le,0,2.168,0,s,1.59,o),r.box(14071680,-.67,3,0,3,.21,1.82);for(let a=0;a<8;a++)for(const c of[-1,1])r.box(pn,a*1.205-4.2,2.188,c*1.17,1.127,1.09,.051),r.box(it,a*1.205-4.2,2.429,c*1.2,1.123,.029,.024);for(const a of[-2.51,3.686])r.box(it,a,1.673,1.213,1.016,2.369,.066)}else if(e){r.box(14913333,-1.039,2.033,0,4,2.367,2.413),r.box(i,2.072,1.571,0,1.77,1.925,2.314);for(const a of[-1,1])r.box(pn,2.017,1.97,a*1.156,1.396,.741,.037)}else r.box(pn,-.156,1.51,0,2.42,.533,1.587),r.box(i,-.147,1.828,0,2.372,.131,1.663);for(const a of[-1,1]){(t||e)&&r.box(pn,s/2,t?2.122:1.987,.542*a,.071,t?1.192:.726,1.03),r.box(le,s/2,.883,.632*a,.055,.157,.314),r.box(Be,-s/2,.929,.589*a,.045,.167,.262);for(const c of[-1,1]){const l=n===2?.319:.466,h=c*s*.318;r.cyl(Ut,h,l,a*o*.447,l,.285,"z",16),r.cyl(Ot,h,l,a*(o*.447+.155),l*.6,.061,"z",12)}}return r.box(it,s/2,.529,0,.162,.142,o+.032),Ns(r,0,.009,0,s*1.423,o*1.5),r.finish()}function av(n){const t=yt(n);t.box(Xt,0,.5,0,1.963,.712,1.03),t.box(15707153,-.731,.935,0,.622,.353,1.033);for(const r of[-1,1]){for(const s of[-1,1])t.cyl(Ut,r*.663,.297,s*.469,.293,.18,"z",16),t.cyl(it,r*.663,.297,s*.571,.162,.073,"z"),t.box(it,r*.639,1.458,s*.436,.062,1.479,.063);t.box(it,1.021,1.023,r*.359,.134,2.046,.104),t.box(Ut,1.572,.175,r*.285,1.138,.058,.141)}t.box(it,0,2.165,0,1.553,.09,1.112),t.box(3157813,-.396,1.129,0,.124,.652,.672),t.box(Ut,.433,1.024,0,.351,.25,.809),t.cyl(Ot,.308,1.256,0,.037,.346),t.torus(Ut,.308,1.431,0,.174,.027,"y");for(const r of[-1,1]){t.box(16773090,.786,2.066,r*.411,.09,.163,.18),t.box(13383457,-.968,.862,r*.353,.033,.091,.15),t.box(16563218,-.248,.481,r*.529,.814,.425,.034),t.cyl(Ot,.664,.294,r*.607,.126,.08,"z");for(let s=0;s<5;s++)t.box(4929828,-.765,.812+.059*s,r*.517,.186,.022,.014)}Ns(t,0,-.019,0,3.27,1.893,.89),Ui(t,-.111,.592,0).scale.set(.845,.84,.845);const i=yt(n);return Kl(i,0,0,0),i.finish(),t.finish(),{m:t,load:i}}const Io=-18+3.347;function cv(n,t,e){const i=!t&&e<0,r=(t?5.45:-18)-e*(t?2.31:3.39),s=i?yt(n,Io,.54,zn+.71):yt(n,r,0,fe-e*5.78);s.rotation.y=e>0?bt:0,i?(s.box(it,0,2.08,-.14,.1,1.28,.17),s.box(it,0,2.36,-.4,.14,.124,.64)):(s.box(9866624,0,.029,0,.44,.54,.4),s.cyl(it,0,1.27,0,.068,2.48)),s.box(le,0,2.58,0,.593,1.095,.175),s.box(Ut,0,2.58,.082,.538,1.038,.112),s.box(it,0,2.58,-.131,.534,1.027,.113),s.box(Ut,0,1.662,0,.452,.52,.16);for(const a of[-1,1])s.box(le,0,1.662,.09,.062,.49,.024,0,0,a*.63);const o=[2.81,2.35].map(a=>{s.cyl(4278096,0,a,.139,.212,.142,"z",16),s.box(Ut,0,a+.21,.259,.434,.036,.302,.083);const c=new be(new hr(.17,20),new mn);return c.position.set(0,a,.215),s.add(c),c.material.color});return s.finish(),a=>{const c=ri(a,t);o[0].setHex(c?4791062:16720662),o[1].setHex(c?1179509:1060643)}}function lv(n){const t=[!1,!0].flatMap(c=>[-1,1].map(l=>cv(n,c,l))),e=yt(n);e.box(5657944,0,-.152,fe,232,.275,8.416);for(let c=-25;c<=25;c++){const l=c*4.14;(l<-20||l>-15&&l<-2||l>13)&&e.box(le,l,-.009,fe,2,.009,.1)}for(const c of[-1,1]){for(const l of[-62,60])e.box(11971473,l,-.118,fe+c*4.96,77,.39,1.45),e.box(le,l,-.011,fe+c*3.93,77,.018,.11);for(const l of[-18,5.45]){const h=l+c*(l<0?4.244:2.72),u=fe-c*4.78;e.cyl(it,h,1.646,u,.047,3.39);for(const f of[-1,1])e.box(Be,h,2.68,u,.086,1.845,.247,f*.59),e.box(le,h,2.68,u,.094,1.721,.158,f*.59);e.box(it,h,1.537,u,.296,.506,.667)}e.box(Ot,-18+3.347*c,1.44,zn,.31,3.46,.312);for(let l=0;l<6;l++)e.box(l%2?Xt:Ut,-18+3.347*c,.071+l*.244,zn,.334,.236,.345)}for(const c of[-1,1])e.box(it,Io,.594,zn+c*.503,.118,1.45,.09),e.cyl(it,Io,1.31,zn+c*.514,.067,.125,"z");const i=[-1,1].map(c=>{const l=yt(n,Io,1.31,zn+c*.54);l.torus(Xt,0,0,0,.304,.036);for(const h of[0,bt/3,2*bt/3])l.box(Xt,0,0,0,.56,.036,.035,0,0,h);return l.cyl(it,0,0,0,.092,.17,"z"),l.cyl(Ut,0,.272,c*.107,.039,.224,"z"),l.finish()}),r=[-1,1].map(c=>{const l=yt(n);l.box(tn,0,1.501,0,3.25,3.127,.118);for(let h=0;h<5;h++)l.box(3315337,(h-2)*.61,1.488,0,.057,3.136,.177);return l.box(1267015,0,1.499,-.097,4.275,.109,.098,0,0,-c*.746),l.finish()});for(const c of[-1,1]){const l=yt(n,Co,0,Dr(c===1));c===1&&(l.rotation.y=bt),l.box(7571330,0,.626,0,.77,1.873,.43),l.box(2636346,0,1.239,-.231,.535,.402,.044),l.cyl(Be,-.138,1.238,-.289,.075,.092,"z"),l.cyl(3978086,.15,1.238,-.289,.075,.092,"z"),Ce(l,"W",0,.773,-.233,.487,.338,bt),l.finish()}Ui(e,-14.582,-.196,fe-8.354,!0).rotation.y=2.421,Ui(e,-21.452,1.383,ee(qr).z+3.289,!0).rotation.y=1.951,Ui(e,15.84,.362,14.82,!0).rotation.y=bt;for(let c=0;c<3;c++){const l=-26.3-c*.89,h=fe+5.51+Bt()*.31,u=Ui(e,l,.084,h,c%2===1);u.rotation.y=1.35+Bt()*.33}e.box(2120092,-27.4,2.61,fe+5.836,5.161,.164,1.903);for(const c of[-29.6,-25.2])e.box(it,c,1.298,fe+6.577,.093,2.465,.107);e.finish();const s=[0,1,2].map(c=>{const l=ov(c);return n.add(l),l.position.z=fe+(c===1?-2:2),c===1&&(l.rotation.y=bt),l}),o=[-18,5.45].map(c=>[-1,1].map(l=>{const h=new mn({color:11147281});for(const u of[-1,1]){const f=new be(new Ko(.113,8,6),h);f.position.set(c+l*(c<0?4.244:2.72)+l*.16,1.555,fe-l*4.78+u*.166),n.add(f)}return h})),a=av(n);return c=>{for(const m of t)m(c);for(const m of i)m.rotation.z=c.worksGate*bt*4;r.forEach((m,x)=>m.position.set(-18+(x?1:-1)*(1.644+c.worksGate*3.35),0,zn-.28)),s.forEach((m,x)=>{m.position.x=c.traffic[x]}),o.forEach((m,x)=>m.forEach((g,p)=>g.color.setHex((x?Ho(c):c.heldRoad)&&Math.floor(c.elapsed*2.5)%2===p?16719891:4397851)));const l=c.phase==="done"&&(c.job==="delivery"||c.job==="inbound")?c.timer:0,h=Qt(l/3,0,1),u=Qt((l-3.2)/3,0,1),f=c.door?ee(c.car).z:ee(qr).z,d=-23.513+4.226*(h-u);a.m.position.set(d,1.402,f),a.load.visible=c.door>0,a.load.position.set(-17.597-4.226*u,1.394+.22*Qt((l-2.92)/.28,0,1),f)}}const Zc=15840868,kf=13060900,Wo=12080432,Uo=2255021,Ja=11182740;function Qc(n,t,e,i,r,s,o=le){n.box(o,t,e,i,r+.207,s+.212,.137),n.box(2639195,t,e,i+.087,r,s,.051),n.box(5334646,t-r*.236,e,i+.121,r*.42,s-.081,.016),n.box(o,t,e,i+.124,.057,s,.051),n.box(o,t,e+s*.184,i+.134,r,.054,.05),n.box(o,t,e-s*.5-.071,i+.073,r+.33,.131,.383)}function hv(n){const t=yt(n,21.7,0,21);t.rotation.y=-bt/2,t.box(11642522,0,.05,4,70,.59,8),t.box(le,0,.24,8,70,.27,.451);for(let e=-34;e<35;e+=2)t.box(8486521,e,.348,6.283,.018,.012,3.417);t.box(Zc,0,4.032,0,23,8.01,8),t.box(11240035,0,.734,0,23.2,.839,8.198);for(const e of[4.04,7.876])t.box(le,0,e,0,23.33,.271,8.28);for(let e=-3;e<=3;e++)if(Qc(t,3.06*e,6,4,1.51,2.22),e%2===0){t.box(7684916,e*3.06,1.884,4.13,1.721,3.056,.23);for(const i of[-1,1])t.box(pn,e*3.06+i*.39,2.31,4.268,.65,1.47,.081)}else Qc(t,e*3.06,2.293,4,1.47,1.846,9916208);for(const e of[-1,1]){t.box(le,e*11.12,4.092,4.079,.523,7.78,.254),t.box(kf,0,9.075,e*2.2,24.39,.206,5.04,e*.458);for(let i=-20;i<=20;i++)t.box(11420198,i*.581,9.149,e*2.2,.055,.123,5.09,e*.458);t.profile(Zc,[[-4,0],[0,2.093],[4,0]],e*11.47,7.97,0,.08,0,bt/2);for(const i of[-2.52,0,2.52])for(const r of[2.29,6])t.box(pn,e*11.523,r,i,.115,1.94,1.42);t.box(9782577,e*6.53,9.89,-.897,.743,2.29,.755),t.box(6567723,e*6.53,11.114,-.897,.9,.221,.903)}for(const e of[-8,-4,0,4,8])t.box(8796713,e,9.544,2.94,1.65,1.419,1.093),t.box(pn,e,9.595,3.498,1.33,1.108,.041),t.box(5254949,e,9.595,3.54,.09,1.105,.092),t.box(6437425,e,10.318,2.788,2.04,.16,1.862,.079);t.box(10047790,0,3.847,5.024,20.15,.138,2.163,.091);for(const e of[-9.8,-6,-2.19,2.19,6,9.8])t.line(it,wt(e,2.65,4.1),wt(e,3.621,5.727),.062),t.box(it,e,3.664,5.06,.101,.096,2.03);Ce(t,"GÖMÖRI",0,3.481,5.99,4.288,.803,0,"#154879");for(const e of[-15,14,20]){t.box(tn,e,.824,6.087,2.362,.1,.476);for(let i=0;i<3;i++)t.box(tn,e,1.003+.145*i,5.849,2.346,.106,.085);for(const i of[-1,1])t.box(it,e+i*.931,.593,6.109,.09,.51,.451);t.box(9667702,e+2,.627,6,.802,.677,.819);for(let i=0;i<14;i++)t.stone(En([4618025,6787363,15751212]),e+1.717+Bt()*.535,1+Bt()*.249,5.75+Bt()*.523,.197,.161,.18)}for(const e of[-25,-13,13,25])t.cyl(tn,e,2.62,7.142,.052,5.123),t.box(it,e,5.123,7.142,.834,.14,.349),t.box(le,e,5.047,7.142,.713,.071,.281),t.box(Uo,e,2.921,7.13,.596,.661,.063),Ce(t,"1",e,2.922,7.175,.528,.59,0,"#154879");t.finish()}function uv(n){for(let t=-3;t<6;t++){const e=yt(n,52+Bt()*14,0,t*31);e.rotation.y=-bt/2;const i=En([15061169,12235941,14604737]),r=4+Math.floor(Bt()*4);e.box(i,0,r*1.464,0,24.36,r*2.929,9.83),e.box(it,0,r*2.928,0,24.58,.247,10.121);for(let o=0;o<r;o++)for(let a=-3;a<=3;a++){const c=1.485+o*2.93;e.box(5464171,a*3.176,c,4.94,1.724,1.581,.071),e.box(le,a*3.176,c,5.01,.073,1.593,.091),e.box(16773326,a*3.176,c-.832,5.04,1.915,.139,.18),Math.abs(a)===2&&(e.box(12291670,a*3.176,c-1.169,5.435,2.825,.181,1.289),e.box(14658414,a*3.176,c-.676,6.026,2.811,.87,.112))}e.finish(!1);const s=yt(n,28,0,t*26+5+(t===2?-3:0));s.rotation.y=-bt/2,s.box(En([16768940,15840883,14930094]),1,2,0,14,4.28,7);for(const o of[-4,-1,2,5])Qc(s,o,2.15,3.54,1.388,1.916,8409660);for(const o of[-1,1])s.box(kf,1,4.946,o*1.885,15.07,.182,4.122,o*.416);s.profile(Zc,[[-3.5,0],[0,1.647],[3.5,0]],1,4.082,0,13.962,0,bt/2),s.box(Wo,4.781,5.65,.565,.918,2.04,.731),s.finish()}}function bo(n,t,e,i){const r=yt(n,t,0,e);r.box(Wo,0,3.824,0,i*6,8.02,14),r.box(8930342,0,.582,0,i*6+.13,1.333,14.06);for(let s=0;s<i;s++){const o=(s-i/2)*6+3;r.profile(Wo,[[-3,0],[2.98,2.73],[3,0]],o,7.79,0,14.017),r.box(8558240,o,9.272,0,6.624,.156,14.733,0,0,.423),r.box(4218217,o+2.976,9.195,0,.147,2.329,13.838);for(const a of[-1,1]){const c=7.08*a;r.box(2704981,o,4.753,c,4.912,3.646,.121);for(let l=0;l<9;l++)r.box(5854295,o-2.44+l*.608,4.753,c+.096*a,.061,3.721,.046);for(let l=0;l<6;l++)r.box(6443592,o,2.949+l*.727,c+.09*a,4.998,.055,.061);r.box(10306599,o-2.84,4.051,c,.418,8.325,.478);for(let l=0;l<28;l++)r.box(En([12937797,11029801,11356714]),o-2.642+Bt()*5.24,6.797+Bt()*.954,c-.048*a,.396,.147,.087)}}for(const s of[-1,1]){const o=(i*3+.09)*s;for(let a=0;a<3;a++){r.box(pn,o,4.8,a*4.5-4.5,.078,3.612,4.065),r.box(8993575,o,4.131,a*4.5-6.67,.361,8.494,.321);for(let c=0;c<5;c++)r.box(6443592,o+s*.047,4.8,a*4.5-6.1+c*.8,.056,3.641,.052)}for(let a=0;a<4;a++)r.box(7693133,o+s*.063,3.5+a*.833,0,.05,.057,13.7);r.cyl(15318396,s*(i*3+.686),5.05,-6.04,.139,10)}r.cyl(15912083,0,7.307,-7.639,.171,i*6+2,"x");for(let s=0;s<10;s++)r.cyl(10191466,(s/10-.5)*6*i,7.307,-7.639,.188,.14,"x");r.finish()}function Ru(n,t,e,i){const r=yt(n,t,0,e);for(let s=0;s<12;s++)r.cyl(s%2?14177330:16768954,0,i*(s+.5)/12,0,1.62-.056*s,i/12+.025,"y",16,1-.056/(1.62-.056*s));r.cyl(5784639,0,i,0,1.089,.49,"y",16),r.finish()}function Cu(n,t,e){const i=yt(n,t,0,e);for(let r=0;r<3;r++){const s=r*6-6;i.cyl(9009512,0,.25,s,2.756,.928,"y",20),i.cyl(le,0,5.489,s,2.568,9.79,"y",24),i.cyl(15982526,0,10.73,s,2.574,.79,"y",24,.183),i.cyl(11375217,0,11.188,s,.481,.25);for(const o of[1.042,5.693,10.356])i.torus(11311225,0,o,s,2.576,.04,"y");i.torus(Xt,0,11.39,s,2.403,.046,"y");for(let o=0;o<12;o++)i.cyl(Xt,Math.sin(o*bt/6)*2.403,10.881,s+Math.cos(o*bt/6)*2.401,.026,1.017);i.cyl(Xt,2.78,5.789,s,.113,11.81),i.cyl(Xt,1.415,11.675,s,.114,2.94,"x")}i.cyl(tn,3.2,1.42,0,.194,18,"z");for(const r of[2.793,3.436])i.cyl(Ot,r,6.05,-6.97,.046,12);for(let r=0;r<30;r++)i.box(Ot,3.11,.36+r*.385,-6.97,.691,.047,.043);i.finish()}function fv(n){const t=ee(qr).z,e=yt(n,-18,0,t);e.box(12103586,-4.809,.541,0,6.002,1.442,32),e.box(13878441,-4.835,1.307,0,6.08,.133,32);for(let s=-32;s<32;s++)e.box(s%2?Xt:Ut,-1.792,1.238,.245+s*.5,.044,.224,.49);e.box(Wo,-14.648,4.59,0,14.02,9.612,34);for(const s of[-1,1]){e.box(Uo,-14.668+s*3.6,10.139,0,7.424,.211,34.613,0,0,-s*.205),e.box(10043175,-7.542,5.303,s*6.163,.384,8.11,.55),e.box(2444377,-7.609,7.507,s*8,.126,2.332,15.36);for(let o=0;o<19;o++)e.box(it,-7.501,7.48,s*(.418+o*.835),.081,2.453,.063);e.box(it,-7.479,7.54,s*8,.075,.085,15.6)}for(let s=-2;s<=2;s++){const o=s*6.669;if(e.box(s===0?2432800:2512248,-7.534,3.434,o,.228,4.144,4.394),e.box(Uo,-7.248,5.5,o,.466,.309,4.829),s!==-1&&s!==0)for(let a=0;a<3;a++)Kl(e,-5.8+a*1.223,1.39,o+2.122)}e.box(1857941,-4.559,6.231,0,6.503,.179,33,0,0,-.065),e.box(Uo,-1.31,5.931,0,.205,.486,33);for(let s=-3;s<=3;s++){const o=s*4.981+2.137+(s===-1?-2.4:s===0?1.68:0);e.box(1394557,-2.718,4.27275,o,.157,3.3985,.17),e.box(1857418,-4.663,5.849,o,6.303,.222,.161,0,0,-.065),e.line(1856384,wt(-2.741,4.296,o),wt(-4.506,5.83,o),.082);for(let a=0;a<6;a++)e.box(a%2?Xt:Ut,-2.718,1.4735+a*.2,o,.157,.2,.17)}for(const s of[-12,-6,0,6,12])e.box(it,-4.165,5.981,s,.5,.09,1.76),e.box(16777195,-4.165,5.924,s,.429,.061,1.669);const i=new Tl(16771519,11,8);i.position.set(-4.165,5.704,0),e.add(i),Ce(e,"W   •   RAKTÁR",-4.46,5.385,-16.51,5.08,.863,bt,"#11518b"),Ce(e,"W   •   RAKTÁR",-1.196,5.98,0,4.678,.79,bt/2,"#144889");for(const s of[-1,1])e.box(Xt,2.161,.533,s*1.2,.137,1.63,.159),e.box(Ut,2.164,.659,s*1.2,.173,.294,.191),e.box(Xt,2.176,-.238,s*1.2,1.02,.064,.16);Zo(e,"W",2.165,1.187,-1.2,.972,.473,"#ffbc1c","#2f2420"),e.finish();const r=yt(n,-19.73,1.404,t);return r.box(Ot,0,0,0,.654,.039,1.903),r.finish(!1),r}function dv(n){hv(n),uv(n),bo(n,-38,41,4),bo(n,-10.51,89,1),bo(n,-36,-18,5),bo(n,-7.5,147,1),Ru(n,-11,104,30),Ru(n,-39,51,38),Cu(n,-11,119),Cu(n,-34,6);const t=fv(n),e=yt(n);for(let r=0;r<34;r++){const s=r*2-5;Math.abs(s-fe)<7||(e.box(9602939,-24,.743,s,.213,2.018,1.977),e.box(Ja,-24,1.727,s,.32,.127,2.02),e.box(11249043,-24,.811,s-.98,.329,2.199,.182),r%5===0?Sn(e,-23.204,s,12+Bt()*4,!0):r%3===0&&mi(e,-23.177,s,1.516))}for(let r=0;r<23;r++){const s=r*2.92+27;s<39||s>57&&s<76||r%3===0&&Sn(e,s<58?-25.63:-4.304,s,10+Bt()*6,!0)}const i=zn+.41;for(const r of[-1,1])for(let s=0;s<(r<0?11:5);s++){const o=-18+r*(3.35+s*2.16);e.box(8486e3,o,.88,i,.164,2.32,.215);for(let a=0;a<5;a++)e.box(a===0?9340282:11775384,o+r*1.08,.008+a*.439,i,2.087,.428,.092);e.box(Ja,o+r*1.08,2.022,i,2.16,.084,.233),s>2&&s%3===0&&mi(e,o,i-.94,1.26)}e.box(12233356,-15.384,-.224,90.05,1.66,.137,24.1);for(let r=0;r<12;r++)e.box(10061422,-15.384,-.15,79.1+2*r,1.653,.015,.025);e.box(12430996,-15.384,-.226,114.5,1.66,.136,24.8);for(let r=0;r<26;r++){const s=-12-r*2.75;e.box(Ja,-10.6,.752,s,.121,2.06,.121);for(let o=0;o<6;o++)e.box(5268044,-10.6,.028+o*.326,s-1.375,.023,.021,2.75);r%3===1&&Sn(e,-13.8,s,10+Bt()*4,!0),r%4!==0&&mi(e,-11.33,s,1.1+Bt()*.66)}for(let r=0;r<9;r++){const s=r%2?-16.5:-8.63;Sn(e,s,-82-r*1.61,8.9+Bt()*4.2,!0),mi(e,s*.87,-78-r*1.84,1.26)}e.box(12891541,-3.68,-.256,20,3.12,.137,10);for(let r=0;r<5;r++)e.box(9667954,-3.68,-.186,r*2+15,3.119,.011,.023);for(const r of[1,24,37,56,-16,-39]){const s=ee(r,!0,-3.65);e.cyl(5661540,s.x,3.296,s.z,.073,7.1),e.line(Ot,wt(s.x,6.81,s.z),wt(s.x+1.21,7.44,s.z),.061),e.box(it,s.x+1.45,7.451,s.z,.824,.138,.291),e.box(le,s.x+1.45,7.377,s.z,.671,.074,.205)}for(const r of[-16,5,22,49,55,96,115]){const s=ee(r,!0,-6).x;r<79&&r!==22&&mi(e,s,r,1.092)}return e.finish(),r=>{t.visible=r.door>.85,t.position.z=ee(r.car).z}}function pv(){const n=new ur,t=[],e=qs(n,zs,!0,t),i=1530780,r=1457770,s=16759584;n.box(i,0,2.47,0,3.02,2.32,13.24),n.box(le,0,2.19,0,3.044,.199,13.25),n.box(r,0,1.42,0,3.07,.26,13.2),n.box(Ot,0,3.72,0,3.08,.21,13.37),n.box(it,0,3.883,0,2.48,.17,12.54),n.box(Ut,0,3.998,0,1.85,.19,4.43);for(let a=-10;a<=10;a++)n.box(Ot,0,4.119,a*.208,1.82,.073,.065);const o=[];for(const a of[-1,1]){const c=a*6.641;n.box(s,0,2.54,c,2.989,1.98,.087),n.box(r,0,2.969,c+a*.058,2.756,1.005,.092),n.box(r,0,3.535,c+a*.1,3.07,.094,.28),Ce(n,"V 43",0,2.069,c+a*.052,.939,.354,a>0?0:bt,"#173a60");const l=[];for(const h of[-1,1]){n.box(pn,h*.671,2.97,c+a*.112,1.232,.809,.044),n.line(Ut,wt(h*.253,2.591,c+a*.14),wt(h*.971,3.095,c+a*.14),.022);const u=h*1.521;n.box(r,u,3,a*5.85,.031,1,1.22),n.box(pn,h*1.546,3,a*5.85,.029,.846,1.075),n.box(r,u,2.592,a*4.592,.048,2.036,1),n.box(i,h*1.555,2.569,a*4.592,.042,1.966,.872),n.box(pn,h*1.585,3,a*4.592,.04,.796,.66);for(const f of[-.54,.54])n.cyl(Ot,h*1.59,1.82,a*4.592+f,.024,1.57);for(const f of[.6,.905,1.21])n.box(Ot,1.41*h,f,a*4.592,.249,.068,.82)}for(const[h,u]of[[-1.02,1.983],[1.02,1.983],[0,3.801]]){n.cyl(it,h,u,c+a*.083,.19,.25,"z",12);const f=new mn,d=new be(new hr(.138,12),f);d.position.set(h,u,c+a*.219),d.rotation.y=a>0?0:bt,n.add(d),l.push(f)}o.push(l);for(let h=-3;h<=3;h++){n.box(it,1.527*a,3,h*1.095,.042,.946,.945);for(let u=0;u<7;u++)n.box(Ot,1.564*a,2.613+u*.123,h*1.095,.051,.053,.9)}Ce(n,"V 43",a*1.544,1.815,0,1.17,.423,a*bt/2,"#103e71");for(const h of[-4.81,-3.11,3.11,4.81]){n.cyl(9191720,a*.713,4.122,h,.088,.341);for(let u=0;u<4;u++)n.cyl(6566176,a*.713,4+u*.078,h,.139,.037)}n.box(it,0,4.317,a*3.96,1.872,.094,2.039)}for(const a of[-1,1]){const c=a*.558;for(const l of[-1,1]){const h=wt(c,5.05,3.96+l*1.497);n.line(Be,wt(c,4.367,3.96+l*.443),h,.055),n.line(Be,h,wt(c,5.66,3.96+l*.132),.048),n.cyl(Be,0,5.05,3.96+l*1.497,.056,1.217,"x"),n.line(it,wt(c,4.39,-3.96+l*.309),wt(c,4.48,-3.96-l*1.37),.053)}n.line(Ot,wt(a*.96,5.727,3.96),wt(a*1.2,5.54,3.96),.037)}return n.box(it,0,5.717,3.96,1.984,.1,.29),n.box(Ut,0,4.529,-3.96,1.94,.089,.291),{m:n.finish(),wheels:e,link:t[0],lights(a){o.forEach((c,l)=>c.forEach((h,u)=>h.color.setHex(l===1===a?16774583:u===2?3487289:15868177)))}}}function tl(n,t,e,i,r){const s=yt(n,t,e,i);for(let o=0;o<5;o++)for(let a=0;a<5;a++){const c=(o-2)*.405,l=.196+a*.378;if(r){const h=8.6+(o*3+a*2)%5*.145;s.cyl([9521190,11295018,8470564][(o+a)%3],c,l,0,.202,h,"z",10);for(const u of[-1,1])s.cyl(15251321,c,l,u*h/2,.172,.011,"z",10),s.cyl(13207891,c,l,u*(h/2+.009),.088,.011,"z",10)}else s.box((o+a)%2?14259527:16104307,c,l,0,.393,.361,8.8)}for(const o of[-3.24,3.24])s.box(it,0,.963,o,2.071,1.971,.092),s.box(Ot,0,1.965,o,.481,.06,.174);return s.finish()}function mv(){const n=new ur,t=[],e=[],i=qs(n,ze,!1,t);n.box(9983530,0,1.338,0,2.744,.114,11.22);for(const r of[-1,1]){n.box(tn,0,2.139,r*5.521,2.756,1.621,.171);for(let s=-2;s<=2;s++)n.box(it,s*.574,2.144,r*5.622,.106,1.62,.082);n.box(tn,r*1.378,1.339,0,.09,.328,11.21);for(const s of[-4.15,-2.13,0,2.13,4.15])n.box(tn,r*1.303,2.041,s,.137,2.313,.159),n.box(Xt,r*1.303,3.185,s,.143,.11,.165);Ce(n,"G32",r*1.456,1.29,3.052,1.272,.412,r*bt/2,"#123e35"),Jl(n,r,e)}return{m:n.finish(),wheels:i,link:t[0],handwheels:e,logs:tl(n,0,1.414,0,!0),boards:tl(n,0,1.414,0,!1)}}function gv(n,t){const e=ee(nr),i=yt(n,e.x,0,e.z),r=15693078,s=1209197;i.box(12166533,4,-.233,0,4.53,.248,34);for(const h of[-9,9]){for(const u of[-2.81,6.51]){i.box(10328201,u,.189,h,.79,.712,.849),i.box(s,u,3.447,h,.403,5.815,.458);for(const f of[-1,1])i.line(s,wt(u,5.103,h),wt(u,6.44,h+f*1.74),.114)}i.box(s,1.853,6.62,h,9.8,.374,.488);for(let u=0;u<4;u++)i.box(u%2?Ut:Xt,6.51,.66+u*.241,h,.431,.241,.502);Ce(i,"F   •   FATELEP",1.86,6.585,h+Math.sign(h)*.26,4.86,.764,h<0?bt:0,"#13554c")}for(const h of[-2.81,6.51])i.box(s,h,6.407,0,.509,.359,22.72),i.box(Ot,h,6.636,0,.177,.101,22.65);for(const h of[-3.24,3.24])i.box(it,4.31,.04,h,2.41,.308,.357);for(const h of[-11.88,11.88])tl(i,4.402,-.069,h,!1);Ui(i,5.94,-.09,6.23,!0).rotation.y=bt;const o=yt(i);for(const h of[-.624,.624])o.box(r,1.84,7.084,h,9.868,.71,.339);for(const h of[-2.81,6.51]){o.box(it,h,6.88,0,.54,.36,2.33);for(const u of[-.87,.87])o.cyl(Ot,h,6.865,u,.183,.694,"x")}o.box(r,5.98,5.915,0,1.31,1.96,1.621),o.box(pn,5.95,6.021,0,1.383,1.26,1.682);for(const h of[-.84,.84])o.box(r,5.329,6.041,h,.082,1.28,.079);const a=yt(o);a.box(it,0,7.554,0,1.731,.282,1.958),a.cyl(r,0,7.967,0,.431,1.572,"z");const c=yt(a,0,7.43);for(const h of[-.508,.508])c.cyl(Ut,h,-.5,0,.029,1);const l=yt(a);l.box(r,0,0,0,1.57,.21,6.826);for(const h of[-3.24,3.24])for(let u=0;u<7;u++)l.box(u%2?Xt:Ut,(u-3)*.184,-.17,h,.184,.192,.216);for(const h of[c,l,a,o,i])h.finish();return h=>{const u=h.job==="inbound",f=u?h.millTime:0,d=(b,_)=>{const M=Qt((f-b)/_,0,1);return M*M*(3-2*M)},m=(h.tail-nr)*d(0,1.8)*(1-d(6,3.6));o.position.z=m;const x=d(3.4,2.5),g=d(6,3.6),p=d(9.7,3.3),E=1.414+2.15*x-3.32*p;l.position.y=E+2.26+2.08*(1-d(1.8,1.6)+d(13,2)),c.scale.y=7.43-l.position.y,a.position.x=4.31*g,t.logs.visible=u,t.boards.visible=!u,t.logs.position.set(a.position.x,E,f>0?m+nr-h.tail:0)}}function xv(n){const t=new i_({canvas:n,antialias:!0,powerPreference:"high-performance"}),e=new Ap,i=new bn(41,1,.092,390),r=new gi,s=new gi,o=new jo([[-.124,.985],[.124,.985],[.124,.462],[.365,.462],[0,0],[-.365,.462],[-.124,.462]].map(([I,at])=>new ut(I,at))),a=new Bs(o,{depth:.095,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),c=new mn({color:1256242}),l=new mn({color:16763441}),h=new be(a,c);h.scale.set(1.23,1.11,.85),h.position.y=-.048,s.add(h,new be(a,[l,c]));const u=new be(new Sl(.349,.392,32),l);u.rotation.x=-Math.PI/2,u.position.y=.028,r.add(s,u),e.add(r);const f=window.matchMedia("(prefers-reduced-motion: reduce)");function d(I){r.visible=!!I,I&&(r.position.set(I.x,0,I.z),s.position.y=.474+(f.matches?0:.119*Math.sin(performance.now()*.004)),s.rotation.y=Math.atan2(i.position.x-I.x,i.position.z-I.z))}const m=B_(e,t),x=iv(),g=X_(x.m),p=rv(),E=sv(),b=mv(),_=pv(),M=gv(e,b);e.add(b.m,_.m);const T=G_(e);Pr(E.m,er,"three",3.75);const R=x.hose.clone();R.position.z=ze/2,p.m.add(R),e.add(x.m,p.m,E.m),k_(e);const P=V_(e),w=H_(e),y=tv(e),L=dv(e),B=lv(e),H=()=>{const I=innerWidth,at=innerHeight;t.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(286e4/(I*at)))),t.setSize(I,at,!1),i.aspect=I/at,i.updateProjectionMatrix()};H(),window.addEventListener("resize",H);let j=0,V;function q(I){const at=Fl(I);Pr(x.m,I.s,at,2.93);const mt=Pe(I)?E:p,vt=Pe(I)?p:E,Vt=Ol(I);Pr(mt.m,I.car,Vt,3.75),vt.m.visible=!Zn(I),b.m.visible=Zn(I),_.m.visible=Zn(I),Zn(I)&&(Pr(b.m,I.tail,Xc(I),3.75),ds(b,I.tail,Xc(I)),Pr(_.m,I.electric,"main",4.04),ds(_,I.electric,"main"),_.lights(I.phase==="departure"&&I.timer<21),_.link.rotation.x=xu(I)?-Math.PI/2:0,b.handwheels.forEach(Y=>Y.rotation.x=I.tailBrake?0:7.78),b.link.position.x=I.paired?.14:0),M(I),Pr(vt.m,er,"three",3.75),ds(x,I.s,at),ds(mt,I.car,Vt),ds(vt,er,"three");const $t=V!==I.job||I.elapsed<=0||I.elapsed<j?1:I.elapsed-j;V=I.job,j=I.elapsed;const oe=(Y,tt,St)=>Y+Qi.clamp(tt-Y,-$t*St,$t*St);x.link.rotation.x=oe(x.link.rotation.x,I.coupled?-Math.PI/2:0,5),x.hose.visible=I.coupled,p.tail.rotation.x=oe(p.tail.rotation.x,I.joined||I.paired?-Math.PI/2:0,5),vt.link.position.x=I.joined?.14:0,R.visible=I.joined||I.paired,mt.link.position.x=I.coupled||xu(I)?.14:0,vt.handwheels.forEach(Y=>Y.rotation.x=0),mt.handwheels.forEach(Y=>Y.rotation.x=oe(Y.rotation.x,I.handbrake?0:7.78,14)),p.door.position.z=-3.13*I.door,x.lights(I.battery),g.update(I),y(I),P(I),w(I),L(I),B(I);const re=ii(I)?_.m:I.job==="outbound"&&I.phase==="done"?x.m:(I.phase==="done"||I.phase==="transfer")&&I.job!=="shed"?mt.m:x.m;m(re.position.x,re.position.z)}function $(I,at,mt){x.doors.forEach((vt,Vt)=>{const $t=Vt===0?-1:1,oe=I===$t?at:0,re=Qi.smoothstep(mt*$t,1.08,1.35);x.panes[Vt].position.y=3.201-re*1.14,vt.position.set(-$t*Math.min(1,oe*6)*.157,0,-1.11*oe)})}return{scene:e,renderer:t,camera:i,loco:x.m,car:p.m,tank:E.m,flat:b.m,worker:T,waypoint:d,controls:g,update:q,cabDoor:$}}function _v(n,t,e){const i=n.phase,r=me(n),s=Se(n),o=Pe(n),a=Dl(n),c={arrival:n.timer<19?"Electric freight arriving on 3":n.timer<23?"Detaching B17 and G32":"Wait for the electric to clear",departure:n.timer<19?"Electric approaching on 3":n.timer<23?"Coupling to B17":"Freight departing on 3",fetch:Un(n)?n.paired?"Release G32’s handbrake":"Couple B17 to G32":"Push B17 up to G32",stow:"Leave both wagons on track 3",dispatch:"Call for electric pickup",mill:"Spot G32 under the timber crane",line:"Set I1 for the oil depot",throw:"Setting I1 for L",pump:"Align T21 at pump L",transfer:"Unload T21",cold:"Start the diesel",shutdown:"Shut down the diesel",stage:"Move B17 into track 2",request:n.job==="inbound"?"Receive B17 and G32 on 3":n.job==="outbound"?"Collect B17 and G32":o?"Track 2 → Oil depot L":s?"Shed → Track 2":r?"Warehouse W → Track 3":"Track 2 → Warehouse W",approach:zo(n)?n.coupled?"Release "+a+"’s handbrake":"Couple "+a:"Approach "+a,returnGate:"Protect the crossing",neck:"Request the reversing neck",draw:Gs(n)?"Stop clear of the road":r||n.job==="inbound"?"Pull clear of J3":"Pull clear of the points",setting:o||n.job==="inbound"?"Setting the works lead":r?"Setting track 3":"Setting the warehouse route",shove:"Stop before the crossing",protect:"Securing the crossing",spot:o||n.paired?"Clear the road before I1":"Align B17 at warehouse W",assemble:n.joined?"Secure B17 and detach":Un(n)?"Couple B17 to T21":"Push B17 up to T21",withdraw:o?"Pull clear of the pump":s?"Return to the shed":r?"Pull the diesel clear of J3":"Pull clear of the platform",done:n.job==="inbound"?"G32 at F · B17 at W":n.job==="outbound"?"Electric freight departed":o?"T21 empty at depot L":s?"Diesel secured in the shed":r?"B17 and T21 on track 3":"B17 delivered to warehouse W"},l=i==="spot"&&!o&&!n.paired&&!Ie(n),h=i==="spot"&&(n.heldRoad||Ws(n))&&!Gl(n),u=!Ie(n)&&(i==="shove"||l||h);let f=Vs(n)&&!l?"Reopen the road":c[i];h&&(!Ie(n)||!n.heldRoad)&&(f="Move clear of the works gate");const d=Jr(n);d&&Ie(n)&&(f={openWorks:"Open the works gate",closeWorks:"Close the works gate",openShed:"Open the shed doors",closeShed:"Close the shed doors"}[d]);const m=(T,R,P)=>({objective:f,key:T,hint:R,metres:P});if(n.gateMotion){const T=n.gateMotion>0;f=(T?"Opening ":"Closing ")+(s?"shed doors":"works gate");const R=s?n.shedDoors:n.worksGate;return m("",Math.round(100*(T?R:1-R))+"%")}if(ii(n))return m("KeyC",t.outside?"Cab view":"Watch track 3");if(i==="throw")return m("","Wait for the horizontal bar");if(i==="transfer"){const{time:T,tonnes:R}=Ef(n);return f=T<3?"Connecting the hose":T>=15?"Stowing the hose":"Oil received · "+R.toFixed(1)+" / "+Cl+" t",m("KeyC",t.outside?"Cab view":"Watch the pump")}if(i==="done")return m("KeyO",s?"Shed record":r?"Departure record":"Delivery record");if(t.busy)return m("",t.seated?"Boarding":"Climbing down");if(i==="protect"&&!ri(n)||i==="setting")return m("",i==="protect"?"Wait for crossing green":"Wait for the signal");const x=u?null:Xs(n);if(e!=null&&e.returning&&t.seated)return m("","Flagman boarding");if(e!=null&&e.auto)return m("","Flagman at work");if(e!=null&&e.manual&&!Ln(n))return m("KeyT","Return to driver");if(n.signalling){const T=Math.max(0,Yn(n)-n.s);if(f=i==="fetch"?"Flagman · G32":"Flagman · T21",Un(n)&&Ie(n))return m("KeyE","Step down to couple",0);if(n.flag==="stop"&&!Ie(n))return m("","Stopping",T);const R=jc(n);return R==="stop"?m("Space","Signal stop",T):R==="slow"&&n.flag!=="slow"?m("KeyS","Signal slow",T):n.flag==="stop"?m("KeyW","Signal approach",T):m("",n.flag==="slow"?"Watch the buffer gap":i==="fetch"?"Approaching G32":"Approaching T21",T)}if(!t.seated){if(t.outside)return m("KeyC","Return to first person");const T=t.nextStop(x??"ladder",n);if(T==="path"||T==="bend")return f=T==="bend"?"Follow the curve":r?"Walk to the crossing path":"Walk back across the road",m("KeyQ","Face the path",t.distance(T,n));const R={points:"I1 lever",ladder:"cab ladder",holdRoad:"crossing cabinet",openWorks:"gate handwheel",closeWorks:"gate handwheel",openShed:"shed door chain",closeShed:"shed door chain",reopen:"road release",couple:"coupling",join:i==="fetch"?"G32 coupling":"T21 coupling",splitTail:"G32 coupling",secureTail:"G32 handbrake",releaseTail:"G32 handbrake",release:"handbrake",secure:"handbrake",split:"diesel coupling"};if(!t.near(T,n))return f="Walk to the "+R[T],m("KeyQ","Face "+R[T],t.distance(T,n));const P={points:"Set I1 for L",couple:"Couple "+a+" and connect air",release:"Release handbrake",reopen:"Reopen road traffic",holdRoad:"Stop road traffic",openWorks:"Crank gate open",closeWorks:"Crank gate shut",openShed:"Pull chain to open doors",closeShed:"Pull chain to close doors",secure:"Set handbrake",split:"Uncouple the diesel",join:i==="fetch"?"Couple B17 and G32":"Couple B17 and T21",splitTail:"Uncouple G32",secureTail:"Set G32 handbrake",releaseTail:"Release G32 handbrake",ladder:"Board the shunter"};return m("KeyE",P[T])}if(d&&Ie(n))return m("KeyE","Climb down");if(i==="cold"){if(!n.battery)return m("KeyY","Connect battery");if(n.starter)return m("","Cranking");if(!n.running)return m("KeyY","Start diesel");if(n.air<1)return m("","Building air · "+Math.floor(n.air*100)+"%")}if(i==="shutdown")return n.parked?m("KeyY",n.running?"Stop diesel":"Isolate battery"):m("KeyP","Set engine handbrake");if(n.parked)return m("KeyP","Release engine handbrake");if(n.v===0&&!n.power&&!Ie(n))return m("Space","Set at least 50% brake");if(i==="neck")return m("KeyR","Request the neck");if(i==="dispatch")return m("KeyR","Call electric locomotive");if(i==="request")return m("KeyR",n.job==="inbound"?"Admit inbound freight":r?"Request B17 release":"Radio for track 2");const g=Qn(n)&&jc(n)==="stop",p=Math.abs(n.s-Yn(n)),E=n.v*(Yn(n)-n.s)>0,b=i==="approach"||Qn(n),_=E&&p<=g_(n)+Math.abs(n.v)*.46&&(!b||Math.abs(n.v)*3.6>3);if(!Ie(n)&&(!u&&gu(n)||x||g||_||u&&(p<1||n.s>=Yn(n))))return m(n.brake===1?"":"Space",n.brake===1?"Braking":"Brake to a stop",Math.abs(n.s-Yn(n)));if(x)return m("KeyE","Climb down");if(gu(n)&&i==="draw")return m("KeyR",r?"Request track 3":o||n.job==="inbound"?"Request works lead":"Request route to W");const M=Math.abs(n.s-Yn(n));if(qc(n)!==n.dir)return Ie(n)?m("KeyX",qc(n)===1?"Select reverse":"Select forward",M):m("Space","Stop to change direction",M);if(!n.power&&!n.v)return m("KeyW",n.dir===1?"Reverse slowly":"Apply power",M);if(n.brake===1)return m("","Braking",M);if(Math.abs(n.v)*3.6>Yc(n)+.3&&n.brake<.5)return m("BracketRight","Ease down",M);if(i==="withdraw"&&!r&&!s&&M>16&&n.power===1)return m("","Pull clear",M);if(i==="approach"&&!zo(n)&&M<16)return m("","Close the buffer gap",M);if((i==="stage"||i==="withdraw"&&s)&&M<4)return m("","Watch the buffers",M);if(o&&i==="pump"&&M<4)return m("","Watch the pump",M);if((o||n.paired)&&i==="spot"&&M<3)return m("","Stop clear of the road",M);if(i==="spot"&&M<3)return m("","Watch the door mark",M);if(n.power<3&&M>16&&Math.abs(n.v)*3.6<10&&!n.brake)return m("KeyW","Increase power",M);if(Qn(n)&&M>11&&!t.external){if(!t.rear)return m("KeyF","Look back for flags",M);if(t.stance!==2)return m("LeftWindow","Lean out for flags",M)}return Qn(n)&&M<=11?m("","Watch the buffer gap",M):!t.external&&Math.abs(t.stance)<2&&n.dir===1&&n.coupled?m("KeyC","View leading wagon",M):!t.external&&t.rear!==(n.dir===1)?m("KeyF",t.rear?"Look ahead":"Look back",M):m("",i==="pump"?"Approaching pump L":i==="spot"?"Approaching the platform":i==="withdraw"?"Withdrawing":i==="assemble"?"Approaching T21":i==="fetch"?"Approaching G32":i==="mill"?"Approaching the crane":"Watch the clearance",M)}function vv(n){const t=Se(n),e=t?-100:-60,i=(a,c)=>{const l=ee(a,c);return Zn(n)?{x:114+l.z*1.685,y:99+l.x*(l.x>0?6.35:3.14)}:Pe(n)?{x:95+l.z*1.371,y:105+l.x*(l.x>0?6:2.17)}:{x:t?184+l.z*1.69:145+l.z*2.12,y:94+l.x*(l.x>0?7.8:3)}},r=(a,c)=>{let l="";for(let h=e;h<=c;h++){const{x:u,y:f}=i(h,a);l+=(h===e?"M":"L")+u.toFixed(1)+" "+f.toFixed(1)}return l},s=(a,c,l,h)=>{const{x:u,y:f}=i(a,c),d=i(a-1,c),m=i(a+1,c),x=Math.atan2(m.y-d.y,m.x-d.x)*180/Math.PI;return`<rect fill="${l}" transform="translate(${u} ${f}) rotate(${x})" x="${-h/2}" y="-6" width="${h}" height="12" rx="2"/>`},o=Fl(n);if(Zn(n)){const a=ii(n)||n.phase==="dispatch"||n.job==="outbound"&&n.phase==="done"?"main":o;return`<svg viewBox="0 0 408 165" role="img" aria-label="Through track 3, crossover to the neck and works lead to W and F">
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
    ${s(n.car,Ol(n),"#7e3d21",20)}
    ${s(n.tail,Xc(n),"#c38121",20)}
    ${s(n.electric,"main","#175b9c",24)}
    </svg>`}if(Pe(n)){const a=o==="oil"?Wn+15:o?$e:96;return`<svg viewBox="0 0 408 162" role="img" aria-label="Track 2 to the works lead via J. Stop at W, then set I1 for oil depot L.">
      <path stroke="#bdab8b" stroke-dasharray="5 4" stroke-width="10" d="M188 15V156"/>
      <g stroke="#8d816f" stroke-width="4" fill="none">
        <path d="${r(!1,96)}${r(!0,$e+42)}${r("three",96)}${r("main",96)}${r("oil",Wn+15)}"/>
        <path stroke="#116458" d="${r(o,a)}"/>
      </g>
      <path stroke="#bf8839" stroke-width="5" d="M220 55H253 M358 15H382"/>
      <text x="19" y="88">Neck</text><text x="58" y="124">J3</text><text x="92" y="124">J</text>
      <text x="239" y="109">Track 2</text><text x="239" y="142">Track 3</text>
      <text x="146" y="34">Road</text><text x="228" y="45">W</text><text x="258" y="84">I1</text><text x="333" y="52">L · Oil depot</text>
      ${s(n.s,o,"#bc3725",15)}
      ${s(n.car,o,"#c38121",16)}
      ${s(er,"three","#7e3d21",16)}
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
    ${s(er,"three","#c38121",24)}
  </svg>`}function Mv(n){const t=me(n),e=n.job==="inbound"?[["Radio for the electric freight on track 3",["request","arrival"]],["Couple to the pair and release B17",["approach"]],["Pull both wagons clear of J3 and call for the works",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",n.heldRoad||Ws(n)?["spot"]:[]],["Keep I1 straight. Secure G32 under the crane and split",["mill"]],["Pull B17 back to the warehouse door, secure and detach",n.heldRoad?[]:["spot"]],["Pull the diesel clear of W",["withdraw"]]]:n.job==="outbound"?[["Collect B17 from warehouse W",["request","approach"]],["Push to F, couple G32 and release its handbrake",["fetch"]],["Stop traffic, open the gate and call for the neck",["returnGate","protect","neck"]],["Close the gate, then release traffic",n.heldRoad?["draw"]:[]],["Pull both wagons clear of J3 and call for track 3",n.heldRoad?[]:["draw","setting"]],["Place both wagons between T3 and the road. Secure and detach",["stow"]],["Withdraw the diesel clear of J3",["withdraw"]],["Call for pickup and watch the freight leave",["dispatch","departure"]]]:Pe(n)?[["Request track 2 and couple T21",["request","approach"]],["Draw clear and request the works lead",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Walk to I1 and set the lever for L",["line","throw"]],["Align T21 with the pump, secure and detach",["pump"]],["Pull clear and stop the diesel",["withdraw"]],["Wait for 24 t and the hose to be stowed",["transfer"]]]:Se(n)?[["Open the shed doors with the chain",n.shedDoors<1?["cold"]:[]],["Connect battery, start and charge air",n.shedDoors===1?["cold"]:[]],["Radio for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Move B17 along track 2, secure and detach",["stage"]],["Park the whole diesel inside the shed",["withdraw"]],["Set handbrake, stop and isolate",n.battery?["shutdown"]:[]],["Climb down and close the shed doors",n.battery?[]:["shutdown"]]]:t?[["Request B17 and couple up",["request","approach"]],["Stop traffic, wait for green and open the gate",["returnGate","protect"]],["Call for the neck, cross, close gate and release traffic",["neck"]],["Pull clear of J3",["draw"]],["Request track 3 and push up to T21",["setting","assemble"]],["Join the wagons, secure B17 and split",[]],["Withdraw the diesel past J3",["withdraw"]]]:[["Request permission for track 2",["request"]],["Couple B17 and release its handbrake",["approach"]],["Draw into the neck and request W",["draw","setting"]],["Stop traffic, wait for green and open the gate",["shove","protect"]],["Release traffic and close the gate",["spot"]],["Align the door at W, secure B17 and detach",[]],["Withdraw the diesel from the dock",["withdraw"]]],i=n.phase==="done",r=i?e.length:Zn(n)?e.findIndex(([,c])=>c.includes(n.phase)):n.phase==="assemble"&&Un(n)?5:Gs(n)?2:n.phase==="spot"&&!n.heldRoad&&!n.worksGate?5:e.findIndex(([,c])=>c.includes(n.phase)),s=e.map(([c],l)=>`<div class="entry ${r>l?"done":r===l?"active":""}"><strong>${c}</strong><span>${r>l?"✓":r===l?"Current":""}</span></div>`).join(""),o=n.job==="inbound"?"<strong>Track 3 → F → W</strong><br>G32 · Logs for the timber yard. B17 · Packaging for W.":n.job==="outbound"?"<strong>W → F → Track 3</strong><br>B17 · Six pallets. G32 · Sawn boards. The electric takes both wagons.":Pe(n)?"<strong>Track 2 → Oil depot L</strong><br>T21 · 24 t of vegetable oil · Set I1 locally after W.":Se(n)?"<strong>Engine shed → Track 2 → Shed</strong><br>B17 · Stage the boxcar for collection. Return light.":t?"<strong>Warehouse W → Track 3</strong><br>B17 · 6 outbound pallets · T21 empty<br>The crew has removed the bridge and closed the side door.":"<strong>Gömöri · Track 2</strong><br>B17 · 8 pallets of packaging · Warehouse W",a=n.job==="inbound"?"G32 delivered to F and B17 to W.":n.job==="outbound"?"Electric departed with B17 and G32.":Pe(n)?"Depot L received 24 t. T21 empty, hose stowed.":Se(n)?"B17 secured on track 2. Diesel shut down and shed closed.":t?"B17 and empty T21 coupled on track 3.":"Warehouse crew accepted B17.";return"<p>"+o+"</p>"+vv(n)+s+(i?`<p>${a} <b>${Math.floor(n.elapsed/60)} min ${Math.floor(n.elapsed%60)} s</b></p><p>Hard contacts or overruns · ${n.impacts}${n.impacts?` · Highest speed ${n.worst.toFixed(1)} km/h`:""}<br>Penalty · ${n.penalty} points &nbsp; <b>Score ${Math.max(0,100-n.penalty)}/100</b></p>`:Zn(n)?"<p>Red diesel · Blue electric · Brown B17 · Gold G32</p>":"<p>Red marks the diesel, brown B17 and gold T21. The green line shows the current route.</p>")}const yv=[["Board or work within reach","E"],["Cabinet, gate wheel or shed chain on foot","E"],["Face or inspect the next task","Q"],["Radio","R"],["Power up / down","W / S"],["Brake ±20%","[ less / ] more"],["Full brake","Space"],["Engine handbrake","P"],["Battery / diesel in shed","Y"],["Crew role / assign wagon work","T / K"],["Flag approach / slow / stop","W / S / Space"],["Look at driver / buffers on the step","F"],["Yard rulebook","L"],["Change direction at rest","X"],["Walk / walk faster","W A S D / Shift"],["Look around","Drag or arrows"],["Step to a side window","A / D"],["Lean out","Hold or tap twice"],["Return to the desk","Z"],["Points / crossing nose / cab","V"],["Buffer view / change end","I / F"],["Front / rear window","F"],["Cab / outside view","C"],["Zoom outside","Scroll"],["Climb down","G"],["Horn / sound","B / M"],["Jobs / order / pause","J / O / Esc"]].map(([n,t])=>'<div class="entry"><span>'+n+"</span><strong>"+t+"</strong></div>").join("")+"<p>A and D follow the view. In buffer view, F changes ends. With a wagon coupled, the rear view follows its far end.</p><p>Tap W to release the brake and add power. Speeds are advisory. Use notch 1 to creep. Brake early and touch buffers at 3 km/h or less.</p><p>Drag the black power handle or the red brake, click the silver reverser, or use the on-screen buttons.</p>";class bv{constructor(){Yt(this,"muted",!1);Yt(this,"audio");Yt(this,"bus");Yt(this,"motor");Yt(this,"tremolo");Yt(this,"gain")}start(){if(this.muted||!window.AudioContext)return;if(this.audio){this.audio.state==="suspended"&&this.audio.resume();return}const t=this.audio=new AudioContext,e=this.bus=t.createGain();e.gain.value=.3,e.connect(t.destination);const i=this.gain=t.createGain();i.gain.value=0,i.connect(e);const r=this.motor=t.createOscillator();r.setPeriodicWave(t.createPeriodicWave(new Float32Array(11),new Float32Array([0,.35,.81,.23,.21,.15,.23,0,.08,0,.04]))),r.frequency.value=31,r.connect(i),r.start();const s=t.createOscillator(),o=t.createGain();s.frequency.value=8.75,o.gain.value=.03,s.connect(o).connect(i.gain),this.tremolo=o,s.start()}update(t,e){const i=this.audio;if(!i)return;const r=i.currentTime;this.bus.gain.setTargetAtTime(e||this.muted?0:.3,r,.04),this.tremolo.gain.setTargetAtTime(t.running||t.starter?.03:0,r,.04),this.motor.frequency.setTargetAtTime(t.starter?12+(1.7-t.starter)*6:31+t.power*5+Math.abs(t.v),r,.31),this.gain.gain.setTargetAtTime(t.running?.09+t.power*.014:t.starter?.106:0,r,.28)}tone(t,e=.085,i=.2){const r=this.audio;if(!r||this.muted)return;const s=r.createOscillator(),o=r.createGain(),a=r.currentTime;s.type="triangle",s.frequency.value=t,o.gain.value=0,o.gain.linearRampToValueAtTime(i,a+.012),o.gain.setValueAtTime(i*.81,a+e*.63),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o).connect(this.bus),s.start(),s.stop(a+e)}}const Ht=n=>document.getElementById(n),De=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Mi=Ht("game"),$l=Ht("loading");function Sv(){try{return xv(Mi)}catch(n){throw $l.textContent="The yard needs WebGL 2. Check hardware acceleration and reload.",n}}const Ne=Sv(),Te=new bv,U=$o();Ne.update(U);const Xo=()=>new A_(Ne.camera,Ne.loco,Pe(U)?Ne.tank:Ne.car,Zn(U)?Ne.flat:Pe(U)?Ne.car:Ne.tank,U);let Tt=Xo(),de=new Uf(Xo(),U);const Tn=()=>de.view(Tt,U),Zl=()=>_v(U,Tn(),de),Nn=new Set,We=Ht("panel"),Qo=Ht("action"),$a=Ht("primary"),fi=Ht("secondary");let ta=0,Ql=0,No=0,el=performance.now();function Le(n,t=2.4){De(Ht("notice"),n),ta=t}const Fo={delivery:{num:"07",name:"Deliver B17",desc:"Track 2 → Warehouse W · 8 pallets",next:"collection"},collection:{num:"08",name:"Collect B17",desc:"Warehouse W → Track 3 · Couple to T21",next:"shed"},shed:{num:"09",name:"Shunt from the shed",desc:"Cold start · Stage B17 on track 2 · Shut down",next:"oil"},oil:{num:"10",name:"Deliver T21",desc:"Track 2 → Oil depot L · 24 t of vegetable oil",next:"inbound"},inbound:{num:"11",name:"Receive a freight",desc:"Track 3 → Timber yard F and warehouse W · G32 and B17",next:"outbound"},outbound:{num:"12",name:"Make up the return freight",desc:"W and F → Track 3 · Electric pickup"}},Di=n=>Fo[n].num,nl=n=>"industry/order-"+Di(n)+"/v1",zf="industry/last-order";function dn(){try{localStorage.setItem(zf,U.job),U.phase==="done"||U.phase==="request"&&!Se(U)||U.phase==="cold"&&!Tt.seated&&!U.battery&&U.elapsed===0?localStorage.removeItem(nl(U.job)):localStorage.setItem(nl(U.job),JSON.stringify({sim:U,crew:de.save(),seated:Tt.seated,position:Tt.pos.toArray(),yaw:Tt.yaw,pitch:Tt.pitch,stance:Tt.stance}))}catch{}Ql=U.elapsed}function Hf(n){try{const t=localStorage.getItem(nl(n));if(!t)return;const e=JSON.parse(t),i=u_(n,e.sim);return i.job!==n||!Object.keys($o()).every(r=>typeof i[r]==typeof U[r])||!["arrival","mill","fetch","stow","dispatch","departure","line","throw","pump","transfer","cold","request","stage","shutdown","approach","draw","returnGate","neck","setting","shove","protect","spot","assemble","withdraw"].includes(i.phase)||!Array.isArray(i.traffic)||i.traffic.length!==3||!i.traffic.every(Number.isFinite)?void 0:{...e,sim:i}}catch{return}}function vs(n,t=!0){ir();const e=t?Hf(n):void 0;Object.assign(U,$o(n),e==null?void 0:e.sim),No=ta=0,Ql=U.elapsed,Ne.update(U),Tt=Xo(),de=new Uf(Xo(),U),de.restore(e==null?void 0:e.crew),document.title="Industry · Order "+Di(n),De(Ht("wagonCode"),Zn(U)?"B17 + G32":Dl(U)),De(Ht("orderNumber"),"Order "+Di(n)),e&&(e.seated||!Ie(U)?Tt.board(U,!0):(Tt.pos.copy(Tt.destination("ladder",U)),Array.isArray(e.position)&&e.position.length===3&&e.position.every(Number.isFinite)&&Tt.pos.fromArray(e.position),Tt.fov=65),Number.isFinite(e.yaw)&&Number.isFinite(e.pitch)&&(Tt.yaw=e.yaw,Tt.pitch=e.pitch,Tt.seated&&[-2,-1,0,1,2].includes(e.stance)&&(Tt.stance=e.stance))),Tn().update(0,U,Nn),Ne.worker(U,de,Tn().external,Tt),Ne.cabDoor(Tt.side(U),Tt.doorOpen,U.signalling||de.manual&&Bi(U)?2:Tt.headX),dn(),e&&(Ne.renderer.render(Ne.scene,Ne.camera),Vf(),yn("saved"))}function Ev(){let n="delivery";try{const t=localStorage.getItem(zf);(t==="collection"||t==="shed"||t==="oil"||t==="inbound"||t==="outbound")&&(n=t)}catch{}vs(n)}function ir(){We.close(),Nn.clear(),el=performance.now(),Te.update(U,!1)}function yn(n){const t=U.phase==="done",e=me(U),i="Order "+Di(U.job),r={rules:"Yard rulebook",order:t?Se(U)?"Shed record":e?"Departure record":"Delivery record":"Shunting order "+Di(U.job),controls:"Controls",pause:"Paused",restart:"Restart order "+Di(U.job)+"?",saved:"Saved shift",jobs:"Shunting jobs"};De(Ht("heading"),r[n]);const s=Ht("content"),o=n==="jobs";if(We.classList.toggle("rules",n==="rules"),n==="rules"){s.replaceChildren();const c=document.createElement("a");c.href=location.pathname.endsWith("/play/")||location.pathname.endsWith("/play/index.html")?"../yard-rulebook.pdf":"https://lukacslacko.github.io/industry/yard-rulebook.pdf",c.target="_blank",c.rel="noopener",c.textContent="Illustrated rulebook (PDF)",s.append(c);for(const l of P_.trim().split(/\n\n+/).slice(1)){const h=l.startsWith("## "),u=document.createElement(h?"h2":"p"),f=l.startsWith("Red above")?"red":l.startsWith("Vertical white")?"rail":l.startsWith("One yellow flag")?"flag":"";if(f){const d=document.createElement("span");d.className="swatch "+f,u.append(d)}u.append(l.replace(/^## /,"")),s.append(u)}}else if(o){s.innerHTML="";for(const c of Object.keys(Fo)){const l=document.createElement("button");l.className="choice";const h=c===U.job,u=h?t?"Complete":"Current":Hf(c)?"Resume":"Start",{name:f,desc:d}=Fo[c];l.innerHTML=`<strong>${Di(c)} · ${f}</strong><b>${u}</b><span>${d}</span>`,l.onclick=()=>h?ir():vs(c),s.append(l)}}else s.innerHTML=n==="controls"?yv:n==="pause"?"<p>"+i+" · "+Zl().objective+"</p>":n==="restart"?"<p>This clears your progress on "+i+".</p>":Mv(U);const a=t&&n==="order"?Fo[U.job].next:void 0;De($a,n==="restart"?"Restart":n==="controls"||n==="rules"||o?"Close":a?a==="collection"?"Collect B17":"Start order "+Di(a):t?"Return to yard":"Resume"),$a.onclick=n==="restart"?()=>vs(U.job,!1):a?()=>vs(a):ir,fi.hidden=!1,n==="rules"||n==="controls"?(De(fi,n==="rules"?"Controls":"Rulebook"),fi.onclick=()=>yn(n==="rules"?"controls":"rules")):n==="restart"?(De(fi,"Cancel"),fi.onclick=ir):n==="pause"||n==="saved"||o||t?(De(fi,"Restart order"),fi.onclick=t?()=>vs(U.job,!1):()=>yn("restart")):(De(fi,n==="order"?"Controls":i),fi.onclick=()=>yn(n==="order"?"controls":"order")),Nn.clear(),dn(),Te.update(U,!0),Ht("tooltip").hidden=!0,We.open||We.showModal(),We.scrollTop=0,$a.focus({preventScroll:!0})}We.oncancel=n=>{n.preventDefault(),ir()};We.onclick=n=>{n.target===We&&!We.matches(":hover")&&ir()};function il(n){if(de.returning&&n)return Le("Wait for the flagman to board.");Xl(U,n)?Te.tone(122,.053,.09):Le(U.parked?"Release the engine handbrake first.":U.phase==="request"?"Call by radio first.":U.handbrake&&U.coupled?"Release "+Dl(U)+"’s handbrake first.":"Wait for the route.")}function ea(n){if(Te.start(),We.open){n==="KeyL"&&!We.classList.contains("rules")?yn("rules"):n==="KeyJ"&&Ht("heading").textContent!=="Shunting jobs"?yn("jobs"):["Escape","KeyO","KeyH","KeyJ","KeyL"].includes(n)&&ir();return}if(n==="KeyM"){Te.muted=!Te.muted,Te.muted||Te.start(),Ht("wave").setAttribute("d",Te.muted?"M16 9l6 6m0-6-6 6":"M16 9q3 3 0 6m3-9q6 6 0 12");return}if(n==="Escape")return yn("pause");if(n==="KeyL")return yn("rules");if(n==="KeyH")return yn("controls");if(n==="KeyO")return yn("order");if(Tn().busy)return;if(n==="KeyC")return Tn().toggle();if(n==="KeyJ")return yn("jobs");if(U.phase==="done"||U.phase==="transfer"||U.phase==="throw"||ii(U))return;const t=Xs(U);if(de.available(U,Tt.seated)&&(n==="KeyT"||n==="KeyK")){(n==="KeyT"?de.swap(U):de.assign(U))?(Nn.clear(),dn()):Le("Crew change unavailable.");return}if(U.signalling){if(n==="KeyF")return de.person.watchDriver();if(n==="KeyE"&&de.stepDown(U)){dn();return}["Space","KeyW","KeyS"].includes(n)&&(Pf(U,n==="Space"?"stop":n==="KeyS"?"slow":"approach")?Te.tone(488,.13):Le("Wait for the driver to stop."));return}if(!(de.auto&&!["KeyV","KeyI","KeyF","KeyA","KeyD","KeyZ","LeftWindow","RightWindow"].includes(n))){if(!Tt.seated||de.manual){const e=Tn();if(de.manual&&!Ln(U))return;const i=e.nextStop(t??"ladder",U);if(n==="KeyQ")return e.face(i,U);if(n!=="KeyE")return;if(e.outside)return e.toggle();if(U.gateMotion||i==="path"||i==="bend")return;if(U.phase==="protect"&&!ri(U))return Le("Wait for crossing green.");if(!e.near(i,U))return Le("Walk closer. Q faces the marker.");if(!t){e.board(U),dn();return}e.operate(U)&&(t==="reopen"&&Le("Road traffic released."),U.gateMotion&&e.face(t,U),Te.tone(184,.18),Te.tone(77,.32),dn());return}switch(n){case"KeyP":x_(U)?(Te.tone(110),dn()):Le(Ie(U)?"Check diesel and air pressure.":"Brake to a stop first.");return;case"BatterySwitch":case"EngineSwitch":if(!Se(U)||!["cold","shutdown"].includes(U.phase))return Le("Use the shed for start and shutdown.");if(n==="BatterySwitch"!=(U.phase==="cold"?!U.battery:!U.running))return Le(U.phase==="cold"?U.battery?"Use the starter.":"Connect the battery first.":U.running?"Stop the diesel first.":"Isolate the battery.");case"KeyY":__(U)?(Te.tone(176),dn()):U.phase==="shutdown"&&!U.parked&&Le("Set the engine handbrake first.");return;case"BracketLeft":case"BracketRight":Oi(U,Math.round(U.brake*100+(n==="BracketRight"?20:-20))/100),Te.tone(93,.069);return;case"KeyI":return Tt.toggleBuffers();case"KeyV":return Tt.togglePoints();case"KeyA":case"KeyD":return Tt.shift(Tt.viewSide(n==="KeyA"?-1:1),Nn.has("ShiftLeft")||Nn.has("ShiftRight"));case"KeyZ":return Tt.shift(0);case"LeftWindow":return Tt.shift(Tt.viewSide(-1),!0);case"RightWindow":return Tt.shift(Tt.viewSide(1),!0);case"KeyG":case"KeyE":if(!Ie(U))return Le("Stop and set the brake to climb down.");if(U.phase==="setting")return Le("Wait for the signal.");if(!Tt.canLeave(U))return Le("Move the cab clear of the crossing.");Tt.leave(U),dn();return;case"KeyW":il(U.power+1);return;case"KeyS":il(U.power-1);return;case"Space":Oi(U),Te.tone(82,.15);return;case"KeyX":Cf(U)?Te.tone(146):Le(Ie(U)?"Movement locked. Check the order.":"Stop and brake before reversing.");return;case"KeyF":return Tt.turn();case"KeyB":Te.tone(392,.74,.33),Te.tone(311,.75,.32);return;case"KeyR":p_(U)?(Te.tone(774,.14),Le(ii(U)?"Track 3 reserved for the electric. C for a lineside view.":U.phase==="approach"?me(U)?"B17 released. Check the rear window.":Tt.rear?"Track 2 clear.":"Track 2 clear. Press F to look back.":U.phase==="draw"?"Reversing neck clear.":"Setting points. Wait for the signal."),dn()):Le("Stop clear of the points before calling.");return}}}for(const n of document.querySelectorAll("[data-key]"))n.onclick=()=>ea(n.dataset.key);Qo.onclick=()=>ea(Zl().key);window.addEventListener("keydown",n=>{n.altKey||n.ctrlKey||n.metaKey||!/^(Key[WASDEGRCOHXFBMJZQVPIYTCLK]|BracketLeft|BracketRight|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight|Space|Escape)$/.test(n.code)||We.open&&!["KeyO","Escape","KeyH","KeyJ","KeyL"].includes(n.code)||(n.preventDefault(),!n.repeat&&(Nn.add(n.code),ea(n.code)))});window.addEventListener("keyup",n=>Nn.delete(n.code));window.addEventListener("blur",()=>{Nn.clear(),!We.open&&(U.power||U.v)&&yn("pause")});document.addEventListener("visibilitychange",()=>{document.hidden&&!We.open&&U.phase!=="request"&&U.phase!=="done"&&yn("pause")});window.addEventListener("pagehide",dn);const Pu=new M0,Lu=new ut,tr=Ht("tooltip");function Gf(n){if(!Tt.seated||de.occupied||U.signalling||Tt.busy||Tt.external||Math.abs(Tt.headX)>1.29||We.open)return;Lu.set(2*n.clientX/innerWidth-1,1-2*n.clientY/innerHeight),Pu.setFromCamera(Lu,Ne.camera);const t=Pu.intersectObjects(Ne.controls.targets,!1)[0];return t&&Ne.controls.keys.get(t.object)}let Re;Mi.onpointerdown=n=>{Re||n.button!==0||We.open||(Te.start(),Mi.setPointerCapture(n.pointerId),Re={id:n.pointerId,x:n.clientX,y:n.clientY,start:n.clientY,control:Gf(n),notch:U.power,brake:U.brake,moved:!1},tr.hidden=!0)};Mi.onpointermove=n=>{if(!Re){const i=Gf(n);Mi.style.cursor=i?"pointer":"grab",tr.hidden=!i,i&&(De(tr,i+(i==="Power"||i==="Brake"?" · Drag":"")),tr.style.left=Math.min(innerWidth-130,n.clientX)+"px",tr.style.top=Math.min(innerHeight-52,n.clientY)+"px");return}if(n.pointerId!==Re.id||We.open)return;const t=n.clientY-Re.start,e=Math.max(13,innerHeight*.027);if(Re.control){if(Re.moved||(Re.moved=Math.abs(t)>4),Re.moved&&Re.control==="Power"){const i=Qt(Re.notch-Math.round(t/e),0,5);U.power!==i&&il(i)}Re.moved&&Re.control==="Brake"&&Oi(U,Re.brake+t/(4*e))}else Tn().drag(n.clientX-Re.x,n.clientY-Re.y);Re.x=n.clientX,Re.y=n.clientY};Mi.onpointerup=n=>{if((Re==null?void 0:Re.id)!==n.pointerId)return;const{control:t,moved:e}=Re;Re=void 0,!e&&t&&!We.open&&ea({Power:"KeyW",Brake:"Space",Reverser:"KeyX",Radio:"KeyR",Horn:"KeyB",Order:"KeyO",Handbrake:"KeyP",Battery:"BatterySwitch",Diesel:"EngineSwitch"}[t])};Mi.onlostpointercapture=()=>{Re=void 0};Mi.onpointerleave=()=>{tr.hidden=!0};Mi.onwheel=n=>{Tn().outside&&(Tn().zoom=Qt(Tn().zoom+n.deltaY*.0012,.51,2.42))};const wv=Qo.querySelector("b"),Du=Qo.querySelector("kbd"),rl=Ht("forward");rl.onpointerdown=n=>{rl.setPointerCapture(n.pointerId),Nn.add("KeyW")};rl.onlostpointercapture=()=>Nn.delete("KeyW");const Tv=Ht("turn");function Vf(){const{objective:n,key:t,hint:e,metres:i}=Zl(),r=U.phase==="done",s=Tn(),o=Tt.seated&&!Tt.busy&&!r&&!de.manual&&U.phase!=="transfer"&&!ii(U),a=o&&!U.signalling,c=(!Tt.seated||de.manual)&&!s.busy&&!s.outside&&!r&&!U.gateMotion&&!(U.phase==="protect"&&!ri(U));Ht("crew").hidden=!(!s.busy&&!r&&de.available(U,Tt.seated)&&!de.auto),Ht("assign").hidden=!Ln(U),De(Ht("swap"),de.manual||U.signalling?"T · Driver":"T · Flagman");const l=Ht("aspect");if(l.hidden=!Bi(U)||de.deployed,!l.hidden){const d=ql(U);l.dataset.flag!==d&&(l.dataset.flag=d),De(l.querySelector("span"),R_[d])}Ht("flags").hidden=!U.signalling||Un(U),Ht("park").setAttribute("aria-pressed",String(U.parked)),Ht("buffers").setAttribute("aria-pressed",String(Tt.buffers)),De(Ht("buffers"),Tt.buffers?"Cab":"Buffers"),De(Ht("objective"),n);const h=Ht("crossing");if(h.hidden=!(U.heldRoad||U.phase==="returnGate"||U.phase==="shove"||Ws(U)),!h.hidden){const d=ri(U);h.classList.toggle("clear",d);const m=U.gateMotion?U.gateMotion>0?"opening":"closing":U.worksGate?"open":"closed";De(h,(d?"Crossing green":U.heldRoad?"Red · Road clearing":"Red · Road open")+" · Gate "+m)}Ht("distance").hidden=i===void 0,i!==void 0&&De(Ht("distance"),i.toFixed(i<10?1:0)+" m"),Ht("drive").hidden=!a||de.auto||["cold","shutdown"].includes(U.phase),Ht("instruments").hidden=!o,Ht("look").hidden=!a&&!U.signalling,Ht("windows").hidden=!a||Tt.external,Ht("groundhelp").hidden=Ht("walk").hidden=!c;const u=Xs(U);Ht("inspect").hidden=de.auto||!c||!u||!s.near(u,U);const f=s.nextStop(u??"ladder",U);if(Ne.waypoint(c&&U.phase!=="throw"&&!de.auto&&(!de.manual||Ln(U))&&!s.near(f,U)?s.destination(f,U):void 0),Ht("notice").hidden=ta<=0||Tt.busy,(!a||Tt.external||Math.abs(Tt.headX)>1.29)&&(tr.hidden=!0),o){De(Ht("amount"),Math.round(100*U.brake)+"%"),Ht("points").setAttribute("aria-pressed",String(Tt.points)),De(Ht("points"),Tt.crossing?"Cab":Tt.points?"Frog":Ul(U)?"Points I1":gs(U)?"Points J3":"Points J");for(const[d,m]of["left","desk","right"].entries())Ht(m).setAttribute("aria-pressed",String(Math.sign(Tt.stance)===Tt.viewSide(d-1)));De(Ht("speed"),(Math.abs(U.v)*3.6).toFixed(1)),De(Ht("limit"),"Guide "+Number(Yc(U).toFixed(1))+" km/h"),Ht("speed").classList.toggle("above",Math.abs(U.v)*3.6>Yc(U)+.05),De(Ht("direction"),U.parked?"PARK":U.dir===1?"REV":"FWD"),Ht("power").style.width=U.power*20+"%",Ht("brake").style.width=Math.round(100*U.pressure)+"%",Ht("leave").hidden=!Tt.canLeave(U)||de.auto,De(Tv,U.signalling?s.rear?"Look at driver":"Look at buffers":Tt.rear?"Look ahead":"Look back")}Qo.disabled=!t,Du.hidden=!t,De(wv,e),De(Du,t==="BracketRight"?"]":t==="LeftWindow"?"A ×2":t.replace("Key",""))}function Wf(n){const t=Qt((n-el)/1e3,0,.16);if(el=n,!We.open){No+=t;const e=U.phase,i=U.holds,r=U.penalty;for(;No>=fn;)b_(U),de.update(U,fn)&&(Te.tone(184,.16),dn()),No-=fn;e!==U.phase&&((U.phase==="transfer"||U.phase==="done")&&(Tt.points=Tt.crossing=Tt.buffers=!1),U.phase==="done"&&(!Se(U)&&!Pe(U)&&U.job!=="outbound"&&Le("C · "+(me(U)?"View departure pair":"View unloading"),7),Te.tone(780,.21)),U.phase==="approach"&&U.job==="inbound"&&Le("Electric clear. Collect both wagons on track 3."),(U.phase==="shove"||U.phase==="assemble"||U.phase==="stow")&&(Le((me(U)?"Track 3":Pe(U)||U.job==="inbound"?"Works lead":"Route W")+" set. Check the signal."),Te.tone(780,.18)),U.phase==="pump"&&Le("I1 set for L. Horizontal bar."),e==="protect"&&(U.phase==="spot"||U.phase==="neck")&&Le("Gate open. Return to the cab."),dn()),r!==U.penalty?(Te.tone(54,.35,.58),Le((i===U.holds?"Hard buffer contact":"Movement limit exceeded")+" · −"+(U.penalty-r)+" points",4)):i!==U.holds&&Le("Movement limit reached. Brake applied."),U.phase!=="request"&&U.phase!=="done"&&U.elapsed-Ql>1&&dn(),ta-=t,Te.update(U,!1),Ne.update(U),Tn().update(t,U,Nn),Ne.worker(U,de,Tn().external,Tt),Ne.cabDoor(Tt.side(U),Tt.doorOpen,U.signalling||de.manual&&Bi(U)?2:Tt.headX),Vf(),Ne.renderer.render(Ne.scene,Ne.camera),$l.hidden=!0,Ht("hud").hidden=!1}requestAnimationFrame(Wf)}Ev();We.open&&($l.hidden=!0,Ht("hud").hidden=!1);requestAnimationFrame(Wf);
