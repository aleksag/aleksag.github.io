(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var cr=1e3,ts=1001,Sc=1002,Cc=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,ee=1027,E=1028,D=1029,te=1030,O=1031,ne=1033,re=33776,k=33777,A=33778,ie=33779,ae=35840,oe=35841,j=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,lt=2300,ut=2301,dt=2302,ft=2303,M=2400,pt=2401,mt=2402,ht=3200,gt=`srgb`,N=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,xt=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function en(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function P(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in wt||(wt[t]=!0,en(...e))}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:en(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new I,hn=new pn,gn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_n.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_n.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_n.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_n=new gn,vn=new gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yn=new gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bn=function(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:vn,fromXYZ:yn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),e}();function xn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cn,wn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cn===void 0&&(Cn=Ct(`canvas`)),Cn.width=e.width,Cn.height=e.height;let t=Cn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xn(t[e]/255)*255):t[e]=xn(t[e]);return{data:t,width:e.width,height:e.height}}return en(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tn=0,En=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(er(r[t].image)):e.push(er(r[t]))}else e=er(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function er(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(en(`Texture: Unable to serialize Texture.`),{})}var tr=0,nr=new I,rr=class e extends rn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ts,i=ts,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.name=``,this.source=new En(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){en(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x-=Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y-=Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rr.DEFAULT_IMAGE=null,rr.DEFAULT_MAPPING=300,rr.DEFAULT_ANISOTROPY=1;var ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ln(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ar=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ir(0,0,e,t),this.scissorTest=!1,this.viewport=new ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new En(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},or=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cc,this.minFilter=Cc,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends rr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Cc,this.minFilter=Cc,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ur.setFromMatrixColumn(e,0).length(),i=1/ur.setFromMatrixColumn(e,1).length(),a=1/ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fr,e,pr)}lookAt(e,t,n){let r=this.elements;return gr.subVectors(e,t),gr.lengthSq()===0&&(gr.z=1),gr.normalize(),mr.crossVectors(n,gr),mr.lengthSq()===0&&(Math.abs(n.z)===1?gr.x+=1e-4:gr.z+=1e-4,gr.normalize(),mr.crossVectors(n,gr)),mr.normalize(),hr.crossVectors(gr,mr),r[0]=mr.x,r[4]=hr.x,r[8]=gr.x,r[1]=mr.y,r[5]=hr.y,r[9]=gr.y,r[2]=mr.z,r[6]=hr.z,r[10]=gr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],ee=r[5],E=r[9],D=r[13],te=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],A=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*te+c*k,i[4]=a*S+o*ee+s*O+c*A,i[8]=a*C+o*E+s*ne+c*ie,i[12]=a*w+o*D+s*re+c*ae,i[1]=l*x+u*T+d*te+f*k,i[5]=l*S+u*ee+d*O+f*A,i[9]=l*C+u*E+d*ne+f*ie,i[13]=l*w+u*D+d*re+f*ae,i[2]=p*x+m*T+h*te+g*k,i[6]=p*S+m*ee+h*O+g*A,i[10]=p*C+m*E+h*ne+g*ie,i[14]=p*w+m*D+h*re+g*ae,i[3]=_*x+v*T+y*te+b*k,i[7]=_*S+v*ee+y*O+b*A,i[11]=_*C+v*E+y*ne+b*ie,i[15]=_*w+v*D+y*re+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,ee=u*h-d*m,E=u*g-f*m,D=d*g-f*h,te=_*D-v*E+y*ee+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*D-s*E+c*ee)*O,e[1]=(r*E-n*D-i*ee)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*D-c*w)*O,e[5]=(t*D-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*E-o*T+c*C)*O,e[9]=(n*T-t*E-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*ee-s*C)*O,e[13]=(t*ee-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ur.set(r[0],r[1],r[2]).length(),o=ur.set(r[4],r[5],r[6]).length(),s=ur.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dr.copy(this);let c=1/a,l=1/o,u=1/s;return dr.elements[0]*=c,dr.elements[1]*=c,dr.elements[2]*=c,dr.elements[4]*=l,dr.elements[5]*=l,dr.elements[6]*=l,dr.elements[8]*=u,dr.elements[9]*=u,dr.elements[10]*=u,t.setFromRotationMatrix(dr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ur=new I,dr=new lr,fr=new I(0,0,0),pr=new I(1,1,1),mr=new I,hr=new I,gr=new I,_r=new lr,vr=new pn,yr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:en(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _r.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_r,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vr.setFromEuler(this),this.setFromQuaternion(vr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yr.DEFAULT_ORDER=`XYZ`;var br=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xr=0,Sr=new I,Cr=new pn,wr=new lr,Tr=new I,Er=new I,ei=new I,ti=new pn,ni=new I(1,0,0),ri=new I(0,1,0),ii=new I(0,0,1),ai={type:`added`},oi={type:`removed`},si={type:`childadded`,child:null},ci={type:`childremoved`,child:null},li=!0,ui=!0,di=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new yr,r=new pn,i=new I(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lr},normalMatrix:{value:new gn}}),this.matrix=new lr,this.matrixWorld=new lr,this.matrixAutoUpdate=li,this.matrixWorldAutoUpdate=ui,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(ni,e)}rotateY(e){return this.rotateOnAxis(ri,e)}rotateZ(e){return this.rotateOnAxis(ii,e)}translateOnAxis(e,t){return Sr.copy(e).applyQuaternion(this.quaternion),this.position.add(Sr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ni,e)}translateY(e){return this.translateOnAxis(ri,e)}translateZ(e){return this.translateOnAxis(ii,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(Er,Tr,this.up):wr.lookAt(Tr,Er,this.up),this.quaternion.setFromRotationMatrix(wr),r&&(wr.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(wr),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?P(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null):P(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wr.multiply(e.parent.matrixWorld)),e.applyMatrix4(wr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,ei),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ti,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),li=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ui=e}};di.DEFAULT_UP=new I(0,1,0);var fi=class extends di{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pi={type:`move`},mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gi={h:0,s:0,l:0},_i={h:0,s:0,l:0};function vi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vi(i,r,e+1/3),this.g=vi(i,r,e),this.b=vi(i,r,e-1/3)}return bn.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(t){t!==void 0&&parseFloat(t)<1&&en(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:en(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);en(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=hi[e.toLowerCase()];return n===void 0?en(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return bn.workingToColorSpace(yi.copy(this),e),Math.round(ln(yi.r*255,0,255))*65536+Math.round(ln(yi.g*255,0,255))*256+Math.round(ln(yi.b*255,0,255))}getHexString(e=gt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bn.workingColorSpace){bn.workingToColorSpace(yi.copy(this),t);let n=yi.r,r=yi.g,i=yi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bn.workingColorSpace){return bn.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=gt){bn.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,r=yi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(_i),gi.s===0&&(gi.h=_i.h),_i.s===0&&(_i.h=gi.h);let n=un(gi.h,_i.h,t),r=un(gi.s,_i.s,t),i=un(gi.l,_i.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new L;L.NAMES=hi;var bi=class extends di{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yr,this.environmentIntensity=1,this.environmentRotation=new yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new I,Si=new I,Ci=new I,wi=new I,Ti=new I,Ei=new I,ea=new I,ta=new I,na=new I,ra=new I,ia=new ir,aa=new ir,oa=new ir,sa=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xi.subVectors(e,t),r.cross(xi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xi.subVectors(r,t),Si.subVectors(n,t),Ci.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(Si),s=xi.dot(Ci),c=Si.dot(Si),l=Si.dot(Ci),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wi)!==null&&wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wi.x),s.addScaledVector(a,wi.y),s.addScaledVector(o,wi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ia.setScalar(0),aa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,n),oa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,i.x),a.addScaledVector(aa,i.y),a.addScaledVector(oa,i.z),a}static isFrontFacing(e,t,n,r){return xi.subVectors(n,t),Si.subVectors(e,t),xi.cross(Si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),xi.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ti.subVectors(r,n),Ei.subVectors(i,n),ta.subVectors(e,n);let s=Ti.dot(ta),c=Ei.dot(ta);if(s<=0&&c<=0)return t.copy(n);na.subVectors(e,r);let l=Ti.dot(na),u=Ei.dot(na);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ti,a);ra.subVectors(e,i);let f=Ti.dot(ra),p=Ei.dot(ra);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ei,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ea.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ea,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ti,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ca=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ua.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ua.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ua.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ua):ua.fromBufferAttribute(r,t),ua.applyMatrix4(e.matrixWorld),this.expandByPoint(ua);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ua),ua.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(va),ya.subVectors(this.max,va),fa.subVectors(e.a,va),pa.subVectors(e.b,va),ma.subVectors(e.c,va),!Ca(Sa,fa,pa,ma,ya)))return!1;ha.subVectors(pa,fa),ga.subVectors(ma,pa),_a.subVectors(fa,ma);let t=[0,-ha.z,ha.y,0,-ga.z,ga.y,0,-_a.z,_a.y,ha.z,0,-ha.x,ga.z,0,-ga.x,_a.z,0,-_a.x,-ha.y,ha.x,0,-ga.y,ga.x,0,-_a.y,_a.x,0];return Ca(t,fa,pa,ma,ya)?(ba.crossVectors(ha,ga),t=[ba.x,ba.y,ba.z],Ca(t,fa,pa,ma,ya)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ua).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ua).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(la)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},la=[new I,new I,new I,new I,new I,new I,new I,new I],ua=new I,da=new ca,fa=new I,pa=new I,ma=new I,ha=new I,ga=new I,_a=new I,va=new I,ya=new I,ba=new I,xa=new I,Sa=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xa.fromArray(e,a);let o=i.x*Math.abs(xa.x)+i.y*Math.abs(xa.y)+i.z*Math.abs(xa.z),s=t.dot(xa),c=n.dot(xa),l=r.dot(xa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wa=new I,Ta=new F,Ea=0,eo=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ea++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix4(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyNormalMatrix(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.transformDirection(e),this.setXYZ(t,wa.x,wa.y,wa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},to=class extends eo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},no=class extends eo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},R=class extends eo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ro=new ca,io=new I,ao=new I,oo=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ro.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;io.subVectors(e,this.center);let t=io.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(io,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(io.copy(e.center).add(ao)),this.expandByPoint(io.copy(e.center).sub(ao)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},so=0,co=new lr,lo=new di,uo=new I,fo=new ca,po=new ca,mo=new I,ho=new I,go=new I,_o=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:so++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?no:to)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return co.makeRotationFromQuaternion(e),this.applyMatrix4(co),this}rotateX(e){return co.makeRotationX(e),this.applyMatrix4(co),this}rotateY(e){return co.makeRotationY(e),this.applyMatrix4(co),this}rotateZ(e){return co.makeRotationZ(e),this.applyMatrix4(co),this}translate(e,t,n){return co.makeTranslation(e,t,n),this.applyMatrix4(co),this}scale(e,t,n){return co.makeScale(e,t,n),this.applyMatrix4(co),this}lookAt(e){return lo.lookAt(e),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new R(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&en(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,fo.min),go.addVectors(this.boundingBox.max,fo.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(fo.min),this.boundingBox.expandByPoint(fo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&P(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)P(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(fo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];po.setFromBufferAttribute(n),this.morphTargetsRelative?(ho.addVectors(fo.min,po.min),go.addVectors(fo.max,po.max),fo.expandByPoint(ho),fo.expandByPoint(go)):(fo.expandByPoint(po.min),fo.expandByPoint(po.max))}fo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mo.fromBufferAttribute(a,t),o&&(uo.fromBufferAttribute(e,t),mo.add(uo)),r=Math.max(r,n.distanceToSquared(mo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&P(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){P(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mo.fromBufferAttribute(e,t),mo.normalize(),e.setXYZ(t,mo.x,mo.y,mo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eo(a,r,i)}if(this.index===null)return en(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=new I,yo=new I,bo=new gn,xo=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vo.subVectors(n,t).cross(yo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bo.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},So=0,Co=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){en(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?en(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wo=new I,To=new I,Eo=new I,es=new I,t=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wo.copy(this.origin).addScaledVector(this.direction,t),wo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){To.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),es.copy(this.origin).sub(To);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eo),o=es.dot(this.direction),s=-es.dot(Eo),c=es.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(To).addScaledVector(Eo,d),f}intersectSphere(e,t){if(e.radius<0)return null;wo.subVectors(e.center,this.origin);let n=wo.dot(this.direction),r=wo.dot(wo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,ee,E,D,te,O,ne,re,k;if(y>=b&&y>=x?(w=s,E=u,O=p,k=g,s>=0?(S=c,C=l,T=d,ee=f,D=m,te=h,ne=_,re=v):(S=l,C=c,T=f,ee=d,D=h,te=m,ne=v,re=_)):b>=x?(w=c,E=d,O=m,k=_,c>=0?(S=l,C=s,T=f,ee=u,D=h,te=p,ne=v,re=g):(S=s,C=l,T=u,ee=f,D=p,te=h,ne=g,re=v)):(w=l,E=f,O=h,k=v,l>=0?(S=s,C=c,T=u,ee=d,D=p,te=m,ne=g,re=_):(S=c,C=s,T=d,ee=u,D=m,te=p,ne=_,re=g)),w===0)return null;let A=S/w,ie=C/w,ae=1/w,oe=T-A*E,j=ee-ie*E,se=D-A*O,ce=te-ie*O,le=ne-A*k,ue=re-ie*k,de=le*ce-ue*se,fe=oe*ue-j*le,pe=se*j-ce*oe;if(r){if(de<0||fe<0||pe<0)return null}else if((de<0||fe<0||pe<0)&&(de>0||fe>0||pe>0))return null;let me=de+fe+pe;if(me===0)return null;let he=ae*(de*E+fe*O+pe*k);return(me>0?he<0:he>0)?null:this.at(he/me,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=new lr,is=new t,as=new oo,os=new I,ss=new I,cs=new I,ls=new I,us=new I,ds=new I,fs=new I,ps=new F,ms=new F,hs=new F,gs=new ir,_s=new ir,vs=new I,ys=new I,bs=class extends di{constructor(e=new _o,t=new ns){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){_s.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(gs.fromBufferAttribute(a[e],t),o?_s.addScaledVector(gs,r):_s.addScaledVector(gs.sub(n),r))}n.add(_s)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere),as.applyMatrix4(i),is.copy(e.ray).recast(e.near),as.containsPoint(is.origin)===!1&&(is.intersectSphere(as,os)===null||is.origin.distanceToSquared(os)>(e.far-e.near)**2)||(rs.copy(i).invert(),is.copy(e.ray).applyMatrix4(rs),(n.boundingBox===null||is.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ss),e.getVertexAttribute(`position`,c,cs),e.getVertexAttribute(`position`,l,ls);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ys.copy(s),ys.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ys);return c<n.near||c>n.far?null:{distance:c,point:ys.clone(),object:e}}(e,t,n,r,ss,cs,ls,vs);if(u){let t=new I;sa.getBarycoord(vs,ss,cs,ls,t),i&&(e.getVertexAttribute(`uv`,s,ps),e.getVertexAttribute(`uv`,c,ms),e.getVertexAttribute(`uv`,l,hs),u.uv=new F().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ps),e.getVertexAttribute(`uv1`,c,ms),e.getVertexAttribute(`uv1`,l,hs),u.uv1=new F().addScaledVector(ps,t.x).addScaledVector(ms,t.y).addScaledVector(hs,t.z)),o&&(e.getVertexAttribute(`normal`,s,us),e.getVertexAttribute(`normal`,c,ds),e.getVertexAttribute(`normal`,l,fs),u.normal=new I().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new I,materialIndex:0};sa.getNormal(ss,cs,ls,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends rr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Cc,l=Cc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends eo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new lr,Ts=new lr,Es=[],ec=new ca,tc=new lr,nc=new bs,rc=new oo,ic=class extends bs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ca),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,E,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ac=new oo,oc=new F(.5,.5),sc=new I,cc=class{constructor(e=new xo,t=new xo,n=new xo,r=new xo,i=new xo,a=new xo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=new lr,uc=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];lc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cc),n[e].setFromProjectionMatrix(lc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dc=class extends rr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends rr{constructor(e,t,n=m,r,i,a,o=Cc,s=Cc,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pc=class extends fc{constructor(e,t=m,n=301,r,i,a=Cc,o=Cc,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mc=class extends rr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hc=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,ee=0,E=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)E[e]=(s*v-b)*r,E[t]=o*i,E[n]=S,c.push(E.x,E.y,E.z),E[e]=0,E[t]=0,E[n]=m>0?1:-1,l.push(E.x,E.y,E.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),ee+=6}o.addGroup(f,ee,_),f+=ee,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gc=class e extends _o{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new I,g=new I;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new R(o,3)),this.setAttribute(`normal`,new R(s,3)),this.setAttribute(`uv`,new R(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_c=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function _(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends _c{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class e extends _o{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new R(i,3)),this.setAttribute(`normal`,new R(i.slice(),3)),this.setAttribute(`uv`,new R(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){en(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new F:new I);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,r=[],i=[],a=[],o=new I,s=new lr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new I)}i[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ln(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ln(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xc=class extends bc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new F){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends xc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wc=new I,Tc=new I,Ec=new r,el=new r,tl=new r,nl=class extends bc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Tc.subVectors(n[0],n[1]).add(n[0]),s=Tc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(wc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=wc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ec.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),el.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),tl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Ec.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),el.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),tl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Ec.calc(o),el.calc(o),tl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function il(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function al(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ol=class extends bc{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(al(e,n.x,r.x,i.x,a.x),al(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends bc{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(al(e,n.x,r.x,i.x,a.x),al(e,n.y,r.y,i.y,a.y),al(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends bc{constructor(e=new F,t=new F){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new F){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends bc{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new I){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends bc{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=this.v0,r=this.v1,i=this.v2;return t.set(il(e,n.x,r.x,i.x),il(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends bc{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=this.v0,r=this.v1,i=this.v2;return t.set(il(e,n.x,r.x,i.x),il(e,n.y,r.y,i.y),il(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends bc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new F){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(rl(a,o.x,s.x,c.x,l.x),rl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:nl,CubicBezierCurve:ol,CubicBezierCurve3:sl,EllipseCurve:xc,LineCurve:cl,LineCurve3:ll,QuadraticBezierCurve:ul,QuadraticBezierCurve3:dl,SplineCurve:fl}),ml=class extends bc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hl=class extends ml{constructor(e){super(),this.type=`Path`,this.currentPoint=new F,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cl(this.currentPoint.clone(),new F(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ul(this.currentPoint.clone(),new F(e,t),new F(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ol(this.currentPoint.clone(),new F(e,t),new F(n,r),new F(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gl=class extends hl{constructor(e){super(e),this.uuid=cn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hl().fromJSON(n))}return this}};function _l(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(nu(o))}i.sort(Tl);for(let e=0;e<i.length;e++)n=El(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bl(a,o,n,s,c,l,0),o}function vl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pu(i/r|0,e[i],e[i+1],a);return a&&su(a,a.next)&&(mu(a),a=a.next),a}function yl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(su(n,n.next)||ou(n.prev,n,n.next)===0)){if(mu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=tu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sl(e,r,i,a):xl(e))t.push(c.i,e.i,l.i),mu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cl(yl(e),t),bl(e,t,n,r,i,a,2)):o===2&&wl(e,t,n,r,i,a):bl(yl(e),t,n,r,i,a,1);break}}}function xl(e){let t=e.prev,n=e.next;if(ou(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&iu(r,o,i,s,a,c,p.x,p.y)&&ou(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sl(e,t,n,r){let i=e.prev,a=e.next;if(ou(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=tu(f,p,t,n,r),_=tu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&iu(o,l,s,u,c,d,v.x,v.y)&&ou(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&iu(o,l,s,u,c,d,y.x,y.y)&&ou(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&iu(o,l,s,u,c,d,v.x,v.y)&&ou(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&iu(o,l,s,u,c,d,y.x,y.y)&&ou(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!su(r,i)&&cu(r,n,n.next,i)&&du(r,i)&&du(i,r)&&(t.push(r.i,n.i,i.i),mu(n),mu(n.next),n=e=i),n=n.next}while(n!==e);return yl(n)}function wl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&au(o,e)){let s=fu(o,e);o=yl(o,o.next),s=yl(s,s.next),bl(o,t,n,r,i,a,0),bl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function El(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(su(e,n))return n;do{if(su(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ru(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);du(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&eu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=fu(n,e);return yl(r,r.next),yl(n,n.next)}function eu(e,t){return ou(e.prev,e,t.prev)<0&&ou(t.next,e,e.next)<0}function tu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function nu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ru(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function iu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ru(e,t,n,r,i,a,o,s)}function au(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(du(e,t)&&du(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(ou(e.prev,e,t.prev)||ou(e,t.prev,t))||su(e,t)&&ou(e.prev,e,e.next)>0&&ou(t.prev,t,t.next)>0)}function ou(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function su(e,t){return e.x===t.x&&e.y===t.y}function cu(e,t,n,r){let i=uu(ou(e,t,n)),a=uu(ou(e,t,r)),o=uu(ou(n,r,e)),s=uu(ou(n,r,t));return!!(i!==a&&o!==s||i===0&&lu(e,n,t)||a===0&&lu(e,r,t)||o===0&&lu(n,e,r)||s===0&&lu(n,t,r))}function lu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function uu(e){return e>0?1:e<0?-1:0}function du(e,t){return ou(e.prev,e,e.next)<0?ou(e,t,e.next)>=0&&ou(e,e.prev,t)>=0:ou(e,t,e.prev)<0||ou(e,e.next,t)<0}function fu(e,t){let n=hu(e.i,e.x,e.y),r=hu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pu(e,t,n,r){let i=hu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var gu=class{static triangulate(e,t,n=2){return _l(e,t,n)}},_u=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vu(e),yu(n,e);let a=e.length;t.forEach(vu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yu(n,t[e]);let o=gu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bu=class e extends _o{constructor(e=new gl([new F(.5,.5),new F(-.5,.5),new F(-.5,-.5),new F(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new R(r,3)),this.setAttribute(`uv`,new R(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?xu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new I,b=new I,x=new I}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;_u.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];_u.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let ee=w.length,E=C;for(let e=0;e<ee;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||P(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let te=C.length;function O(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new F(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new F(r/a,i/a)}let ne=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=O(E[e],E[n],E[r]);let re=[],k,A=ne.concat();for(let e=0,t=ee;e<t;e++){let t=w[e];k=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),k[e]=O(t[e],t[r],t[i]);re.push(k),A=A.concat(k)}let ie;if(p===0)ie=_u.triangulateShape(E,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=E.length;t<n;t++){let n=D(E[t],ne[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=ee;e<n;e++){let n=w[e];k=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=D(n[e],k[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ie=_u.triangulateShape(e,t)}let ae=ie.length,oe=d+f;for(let e=0;e<te;e++){let t=l?D(C[e],A[e],oe):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<te;t++){let n=l?D(C[t],A[t],oe):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],ne[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];k=re[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],k[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=te*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=te*e;for(let e=0;e<ae;e++){let n=ie[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ae;e++){let t=ie[e];ce(t[2],t[1],t[0])}for(let e=0;e<ae;e++){let t=ie[e];ce(t[0]+te*s,t[1]+te*s,t[2]+te*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;j(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];j(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function j(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=te*e,a=te*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pl[i.type]().fromJSON(i)),new e(r,t.options)}},xu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new F(a,o),new F(s,c),new F(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new F(o,1-c),new F(l,1-d),new F(f,1-m),new F(h,1-_)]:[new F(s,1-c),new F(u,1-d),new F(p,1-m),new F(g,1-_)]}},Su=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Cu=class e extends _o{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`uv`,new R(o,2)),this.setAttribute(`normal`,new R(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wu=class e extends yc{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tu=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=class e extends _o{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new R(s,3)),this.setAttribute(`normal`,new R(c,3)),this.setAttribute(`uv`,new R(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ed=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},td=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},nd=class e extends _o{constructor(e=new dl(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,s=new I,c=new F,l=new I,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new pl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ad(i))i.isRenderTargetTexture?(en(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ad(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function id(e){let t={};for(let n=0;n<e.length;n++){let r=rd(e[n]);for(let e in r)t[e]=r[e]}return t}function ad(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function od(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bn.workingColorSpace}var sd={clone:rd,merge:id},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ud=class extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new gn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},dd=class extends ud{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fd=class extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pd=class extends Co{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new L(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},md=class extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ht,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hd=class extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function _d(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var vd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},yd=class extends vd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M,endingEnd:M}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case pt:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case pt:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bd=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xd=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sd=class extends vd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Td(n,t,g,y,r);i[p]=Cd(x,o,_,b,m)}return i}};function Cd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Td(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ed=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=gd(t,this.TimeBufferType),this.values=gd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gd(e.times,Array),values:gd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),_d(e.settings)&&(n.settings={inTangents:gd(e.settings.inTangents,Array),outTangents:gd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lt:t=this.InterpolantFactoryMethodDiscrete;break;case ut:t=this.InterpolantFactoryMethodLinear;break;case dt:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return en(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lt;case this.InterpolantFactoryMethodLinear:return ut;case this.InterpolantFactoryMethodSmooth:return dt;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_d(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_d(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(P(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(P(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){P(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){P(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){P(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===dt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,_d(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ef(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ed.prototype.ValueTypeName=``,Ed.prototype.TimeBufferType=Float32Array,Ed.prototype.ValueBufferType=Float32Array,Ed.prototype.DefaultInterpolation=ut;var nf=class extends Ed{constructor(e,t,n){super(e,t,n)}};nf.prototype.ValueTypeName=`bool`,nf.prototype.ValueBufferType=Array,nf.prototype.DefaultInterpolation=lt,nf.prototype.InterpolantFactoryMethodLinear=void 0,nf.prototype.InterpolantFactoryMethodSmooth=void 0;var rf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`color`;var af=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};af.prototype.ValueTypeName=`number`;var of=class extends vd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},sf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new of(this.times,this.values,this.getValueSize(),e)}};sf.prototype.ValueTypeName=`quaternion`,sf.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends Ed{constructor(e,t,n){super(e,t,n)}};cf.prototype.ValueTypeName=`string`,cf.prototype.ValueBufferType=Array,cf.prototype.DefaultInterpolation=lt,cf.prototype.InterpolantFactoryMethodLinear=void 0,cf.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}};lf.prototype.ValueTypeName=`vector`;var uf=class extends di{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},df=class extends uf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.groundColor=new L(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ff=new lr,pf=new I,mf=new I,hf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new lr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cc,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gf=new I,_f=new pn,vf=new I,yf=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lr,this.projectionMatrix=new lr,this.projectionMatrixInverse=new lr,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gf,_f,vf),vf.x===1&&vf.y===1&&vf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gf,_f,vf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},bf=new I,xf=new F,Sf=new F,Cf=class extends yf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bf.x,bf.y).multiplyScalar(-e/bf.z),bf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bf.x,bf.y).multiplyScalar(-e/bf.z)}getViewSize(e,t){return this.getViewBounds(e,xf,Sf),t.subVectors(Sf,xf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wf=class extends hf{constructor(){super(new Cf(90,1,.5,500)),this.isPointLightShadow=!0}},Tf=class extends uf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ef=class extends yf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ep=class extends hf{constructor(){super(new Ef(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tp=class extends uf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(di.DEFAULT_UP),this.updateMatrix(),this.target=new di,this.shadow=new ep}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},np=class extends uf{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},rp=-90,ip=1,ap=class extends di{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Cf(rp,ip,e,t);r.layers=this.layers,this.add(r);let i=new Cf(rp,ip,e,t);i.layers=this.layers,this.add(i);let a=new Cf(rp,ip,e,t);a.layers=this.layers,this.add(a);let o=new Cf(rp,ip,e,t);o.layers=this.layers,this.add(o);let s=new Cf(rp,ip,e,t);s.layers=this.layers,this.add(s);let c=new Cf(rp,ip,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},op=class extends Cf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=[`__proto__`,`constructor`,`prototype`],hp=class{constructor(e,t,n){let r=n||gp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){en(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mp.includes(r)||mp.includes(n.objectIndex)||mp.includes(i)||mp.includes(a)){P(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){P(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){P(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){P(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){P(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){P(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){P(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){P(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){P(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){P(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function _p(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case E:case D:return e*t/i.components*i.byteLength;case te:case O:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ne:return e*t*4/i.components*i.byteLength;case re:case k:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case A:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case j:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}gp.Composite=hp,gp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gp.prototype.GetterByBindingType=[gp.prototype._getValue_direct,gp.prototype._getValue_array,gp.prototype._getValue_arrayElement,gp.prototype._getValue_toArray],gp.prototype.SetterByBindingTypeAndVersioning=[[gp.prototype._setValue_direct,gp.prototype._setValue_direct_setNeedsUpdate,gp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_array,gp.prototype._setValue_array_setNeedsUpdate,gp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_arrayElement,gp.prototype._setValue_arrayElement_setNeedsUpdate,gp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gp.prototype._setValue_fromArray,gp.prototype._setValue_fromArray_setNeedsUpdate,gp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?en(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var bp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xp=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hc(5,5,5),i=new ud({name:`CubemapFromEquirect`,uniforms:rd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new bs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ap(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ap(1,10,null),this._boxMesh=new bs(new hc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cp(e,t,n){return new xp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:N,depthBuffer:n})}function wp(e,t,n){return new ud({name:e,uniforms:t,vertexShader:bp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tp(e){return wp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ep(e){return wp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var em=256,tm=256,nm=512,rm=class{constructor(e){this._cubeMapGenerator=new Sp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),em),s=Math.min(2*a,tm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),tm),nm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},z={common:{diffuse:{value:new L(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gn}},envmap:{envMap:{value:null},envMapRotation:{value:new gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gn},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new L(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0},uvTransform:{value:new gn}},sprite:{diffuse:{value:new L(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gn},alphaMap:{value:null},alphaMapTransform:{value:new gn},alphaTest:{value:0}}},im={basic:{uniforms:id([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:bp.meshbasic_vert,fragmentShader:bp.meshbasic_frag},lambert:{uniforms:id([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:bp.meshlambert_vert,fragmentShader:bp.meshlambert_frag},phong:{uniforms:id([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bp.meshphong_vert,fragmentShader:bp.meshphong_frag},standard:{uniforms:id([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag},toon:{uniforms:id([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new L(0)}}]),vertexShader:bp.meshtoon_vert,fragmentShader:bp.meshtoon_frag},matcap:{uniforms:id([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:bp.meshmatcap_vert,fragmentShader:bp.meshmatcap_frag},points:{uniforms:id([z.points,z.fog]),vertexShader:bp.points_vert,fragmentShader:bp.points_frag},dashed:{uniforms:id([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bp.linedashed_vert,fragmentShader:bp.linedashed_frag},depth:{uniforms:id([z.common,z.displacementmap]),vertexShader:bp.depth_vert,fragmentShader:bp.depth_frag},normal:{uniforms:id([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:bp.meshnormal_vert,fragmentShader:bp.meshnormal_frag},sprite:{uniforms:id([z.sprite,z.fog]),vertexShader:bp.sprite_vert,fragmentShader:bp.sprite_frag},background:{uniforms:{uvTransform:{value:new gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bp.background_vert,fragmentShader:bp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gn}},vertexShader:bp.backgroundCube_vert,fragmentShader:bp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bp.cube_vert,fragmentShader:bp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bp.equirect_vert,fragmentShader:bp.equirect_frag},distance:{uniforms:id([z.common,z.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bp.distance_vert,fragmentShader:bp.distance_frag},shadow:{uniforms:id([z.lights,z.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:bp.shadow_vert,fragmentShader:bp.shadow_frag}};im.physical={uniforms:id([im.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gn},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gn},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gn},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gn},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gn},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gn}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag};var am={r:0,b:0,g:0},om=new lr,sm=new gn;sm.set(-1,0,0,0,1,0,0,0,1);function cm(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new rm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(am,od(e)),n.buffers.color.setClear(am.r,am.g,am.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new bs(new hc(1,1,1),new ud({name:`BackgroundCubeMaterial`,uniforms:rd(im.backgroundCube.uniforms),vertexShader:im.backgroundCube.vertexShader,fragmentShader:im.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sm),l.material.toneMapped=bn.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new bs(new Tu(2,2),new ud({name:`BackgroundMaterial`,uniforms:rd(im.background.uniforms),vertexShader:im.background.vertexShader,fragmentShader:im.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bn.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function um(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function dm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(en(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&en(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&en(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function fm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xo,s=new gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var pm=256,mm=3,hm=20,gm=256,_m=16,vm=3,ym=new I,bm=new L,xm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ym}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bm));let h=new ap(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pm,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cp(e,!1,!1),n=Math.log2(e)-mm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=wp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_m}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_m);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Sm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new xm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new xp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?no:to)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Em(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:P(`WebGLInfo: Unknown draw mode:`,r)}}}}function eh(e,t,n){let r=new WeakMap,i=new ir;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new F(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function th(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var nh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rh(e,t,n,r,i,a){let o=new or(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let d=new dd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new bs(u,d),p=new Ef(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new or(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fc(t,n),a===!0&&(l.format=ee,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=nh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ih=new rr,ah=new fc(1,1),oh=new pc(1),sh=new sr,ch=new e,lh=new dc,uh=[],dh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function hh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=uh[i];if(a===void 0&&(a=new Float32Array(i),uh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _h(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vh(e,t){let n=dh[t];n===void 0&&(n=new Int32Array(t),dh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function yh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2fv(this.addr,t),_h(n,t)}}function xh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gh(n,t))return;e.uniform3fv(this.addr,t),_h(n,t)}}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4fv(this.addr,t),_h(n,t)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;mh.set(r),e.uniformMatrix2fv(this.addr,!1,mh),_h(n,r)}}function wh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;ph.set(r),e.uniformMatrix3fv(this.addr,!1,ph),_h(n,r)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_h(n,t)}else{if(gh(n,r))return;fh.set(r),e.uniformMatrix4fv(this.addr,!1,fh),_h(n,r)}}function Eh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2iv(this.addr,t),_h(n,t)}}function tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3iv(this.addr,t),_h(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4iv(this.addr,t),_h(n,t)}}function rg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gh(n,t))return;e.uniform2uiv(this.addr,t),_h(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gh(n,t))return;e.uniform3uiv(this.addr,t),_h(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gh(n,t))return;e.uniform4uiv(this.addr,t),_h(n,t)}}function sg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih,n.setTexture2D(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ch,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh,n.setTextureCube(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sh,i)}function fg(e,t){e.uniform1fv(this.addr,t)}function pg(e,t){let n=hh(t,this.size,2);e.uniform2fv(this.addr,n)}function mg(e,t){let n=hh(t,this.size,3);e.uniform3fv(this.addr,n)}function hg(e,t){let n=hh(t,this.size,4);e.uniform4fv(this.addr,n)}function gg(e,t){let n=hh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _g(e,t){let n=hh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vg(e,t){let n=hh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yg(e,t){e.uniform1iv(this.addr,t)}function bg(e,t){e.uniform2iv(this.addr,t)}function xg(e,t){e.uniform3iv(this.addr,t)}function Sg(e,t){e.uniform4iv(this.addr,t)}function Cg(e,t){e.uniform1uiv(this.addr,t)}function wg(e,t){e.uniform2uiv(this.addr,t)}function Tg(e,t){e.uniform3uiv(this.addr,t)}function Eg(e,t){e.uniform4uiv(this.addr,t)}function e_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sg(ah):ih;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ch,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i),o;gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sg(oh):lh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=vh(n,i);gh(r,a)||(e.uniform1iv(this.addr,a),_h(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sh,a[e])}var i_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return yh;case 35664:return bh;case 35665:return xh;case 35666:return Sh;case 35674:return Ch;case 35675:return wh;case 35676:return Th;case 5124:case 35670:return Eh;case 35667:case 35671:return eg;case 35668:case 35672:return tg;case 35669:case 35673:return ng;case 5125:return rg;case 36294:return ig;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}(t.type)}},a_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return hg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return xg;case 35669:case 35673:return Sg;case 5125:return Cg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return r_}}(t.type)}},o_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s_=/(\w+)(\])?(\[|\.)?/g;function c_(e,t){e.seq.push(t),e.map[t.id]=t}function l_(e,t,n){let r=e.name,i=r.length;for(s_.lastIndex=0;;){let a=s_.exec(r),o=s_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c_(n,l===void 0?new i_(s,e,t):new a_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o_(s),c_(n,e)),n=e}}}var u_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f_=37297,p_=0,m_=new gn;function h_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var g_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},__=new I;function v_(e){return e!==``}function y_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function b_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function S_(e){return e.replace(x_,C_)}function C_(e,t){let n=bp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return S_(n)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T_(e){return e.replace(w_,E_)}function E_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var t1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},n1={302:`ENVMAP_MODE_REFRACTION`},r1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function i1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return t1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:n1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:r1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(v_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(v_).join(`
`)).length>0&&(g+=`
`)):(h=[e1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(v_).join(`
`),g=[e1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g_[t];return n===void 0?(en(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bp.colorspace_pars_fragment,function(e,t){let n=function(e){bn._getMatrix(m_,bn.workingColorSpace,e);let t=`mat3( ${m_.elements.map(e=>e.toFixed(4))} )`;switch(bn.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return en(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bn.getLuminanceCoefficients(__),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${__.x.toFixed(4)}, ${__.y.toFixed(4)}, ${__.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(v_).join(`
`)),o=S_(o),o=y_(o,n),o=b_(o,n),s=S_(s),s=y_(s,n),s=b_(s,n),o=T_(o),s=T_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d_(i,i.VERTEX_SHADER,v),x=d_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h_(i,b,`vertex`),n=h_(i,x,`fragment`);P(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):en(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var a1=0,o1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new s1(e),t.set(e,n)),n}},s1=class{constructor(e){this.id=a1++,this.code=e,this.usedTimes=0}};function c1(e,t,n,r,i,a){let o=new br,s=new o1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&en(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,ee=0,E,D,te,O;if(v.morphAttributes.position!==void 0&&(ee=1),v.morphAttributes.normal!==void 0&&(ee=2),v.morphAttributes.color!==void 0&&(ee=3),S){let e=im[S];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,j=oe&&x.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,ct=Se&&!!i.transmissionMap,lt=Se&&!!i.thicknessMap,ut=!!i.gradientMap,dt=!!i.alphaMap,ft=i.alphaTest>0,M=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=j?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:k,instancingColor:k&&m.instanceColor!==null,instancingMorph:k&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:bn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapPMREM:j,envMapMaxLod:j?ht.length-1:null,envMapSize:j?ht[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:ct,thicknessMap:lt,gradientMap:ut,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:dt,alphaTest:ft,alphaHash:M,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:ct&&p(i.transmissionMap.channel),thicknessMapUv:lt&&p(i.thicknessMap.channel),alphaMapUv:dt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||dt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:ee,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&bn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&bn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=im[t];n=sd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new i1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function l1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function u1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||u1),r.length>1&&r.sort(t||d1),i.length>1&&i.sort(t||d1)}}}function p1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new f1,e.set(t,[i])):n>=r.length?(i=new f1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function m1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new L};break;case`SpotLight`:n={position:new I,direction:new I,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}var h1=0;function g1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _1(e){let t=new m1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,a=new lr,o=new lr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function v1(e){let t=new _1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function y1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new v1(e),t.set(n,[a])):r>=i.length?(a=new v1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,S1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],C1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],w1=new lr,T1=new I,E1=new I;function e0(e,t,n){let r=new cc,i=new F,a=new F,s=new ir,c=new md,l=new hd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ud({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:b1,fragmentShader:x1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new _o;v.setAttribute(`position`,new eo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new bs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(en(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){en(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){en(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new or(i.x,i.y,{format:te,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new fc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Cc,f.map.depthTexture.magFilter=Cc}else u.isPointLight?(f.map=new xp(i.x),f.map.depthTexture=new pc(i.x,m)):(f.map=new or(i.x,i.y),f.map.depthTexture=new fc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Cc,f.map.depthTexture.magFilter=Cc);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),T1.setFromMatrixPosition(u.matrixWorld),e.position.copy(T1),E1.copy(e.position),E1.add(S1[t]),e.up.copy(C1[t]),e.lookAt(E1),e.updateMatrixWorld(),n.makeTranslation(-T1.x,-T1.y,-T1.z),w1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(w1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new or(i.x,i.y,{format:te,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t0(e,t){let n=new function(){let t=!1,n=new ir,r=null,i=new ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),O=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),O=ne>=1);let k=null,A={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new ir().fromArray(ie),j=new ir().fromArray(ae);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:P(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:P(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:P(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:P(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(E!==n||D!==i)&&(E=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==ee&&(O&&e.lineWidth(t),ee=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),k!==t&&(e.activeTexture(t),k=t)},bindTexture:function(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+te-1:k);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){P(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){P(`WebGLState:`,e)}},scissor:function(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))},viewport:function(t){j.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),j.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},k=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new L(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,oe.set(0,0,e.canvas.width,e.canvas.height),j.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new F,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):Ct(`canvas`)}function C(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),en(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&en(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function E(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];en(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||en(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:bn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,en(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function re(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function k(e){ie(e.target)}function A(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,k),re(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ae(t){t.removeEventListener(`dispose`,A),re(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let j=0;function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)en(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)en(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=pe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ce(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=D(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=O(i,h),E;if(fe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=te(i.format===ee,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){E=m[t].mipmaps;for(let r=0;r<E.length;r++){let a=E[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(E=i.mipmaps,y&&b){E.length>0&&S++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<E.length;r++){let i=E[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<E.length;r++){let i=E[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[cr]:e.REPEAT,[ts]:e.CLAMP_TO_EDGE,[Sc]:e.MIRRORED_REPEAT},ue={[Cc]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Cc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Cc),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),ne(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=pe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=bn.getPrimaries(bn.workingColorSpace),r=i.colorSpace===``?null:bn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Ce(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=D(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);fe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=O(i,r);if(i.isDepthTexture)m=te(i.format===ee,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_p(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?en(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_p(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=we(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=we(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ge(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=D(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,xe(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=D(a.internalFormat,o,s,a.normalized,a.colorSpace);Se(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let l=s.__webglTexture,u=xe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)Se(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(l.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&en(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):P(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=j;return e>=l.maxTextures&&en(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),j+=1,e},this.resetTextureUnits=function(){j=0},this.getTextureUnits=function(){return j},this.setTextureUnits=function(e){j=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,A),ne(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=D(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),fe(l,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=E(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}y.clear(),g.clear()}}function r0(e,t){return{convert:function(n,r=``){let i,a=bn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,o0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ud({vertexShader:i0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bs(new Tu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s0=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new o0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],E=[],D=new F,te=null,O=null,ne=new Cf;ne.viewport=new ir;let re=new Cf;re.viewport=new ir;let k=[ne,re],A=new op,ie=null,ae=null;function oe(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=E[e];t!==null&&(E[e]=null,C[e].disconnect(t))}ie=null,ae=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(D.width,D.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ce(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&en(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,se),b.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(D),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?ee:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new or(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new fc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new or(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=re.near=ne.near=t,A.far=re.far=ne.far=n,(ie!==A.near||ae!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,ae=A.far),A.layers.mask=e.layers.mask|6,ne.layers.mask=A.layers.mask&-5,re.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ce(A,i);for(let e=0;e<a.length;e++)ce(a[e],i);A.projectionMatrix.copy(ne.projectionMatrix),A.projectionMatrixInverse.copy(ne.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new vp;ue.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=k[n];o===void 0&&(o=new Cf,o.layers.enable(n),o.viewport=new ir,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new mc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=E[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},c0=new lr,l0=new gn;l0.set(-1,0,0,0,1,0,0,0,1);function u0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,od(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?en(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):en(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p0=null,m0=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ne,O,D]),T=new Set([l,m,f,y,_,v]),ee=new Uint32Array(4),E=new Int32Array(4),re={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,A=null,ie=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=gt;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new ir,ve=new ir,ye=null,be=new L(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,et=new ir(0,0,Se,Ce),tt=new ir(0,0,Se,Ce),nt=!1,rt=new cc,it=new uc,at=!1,ot=!1,st=new lr,ct=new I,lt=new ir,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function ft(){return me===null?we:1}let M=n;function pt(e,n){return t.getContext(e,n)}let mt,ht,N,_t,vt,yt,bt,xt,wt,Et,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,F,pn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gn,!1),t.addEventListener(`webglcontextrestored`,_n,!1),t.addEventListener(`webglcontextcreationerror`,vn,!1),M===null){let t=`webgl2`;if((M=pt(t,e))===null)throw pt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mn()}catch(e){throw t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),P(`WebGLRenderer: `+e.message),e}function mn(){mt=new Cm(M),mt.init(),fn=new r0(M,mt),ht=new dm(M,mt,e,fn),N=new t0(M,mt),ht.reversedDepthBuffer&&b&&N.buffers.depth.setReversed(!0),le=M.createFramebuffer(),ue=M.createFramebuffer(),de=M.createFramebuffer(),_t=new Em(M),vt=new l1,yt=new n0(M,mt,N,vt,ht,fn,_t),bt=new Sm(j),xt=new yp(M),F=new lm(M,xt),wt=new wm(M,xt,_t,F),Et=new th(M,wt,xt,F,_t),ln=new eh(M,ht,yt),on=new fm(vt),tn=new c1(j,bt,mt,ht,F,on),nn=new u0(j,vt),rn=new p1,an=new y1(mt),cn=new cm(j,bt,N,Et,S,u),sn=new e0(j,Et,ht),pn=new d0(M,_t,ht,N),un=new um(M,mt,_t),dn=new Tm(M,mt,_t),_t.programs=tn.programs,j.capabilities=ht,j.extensions=mt,j.properties=vt,j.renderLists=rn,j.shadowMap=sn,j.state=N,j.info=_t}C!==1009&&(oe=new rh(C,t.width,t.height,s,r,i));let hn=new s0(j,M);function gn(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),se=!0}function _n(){Tt(`WebGLRenderer: Context Restored.`),se=!1;let e=_t.autoReset,t=sn.enabled,n=sn.autoUpdate,r=sn.needsUpdate,i=sn.type;mn(),_t.autoReset=e,sn.enabled=t,sn.autoUpdate=n,sn.needsUpdate=r,sn.type=i}function vn(e){P(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yn(e){let t=e.target;t.removeEventListener(`dispose`,yn),function(e){(function(e){let t=vt.get(e).programs;t!==void 0&&(t.forEach(function(e){tn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tn.releaseShaderCache(e)})(e),vt.remove(e)}(t)}function xn(e,t,n,r){ce!==null&&e.isNodeMaterial&&ce.setObject(r,e),at===!0&&on.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,sr(e,t,r),e.side=0,e.needsUpdate=!0,sr(e,t,r),e.side=2):sr(e,t,r)}this.xr=hn,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=mt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&e!==we&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){hn.isPresenting?en(`WebGLRenderer: Can't change size while VR device is presenting.`):(Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)P(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){en(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(et)},this.setViewport=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),N.viewport(_e.copy(et).multiplyScalar(ft()).round())},this.getScissor=function(e){return e.copy(tt)},this.setScissor=function(e,t,n,r){e.isVector4?tt.set(e.x,e.y,e.z,e.w):tt.set(e,t,n,r),N.scissor(ve.copy(tt).multiplyScalar(ft()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(e){N.setScissorTest(nt=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(cn.getClearColor())},this.setClearColor=function(){cn.setClearColor(...arguments)},this.getClearAlpha=function(){return cn.getClearAlpha()},this.setClearAlpha=function(){cn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=w.has(t)}if(e){let e=me.texture.type,t=T.has(e),n=cn.getClearColor(),r=cn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(ee[0]=i,ee[1]=a,ee[2]=o,ee[3]=r,M.clearBufferuiv(M.COLOR,0,ee)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,M.clearBufferiv(M.COLOR,0,E))}else r|=M.COLOR_BUFFER_BIT}t&&(r|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&M.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gn,!1),t.removeEventListener(`webglcontextrestored`,_n,!1),t.removeEventListener(`webglcontextcreationerror`,vn,!1),oe!==null&&oe.dispose(),cn.dispose(),rn.dispose(),an.dispose(),yt.dispose(),vt.dispose(),bt.dispose(),Et.dispose(),wt.dispose(),F.dispose(),pn.dispose(),tn.dispose(),hn.dispose(),hn.removeEventListener(`sessionstart`,Cn),hn.removeEventListener(`sessionend`,wn),Tn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ut);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ut),yt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=me===null?j.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:bn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=bt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_=j.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=vt.get(r),x=A.state.lights;if(at===!0&&(ot===!0||e!==ge)){let t=e===ge&&r.id===he;on.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==on.numPlanes||b.numIntersection!==on.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ar(A.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=vt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=sr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):sr(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,w,b));let T=!1,ee=!1,E=!1,D=w.getUniforms(),O=b.uniforms;if(N.useProgram(w.program)&&(E=ee=T=!0),r.id!==he&&(he=r.id,ee=!0),T||ge!==e){N.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(M,`projectionMatrix`,e.projectionMatrix),D.setValue(M,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(M,ct.setFromMatrixPosition(e.matrixWorld)),ht.logarithmicDepthBuffer&&D.setValue(M,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(M,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,E=ee=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&D.setValue(M,`sunShadowMap`,x.state.sunShadowMap,yt),x.state.directionalShadowMap.length>0&&D.setValue(M,`directionalShadowMap`,x.state.directionalShadowMap,yt),x.state.spotShadowMap.length>0&&D.setValue(M,`spotShadowMap`,x.state.spotShadowMap,yt),x.state.pointShadowMap.length>0&&D.setValue(M,`pointShadowMap`,x.state.pointShadowMap,yt)),i.isSkinnedMesh){D.setOptional(M,i,`bindMatrix`),D.setOptional(M,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(M,`boneTexture`,e.boneTexture,yt))}i.isBatchedMesh&&(D.setOptional(M,i,`batchingTexture`),D.setValue(M,`batchingTexture`,i._matricesTexture,yt),D.setOptional(M,i,`batchingIdTexture`),D.setValue(M,`batchingIdTexture`,i._indirectTexture,yt),D.setOptional(M,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(M,`batchingColorTexture`,i._colorsTexture,yt));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&ln.update(i,n,w),(ee||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,D.setValue(M,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=(p0===null&&(p0=new Ss(f0,16,16,te,g),p0.name=`DFG_LUT`,p0.minFilter=o,p0.magFilter=o,p0.wrapS=ts,p0.wrapT=ts,p0.generateMipmaps=!1,p0.needsUpdate=!0),p0)),ee){if(D.setValue(M,`toneMappingExposure`,j.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(O,E),a&&r.fog===!0&&nn.refreshFogUniforms(O,a),nn.refreshMaterialUniforms(O,r,we,Ce,A.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=re,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}u_.upload(M,cr(b),O,yt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u_.upload(M,cr(b),O,yt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(M,`center`,i.center),D.setValue(M,`modelViewMatrix`,i.modelViewMatrix),D.setValue(M,`normalMatrix`,i.normalMatrix),D.setValue(M,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pn.update(n,w),pn.bind(n,w)}}return w}(e,t,n,r,i);N.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=wt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;F.setup(i,r,c,n,l);let _,v=un;if(l!==null&&(_=xt.get(l),(v=dn).setIndex(_)),i.isMesh)r.wireframe===!0?(N.setLineWidth(r.wireframeLinewidth*ft()),v.setMode(M.LINES)):v.setMode(M.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),N.setLineWidth(e*ft()),i.isLineSegments?v.setMode(M.LINES):i.isLineLoop?v.setMode(M.LINE_LOOP):v.setMode(M.LINE_STRIP)}else i.isPoints?v.setMode(M.POINTS):i.isSprite&&v.setMode(M.TRIANGLES);if(i.isBatchedMesh){if(mt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=vt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(M,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ce!==null&&ce.renderStart(e,t,n),A=an.get(n),A.init(t),ae.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ce!==null&&ce.updateLights(A.state.lightsArray),ot=this.localClippingEnabled,(at=on.init(this.clippingPlanes,ot))===!0&&on.setGlobalState(this.clippingPlanes,t),ce!==null&&sn.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];xn(o,n,t,e),r.add(o)}else xn(i,n,t,e),r.add(i)}}),A=ae.pop(),ce!==null&&ce.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=vt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}mt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Sn=null;function Cn(){Tn.stop()}function wn(){Tn.start()}let Tn=new vp;function En(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&lt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(st);let i=Et.update(e),a=e.material;a.visible&&k.push(e,i,a,n,lt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?it:rt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),lt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),lt.copy(e.boundingSphere.center)),lt.applyMatrix4(e.matrixWorld).applyMatrix4(st)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,lt.z,s,t)}}else a.visible&&k.push(e,i,a,n,lt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)En(i[e],t,n,r)}function er(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),at===!0&&on.setGlobalState(j.clippingPlanes,n),r&&N.viewport(_e.copy(r)),i.length>0&&nr(i,t,n),a.length>0&&nr(a,t,n),o.length>0&&nr(o,t,n),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function tr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=mt.has(`EXT_color_buffer_half_float`)||mt.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new or(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ht.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(be),(xe=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),dt&&cn.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),at===!0&&on.setGlobalState(j.clippingPlanes,r),nr(e,n,r),yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a),mt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,rr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(yt.updateMultisampleRenderTarget(a),yt.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(be,xe),p!==void 0&&(r.viewport=p),j.toneMapping=f}function nr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&rr(o,t,n,s,l,c)}}function rr(e,t,n,r,i,a){ce!==null&&i.isNodeMaterial&&ce.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function ar(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function sr(e,t,n){t.isScene!==!0&&(t=ut);let r=vt.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=tn.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=tn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=bt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ur(e,s),d}else s.uniforms=tn.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,j),d=tn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=on.uniform),ur(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ar(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function cr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ur(e,t){let n=vt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dr(e){let t=vt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ht.textureFormatReadable(e.format),t.__typeReadable=ht.textureTypeReadable(e.type)),t}Tn.setAnimationLoop(function(e){Sn&&Sn(e)}),typeof self<`u`&&Tn.setContext(self),this.setAnimationLoop=function(e){Sn=e,hn.setAnimationLoop(e),e===null?Tn.stop():Tn.start()},hn.addEventListener(`sessionstart`,Cn),hn.addEventListener(`sessionend`,wn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){P(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=hn.enabled===!0&&hn.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(j,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),hn.enabled===!0&&hn.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(hn.cameraAutoUpdate===!0&&hn.updateCamera(t),t=hn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,me),A=an.get(e,ae.length),A.init(t),A.state.textureUnits=yt.getTextureUnits(),ae.push(A),st.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?it.setFromArrayCamera(t):rt.setFromProjectionMatrix(st,St,t.reversedDepth),ot=this.localClippingEnabled,at=on.init(this.clippingPlanes,ot),k=rn.get(e,ie.length),k.init(),ie.push(k),this.info.render.frame++,hn.enabled===!0&&hn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&En(e,t,-1/0,j.sortObjects)}En(e,t,0,j.sortObjects),k.finish(),ce!==null&&ce.updateLights(A.state.lightsArray),j.sortObjects===!0&&k.sort(Te,Ee),(dt=hn.enabled===!1||hn.isPresenting===!1||hn.hasDepthSensing()===!1)&&cn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),at===!0&&on.beginShadows();let i=A.state.shadowsArray;if(sn.render(i,e,t),at===!0&&on.endShadows(),(r&&oe.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)tr(n,r,e,i[t]);dt&&cn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];er(k,e,n,n.viewport)}}else r.length>0&&tr(n,r,e,t),dt&&cn.render(e),er(k,e,t)}me!==null&&pe===0&&(yt.updateMultisampleRenderTarget(me),yt.updateRenderTargetMipmap(me)),r&&oe.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),F.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(A=ae[ae.length-1],yt.setTextureUnits(A.state.textureUnits),at===!0&&on.setGlobalState(j.clippingPlanes,A.state.camera)):A=null,ie.pop(),k=ie.length>0?ie[ie.length-1]:null,ce!==null&&ce.renderEnd()},this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=vt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),vt.get(e.texture).__webglTexture=t,vt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=vt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=vt.get(e);if(o.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(M.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)yt.setupRenderTarget(e);else if(o.__hasExternalTextures)yt.rebindTextures(e,vt.get(e.texture).__webglTexture,vt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&vt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);yt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=vt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&yt.useMultisampledRTT(e)===!1?vt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(et).multiplyScalar(we).round(),ve.copy(tt).multiplyScalar(we).round(),ye=nt;if(n!==0&&(r=le),N.bindFramebuffer(M.FRAMEBUFFER,r)&&N.drawBuffers(e,r),N.viewport(_e),N.scissor(ve),N.setScissorTest(ye),i){let r=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=vt.get(e.textures[r]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=vt.get(e.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let u=dr(o);if(u.__formatReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){P(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&M.readPixels(t,n,r,i,fn.convert(c),fn.convert(l),a)}finally{N.bindFramebuffer(M.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=vt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=N.getBoundFramebuffer(M.READ_FRAMEBUFFER);N.bindFramebuffer(M.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+s);let f=dr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.bufferData(M.PIXEL_PACK_BUFFER,a.byteLength,M.STREAM_READ),M.readPixels(t,n,r,i,fn.convert(u),fn.convert(d),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(M.READ_FRAMEBUFFER,o);let m=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(M,m,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,p),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,a),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(p),M.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;yt.setTexture2D(e,0),N.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,n,0,0,o,s,i,a),N.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=fn.convert(t.format),_=fn.convert(t.type),v;t.isData3DTexture?(yt.setTexture3D(t,0),v=M.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(yt.setTexture2DArray(t,0),v=M.TEXTURE_2D_ARRAY):(yt.setTexture2D(t,0),v=M.TEXTURE_2D),N.activeTexture(M.TEXTURE0),N.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(M.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(M.UNPACK_ROW_LENGTH),b=N.getParameter(M.UNPACK_IMAGE_HEIGHT),x=N.getParameter(M.UNPACK_SKIP_PIXELS),S=N.getParameter(M.UNPACK_SKIP_ROWS),C=N.getParameter(M.UNPACK_SKIP_IMAGES);N.pixelStorei(M.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(M.UNPACK_SKIP_PIXELS,l),N.pixelStorei(M.UNPACK_SKIP_ROWS,u),N.pixelStorei(M.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=vt.get(e),r=vt.get(t),h=vt.get(n.__renderTarget),g=vt.get(r.__renderTarget);N.bindFramebuffer(M.READ_FRAMEBUFFER,h.__webglFramebuffer),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(e).__webglTexture,i,d+n),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,vt.get(t).__webglTexture,a,m+n)),M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.DEPTH_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||vt.has(e)){let n=vt.get(e),r=vt.get(t);N.bindFramebuffer(M.READ_FRAMEBUFFER,ue),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,n.__webglTexture,i),T?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,r.__webglTexture,a),i===0?T?M.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):M.copyTexSubImage2D(v,a,f,p,l,u,o,s):M.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,M.COLOR_BUFFER_BIT,M.NEAREST);N.bindFramebuffer(M.READ_FRAMEBUFFER,null),N.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?M.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):M.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):M.texSubImage2D(M.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(M.UNPACK_ROW_LENGTH,y),N.pixelStorei(M.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(M.UNPACK_SKIP_PIXELS,x),N.pixelStorei(M.UNPACK_SKIP_ROWS,S),N.pixelStorei(M.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&M.generateMipmap(v),N.unbindTexture()},this.initRenderTarget=function(e){vt.get(e).__webglFramebuffer===void 0&&yt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?yt.setTextureCube(e,0):e.isData3DTexture?yt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?yt.setTexture2DArray(e,0):yt.setTexture2D(e,0),N.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,N.reset(),F.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bn._getDrawingBufferColorSpace(e),t.unpackColorSpace=bn._getUnpackColorSpace()}},B=(e,t)=>e+Math.random()*(t-e),h0=[[1130,.5,.1],[2740,.7,.13],[4180,.45,.09],[6350,.25,.05]],g0=[[410,.7,.07],[930,.8,.09],[1710,.4,.06],[2890,.2,.04]],_0=[[620,.8,.025],[1480,.5,.018],[2900,.25,.012]],v0=[[240,.9,.045],[610,.5,.03],[1320,.22,.016]],y0=[[4650,.5,.16],[6980,.6,.2],[9420,.35,.12],[12300,.18,.07]],b0=class{c;fx;white;brown;motorLoop;strings=new Map;room;speaker;engine=null;foot=1;constructor(e,t,n){this.c=e,this.fx=t;let r=e.sampleRate,i=(t,n)=>{let i=e.createBuffer(1,Math.floor(r*t),r);return n(i.getChannelData(0)),i};this.white=i(3,e=>{for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}),this.brown=i(6,e=>{let t=0;for(let n=0;n<e.length;n++)t=t*.985+(Math.random()*2-1)*.13,e[n]=t;let n=Math.floor(r*.5);for(let t=0;t<n;t++){let r=t/n;e[t]=e[t]*r+e[e.length-n+t]*(1-r)}}),this.motorLoop=i(1.2,e=>{let t=0;for(let n=0;n<44;n++){let i=Math.floor((n+B(-.1,.1))/44*e.length),a=B(.65,1)*(n%2?.8:1);for(let n=0;n<r*.055;n++){let o=n/r;t+=(Math.random()*2-1-t)*.22,e[(i+n+e.length)%e.length]+=a*(Math.sin(6.283*92*o)*Math.exp(-o*70)*.6+t*Math.exp(-o*95)*.8)}}});let a=e.createBuffer(2,Math.floor(r*.9),r);for(let e=0;e<2;e++){let t=a.getChannelData(e),n=0;for(let e=0;e<t.length;e++){let i=e/r;n+=(Math.random()*2-1-n)*(.12+.4*Math.exp(-i*7)),t[e]=i<.012?0:n*Math.exp(-i*6.5)}}let o=e.createConvolver();o.buffer=a;let s=e.createGain();s.gain.value=.5,o.connect(s),s.connect(t),this.room=o;let c=e.createBiquadFilter(),l=e.createBiquadFilter(),u=e.createBiquadFilter();c.type=`highpass`,c.frequency.value=230,l.type=`lowpass`,l.frequency.value=2300,l.Q.value=.4,u.type=`peaking`,u.frequency.value=880,u.gain.value=3,u.Q.value=.9,c.connect(u),u.connect(l),l.connect(n),this.speaker=c}at(e=0){return this.c.currentTime+e}out(e,t=0,n=.15){let r=this.c.createGain(),i=this.c.createStereoPanner();if(r.gain.value=e,i.pan.value=t,r.connect(i),i.connect(this.fx),n){let e=this.c.createGain();e.gain.value=n,i.connect(e),e.connect(this.room)}return r}air(e,t){let{c:n}=this,r=this.at(e.t),i=e.attack??.004,a=n.createBufferSource(),o=n.createBiquadFilter(),s=n.createGain();a.buffer=e.brown?this.brown:this.white,o.type=e.type??`bandpass`,o.Q.value=e.q??.7,o.frequency.setValueAtTime(e.hz,r),e.to&&o.frequency.exponentialRampToValueAtTime(e.to,r+e.dur),s.gain.setValueAtTime(0,r),s.gain.linearRampToValueAtTime(e.level,r+i),s.gain.setTargetAtTime(0,r+i,Math.max(.004,(e.dur-i)/4)),a.connect(o),o.connect(s),s.connect(t),a.start(r,B(0,1.2)),a.stop(r+e.dur*1.4+.03)}strike(e,t,n,r={}){let{c:i}=this,a=this.at(r.t),o=(r.pitch??1)*B(.95,1.05);for(let[s,c,l]of e){let e=i.createOscillator(),u=i.createGain(),d=l*(r.damp??1)*B(.8,1.2);e.frequency.value=Math.min(s*o*B(.985,1.015),17e3),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(t*c*B(.6,1),a+.0012),u.gain.setTargetAtTime(0,a+.0012,d),e.connect(u),u.connect(n),e.start(a),e.stop(a+d*7+.02)}this.air({t:r.t,attack:8e-4,dur:.012,level:t*(r.tick??.7),hz:e[1][0]*o*1.3,q:.6},n)}grit(e,t){let{c:n}=this,r=e.spread??1.8;for(let i=0;i<e.count;i++){let i=this.at((e.t??0)+Math.random()**(e.front??1.8)*e.dur),a=n.createBufferSource(),o=n.createBiquadFilter(),s=n.createGain(),c=B(.003,.016);a.buffer=this.white,o.type=`bandpass`,o.frequency.value=e.hz*r**B(-1,1),o.Q.value=B(.8,2.8),s.gain.setValueAtTime(e.level*Math.random()**2.2*1.6,i),s.gain.setTargetAtTime(0,i+8e-4,c/2.5),a.connect(o),o.connect(s),s.connect(t),a.start(i,B(0,2.9)),a.stop(i+c*3+.004)}}thud(e,t,n,r,i=0){this.air({t:i,attack:.004,dur:n,level:e,hz:t,to:t*.6,q:.5,type:`lowpass`,brown:!0},r)}string(e){let t=this.strings.get(e);if(t)return t;let n=this.c.sampleRate,r=(e=>440*2**((e-69)/12))(e),i=Math.floor(n*Math.min(3.2,1.4+90/r)),a=n/r,o=Math.floor(a-.5),s=a-.5-o;t=this.c.createBuffer(1,i,n);let c=t.getChannelData(0),l=new Float32Array(o+1),u=0,d=0,f=0;for(let e=0;e<=o;e++)u+=(Math.random()*2-1-u)*.42,l[e]=u;let p=Math.floor(o*.19),m=l.slice();for(let e=0;e<=o;e++)l[e]=m[e]-.75*m[(e+o+1-p)%(o+1)],f+=l[e];f/=o+1;for(let e=0;e<=o;e++)l[e]-=f;let h=.001**(1/(r*Math.min(3.4,1.5+110/r))),g=0;for(let e=0;e<i;e++){let t=l[g],n=l[(g+1)%(o+1)],r=t*(1-s)+d*s;d=t,c[e]=t,l[g]=h*.5*(r+(n*(1-s)+t*s)),g=(g+1)%(o+1)}let _=0;for(let e=0;e<i;e++)_=Math.max(_,Math.abs(c[e]));for(let e=0;e<i;e++)c[e]*=.9/_*Math.min(1,(i-e)/(n*.3));return this.strings.set(e,t),t}pluck(e,t,n,r,i=0){let{c:a}=this,o=a.createBufferSource(),s=a.createGain(),c=a.createBiquadFilter(),l=a.createBiquadFilter(),u=a.createStereoPanner();o.buffer=this.string(e),c.type=`peaking`,c.frequency.value=205,c.Q.value=1.1,c.gain.value=5,l.type=`lowpass`,l.frequency.value=3400+t*2500,s.gain.value=t,u.pan.value=i,o.connect(c),c.connect(l),l.connect(s),s.connect(u),u.connect(r),o.start(this.at(n))}sing(e,t,n,r,i=0){n*=.7;let{c:a}=this,o=this.at(),s=a.createOscillator(),c=a.createOscillator(),l=a.createGain(),u=a.createGain();for(let[n,i]of[[s,1],[c,2.003]])n.frequency.setValueAtTime(e*i*(1-r),o),n.frequency.linearRampToValueAtTime(e*i,o+t*.4),n.frequency.linearRampToValueAtTime(e*i*(1-r*.7),o+t*1.3);if(s.type=`triangle`,l.gain.value=.16,u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(n,o+.014),u.gain.setValueAtTime(n,o+t*.55),u.gain.setTargetAtTime(0,o+t*.55,t*.2),s.connect(u),c.connect(l),l.connect(u),u.connect(this.speaker),i){let e=a.createOscillator(),r=a.createGain();e.frequency.value=i,r.gain.value=n*.45,e.connect(r),r.connect(u.gain),e.start(o),r.gain.setTargetAtTime(0,o+t*.5,t*.15),e.stop(o+t*2)}s.start(o),c.start(o),s.stop(o+t*2),c.stop(o+t*2)}beep(e){let t=e.strength;if(e.flaggedFalse){this.air({attack:.006,dur:.07,level:.22,hz:620,q:1.4},this.speaker),this.sing(250,.05,.12,.2,47);return}let n={low:285,flat:440,mid:554,high:740}[e.tone],r=.15+t*.3;this.sing(n*(1+t*.12),.1+.05*(1-t),r,e.tone===`high`?.05:.08,e.tone===`low`?38:0)}pinpoint(e){this.sing(620+e*260,.035,.12+e*.14,.02)}step(e){this.foot=-this.foot;let t=this.out(B(.42,.6),this.foot*.08,.06);e?(this.air({attack:.03,dur:.17,level:.15,hz:1500,to:800,q:.5},t),this.grit({dur:.15,count:16,level:.07,hz:3e3,front:1.2},t),this.thud(.45,150,.1,t)):(this.thud(.75,190,.09,t),this.grit({t:.01,dur:.05,count:6,level:.1,hz:1500},t),this.air({t:.055,attack:.025,dur:.11,level:.075,hz:2300,to:1500,q:.5},t),this.grit({t:.06,dur:.1,count:10,level:.08,hz:2500},t))}dig(e,t){let n=Math.min(1,e/4),r=this.out(B(.85,1.1),B(-.12,.12),.1);t?(this.grit({dur:.14,count:18,level:.5,hz:1300-n*500,front:1},r),this.air({attack:.02,dur:.12,level:.26,hz:500-n*160,q:.6},r)):(this.air({attack:.035,dur:.17,level:.42,hz:1900-n*900,to:700-n*250,q:.7},r),this.grit({dur:.15,count:20,level:.3,hz:2100-n*800,front:1.1},r),this.thud(1,210-n*50,.13,r,.05),this.grit({t:.2,dur:.24,count:22+Math.round(n*8),level:.13,hz:1700-n*500},r),this.thud(.4,170,.1,r,.2),Math.random()<.12+n*.3&&this.strike(_0,.09,r,{t:B(.02,.12),pitch:B(.9,1.7)}))}setMotor(e){let{c:t}=this,n=this.at();if(e&&!this.engine){let e=t.createBufferSource(),r=t.createGain(),i=t.createBiquadFilter(),a=t.createBiquadFilter();e.buffer=this.motorLoop,e.loop=!0,i.type=`lowpass`,i.frequency.value=1500,a.type=`highpass`,a.frequency.value=55,e.playbackRate.setValueAtTime(.55,n),e.playbackRate.linearRampToValueAtTime(1.12,n+.22),e.playbackRate.linearRampToValueAtTime(1,n+.5),r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime(.2,n+.08),e.connect(i),i.connect(a),a.connect(r),r.connect(this.fx),e.start(n),this.engine={src:e,gain:r}}else if(!e&&this.engine){let{src:e,gain:t}=this.engine;this.engine=null,e.playbackRate.cancelScheduledValues(n),e.playbackRate.setTargetAtTime(.35,n,.14),t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(0,n+.06,.09),e.stop(n+.7)}}clank(){let e=this.out(.85,B(-.1,.1),.22);this.strike(h0,.13,e,{pitch:B(.88,1.12),tick:1.6}),this.strike(_0,.3,e,{pitch:B(.8,1.1)}),this.thud(.6,240,.07,e),this.grit({t:.03,dur:.12,count:7,level:.1,hz:2600},e)}crumble(){let e=this.out(.42,0,.2);this.thud(1.5,150,.45,e),this.air({attack:.03,dur:.5,level:.24,hz:900,to:320,q:.4},e),this.grit({dur:.75,count:60,level:.3,hz:1400,spread:2.4},e);for(let t=0;t<7;t++)this.strike(_0,B(.08,.26),e,{t:.03+t*B(.04,.085),pitch:B(.55,1.3)})}uncover(){let e=this.out(2.1,0,.3);for(let t of[0,.13])this.air({t,attack:.04,dur:.12,level:.16,hz:2400,to:1500,q:.5},e),this.grit({t,dur:.12,count:10,level:.1,hz:2700,front:1},e);this.strike(y0,.05,e,{t:.27,pitch:.62,tick:1}),this.strike(y0,.025,e,{t:.335,pitch:.64})}damage(){let e=this.out(1,0,.2);this.strike(v0,.3,e,{pitch:1.7,damp:.5,tick:2.4}),this.air({attack:.001,dur:.05,level:.5,hz:2600,to:1200,q:.6},e),this.strike(g0,.12,e,{t:.02,pitch:.85,damp:.7}),this.grit({t:.05,dur:.28,count:14,level:.16,hz:3200},e)}pickup(){let e=this.out(1,0,.08);this.air({attack:.05,dur:.15,level:.13,hz:1300,to:900,q:.5},e),this.air({t:.1,attack:.03,dur:.14,level:.1,hz:2e3,to:1100,q:.5},e),this.thud(.65,170,.12,e,.15),this.strike(h0,.014,e,{t:.18,pitch:1.2})}fanfare(e){if(e===`junk`){let e=this.out(1,0,.15);this.strike(g0,.17,e,{pitch:.9}),this.strike(g0,.08,e,{t:.13,pitch:.84,damp:.7}),this.thud(.4,180,.08,e);return}let t=this.out(1.9,0,.34),n=e=>e.forEach(([e,n,r],i)=>this.pluck(e,r*B(.92,1.05),n+B(0,.012),t,(i%3-1)*.16));if(e===`common`&&n([[64,.05,.3],[69,.21,.34]]),e===`uncommon`&&n([[57,.05,.32],[64,.19,.28],[69,.33,.3],[73,.47,.34]]),e===`rare`&&n([[45,.05,.36],[57,.07,.26],[64,.22,.28],[69,.37,.28],[73,.52,.3],[76,.67,.32],[81,.86,.3],[73,.88,.18]]),e===`legendary`){n([[50,.05,.34],[57,.09,.24],[62,.13,.24],[66,.17,.26],[52,.75,.34],[59,.79,.24],[64,.83,.24],[68,.87,.26]]),n([[45,1.5,.4],[52,1.54,.28],[57,1.58,.28],[61,1.62,.28],[64,1.66,.28],[69,1.7,.32],[76,2,.26],[73,2.2,.24],[81,2.42,.28]]);for(let e=0;e<9;e++)this.strike(y0,B(.008,.024),t,{t:1.62+e*B(.05,.11),pitch:B(.75,1.1)})}}coins(){let e=this.out(2.1,0,.14);for(let t=0;t<7;t++)this.strike(y0,B(.03,.075),e,{t:t*.055+B(0,.035),pitch:B(.72,1.12),damp:B(.35,.9),tick:1.1});this.thud(.22,260,.06,e,.02),this.thud(.18,260,.06,e,.21)}purchase(){let e=this.out(.9,0,.16);this.strike(v0,.22,e,{pitch:.9}),this.thud(.45,200,.08,e);for(let t of[.02,.09,.15])this.strike(y0,.05,e,{t,pitch:B(.7,.95),damp:.55});this.air({t:.26,attack:.09,dur:.24,level:.11,hz:1500,to:1e3,q:.6},e),this.strike(v0,.1,e,{t:.48,pitch:1.15})}click(){let e=this.out(1.6,0,.04);this.strike(v0,.085,e,{pitch:B(1.55,1.7),damp:.55,tick:.5})}deny(){let e=this.out(1,0,.06);for(let t of[0,.115])this.strike(v0,.17,e,{t,pitch:.72,damp:.8,tick:.3}),this.thud(.3,170,.06,e,t)}truck(){let{c:e}=this,t=this.out(.62,0,.12),n=this.at(.42);this.thud(1.3,200,.12,t),this.strike(g0,.09,t,{pitch:.7,damp:.6}),this.strike(h0,.02,t,{t:.03,pitch:.8,damp:.4});let r=e.createBufferSource(),i=e.createGain(),a=e.createBiquadFilter();r.buffer=this.motorLoop,r.loop=!0,a.type=`lowpass`,a.frequency.setValueAtTime(700,n),a.frequency.linearRampToValueAtTime(1100,n+.7),a.frequency.exponentialRampToValueAtTime(260,n+2.3),r.playbackRate.setValueAtTime(.3,n),r.playbackRate.linearRampToValueAtTime(.66,n+.16),r.playbackRate.linearRampToValueAtTime(.46,n+.5),r.playbackRate.linearRampToValueAtTime(.85,n+1.5),r.playbackRate.linearRampToValueAtTime(.66,n+2.4),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.36,n+.1),i.gain.setValueAtTime(.36,n+1),i.gain.setTargetAtTime(0,n+1.1,.45),r.connect(a),a.connect(i),i.connect(t),r.start(n),r.stop(n+3.2),this.air({t:.9,attack:.4,dur:1.7,level:.1,hz:1100,to:600,q:.4},t),this.grit({t:.85,dur:1.5,count:70,level:.13,hz:1900,front:1.4},t)}arrive(){let{c:e}=this,t=this.out(.55,0,.12),n=this.at(),r=e.createBufferSource(),i=e.createGain(),a=e.createBiquadFilter();r.buffer=this.motorLoop,r.loop=!0,a.type=`lowpass`,a.frequency.setValueAtTime(320,n),a.frequency.linearRampToValueAtTime(900,n+1),r.playbackRate.setValueAtTime(.74,n),r.playbackRate.linearRampToValueAtTime(.44,n+1.1),r.playbackRate.setValueAtTime(.44,n+1.45),r.playbackRate.linearRampToValueAtTime(.16,n+1.75),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.3,n+.9),i.gain.setValueAtTime(.3,n+1.45),i.gain.linearRampToValueAtTime(0,n+1.78),r.connect(a),a.connect(i),i.connect(t),r.start(n),r.stop(n+1.8),this.air({attack:.5,dur:1.2,level:.1,hz:800,to:1100,q:.4},t),this.grit({dur:1.1,count:60,level:.13,hz:1900,front:1},t),this.thud(1.2,200,.12,t,2.15),this.strike(g0,.08,t,{t:2.15,pitch:.7,damp:.6})}bird(){let{c:e}=this,t=this.out(B(.8,2.2),B(-.8,.8),.7),n=Math.floor(Math.random()*4),r=0,i=(n,i,a,o,s=0)=>{let c=this.at(r),l=e.createOscillator(),u=e.createGain();if(l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(i,c+a),s){let t=e.createOscillator(),r=e.createGain();t.frequency.value=s,r.gain.value=n*.05,t.connect(r),r.connect(l.frequency),t.start(c),t.stop(c+a+.05)}u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(o,c+a*.3),u.gain.linearRampToValueAtTime(0,c+a),l.connect(u),u.connect(t),l.start(c),l.stop(c+a+.02),r+=a},a=B(.88,1.12);if(n===0)for(let e=0;e<3;e++)i(4300*a,4150*a,.12,.02),r+=.05,i(3300*a,3250*a,.17,.02),r+=.1;else if(n===1){for(let e=0;e<9;e++)i((5200-e*210)*a,(4300-e*190)*a,.05,.008+e*.0014),r+=.045-e*.002;i(3e3*a,4300*a,.13,.018)}else if(n===2)i(2300*a,2650*a,.2,.022),r+=.04,i(2850*a,2350*a,.24,.022,24),r+=.05,i(3700*a,5200*a,.09,.008,60);else for(let e=0;e<2+Math.random()*3;e++)i(3900*a,3100*a,B(.05,.08),.017),r+=B(.12,.3)}gull(){let{c:e}=this,t=this.out(B(1.2,2.6),B(-.8,.8),.8);for(let n=0,r=0;n<2+Math.random()*3;n++){let n=this.at(r),i=B(.22,.36),a=e.createOscillator(),o=e.createBiquadFilter(),s=e.createGain(),c=B(820,980);a.type=`sawtooth`,a.frequency.setValueAtTime(c*.8,n),a.frequency.linearRampToValueAtTime(c*1.35,n+i*.25),a.frequency.linearRampToValueAtTime(c*.85,n+i),o.type=`bandpass`,o.frequency.value=2100,o.Q.value=1.6,s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(.028,n+.05),s.gain.linearRampToValueAtTime(0,n+i),a.connect(o),o.connect(s),s.connect(t),a.start(n),a.stop(n+i+.02),r+=i+B(.06,.16)}}cricket(){let{c:e}=this,t=this.out(B(.7,1.8),B(-.9,.9),.3),n=B(4200,4900);for(let r=0;r<3;r++)for(let i=0;i<3;i++){let a=this.at(r*.38+i*.034),o=e.createOscillator(),s=e.createGain();o.frequency.value=n,s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(.01,a+.007),s.gain.linearRampToValueAtTime(0,a+.024),o.connect(s),s.connect(t),o.start(a),o.stop(a+.03)}}bed(e){let{c:t}=this,n=this.at(),r=t.createGain(),i=[];r.gain.setValueAtTime(0,n),r.gain.linearRampToValueAtTime({waves:.5,wind:.45,desert:.5,forest:.7,birds:.7,town:.8}[e],n+2),r.connect(this.fx);let a=(e,a,o,s,c,l,u=`bandpass`,d=!1)=>{let f=t.createBufferSource(),p=t.createBiquadFilter(),m=t.createGain(),h=t.createStereoPanner();f.buffer=d?this.brown:this.white,f.loop=!0,f.playbackRate.value=B(.92,1.08),p.type=u,p.frequency.value=e,p.Q.value=a,m.gain.value=o,h.pan.value=l,s.forEach(r=>{let a=t.createOscillator(),s=t.createGain(),l=t.createGain();a.frequency.value=1/r,s.gain.value=o*c*.5,l.gain.value=e*c*.12,a.connect(s),s.connect(m.gain),a.connect(l),l.connect(p.frequency),a.start(n),i.push(a)}),f.connect(p),p.connect(m),m.connect(h),h.connect(r),f.start(n,B(0,2)),i.push(f)};switch(e){case`waves`:a(260,.5,.17,[9.5,14.3],.85,-.2,`lowpass`,!0),a(900,.4,.028,[9.5,6.7],.95,.25),a(3600,.4,.009,[9.5,5.1],.95,0);break;case`forest`:a(230,.5,.07,[11,17],.7,0,`lowpass`,!0),a(2600,.5,.009,[7.3,4.9],.85,-.4),a(3900,.6,.006,[6.1,9.7],.85,.45);break;case`wind`:a(300,.6,.17,[8.1,13.7],.8,-.2,`lowpass`,!0),a(520,3.2,.03,[6.3,10.9],.9,.3),a(860,4,.012,[5.2,9.1],.95,-.4);break;case`desert`:a(260,.5,.12,[12,19],.8,.1,`lowpass`,!0),a(700,2.4,.013,[8.7,13],.9,-.3),a(4600,.7,.004,[5.7,11],.9,.3);break;default:a(240,.5,e===`town`?.05:.07,[10,16],.7,0,`lowpass`,!0),a(3e3,.5,.005,[6.7,9.3],.85,.3)}return{stop:()=>{let e=this.at();r.gain.cancelScheduledValues(e),r.gain.setTargetAtTime(0,e,.4),i.forEach(t=>t.stop(e+2))}}}},x0=new URL(`Dust and Gold-SGYAJf5C.m4a`,import.meta.url).href,S0=class{settings;ctx=null;master;music;fx;det;foley=null;amb=null;ambience=null;track=null;trackGain;chirp=0;night=0;constructor(e){this.settings=e}unlock(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume(),this.track?.paused&&this.playTrack();return}let e;try{e=new AudioContext}catch{return}this.ctx=e;let t=e.createDynamicsCompressor();t.connect(e.destination);let n=t=>{let n=e.createGain();return n.connect(t),n};if(this.master=n(t),this.music=n(this.master),this.fx=n(this.master),this.det=n(this.master),this.foley=new b0(e,this.fx,this.det),this.apply(this.settings),this.startMusic(e),this.ambience){let e=this.ambience;this.ambience=null,this.setAmbience(e)}}apply(e){if(this.settings=e,!this.ctx)return;let t=(e,t)=>e.gain.setTargetAtTime(t*t,this.ctx.currentTime,.05);t(this.master,e.master),t(this.music,e.music*.75),t(this.fx,e.effects),t(this.det,e.detector*.72)}beep(e){this.foley?.beep(e)}pinpoint(e){this.foley?.pinpoint(e)}step(e){this.foley?.step(e)}dig(e,t){this.foley?.dig(e,t)}setMotor(e){this.foley?.setMotor(e)}clank(){this.foley?.clank()}crumble(){this.foley?.crumble()}uncover(){this.foley?.uncover()}damage(){this.foley?.damage()}pickup(){this.foley?.pickup()}fanfare(e){this.foley?.fanfare(e)}coins(){this.foley?.coins()}purchase(){this.foley?.purchase()}click(){this.foley?.click()}deny(){this.foley?.deny()}truck(){this.foley?.truck()}arrive(){this.foley?.arrive()}setAmbience(e){e!==this.ambience&&(this.ambience=e,this.mixMusic(),this.amb?.stop(),this.amb=null,this.foley&&e&&(this.amb=this.foley.bed(e)))}startMusic(e){let t=this.track=new Audio(x0);t.loop=!0,this.trackGain=e.createGain(),this.trackGain.connect(this.music),this.mixMusic(),e.createMediaElementSource(t).connect(this.trackGain),document.addEventListener(`visibilitychange`,()=>{document.hidden?t.pause():this.playTrack()}),this.playTrack()}playTrack(){document.hidden||this.track?.play().catch(()=>{})}mixMusic(){this.ctx&&this.track&&this.trackGain.gain.setTargetAtTime(this.ambience===`town`?1:.7,this.ctx.currentTime,.8)}update(e){let t=this.ctx;t&&t.state===`running`&&(this.chirp-=e,this.chirp>0||!this.foley||(this.chirp=2.5+Math.random()*6,this.night>.4?(this.chirp=1.3+Math.random(),this.foley.cricket()):this.ambience===`birds`||this.ambience===`forest`||this.ambience===`town`?this.foley.bird():this.ambience===`waves`&&(this.chirp+=5,this.foley.gull())))}},C0=class{keys=new Set;mouse={x:0,y:0,down:!1,tapped:!1,inside:!1};enabled=!1;onKey=()=>{};onWheel=()=>{};constructor(e){addEventListener(`keydown`,e=>{if(e.target.matches?.(`input, textarea, select`))return;let t=this.enabled;e.repeat||this.onKey(e.code),(t||this.enabled)&&[`Space`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Tab`].includes(e.code)&&e.preventDefault(),this.enabled&&this.keys.add(e.code)}),addEventListener(`keyup`,e=>{this.enabled&&e.code===`Space`&&e.preventDefault(),this.keys.delete(e.code)}),addEventListener(`blur`,()=>this.reset()),addEventListener(`mousemove`,t=>{this.mouse.x=t.clientX,this.mouse.y=t.clientY,this.mouse.inside=t.target===e}),e.addEventListener(`mousedown`,e=>{e.button===0&&this.enabled&&(document.activeElement?.blur?.(),this.mouse.x=e.clientX,this.mouse.y=e.clientY,this.mouse.down=this.mouse.tapped=this.mouse.inside=!0)}),addEventListener(`mouseup`,()=>{this.mouse.down=!1}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.onWheel(Math.sign(e.deltaY)*Math.min(.12,Math.abs(e.deltaY)*.002))},{passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}reset(){this.keys.clear(),this.mouse.down=this.mouse.tapped=!1}get axis(){let e=this.keys.has(`KeyA`)||this.keys.has(`ArrowLeft`);return(this.keys.has(`KeyD`)||this.keys.has(`ArrowRight`)?1:0)-!!e}get sweep(){return this.keys.has(`Space`)}},w0={startMoney:40,pawnRate:.82,pawnUnappraisedRate:.72,appraisalFeeRate:.05,appraisalFeeMin:12,auctionFeeRate:.08,auctionRange:[.72,1.75],restoreCostRate:.1,restoreCostMin:10,marketMin:.6,marketMax:1.7,marketHistory:14,lanternSeconds:60,stamina:{max:100,regen:13,exhaustedSlowdown:2.4},player:{speed:3.9,climb:1.9,climbGloves:2.9,reach:1.7,detectSpeed:.62},depthResistance:.13,beyondMaxDepthFactor:.12},T0={iron:{name:`Iron`,id:8,corrodes:1,color:8014387},steel:{name:`Steel`,id:17,corrodes:.8,color:9277844},aluminium:{name:`Aluminium`,id:33,corrodes:.3,color:0xc4c9cc},nickel:{name:`Nickel`,id:38,corrodes:.3,color:0xb5b1a3},gold:{name:`Gold`,id:47,corrodes:0,color:0xffc53d},lead:{name:`Lead`,id:55,corrodes:.4,color:7238784},bronze:{name:`Bronze`,id:66,corrodes:.45,color:0xb07a3c},copper:{name:`Copper`,id:78,corrodes:.5,color:0xc96f43},silver:{name:`Silver`,id:90,corrodes:.2,color:0xdfe5ea}},E0={junk:{name:`Junk`,color:`#9a8f7e`,order:0},common:{name:`Common`,color:`#7da453`,order:1},uncommon:{name:`Uncommon`,color:`#3f93b5`,order:2},rare:{name:`Rare`,color:`#a25bc4`,order:3},legendary:{name:`Legendary`,color:`#eb9b1c`,order:4}},ev={junk:`Scrap`,coins:`Coins`,jewelry:`Jewelry`,relics:`Relics`,gold:`Gold`,curios:`Curios`},tv=e=>e,nv=[tv({id:`cap`,name:`Bottle Cap`,category:`junk`,rarity:`junk`,value:[1,2],weight:.01,size:.13,slots:1,metal:`steel`,depth:[.2,.9],desc:`Crown cork from a beer bottle. The lining has gone.`,model:`cap`,tags:[`modern`,`sea`],weightFactor:1.4}),tv({id:`nail`,name:`Rusty Nail`,category:`junk`,rarity:`junk`,value:[1,2],weight:.02,size:.14,slots:1,metal:`iron`,depth:[.2,1.4],desc:`Hand-forged, square in section, bent at the tip.`,model:`nail`,tags:[`rural`,`village`,`noble`,`mining`],weightFactor:1.5}),tv({id:`can`,name:`Tin Can`,category:`junk`,rarity:`junk`,value:[2,4],weight:.1,size:.2,slots:1,metal:`steel`,depth:[.3,1.3],desc:`Opened with a knife. Traces of the label remain.`,model:`can`,tags:[`modern`,`wild`,`mining`,`desert`,`sea`]}),tv({id:`scrap`,name:`Scrap Metal`,category:`junk`,rarity:`junk`,value:[4,9],weight:1.5,size:.24,slots:1,metal:`iron`,depth:[.4,1.8],desc:`Cast fragment, probably from a plough or stove.`,model:`scrap`,tags:[`rural`,`village`,`mining`,`modern`,`desert`,`ancient`]}),tv({id:`hammer`,name:`Old Hammer`,category:`junk`,rarity:`junk`,value:[6,14],weight:1.1,size:.26,slots:1,metal:`iron`,depth:[.4,1.8],desc:`Claw hammer head. The handle has rotted away.`,model:`hammer`,tags:[`rural`,`village`,`mining`,`noble`]}),tv({id:`foil`,name:`Aluminum Foil`,category:`junk`,rarity:`junk`,value:[1,1],weight:.01,size:.13,slots:1,metal:`aluminium`,depth:[.15,.7],desc:`Folded kitchen foil. Gives nearly the same reading as gold.`,model:`foil`,tags:[`modern`,`sea`,`wild`,`rural`,`desert`],weightFactor:1.3}),tv({id:`musket`,name:`Lead Shot`,category:`junk`,rarity:`junk`,value:[3,8],weight:.05,size:.12,slots:1,metal:`lead`,depth:[.4,1.6],period:`18th century`,desc:`Musket ball, flattened on one side by impact.`,model:`nugget`,tags:[`wild`,`noble`,`ancient`,`rural`]}),tv({id:`moderncoin`,name:`Modern Coins`,category:`coins`,rarity:`common`,value:[12,26],weight:.05,size:.15,slots:1,metal:`nickel`,depth:[.2,1.1],desc:`Loose change, a few decades old.`,model:`coins`,tags:[`modern`,`sea`],weightFactor:1.6}),tv({id:`copperpenny`,name:`Copper Penny`,category:`coins`,rarity:`common`,value:[16,34],weight:.02,size:.14,slots:1,metal:`copper`,depth:[.3,1.4],period:`19th century`,desc:`The date is worn, but the portrait is still clear.`,model:`coin`,tags:[`modern`,`rural`,`village`,`noble`],weightFactor:1.4}),tv({id:`horseshoe`,name:`Lucky Horseshoe`,category:`curios`,rarity:`common`,value:[18,36],weight:.6,size:.25,slots:1,metal:`iron`,depth:[.4,1.5],period:`19th century`,desc:`Fits a working horse. Two nails are still in place.`,model:`horseshoe`,tags:[`rural`,`village`,`wild`,`mining`]}),tv({id:`spoon`,name:`Silver-Plated Spoon`,category:`curios`,rarity:`common`,value:[20,42],weight:.05,size:.18,slots:1,metal:`nickel`,depth:[.3,1.4],period:`Edwardian`,desc:`Teaspoon with a shell pattern. The plating is worn at the bowl.`,model:`spoon`,tags:[`modern`,`village`,`noble`,`rural`]}),tv({id:`key`,name:`Iron Key`,category:`curios`,rarity:`common`,value:[18,40],weight:.1,size:.18,slots:1,metal:`iron`,depth:[.3,1.6],period:`18th century`,desc:`Large door key with a kidney-shaped bow.`,model:`key`,tags:[`village`,`noble`,`rural`,`ancient`]}),tv({id:`kettle`,name:`Copper Kettle`,category:`curios`,rarity:`common`,value:[34,70],weight:1.4,size:.3,slots:2,metal:`copper`,depth:[.6,1.9],period:`19th century`,desc:`Riveted copper. The spout is dented and the lid is missing.`,model:`kettle`,tags:[`village`,`mining`,`wild`,`rural`,`desert`]}),tv({id:`costumering`,name:`Costume Ring`,category:`jewelry`,rarity:`common`,value:[14,38],weight:.01,size:.13,slots:1,metal:`nickel`,depth:[.2,1],desc:`Plated band with a glass stone.`,model:`gemring`,tags:[`modern`,`sea`]}),tv({id:`bronzebuckle`,name:`Bronze Buckle`,category:`relics`,rarity:`common`,value:[28,60],weight:.08,size:.16,slots:1,metal:`bronze`,depth:[.5,1.9],period:`Medieval`,desc:`Belt buckle with traces of gilding.`,model:`brooch`,tags:[`ancient`,`noble`,`wild`,`desert`]}),tv({id:`silvercoin`,name:`Silver Half Dollar`,category:`coins`,rarity:`uncommon`,value:[60,130],weight:.03,size:.16,slots:1,metal:`silver`,depth:[.5,1.9],period:`1890s`,desc:`90 percent silver. Little wear on the reverse.`,model:`coin`,tags:[`modern`,`rural`,`village`,`noble`,`mining`,`sea`],weightFactor:1.6}),tv({id:`wristwatch`,name:`Steel Wristwatch`,category:`jewelry`,rarity:`uncommon`,value:[55,150],weight:.08,size:.17,slots:1,metal:`steel`,depth:[.3,1.4],period:`1960s`,desc:`Hand-wound. Stopped at 4:17.`,model:`watch`,tags:[`modern`,`sea`,`wild`]}),tv({id:`silverlocket`,name:`Silver Locket`,category:`jewelry`,rarity:`uncommon`,value:[80,190],weight:.03,size:.16,slots:1,metal:`silver`,depth:[.4,1.7],period:`Victorian`,desc:`Opens to two painted portraits, both still legible.`,model:`necklace`,tags:[`modern`,`sea`,`village`,`noble`]}),tv({id:`bell`,name:`Bronze Hand Bell`,category:`curios`,rarity:`uncommon`,value:[90,200],weight:.9,size:.26,slots:2,metal:`bronze`,depth:[.7,2.2],period:`18th century`,desc:`Table bell for calling servants. The clapper is intact.`,model:`bell`,tags:[`village`,`noble`,`rural`,`desert`]}),tv({id:`compass`,name:`Brass Field Compass`,category:`curios`,rarity:`uncommon`,value:[100,220],weight:.2,size:.18,slots:1,metal:`copper`,depth:[.5,2],period:`1840s`,desc:`Surveyor's compass. The needle still settles north.`,model:`compass`,tags:[`sea`,`wild`,`mining`,`desert`]}),tv({id:`roman_coin`,name:`Bronze Sestertius`,category:`coins`,rarity:`uncommon`,value:[110,240],weight:.03,size:.17,slots:1,metal:`bronze`,depth:[.9,2.6],period:`Roman, 2nd century`,desc:`Struck in Rome. Emperor on the front, Fortuna on the back.`,model:`coin`,tags:[`ancient`,`rural`,`wild`,`desert`]}),tv({id:`dagger`,name:`Bronze Dagger`,category:`relics`,rarity:`uncommon`,value:[140,320],weight:.5,size:.28,slots:1,metal:`bronze`,depth:[1,2.7],period:`Bronze Age`,desc:`Leaf-shaped blade with four rivet holes at the grip.`,model:`dagger`,tags:[`ancient`,`wild`,`desert`]}),tv({id:`goldflake`,name:`Small Gold Nugget`,category:`gold`,rarity:`uncommon`,value:[120,280],weight:.02,size:.13,slots:1,metal:`gold`,depth:[.7,2.4],desc:`River-worn gold, about 20 grams.`,model:`nugget`,tags:[`mining`,`wild`,`desert`],weightFactor:1.4}),tv({id:`goblet`,name:`Pewter Goblet`,category:`relics`,rarity:`uncommon`,value:[90,210],weight:.6,size:.24,slots:1,metal:`lead`,depth:[.7,2.2],period:`17th century`,desc:`Tavern cup with the maker's mark under the foot.`,model:`cup`,tags:[`noble`,`village`,`ancient`]}),tv({id:`goldring`,name:`Gold Wedding Ring`,category:`jewelry`,rarity:`rare`,value:[320,680],weight:.01,size:.14,slots:1,metal:`gold`,depth:[.6,1.9],desc:`Plain band, engraved inside with two initials and a date.`,model:`ring`,tags:[`modern`,`sea`,`village`,`noble`],weightFactor:1.5}),tv({id:`goldcoin`,name:`Gold Eagle Coin`,category:`coins`,rarity:`rare`,value:[480,980],weight:.03,size:.16,slots:1,metal:`gold`,depth:[1,2.8],period:`1870s`,desc:`Ten-dollar piece from the San Francisco mint.`,model:`coin`,tags:[`rural`,`mining`,`village`,`desert`,`sea`]}),tv({id:`nugget`,name:`Gold Nugget`,category:`gold`,rarity:`rare`,value:[620,1500],weight:.12,size:.17,slots:1,metal:`gold`,depth:[1.2,3.4],desc:`Smooth and heavy, with quartz still attached.`,model:`nugget`,tags:[`mining`,`wild`,`desert`],weightFactor:1.5}),tv({id:`emeraldring`,name:`Emerald Signet Ring`,category:`jewelry`,rarity:`rare`,value:[700,1600],weight:.02,size:.15,slots:1,metal:`gold`,depth:[1,2.9],period:`Georgian`,desc:`Carved with a crest. Used to seal letters in wax.`,model:`gemring`,tags:[`noble`,`sea`,`village`]}),tv({id:`fibula`,name:`Gilded Brooch`,category:`relics`,rarity:`rare`,value:[600,1400],weight:.05,size:.18,slots:1,metal:`silver`,depth:[1.2,3.1],period:`Early medieval`,desc:`Two animals, each biting the other. Silver under the gilding.`,model:`brooch`,tags:[`ancient`,`wild`,`rural`,`noble`]}),tv({id:`helmet`,name:`Legionary Helmet`,category:`relics`,rarity:`rare`,value:[1100,2600],weight:2.2,size:.38,slots:3,metal:`bronze`,depth:[1.6,3.7],period:`Roman, 1st century`,desc:`Infantry pattern. One cheek guard survives.`,model:`helmet`,tags:[`ancient`,`rural`,`desert`,`wild`]}),tv({id:`raredollar`,name:`Misprinted Silver Dollar`,category:`coins`,rarity:`rare`,value:[800,1900],weight:.03,size:.17,slots:1,metal:`silver`,depth:[.9,2.6],period:`1804`,desc:`The eagle was struck twice. Four others are known.`,model:`coin`,tags:[`modern`,`village`,`noble`,`mining`],weightFactor:.6}),tv({id:`pocketwatch`,name:`Gold Pocket Watch`,category:`jewelry`,rarity:`rare`,value:[650,1400],weight:.12,size:.18,slots:1,metal:`gold`,depth:[.9,2.6],period:`1880s`,desc:`Hunter case, signed movement. It still runs.`,model:`compass`,tags:[`noble`,`mining`,`village`,`modern`],weightFactor:.8}),tv({id:`mask`,name:`Ceremonial Mask`,category:`relics`,rarity:`rare`,value:[1400,3200],weight:1.2,size:.34,slots:2,metal:`copper`,depth:[1.8,4.2],period:`c. 900 BC`,desc:`Beaten copper with inlaid eyes. Made to be worn.`,model:`mask`,tags:[`ancient`,`desert`]}),tv({id:`chest`,name:`Buried Treasure Chest`,category:`gold`,rarity:`legendary`,value:[3800,8500],weight:24,size:.55,slots:5,metal:`gold`,depth:[2,4.4],period:`18th century`,desc:`Iron-bound oak, still locked. Something shifts inside.`,model:`chest`,tags:[`sea`,`wild`,`village`,`noble`,`modern`]}),tv({id:`hoard`,name:`Ancient Coin Hoard`,category:`coins`,rarity:`legendary`,value:[4500,9800],weight:9,size:.45,slots:4,metal:`silver`,depth:[1.9,4.4],period:`Roman, 3rd century`,desc:`Several hundred coins in a broken pot, buried in one go.`,model:`hoard`,tags:[`ancient`,`rural`,`wild`,`desert`,`village`]}),tv({id:`crown`,name:`The Drowned Crown`,category:`relics`,rarity:`legendary`,value:[12e3,26e3],weight:1.6,size:.36,slots:2,metal:`gold`,depth:[2.8,5.6],period:`7th century`,desc:`Gold circlet with garnets and sapphires. The chronicles say it was lost at a river crossing.`,model:`crown`,tags:[`ancient`,`noble`,`sea`],weightFactor:.55}),tv({id:`idol`,name:`Golden Sun Idol`,category:`relics`,rarity:`legendary`,value:[15e3,32e3],weight:3.8,size:.4,slots:3,metal:`gold`,depth:[3,6.2],period:`c. 1400 BC`,desc:`Cast in one piece. The face is worn smooth by hands.`,model:`idol`,tags:[`ancient`,`desert`],weightFactor:.7}),tv({id:`motherlode`,name:`Mother Lode Nugget`,category:`gold`,rarity:`legendary`,value:[9e3,24e3],weight:11,size:.44,slots:3,metal:`gold`,depth:[2.8,6.2],desc:`Eleven kilograms in a single piece.`,model:`nugget`,tags:[`mining`,`wild`]}),tv({id:`kingsword`,name:`The Wanderer's Sword`,category:`relics`,rarity:`legendary`,value:[7e3,16e3],weight:1.9,size:.5,slots:3,metal:`steel`,depth:[2.2,5],period:`9th century`,desc:`Pattern-welded, with runes along the fuller. It reads as iron, so most people walk past it.`,model:`sword`,tags:[`ancient`,`wild`,`rural`],weightFactor:.8}),tv({id:`skydisc`,name:`Star-Reader Disc`,category:`relics`,rarity:`legendary`,value:[16e3,38e3],weight:2.1,size:.4,slots:2,metal:`bronze`,depth:[2.8,5.8],period:`c. 1600 BC`,desc:`Bronze inlaid with gold: sun, moon and thirty-two stars.`,model:`disc`,tags:[`ancient`,`desert`,`wild`],weightFactor:.4}),tv({id:`goldbar`,name:`Stagecoach Gold Bar`,category:`gold`,rarity:`legendary`,value:[6500,13e3],weight:12.4,size:.34,slots:3,metal:`gold`,depth:[2,4.6],period:`1870s`,desc:`Assay stamp and serial number match a robbery reported in 1874.`,model:`bar`,tags:[`mining`,`desert`,`rural`,`modern`],weightFactor:.8})],rv=new Map(nv.map(e=>[e.id,e]));function iv(e){let t=rv.get(e);if(!t)throw Error(`Unknown treasure: ${e}`);return t}var av=[{id:`pockets`,name:`Lost from pockets`,blurb:`Everyday losses from the last 150 years`,items:[`moderncoin`,`copperpenny`,`silvercoin`,`wristwatch`],reward:500},{id:`parlour`,name:`The parlour`,blurb:`Household goods from one village`,items:[`spoon`,`key`,`kettle`,`bell`,`goblet`],reward:1500},{id:`promises`,name:`Given and lost`,blurb:`Rings and keepsakes`,items:[`costumering`,`silverlocket`,`goldring`,`emeraldring`],reward:5e3},{id:`legion`,name:`The garrison`,blurb:`Equipment and pay of a Roman garrison`,items:[`roman_coin`,`dagger`,`helmet`,`hoard`],reward:18e3},{id:`fever`,name:`Goldfields`,blurb:`Gold from flake to bullion`,items:[`goldflake`,`nugget`,`goldcoin`,`goldbar`,`motherlode`],reward:4e4},{id:`kings`,name:`Kings and gods`,blurb:`Regalia and ritual objects`,items:[`mask`,`crown`,`idol`,`skydisc`,`kingsword`],reward:12e4}],ov=[1,2,3],sv=e=>`buried-fortune/save-${e}`,cv=`buried-fortune/settings`;function lv(e=Math.floor(Math.random()*1e9)){let t={};for(let e of Object.keys(ev))t[e]=[1];return{version:1,money:w0.startMoney,day:1,seed:e,detector:`d1`,digger:`s1`,ownedDetectors:[`d1`],ownedDiggers:[`s1`],accessories:[],permits:[`park`],stash:[],auctions:[],journal:{},museum:[],setsClaimed:[],market:t,headline:`Metal detecting now allowed in Willow Park.`,ledger:[],stats:{expeditions:0,found:0,holes:0,earned:0,spent:0,bestFind:0,bestFindName:``},tutorialDone:!1}}var uv=()=>({master:.8,music:.5,effects:.8,detector:.7,shadows:!0}),dv=class{store;constructor(e){this.store=e}load(e){try{let t=this.store.getItem(sv(e));if(!t)return null;let n=JSON.parse(t);if(!n||n.version!==1||typeof n.money!=`number`)return null;let r=lv(n.seed);return{...r,...n,stats:{...r.stats,...n.stats},market:{...r.market,...n.market}}}catch{return null}}save(e,t){try{return this.store.setItem(sv(e),JSON.stringify(t)),!0}catch{return!1}}remove(e){try{this.store.removeItem(sv(e))}catch{}}loadSettings(){try{return{...uv(),...JSON.parse(this.store.getItem(cv)??`{}`)}}catch{return uv()}}saveSettings(e){try{this.store.setItem(cv,JSON.stringify(e))}catch{}}},fv=[{id:`park`,name:`Willow Park`,blurb:`Town park, open since 1880`,history:`Fairs, picnics and football for well over a century. Expect coins, and plenty of bottle caps.`,challenge:`Soft ground. A lot of scrap.`,permit:0,fee:0,duration:165,width:84,density:3.4,rarity:{junk:40,common:44,uncommon:14,rare:1.9,legendary:.05},tags:{modern:1,rural:.15},depthScale:1,provenance:1,mineralization:.08,corrosion:.35,maxSlope:5,rocks:.5,roots:.8,roughness:.35,mapPos:[18,62],layers:[{color:7031344,hardness:.8,until:.9},{color:9200185,hardness:1,until:2.3},{color:0xa87f4f,hardness:1.35,until:4.4},{color:7827562,hardness:2,until:99}],theme:{skyTop:6269135,skyBottom:0xf6e6c0,sun:0xfff0cc,hills:[8365658,9680244,0xaecb9c],grass:[7314492,0x9dbb4d],grassAmount:1,props:[[`oak`,9],[`birch`,6],[`bush`,12],[`bench`,5],[`lamp`,5],[`rock`,3]],ambience:`birds`}},{id:`farm`,name:`Harrow Farm`,blurb:`Arable fields on an old droving road`,history:`Ploughed since Roman times. Drovers camped along the east field.`,challenge:`Iron from old machinery hides better signals.`,permit:180,fee:25,duration:180,width:112,density:3,rarity:{junk:40,common:34,uncommon:21,rare:4.6,legendary:.25},tags:{rural:1,village:.2,ancient:.12},depthScale:1.05,provenance:1.05,mineralization:.18,corrosion:.45,maxSlope:4.5,rocks:.8,roots:.3,roughness:.25,mapPos:[31,40],layers:[{color:5519402,hardness:.7,until:1.2},{color:8212785,hardness:1,until:2.6},{color:0xa06f3f,hardness:1.4,until:4.6},{color:7037529,hardness:2.1,until:99}],theme:{skyTop:6135241,skyBottom:0xffe0a8,sun:0xffe8b0,hills:[0xc9a94e,0xb3b565,0xa9bf86],grass:[0xa89a3f,0xd6b551],grassAmount:.9,props:[[`hay`,9],[`fence`,14],[`barn`,2],[`oak`,4],[`bush`,6]],ambience:`birds`}},{id:`beach`,name:`Gullwing Beach`,blurb:`Sandy bay with two wrecks offshore`,history:`Storms bring cargo ashore from the wrecks. Jewellery turns up near the old bathing huts.`,challenge:`Loose sand slides back into the hole.`,permit:600,fee:60,duration:180,width:116,density:3.2,rarity:{junk:38,common:31,uncommon:23,rare:7.2,legendary:.8},tags:{sea:1,modern:.35},depthScale:1.1,provenance:1.05,mineralization:.42,corrosion:.5,maxSlope:1.35,rocks:.4,roots:0,roughness:.3,mapPos:[14,82],layers:[{color:0xe6c98d,hardness:.5,until:1.3},{color:0xd2ab6c,hardness:.62,until:2.8},{color:0xb08a58,hardness:.9,until:4.4},{color:7565420,hardness:1.8,until:99}],theme:{skyTop:4169673,skyBottom:0xffeccb,sun:0xfff3d6,hills:[4957108,6271935,8832457],grass:[0xc2b46a,0xddcb85],grassAmount:.12,props:[[`palm`,9],[`umbrella`,6],[`boat`,3],[`rock`,7],[`reeds`,9]],ambience:`waves`,sea:!0}},{id:`forest`,name:`Hollowroot Forest`,blurb:`Old woodland, thick with roots`,history:`An outlaw band wintered here for eleven years and hid what it stole.`,challenge:`Roots slow down every hole.`,permit:1500,fee:130,duration:190,width:124,density:2.7,rarity:{junk:33,common:30,uncommon:25,rare:10.4,legendary:1.4},tags:{wild:1,ancient:.15},depthScale:1.18,provenance:1.1,mineralization:.25,corrosion:.55,maxSlope:5,rocks:1,roots:3.4,roughness:.7,mapPos:[44,60],layers:[{color:4403487,hardness:.8,until:1.1},{color:6571307,hardness:1.1,until:2.6},{color:8873023,hardness:1.5,until:4.8},{color:6185568,hardness:2.2,until:99}],theme:{skyTop:5214103,skyBottom:0xe4e7b8,sun:0xf6efb8,hills:[4485194,6064736,9022348],grass:[5012026,8035141],grassAmount:1,props:[[`pine`,38],[`oak`,12],[`deadtree`,4],[`bush`,14],[`rock`,8]],ambience:`forest`}},{id:`village`,name:`Old Merrow`,blurb:`Abandoned in 1742`,history:`The villagers left in one night. The church bell and the tax strongbox were never found.`,challenge:`Rubble, nails and buried walls.`,permit:4200,fee:320,duration:200,width:130,density:3.6,rarity:{junk:39,common:23,uncommon:24,rare:12,legendary:2},tags:{village:1,rural:.2},depthScale:1.22,provenance:1.2,mineralization:.35,corrosion:.55,maxSlope:4,rocks:2.6,roots:.8,roughness:.4,mapPos:[58,38],layers:[{color:5982780,hardness:1,until:1},{color:8020039,hardness:1.2,until:2.6},{color:9861720,hardness:1.5,until:4.8},{color:6709855,hardness:2.3,until:99}],theme:{skyTop:7179430,skyBottom:0xf0d3b0,sun:0xffdcb0,hills:[8358485,9935212,0xb0ad8c],grass:[8358978,0xaba454],grassAmount:.85,props:[[`ruinhouse`,7],[`well`,2],[`deadtree`,7],[`fence`,9],[`bush`,8],[`rock`,6]],ambience:`wind`}},{id:`estate`,name:`Ashcombe Estate`,blurb:`Private grounds of a country house`,history:`Lord Ashcombe buried the family silver in 1645 and died before he could tell anyone where.`,challenge:`High site fee. The best finds are deep.`,permit:12e3,fee:850,duration:200,width:130,density:2.7,rarity:{junk:27,common:23,uncommon:29,rare:17.5,legendary:3.3},tags:{noble:1,village:.1},depthScale:1.25,provenance:1.4,mineralization:.2,corrosion:.35,maxSlope:5,rocks:.9,roots:1.3,roughness:.2,mapPos:[72,60],layers:[{color:5585450,hardness:.9,until:1.1},{color:8805176,hardness:1.1,until:2.8},{color:0xb08a5a,hardness:1.5,until:5},{color:8222320,hardness:2.3,until:99}],theme:{skyTop:6989516,skyBottom:0xffe2c4,sun:0xffecc8,hills:[7182930,8826220,0xa6c394],grass:[6067264,8564814],grassAmount:.9,props:[[`manor`,1],[`hedge`,14],[`statue`,5],[`oak`,7],[`lamp`,4],[`bench`,3]],ambience:`birds`}},{id:`valley`,name:`Stormpeak Valley`,blurb:`High pasture below the pass`,history:`An avalanche buried a mule train here in 1861. It was carrying a mine payroll.`,challenge:`Very rocky. Bring a shovel that breaks stone.`,permit:26e3,fee:1700,duration:210,width:136,density:2.5,rarity:{junk:24,common:19,uncommon:31,rare:21,legendary:4.6},tags:{mining:.8,wild:.6},depthScale:1.3,provenance:1.5,mineralization:.6,corrosion:.4,maxSlope:4,rocks:4.4,roots:.6,roughness:1,mapPos:[63,16],layers:[{color:6181189,hardness:1.2,until:.9},{color:8153688,hardness:1.5,until:2.4},{color:9405818,hardness:1.9,until:4.6},{color:6448492,hardness:2.7,until:99}],theme:{skyTop:5080760,skyBottom:0xdfeaf0,sun:0xfffaf0,hills:[6586719,8163219,0xa7b9c4],grass:[7311186,0x9aa96a],grassAmount:.7,props:[[`pine`,16],[`rock`,24],[`bush`,6],[`tent`,1]],ambience:`wind`,mountains:!0}},{id:`desert`,name:`Sunscar Desert`,blurb:`Dry crossing on the old spice road`,history:`Caravans used this route for a thousand years. Bandits worked it for nearly as long.`,challenge:`Hot rocks give false signals on basic detectors.`,permit:55e3,fee:3400,duration:200,width:144,density:2.4,rarity:{junk:21,common:17,uncommon:30,rare:25.5,legendary:6.5},tags:{desert:1,ancient:.15},depthScale:1.4,provenance:2.3,mineralization:.92,corrosion:.12,maxSlope:1.7,rocks:1.4,roots:0,roughness:.8,mapPos:[84,82],layers:[{color:0xd99a56,hardness:.6,until:1.5},{color:0xc27a42,hardness:.9,until:3},{color:0xa45c37,hardness:1.5,until:5.2},{color:8145466,hardness:2.3,until:99}],theme:{skyTop:5020605,skyBottom:0xffd9a0,sun:0xffe2a6,hills:[0xd08a4c,0xdb9f66,0xe8bd8c],grass:[0xc28f4c,0xd8ab62],grassAmount:.06,props:[[`cactus`,16],[`rock`,14],[`deadtree`,5],[`obelisk`,2]],ambience:`desert`}},{id:`ruins`,name:`Temple of Oss`,blurb:`Hill sanctuary, in use for 600 years`,history:`Pilgrims buried offerings beneath the columns. Most lie deep.`,challenge:`Finds lie deep, below what basic gear can reach.`,permit:12e4,fee:7500,duration:220,width:144,density:2.4,rarity:{junk:17,common:14,uncommon:29,rare:30,legendary:10},tags:{ancient:1},depthScale:1.4,provenance:3.4,mineralization:.45,corrosion:.3,maxSlope:4.5,rocks:2.6,roots:1.2,roughness:.5,mapPos:[87,40],layers:[{color:7166524,hardness:1,until:1.1},{color:9730124,hardness:1.2,until:2.8},{color:0xb79a68,hardness:1.6,until:5.2},{color:9076588,hardness:2.4,until:99}],theme:{skyTop:6067125,skyBottom:0xffd8b0,sun:0xffe0ac,hills:[9149016,0xa7a873,0xc4bd94],grass:[9149256,0xb9b45e],grassAmount:.75,props:[[`column`,18],[`statue`,5],[`obelisk`,2],[`bush`,9],[`rock`,8],[`oak`,3]],ambience:`wind`}},{id:`goldcreek`,name:`Far Goldcreek`,blurb:`Remote goldfield, last worked in 1861`,history:`The 1858 rush ended when the claims office burned with every map in it. Much of the gold is still there.`,challenge:`Hard, mineralized ground, and very deep finds.`,permit:26e4,fee:14e3,duration:230,width:156,density:2.4,rarity:{junk:15,common:11,uncommon:28,rare:33,legendary:13},tags:{mining:1,wild:.2},depthScale:1.45,provenance:5.5,mineralization:.8,corrosion:.25,maxSlope:4,rocks:3.8,roots:2,roughness:.9,mapPos:[86,15],layers:[{color:4996144,hardness:1.1,until:1},{color:8215098,hardness:1.4,until:2.6},{color:0xa8803f,hardness:1.8,until:5},{color:6052448,hardness:2.8,until:99}],theme:{skyTop:4882344,skyBottom:0xffcf98,sun:0xffd592,hills:[5534798,7636874,0x9fb0b8],grass:[6128707,9674834],grassAmount:.9,props:[[`pine`,22],[`minecart`,4],[`tent`,3],[`rock`,14],[`deadtree`,4],[`bush`,8]],ambience:`forest`,mountains:!0}}],pv=e=>fv.find(t=>t.id===e)??fv[0],mv=class extends bi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new hc;e.deleteAttribute(`uv`);let t=new fd({side:1}),n=new fd,r=new Tf(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new bs(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ic(e,n,6),o=new di;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new bs(e,hv(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new bs(e,hv(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new bs(e,hv(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new bs(e,hv(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new bs(e,hv(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new bs(e,hv(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function hv(e){return new pd({color:0,emissive:0xffffff,emissiveIntensity:e})}var gv=class{s;constructor(e){this.s=e>>>0||1}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=e.reduce((e,t)=>e+t[1],0),n=this.next()*t;for(let[t,r]of e)if((n-=r)<=0)return t;return e[e.length-1][0]}},_v=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};function vv(e,t=0){let n=Math.floor(e),r=e-n,i=r*r*(3-2*r);return(_v(n+t*17.3)*(1-i)+_v(n+1+t*17.3)*i)*2-1}var yv=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),bv=(e,t,n)=>e+(t-e)*n,xv=(e,t,n)=>{let r=yv((n-e)/(t-e));return r*r*(3-2*r)},Sv=(e,t,n,r)=>bv(e,t,1-Math.exp(-n*r)),Cv=.29,wv=20,Tv=e=>e/2/Math.tan(wv*Math.PI/360),Ev=Tv(11),ey=class{camera=new Cf(wv,1.6,5,200);view=13;targetView=13;x=0;y=0;tx=0;ty=0;limits=[0,100];aspect=1.6;minView=7.5;maxView=17;shake=0;t=0;setAspect(e){this.aspect=e}zoom(e){this.targetView=yv(this.targetView*(1+e),this.minView,this.maxView)}addShake(e){this.shake=Math.min(.5,this.shake+e)}snap(){this.x=this.tx,this.y=this.ty,this.view=this.targetView,this.update(0)}update(e){this.t+=e,this.view=Sv(this.view,this.targetView,7,e);let t=this.view*this.aspect/2+.9,n=Tv(this.view),[r,i]=this.limits,a=i-r<t*2?(r+i)/2:yv(this.tx,r+t,i-t);this.x=Sv(this.x,a,5,e),this.y=Sv(this.y,this.ty,4,e),this.shake=Math.max(0,this.shake-e*1.4);let o=Math.sin(this.t*71)*this.shake*.35,s=Math.sin(this.t*93+2)*this.shake*.35,c=this.camera;c.aspect=this.aspect,c.near=Math.max(1,n-14),c.far=n+90,c.position.set(this.x+o,this.y+s+Math.sin(Cv)*n,Math.cos(Cv)*n),c.rotation.set(-.29,0,0),c.updateProjectionMatrix(),c.updateMatrixWorld()}project(e,t,n){let r=e.clone().project(this.camera);return{x:(r.x*.5+.5)*t,y:(-r.y*.5+.5)*n}}unproject(e,t,n,r,i=0){let a=this.camera.position,o=new I(e/n*2-1,-(t/r)*2+1,.5).unproject(this.camera).sub(a),s=(i-a.z)/o.z;return{x:a.x+o.x*s,y:a.y+o.y*s}}},ty=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,ny=`
  uniform sampler2D tDepth; uniform mat4 uInvProj; uniform mat4 uCamWorld;
  vec3 viewPos(vec2 uv){ float d=texture2D(tDepth,uv).r; vec4 p=uInvProj*vec4(vec3(uv,d)*2.-1.,1.); return p.xyz/p.w; }`,ry=class{renderer;full=!0;exposure=1;main;ao;aoBlur;half;blur;glowA;glowB;scene=new bi;cam=new yf;quad=new bs(new Tu(2,2));invProj={value:new lr};camWorld={value:new lr};depth={value:null};mats;constructor(e){this.renderer=e,this.scene.add(this.quad),this.quad.frustumCulled=!1;let t=(e,t)=>new ud({depthTest:!1,depthWrite:!1,vertexShader:ty,fragmentShader:`varying vec2 v; ${e}`,uniforms:{tDepth:this.depth,uInvProj:this.invProj,uCamWorld:this.camWorld,uPx:{value:new F},...t}}),n=()=>({value:null});this.mats={ao:t(`${ny} uniform vec2 uPx; uniform float uScale;
        void main(){
          vec3 p=viewPos(v); if(texture2D(tDepth,v).r>.9999){ gl_FragColor=vec4(1.); return; }
          vec3 r=viewPos(v+vec2(uPx.x,0.))-p, l=p-viewPos(v-vec2(uPx.x,0.)), u=viewPos(v+vec2(0.,uPx.y))-p, d=p-viewPos(v-vec2(0.,uPx.y));
          vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d));
          float spin=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283, occ=0.;
          for(int i=0;i<16;i++){ float f=(float(i)+.5)/16., a=spin+float(i)*2.39996, R=.9*f*f+.05;
            vec2 o=vec2(cos(a),sin(a))*R*uScale/-p.z; vec3 q=viewPos(v+o*vec2(uPx.x/uPx.y,1.))-p; float dd=dot(q,q);
            occ+=max(0.,dot(n,q)/sqrt(dd+1e-4)-.12)*smoothstep(1.6,.1,dd/(R*R+.02)*.5); }
          gl_FragColor=vec4(vec3(clamp(1.-occ/16.*2.1,0.,1.)),1.);
        }`,{uScale:{value:1}}),aoBlur:t(`${ny} uniform sampler2D tMap; uniform vec2 uPx;
        void main(){ float z=viewPos(v).z,s=0.,w=0.; for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){ vec2 o=v+vec2(x,y)*uPx; float k=exp(-abs(viewPos(o).z-z)*5.); s+=texture2D(tMap,o).r*k; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }`,{tMap:n()}),prep:t(`${ny} uniform sampler2D tMap,tAO; uniform vec2 uPx;
        void main(){
          vec3 w=(uCamWorld*vec4(viewPos(v),1.)).xyz;
          float far=smoothstep(5.2,30.,-w.z); far=pow(far,.62)*step(.02,far);
          float edge=pow(smoothstep(.26,-.02,v.y),1.4)*.62+pow(smoothstep(.8,1.05,v.y),1.3)*.5;
          vec3 c=(texture2D(tMap,v+uPx*vec2(.25,.25)).rgb+texture2D(tMap,v+uPx*vec2(-.25,.25)).rgb+texture2D(tMap,v+uPx*vec2(.25,-.25)).rgb+texture2D(tMap,v-uPx*.25).rgb)*.25;
          gl_FragColor=vec4(min(c,vec3(12.))*texture2D(tAO,v).r,clamp(max(far,edge),0.,1.));
        }`,{tMap:n(),tAO:n()}),bokeh:t(`uniform sampler2D tMap; uniform vec2 uPx; uniform float uRadius;
        void main(){ vec4 c=texture2D(tMap,v); vec3 s=c.rgb; float w=1.;
          if(c.a>.01) for(int i=1;i<40;i++){ float f=sqrt(float(i)/40.), a=float(i)*2.39996; vec4 q=texture2D(tMap,v+vec2(cos(a),sin(a))*f*c.a*uRadius*uPx);
            float k=smoothstep(f*c.a-.18,f*c.a+.02,q.a+.02)*(1.+min(2.,dot(q.rgb,vec3(.33))*.8)); s+=q.rgb*k; w+=k; }
          gl_FragColor=vec4(s/w,c.a); }`,{tMap:n(),uRadius:{value:8}}),glow:t(`uniform sampler2D tMap; uniform vec2 uDir; uniform float uCut;
        void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-6;i<=6;i++){ float k=exp(-float(i*i)/14.); vec3 c=texture2D(tMap,v+uDir*float(i)).rgb; float l=max(c.r,max(c.g,c.b)); s+=c*(uCut>0.?max(0.,l-uCut)/(l+.001):1.)*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`,{tMap:n(),uDir:{value:new F},uCut:{value:0}}),final:t(`uniform sampler2D tMap,tAO,tBlur,tGlow; uniform float uFull,uExposure;
        vec3 film(vec3 x){ // ACES fit (Hill), keeps highlights from clipping
          x=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*x;
          x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);
          return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x,0.,1.); }
        void main(){
          vec3 c=texture2D(tMap,v).rgb;
          if(uFull>.5){ c*=texture2D(tAO,v).r; vec4 b=texture2D(tBlur,v); c=mix(c,b.rgb,smoothstep(.04,.2,b.a)); c+=texture2D(tGlow,v).rgb*.55; }
          c=film(c*uExposure);
          float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.);
          c+=(fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.;
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`,{tMap:n(),tAO:n(),tBlur:n(),tGlow:n(),uFull:{value:1},uExposure:{value:1}})}}setSize(e,t){[this.main,this.ao,this.aoBlur,this.half,this.blur,this.glowA,this.glowB].forEach(e=>e?.dispose());let n=n=>new or(Math.max(1,Math.ceil(e/n)),Math.max(1,Math.ceil(t/n)),{type:g,depthBuffer:!1});this.main=new or(e,t,{type:g,samples:4,depthTexture:new fc(e,t,m)}),this.ao=n(2),this.aoBlur=n(2),this.half=n(2),this.blur=n(2),this.glowA=n(8),this.glowB=n(8),this.depth.value=this.main.depthTexture}run(e,t){t&&e.uniforms.uPx.value.set(1/t.width,1/t.height),this.quad.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.scene,this.cam)}render(e,t){let{mats:n,renderer:r}=this;r.setRenderTarget(this.main),r.render(e,t);let i=n.final.uniforms;if(i.tMap.value=this.main.texture,i.uFull.value=+!!this.full,i.uExposure.value=this.exposure,this.full){this.invProj.value.copy(t.projectionMatrixInverse),this.camWorld.value.copy(t.matrixWorld),n.ao.uniforms.uScale.value=t.projectionMatrix.elements[5]*.5,this.run(n.ao,this.ao),n.aoBlur.uniforms.tMap.value=this.ao.texture,this.run(n.aoBlur,this.aoBlur),n.prep.uniforms.tMap.value=this.main.texture,n.prep.uniforms.tAO.value=this.aoBlur.texture,this.run(n.prep,this.half),n.bokeh.uniforms.tMap.value=this.half.texture,n.bokeh.uniforms.uRadius.value=this.half.height*.0125,this.run(n.bokeh,this.blur);let e=n.glow.uniforms;e.tMap.value=this.half.texture,e.uCut.value=1.15,e.uDir.value.set(1.2/this.glowA.width,0),this.run(n.glow,this.glowA),e.tMap.value=this.glowA.texture,e.uCut.value=0,e.uDir.value.set(0,1.2/this.glowA.height),this.run(n.glow,this.glowB),i.tAO.value=this.aoBlur.texture,i.tBlur.value=this.blur.texture,i.tGlow.value=this.glowB.texture}this.run(n.final,null)}},iy=2048,ay=()=>{let e=new Ss(new Uint8Array([128,128,255,128]),1,1);return e.needsUpdate=!0,e},oy={uRelief:{value:ay()},uDetail:{value:ay()}},sy=`
  vec2 h2(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
  float vn(vec2 p,float per){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h2(mod(i,per)).x,h2(mod(i+vec2(1,0),per)).x,f.x),mix(h2(mod(i+vec2(0,1),per)).x,h2(mod(i+vec2(1,1),per)).x,f.x),f.y); }
  float fbm(vec2 uv,float per,int oct){ float a=.5,s=0.,t=0.; for(int i=0;i<oct;i++){ s+=a*vn(uv*per+float(i)*7.,per); t+=a; a*=.5; per*=2.; } return s/t; }
  // Scattered rounded stones: height, id.
  vec2 stones(vec2 uv,float per,float dens){ vec2 w=(vec2(fbm(uv,per*2.,2),fbm(uv+.37,per*2.,2))-.5)*.3; vec2 p=uv*per+w,g=floor(p),f=fract(p); vec2 r=vec2(0.);
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y),c=mod(g+o,per); vec2 h=h2(c+3.),k=h2(c+61.); if(k.x>dens) continue;
      vec2 d=o+.2+h*.6-f; float a=h.y*6.28; d=mat2(cos(a),-sin(a),sin(a),cos(a))*d; d.x*=1.+k.y*.7; float R=.16+.26*h.x;
      float an=atan(d.y,d.x), sd=5.+floor(k.y*3.); float facet=cos(floor(.5+an*sd/6.283)*6.283/sd-an)*length(d); float e=1.-mix(length(d),facet*1.04,.75)/R; if(e>0.){ float z=pow(min(1.,e*1.9),.55); if(z>r.x) r=vec2(z,k.y); } }
    return r; }`,cy=class{canvas;renderer;rig=new ey;post;env;width=1;height=1;slow=0;ratio=Math.min(devicePixelRatio,2);constructor(e){this.canvas=e,this.renderer=new m0({canvas:e,antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.setPixelRatio(this.ratio);let t=new xm(this.renderer);this.env=t.fromScene(new mv,.03).texture,t.dispose(),function(e){let t=new bi,n=new yf,r=new bs(new Tu(2,2));t.add(r),r.frustumCulled=!1;let i={depthBuffer:!1,wrapS:cr,wrapT:cr},a=new or(iy,iy,{...i,type:g}),s=new or(iy,iy,i),l=(i,a,o)=>{let s=new ud({uniforms:{uH:{value:o??null}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D uH; ${sy} void main(){ ${i} }`});r.material=s,e.setRenderTarget(a),e.render(t,n),s.dispose()},u=()=>{let t=new Uint8Array(iy*iy*4);e.readRenderTargetPixels(s,0,0,iy,iy,t);let n=new Ss(t,iy,iy);return n.wrapS=n.wrapT=cr,n.magFilter=o,n.minFilter=c,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n};l(`
    float clods=fbm(v,6.,7);
    vec2 c1=stones(v+.13,46.,.9), c2=stones(v+.41,110.,.85);
    vec2 big=stones(v,9.,.5), mid=stones(v+.27,24.,.32);
    float fib=0.; for(int i=0;i<3;i++){ float fi=float(i); vec2 u=v+fi*.31; float n=fbm(u*vec2(1.,1.),5.+fi*3.,3); float l=1.-smoothstep(.0,.011,abs(n-.5)); fib=max(fib,l*smoothstep(.5,.62,vn(u*9.+fi*5.,9.))); }
    float st=max(big.x,mid.x); float id=big.x>mid.x?big.y:mid.y;
    float h=clods*.5+c1.x*.10+c2.x*.045+fib*.05;
    h=mix(h,.42+big.x*.34+clods*.06,smoothstep(0.,.12,big.x)); h=mix(h,h+.03+mid.x*.16,smoothstep(0.,.12,mid.x));
    gl_FragColor=vec4(h,smoothstep(0.,.25,st),id,fib);`,a),l(`gl_FragColor=texture2D(uH,v);`,s,a.texture),oy.uDetail.value=u(),l(`
    float e=1./${iy}.; float h=texture2D(uH,v).r;
    float dx=texture2D(uH,v+vec2(e,0)).r-texture2D(uH,v-vec2(e,0)).r, dy=texture2D(uH,v+vec2(0,e)).r-texture2D(uH,v-vec2(0,e)).r;
    vec2 n=-vec2(dx,dy)*17.; n/=sqrt(1.+dot(n,n));
    float around=0.; for(int i=0;i<16;i++){ float a=float(i)*2.4, r=(2.+float(i)*1.6)*e; around+=texture2D(uH,v+vec2(cos(a),sin(a))*r).r; } around/=16.;
    gl_FragColor=vec4(n*.5+.5,clamp(.72+(h-around)*5.,0.,1.),fbm(v+.6,4.,6));`,s,a.texture),oy.uRelief.value=u(),e.setRenderTarget(null),a.dispose(),s.dispose(),r.geometry.dispose()}(this.renderer),this.post=new ry(this.renderer),addEventListener(`resize`,()=>this.resize()),this.resize()}skyLight(e){let t=e=>({value:new L(e)}),n=new bi,r=new ud({side:1,depthWrite:!1,uniforms:{a:t(e.top),b:t(e.horizon),g:t(e.ground),s:t(e.sun)},vertexShader:`varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 d; uniform vec3 a,b,g,s; void main(){ vec3 n=normalize(d); vec3 c=mix(b*1.15,a*1.25+.12,smoothstep(0.,.75,n.y)); c=mix(g*.42,c,smoothstep(-.12,.06,n.y));
        c+=s*pow(max(0.,dot(n,normalize(vec3(-.3,.7,.65)))),10.)*2.2; gl_FragColor=vec4(c,1.); }`}),i=new bs(new ed(10,32,16),r);n.add(i);let a=new xm(this.renderer),o=a.fromScene(n,.02);return a.dispose(),i.geometry.dispose(),r.dispose(),o}resize(){this.width=Math.max(1,innerWidth),this.height=Math.max(1,innerHeight),this.renderer.setSize(this.width,this.height,!1);let e=this.renderer.getDrawingBufferSize(new F);this.post.setSize(e.x,e.y),this.rig.setAspect(this.width/this.height)}adapt(e){this.slow=e>1/56&&e<.2?this.slow+e:Math.max(0,this.slow-e*2),this.slow<2||(this.slow=0,this.ratio>1?(this.ratio=Math.max(1,this.ratio-.25),this.renderer.setPixelRatio(this.ratio),this.resize()):e>1/45&&(this.post.full=!1))}render(e){this.post.render(e,this.rig.camera)}};function ly(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=uy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=uy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function uy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new eo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function dy(e,t=Math.PI/3,n=1e-4){n=Math.max(n,2**-52);let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(a*3);for(let e=0;e<a;e++)o[3*e+0]=i.getX(e),o[3*e+1]=i.getY(e),o[3*e+2]=i.getZ(e)}let s=Math.cos(t),c=(1+1e-10)/n,l=a/3,u=new Float64Array(l*3);for(let e=0;e<l;e++){let t=9*e,n=o[t+0],r=o[t+1],i=o[t+2],a=o[t+3],s=o[t+4],c=o[t+5],l=o[t+6],d=o[t+7],f=o[t+8],p=l-a,m=d-s,h=f-c,g=n-a,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);u[3*e+0]=y*S,u[3*e+1]=b*S,u[3*e+2]=x*S}let d=new Int32Array(a),f=new Float64Array(a*3),p=1;for(;p<a*2;)p<<=1;let m=p-1,h=new Int32Array(p),g=0;for(let e=0;e<a;e++){let t=3*e,n=Math.trunc(o[t+0]*c),r=Math.trunc(o[t+1]*c),i=Math.trunc(o[t+2]*c),a=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&m;for(;;){let t=h[a];if(t===0){let t=3*g;f[t+0]=n,f[t+1]=r,f[t+2]=i,h[a]=g+1,d[e]=g++;break}let o=3*(t-1);if(f[o+0]===n&&f[o+1]===r&&f[o+2]===i){d[e]=t-1;break}a=a+1&m}}let _=new Int32Array(g+1);for(let e=0;e<a;e++)_[d[e]+1]++;for(let e=0;e<g;e++)_[e+1]+=_[e];let v=new Int32Array(a),y=_.slice(0,g);for(let e=0;e<l;e++){let t=3*e;v[y[d[t+0]]++]=e,v[y[d[t+1]]++]=e,v[y[d[t+2]]++]=e}let b=new Float32Array(a*3);for(let e=0;e<l;e++){let t=3*e,n=u[t+0],r=u[t+1],i=u[t+2];for(let e=0;e<3;e++){let a=t+e,o=d[a],c=0,l=0,f=0;for(let e=_[o],t=_[o+1];e<t;e++){let t=3*v[e],a=u[t+0],o=u[t+1],d=u[t+2];n*a+r*o+i*d>s&&(c+=a,l+=o,f+=d)}let p=1/(Math.sqrt(c*c+l*l+f*f)||1);b[3*a+0]=c*p,b[3*a+1]=l*p,b[3*a+2]=f*p}}return r.setAttribute(`normal`,new eo(b,3,!1)),r}var fy=new I;function py(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;fy.copy(t),fy[r]=0,fy.normalize();let l=.5*o/(o+s),u=1-fy.angleTo(e)/c;return Math.sign(fy[n])===1?u*l:s/(o+s)+l+l*(1-u)}var my=class e extends hc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new I,c=new I,l=new I(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new I,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=py(m,c,`z`,`y`,i,n),f[a+1]=1-py(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-py(m,c,`z`,`y`,i,n),f[a+1]=1-py(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-py(m,c,`x`,`z`,i,e),f[a+1]=py(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-py(m,c,`x`,`z`,i,e),f[a+1]=1-py(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-py(m,c,`x`,`y`,i,e),f[a+1]=1-py(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=py(m,c,`x`,`y`,i,e),f[a+1]=1-py(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},hy={plain:0,wood:1,stone:2,roof:3,brick:4,siding:5,plaster:6,glass:7,metal:8,leaf:9,paint:10,lamp:11,cloth:12,leather:13,skin:14,straw:15,gloss:16,rubber:17},gy=new Map(Object.entries({wood:[8016435,6110504,0xa8703f,9725761,6964524,0x9b6a3e,9198136,0xb98a52,0xa57545,0x9a7148,8806460,8212268,8088154,7035982,0x9a7850,0xe8e2d3,4020810,4860962,5977638,7028522,4158353,9122854],stone:[0x9b958a,0xc9c0ab,0xe0d7c0,0xd2c8b0,0xa9a294,9670020,0xa8a197,0xd6b98a,0xcfc4ab,0xe0d6bf,0xf4ecd8,0xd6cbb2,9209470,8157556,0x9a9084,9076856],roof:[0xb4553a,6111032,5535823,0xb9512f,0x9d5437,6186864,5661035,5982786],brick:[0xb77b4b,0x9b4a3f,9723978,0xa86a4c],siding:[0xa8402f,5147270,3894635,7569027],plaster:[0xcdb489,0xe6d2a8,0xf0dcb4,0xd9c7a5,0xe4d5b7],glass:[0xbfe3e4,5006965],lamp:[0xffdf94,0xffe6a0,0xfff0b8],paint:[5212811,4157296,0xf0e2c4,0xf3e5c8],metal:[3489855,3949638,5660515,3356987,8226185,3817282,8359059,0xf0b93a,0xf0c24a,5858410,3883590,0xd9d2c2,6265743,0xe8c558]}).flatMap(([e,t])=>t.map(t=>[t,e])));function V(e,t,n={}){let r=e.index?e.toNonIndexed():e.clone(),i=n.scale===void 0?[1,1,1]:typeof n.scale==`number`?[n.scale,n.scale,n.scale]:n.scale;r.computeBoundingBox();let a=r.boundingBox.getSize(new I);if(n.jitter){let e=r.attributes.position,t=(n.seed??1)*1.7,i=5/Math.max(a.x,a.y,a.z),o=(e,r,a)=>(Math.sin(e*i+t+2*Math.sin(r*i*.8+t*2))+.6*Math.sin(r*i*1.9+a*i*1.3+t*3))*n.jitter*.75;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t);e.setXYZ(t,n+o(r,i,n),r+o(i,n,r),i+o(n,r,i))}r.computeVertexNormals(),r=dy(r,.9)}let o=n.surf??gy.get(t)??`plain`,s=new L,c=new I,l=r.attributes.position.count,u=new L(t),d=r.attributes.position,f=new Float32Array(l*3),p=[a.x*i[0],a.y*i[1],a.z*i[2]],m=o===`wood`?p[0]>p[1]&&p[0]>p[2]?0:p[2]>p[1]?2:1:1,h=m===0?[1,0,2]:m===2?[0,2,1]:[0,1,2],g=((n.at?.[0]??0)*1.37+(n.at?.[2]??0)*2.11)%7;for(let e=0;e<l;e++){let t=[d.getX(e)*i[0],d.getY(e)*i[1],d.getZ(e)*i[2]];for(let n=0;n<3;n++)f[e*3+n]=t[h[n]]+(o===`wood`?g:0)}let _=n.paint?d.array.slice():null;r.applyMatrix4(new lr().compose(new I(...n.at??[0,0,0]),new pn().setFromEuler(new yr(...n.rot??[0,0,0])),new I(...i))),r.normalizeNormals();let v=new Float32Array(l*3),y=new Float32Array(l*2),b=r.attributes.color;for(let e=0;e<l;e++){let t=b?b.getX(e):1;s.copy(u),_&&n.paint(c.fromArray(_,e*3),s),v[e*3]=s.r*t,v[e*3+1]=s.g*t,v[e*3+2]=s.b*t,y[e*2]=n.sway??0,y[e*2+1]=hy[o]}let x=new _o;return x.setAttribute(`position`,r.attributes.position),x.setAttribute(`normal`,r.attributes.normal),x.setAttribute(`color`,new eo(v,3)),x.setAttribute(`aLocal`,new eo(f,3)),x.setAttribute(`aExtra`,new eo(y,2)),x}var H=e=>ly(e),U=(e,t,n)=>new my(e,t,n,1,Math.min(.03,Math.min(e,t,n)*.22)),_y=e=>e<=4?e:Math.max(14,e*2),W=(e,t,n,r=8)=>new _c(e,t,n,Math.max(e,t)<.03&&r>4?10:_y(r)),vy=(e,t,n=7)=>new vc(e,t,_y(n)),yy=(e,t=0)=>new Su(e,t?t+1:0),G=(e,t=10,n=8)=>e<.022?new ed(e,9,6):e<.06?new ed(e,14,10):new ed(e,Math.max(14,t*2),Math.max(10,n*2)),K=(e,t,n=6,r=14,i=Math.PI*2)=>new td(e,t,t<.01?5:Math.max(8,n),r*2,i),by=e=>{let t=Math.floor(Math.abs(e)*9301+49297)%233280;return()=>(t=(t*9301+49297)%233280)/233280};function xy(e,t=1,n=4){let r=new Su(1,n),i=r.attributes.position,a=by(t),o=new I,s=Array.from({length:13},()=>({n:new I(a()-.5,a()-.5,a()-.5).normalize(),d:.62+a()*.24})),c=a()*20;for(let t=0;t<i.count;t++){o.fromBufferAttribute(i,t);for(let e of s){let t=o.dot(e.n)-e.d;t>0&&o.addScaledVector(e.n,-t*.93)}o.multiplyScalar(e*(1.12+.035*Math.sin(o.x*7+c+Math.sin(o.y*6))+.025*Math.sin(o.z*13+o.y*11+c))),i.setXYZ(t,o.x,o.y,o.z)}return r.computeVertexNormals(),dy(r,.55)}function Sy(e,t,n,r,i){let a=[],o=[],s=Math.cos(e),c=Math.sin(e),l=(e,i,a)=>{let o=t*e;return[s*o-c*i,n*Math.sin(e*2.4)-r*e*e-a,c*o+s*i]};for(let e=1;e<30;e++)for(let t of[-1,1]){let n=e/30,r=i*Math.sin(Math.PI*Math.min(1,n*.85+.15)),s=l(n,0,0),c=l(n+.034,0,0),u=l(Math.min(1.08,n+.13),t*r,r*.55);a.push(...s,...c,...u);let d=.75+.35*((e*7+t)%5)/5;o.push(d*.8,d*.8,d*.8,d,d,d,d*1.1,d*1.1,d*1.1)}let u=new _o;return u.setAttribute(`position`,new R(a,3)),u.setAttribute(`normal`,new R(a.map((e,t)=>[s*.3,1,c*.3+.3][t%3]),3)),u.setAttribute(`color`,new R(o,3)),u}function Cy(e,t,n,r,i,a={}){let o=new I().subVectors(t,e),s=new yr().setFromQuaternion(new pn().setFromUnitVectors(new I(0,1,0),o.clone().normalize()));return V(new _c(r,n,o.length()*1.06,n>.05?12:5),i,{at:[(e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2],rot:[s.x,s.y,s.z],surf:`wood`,...a})}function wy(e,t,n,r=1){let i=by(r),a=[],o=[],s=[],c=e.map(e=>e.r[0]*e.r[1]),l=c.reduce((e,t)=>e+t,0),u=new I,d=new I,f=new I,p=new I;e.forEach((e,r)=>{for(let m=0;m<t*c[r]/l;m++){let t=1-2*i(),c=i()*6.283,l=Math.sqrt(1-t*t),m=.93+.13*Math.sin(c*5+r)*Math.sin(t*7+r*2);u.set(Math.cos(c)*l,t,Math.sin(c)*l);let h=m+(i()-.35)*.16,g=n*(.6+i()*.7),_=e.at[0]+u.x*e.r[0]*h,v=e.at[1]+u.y*e.r[1]*h,y=e.at[2]+u.z*e.r[2]*h;d.copy(u).add(f.set(i()-.5,i()-.5,i()-.5).multiplyScalar(1.5)).normalize(),f.set(i()-.5,i()-.5,i()-.5).cross(d).normalize(),p.crossVectors(d,f);let b=(e,t)=>a.push(_+f.x*e*g+p.x*t*g,v+f.y*e*g+p.y*t*g,y+f.z*e*g+p.z*t*g);b(-.5,0),b(0,-.27),b(.5,0),b(-.5,0),b(.5,0),b(0,.27);let x=(.62+.3*(u.y*.5+.5)+.22*i())*(.75+(h-.75)*.9);for(let e=0;e<6;e++)o.push(u.x,u.y+.25,u.z),s.push(x,x,x)}});let m=new _o;return m.setAttribute(`position`,new R(a,3)),m.setAttribute(`normal`,new R(o,3)),m.setAttribute(`color`,new R(s,3)),m}var q=(e,t,n=0,r=!1,i=7)=>new nd(new nl(e.map(e=>new I(...e)),r,`centripetal`),n||Math.max(6,e.length*5),t,i,r);function Ty(e,t,n=.7){let r=new nl(e.map(e=>new I(...e))),i=new nd(r,10,t,7),a=i.attributes.position,o=new I,s=new I;for(let e=0;e<=10;e++){r.getPointAt(e/10,o);let t=e/10,i=Math.sqrt(1-t)*Math.min(1,.55+t*2.5);for(let r=0;r<=7;r++){let c=e*8+r;s.fromBufferAttribute(a,c).sub(o).multiplyScalar(i).add(o),a.setXYZ(c,s.x,s.y,o.z+(s.z-o.z)*(n+(1-n)*t))}}return i.computeVertexNormals(),i}function Ey(e,t,n,r=[1,0,0],i=24){let a=new nl(e.map(e=>new I(...e)),!1,`centripetal`),o=new I(...r).normalize(),s=[],c=[],l=new I,u=new I,d=new I,f=[[-1,-.6],[-.86,-1],[.86,-1],[1,-.6],[1,.6],[.86,1],[-.86,1],[-1,.6]];for(let e=0;e<=i;e++){let r=a.getPointAt(e/i);a.getTangentAt(e/i,l),u.crossVectors(o,l).normalize(),d.crossVectors(l,u).normalize();for(let[e,i]of f)s.push(r.x+(d.x*e*t+u.x*i*n)/2,r.y+(d.y*e*t+u.y*i*n)/2,r.z+(d.z*e*t+u.z*i*n)/2);if(e)for(let t=0;t<8;t++){let n=(e-1)*8+t,r=(e-1)*8+(t+1)%8;c.push(n,r,n+8,r,r+8,n+8)}}for(let e=1;e<7;e++){c.push(0,e+1,e);let t=i*8;c.push(t,t+e,t+e+1)}let p=new _o;return p.setAttribute(`position`,new R(s,3)),p.setAttribute(`uv`,new R(Array(s.length/3*2).fill(0),2)),p.setIndex(c),p.computeVertexNormals(),dy(p,.8)}function J(e,t=28,n=!0,r=Math.PI*2){e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)<0&&(e=[...e].reverse());let i=e.map(([e,t])=>new F(e,t));return n&&(i=new fl(i).getPoints(e.length*5).map(e=>new F(Math.max(0,e.x),e.y))),new Cu(i,t,0,r)}function Y(e,t,n=.01,r=2){let i=e instanceof gl?e:new gl(e.map(([e,t])=>new F(e,t))),a=Math.min(n,t*.45);return dy(new bu(i,{depth:t-a*2,bevelEnabled:a>0,bevelThickness:a,bevelSize:a,bevelOffset:-a,bevelSegments:r,curveSegments:14}).translate(0,0,-t/2+a),.7)}function e2(e,t,n,r=.4){let i=new gl,a=t*4;for(let t=0;t<a;t++){let n=t/a*Math.PI*2,r=t%4<2?e:e*.8,o=t%4==0?.05:t%4==1?-.05:0,s=Math.cos(n+o)*r,c=Math.sin(n+o)*r;t?i.lineTo(s,c):i.moveTo(s,c)}if(i.closePath(),r){let t=new hl;t.absarc(0,0,e*r,0,Math.PI*2,!0),i.holes.push(t)}return Y(i,n,n*.15,1)}function t2(e,t){let n=e.attributes.position,r=new I;for(let e=0;e<n.count;e++)r.fromBufferAttribute(n,e),t(r),n.setXYZ(e,r.x,r.y,r.z);return e.computeVertexNormals(),e}var X=(e,t,n,r=.35,i=3)=>new my(e,t,n,i,Math.min(e,t,n)*r),n2=(e,t,n)=>new bu(new gl([new F(-e/2,0),new F(e/2,0),new F(0,t)]),{depth:n,bevelEnabled:!1}).translate(0,0,-n/2),r2={time:{value:0},wind:{value:1},lamp:{value:.35}},i2=e=>`#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec2 swP = vec2(instanceMatrix[3].x, instanceMatrix[3].z);
  #else
    vec2 swP = vec2(modelMatrix[3].x, modelMatrix[3].z);
  #endif
  float sw = sin(uTime * 1.3 + swP.x * 0.35 + transformed.y * 0.5) + 0.5 * sin(uTime * 2.9 + swP.x * 0.9 + swP.y);
  transformed.x += sw * ${e} * uWind; transformed.y += sw * ${e} * 0.15;`,a2=function(){let e=new fd({vertexColors:!0,roughness:.85,side:2,shadowSide:1});return e.onBeforeCompile=e=>{e.uniforms.uTime=r2.time,e.uniforms.uWind=r2.wind,e.uniforms.uLamp=r2.lamp,Object.assign(e.uniforms,oy),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aExtra; attribute vec3 aLocal; varying vec3 vL; varying float vSurf; uniform float uTime; uniform float uWind;`).replace(`#include <begin_vertex>`,i2(`aExtra.x`)+` vL = aLocal; vSurf = aExtra.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vL; varying float vSurf; uniform sampler2D uRelief, uDetail; uniform float uLamp;
        float bumpH = 0., bumpK = 0., surfRough = .85, surfMetal = 0., surfGlow = 0.;
        // Bricks, shingles: x = joint (0..1), y = random per piece.
        vec2 course(vec2 p, vec2 size){ p /= size; float row = floor(p.y); p.x += .5 * mod(row, 2.); vec2 f = fract(p), g = floor(p); vec2 e = min(f, 1. - f) * size;
          return vec2(smoothstep(.004, .02, min(e.x, e.y)), fract(sin(dot(g, vec2(12.98, 78.23))) * 437.58)); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 fn = abs(normalize(cross(dFdx(vL), dFdy(vL)) + 1e-7));
        vec2 q = fn.y > .8 ? vL.xz : fn.x > fn.z ? vL.zy : vL.xy;
        // Derivatives are taken once, out here. Lookups with explicit gradients let the GPU run only the branch it needs;
        // with automatic ones it has to evaluate every surface for every pixel.
        vec2 qx = dFdx(q), qy = dFdy(q), fq = abs(qx) + abs(qy);
        #define AT(t, k) textureGrad(t, q * (k), qx * (k), qy * (k))
        #define XY(t, a, b) textureGrad(t, q * vec2(a, b), qx * vec2(a, b), qy * vec2(a, b))
        vec4 fine = vec4(.5), soft = AT(uRelief, .16);
        int S = int(vSurf + .5); if (S != 9) fine = AT(uDetail, .55); vec3 C = diffuseColor.rgb;
        if (S == 9) { surfRough = .75; C *= .9 + .35 * soft.a; }
        else if (S == 1) { // wood: long streaks along the grain
          float g1 = XY(uRelief, 1.6, .09).a, g2 = XY(uRelief, 6., .25).a;
          C *= .52 + .62 * g1 + .4 * smoothstep(.3, .65, g2); bumpH = g1 * .5 + g2; bumpK = .010; surfRough = .72; }
        else if (S == 2) { float grit = AT(uRelief, 1.3).a * .6 + AT(uRelief, 4.7).a * .4; C *= .5 + .42 * soft.a + .55 * grit; C = mix(C, C * vec3(.72, .78, .6), smoothstep(.55, .75, soft.a) * .45); bumpH = grit; bumpK = .05; surfRough = .92; }
        else if (S == 3) { vec2 rq = fn.x > fn.y && fn.x > fn.z ? vL.zy : fn.z > .8 ? vL.xy : vec2(vL.z, vL.y * 1.25 + vL.x * .0); if (fn.y > .97) rq = vL.zx;
          vec2 k = course(rq, vec2(.26, .19)); float lap = fract(rq.y / .19); C *= (.62 + .45 * k.y) * (.55 + .45 * k.x) * (.8 + .3 * fine.r) * mix(.78, 1.08, 1. - lap); bumpH = (1. - lap) * .8 + k.x * .4; bumpK = .03; surfRough = .8; }
        else if (S == 4) { vec2 k = course(q, vec2(.27, .1)); C = mix(vec3(.56, .52, .46) * (.7 + .4 * fine.r), C * (.62 + .62 * k.y), k.x) * (.72 + .5 * soft.a); bumpH = k.x + fine.r * .4; bumpK = .014; surfRough = .9; }
        else if (S == 5) { float b = fract(q.y / .17); C *= mix(.5, 1., smoothstep(0., .1, b)) * (.72 + .5 * XY(uRelief, .12, 1.5).a); C = mix(C, vec3(.45, .4, .34), smoothstep(.62, .78, fine.r * .5 + soft.a * .5) * .5); bumpH = b; bumpK = .02; surfRough = .7; }
        else if (S == 6) { C *= .72 + .3 * soft.a + .2 * fine.r; C *= mix(.7, 1., smoothstep(-1.2, -.5, vL.y)); bumpH = fine.r; bumpK = .02; surfRough = .95; }
        else if (S == 7) { surfRough = .08; surfMetal = .1; C *= .35; }
        else if (S == 8) { C *= .75 + .4 * soft.a; surfRough = .38 + .3 * fine.r; surfMetal = .75; }
        else if (S == 10) { float grime = smoothstep(.5, .72, soft.a * .6 + fine.r * .4); C = mix(C, vec3(.33, .25, .17), grime * .55); surfRough = mix(.34, .9, grime); }
        else if (S == 11) { surfRough = .2; surfGlow = uLamp; C *= .8; }
        else if (S == 12) { // cloth: over-under weave, fading out before it can shimmer
          vec2 w = q * 125.; float far = 1. - smoothstep(.25, .8, max(fq.x, fq.y) * 125.), weave = .5 + .5 * sin(w.x * 6.283) * sin(w.y * 6.283); float wear = AT(uRelief, 1.1).a;
          C *= .74 + .34 * wear + (weave - .5) * .12 * far; bumpH = AT(uRelief, 1.7).a * 1.6 + weave * .035 * far; bumpK = .012; surfRough = .94; }
        else if (S == 13) { float pore = AT(uRelief, 5.).a, wear = AT(uRelief, .9).a; C *= .66 + .5 * wear + .18 * pore; bumpH = pore; bumpK = .010; surfRough = .5 + .3 * wear; }
        else if (S == 14) { C *= .95 + .1 * soft.a; surfRough = .55; surfGlow = .07; }
        else if (S == 15) { float a = textureGrad(uRelief, q.yx * vec2(.35, 7.), qx.yx * vec2(.35, 7.), qy.yx * vec2(.35, 7.)).a, b = textureGrad(uRelief, q.yx * vec2(.8, 17.) + .3, qx.yx * vec2(.8, 17.), qy.yx * vec2(.8, 17.)).a; C *= .5 + .55 * a + .5 * smoothstep(.3, .7, b); bumpH = a + b; bumpK = .02; surfRough = .9; }
        else if (S == 16) { surfRough = .12; }
        else if (S == 17) { C *= .8 + .5 * AT(uRelief, 1.4).a; surfRough = .82; }
        else { C *= .8 + .25 * soft.a + .12 * fine.r; bumpH = AT(uRelief, 5.).a; bumpK = .004; surfRough = .88; }
        diffuseColor.rgb = C;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = surfRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = surfMetal;`).replace(`#include <normal_fragment_begin>`,bp.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`(vSurf > 8.5 && vSurf < 9.5) || gl_FrontFacing ? 1.0 : - 1.0`)).replace(`#include <normal_fragment_maps>`,`
        if (bumpK > 0.) { vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float hx = clamp(dFdx(bumpH), -.5, .5) * bumpK, hy = clamp(dFdy(bumpH), -.5, .5) * bumpK;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1); normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2) + 1e-9 * normal); }`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += diffuseColor.rgb * (surfGlow + (vSurf > 8.5 && vSurf < 9.5 ? .05 : 0.));`)},e}();function o2(e,t=!0){let n=new bs(e,a2);return n.castShadow=t,n.receiveShadow=!0,n}var s2=new I(0,1,0),c2=new I,l2=new I,u2=new I,d2=new I,f2=new lr;function p2(e,t,n){u2.copy(t).normalize(),l2.crossVectors(u2,n),l2.lengthSq()<1e-6&&l2.set(1,0,0),l2.normalize(),d2.crossVectors(l2,u2),e.quaternion.setFromRotationMatrix(f2.makeBasis(l2,u2,d2))}function m2(e,t,n,r,i=1){c2.subVectors(n,t),e.position.copy(t),e.scale.set(1,c2.length()/i,1),p2(e,c2,r)}function h2(e,t,n,r,i){c2.subVectors(t,e);let a=c2.length(),o=Math.sqrt(Math.max(0,n*n-a*a/4));return c2.normalize(),i.copy(r).addScaledVector(c2,-r.dot(c2)).normalize().multiplyScalar(o).add(e).addScaledVector(c2,a/2),i}var g2=new L(5192232);function _2(e,t){let n=new Su(1,9),r=n.attributes.position,i=new I;for(let n=0;n<r.count;n++){i.fromBufferAttribute(r,n);let a=Math.sin(i.x*2.7+t)*Math.sin(i.y*3.1+t*2)*Math.sin(i.z*2.3+t*3),o=Math.sin(i.x*7+t*5)*Math.sin(i.y*6.3+i.z*5+t);i.multiplyScalar(e*(1+a*.34+o*.075)),r.setXYZ(n,i.x,i.y,i.z)}return n}function v2(e,t,n){let r=new td(e,t,6,n*4),i=r.attributes.position;for(let t=0;t<i.count;t++){let r=Math.atan2(i.getY(t),i.getX(t)),a=.72+.28*Math.cos(r*n),o=Math.cos(r)*e,s=Math.sin(r)*e;i.setXYZ(t,o+(i.getX(t)-o)*a,s+(i.getY(t)-s)*a,i.getZ(t)*a)}return r}function y2(e,t=1,n=null){let r=new fi,i=(1-t)*.6,a=new Map,o=(t,r=.85,o=.32)=>{let s=`${t}-${r}`,c=o<.25,l=a.get(s);return l||(l=new fd({color:new L(t).lerp(g2,i),metalness:r*(1-i*.6),roughness:Math.min(1,o+i*.7),flatShading:c||e.model===`foil`,envMap:n,envMapIntensity:n?.6:1}),c||function(e,t){let n={value:t};e.onBeforeCompile=e=>{e.uniforms.uGrime=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vObj;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vObj = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vObj; uniform float uGrime;
      float th(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float tn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
        return mix(mix(mix(th(i), th(i + vec3(1,0,0)), f.x), mix(th(i + vec3(0,1,0)), th(i + vec3(1,1,0)), f.x), f.y), mix(mix(th(i + vec3(0,0,1)), th(i + vec3(1,0,1)), f.x), mix(th(i + vec3(0,1,1)), th(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float soil = smoothstep(.62 - uGrime * .55, .95 - uGrime * .4, tn(vObj * 3.1) * .65 + tn(vObj * 11.) * .35);
      diffuseColor.rgb *= mix(vec3(1.), vec3(.42, .34, .26), soil * .75);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (tn(vObj * 7.) - .5) * .22 + soil * .35, .06, 1.);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { float h = tn(vObj * 5.) * .028 + tn(vObj * 24.) * .006; vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition);
        vec3 r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1);
        normal = normalize(abs(det) * normal + sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * (1. + uGrime * 2.)); }`)},e.customProgramCacheKey=()=>`treasure`}(l,i),a.set(s,l)),l},s=o(T0[e.metal].color),c=(e,t=s,n=[0,0,0],i=[0,0,0],a=1)=>{let o=new bs(t.flatShading?e:dy(e,.75),t);return o.position.set(n[0],n[1],n[2]),o.rotation.set(i[0],i[1],i[2]),typeof a==`number`?o.scale.setScalar(a):o.scale.set(a[0],a[1],a[2]),o.castShadow=!0,r.add(o),o},l=o(0xffc53d),u=o(3354668,.3,.7),d=o(8015404,0,.85),f=(e=[0,0,0],t=[1.57,0,0],n=1,i=s)=>{let a=new fi;a.position.set(e[0],e[1],e[2]),a.rotation.set(t[0]-1.57,t[1],t[2]),a.scale.setScalar(n),r.add(a);let o=(e,t)=>{let n=c(e,i,[0,0,t]);return a.add(n),n};o(W(1,1,.16,32),0).rotation.x=1.57,o(K(.95,.07,8,32),.07),o(K(.95,.07,8,32),-.07),o(v2(.82,.04,44),.08),o(function(){let e=new gl;return e.moveTo(-.34,-.56),e.quadraticCurveTo(-.16,-.36,-.2,-.18),e.bezierCurveTo(-.44,-.04,-.46,.46,-.06,.54),e.bezierCurveTo(.2,.58,.32,.4,.29,.22),e.lineTo(.41,.02),e.lineTo(.3,-.03),e.lineTo(.32,-.12),e.lineTo(.27,-.16),e.lineTo(.28,-.27),e.quadraticCurveTo(.12,-.33,.09,-.28),e.quadraticCurveTo(.12,-.44,.32,-.56),e.quadraticCurveTo(0,-.66,-.34,-.56),new bu(e,{depth:.02,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelOffset:-.05,bevelSegments:4,curveSegments:10})}(),.06)};switch(e.model){case`coin`:f();break;case`coins`:f([-.35,-.2,0],[1.4,.2,0],.7),f([.4,.25,-.2],[1.6,-.2,0],.6,o(0xc98a4b));break;case`ring`:c(K(.75,.15,18,44),s,[0,0,0],[0,0,0],[1,1,1.7]);for(let e of[-.2,.2])c(v2(.87,.035,48),s,[0,0,e]);for(let e=0;e<18;e++){let t=e/18*6.283;c(q([[-.07,-.07,0],[0,.07,.01],[.07,-.07,0]],.016,8,!1,5),s,[Math.cos(t)*.9,Math.sin(t)*.9,0],[0,1.57,0]).rotation.set(1.57,t+1.57,0,`ZYX`)}break;case`gemring`:c(K(.65,.12,14,32),s,[0,-.2,0]),c(yy(.34,0),o(e.rarity===`common`?0xe9f3ff:3129210,.1,.08),[0,.68,0]),c(W(.32,.16,.22,24),s,[0,.47,0]),c(v2(.31,.035,18),s,[0,.58,0],[1.57,0,0]);break;case`cap`:{let e=o(0xc0483a,.4),t=o(0xd9b98a,0,.9),n=[1.15,0,.15];c(t2(J([[0,.16],[.62,.16],[.78,.08],[.88,-.08],[1,-.22],[.95,-.24],[.8,-.06],[0,.08]],168),e=>{let t=Math.hypot(e.x,e.z),n=1+.06*Math.cos(Math.atan2(e.z,e.x)*21)*Math.max(0,(t-.7)/.3);e.x*=n,e.z*=n}),e,[0,0,0],n);let i=new fi;i.rotation.set(n[0],0,n[2]),r.add(i);let a=e=>i.add(e);a(c(K(.52,.03,6,26),o(0xf1e4c4,.2),[0,.165,0],[1.57,0,0])),a(c(Y([[0,.34],[.09,.11],[.33,.1],[.14,-.05],[.21,-.28],[0,-.14],[-.21,-.28],[-.14,-.05],[-.33,.1],[-.09,.11]],.03,.008),o(0xf1e4c4,.2),[0,.17,0],[-1.57,0,0])),a(c(W(.76,.76,.04,24),t,[0,.03,0]))}break;case`nail`:c(t2(new _c(.115,.05,1.75,4,24),e=>{e.x+=Math.max(0,-e.y-.1)**2*.22+Math.sin(e.y*6)*.012}),s,[.04,-.05,0],[0,.5,.7]),c(new vc(.052,.26,4),s,[.76,-.6,0],[0,0,-2]),c(_2(.2,2.6),s,[-.56,.66,0],[0,0,.7],[1.75,.6,1.6]);for(let e=0;e<6;e++)c(_2(.06+e%3*.018,e+1),o(9062950,.1,.95),[-.36+e*.16,.42-e*.18,.07*(e%2?1:.6)]);break;case`can`:{let e=new fi;e.rotation.set(.2,0,.3),r.add(e);let t=t=>e.add(t),n=e=>{let t=Math.hypot(e.x-.45,e.y-.1,e.z-.45),n=1-.3*Math.exp(-t*t*7);e.x*=n,e.z*=n},i=[[.56,-.76],[.64,-.75],[.64,-.7],[.6,-.68]];for(let e=0;e<24;e++)i.push([.6+(e>4&&e<19?0:.012*Math.sin(e*2.1)),-.66+e*.0565]);i.push([.6,.68],[.64,.7],[.64,.75],[.57,.76]),t(c(t2(J(i,48,!1),n),s)),t(c(t2(new _c(.612,.612,.82,48,16,!0),n),o(0xb5523c,.2,.7),[0,0,0])),t(c(t2(new _c(.622,.622,.2,48,6,!0),e=>{e.y+=0,n(e)}),o(0xf1e4c4,.1,.7),[0,.02,0])),t(c(W(.57,.57,.02,24),s,[0,-.72,0])),t(c(W(.55,.55,.02,24),u,[0,.6,0])),t(c(W(.56,.56,.025,28),s,[.12,1.12,-.5],[1.2,0,.1])),t(c(K(.46,.018,5,24),s,[.12,1.13,-.47],[-.37,0,0]))}break;case`scrap`:{c(t2(new hc(1.5,.07,.75,24,1,12),e=>{e.y+=Math.sin(e.x*2.4)*.16+Math.sin(e.x*13+e.z*5)*.012,e.z*=1+Math.sin(e.x*17)*.05}),s,[0,0,0],[.4,.2,.4]);for(let[e,t]of[[-.55,.22],[-.55,-.22],[.5,.2]])c(W(.07,.08,.13,6),o(9071184,.6,.6),[e*.92,e*.38+.04,t],[.4,.2,.4]);c(Y([[-.09,-.7],[.09,-.7],[.09,.4],[.22,.52],[.2,.72],[.08,.62],[-.02,.6],[-.1,.72],[-.22,.56],[-.09,.4]],.12,.02),s,[.3,.1,.2],[0,.4,-.5]);let e=[];for(let t=0;t<60;t++)e.push([Math.cos(t*.62)*.2,t*.0125-.36,Math.sin(t*.62)*.2]);c(q(e,.038,180,!1,7),o(8018504,.7,.6),[-.42,-.12,.3],[.5,0,.6])}break;case`hammer`:c(J([[0,-.2],[.3,-.2],[.33,-.17],[.33,.02],[.27,.08],[.2,.14],[.2,.3],[0,.3]],32,!1),s,[.54,.55,0],[0,0,1.57]),c(X(.44,.42,.42,.2),s,[.05,.55,0]);for(let e of[-.12,.12])c(q([[-.1,.62,e*.7],[-.42,.62,e],[-.72,.42,e*1.2],[-.86,.18,e*1.25]],.085,20,!1,10),s);c(t2(new _c(.115,.14,1.7,20,24),e=>{let t=1+.12*Math.sin((e.y+.85)*3.2);e.x*=t,e.z*=t*.78}),d,[.05,-.4,0]);for(let e=0;e<5;e++)c(K(.128,.014,5,14),o(3810583,0,.9),[.05,-.9+e*.07,0],[1.57,0,0],[1,.8,1]);c(U(.2,.05,.05),o(0x9aa2a6),[.05,.775,0]);break;case`foil`:{let e=(e,t)=>t2(new Su(e,5),e=>{let n=Math.sin(e.x*9*t+e.y*4)+Math.sin(e.y*11*t-e.z*5)+Math.sin(e.z*10*t+e.x*6),r=1-Math.abs(n)*.13;e.multiplyScalar(r)});c(e(.8,1),s,[0,0,0],[0,0,0],[1,.7,.9]),c(e(.46,1.6),s,[.5,.22,.1]),c(t2(new hc(.9,.02,.6,18,1,12),e=>{e.y+=Math.sin(e.x*14+e.z*5)*.05+Math.sin(e.z*17)*.04}),s,[-.5,.2,.25],[.5,.3,.7])}break;case`watch`:{let e=o(5913128,0,.8),t=o(0xf4eedd,0,.4),n=o(0xd9b98a,0,.9);c(J([[0,-.14],[.5,-.14],[.6,-.08],[.62,.04],[.58,.12],[.51,.15],[.49,.11],[0,.11]],48,!1),s,[0,0,0],[1.57,0,0]),c(W(.49,.49,.02,32),t,[0,0,.115],[1.57,0,0]),c(v2(.55,.022,60),s,[0,0,.14]);for(let e=0;e<12;e++){let t=e*.5236;c(U(e%3?.018:.035,e%3?.06:.11,.015),u,[Math.sin(t)*.41,Math.cos(t)*.41,.13],[0,0,-t])}c(Y([[-.022,-.06],[.022,-.06],[.03,.2],[0,.34],[-.03,.2]],.012,.003),u,[0,0,.15],[0,0,.25]),c(Y([[-.026,-.05],[.026,-.05],[.034,.14],[0,.23],[-.034,.14]],.012,.003),u,[0,0,.145],[0,0,-1.25]),c(W(.03,.03,.03,12),s,[0,0,.165],[1.57,0,0]),c(K(.08,.008,5,14),u,[0,-.2,.13]),c(U(.01,.07,.01),u,[.01,-.18,.135]),c(J([[0,0],[.07,0],[.075,.05],[.07,.1],[0,.1]],16),s,[.62,0,0],[0,0,-1.57]);for(let t of[-1,1]){for(let e of[-.27,.27])c(X(.09,.22,.14,.4),s,[e,t*.62,-.02]);c(Ey([[0,t*.62,-.02],[0,t*.95,-.06],[0,t*1.3,-.2]],.42,.07,[1,0,0],12),e);for(let e of[-.17,.17])for(let r=0;r<7;r++)c(U(.018,.055,.012),n,[e,t*(.7+r*.085),.015-r*.016-(r>4?(r-4)*.012:0)],[-t*.18,0,0])}for(let e=0;e<3;e++)c(W(.022,.022,.02,8),u,[0,-.86-e*.12,-0-e*.045],[1.57,0,0])}break;case`compass`:{let e=o(16183e3,0,.4),t=o(0xc0392b,.1);c(J([[0,-.14],[.68,-.14],[.79,-.08],[.82,.02],[.79,.12],[.72,.15],[.66,.1],[0,.1]],52,!1),s,[0,-.1,0],[1.57,0,0]),c(W(.66,.66,.02,36),e,[0,-.1,.105],[1.57,0,0]),c(v2(.77,.026,72),s,[0,-.1,.13]);for(let e=0;e<32;e++){let t=e*.19635,n=e%8==0?.1:e%4==0?.07:.035;c(U(.012,n,.01),u,[Math.sin(t)*(.62-n/2),-.1+Math.cos(t)*(.62-n/2),.12],[0,0,-t])}for(let e=0;e<8;e++){let t=e%2?.26:.42;c(Y([[0,t],[.05,.05],[0,0]],.012,.002),u,[0,-.1,.12],[0,0,e*.7854]),c(Y([[0,t],[0,0],[-.05,.05]],.012,.002),s,[0,-.1,.12],[0,0,e*.7854])}c(Y([[-.05,0],[.05,0],[0,.48]],.02,.004),t,[0,-.1,.16],[0,0,-.5]),c(Y([[-.05,0],[.05,0],[0,.48]],.02,.004),o(3358794,.6),[0,-.1,.16],[0,0,2.64]),c(G(.045,10,8),s,[0,-.1,.18]),c(J([[0,0],[.09,0],[.07,.07],[.1,.12],[.08,.2],[0,.2]],18),s,[0,.68,0]),c(K(.17,.035,8,18),s,[0,1,0])}break;case`cup`:c(J([[0,-.9],[.55,-.9],[.57,-.86],[.5,-.8],[.3,-.74],[.13,-.66],[.1,-.55],[.1,-.2],[.14,-.12],[.36,-.02],[.54,.14],[.6,.4],[.63,.72],[.69,.87],[.65,.88],[.57,.72],[.53,.4],[.44,.2],[0,.1]],56)),c(J([[.09,-.08],[.16,-.05],[.18,0],[.16,.05],[.09,.08]],28),s,[0,-.42,0]),c(v2(.55,.03,48),s,[0,-.86,0],[1.57,0,0]);for(let[e,t]of[[.645,.72],[.615,.42]])c(v2(e,.022,56),s,[0,t,0],[1.57,0,0]);for(let e=0;e<8;e++){let t=e*.7854;c(yy(.062),o(e%2?0xc93655:3112895,.1,.1),[Math.sin(t)*.63,.57,Math.cos(t)*.63]),c(K(.075,.016,6,14),s,[Math.sin(t)*.625,.57,Math.cos(t)*.625],[0,t,0])}for(let e=0;e<12;e++){let t=e*.5236;c(q([[Math.sin(t)*.14,-.1,Math.cos(t)*.14],[Math.sin(t)*.4,-0,Math.cos(t)*.4],[Math.sin(t)*.57,.2,Math.cos(t)*.57],[Math.sin(t)*.595,.33,Math.cos(t)*.595]],.025,12,!1,6))}for(let e of[-1,1])c(q([[e*.6,.3,0],[e*.82,.2,0],[e*.95,.45,0],[e*.88,.72,0],[e*.7,.7,0],[e*.72,.58,0]],.04,34,!1,9));break;case`necklace`:for(let e=0;e<40;e++){let t=-1.2+e/39*5.54,n=Math.cos(t)*.72,r=.3+Math.sin(t)*.68;c(K(.05,.016,6,9),s,[n,r,0],[e%2?1.2:0,0,t+1.57],[1.35,1,1])}c(K(.07,.022,6,12),s,[0,-.36,.02]),c(G(.4,18,14),s,[0,-.72,0],[0,0,0],[.92,1.05,.28]),c(v2(.37,.034,32),s,[0,-.72,.07],[0,0,0],[.95,1.06,1]),c(K(.25,.018,6,24),s,[0,-.72,.1],[0,0,0],[.95,1.06,1]),c(yy(.15),o(0xd4456a,.1,.1),[0,-.72,.13],[.3,.2,0],[1,1.25,.7]);for(let e=0;e<8;e++)c(G(.028,8,6),s,[Math.sin(e*.7854)*.19,-.72+Math.cos(e*.7854)*.21,.13]);c(G(.07,12,10),s,[0,-1.18,0]),c(G(.045,10,8),s,[0,-1.27,0]);break;case`nugget`:c(_2(.78,1.3),s,[0,0,0],[.4,.3,0],[1.1,.75,.8]),c(_2(.46,4.1),s,[.5,.2,.1]),c(_2(.4,2.2),s,[-.5,-.12,.2]),e.metal===`gold`&&c(yy(.2,0),o(0xe9e4da,0,.3),[.2,.42,.34]);break;case`brooch`:c(t2(new td(.7,.15,14,90,5.2),e=>{let t=Math.atan2(e.y,e.x),n=Math.hypot(e.x,e.y),r=.9+.1*Math.cos(t*36),i=.7+(n-.7)*r;e.x*=i/n,e.y*=i/n,e.z*=r}),s,[0,0,0],[0,0,-1]);for(let[e,t]of[[.38,-.6],[.69,.18]])c(G(.2,18,14),s,[e,t,0]),c(v2(.19,.03,18),s,[e,t,.03]),c(yy(.08),o(0xc93655,.1,.1),[e,t,.17]),c(K(.09,.018,6,14),s,[e,t,.16]);c(q([[-.95,.45,.17],[-.3,.15,.2],[.5,-.2,.18],[1,-.44,.12]],.045,24,!1,9)),c(K(.13,.035,8,18),s,[-.67,.3,.12],[0,1.2,0]),c(yy(.13),o(3112895,.1,.1),[-.7,-.05,.15]),c(K(.14,.025,7,18),s,[-.7,-.05,.13]);for(let e=0;e<5;e++){let t=1+e*.36;c(q([[-.07,0,0],[0,.07,.02],[.07,0,0],[0,-.07,.02]],.014,16,!0,5),s,[Math.cos(t)*.7,Math.sin(t)*.7,.15],[0,0,t])}break;case`helmet`:{c(J([[.72,-.2],[.77,-.1],[.78,.12],[.7,.44],[.52,.68],[.28,.81],[0,.85]],56),Object.assign(s.clone(),{side:2})),c(J([[.76,-.02],[.99,-.1],[1.01,-.13],[.98,-.15],[.75,-.08]],48,!1),s),c(K(.785,.028,7,40),s,[0,.04,0],[1.57,0,0]),c(v2(.775,.024,60),s,[0,.14,0],[1.57,0,0]),c(q([[0,.5,.64],[0,.78,.34],[0,.86,0],[0,.78,-.34],[0,.5,-.64]],.055,30,!1,8));let e=o(0xb3372c,0,.9),t=o(8200217,0,.95);for(let n=0;n<27;n++){let r=-1.05+n/26*2.1,i=.42+.05*Math.sin(n*2.4);c(t2(new hc(.11,i,.075,1,5,1),e=>{e.x*=1-.3*Math.abs(e.y/i)}),n%3?e:t,[Math.sin(n*5)*.008,.02+Math.cos(r)*(.86+i/2),Math.sin(r)*(.74+i/2)],[r,0,0])}for(let e of[-1,1]){c(Y([[-.2,.36],[.2,.36],[.24,.05],[.12,-.32],[-.02,-.42],[-.15,-.28],[-.22,.02]],.05,.012),s,[e*.74,-.52,.2],[0,1.57,e*.08]),c(K(.1,.022,7,16),s,[e*.78,-.48,.2],[0,1.57,0]);for(let t of[-.25,-.75])c(G(.035,8,6),l,[e*.785,t,.2])}c(q([[-.62,.2,.48],[-.3,.32,.72],[0,.24,.8],[.3,.32,.72],[.62,.2,.48]],.035,30,!1,8),l)}break;case`sword`:{let e=new fi;e.rotation.z=-.7,e.position.set(-.3,-.36,0),r.add(e);let t=t=>e.add(t);t(c(new _c(.075,.115,1.5,4),s,[0,.78,0],[0,0,0],[1,1,.28])),t(c(new vc(.075,.26,4),s,[0,1.66,0],[0,0,0],[1,1,.28]));for(let e of[-1,1])t(c(U(.035,1.05,.012),u,[0,.62,e*.027]));t(c(q([[-.42,.13,0],[-.28,.02,0],[0,0,0],[.28,.02,0],[.42,.13,0]],.055,26,!1,10),l));for(let e of[-1,1])t(c(G(.075,12,10),l,[e*.43,.15,0]));t(c(X(.2,.17,.15,.3),l,[0,0,0])),t(c(yy(.055),o(0xc93655,.1,.1),[0,0,.09])),t(c(W(.05,.055,.42,14),d,[0,-.29,0]));let n=[];for(let e=0;e<72;e++)n.push([Math.cos(e*.7)*.058,-.1-e*.0053,Math.sin(e*.7)*.058]);t(c(q(n,.009,200,!1,5),l)),t(c(J([[0,-.1],[.07,-.08],[.11,0],[.07,.08],[.05,.1],[0,.1]],22),l,[0,-.58,0])),t(c(G(.035,8,6),l,[0,-.7,0]))}break;case`dagger`:c(new _c(.13,.17,.95,4),s,[0,.36,0],[0,0,0],[1,1,.3]),c(new vc(.13,.52,4),s,[0,1.095,0],[0,0,0],[1,1,.3]);for(let e of[-1,1])c(q([[0,-.05,e*.05],[.03,.15,e*.046],[-.03,.35,e*.043],[.03,.55,e*.04],[0,.7,e*.037]],.012,24,!1,5),l);c(q([[-.42,-.08,0],[-.34,-.2,0],[0,-.17,0],[.34,-.2,0],[.42,-.08,0]],.065,26,!1,10));for(let e of[-1,1])c(G(.085,12,10),s,[e*.42,-.05,0]);c(yy(.07),o(3129210,.1,.1),[0,-.17,.08]),c(J([[0,-.27],[.1,-.27],[.075,-.18],[.105,0],[.075,.2],[.09,.27],[0,.27]],24),d,[0,-.5,0]);for(let e=0;e<6;e++)c(K(.093,.012,5,16),l,[0,-.67+e*.07,0],[1.57,0,0]);c(J([[0,-.12],[.08,-.1],[.15,0],[.09,.1],[0,.11]],24),s,[0,-.86,0]),c(G(.045,10,8),s,[0,-1,0]);break;case`chest`:{let e=o(9065512,0,.8),t=o(7948066,0,.85),n=o(4869456,.8,.5);c(U(1.7,.74,1),o(2759184,0,.9),[0,-.32,0]);for(let n=0;n<4;n++){let r=-.61+n*.2;for(let i of[-1,1])c(U(1.8,.185,.07),n%2?e:t,[0,r,i*.52]),c(U(.07,.185,1.04),n%2?t:e,[i*.87,r,0])}let i=new fi;i.position.set(0,.1,-.55),i.rotation.x=-.95,r.add(i);let a=e=>i.add(e);for(let n=0;n<9;n++){let r=.16+n/8*2.82;a(c(U(1.8,.2,.06),n%2?e:t,[0,Math.sin(r)*.52,.55-Math.cos(r)*.55],[r-1.57+0,0,0]))}for(let e of[-1,1])a(c(new _c(.52,.52,.05,28,1,!1,-1.57,Math.PI),t,[e*.86,0,.55],[0,0,1.57])),a(c(K(.57,.035,7,22,3.14),n,[e*.6,0,.55],[0,-1.57,0],[1,1,2]));for(let e of[-.6,.6]){c(U(.14,.82,.03),n,[e,-.32,.565]),c(U(.14,.03,1.1),n,[e,-.73,0]);for(let t of[-.62,-.32,-.02])c(G(.03,8,6),o(0x9a9da0),[e,t,.585])}for(let e of[-1,1]){for(let t of[-1,1])c(U(.09,.82,.09),n,[e*.87,-.32,t*.52]);c(q([[e*.92,-.2,.16],[+e,-.36,.12],[+e,-.36,-.12],[e*.92,-.2,-.16]],.028,16,!1,7),n)}c(X(.32,.34,.07,.3),l,[0,-.14,.58]),c(W(.045,.045,.03,14),u,[0,-.1,.615],[1.57,0,0]),c(U(.035,.11,.03),u,[0,-.17,.612]),c(K(.13,.014,6,20),l,[0,-.12,.615]);let s=c(_2(.7,3.3),l,[0,-.08,0],[0,0,0],[1.12,.36,.62]);s.castShadow=!1;for(let e=0;e<46;e++){let t=e*2.4,n=Math.sqrt((e+.5)/46),r=Math.cos(t)*n*.74,i=Math.sin(t)*n*.42;c(W(.13,.13,.03,18),e%5?l:o(0xd8dde0),[r,.09+.17*(1-n*n)+e%3*.014,i],[.5*Math.sin(e*3),0,.5*Math.cos(e*5)])}[3129210,0xd4456a,3112895,0xd4456a,3129210].forEach((e,t)=>c(yy(.09+t%2*.03),o(e,.1,.1),[-.45+t*.22,.27-Math.abs(t-2)*.03,.2-t%2*.24],[t,t*2,0])),c(q([[.35,.24,.1],[.5,.2,.36],[.58,.12,.56],[.56,-.12,.62],[.48,-.2,.63]],.022,26,!1,6),o(0xf4eedd,.1,.3));for(let e=0;e<4;e++)c(W(.13,.13,.03,18),l,[-.3+e*.24,-.72+e%2*.03,.78+e%2*.12],[e%2*.1,0,.12])}break;case`hoard`:{let e=o(0xb06a42,0,.9),t=o(7027236,0,.9);c(t2(J([[0,-.8],[.32,-.8],[.36,-.74],[.6,-.55],[.77,-.25],[.8,.02],[.7,.26],[.54,.4],[.54,.46],[.66,.54],[.62,.57],[.5,.48],[.48,.38],[0,.3]],64),e=>{if(e.y>.38){let t=Math.atan2(e.z,e.x);e.y-=Math.max(0,Math.sin(t*2-.4)+Math.sin(t*7)*.3-.75)*.28}}),e);for(let e of[-.1,.12])c(K(e>0?.775:.8,.018,6,40),t,[0,e,0],[1.57,0,0]);for(let e=0;e<20;e++){let n=e*.314;c(q([[-.1,-.045,0],[0,.055,.015],[.1,-.045,0]],.013,8,!1,5),t,[Math.sin(n)*.797,.01,Math.cos(n)*.797],[0,n,0])}c(q([[-.25,.42,.44],[-.36,.22,.62],[-.3,0,.745],[-.42,-.25,.65]],.01,14,!1,4),u);for(let e=0;e<40;e++){let t=e*2.4,n=Math.sqrt((e+.5)/40)*.46;c(W(.13,.13,.03,18),e%3?s:l,[Math.cos(t)*n,.44+.2*(1-(n/.46)**2)+e%3*.014,Math.sin(t)*n],[.55*Math.sin(e*3),0,.55*Math.cos(e*2)])}for(let e=0;e<12;e++)c(W(.13,.13,.03,18),e%4?s:l,[.52+e%4*.15,-.78+Math.floor(e/4)*.032,.5-e%3*.16],[e>7?.25:0,0,e%3*.06])}break;case`idol`:c(new Cu([[0,-1],[.56,-1],[.58,-.94],[.56,-.86],[.46,-.82],[.44,-.78],[.37,-.7],[.27,-.5],[.3,-.28],[.41,-.12],[.36,-.02],[.17,.05],[.15,.1],[0,.1]].map(([e,t])=>new F(e,t)),40),s,[0,0,0],[0,0,0],[1,1,.8]),c(G(.34,16,12),s,[0,.38,.04],[0,0,0],[.92,1.08,.85]),c(W(.52,.52,.07,32),s,[0,.4,-.12],[1.57,0,0]),c(v2(.49,.045,30),s,[0,.4,-.07]);for(let e=0;e<15;e++){let t=-.55+e/14*4.24,n=e%2?.26:.4;c(new vc(.075,n,16),s,[Math.cos(t)*(.5+n/2),.4+Math.sin(t)*(.5+n/2),-.12],[0,0,t-1.57],[1,1,.5])}c(new vc(.06,.24,12),s,[0,.37,.34],[-.12,0,0]),c(K(.09,.022,8,12),s,[0,.2,.31],[0,0,0],[1,.55,1]);for(let e of[-1,1])c(K(.075,.02,8,12),s,[e*.125,.44,.3],[0,e*.35,0],[1.15,.8,1]),c(yy(.052),o(3112895,.1,.1),[e*.125,.44,.29]),c(new gc(.075,.36,6,12),s,[e*.35,-.3,.12],[-.5,0,e*.35]),c(G(.085,10,8),s,[e*.2,-.42,.27]);for(let e of[-.62,-.74])c(v2(e<-.7?.41:.345,.025,26),s,[0,e,0],[1.57,0,0],[1,.8,1]);break;case`crown`:c(J([[.79,-.28],[.8,-.25],[.84,.18],[.87,.2],[.82,.2],[.76,-.25],[.75,-.28]],64,!1),Object.assign(s.clone(),{side:2}),[0,-.3,0]);for(let[e,t]of[[.81,-.56],[.86,-.12]])c(K(e,.045,9,40),s,[0,t,0],[1.57,0,0]),c(v2(e+.03,.026,64),s,[0,t+(t<-.3?.075:-.075),0],[1.57,0,0]);c(J([[.72,-.5],[.74,-.1],[.68,.22],[.42,.42],[0,.44]],40),o(8199992,0,.95));for(let e=0;e<8;e++){let t=e*.7854,n=e%2==0,r=(e,n)=>[Math.sin(t)*e,n,Math.cos(t)*e];n?(c(Y([[-.09,0],[.09,0],[.05,.14],[.2,.16],[.21,.3],[.07,.29],[.08,.46],[0,.53],[-.08,.46],[-.07,.29],[-.21,.3],[-.2,.16],[-.05,.14]],.05,.014),s,r(.86,-.1),[0,t,0]),c(yy(.06),o(3129210,.1,.1),r(.9,.13))):(c(new vc(.1,.3,14),s,r(.86,.03),[0,0,0],[1,1,1]),c(G(.075,14,10),o(0xf4eedd,.1,.28),r(.86,.23))),c(yy(.1),o(n?0xc93655:3112895,.1,.1),r(.85,-.34),[0,t,0],[1,1.2,.7]),c(v2(.12,.022,14),s,r(.835,-.34),[0,t,0],[1,1.2,1]),c(G(.04,10,8),o(0xf4eedd,.1,.28),[Math.sin(t+.39)*.84,-.34,Math.cos(t+.39)*.84])}for(let e of[0,1.5708])c(q([[Math.sin(e)*.84,.3,Math.cos(e)*.84],[Math.sin(e)*.72,.7,Math.cos(e)*.72],[Math.sin(e)*.3,.86,Math.cos(e)*.3],[0,.78,0],[-Math.sin(e)*.3,.86,-Math.cos(e)*.3],[-Math.sin(e)*.72,.7,-Math.cos(e)*.72],[-Math.sin(e)*.84,.3,-Math.cos(e)*.84]],.045,50,!1,9));c(G(.12,16,12),s,[0,.9,0]),c(U(.05,.24,.05),s,[0,1.1,0]),c(U(.17,.05,.05),s,[0,1.12,0]);break;case`mask`:c(t2(new ed(.85,56,40),e=>{e.x*=.85,e.y*=1.12,e.z=e.z<0?e.z*.12:e.z*.5;let t=+(e.z>0);e.x*=1-Math.max(0,-e.y)*.22;let n=Math.exp(-(((Math.abs(e.x)-.28)/.17)**2+((e.y-.14)/.12)**2)),r=Math.exp(-(((Math.abs(e.x)-.34)/.18)**2+((e.y+.14)/.14)**2)),i=Math.exp(-(((Math.abs(e.x)-.28)/.24)**2+((e.y-.36)/.07)**2));e.z+=t*(r*.06+i*.07-n*.09)}),s),c(Y([[-.07,.32],[.07,.32],[.15,-.14],[.06,-.2],[-.06,-.2],[-.15,-.14]],.16,.04),s,[0,0,.42],[-.16,0,0]);for(let e of[-1,1]){c(G(.12,14,10),u,[e*.28,.14,.3],[0,e*.3,0],[1.25,.55,.35]),c(q([[-.17,0,0],[0,.085,.03],[.17,0,0],[0,-.075,.03]],.022,28,!0,7),s,[e*.28,.14,.33],[0,e*.35,0]),c(yy(.05),o(3515791,.1,.1),[e*.28,.14,.35]),c(K(.16,.045,9,20),s,[e*.76,-.06,0],[0,e*.5,0],[.75,1.2,1]),c(W(.1,.1,.05,20),l,[e*.8,-.42,.04],[1.57,0,0]),c(yy(.05),o(0xc93655,.1,.1),[e*.8,-.42,.08]);for(let t=0;t<3;t++)c(q([[e*.5,-.12-t*.075,.335-t*.02],[e*.62,-.1-t*.075,.2-t*.015]],.014,5,!1,5),u)}c(q([[-.2,-.41,.36],[-.07,-.375,.43],[0,-.39,.435],[.07,-.375,.43],[.2,-.41,.36]],.032,20,!1,8)),c(q([[-.18,-.43,.35],[0,-.49,.42],[.18,-.43,.35]],.036,18,!1,8)),c(q([[-.18,-.42,.365],[0,-.43,.435],[.18,-.42,.365]],.01,12,!1,5),u),c(Ey([[-.7,.42,.12],[-.42,.58,.32],[0,.65,.4],[.42,.58,.32],[.7,.42,.12]],.15,.05,[0,1,0],34),l);for(let e=0;e<9;e++){let t=-.56+e*.14,n=.65-t*t*.42,r=.43-t*t*.62;c(yy(.045),o([3515791,0xc93655,3112895][e%3],.1,.1),[t,n,r]),c(Y([[-.06,0],[.06,0],[.045,.3],[0,.4-t*t*.3],[-.045,.3]],.03,.01),s,[t*1.15,n+.07,r-.12],[-.12,0,-t*.75])}break;case`bell`:c(J([[0,.47],[.16,.47],[.3,.42],[.37,.28],[.41,0],[.48,-.35],[.6,-.6],[.78,-.76],[.76,-.8],[.68,-.76],[.5,-.55],[.36,0],[0,.32]],56));for(let[e,t,n]of[[.385,.2,.018],[.4,.12,.018],[.56,-.52,.02],[.73,-.71,.026]])c(K(e,n,7,44),s,[0,t,0],[1.57,0,0]);for(let e=0;e<10;e++){let t=e*.628;c(q([[-.07,.07,0],[0,-.05,.02],[.07,.07,0]],.014,10,!1,5),s,[Math.sin(t)*.46,-.2,Math.cos(t)*.46],[-.15,t,0]),c(G(.02,7,5),s,[Math.sin(t)*.475,-.33,Math.cos(t)*.475])}c(J([[0,.45],[.12,.45],[.08,.52],[.09,.58],[0,.58]],24),s),c(J([[0,.56],[.09,.56],[.075,.66],[.115,.85],[.125,1],[.09,1.09],[0,1.12]],26),d),c(G(.05,10,8),s,[0,1.14,0]),c(W(.03,.03,.5,8),s,[0,-.52,0]),c(G(.15,14,10),s,[0,-.8,0]);break;case`key`:for(let e=0;e<3;e++){let t=e*2.094+1.57;c(K(.2,.06,9,22),s,[Math.cos(t)*.24,.72+Math.sin(t)*.24,0]),c(G(.06,10,8),s,[Math.cos(t)*.5,.72+Math.sin(t)*.5,0])}c(yy(.09),o(0xc93655,.1,.1),[0,.72,.03]),c(J([[0,.42],[.12,.4],[.14,.34],[.08,.28],[.08,.2],[.13,.15],[.13,.1],[.08,.06],[.075,-.85],[.1,-.88],[.1,-.94],[.06,-.98],[0,-.98]],28),s),c(Y([[0,.24],[.4,.24],[.4,.1],[.24,.1],[.24,.03],[.4,.03],[.4,-.24],[.28,-.24],[.28,-.1],[.16,-.1],[.16,-.24],[0,-.24]],.08,.014),s,[.04,-.62,0]);break;case`spoon`:c(t2(new ed(.38,36,26),e=>{e.x*=.86*(1+e.y*.35),e.y*=1.2,e.z=e.z>0?e.z*.12-.1*Math.max(0,1-(e.x/.3)**2-(e.y/.42)**2):e.z*.4}),s,[0,.66,.04]),c(q([[0,.28,-0],[0,.1,.05],[0,-.4,.07],[0,-.9,0]],.052,26,!1,10),s),c(Y([[-.05,.2],[.05,.2],[.12,-.05],[.13,-.2],[.07,-.3],[0,-.34],[-.07,-.3],[-.13,-.2],[-.12,-.05]],.05,.018),s,[0,-.86,.02],[.08,0,0]),c(q([[-.07,-.95,.055],[-.09,-1.05,.05],[0,-1.13,.045],[.09,-1.05,.05],[.07,-.95,.055],[0,-.85,.06]],.012,30,!0,5),s),c(K(.035,.012,6,12),s,[0,-1.02,.055]);break;case`horseshoe`:c(t2(new td(.68,.17,12,80,4.4),e=>{let t=Math.hypot(e.x,e.y),n=.68+(t-.68)*1.25;e.x*=n/t,e.y*=n/t,e.z=Math.max(-.075,Math.min(.075,e.z))}),s,[0,.1,0],[0,0,-.63],[1,1.15,1]);for(let e=0;e<8;e++){let t=-.42+e*.32+(e>3?1.76:0),n=Math.cos(t)*.7,r=.1+Math.sin(t)*.8;c(U(.07,.12,.03),u,[n,r,.075],[0,0,t-1.57]),e%3&&c(X(.055,.09,.05,.3),o(0x9a7a5a,.6),[n,r,.09],[0,0,t-1.5])}c(q(Array.from({length:24},(e,t)=>{let n=-.5+t*.18;return[Math.cos(n)*.7,.1+Math.sin(n)*.8,.072]}),.016,60,!1,5),u);for(let e of[-1,1])c(X(.24,.12,.2,.3),s,[e*.55,-.42,-.02],[0,0,e*.75]);break;case`bar`:{let e=o(0xb87f1a);c(t2(new hc(2,.52,1,24,6,12),e=>{let t=1-(e.y+.26)*.36;e.x*=.5+.5*t,e.z*=t,e.y+=Math.sin(e.x*9)*Math.cos(e.z*11)*.006}),s),c(Y([[-.62,-.23],[.62,-.23],[.62,.23],[-.62,.23]],.03,.012),e,[0,.262,0],[-1.57,0,0]),c(Y([[-.58,-.19],[.58,-.19],[.58,.19],[-.58,.19]],.03,.01),s,[0,.27,0],[-1.57,0,0]),c(K(.12,.018,6,22),e,[-.36,.295,0],[1.57,0,0]);for(let t=0;t<6;t++)c(U(.02,.012,.09),e,[-.36+Math.cos(t*1.047)*.055,.293,Math.sin(t*1.047)*.055],[0,-t*1.047+1.57,0]);for(let t=0;t<3;t++)for(let n=0;n<5-t;n++)c(U(.05,.014,.07),e,[0+n*.1,.292,-.1+t*.1])}break;case`kettle`:c(J([[0,-.72],[.5,-.72],[.56,-.66],[.66,-.4],[.68,-.15],[.6,.12],[.4,.34],[.36,.4],[.36,.44],[0,.44]],48)),c(J([[0,.6],[.05,.59],[.12,.55],[.33,.47],[.35,.43],[0,.42]],36),s),c(J([[0,.76],[.07,.74],[.09,.68],[.05,.61],[0,.6]],20),u);for(let[e,t]of[[.57,-.66],[.625,.07]])c(K(e,.018,6,40),s,[0,t,0],[1.57,0,0]);c(t2(q([[.52,-.38,0],[.8,-.3,0],[.9,.05,0],[1.08,.28,0],[1.2,.32,0]],.1,34,!1,14),e=>{let t=1.35-(e.x-.5)*.85;e.z*=t}),s);for(let e of[-1,1])c(X(.07,.17,.12,.3),s,[e*.47,.32,0],[0,0,e*.3]),c(G(.03,8,6),u,[e*.47,.35,.07]);c(q([[-.48,.35,0],[-.56,.75,0],[-.32,1.05,0],[.32,1.05,0],[.56,.75,0],[.48,.35,0]],.03,44,!1,8),u),c(q([[-.27,1.07,0],[0,1.085,0],[.27,1.07,0]],.062,14,!1,12),d);for(let e=0;e<5;e++)c(G(.022,7,5),s,[.56+e%2*.09,-.5+e*.06,.13-e%3*.02]);break;case`disc`:{let e=o(3112308,.6,.5);c(t2(new _c(.98,.98,.1,72,1),e=>{let t=1+Math.sin(Math.atan2(e.z,e.x)*11)*.006;e.x*=t,e.z*=t}),e,[0,0,0],[1.57,0,0]),c(K(.95,.045,8,48),l),c(v2(.86,.02,84),l,[0,0,.05]),c(W(.27,.27,.05,32),l,[-.34,.06,.06],[1.57,0,0]);for(let e=0;e<14;e++){let t=e*.449;c(Y([[-.032,0],[.032,0],[0,.11]],.02,.004),l,[-.34+Math.sin(t)*.29,.06+Math.cos(t)*.29,.06],[0,0,-t])}c(K(.17,.014,6,24),e,[-.34,.06,.09]);let t=new gl;t.absarc(0,0,.32,-1.9,1.9,!1),t.absarc(-.17,0,.3,1.45,-1.45,!0),c(Y(t,.03,.006),l,[.4,.12,.065],[0,0,.35]);let n=(e,t,n,r=0)=>Array.from({length:14},(i,a)=>{let o=t+(n-t)*a/13;return[Math.cos(o)*e,r+Math.sin(o)*e,.06]});for(let e of[-1,1])c(Ey(n(.79,e>0?-.6:2.54,e>0?.6:3.74),.075,.03,[0,0,1],24),l);for(let e=0;e<3;e++)c(q(n(.42-e*.07,3.6,5.8,-.28),.016,20,!1,6),l);for(let[e,t]of[[.05,.62],[-.2,.55],[.3,.6],[.02,.4],[-.02,-.12],[.12,.05],[-.5,.5],[.55,-.3],[-.55,-.35],[.1,.24],[.04,.32],[.14,.34],[.09,.42],[-.05,.72],[.45,.62]])c(G(.032,10,8),l,[e,t,.055],[0,0,0],[1,1,.6])}}return function(e){let t=new Map;e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh)return;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();n.deleteAttribute(`uv`),n.applyMatrix4(e.matrixWorld),e.geometry.dispose();let r=t.get(e.material);r?r.push(n):t.set(e.material,[n])});let n=new fi;for(let[e,r]of t){let t=new bs(ly(r),e);t.castShadow=!0,n.add(t),r.forEach(e=>e.dispose())}return n}(r)}function b2(e){e.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())})}var x2=class{renderer=new m0({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});scene=new bi;camera=new Cf(32,1,.1,20);model=null;cache=new Map;live=!1;t=0;constructor(){this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.7;let e=new xm(this.renderer);this.scene.environment=e.fromScene(new mv,.03).texture,e.dispose();let t=new tp(0xfff0d0,3);t.position.set(2,3,4);let n=new tp(9425151,1.6);n.position.set(-3,1,-2),this.scene.add(t,n),this.camera.position.set(0,.5,4.6),this.camera.lookAt(0,0,0)}show(e,t){this.model&&(this.scene.remove(this.model),b2(this.model)),this.model=y2(iv(e),t),this.scene.add(this.model)}thumb(e,t=.95){let n=Math.round(t*4)/4,r=`${e}:${n}`,i=this.cache.get(r);if(i)return i;if(this.live)return``;this.renderer.setPixelRatio(1),this.renderer.setSize(144,144,!1),this.show(e,n),this.model.rotation.set(.12,-.45,0),this.renderer.render(this.scene,this.camera);let a=this.renderer.domElement.toDataURL();return this.cache.set(r,a),a}thumbOf(e,t){let n=this.cache.get(e);if(n)return n;this.model&&=(this.scene.remove(this.model),b2(this.model),null);let r=t(),i=new np(0xffffff,1.4);this.renderer.setPixelRatio(1),this.renderer.setSize(224,224,!1),r.rotation.y=-.4,this.scene.add(r,i),this.renderer.render(this.scene,this.camera),this.scene.remove(r,i);let a=this.renderer.domElement.toDataURL();return this.cache.set(e,a),a}start(e,t){this.live=!0,this.t=0,this.renderer.setPixelRatio(Math.min(2,devicePixelRatio)),this.renderer.setSize(340,340,!1),this.show(e.defId,e.condition),t.appendChild(this.renderer.domElement)}stop(){this.live=!1,this.renderer.domElement.remove()}update(e){if(!this.live||!this.model)return;this.t+=e;let t=Math.min(1,this.t/.55),n=1+1.7*(t-1)**3+.7*(t-1)**2;this.model.scale.setScalar(Math.max(.01,n)*1.08),this.model.rotation.set(.12+Math.sin(this.t*.9)*.08,this.t*.95-.5+(1-t)*5,0),this.renderer.render(this.scene,this.camera)}},S2=[{id:`d1`,tier:1,name:`Marlow 100`,tagline:`Second-hand, single coil`,perk:`Beeps at any metal, and sometimes at nothing. Reaches 1.5 m.`,price:0,upkeep:0,radius:.95,maxDepth:1.5,stability:.45,groundBalance:.1,pinpointError:.62,idError:null,tones:1,canDiscriminate:!1,showsDepth:!1,showsSize:!1,groundScan:!1,color:0xa2603a},{id:`d2`,tier:2,name:`Marlow Fieldmate`,tagline:`Needle meter, two tones`,perk:`Low tone for iron, high tone for the rest. Press Q to mute iron.`,price:240,upkeep:4,radius:1.05,maxDepth:2.2,stability:.62,groundBalance:.3,pinpointError:.5,idError:null,tones:2,canDiscriminate:!0,showsDepth:!1,showsSize:!1,groundScan:!1,color:6258501},{id:`d3`,tier:3,name:`Marlow Pathfinder`,tagline:`Digital, with target ID`,perk:`Shows a number for each signal, so you can guess the metal before digging.`,price:1100,upkeep:14,radius:1.15,maxDepth:3,stability:.76,groundBalance:.5,pinpointError:.3,idError:9,tones:3,canDiscriminate:!0,showsDepth:!1,showsSize:!1,groundScan:!1,color:4158353},{id:`d4`,tier:4,name:`Halden Spectra`,tagline:`Multi-frequency`,perk:`Shows how deep the target is. Works in mineralized ground.`,price:5200,upkeep:45,radius:1.3,maxDepth:4.1,stability:.88,groundBalance:.86,pinpointError:.13,idError:5,tones:3,canDiscriminate:!0,showsDepth:!0,showsSize:!1,groundScan:!1,color:0xd9973a},{id:`d5`,tier:5,name:`Halden Deepcoil`,tagline:`Large coil, deep search`,perk:`Estimates target size. Tells a chest from a coin.`,price:24e3,upkeep:160,radius:1.6,maxDepth:5.6,stability:.94,groundBalance:.92,pinpointError:.09,idError:3,tones:3,canDiscriminate:!0,showsDepth:!0,showsSize:!0,groundScan:!1,color:0xb23a35},{id:`d6`,tier:6,name:`Halden Groundscan`,tagline:`Ground-penetrating radar`,perk:`Draws the ground beneath you on a screen as you sweep.`,price:95e3,upkeep:550,radius:2,maxDepth:7.5,stability:.98,groundBalance:.97,pinpointError:.04,idError:2,tones:3,canDiscriminate:!0,showsDepth:!0,showsSize:!0,groundScan:!0,color:0xf0e6cf}],C2=[{id:`s1`,tier:1,name:`Hand Trowel`,tagline:`Steel, wooden handle`,perk:`Slow, but never damages a find. You keep it as tool 3.`,price:0,upkeep:0,radius:.36,bite:.095,strokeTime:.38,maxDepth:1.3,stamina:2.4,rockPower:.35,rootPower:.5,roughness:0,powered:!1,color:0xb5652f},{id:`s2`,tier:2,name:`Garden Shovel`,tagline:`Long handle, round point`,perk:`Moves twice as much soil per stroke. Digs to 2.2 m.`,price:120,upkeep:2,radius:.48,bite:.165,strokeTime:.44,maxDepth:2.2,stamina:3.2,rockPower:.7,rootPower:.9,roughness:.3,powered:!1,color:8359059},{id:`s3`,tier:3,name:`Reinforced Shovel`,tagline:`Hardened steel blade`,perk:`Breaks rocks. Digs to 3.2 m.`,price:650,upkeep:8,radius:.52,bite:.21,strokeTime:.42,maxDepth:3.2,stamina:3,rockPower:2.2,rootPower:1.4,roughness:.34,powered:!1,color:4478046},{id:`s4`,tier:4,name:`Relic Spade`,tagline:`Serrated edges, narrow blade`,perk:`Cuts through roots and rarely damages finds. Digs to 4.3 m.`,price:3200,upkeep:26,radius:.55,bite:.27,strokeTime:.38,maxDepth:4.3,stamina:2.4,rockPower:2.8,rootPower:5,roughness:.12,powered:!1,color:0xd1a13b},{id:`s5`,tier:5,name:`Powered Auger`,tagline:`Petrol engine, screw bit`,perk:`Drills a narrow shaft without tiring you. Often damages finds. Digs to 6 m.`,price:14e3,upkeep:95,radius:.4,bite:.15,strokeTime:.13,maxDepth:6,stamina:0,rockPower:1.6,rootPower:2,roughness:.4,powered:!0,color:0xd0522c},{id:`s6`,tier:6,name:`Mini Excavator`,tagline:`Rubber tracks, diesel`,perk:`Opens a pit over two metres wide. Digs to 8 m.`,price:6e4,upkeep:340,radius:1.1,bite:.27,strokeTime:.24,maxDepth:8,stamina:0,rockPower:6,rootPower:6,roughness:.3,powered:!0,color:0xe8b62c}],w2=[{id:`pinpointer`,name:`Pinpointer Probe`,price:160,tagline:`Handheld probe`,perk:`Points to metal within 1.4 m while you dig.`},{id:`backpack1`,name:`Canvas Rucksack`,price:90,tagline:`Holds 12 finds`,perk:`Five more spaces than your starting bag.`},{id:`backpack2`,name:`Expedition Pack`,price:1400,requires:`backpack1`,tagline:`Holds 20 finds`,perk:`Room for a chest and everything else.`},{id:`batteries`,name:`Lantern & Batteries`,price:420,tagline:`One extra minute of digging`,perk:`Work for 60 seconds after sunset.`},{id:`gloves`,name:`Leather Work Gloves`,price:130,tagline:`Cowhide, reinforced palm`,perk:`Digging takes 40% less stamina. You climb out of holes faster.`},{id:`mineralScanner`,name:`Mineral Scanner`,price:900,tagline:`Clips onto any detector`,perk:`Labels hot rocks as false signals.`},{id:`cleaningKit`,name:`Restoration Kit`,price:550,tagline:`Brushes, picks and distilled water`,perk:`Restoring a find always improves it, and by more.`},{id:`appraisalKit`,name:`Field Appraisal Kit`,price:2600,tagline:`Loupe, scale and price guide`,perk:`Every find is appraised for free when you dig it up.`},{id:`historicalMaps`,name:`Historical Maps`,price:1800,tagline:`Parish and estate surveys`,perk:`Marks the richest ground on the strip at the top of the screen.`}],T2=e=>S2.find(t=>t.id===e)??S2[0],E2=e=>C2.find(t=>t.id===e)??C2[0],e4=Object.keys(ev),t4=(e,t)=>e.accessories.includes(t),n4=(e,t)=>e.market[t][e.market[t].length-1];function r4(e,t){let n=iv(t.defId);return Math.max(1,Math.round(t.baseValue*(.3+.7*t.condition)*n4(e,n.category)))}function i4(e,t){let n=r4(e,t);if(t.appraised)return[n,n];let r=n*bv(.75,1.2,t.estimateSeed),i=e=>{let t=e>1e3?100:e>200?10:e>40?5:1;return Math.max(1,Math.round(e/t)*t)};return[i(r*.7),i(r*1.35)]}function a4(e,t){if(t.appraised)return Math.max(1,Math.round(r4(e,t)*w0.pawnRate));let[n,r]=i4(e,t);return Math.max(1,Math.round((n+r)/2*w0.pawnUnappraisedRate))}var o4=(e,t)=>Math.max(w0.appraisalFeeMin,Math.round(i4(e,t)[1]*w0.appraisalFeeRate)),s4=(e,t)=>Math.max(w0.restoreCostMin,Math.round(i4(e,t)[1]*w0.restoreCostRate));function c4(e,t,n){e.money=Math.max(0,e.money+n),n>0?e.stats.earned+=n:e.stats.spent-=n,e.ledger.unshift({day:e.day,label:t,amount:n}),e.ledger.length>60&&(e.ledger.length=60)}var l4=(e,t)=>{let n=e.stash.findIndex(e=>e.uid===t);return n<0?null:e.stash.splice(n,1)[0]};function u4(e,t){let n=e.stash.filter(t),r=n.reduce((t,n)=>t+a4(e,n),0);return e.stash=e.stash.filter(e=>!n.includes(e)),n.length&&c4(e,`Sold ${n.length} item${n.length>1?`s`:``}`,r),r}function d4(e,t,n=Math.random){let r=e.stash.find(e=>e.uid===t);if(!r||r.restored)return null;let i=s4(e,r);if(e.money<i)return null;c4(e,`Restored ${iv(r.defId).name}`,-i);let a=r.condition;return r.condition=yv(a+(t4(e,`cleaningKit`)?bv(.16,.32,n()):bv(-.14,.24,n())),.1,1),r.restored=!0,r.condition-a}var f4=e=>e.appraised&&[`rare`,`legendary`].includes(iv(e.defId).rarity),p4=e=>T2(e.detector).upkeep+E2(e.digger).upkeep;function m4(e){let t=[...S2.filter(t=>e.ownedDetectors.includes(t.id)),...C2.filter(t=>e.ownedDiggers.includes(t.id)),...w2.filter(t=>t4(e,t.id))].reduce((e,t)=>e+t.price*.5,0),n=fv.filter(t=>e.permits.includes(t.id)).reduce((e,t)=>e+t.permit,0),r=e.stash.reduce((t,n)=>t+a4(e,n),0)+e.auctions.reduce((e,t)=>e+t.reserve,0);return Math.round(e.money+t+n+r)}var h4=[{cat:`gold`,push:.34,text:`Two banks close. Gold buyers are paying more.`},{cat:`gold`,push:-.26,text:`New mine opens overseas. Gold prices fall.`},{cat:`coins`,push:.32,text:`Coin fair in town this week. Collectors are buying.`},{cat:`coins`,push:-.24,text:`Forged coins found at auction. Buyers hold back.`},{cat:`jewelry`,push:.32,text:`Wedding season begins. Jewelry prices rise.`},{cat:`jewelry`,push:-.24,text:`Jewellers report a slow month. Prices drop.`},{cat:`relics`,push:.36,text:`Record crowds at the Roman exhibition. Relics in demand.`},{cat:`relics`,push:-.26,text:`Museums cut their budgets. Relic prices fall.`},{cat:`curios`,push:.4,text:`Antique fair doubles in size. Curios sell well.`},{cat:`junk`,push:.6,text:`Steelworks short of scrap. Prices up.`}];function g4(e,t=Math.random){e.day+=1;let n=t()<.55?h4[Math.floor(t()*h4.length)]:null;e.headline=n?.text??`Little change at the market today.`;for(let r of e4){let i=n4(e,r),a=i+(1-i)*.22+(t()-.5)*.2+(n?.cat===r?n.push:0);e.market[r].push(Math.round(yv(a,w0.marketMin,w0.marketMax)*100)/100),e.market[r].length>w0.marketHistory&&e.market[r].shift()}let r=[];return e.auctions=e.auctions.filter(n=>{if(n.settlesOn>e.day)return!0;let i=t()**1.35,a=Math.round(n.reserve*bv(w0.auctionRange[0],w0.auctionRange[1],i)),o=Math.round(a*w0.auctionFeeRate);return c4(e,`Auction: ${iv(n.item.defId).name}`,a-o),r.push({item:n.item,price:a,fee:o}),!1}),{sales:r}}var _4=e=>`${e<0?`-`:``}$${Math.abs(Math.round(e)).toLocaleString(`en-US`)}`,v4=e=>Math.abs(e)>=1e6?`$${(e/1e6).toFixed(2)}M`:Math.abs(e)>=1e5?`$${Math.round(e/1e3)}k`:_4(e),y4=e=>e>.9?`Pristine`:e>.72?`Fine`:e>.52?`Worn`:e>.33?`Poor`:`Battered`,b4=([e,t])=>e===t?_4(e):`${_4(e)}–${_4(t)}`,x4=3356731,S4=2303786,C4=0xaeb7bb,w4=0xc6cdd0,T4=0x9b6a3e,E4=0xe8c558,e3=5913125,t3=(e,t=.012,n=[0,0,0])=>V(W(t,t,t*.9,6),w4,{at:e,rot:n,surf:`metal`});function n3(e){let t=new fi,n=.2+e.tier*.032,r=e.color,i=e.groundScan?[V(X(.76,.075,.4,.45),r,{surf:`paint`}),V(X(.8,.03,.44,.45),x4,{at:[0,-.025,0],surf:`rubber`}),V(X(.52,.03,.27,.45),3968928,{at:[0,.034,0],surf:`glass`}),...[-.19,-.095,0,.095,.19].map(e=>V(U(.014,.034,.23),0x9fe0e4,{at:[e,.036,0],surf:`plain`})),...[-1,1].flatMap(e=>[-1,1].map(t=>t3([e*.32,.04,t*.14]))),...[-1,1].map(e=>V(W(.045,.045,.05,10),S4,{at:[e*.36,-.01,.17],rot:[1.57,0,0],surf:`rubber`}))]:[V(K(n,.034,10,26),r,{rot:[1.57,0,0],surf:`paint`}),V(K(n,.03,8,26),S4,{at:[0,-.016,0],rot:[1.57,0,0],scale:[1.03,1.03,.75],surf:`rubber`}),V(K(n*.55,.02,8,22),x4,{rot:[1.57,0,0],surf:`rubber`}),...Array.from({length:e.tier>3?8:6},(t,i)=>{let a=e.tier>3?8:6,o=i/a*6.283;return V(U(n*.95,.018,.026),i%(a/2)?x4:r,{at:[Math.cos(o)*n*.5,0,Math.sin(o)*n*.5],rot:[0,-o,0],surf:`paint`})}),V(W(n*.24,n*.27,.035,12),x4,{surf:`rubber`}),...Array.from({length:10},(e,t)=>{let r=t/10*6.283+.3;return V(G(.0075),w4,{at:[Math.cos(r)*n,.034,Math.sin(r)*n],surf:`metal`})})];i.push(...[-1,1].map(e=>V(Y([[-.034,0],[.034,0],[.022,.09],[-.022,.09]],.014,.004),r,{at:[0,.02,e*.034],surf:`paint`})),V(W(.013,.013,.1,8),w4,{at:[0,.088,0],rot:[1.57,0,0],surf:`metal`}),V(q([[0,.12,0],[.05,.1,.03],[.075,.05,.05],[.06,.015,.03]],.009,16),S4,{surf:`rubber`}),V(W(.017,.02,.03,8),S4,{at:[.06,.02,.03],surf:`rubber`}));let a=new ns({color:5583650}),o=new bs(new td(e.groundScan?.13:n*.78,.014,8,40),a);return o.rotation.x=Math.PI/2,o.position.y=e.groundScan?.05:.02,t.add(o2(H(i)),o),{group:t,led:a}}var r3=()=>H([V(W(.02,.024,.52,10),S4,{at:[0,-.24,0],surf:`rubber`}),V(W(.028,.028,.54,10),8226442,{at:[0,.23,0],surf:`metal`}),V(W(.037,.034,.055,10),S4,{at:[0,.005,0],surf:`rubber`}),V(K(.037,.006,6,12),0xe0a63a,{at:[0,.022,0],rot:[1.57,0,0],surf:`paint`}),V(q(Array.from({length:60},(e,t)=>{let n=t*.72,r=t<34?.03:.036;return[Math.cos(n)*r,-.46+t*.0137,Math.sin(n)*r]}),.0065,260,!1,5),S4,{surf:`rubber`}),...[.11,.17].map(e=>V(G(.006),S4,{at:[0,e,.027]}))]);function i3(e){let t=.125+e.tier*.006,n=e.tier>2;return o2(H([V(W(.034,.034,.17,10),S4,{surf:`rubber`}),...[-.075,-.05,.05,.075].map(e=>V(K(.034,.004,6,12),3949125,{at:[0,e,0],rot:[1.57,0,0],surf:`rubber`})),V(X(t,.17,.085,.3),e.color,{at:[0,-.2,.06],rot:[.25,0,0],surf:`paint`}),V(X(t+.012,.18,.03,.4),S4,{at:[0,-.2,.05],rot:[.25,0,0],surf:`rubber`}),V(X(t*.78,n?.085:.07,.02,.3),S4,{at:[0,-.18,.106],rot:[.25,0,0],surf:`gloss`}),V(U(t*.66,n?.064:.05,.02),n?0x9fe0c4:0xf4eedd,{at:[0,-.18,.11],rot:[.25,0,0],surf:n?`lamp`:`plain`}),...n?[-.02,0,.02].map(e=>V(W(.007,.007,.012,8),e?0xd9d2c2:0xc8412f,{at:[e*1.6,-.245,.092],rot:[1.82,0,0],surf:`paint`})):[V(U(.004,.046,.022),0xb8372a,{at:[.008,-.182,.113],rot:[.25,0,-.5]}),...[-1,1].map(e=>V(W(.014,.016,.022,8),S4,{at:[e*.032,-.245,.095],rot:[1.82,0,0],surf:`rubber`}))],V(new _c(.075,.08,.11,24,1,!0,1.7,2.9),3949125,{at:[0,.25,.085],surf:`rubber`}),V(W(.022,.024,.26,10),8226442,{at:[0,.18,0],surf:`metal`}),V(U(.03,.05,.05),S4,{at:[0,.25,.012],surf:`rubber`})]))}function a3(e,t,n,r=0){let i=new Tu(2,1,16,26),a=i.attributes.position;for(let i=0;i<a.count;i++){let o=a.getX(i),s=a.getY(i)+.5,c=t(s);a.setXYZ(i,o*c,s*e,n*(o*o-.4)*Math.min(1,s*2.4+.15)+r*s*s)}let o=i.clone(),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setZ(e,s.getZ(e)-.008);return i.computeVertexNormals(),o.computeVertexNormals(),ly([i,o])}var o3=(e,t,n,r)=>{let i=(r,i)=>[i*t(r),r*e,n*.6*Math.min(1,r*2.4+.15)-.004];return q([...Array.from({length:12},(e,t)=>i(1-t/12,-1)),...Array.from({length:13},(e,t)=>i(t/12,1))],r,60,!1,5)},s3=e=>(t,n)=>{let r=Math.min(1,Math.max(0,(e-t.y)/e));n.lerp(new L(0xd3d9da),r*.75)},c3=(e,t,n,r)=>V(J([[0,0],[n*.7,0],[n*.92,t*.08],[n*.8,t*.2],[n*1.08,t*.55],[n*.98,t*.85],[n*.6,t*.98],[0,t]],20),r,{at:[0,e,0],surf:`wood`});function l3(e){let t=new fi,n=null,r=(...e)=>{let n=o2(H(e));return t.add(n),n};if(e.id===`s1`)r(V(a3(.27,e=>.066*Math.sin(Math.min(1,e*.93+.04)*2.35)**.75,.035),C4,{surf:`metal`,paint:s3(.2)}),V(q([[0,.235,-.008],[0,.29,-.03],[0,.335,-.02],[0,.375,0]],.012,16,!1,9),9278615,{surf:`metal`}),V(W(.024,.02,.035,10),E4,{at:[0,.385,0],surf:`metal`}),c3(.4,.2,.036,e.color),V(K(.034,.006,6,12),8011548,{at:[0,.445,0],rot:[1.57,0,0],surf:`wood`}),V(q([[0,.585,0],[.03,.62,0],[.045,.56,.01],[.02,.5,.03]],.006,18,!1,5),e3,{surf:`leather`}));else if(e.id===`s5`){let t=new Tu(1,1,3,150),i=t.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e)+.5,n=i.getY(e)+.5,r=n*5*6.283,a=.03+t*.145*Math.min(1,.35+n*2.2);i.setXYZ(e,Math.cos(r)*a,.07+n*.93,Math.sin(r)*a)}t.computeVertexNormals();let a=q(Array.from({length:81},(e,t)=>{let n=t/80,r=n*5*6.283,i=.03+.145*Math.min(1,.35+n*2.2);return[Math.cos(r)*i,.07+n*.93,Math.sin(r)*i]}),.008,240,!1,5);n=r(V(W(.032,.028,1.06,10),0x9aa3a7,{at:[0,.57,0],surf:`metal`}),V(t,0xa7b0b4,{surf:`metal`}),V(a,0xdde2e3,{surf:`metal`}),V(vy(.03,.12,8),0xdde2e3,{at:[0,.05,0],rot:[Math.PI,0,0],surf:`metal`}),...[0,1].map(e=>V(Y([[0,0],[.07,.03],[.07,.06],[0,.05]],.014,.004),0xdde2e3,{at:[0,.05,0],rot:[0,e*3.14,0],surf:`metal`})),V(W(.05,.05,.06,10),x4,{at:[0,1.07,0],surf:`metal`}),V(W(.012,.012,.13,6),w4,{at:[0,1.07,0],rot:[1.57,0,0],surf:`metal`})),r(V(X(.3,.2,.25,.3),e.color,{at:[0,1.25,0],surf:`paint`}),V(W(.12,.1,.07,12),x4,{at:[0,1.13,0],surf:`metal`}),V(X(.24,.1,.22,.35),0xf0e2c4,{at:[0,1.39,0],surf:`paint`}),...[0,1,2,3,4].map(e=>V(U(.25,.012,.03),x4,{at:[0,1.19+e*.03,.125],surf:`metal`})),V(W(.075,.075,.03,12),S4,{at:[0,1.4,.115],rot:[1.57,0,0],surf:`rubber`}),V(K(.05,.006,6,12),w4,{at:[0,1.4,.132],surf:`metal`}),V(X(.05,.02,.025),S4,{at:[.06,1.45,.14]}),V(W(.032,.036,.035,10),S4,{at:[-.06,1.455,-.03],surf:`rubber`}),V(q([[.12,1.24,-.1],[.2,1.24,-.12],[.21,1.33,-.12]],.02,14,!1,9),7037536,{surf:`metal`}),...[-1,1].flatMap(e=>[V(q([[e*.11,1.3,0],[e*.2,1.33,0],[e*.3,1.38,0],[e*.42,1.38,0]],.017,16,!1,9),x4,{surf:`metal`}),V(W(.028,.028,.14,10),S4,{at:[e*.4,1.38,0],rot:[0,0,1.57],surf:`rubber`}),V(q([[e*.3,1.36,.02],[e*.36,1.33,.03],[e*.44,1.335,.03]],.007,8,!1,5),w4,{surf:`metal`})]))}else if(e.id===`s6`){let t=new gl;t.moveTo(.16,.46),t.lineTo(-.16,.46),t.bezierCurveTo(-.28,.34,-.24,.1,.02,.09),t.lineTo(.22,.13),t.closePath(),r(V(Y(t,.5,.012),e.color,{rot:[0,1.57,0],surf:`paint`,paint:(e,t)=>{e.y<.2&&t.lerp(new L(9276032),(.2-e.y)*7)}}),...[-1,1].flatMap(e=>[V(Y(t,.022,.006),0xc6962a,{at:[e*.255,0,0],rot:[0,1.57,0],surf:`paint`}),t3([e*.27,.4,.02],.02,[0,0,1.57]),t3([e*.27,.3,.12],.016,[0,0,1.57])]),...[-.2,-.1,0,.1,.2].map(e=>V(Y([[-.028,0],[.028,0],[.012,-.13],[-.012,-.13]],.032,.006),0xd7dcdd,{at:[e,.13,-.2],rot:[.25,0,0],surf:`metal`})),...[0,1,2].map(e=>V(U(.5,.016,.03),0xc6962a,{at:[0,.2+e*.075,.2-e*.01],surf:`paint`})),V(X(.15,1.2,.16,.18),e.color,{at:[0,1.02,0],surf:`paint`}),...[-1,1].map(e=>V(U(.012,1,.09),3817796,{at:[e*.078,1,0],surf:`paint`})),V(W(.045,.045,.34,12),w4,{at:[0,.48,0],rot:[0,0,1.57],surf:`metal`}),V(W(.042,.042,.52,12),3817796,{at:[0,1.2,.13],surf:`paint`}),V(W(.022,.022,.46,10),0xe4e9ea,{at:[0,.76,.13],surf:`metal`}),...[.53,1.46].map(e=>V(W(.022,.022,.19,10),w4,{at:[0,e,.12],rot:[0,0,1.57],surf:`metal`})),...[-.03,.03].map(e=>V(q([[e,1.55,.09],[e*2,1.4,.2],[e*2,1.1,.2],[e,.98,.17]],.011,24,!1,6),S4,{surf:`rubber`})),V(X(.26,.22,.26,.25),e.color,{at:[0,1.62,0],surf:`paint`}),...[-1,1].map(e=>V(W(.05,.05,.03,12),3817796,{at:[e*.135,1.62,0],rot:[0,0,1.57],surf:`metal`})))}else{let t=e.id===`s4`,n=e.id===`s3`,i=t?.095:.135,a=t?.42:.37,o=t?.018:.045,s=e=>t&&e>.18&&e<.86?(Math.abs(e*15%1-.5)-.25)*.02:0,c=e=>i*(t?Math.min(1,.2+e*4.5):Math.min(1,e*1.55+.012)**.52)*(1-.07*Math.max(0,e-.6))+s(e);r(V(a3(a,c,o),e.color,{surf:`metal`,paint:s3(a*.55)}),V(o3(a,c,o,.005),0xd3d9da,{surf:`metal`}),...[-1,1].map(t=>V(q([[t*.03,a,-.004],[t*i*.93,a,.01]],.013,4,!1,9),e.color,{surf:`metal`})),V(J([[.012,-.2],[.028,-.14],[.034,0],[.031,.14],[.034,.145]],18),e.color,{at:[0,a+.03,-.014],surf:`metal`}),t3([0,a+.12,.022],.01,[1.57,0,0]),t3([0,a+.06,.024],.01,[1.57,0,0]),V(W(.024,.028,.78,10),n?3093558:T4,{at:[0,.84,-.008],surf:n?`rubber`:`wood`}),...n?[.7,.98].map(e=>V(W(.031,.031,.13,10),0xc8512f,{at:[0,e,-.008],surf:`rubber`})):t?[0,1,2,3,4].map(e=>V(K(.028,.0075,6,12),e3,{at:[0,.82+e*.014,-.008],rot:[1.57,0,0],surf:`leather`})):[V(K(.029,.006,6,12),0xb8372a,{at:[0,.92,-.008],rot:[1.57,0,0],surf:`paint`})],...[-1,1].map(e=>V(q([[0,1.18,-.008],[e*.035,1.215,-.008],[e*.07,1.26,-.008],[e*.072,1.315,-.008]],.0135,14,!1,9),n?3093558:8359059,{surf:n?`rubber`:`metal`})),V(J([[0,-.08],[.017,-.079],[.021,0],[.017,.079],[0,.08]],14),n?0xc8512f:T4,{at:[0,1.318,-.008],rot:[0,0,1.57],surf:n?`rubber`:`wood`}))}return{group:t,screw:n}}function u3(e){let t=new fi,{group:n}=n3(e),r=o2(r3()),i=i3(e);return n.rotation.set(.5,0,0),n.position.y=-.7,n.scale.setScalar(1.35),r.scale.set(1.5,1.6,1.5),r.position.set(0,.12,-.03),i.position.set(0,.66,-.03),i.scale.setScalar(1.75),t.add(n,r,i),t.rotation.z=-.35,t}function d3(e){let{group:t}=l3(e),n=new fi,r=e.id===`s1`?.6:e.id===`s5`?1.5:e.id===`s6`?1.7:1.34;t.position.y=-r/2;let i=new fi;return i.add(t),i.rotation.z=-.5,i.scale.setScalar(2.05/r*(e.id===`s1`?.8:1)),n.add(i),n}var f3=0xe6ae86,p3=new L(0xd9705a),m3=0xcf9334,h3=0xa8701f,g3=8148256,_3=5069654,v3=5912610,y3=2497043,b3=0x9a6a3c,x3=0xb8372a,S3=0xf0e2c4,C3=5913125,w3=0xa8763f,T3=0xe8c558,E3=7028002,e6=2365975,t6=()=>new I,n6=new I(0,1,0),r6=[[.34,-.13],[.325,-.03],[.292,.09],[.282,.16],[.292,.25],[.285,.36],[.258,.48],[.2,.575],[.1,.63]],i6=e=>{for(let t=1;t<r6.length;t++)if(e<=r6[t][1]){let[n,r]=r6[t-1],[i,a]=r6[t];return n+(i-n)*(e-r)/(a-r)}return .1},a6=(e,t,n=0)=>[Math.sin(e)*(i6(t)+n),t,Math.cos(e)*(i6(t)*.85+n)],o6=(e,t)=>{let n=Math.hypot(e,t),r=yv((n-.24)/.24),i=n?(e/n)**2:0;return r*r*(.125*i-.045*(1-i))},s6=(e,t,n)=>t2(e,e=>{let r=Math.atan2(e.x,e.z),i=1+t*Math.sin(e.y*n+Math.sin(r*2)*1.4+r);e.x*=i,e.z*=i}),c6=.27,l6=.275,u6=(e,t,n,r)=>[V(G(1,12,10),8016432,{at:[0,e,t],scale:[n,r,.022],surf:`leather`}),...Array.from({length:10},(i,a)=>{let o=a/10*6.283;return V(G(.006),0xd9b27a,{at:[Math.cos(o)*n*.84,e+Math.sin(o)*r*.84,t+.012],surf:`cloth`})})],d6=()=>H([V(s6(J([[0,-.06],[.06,-.05],[.096,0],[.1,.07],[.09,.17],[.092,.25],[.07,.3],[0,.315]],24),.035,60),m3,{surf:`cloth`}),V(K(.099,.006,6,12),h3,{at:[0,.03,0],rot:[1.57,0,0],surf:`cloth`}),...u6(.262,.082,.05,.062)]),f6=()=>H([V(s6(J([[0,-.05],[.07,-.035],[.09,.02],[.082,.12],[.08,.2],[.06,.24]],24),.035,70),m3,{surf:`cloth`}),V(J([[.078,.165],[.094,.17],[.098,.235],[.09,.243],[.06,.24]],24,!1),h3,{surf:`cloth`}),V(W(.013,.013,.012,8),T3,{at:[0,.205,.1],rot:[1.57,0,0],surf:`metal`})]),p6=e=>H([V(X(.105,.125,.085,.42),w3,{at:[0,0,-.045],surf:`leather`}),V(J([[.05,0],[.056,.03],[.076,.085],[.07,.09],[.04,.03]],20),w3,{at:[0,0,-.06],rot:[-1.57,0,0],surf:`leather`}),V(K(.058,.008,8,12),C3,{at:[0,0,-.09],surf:`leather`}),...[-.046,-.0155,.0155,.046].map((t,n)=>V(q([[e*-.05,t,-.035],[e*-.058,t,.015],[e*-.03,t,.047],[e*.02,t,.048],[e*.042,t*.95,.018-(n===3?.008:0)]],.0185-Math.abs(n-1.3)*.0012,12,!1,9),w3,{surf:`leather`})),...[-.046,-.0155,.0155,.046].map(t=>V(G(.0185),w3,{at:[e*.042,t*.95,.016],surf:`leather`})),V(q([[e*.045,.02,-.05],[e*.066,.052,-.015],[e*.045,.064,.03]],.021,10,!1,9),w3,{surf:`leather`}),V(G(.021),w3,{at:[e*.045,.064,.03],surf:`leather`})]),m6=e=>H([V(s6(J([[0,-.07],[.09,-.06],[.13,0],[.125,.1],[.108,.2],[.1,.27],[.08,.31],[0,.325]],24),.025,50),_3,{surf:`cloth`}),...e?u6(.262,.088,.056,.066):[]]),h6=()=>H([V(s6(J([[0,-.05],[.08,-.035],[.103,.02],[.1,.12],[.106,.2],[.112,.245],[.095,.275],[.06,.28]],24),.035,64),_3,{surf:`cloth`})]);function g6(){let e=new gl;e.moveTo(-.075,-.09),e.bezierCurveTo(-.075,-.135,.075,-.135,.075,-.09),e.bezierCurveTo(.07,.02,.105,.07,.1,.16),e.bezierCurveTo(.09,.265,-.09,.265,-.1,.16),e.bezierCurveTo(-.105,.07,-.07,.02,-.075,-.09);let t=(e,t)=>{t.lerp(new L(8018490),yv((.06-e.y)*9)*.55)};return H([V(Y(e,.036,.008),y3,{at:[0,.018,0],rot:[1.57,0,0],scale:[1,1,-1],surf:`rubber`}),V(U(.15,.03,.1),y3,{at:[0,.006,-.065],surf:`rubber`}),V(Y(e,.012,.004),0xc99a62,{at:[0,.041,0],rot:[1.57,0,0],scale:[.985,.985,-1],surf:`leather`}),V(t2(new ed(1,28,20),e=>{e.y=e.y<-.25?-.25:e.y,e.set(e.x*.098,.066+e.y*(.085+(e.z<0?.02:0)),.075+e.z*.168)}),v3,{surf:`leather`,paint:t}),V(t2(new ed(1,24,16),e=>{e.y=Math.max(-.2,e.y),e.set(e.x*.1,.062+e.y*.066,.165+e.z*.085)}),7227184,{surf:`leather`,paint:t}),V(J([[.082,.05],[.087,.1],[.083,.17],[.09,.225],[.098,.235],[.094,.247],[.08,.24]],28),v3,{at:[0,0,-.03],surf:`leather`,paint:t}),V(K(.093,.013,8,14),9068608,{at:[0,.236,-.03],rot:[1.57,0,0],surf:`leather`}),V(Ey([[0,.12,.13],[0,.155,.08],[0,.21,.062],[0,.265,.07]],.07,.014),8016438,{surf:`leather`}),...[[.128,.125],[.152,.092],[.182,.074],[.212,.069]].flatMap(([e,t])=>[V(q([[-.042,e-.006,t-.01],[0,e+.004,t+.012],[.042,e-.006,t-.01]],.0065,8,!1,6),S3,{surf:`cloth`}),...[-1,1].map(n=>V(G(.008),T3,{at:[n*.044,e-.006,t-.008],surf:`metal`}))]),...[-1,1].map(e=>V(q([[0,.222,.078],[e*.03,.245,.09],[e*.042,.22,.092],[0,.22,.082]],.0055,12,!1,6),S3,{surf:`cloth`}))])}var _6=class{group=new fi;torso=new fi;head=new fi;eyes=o2(H([-1,1].flatMap(e=>[V(G(.037,14,12),e6,{at:[e*.09,0,.212],scale:[.86,1.22,.55],rot:[0,e*.32,0],surf:`gloss`}),V(G(.0115),0xffffff,{at:[e*.09+.011,.017,.233],surf:`gloss`}),V(G(.0055),0xffffff,{at:[e*.09-.01,-.017,.2325],surf:`gloss`})])),!1);legs=[];arms=[];pack=null;detector=new fi;shaft;handle=new fi;coil=new fi;led;digger=new fi;screw=null;walk=0;yaw=0;swing=0;t=0;digSide=1;blink=2;digDef=null;constructor(){this.torso.add(o2(function(){let e=t2(J(r6,56),e=>{let t=Math.atan2(e.x,e.z),n=yv((.12-e.y)/.25),r=1+.035*Math.sin(t*9+.6)*n+.012*Math.sin(t*5+e.y*30)*yv(1-Math.abs(e.y-.3)*4);e.x*=r,e.z*=r*.85}),t=(e,t,n=.017)=>[V(W(n,n,.012,8),T3,{at:a6(e,t,.014),rot:[1.57,0,0],surf:`metal`}),V(K(n*.8,.004,6,8),0xb8923a,{at:a6(e,t,.02),surf:`metal`})],n=(e,t,n,r)=>{let[i,,a]=a6(e,t,.006),o=e*1.05;return[V(X(n,r,.045,.3),m3,{at:[i,t,a],rot:[0,o,0],surf:`cloth`}),V(X(n+.012,r*.42,.05,.3),h3,{at:[i*1.01,t+r*.36,a*1.015],rot:[.06,o,0],surf:`cloth`}),V(G(.011),T3,{at:[i+Math.sin(o)*.027,t+r*.27,a+Math.cos(o)*.027],surf:`metal`})]},r=(e,t,n)=>{let r=t=>[e+Math.sin(n)*t,.585-t*.96,.2+t*.26-t*t*.3];return[V(Ey([r(0),r(t*.35),r(t*.7),r(t)],.088,.022,[1,n*.9,0]),x3,{surf:`cloth`,sway:.005,paint:(e,n)=>{let r=(.585-e.y)/.96/t;(r>.66&&r<.74||r>.82&&r<.9)&&n.set(S3)}}),...Array.from({length:6},(e,i)=>{let a=r(t),o=(i-2.5)*.0145;return V(q([[a[0]+o,a[1]+.005-o*n,a[2]],[a[0]+o*1.15,a[1]-.035-o*n,a[2]+.004]],.005,3,!1,5),x3,{surf:`cloth`,sway:.005})})]};return H([V(e,m3,{surf:`cloth`,paint:(e,t)=>{t.lerp(new L(g3),yv((0-e.y)*3.4)*.45)}}),V(t2(J([[.336,-.125],[.343,-.112],[.338,-.095]],56),e=>{let t=Math.atan2(e.x,e.z),n=1+.035*Math.sin(t*9+.6)*.95;e.x*=n*1.008,e.z*=n*.857}),h3,{surf:`cloth`}),V(Ey([a6(0,-.12,.006),a6(0,.02,.006),a6(0,.16,.004),a6(0,.32,.006),a6(0,.46,.006),a6(0,.56,.006)],.062,.014),h3,{surf:`cloth`}),...[.06,.25,.345,.44].flatMap(e=>t(0,e)),...n(-.62,.38,.115,.1),...n(.62,.38,.115,.1),...n(-.72,.02,.15,.13),...n(.72,.02,.15,.13),V(t2(J([[.284,.128],[.297,.13],[.297,.186],[.284,.188]],48,!1),e=>{e.z*=.862}),C3,{surf:`leather`}),...[-1,1].map(e=>V(U(.012,.075,.016),T3,{at:[e*.042,.158,.262],surf:`metal`})),...[-1,1].map(e=>V(U(.09,.012,.016),T3,{at:[0,.158+e*.033,.262],surf:`metal`})),V(U(.055,.009,.014),T3,{at:[.018,.158,.27],surf:`metal`}),...[-1.1,1.1,2.4,-2.4].map(e=>V(X(.03,.085,.018),h3,{at:a6(e,.158,.02),rot:[0,e,0],surf:`cloth`})),V(X(.13,.13,.075,.3),C3,{at:a6(1.5,.09,.045),rot:[0,1.5,0],surf:`leather`}),V(X(.14,.065,.085,.3),7359022,{at:a6(1.5,.135,.046),rot:[0,1.5,0],surf:`leather`}),V(G(.012),T3,{at:a6(1.5,.108,.092),surf:`metal`}),V(J([[0,-.035],[.055,-.034],[.078,-.015],[.078,.015],[.055,.034],[0,.035]],28),6257260,{at:a6(-1.5,.07,.045),rot:[0,0,1.57],surf:`cloth`}),V(W(.018,.02,.035,8),0x9aa3a7,{at:a6(-1.5,.16,.045),surf:`metal`}),V(K(.079,.007,6,16),C3,{at:a6(-1.5,.07,.045),rot:[0,1.57,0],surf:`leather`}),...[-1,1].flatMap(e=>[V(Ey([[e*.13,.6,-.13],[e*.145,.622,-.02],a6(e*.72,.53,.012),a6(e*.74,.38,.014),a6(e*1.15,.24,.014),a6(e*1.9,.2,.012)],.05,.016,[e*.9,.1,-.35],30),8016432,{surf:`leather`}),V(U(.058,.03,.012),T3,{at:a6(e*.725,.47,.017),rot:[-.25,e*.72,0],surf:`metal`})]),...[-1,1].map(e=>V(Y([[0,0],[.1,.02],[.085,-.085],[.03,-.1]],.016,.006),h3,{at:[e*.01,.585,.185],rot:[-.45,e*.35,0],scale:[e,1,1],surf:`cloth`})),...[[.172,.625,.06,.05,0],[.155,.675,.052,-.09,2]].map(([e,t,n,r,i])=>V(t2(new td(e,n,14,48),t=>{let n=Math.atan2(t.y,t.x),r=Math.hypot(t.x,t.y)-e,a=Math.atan2(t.z,r),o=1+.13*Math.sin(a*3+n*2+i)+.05*Math.sin(a*5-n*4);t.x=Math.cos(n)*(e+r*o),t.y=Math.sin(n)*(e+r*o),t.z*=o}),x3,{at:[0,t,.005],rot:[1.57+r,0,0],surf:`cloth`})),V(X(.1,.085,.075,.45),0xa62f24,{at:[.045,.61,.215],rot:[0,0,.35],surf:`cloth`}),...r(.075,.29,.22),...r(.03,.22,-.2)])}())),this.head.add(o2(H([...function(){let e=t2(new ed(.25,48,36),e=>{let t=Math.exp(-(((e.y+.075)/.1)**2));e.x*=1+.075*t,e.z*=.95+.035*t*(e.z>0),e.y*=1.02}),t=(e,t,n,r,i)=>{let a=(t,n)=>{let r=.262*Math.sqrt(Math.max(.12,1-((t-.2)/.27)**2))*n;return[Math.sin(e)*r,t,Math.cos(e)*r*.98-.012]};return V(Ty([a(t,1),a((t+n)/2,1.04),a(n+.03,1.02),a(n,1+i)],r),E3,{surf:`straw`,paint:(t,r)=>{r.multiplyScalar(.8+.5*Math.abs(Math.sin(e*7))+(t.y<n+.05?.12:0))}})},n=Array.from({length:27},(e,n)=>{let r=1.5+n/26*3.28;return t(r,.35,.02+n%3*.035+Math.abs(r-3.14)*.035,.046,.13+n%4*.06)});return[V(e,f3,{at:[0,.2,0],surf:`skin`,paint:(e,t)=>{let n=Math.hypot((Math.abs(e.x)-.145)/.062,(e.y+.052)/.045);e.z>0&&t.lerp(p3,.62*Math.exp(-n*n)),t.multiplyScalar(1-.25*yv((e.y-.07)*9)-.18*yv((-e.y-.13)*8))}}),V(G(.046,12,10),0xdf9474,{at:[0,.172,.246],scale:[1.06,.9,.92],surf:`skin`}),V(q([[-.05,.112,.216],[-.026,.096,.227],[0,.0915,.23],[.026,.096,.227],[.05,.112,.216]],.0062,14),8206890,{surf:`plain`}),...[-1,1].flatMap(e=>[V(G(.062,12,10),0xe0a07a,{at:[e*.258,.185,-.005],scale:[.55,1.05,.85],surf:`skin`}),V(K(.036,.012,8,12),0xd08a66,{at:[e*.283,.188,.012],rot:[0,e*1.35,0],scale:[.85,1.1,1],surf:`skin`}),V(Ty([[e*.05,.293,.232],[e*.09,.308,.222],[e*.135,.29,.2]],.013,.6),E3,{surf:`straw`}),V(G(.007),0xc07f5c,{at:[e*.062,.156,.234],surf:`skin`}),V(G(.006),0xc07f5c,{at:[e*.087,.168,.226],surf:`skin`})]),V(G(.25,16,12),5582875,{at:[0,.215,-.04],scale:[1.03,1,1],surf:`straw`}),...n,...[-.75,-.45,-.12,.2,.5,.8].map((e,n)=>t(e,.37,.285+n%2*.018,.034,.06))]}(),...function(){let e=t2(J([[0,.625],[.1,.63],[.165,.615],[.2,.57],[.222,.48],[.24,.4],[.252,.365],[.29,.352],[.38,.35],[.475,.35],[.483,.343],[.475,.335],[.38,.334],[.25,.335]],64),e=>{if(e.y<.4)e.y+=o6(e.x,e.z);else{let t=yv((e.y-.46)/.16),n=Math.atan2(e.x,e.z);e.y-=t*.055*Math.exp(-((e.x/.055)**2))*(e.z>-.13?1:.4);let r=t*.17*Math.exp(-(((Math.abs(n)-.75)/.35)**2));e.x*=1-r*1.4,e.z*=1+t*.06}}),t=Array.from({length:40},(e,t)=>{let n=t/40*6.283,r=Math.sin(n)*.478,i=Math.cos(n)*.478;return[r,.343+o6(r,i),i]}),n=Array.from({length:46},(e,t)=>{let n=t/46*6.283,r=Math.sin(n)*.45,i=Math.cos(n)*.45;return V(U(.032,.006,.007),0xc99a62,{at:[r,.352+o6(r,i),i],rot:[0,n,0],surf:`cloth`})}),r=new gl;return r.moveTo(0,0),r.bezierCurveTo(.05,.05,.055,.16,.005,.3),r.bezierCurveTo(-.045,.18,-.04,.06,0,0),[V(e,b3,{surf:`leather`,paint:(e,t)=>{t.multiplyScalar(.86+.24*yv((e.y-.34)/.25))}}),V(q(t,.011,90,!0),6241312,{surf:`leather`}),...n,V(J([[.247,.375],[.252,.38],[.24,.432],[.234,.434]],48,!1),x3,{surf:`cloth`}),...[.383,.427].map(e=>V(K(e<.4?.251:.241,.004,6,24),8200729,{at:[0,e,0],rot:[1.57,0,0],surf:`cloth`})),V(Y(r,.01,.004),5216931,{at:[.235,.4,.075],rot:[.12,1.15,-.55],surf:`cloth`,sway:.004,paint:(e,t)=>{Math.sin(e.y*95+Math.abs(e.x)*60)>.35&&t.set(2377562),e.y>.24&&t.set(0xf4eedd)}}),V(q([[0,-.03,0],[.004,.13,.004],[.004,.285,0]],.0065,8,!1,5),S3,{at:[.235,.4,.075],rot:[.12,1.15,-.55],surf:`plain`,sway:.004}),V(W(.034,.034,.012,12),T3,{at:[-.12,.408,.217],rot:[1.5,0,.5],surf:`metal`}),V(K(.027,.004,6,12),0xb8923a,{at:[-.123,.409,.224],rot:[0,-.5,0],surf:`metal`})]}()])),this.eyes),this.eyes.position.y=.222,this.head.position.y=.68,this.torso.add(this.head),this.torso.position.y=.66,this.group.add(this.torso);for(let e=0;e<2;e++){let t={thigh:o2(m6(e===1)),shin:o2(h6()),boot:o2(g6())},n={upper:o2(d6()),fore:o2(f6()),hand:o2(p6(e?1:-1))};this.group.add(t.thigh,t.shin,t.boot,n.upper,n.fore,n.hand),this.legs.push(t),this.arms.push(n)}this.shaft=o2(r3()),this.detector.add(this.shaft,this.handle,this.coil),this.group.add(this.detector,this.digger)}setPack(e){this.pack&&(this.torso.remove(this.pack),this.pack.geometry.dispose()),this.pack=o2(function(e){let t=[7306574,9071170,4154480][e],n=[5595451,7032624,3099991][e],r=[.34,.42,.48][e],i=[.36,.46,.58][e],a=[.18,.23,.28][e],o=[.32,.36,.42][e],s=-.235-a/2,c=o+i/2,l=s-a/2,u=e=>[V(Ey([[e,c+.02,s+a*.2],[e,c+.035,s],[e,c-.005,l-.02],[e,o+.04,l-.032],[e,o-i*.2,l-.028]],.034,.012),C3,{surf:`leather`}),V(U(.05,.036,.012),T3,{at:[e,o+.02,l-.04],surf:`metal`})];return H([V(X(r,i,a,.38),t,{at:[0,o,s],jitter:.012,surf:`cloth`}),V(t2(X(r+.025,i*.42,a+.045,.32),e=>{e.y<0&&(e.z-=e.y*.12)}),n,{at:[0,c-i*.14,s-.006],jitter:.01,surf:`cloth`}),V(X(r*.6,i*.36,.09,.35),t,{at:[0,o-i*.24,l-.03],surf:`cloth`}),V(X(r*.63,i*.13,.1,.3),n,{at:[0,o-i*.09,l-.032],surf:`cloth`}),V(G(.013),T3,{at:[0,o-i*.12,l-.086],surf:`metal`}),...u(-r*.27),...u(r*.27),V(q([[-.05,c+.01,s],[-.04,c+.06,s],[.04,c+.06,s],[.05,c+.01,s]],.011,14),C3,{surf:`leather`}),...[-1,1].map(e=>V(X(.075,i*.42,a*.7,.4),n,{at:[e*(r/2+.022),o-i*.18,s],surf:`cloth`})),...((e,t,r,i)=>[V(W(t,t,r,12),i,{at:e,rot:[0,0,1.57],surf:`cloth`}),...[-1,1].flatMap(i=>[V(q(Array.from({length:22},(n,a)=>{let o=a*.72,s=t*(.98-a*.041);return[e[0]+i*r*.5,e[1]+Math.sin(o)*s,e[2]+Math.cos(o)*s]}),.008,60,!1,5),n,{surf:`cloth`}),V(K(t+.004,.011,8,14),C3,{at:[e[0]+i*r*.28,e[1],e[2]],rot:[0,1.57,0],surf:`leather`})])])([0,e?c+.09:o-i/2-.055,s+.01],[.055,.082,.092][e],r+.13,0xc7b083),...e>0?[V(J([[0,0],[.045,0],[.048,.07],[.043,.07],[.04,.008],[0,.008]],20,!1),0x9fb6bf,{at:[-r*.33,o-i*.42,l-.07],surf:`paint`}),V(K(.022,.006,6,10),0x9fb6bf,{at:[-r*.33-.055,o-i*.42+.035,l-.07],surf:`paint`}),V(W(.022,.022,.32,8),0xe8d9b0,{at:[r/2+.025,o+.09,s-.02],rot:[.12,0,-.08],surf:`plain`})]:[],...e>1?[...[-1,1].map(e=>V(W(.013,.013,i+.22,8),0x9aa3a7,{at:[e*r*.42,o+.02,s+a/2+.012],surf:`metal`})),...[0,1,2].map(e=>V(K(.07-e*.004,.013,8,14),0xc9a56a,{at:[r/2+.075,o-.05,s-.03+e*.022],surf:`straw`})),V(W(.032,.036,.09,12),0xffdf94,{at:[-r/2-.085,o-.06,s-.03],surf:`lamp`}),...[-.055,.055].map(e=>V(W(.04,.044,.024,12),0xb8372a,{at:[-r/2-.085,o-.06+e,s-.03],surf:`paint`})),V(K(.034,.005,6,10),3489855,{at:[-r/2-.085,o+.03,s-.03]})]:[]])}(e)),this.torso.add(this.pack)}setDetector(e){let{group:t,led:n}=n3(e);this.coil.clear(),this.coil.add(t),this.led=n,this.handle.clear(),this.handle.add(i3(e))}setDigger(e){let{group:t,screw:n}=l3(e);this.digDef=e,this.digger.clear(),this.digger.add(t),this.screw=n}update(e,t){this.t+=e;let n=this.group;n.position.set(t.x,t.y,-1.15);let r=Math.abs(t.vx);this.walk+=r*e*3.6,this.swing=Sv(this.swing,yv(r/2.5),12,e);let i=t.tool===`dig`&&!!t.dig;i&&Math.abs(t.dig.x-t.x)>.12&&(this.digSide=Math.sign(t.dig.x-t.x));let a=i?this.digSide:t.facing;this.yaw=Sv(this.yaw,a*1.02,11,e);let o=Math.sin(this.yaw),s=Math.cos(this.yaw),c=i?t.stroke:0,l=c<.45?1-c/.45:(c-.45)/.55,u=Math.abs(Math.sin(this.walk))*.05*this.swing+Math.sin(this.t*2.2)*.008,d=i?.3+l*.24:this.swing*.12+(t.climbing?.35:0),f=t.cheer>0?Math.abs(Math.sin(t.cheer*9))*.22:0;this.torso.position.y=.66+u+f-(i?.05+l*.07:0),this.torso.rotation.set(d,this.yaw,0,`YXZ`),this.head.rotation.set(i?.15:t.sweeping?.28:-d*.6,t.sweeping?Math.sin(this.t*4.2)*.18:-this.yaw*.25,Math.sin(this.t*1.1)*.03),this.blink-=e,this.blink<-.13&&(this.blink=1.6+this.t*7.3%3.4),this.eyes.scale.y=this.blink<0?.12:t.cheer>0?.45:1;let p=(e,t,n)=>t6().set(e*s+n*o,t,-e*o+n*s),m=p(0,0,1),h=t6();this.legs.forEach(({thigh:e,shin:n,boot:r},a)=>{let o=a?.12:-.12,s=this.walk+a*Math.PI,c=Math.sin(s)*.3*this.swing,l=Math.max(0,Math.cos(s))*(t.climbing?.3:.15)*this.swing,d=i?a?.17:-.12:0,g=p(o,l+f,c+d),_=p(o*.8,.7+u+f,0);r.position.copy(g),r.rotation.set(-l*1.2,this.yaw,0,`YXZ`);let v=g.clone().add(t6().set(0,.19,0));h2(_,v,l6,m,h),m2(e,_,h,m,l6),m2(n,h,v,m,l6)});let g=e=>this.torso.localToWorld(t6().set(e?.24:-.24,.5,0)).sub(n.position);this.torso.updateMatrixWorld(!0);let _=[m.clone(),m.clone()],v=p(-.32,.7+u,Math.sin(this.walk)*.25*this.swing+.05),y=p(.32,.7+u,-Math.sin(this.walk)*.25*this.swing+.05);if(this.detector.visible=t.tool===`detector`,this.digger.visible=t.tool===`dig`,t.tool===`detector`){let e=t.coil.clone().sub(n.position);e.y+=.07;let r=p(.16,.94+u,.3).lerp(e,.06);this.coil.position.copy(e),this.coil.rotation.y=Math.sin(this.t*4.2)*.2,function(e,t,n){c2.subVectors(n,t);let r=c2.length();e.position.copy(t).addScaledVector(c2,.5),e.quaternion.setFromUnitVectors(s2,c2.normalize()),e.scale.set(1,r,1)}(this.shaft,e.clone().add(t6().set(0,.1,0)),r.clone().add(r.clone().sub(e).multiplyScalar(.22))),y=r;let i=r.clone().sub(e);this.handle.position.copy(r),p2(this.handle,i,n6),_[1].copy(i),this.led.color.setHSL(.09,1,t.sweeping?bv(.18,.72,t.signal):.1)}else if(t.tool===`dig`&&this.digDef){let r=this.digDef,i=r.id===`s1`?.42:r.id===`s5`?1.36:r.id===`s6`?1.55:1.22,a;if(t.dig){a=t.dig.clone().sub(n.position);let e=r.powered?.02+.05*Math.sin(this.t*40):1-l;r.id===`s6`?a.y+=.5*(1-l):r.powered?a.y+=e:a.add(p(.05,.42*e,-.22*e))}else a=p(.25,.16+u,.45);let o=p(.12,1.02-l*.12,.16);r.powered&&t.dig&&(o=a.clone().add(t6().set(0,1,0)));let s=o.clone().sub(a).normalize();this.digger.position.copy(a),this.digger.quaternion.setFromUnitVectors(new I(0,1,0),s),this.screw&&t.dig&&(this.screw.rotation.y-=e*26),_[0].copy(s),_[1].copy(s);let c=e=>a.clone().addScaledVector(s,e);y=c(i),v=r.id===`s1`?v:c(i*(r.powered?.98:.55)),r.powered&&(v.x-=.25,y.x+=.25);for(let[e,t]of[[v,0],[y,1]]){let n=g(t),r=e.clone().sub(n);r.length()>.95&&e.copy(n).addScaledVector(r.normalize(),.95)}}t.cheer>0&&(v=p(-.4,1.75+f,.05),y=p(.4,1.75+f,.05));let b=t6(),x=t6();[v,y].forEach((e,n)=>{let{upper:r,fore:i,hand:a}=this.arms[n],o=g(n),s=p(n?.75:-.75,-.75,-.55);x.copy(e).addScaledVector(t6().subVectors(e,o).normalize(),-.1),h2(o,x,c6,s,b),m2(r,o,b,s,c6),m2(i,b,x,s,c6);let c=t6().subVectors(e,b).normalize(),l=t.cheer>0?m:_[n];a.position.copy(e),p2(a,l,c)})}},v6=0xffdf94,y6=0xf3e5c8,b6=6964524,Z=3356987,x6=0xe8c558,S6=0x9b958a,C6=4483375,w6=7311679,T6=new L(5917240),E6=(e,t=.5)=>(n,r)=>{r.lerp(T6,Math.max(0,1-(n.y-e)/t)*.4)},Q=(e,t)=>Array.from({length:e},(e,n)=>t(n)).flat(),$=e=>[...e(-1),...e(1)],eb=(e,t,n,r,i=1,a=.13)=>[V(wy(Q(Math.max(2,Math.round(r/.14)),i=>({at:[e-r/2+.07+i*.14,t,n],r:[.12,.1,a]})),r*330,.065,i),C6,{surf:`leaf`}),...Q(Math.round(r*17),o=>{let s=o*2.4+i,c=[0xe5668a,0xf0c04a,0xe8604c,0xfdf6ea,0x9a78c8][(o+i)%5],l=[e+Math.sin(s*1.7)*r*.46,t+.07+Math.sin(s)*.05,n+.07+Math.cos(s)*a*.5];return[V(G(.034),c,{at:l,scale:[1,.6,1]}),V(G(.014),0xf6d860,{at:[l[0],l[1]+.018,l[2]+.012]})]})],tb=(e,t,n,r,i,a=0)=>[V(J([[0,0],[n*.7,0],[n*.95,r*.8],[n*1.08,r*.82],[n*1.08,r],[n*.9,r],[n*.85,r*.85],[0,r*.85]],24,!1),0xb9623c,{at:[e,a,t],surf:`plaster`}),...eb(e,a+r+.06,t,n*1.9,i,n*.8)],nb=(e,t,n,r)=>[V(wy(e.map(([e,n,r,i])=>({at:[e,n,t],r:[r,i,.09]})),n,.1,r),C6,{surf:`leaf`}),V(wy(e.map(([e,n,r,i])=>({at:[e,n,t+.03],r:[r*.9,i*.9,.09]})),n*.4,.09,r+5),w6,{surf:`leaf`})];function rb(e,t,n,r=.55,i=.65,a={}){let o=a.frame??0xf3e5c8,[s,c]=a.bars??[2,2],l=[V(U(r,i,.06),a.glass??0xffdf94,{at:[e,t,n-.01]})];for(let a of[-1,1])l.push(V(U(.075,i+.13,.12),o,{at:[e+a*(r/2+.03),t,n+.01],surf:`paint`}),V(U(r+.13,.075,.12),o,{at:[e,t+a*(i/2+.03),n+.01],surf:`paint`}));for(let a=1;a<s;a++)l.push(V(U(.026,i,.035),o,{at:[e-r/2+r*a/s,t,n+.035],surf:`paint`}));for(let a=1;a<c;a++)l.push(V(U(r,a*2===c?.045:.026,.045),o,{at:[e,t-i/2+i*a/c,n+.035],surf:`paint`}));if(l.push(V(U(r+.24,.05,.2),o,{at:[e,t-i/2-.09,n+.05],surf:`paint`})),a.hood!==!1&&l.push(V(U(r+.22,.045,.17),o,{at:[e,t+i/2+.09,n+.04],surf:`paint`})),a.curtain)for(let o of[-1,1])l.push(...Q(3,s=>V(X(r*.075,i*.96,.03,.45),a.curtain,{at:[e+o*(r/2-r*.045-s*r*.065),t,n+.022-s*.003],surf:`cloth`})));if(a.shutters)for(let o of[-1,1]){let s=e+o*(r/2+.07+r*.22);l.push(V(U(r*.42,i+.1,.045),a.shutters,{at:[s,t,n+.01],surf:`paint`}),...Q(Math.round(i/.075),e=>V(U(r*.32,.03,.03),a.shutters,{at:[s,t-i/2+.05+e*.075,n+.038],rot:[.5,0,0],surf:`paint`})),...[-.35,.35].map(e=>V(U(.07,.025,.02),Z,{at:[s-o*r*.19,t+e*i,n+.045]})))}if(a.box){let o=t-i/2-.22;l.push(V(U(r+.16,.17,.2),a.box,{at:[e,o,n+.13],surf:`wood`}),...[-1,1].map(t=>V(U(.03,.12,.15),Z,{at:[e+t*r*.4,o-.1,n+.08]})),...eb(e,o+.12,n+.14,r+.1,Math.round(e*7+20)))}return l}function ib(e,t,n,r={}){let i=r.w??.78,a=r.h??1.5,o=r.y??0,s=r.frame??0xf3e5c8,c=[V(U(i,a,.09),n,{at:[e,o+a/2+.06,t],surf:`wood`}),...[-1,1].map(n=>V(U(.1,a+.12,.17),s,{at:[e+n*(i/2+.045),o+a/2+.06,t+.01],surf:`paint`})),V(U(i+.28,.12,.2),s,{at:[e,o+a+.11,t+.015],surf:`paint`}),V(U(i+.36,.045,.26),s,{at:[e,o+a+.19,t+.03],surf:`paint`}),V(U(i+.3,.09,.36),S6,{at:[e,o+.03,t+.16]}),V(W(.012,.012,.05,8),x6,{at:[e+i*.36,o+a*.47,t+.06],rot:[1.57,0,0],surf:`metal`}),V(G(.035),x6,{at:[e+i*.36,o+a*.47,t+.09],surf:`metal`}),V(U(.05,.13,.012),x6,{at:[e+i*.36,o+a*.45,t+.048],surf:`metal`}),...[.2,.82].map(n=>V(U(r.planks?i*.62:.07,.045,.02),Z,{at:[e-i/2+(r.planks?i*.33:.05),o+a*n,t+.055]}))];return r.planks?c.push(...Q(4,n=>V(U(.012,a*.97,.012),2759956,{at:[e-i*.3+n*i*.2,o+a/2+.06,t+.042],surf:`plain`}))):c.push(...(r.light?[0]:[0,1]).flatMap(r=>[-1,1].map(s=>V(X(i*.34,a*.34,.03,.3),n,{at:[e+s*i*.22,o+a*(r?.72:.29),t+.045],surf:`wood`})))),r.light&&c.push(V(U(i*.68,a*.34,.03),v6,{at:[e,o+a*.73,t+.045]}),...[-1,1].map(n=>V(U(i*.74,.03,.05),s,{at:[e,o+a*.73+n*a*.175,t+.045],surf:`paint`})),...[-1,0,1].map(n=>V(U(.03,a*.36,.05),s,{at:[e+n*i*.355,o+a*.73,t+.045],surf:`paint`}))),c}function ab(e,t,n,r,i,a={}){let o=a.trim??0xf3e5c8,s=Math.hypot(e/2,t),c=Math.atan2(t,e/2),l=a.rows??Math.round(s/.24),u=[V(n2(e-.12,t-.07,n-.06),4864560,{at:[0,r,0],surf:`wood`})];a.infill&&u.push(V(n2(a.infill[0],a.infill[1],n-.12+.02),a.infill[2],{at:[0,r+.02,.06],surf:a.infill[3]}));for(let d of[-1,1]){for(let o=0;o<l;o++){let f=(o+.5)/l,p=s/l;u.push(V(U(p*1.32,.045,n),i,{at:[e/2*d*(1-f)+d*Math.sin(c)*.028,r+t*f+Math.cos(c)*.028,0],rot:[0,0,-d*(c-.085)],surf:a.surf??`roof`,paint:(e,t)=>{t.multiplyScalar(.9+o*7%5*.05)}}))}u.push(V(U(s+.05,.16,.055),o,{at:[d*e*.25,r+t/2-.05,n/2+.01],rot:[0,0,-d*c],surf:`paint`}),V(U(s*.98,.045,.085),o,{at:[d*e*.255,r+t/2+.02,n/2+.015],rot:[0,0,-d*c],surf:`paint`})),a.gutter!==!1&&u.push(V(new _c(.075,.075,n+.04,14,1,!0,0,Math.PI),5858410,{at:[d*(e/2+.05),r-.015,0],rot:[1.57,1.57,0],surf:`metal`}))}return u.push(...Q(Math.round(n/.3),e=>V(W(.075,.082,.33,9),i,{at:[0,r+t+.025,-n/2+.17+e*((n-.3)/(Math.round(n/.3)-1))],rot:[1.62,0,0],surf:`plaster`}))),u}var ob=(e,t,n)=>[V(q([[e,.12,t+.13],[e,.2,t+.03],[e,.5,t],[e,n-.3,t],[e,n,t]],.035,30,!1,9),5858410,{surf:`metal`}),...[.6,n*.7].map(n=>V(U(.12,.035,.07),Z,{at:[e,n,t-.01]}))],sb=(e,t,n,r,i=.42)=>[V(U(i,r,i),9723978,{at:[e,t+r/2,n]}),V(U(i+.1,.09,i+.1),9723978,{at:[e,t+r-.12,n]}),V(U(i+.16,.07,i+.16),S6,{at:[e,t+r,n]}),...$(a=>[V(J([[.06,0],[.085,.02],[.065,.16],[.085,.24],[.06,.25]],16,!1),0xb9623c,{at:[e+a*i*.24,t+r+.03,n],surf:`plaster`})])],cb=(e,t,n,r,i)=>Q(Math.floor((r-n)/.21),r=>V(U(r%2?.22:.33,.19,r%2?.33:.22),i,{at:[e-Math.sign(e)*(r%2?.075:.13),n+.105+r*.21,t-.09],surf:`stone`})),lb=(e,t,n=.24,r=S6)=>{let i=-e/2,a=0,o=[];for(;i<e/2-.05;){let s=Math.min(e/2-i,.26+a*37%11*.022);o.push(V(X(s-.012,n,.16,.2),r,{at:[i+s/2,n/2-.02,t],jitter:.012,seed:a+1,surf:`stone`,paint:(e,t)=>{t.multiplyScalar(.86+a*13%7*.04)}})),i+=s,a++}return o},ub=(e,t,n=.25,r=.62,i=0)=>[V(J([[0,0],[n*.82,0],[n*.97,r*.25],[n,r*.5],[n*.97,r*.75],[n*.82,r],[n*.76,r],[n*.76,r-.03],[0,r-.03]],26),9198136,{at:[e,i,t]}),...[.1,.32,.68,.9].map(a=>V(K(n*(.86+.145*Math.sin(a*3.14)),.014,6,16),Z,{at:[e,i+r*a,t],rot:[1.57,0,0],scale:[1,1,1.8]}))],db=(e,t,n,r,i,a,o=0,s=0xb98a52)=>{let c=Math.cos(o),l=Math.sin(o),u=(r,i,a)=>[e+r*c+a*l,t+i,n-r*l+a*c],d=Math.max(3,Math.round(i/.13)),f=[V(U(r*.93,i*.93,a*.93),4863268,{at:u(0,0,0),rot:[0,o,0],surf:`wood`})];for(let e=0;e<d;e++){let t=-i/2+i*(e+.5)/d;for(let e of[-1,1])f.push(V(U(r,i/d*.84,.03),s,{at:u(0,t,e*a/2),rot:[0,o,0],surf:`wood`}),V(U(.03,i/d*.84,a),s,{at:u(e*r/2,t,0),rot:[0,o,0],surf:`wood`}))}for(let e of[-1,1])for(let t of[-1,1])f.push(V(U(.06,i+.02,.06),0x9b6a3e,{at:u(e*r/2,0,t*a/2),rot:[0,o,0]}));return f.push(...Q(4,e=>V(U(r/4*.88,.028,a),s,{at:u(-r/2+r*(e+.5)/4,i/2,0),rot:[0,o,0],surf:`wood`}))),f},fb=(e,t,n)=>[V(q([[e,t-.1,n],[e,t+.08,n+.05],[e,t+.12,n+.18],[e,t+.07,n+.22]],.013,16),Z),V(W(.035,.035,.02,10),Z,{at:[e,t-.1,n+.01],rot:[1.57,0,0]}),V(W(.062,.042,.14,3),v6,{at:[e,t-.04,n+.22]}),V(J([[0,.09],[.02,.08],[.085,.01],[.08,0],[0,0]],14,!1),Z,{at:[e,t+.025,n+.22]}),V(W(.05,.03,.025,8),Z,{at:[e,t-.12,n+.22]})],pb=(e,t,n)=>{let r=new gl;return r.absarc(0,0,e,0,Math.PI,!1),r.absarc(0,0,t,Math.PI,0,!0),Y(r,n,.02)};function mb(e,t,n,r,i,a=`x`){let o=[],s=0,c=0;for(;s<4;){let l=.2+(c*31+i*7)%5*.022,u=-e/2,d=0,f=!1;for(;u<e/2-.04;){let p=Math.min(e/2-u,.3+(d*29+c*17+i*11)%9*.035),m=u+p/2;if(s+l*.5<n(m)){f=!0;let e=d+c*13+i;o.push(V(X(p-.015,l-.012,t,.2,2),r,{at:a===`x`?[m,s+l/2,0]:[0,s+l/2,m],rot:[0,a===`x`?0:1.57,(e*7%5-2)*.006],jitter:.022,seed:e,surf:`stone`,paint:(t,n)=>{n.multiplyScalar(.82+e*19%9*.045)}}))}u+=p,d++}if(!f)break;s+=l,c++}return o}var hb=(e,t,n,r,i=0)=>{for(let a of e)i&&a.rotateY(i),a.translate(t,n,r);return e},gb=8016435,_b=6110504,vb=0x9b958a,yb=0xc9c0ab,bb=(e,t,n,r,i,a,o=.05)=>[...e.map((e,n)=>V(yy(1,2),t,{at:e.at,scale:[e.r[0]*.86,e.r[1]*.86,e.r[2]*.86],jitter:.09,seed:a+n,sway:o,surf:`leaf`})),V(wy(e,r*.6,i,a),t,{sway:o,surf:`leaf`}),V(wy(e,r*.4,i,a+40),n,{sway:o,surf:`leaf`})],xb=(e,t)=>{let n=new _c(e*.92,e*1.06,t,96,6),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e),i=1-.075*Math.abs(Math.sin(Math.atan2(n,t)*8));r.setX(e,t*i),r.setZ(e,n*i)}return n.computeVertexNormals(),n},Sb=[{at:[0,3.35,0],r:[1.25,.95,1.1]},{at:[1,2.95,.3],r:[.85,.66,.8]},{at:[-1.02,3,-.1],r:[.85,.68,.8]},{at:[.3,4.15,.1],r:[.85,.66,.8]},{at:[-.5,3.95,.35],r:[.66,.55,.62]},{at:[.2,2.8,.75],r:[.7,.5,.55]}],Cb=(e,t)=>{let n=[V(W(.05,.17,e*.96,7),_b,{at:[0,e*.48,0]})];for(let r=0;r<13;r++){let i=r/12,a=e*(.2+.76*i),o=(1-i)*1.2+.14,s=Math.round(9-i*4),c=Array.from({length:s},(e,n)=>{let i=n/s*6.283+r*1.9+t;return{at:[Math.cos(i)*o*.55,a-o*.2,Math.sin(i)*o*.55],r:[o*.44,o*.17+.05,o*.44]}}),l=.012+i*.05;n.push(V(vy(o*.82,o*.55+.15,9),2047274,{at:[0,a,0],sway:l,surf:`leaf`})),n.push(V(wy(c,200*(1-i*.75),.17,t*9+r),r%2?3103290:3893824,{sway:l,surf:`leaf`}))}return H(n)},wb=e=>e.flatMap(([e,t,n])=>[V(W(.022*n,.03*n,.12*n,8),0xf0e6d0,{at:[e,.06*n,t],surf:`plain`}),V(J([[0,.06],[.05,.05],[.085,.015],[.08,0],[0,.01]],16),0xb8452c,{at:[e,.11*n,t],scale:n,surf:`paint`}),...Q(4,r=>V(G(.012*n),0xf4ecd8,{at:[e+Math.cos(r*1.7)*.05*n,.158*n,t+Math.sin(r*1.7)*.05*n],surf:`plain`}))]),Tb=(e,t,n)=>Q(11,r=>{let i=r*2.4+n,a=.13+(r*7+Math.abs(n))%5*.025;return V(new vc(.011,a,3),r%2?8034884:6061366,{at:[e+Math.cos(i)*.05,a/2-.01,t+Math.sin(i)*.05],rot:[Math.sin(i)*.4,0,-Math.cos(i)*.4],sway:.03,surf:`leaf`})}),Eb=(e,t)=>Q(t,t=>{let[n,r]=e(t);return V(new vc(.004,.075,3),0xf2ead0,{at:[n[0]+r[0]*.03,n[1]+r[1]*.03,n[2]+r[2]*.03],rot:[r[2]*1.4,0,-r[0]*1.4],surf:`plain`})}),e8=(e,t,n,r,i,a)=>[V(t2(J([[e*.8,0],[e,t*.3],[e,t*.6],[e*.93,t-e*.9],[e*.7,t-e*.4],[e*.38,t-e*.1],[0,t]],a*6),e=>{let t=.93+.1*Math.cos(Math.atan2(e.z,e.x)*a);e.x*=t,e.z*=t}),5603391,{at:[n,r,i],surf:`plaster`}),...Eb(o=>{let s=o%a/a*6.283,c=.12*t+o*.618%1*.74*t;return[[n+Math.cos(s)*e,r+c,i+Math.sin(s)*e],[Math.cos(s),.2,Math.sin(s)]]},Math.round(t*e*420))],t8=(e,t,n,r)=>[V(t2(J([[0,-e*.85],[e*.7,-e*.7],[e,-e*.1],[e*.95,e*.35],[e*.6,e*.8],[e*.25,e*.93],[0,e*.88]],96),e=>{let t=.93+.1*Math.cos(Math.atan2(e.z,e.x)*16);e.x*=t,e.z*=t}),5932105,{at:[t,n,r],surf:`plaster`}),...Eb(i=>{let a=i%16/16*6.283,o=-.3+Math.floor(i/16)/6*1.5;return[[t+Math.cos(a)*Math.cos(o)*e,n+Math.sin(o)*e*.92,r+Math.sin(a)*Math.cos(o)*e],[Math.cos(a)*Math.cos(o),Math.sin(o),Math.sin(a)*Math.cos(o)]]},96)],n8=(e,t,n,r,i)=>[...Q(7,a=>{let o=a*.898;return V(G(r*.5),i,{at:[e+Math.cos(o)*r*.55,t+r*.35,n+Math.sin(o)*r*.55],scale:[.9,.45,.9],rot:[-Math.sin(o)*.6,0,Math.cos(o)*.6],surf:`cloth`})}),V(G(r*.28),0xf6d860,{at:[e,t+r*.4,n],surf:`cloth`})],r8=e=>t2(new vc(1.25,.55,10,8,!0,e,Math.PI/4),t=>{let n=1-(t.y+.275)/.55,r=(Math.atan2(t.x,t.z)-e+12.5664)%6.2832/.7854,i=r>1.01?0:Math.sin(Math.min(1,Math.max(0,r))*Math.PI);t.y+=.05*Math.sin(n*Math.PI)-i*.045*n,n>.99&&(t.y-=.11*(.45+.55*i))}),i8=e=>{let t=e.index.array;for(let e=0;e<t.length;e+=3){let n=t[e];t[e]=t[e+1],t[e+1]=n}return e.computeVertexNormals(),e},a8=()=>[V(X(.98,.16,.98,.18),yb,{at:[0,.08,0],jitter:.01}),V(K(.36,.06,10,18),yb,{at:[0,.2,0],rot:[1.57,0,0]}),V(W(.36,.38,.06,18),yb,{at:[0,.27,0]}),V(K(.34,.035,8,18),yb,{at:[0,.32,0],rot:[1.57,0,0]})],o8=()=>{let e=(e,t)=>.68*Math.max(0,1-(Math.abs(e)/1.6)**2.5)**.75*(.42+.58*t**.6),t=(e,t)=>.06+t*.6+.17*t*(Math.abs(e)/1.6)**2.2,n=(n,r,i=0)=>Q(13,a=>{let o=-1.6*.93+a/12*1.6*1.93;return[[o,t(o,r),n*(e(o,r)+i)]]});return[...$(r=>[...Q(6,e=>V(Ey(n(r,.06+e*.17,.012),.15,.03,[0,.93,r*.36],34),e===5?4158353:0x9b6a42,{surf:e===5?`paint`:`wood`})),V(q(n(r,1.02,.02),.034,34,!1,8),0xe9ddc4,{surf:`paint`}),...Q(7,n=>{let i=-1.2+n*.4;return V(q([[i,t(i,.04),0],[i,t(i,.15),r*e(i,.15)*.95],[i,t(i,.95),r*e(i,.95)*.97]],.02,10,!1,5),_b,{surf:`wood`})}),V(q([[.12,.72,r*.7],[.12,.82,r*.72],[.2,.82,r*.72],[.2,.72,r*.7]],.014,14),Z)]),V(t2(new _c(1,1,.03,30),e=>{e.x*=1.6*.86,e.z*=.42*(1-Math.abs(e.x/1.6)*.4)}),_b,{at:[0,.14,0],surf:`wood`}),V(Y([[-.45,.62],[.45,.62],[.36,.12],[.12,-.04],[-.12,-.04],[-.36,.12]],.06,.01),0x9b6a42,{at:[-1.49,.13,0],rot:[0,1.57,0],surf:`wood`}),V(q([[1.52,.04,0],[1.62,.35,0],[1.63,.96,0]],.045,14,!1,8),gb,{surf:`wood`}),V(U(2.9,.09,.07),_b,{at:[0,.02,0]}),...[-.85,.1,.9].map(t=>V(U(.26,.045,e(t,.75)*2),0xb98a52,{at:[t,.54,0]})),V(q([[1.6,.86,.02],[1.45,.62,.16],[1.25,.3,.1],[1.1,.26,-.1]],.02,20),0xc9a56a,{surf:`straw`}),...Q(3,e=>V(K(.15-e*.02,.022,7,14),0xc9a56a,{at:[1.02,.22+e*.035,0],rot:[1.57,0,0],surf:`straw`})),...$(e=>[V(W(.024,.028,2,9),0xc79a62,{at:[0,.62+(e>0?.05:0),e*.16],rot:[0,e*.12,1.55],surf:`wood`}),V(X(.5,.025,.15,.45),0xc8231a,{at:[1.14,.63+(e>0?.05:0),e*.03],rot:[0,e*.12,0],surf:`paint`})]),V(G(.3),6257258,{at:[-1.15,.45,.05],scale:[.9,.5,1],jitter:.05,surf:`straw`}),...Q(4,e=>V(G(.055),e%2?0xe8842c:0xf4ecd8,{at:[-1.25+e*.09,.6,-.12+e*3%4*.09],surf:`paint`})),V(W(.05,.055,.14,12),8226185,{at:[.55,.23,.1],surf:`metal`})]},s8=(e,t)=>{let n=.7071*(.6-.27*(t-.35)/4)+.004,r=1-t*.09,i=9400136,a={surf:`plain`};return[[V(K(.1,.016,5,12),i,a),V(G(.03),i,a)],[V(q([[-.13,0,0],[0,.07,0],[.13,0,0]],.013,10,!1,5),i,a),V(q([[-.13,0,0],[0,-.06,0],[.13,0,0]],.013,10,!1,5),i,a),V(G(.03),i,a),V(q([[.02,-.06,0],[.04,-.12,0],[.12,-.13,0]],.012,8,!1,5),i,a)],Q(3,e=>V(q([[-.13,e*.06-.06,0],[-.065,e*.06-.03,0],[0,e*.06-.06,0],[.065,e*.06-.03,0],[.13,e*.06-.06,0]],.011,18,!1,5),i,a)),[V(Y([[-.09,-.08],[.02,-.08],[.09,0],[.03,.02],[.05,.09],[.1,.08],[.03,.13],[-.01,.08],[-.05,0]],.012,.003),i,a),V(U(.012,.06,.012),i,{at:[-.01,-.11,0],...a})],[V(K(.05,.014,5,10),i,{at:[0,.06,0],...a}),V(U(.022,.16,.014),i,{at:[0,-.06,0],...a}),V(U(.14,.022,.014),i,{at:[0,-.01,0],...a})]][e%5].map(e=>(e.scale(r,r,.6),e.rotateX(-.048),e.translate(0,t,n),e))},c8={oak:()=>[0,1].map(e=>H([V(W(.13,.27,2.7,9),gb,{at:[0,1.35,0],jitter:.05,surf:`wood`}),V(W(.2,.42,.4,9),gb,{at:[0,.18,0],jitter:.07,surf:`wood`}),V(W(.05,.11,1.4,7),gb,{at:[.45,2.3,.1],rot:[.1,0,-.75]}),V(W(.05,.11,1.4,7),gb,{at:[-.45,2.35,0],rot:[0,0,.75]}),V(W(.04,.09,1.1,7),gb,{at:[.1,2.4,.35],rot:[.8,0,0]}),...Q(6,t=>{let n=t*1.05+e;return V(q([[Math.cos(n)*.16,.5,Math.sin(n)*.16],[Math.cos(n)*.34,.14,Math.sin(n)*.34],[Math.cos(n+.2)*.72,-.05,Math.sin(n+.2)*.72]],.085,8,!1,7),gb,{surf:`wood`})}),V(K(.1,.035,8,12),gb,{at:[.02,1.32,.19],scale:[.8,1.25,1],surf:`wood`}),V(G(.1),2102542,{at:[.02,1.32,.155],scale:[.8,1.25,.4],surf:`plain`}),...wb([[.5,.42,1],[.62,.32,.7],[-.4,.5,.85]]),...bb(e?Sb.map(e=>({at:[-e.at[0],e.at[1],e.at[2]],r:e.r})):Sb,e?5207089:4352301,e?7639871:6456632,5600,.13,3+e)])),pine:()=>[Cb(4.6,1),Cb(5.7,2)],birch:()=>[H([V(W(.05,.11,3.4,8),0xe8e2d3,{at:[0,1.7,0],jitter:.02,surf:`plain`}),...[.35,.6,.95,1.2,1.5,1.75,2.1,2.35].map((e,t)=>V(U(.11,.02+t%3*.014,.12),3814705,{at:[.035*(t%2?1:-1),e,.035]})),...Q(4,e=>V(q([[0,.25,0],[Math.cos(e*1.57+.5)*.2,.04,Math.sin(e*1.57+.5)*.2],[Math.cos(e*1.57+.5)*.4,-.05,Math.sin(e*1.57+.5)*.4]],.04,6),0xcfc7b6,{surf:`plain`})),...[[.35,2.6,-.8],[-.35,2.8,.8]].map(([e,t,n])=>V(W(.02,.04,.9,6),0xcfc7b6,{at:[e,t,0],rot:[0,0,n],surf:`plain`})),...bb([{at:[0,3.5,0],r:[.62,.95,.6]},{at:[.45,2.85,.15],r:[.45,.55,.45]},{at:[-.45,3,0],r:[.45,.6,.45]}],8362556,0xb3bf55,2600,.1,7,.07)])],palm:()=>[H([...Array.from({length:14},(e,t)=>{let n=t*.28,r=.0042*t*t;return V(W(.13-t*.002,.105-t*.002,.3,9),t%2?0x9a7148:8806460,{at:[r,n+.14,0],rot:[0,0,-.024*t]})}),...Array.from({length:17},(e,t)=>V(Sy(t/17*6.283+t%3*.1,1.75+t%4*.12,.62-t%3*.16,.55+t%3*.55,.36),t%2?5013568:7051848,{at:[.8,3.95,0],sway:.05,surf:`leaf`})),...Q(14,e=>V(K(.135-e*.002,.014,5,10),7294256,{at:[.0042*e*e+.004*e,e*.28+.27,0],rot:[1.57,.024*e,0],surf:`wood`})),...Q(5,e=>V(Sy(e*1.26+.4,1,-.35,1.3,.24),0xa98a4c,{at:[.8,3.86,0],sway:.03,surf:`leaf`})),...[[.68,.14],[.93,-.06],[.82,.2]].map(([e,t])=>V(G(.12),5913122,{at:[e,3.75,t],surf:`wood`}))])],cactus:()=>[H([...e8(.25,2.35,0,0,0,14),V(q([[.18,1,0],[.5,.98,0],[.68,1.12,0],[.7,1.35,0]],.115,16,!1,14),5932105,{surf:`plaster`}),...e8(.135,.72,.7,1.25,0,10),V(q([[-.18,1.4,0],[-.42,1.38,0],[-.56,1.48,0],[-.58,1.62,0]],.1,14,!1,12),5932105,{surf:`plaster`}),...e8(.115,.5,-.58,1.55,.02,9),...n8(0,2.36,.02,.1,0xe5668a),...n8(.11,2.32,.1,.075,0xe5668a),...n8(.7,1.98,0,.075,0xf2a0b8),V(xy(.12,3,2),0xa8957c,{at:[.3,.03,.25]}),V(xy(.08,5,2),0xa8957c,{at:[-.28,.02,.28]})]),H([...t8(.38,0,.32,0),...t8(.2,.48,.15,.16),...n8(0,.69,0,.12,0xf0c04a),...n8(.12,.66,.1,.08,0xf0c04a),...n8(.48,.34,.16,.07,0xf0c04a)])],deadtree:()=>[5,23].map((e,t)=>H([...function(e,t,n,r){let i=by(r),a=[],o=(e,t,n,r,s)=>{let c=e,l=t.clone();for(let e=0;e<3;e++){l.x+=(i()-.5)*.5,l.z+=(i()-.5)*.4,l.y+=.06,l.normalize();let t=c.clone().addScaledVector(l,n/3),u=r*(1-e/3*.4),d=r*(1-(e+1)/3*.4);a.push({a:c,b:t,r0:u,r1:d}),c=t,s>0&&e>0&&o(t,l.clone().add(new I((i()-.5)*2.2,i()*.5,(i()-.5)*1.6)).normalize(),n*(.5+i()*.25),d*.62,s-1)}s>0&&o(c,l.clone().add(new I((i()-.5)*1.4,.2,i()-.5)).normalize(),n*.66,r*.55,s-1)};return o(new I(0,-.05,0),new I(0,1,0),e,t,n),a}(1.9,.19,3,e).map(e=>Cy(e.a,e.b,e.r0,e.r1,8088154)),...Q(5,e=>V(q([[0,.35,0],[Math.cos(e*1.26)*.25,.08,Math.sin(e*1.26)*.25],[Math.cos(e*1.26+.25)*.56,-.06,Math.sin(e*1.26+.25)*.56]],.06,8),8088154,{surf:`wood`})),...t?[]:wb([[.34,.24,.8],[.44,.16,.55]])])),bush:()=>[0,1].map(e=>H([...bb([{at:[0,.34,0],r:[.5,.4,.45]},{at:[.42,.26,.1],r:[.36,.3,.34]},{at:[-.36,.24,.12],r:[.34,.27,.32]}],e?5667380:4483375,e?7771717:6259257,1500,.075,11+e,.02),...e?[[.1,.62,.32],[-.2,.5,.36],[.45,.42,.38],[.3,.55,.3],[-.42,.36,.38],[.02,.36,.46]].map(([e,t,n])=>V(G(.035),0xc23a2c,{at:[e,t,n],surf:`paint`})):[]])),rock:()=>[1,2,3].map(e=>H([V(xy(.5,e*3),9670020,{at:[0,.16,0],scale:[1.2,.8,1]}),V(xy(.24,e*5+1,3),0xa8a197,{at:[.6,.08,.22]}),V(xy(.14,e*7+2,2),0x9a9084,{at:[-.62,.04,.32]}),V(xy(.09,e+9,2),9670020,{at:[.25,.03,.55]}),V(wy([{at:[-.05,.5,.05],r:[.3,.05,.22]},{at:[.25,.42,.15],r:[.18,.06,.16]}],260,.045,e),8228677,{surf:`leaf`}),...Tb(-.42,.42,e),...Tb(.78,.05,e+3)])),bench:()=>[H([...Q(5,e=>V(U(1.72,.045,.088),0xa8703f,{at:[0,.5-Math.abs(e-2)*.004,-.2+e*.105],jitter:.004,seed:e+1})),...Q(4,e=>V(U(1.72,.088,.04),0xa8703f,{at:[0,.68+e*.112,-.31-e*.032],rot:[-.27,0,0],jitter:.004,seed:e+7})),...$(e=>{let t=e*.7;return[V(q([[t,.02,.32],[t,.16,.24],[t,.36,.2],[t,.47,.22],[t,.47,-.2],[t,.36,-.24],[t,.14,-.3],[t,.02,-.4]],.028,34,!1,9),Z),V(q([[t,.46,-.24],[t,.7,-.33],[t,1.05,-.43],[t,1.12,-.5],[t,1.07,-.54],[t,1.03,-.49]],.026,26,!1,9),Z),V(q([[t,.72,-.34],[t,.77,-.1],[t,.76,.18],[t,.7,.27],[t,.62,.24],[t,.63,.17],[t,.68,.17]],.024,30,!1,9),Z),V(q([[t,.47,.18],[t,.58,.12],[t,.74,.14]],.02,10),Z),V(K(.085,.014,6,12),Z,{at:[t,.33,0],rot:[0,1.57,0]}),V(q([[t,.2,.22],[t,.24,.05],[t,.24,-.08],[t,.2,-.26]],.016,12),Z),...[.32,-.4].map(e=>V(W(.045,.055,.03,12),Z,{at:[t,.015,e]})),...Q(5,e=>V(G(.014),9081494,{at:[t,.527,-.2+e*.105],surf:`metal`}))]}),V(U(.2,.05,.008),x6,{at:[0,.9,-.348],rot:[-.27,0,0],surf:`metal`})])],lamp:()=>[H([V(J([[0,0],[.2,0],[.2,.06],[.15,.09],[.16,.2],[.11,.3],[.085,.42],[.1,.46],[.07,.5],[0,.5]],24,!1),3489855,{}),V(xb(.055,2.05),3489855,{at:[0,1.5,0]}),...[1,2.3].map(e=>V(J([[0,-.05],[.055,-.05],[.085,0],[.055,.05],[0,.05]],18),3489855,{at:[0,e,0]})),V(W(.015,.015,.5,8),3489855,{at:[0,2.4,0],rot:[0,0,1.57]}),...$(e=>[V(G(.03),3489855,{at:[e*.25,2.4,0]}),V(q([[e*.05,2.18,0],[e*.17,2.22,0],[e*.2,2.32,0],[e*.13,2.34,0]],.011,14),3489855)]),V(J([[0,2.5],[.05,2.5],[.07,2.58],[.13,2.66],[.14,2.7],[0,2.7]],20,!1),3489855,{}),V(W(.19,.12,.42,6),0xffe6a0,{at:[0,2.91,0]}),...Q(6,e=>{let t=e*1.047;return V(q([[Math.sin(t)*.125,2.7,Math.cos(t)*.125],[Math.sin(t)*.197,3.12,Math.cos(t)*.197]],.013,2,!1,6),3489855)}),V(J([[0,3.42],[.03,3.4],[.06,3.33],[.1,3.3],[.25,3.15],[.26,3.11],[0,3.11]],24,!1),3489855,{}),V(J([[0,0],[.025,0],[.04,.05],[.012,.09],[0,.15]],14),3489855,{at:[0,3.42,0]})])],fence:()=>[0,1].map(e=>H([...[-1,0,1].flatMap(t=>[V(W(.062,.075,1.02,8),gb,{at:[t,.49,0],rot:[t*.03,0,t*.045+e*.02],jitter:.014,seed:t+4+e,paint:E6(-.5,.35),surf:`wood`}),V(vy(.066,.08,8),9200706,{at:[t-t*.045*.5,1.03,0],rot:[0,0,t*.045],surf:`wood`}),...Tb(t+.06,.08,t*3+9+e)]),...[.78,.55,.3].flatMap((t,n)=>{let r=e===1&&n===1;return[V(U(r?1.3:2.24,.095,.042),9725761,{at:[r?-.46:0,t,.085],rot:[0,0,r?-.09:(n-1)*.022],jitter:.014,seed:n+3+e*5}),...[-1,0,1].filter(e=>!r||e<1).flatMap(e=>[-.02,.02].map(i=>V(G(.011),5988192,{at:[e+i,t+i*.7+(r?-e*.09-.04:e*(n-1)*.022),.109],surf:`metal`})))]}),...e?[V(U(.95,.09,.04),8806460,{at:[.55,.12,.16],rot:[.2,.1,-.2],jitter:.012})]:[]])),hay:()=>[H([V(W(.65,.65,1.1,14),0xe0b750,{at:[0,.62,0],rot:[1.57,0,0],jitter:.02,surf:`straw`}),...$(e=>[V(q(Q(46,t=>{let n=t*.62,r=.07+t*.0119;return[[Math.cos(n)*r,.62+Math.sin(n)*r,e*.555]]}),.03,150,!1,6),0xc79a3c,{surf:`straw`})]),...[-.36,-.12,.12,.36].map(e=>V(K(.663,.009,5,22),0xb8763a,{at:[0,.62,e],surf:`cloth`})),...Q(90,e=>{let t=e*2.4,n=(e*37%100/100-.5)*1.1,r=e%3==0,i=r?.1+e*13%50/95:.65;return V(new _c(.004,.006,.15,3),e%2?0xf0d27c:0xd1a544,{at:[Math.cos(t)*i,.62+Math.sin(t)*i,r?e%2?.56:-.56:n],rot:[e,e*1.7,t],surf:`straw`})}),V(wy([{at:[0,.04,.35],r:[.75,.04,.45]}],260,.05,8),0xd8b050,{surf:`straw`})])],barn:()=>[H([V(U(4.4,2.6,3),0xa8402f,{at:[0,1.3,0],paint:E6(-1.3,.7)}),...lb(4.45,1.48,.3),...$(e=>[V(U(.16,2.6,.16),y6,{at:[e*2.14,1.3,1.47],surf:`paint`})]),...ab(5,1.7,3.4,2.55,5982786,{infill:[4.4,1.5,0xa8402f,`siding`]}),V(U(4.4,.1,.1),y6,{at:[0,2.58,1.53],surf:`paint`}),V(U(1.84,1.98,.08),y6,{at:[0,1,1.5],surf:`paint`}),...$(e=>[...Q(5,t=>V(U(.155,1.78,.05),9122854,{at:[e*(.09+t*.165),.94,1.55],jitter:.004,seed:t+e,surf:`wood`})),...[.12,.95,1.76].map(t=>V(U(.8,.09,.04),y6,{at:[e*.42,t,1.59],surf:`paint`})),...[.53,1.36].map((t,n)=>V(U(1.07,.08,.035),y6,{at:[e*.42,t,1.585],rot:[0,0,(n?-1:1)*e*.79],surf:`paint`})),...[.3,1.6].map(t=>V(U(.42,.05,.02),Z,{at:[e*.62,t,1.615]})),V(K(.05,.012,6,12),Z,{at:[e*.09,.98,1.62]})]),V(U(.86,.86,.08),y6,{at:[0,3.18,1.66],surf:`paint`}),V(U(.7,.7,.05),2759188,{at:[0,3.18,1.69],surf:`plain`}),V(wy([{at:[0,2.95,1.74],r:[.36,.14,.1]},{at:[.05,2.78,1.78],r:[.2,.16,.06]}],600,.07,3),0xe0b750,{surf:`straw`}),V(U(.11,.13,.85),b6,{at:[0,3.82,1.85]}),V(W(.075,.075,.05,14),Z,{at:[0,3.7,2.18],rot:[0,0,1.57]}),V(q([[0,3.66,2.22],[0,3.1,2.2],[0,2.5,2.23]],.013,12),0xc9a56a,{sway:.02,surf:`straw`}),V(q([[0,2.5,2.23],[0,2.42,2.27],[0,2.36,2.22],[0,2.4,2.17]],.014,10),Z,{sway:.02}),V(W(.015,.02,.7,8),Z,{at:[0,4.6,.4]}),V(U(.6,.02,.02),Z,{at:[0,4.72,.4]}),V(vy(.05,.13,8),Z,{at:[.34,4.72,.4],rot:[0,0,-1.57]}),V(Y([[-.2,0],[.1,-.02],[.17,.12],[.26,.2],[.17,.27],[.08,.23],[.03,.12],[-.1,.12],[-.22,.28],[-.27,.16]],.02,.004),0xc8942c,{at:[0,4.92,.4],surf:`metal`}),...$(e=>rb(e*1.5,1.55,1.5,.5,.55,{bars:[2,2]})),...fb(-1.05,2.15,1.52),...Q(2,e=>V(K(.26,.022,7,20),8016435,{at:[1.55+e*.05,.62,1.68+e*.05],surf:`wood`})),...Q(4,e=>V(U(.5,.02,.022),8016435,{at:[1.6,.62,1.72],rot:[0,0,e*.785],surf:`wood`})),V(X(.72,.42,.42,.2),0xe0b750,{at:[-1.55,.21,1.86],jitter:.02,surf:`straw`}),...$(e=>[V(U(.015,.44,.44),0xb8763a,{at:[-1.55+e*.18,.21,1.86],surf:`cloth`})])])],umbrella:()=>[0xe2574c,4166568].map((e,t)=>H([V(W(.032,.036,2.3,10),0xf2ead8,{at:[0,1.13,0],surf:`paint`}),V(J([[0,0],[.03,0],[.05,.04],[.02,.1],[0,.12]],14),e,{at:[0,2.5,0],surf:`paint`}),V(W(.05,.05,.07,12),0xd9d2c2,{at:[0,1.75,0],surf:`metal`}),...Q(8,t=>{let n=t*Math.PI/4,r=t%2?e:0xfdf3df;return[V(r8(n),r,{at:[0,2.2,0],surf:`cloth`,sway:.008}),V(i8(r8(n)),r,{at:[0,2.19,0],surf:`cloth`,sway:.008}),V(q([[0,1.76,0],[Math.sin(n)*.62,2.16,Math.cos(n)*.62]],.009,2,!1,5),0xd9d2c2,{surf:`metal`}),V(q([[0,2.44,0],[Math.sin(n)*.62,2.17,Math.cos(n)*.62],[Math.sin(n)*1.22,1.93,Math.cos(n)*1.22]],.008,6,!1,5),0xd9d2c2,{surf:`metal`})]}),V(J([[.3,0],[.18,.09],[.06,.14],[0,.14]],20),0xe2c890,{at:[0,-.02,0],jitter:.02,surf:`plaster`}),...Q(9,t=>V(t2(new Tu(.75,.168,14,3),e=>{e.z=Math.sin(e.x*9+t*.7)*.012+Math.sin(t*.8+e.y*5)*.012}),t%2?0xfdf3df:e,{at:[1.3,.055,-.47+t*.167],rot:[-1.57,0,0],surf:`cloth`})),...Q(14,e=>V(W(.006,.006,.07,5),0xfdf3df,{at:[.96+e*.052,.05,.98],rot:[1.57,0,0],surf:`cloth`})),V(X(.5,.12,.26,.48),t?0xf0c04a:4166568,{at:[1.3,.12,-.38],surf:`cloth`}),...t?[V(J([[0,0],[.1,0],[.14,.24],[.15,.24],[.15,.26],[.12,.26],[.1,.05],[0,.05]],22,!1),0xc8231a,{at:[.55,0,.62],surf:`paint`}),V(K(.13,.008,6,14,3.14),0xf2ead8,{at:[.55,.25,.62],rot:[.5,0,0]}),V(Y([[-.05,.08],[.05,.08],[.045,-.05],[0,-.09],[-.045,-.05]],.02,.005),0xf0c04a,{at:[.8,.07,.72],rot:[-1.2,0,.5],surf:`paint`}),V(W(.012,.012,.22,7),0xf0c04a,{at:[.74,.12,.6],rot:[-1.2,0,.5],surf:`paint`})]:[V(J([[.3,0],[.15,.03],[.14,.12],[.08,.17],[0,.18]],28),0xe8c878,{at:[1.32,.18,-.36],rot:[.12,0,.1],surf:`straw`}),V(K(.147,.016,6,18),e,{at:[1.318,.225,-.36],rot:[1.69,0,.1],scale:[1,1,1.6],surf:`cloth`})]])),boat:()=>[H(o8()).rotateZ(.07)],reeds:()=>[H(Array.from({length:26},(e,t)=>V(vy(.017,.75+t*7%10*.06,3),t%2?0xa39a56:8357958,{at:[Math.sin(t*2.4)*.035*Math.sqrt(t)*2,.45,Math.cos(t*2.4)*.06*Math.sqrt(t)],rot:[Math.cos(t*2.4)*.16,0,-Math.sin(t*2.4)*.22],sway:.06,surf:`leaf`})).concat(Q(6,e=>{let t=Math.sin(e*2.1)*.26,n=Math.cos(e*2.1)*.2,r=.85+e%3*.16;return[V(W(.008,.011,r,5),9210442,{at:[t,r/2,n],sway:.05,surf:`leaf`}),V(new _c(.03,.03,.17,9),7029542,{at:[t,r,n],sway:.06,surf:`cloth`}),V(G(.03),7029542,{at:[t,r+.085,n],sway:.06,surf:`cloth`}),V(W(.004,.006,.14,5),0xb8a870,{at:[t,r+.16,n],sway:.06,surf:`leaf`})]})))],ruinhouse:()=>[H([...hb(mb(3.2,.32,e=>1.75+Math.sin(e*3.1)*.35-Math.max(0,e)*.35,vb,2),0,0,-1),...hb(mb(2,.32,e=>2.45-Math.max(0,e+.4)*.85,0xa9a294,5,`z`),-1.45,0,.05),...hb(mb(2,.32,e=>1.25-Math.max(0,e)*.6,0xa9a294,7,`z`),1.45,0,.05),...hb(mb(.95,.32,e=>1.6-Math.max(0,e)*.7,vb,9),-1.08,0,1.05),...hb(mb(.85,.32,e=>.85+e*.4,vb,11),1.12,0,1.05),V(X(1.15,.2,.3,.15),yb,{at:[.22,.32,1.12],rot:[0,.2,.32],jitter:.015}),V(U(.14,.14,2.9),_b,{at:[-.6,1.95,0],rot:[.33,0,0],jitter:.015}),V(U(2.7,.14,.14),_b,{at:[0,1.6,.4],rot:[0,0,-.35],jitter:.015}),V(U(.12,1.9,.12),_b,{at:[.75,.86,-.4],rot:[.2,0,.42],jitter:.012}),...Q(4,e=>V(U(.15,1.35,.04),7166533,{at:[-.3+e*.155,.62,.7+e*.01],rot:[-.3,.1,.08],jitter:.006,seed:e})),...Q(9,e=>V(xy(.1+e*7%5*.028,e+1,2),vb,{at:[-.4+e*.23,.05,1.42+e*5%4*.1]})),...nb([[-1.35,1.5,.22,.45],[-1.2,1,.25,.4],[-1.38,.5,.16,.4]],1.24,620,6),...Tb(.6,1.5,4),...Tb(-.6,1.38,6),...Tb(1.65,1.35,8),V(wy([{at:[.2,.05,.3],r:[1.1,.07,.6]}],700,.08,12),6586428,{surf:`leaf`})])],well:()=>[H([V(W(.6,.62,.74,14),6117455,{at:[0,.37,0]}),...Q(4,e=>Q(13,t=>{let n=(t+e%2*.5)/13*6.283,r=t+e*13;return V(X(.325,.185,.17,.25,2),vb,{at:[Math.sin(n)*.64,.1+e*.19,Math.cos(n)*.64],rot:[0,n,0],jitter:.016,seed:r+1,paint:(e,t)=>{t.multiplyScalar(.84+r*11%7*.05)}})})),...Q(11,e=>{let t=e/11*6.283;return V(X(.4,.1,.27,.25,2),yb,{at:[Math.sin(t)*.63,.84,Math.cos(t)*.63],rot:[0,t,0],jitter:.012,seed:e})}),V(W(.52,.52,.04,14),1452077,{at:[0,.79,0],surf:`gloss`}),...$(e=>[V(U(.11,1.75,.11),gb,{at:[e*.66,1.62,0],jitter:.008}),V(U(.07,.5,.07),gb,{at:[e*.52,2.2,0],rot:[0,0,e*.75]}),V(W(.022,.022,.16,8),Z,{at:[e*.7,1.8,0],rot:[0,0,1.57]})]),...hb(ab(1.95,.62,1.3,2.38,0xb4553a,{trim:b6,rows:5,gutter:!1}),0,0,0),V(W(.075,.075,1.2,10),_b,{at:[0,1.8,0],rot:[0,0,1.57]}),...Q(8,e=>V(K(.082,.014,6,10),0xc9a56a,{at:[-.12+e*.028,1.8,0],rot:[0,1.57,0],surf:`straw`})),V(q([[.72,1.8,0],[.82,1.8,0],[.83,1.62,.06],[.94,1.6,.06]],.017,16),Z),V(W(.028,.028,.14,8),gb,{at:[.95,1.6,.06],rot:[0,0,1.57]}),V(q([[.05,1.74,.07],[.05,1.45,.08],[.05,1.28,.08]],.011,8),0xc9a56a,{surf:`straw`}),V(J([[0,0],[.11,0],[.14,.22],[.12,.22],[.1,.04],[0,.04]],20,!1),9198136,{at:[.05,.98,.08],surf:`wood`}),...[.04,.17].map(e=>V(K(.118+e*.12,.009,5,14),Z,{at:[.05,.98+e,.08],rot:[1.57,0,0]})),V(K(.12,.008,5,12,3.14),Z,{at:[.05,1.18,.08]}),...nb([[-.45,.4,.2,.35],[-.6,.15,.2,.14]],.62,260,3),...Tb(.7,.42,2),...Tb(-.75,.35,5),...eb(.35,.05,.82,.3,3)])],column:()=>[H([...a8(),V(xb(.34,2.8),0xe0d7c0,{at:[0,1.72,0]}),V(K(.33,.035,8,16),yb,{at:[0,3.05,0],rot:[1.57,0,0]}),V(J([[0,0],[.34,0],[.44,.13],[0,.13]],26,!1),yb,{at:[0,3.08,0]}),...$(e=>$(t=>[V(K(.07,.045,8,12),yb,{at:[e*.36,3.12,t*.36]}),V(W(.06,.06,.09,10),yb,{at:[e*.36,3.12,t*.36],rot:[1.57,0,0]})])),V(X(.92,.16,.92,.18),yb,{at:[0,3.29,0],jitter:.008}),...nb([[-.12,.5,.22,.5],[.05,1.1,.16,.45],[.14,1.7,.12,.3]],.33,420,2),...Tb(.55,.42,3)]),H([...a8(),V(t2(xb(.34,1.5),e=>{e.y>.7&&(e.y+=Math.sin(e.x*9)*.13+Math.sin(e.z*7)*.1)}),0xe0d7c0,{at:[0,1,0],jitter:.008}),V(xb(.33,1.3),0xd2c8b0,{at:[1.2,.33,.3],rot:[0,.5,1.57],jitter:.01}),V(xb(.33,.5),0xd2c8b0,{at:[-.95,.28,.5],rot:[.3,.9,1.45],jitter:.02}),V(X(.8,.18,.8,.2),yb,{at:[2.1,.2,.5],rot:[.3,.4,.35],jitter:.02}),...Q(6,e=>V(xy(.07+e%3*.03,e+1,2),yb,{at:[.5-e*.24,.03,.62+e%2*.13]})),...Tb(.6,.75,1),...Tb(-.5,.65,4)])],statue:()=>[H([V(X(.98,.14,.98,.2),vb,{at:[0,.07,0],jitter:.008}),V(U(.86,.08,.86),vb,{at:[0,.17,0]}),V(U(.74,.54,.74),vb,{at:[0,.47,0]}),V(U(.82,.05,.82),vb,{at:[0,.75,0]}),V(X(.92,.1,.92,.25),vb,{at:[0,.82,0]}),V(U(.46,.27,.02),9202228,{at:[0,.47,.378],surf:`metal`}),...Q(3,e=>V(U(.32-e*.05,.018,.008),0xd9b75c,{at:[0,.54-e*.065,.392],surf:`metal`})),V(t2(J([[0,0],[.37,0],[.34,.12],[.27,.5],[.22,.85],[.235,1.05],[.265,1.25],[.2,1.4],[.085,1.46],[.075,1.56],[0,1.56]],110),e=>{let t=Math.atan2(e.z,e.x),n=1+.075*Math.sin(t*13+Math.sin(e.y*3)*.8)*Math.max(0,1-e.y/1.15)+.02*Math.sin(t*5+e.y*9);e.x*=n,e.z*=n}),yb,{at:[0,.86,0],scale:[1,1,.8]}),...Q(5,e=>V(q([[-.24,2.18-e*.05,.04],[-.1,2-e*.075,.2],[.1,1.86-e*.085,.2],[.23,1.8-e*.075,.04]],.026,18,!1,7),yb,{surf:`stone`})),V(Ey([[-.22,2.16,-.02],[-.33,1.95,.02],[-.33,1.5,.05],[-.36,1.15,.05]],.24,.03,[0,0,1],18),yb,{surf:`stone`}),V(K(.225,.022,7,18),vb,{at:[0,1.74,0],rot:[1.57,0,0],scale:[1,.8,1]}),V(G(.145,16,12),yb,{at:[0,2.52,.03],scale:[.88,1.14,.95]}),V(vy(.024,.07,8),yb,{at:[0,2.51,.17],rot:[-.25,0,0]}),...$(e=>[V(G(.02),vb,{at:[e*.048,2.55,.148],scale:[1.3,.6,.7]}),V(q([[e*.02,2.58,.158],[e*.05,2.59,.153],[e*.085,2.575,.13]],.007,6,!1,5),yb)]),V(K(.026,.008,5,8,3.14),vb,{at:[0,2.452,.16],rot:[0,0,3.14]}),...Q(16,e=>{let t=e*.393;return V(G(.055),vb,{at:[Math.sin(t)*.115,2.6-(Math.cos(t)<0?.07:0)+e%2*.03,0-Math.cos(t+3.14)*.1-.02]})}),V(G(.135),vb,{at:[0,2.58,-.03]}),V(G(.075),vb,{at:[0,2.56,-.17]}),...Q(12,e=>V(G(.035),yb,{at:[Math.cos(e*.28+.03)*.145,2.61+Math.sin(e*.28)*.03,Math.sin(e*.28)*.15],scale:[.5,1,.8],rot:[0,0,e%2?.6:-.6]})),V(q([[.25,2.16,.02],[.34,1.95,.02],[.33,1.74,.12],[.22,1.66,.24]],.056,18,!1,10),yb,{surf:`stone`}),V(G(.058),yb,{at:[.2,1.65,.26]}),V(q([[-.25,2.14,.04],[-.34,1.92,.08],[-.24,1.75,.24],[-.06,1.8,.29]],.056,18,!1,10),yb,{surf:`stone`}),V(G(.055),yb,{at:[-.04,1.81,.29]}),V(J([[0,0],[.07,0],[.05,.03],[.13,.17],[.12,.27],[.05,.33],[.05,.37],[.08,.4],[0,.39]],22),vb,{at:[.25,1.62,.27],rot:[.15,0,-.3]}),...Tb(.55,.45,2),...Tb(-.5,.5,6)])],hedge:()=>[H([V(U(2.3,.94,.68),3101225,{at:[0,.48,0],surf:`leaf`}),V(wy(Array.from({length:36},(e,t)=>({at:[-1.1+t%12*.2,.2+Math.floor(t/12)*.32,0],r:[.18,.2,.42]})),2600,.09,5),5209402,{surf:`leaf`}),...[-1,1].flatMap(e=>bb([{at:[e,1.15,0],r:[.42,.42,.42]}],3826993,6261826,500,.09,6+e,0))])],manor:()=>[H([V(U(9,4.2,3),0xd9c7a5,{at:[0,2.1,0],surf:`plaster`,paint:E6(-2.1,.7)}),V(U(2.6,5,3.6),0xe4d5b7,{at:[0,2.5,0],surf:`plaster`,paint:E6(-2.5,.7)}),...lb(9.1,1.5,.4),...[-4.5,4.5].flatMap(e=>cb(e,1.52,.4,4.05,0xf0e6cf)),...[-1.3,1.3].flatMap(e=>cb(e,1.82,.4,4.9,0xf0e6cf)),...$(e=>[V(U(3.3,.12,.14),0xf0e6cf,{at:[e*2.95,2.08,1.54],surf:`stone`}),V(U(3.4,.16,.3),0xf0e6cf,{at:[e*2.95,4.14,1.58],surf:`stone`}),...Q(11,t=>V(U(.12,.13,.16),0xf0e6cf,{at:[e*(1.45+t*.3),4,1.58],surf:`stone`})),V(Y([[-1.72,0],[1.75,0],[1.2,1.15],[-1.72,1.15]],2.8,.02),6186864,{at:[e*2.95,4.22,0],rot:[0,e>0?0:3.1416,0],surf:`roof`}),V(U(3,.07,.12),5858410,{at:[e*2.7,5.39,1.35],surf:`metal`})]),...[-3.7,-2.2,2.2,3.7].flatMap(e=>[...rb(e,1.2,1.53,.66,1,{frame:0xf4ecd8,bars:[2,3],glass:5006965,curtain:0xa98f86}),...rb(e,3.05,1.53,.62,.95,{frame:0xf4ecd8,bars:[2,3],glass:5006965,shutters:5992288,hood:!1})]),...$(e=>[...rb(e*2.95,4.72,1.42,.42,.5,{frame:0xf4ecd8,glass:5006965,hood:!1}),V(n2(.78,.3,.6),0xf0e6cf,{at:[e*2.95,5.03,1.22],surf:`stone`})]),...ab(3.3,1.35,4,4.96,6186864,{trim:0xf4ecd8,gutter:!1,infill:[2.7,1.1,0xe4d5b7,`plaster`]}),V(K(.28,.055,8,20),0xf0e6cf,{at:[0,5.4,1.97],surf:`stone`}),V(W(.26,.26,.05,16),0xf4eedd,{at:[0,5.4,1.96],rot:[1.57,0,0],surf:`plain`}),V(U(.025,.2,.02),Z,{at:[.02,5.47,2],rot:[0,0,-.2]}),V(U(.025,.14,.02),Z,{at:[-.05,5.37,2],rot:[0,0,1.9]}),...[-.75,0,.75].flatMap(e=>rb(e,3.5,1.83,.44,1.05,{frame:0xf4ecd8,bars:[2,3],glass:5006965,curtain:0xa98f86,hood:e===0})),...Q(3,e=>V(U(2.5-e*.18,.13,.3),yb,{at:[0,.07+e*.12,3-e*.26]})),V(U(2.3,.4,.85),yb,{at:[0,.2,2.15]}),...[-.95,.95].flatMap(e=>[V(xb(.115,1.85),0xf0e6cf,{at:[e,1.38,2.4],surf:`stone`}),V(U(.32,.08,.32),0xf0e6cf,{at:[e,.44,2.4],surf:`stone`}),V(U(.34,.09,.34),0xf0e6cf,{at:[e,2.33,2.4],surf:`stone`})]),V(U(2.4,.18,.95),0xf0e6cf,{at:[0,2.46,2.2],surf:`stone`}),...Q(13,e=>V(J([[.03,0],[.05,.08],[.025,.16],[.05,.27],[.03,.34]],10),0xf0e6cf,{at:[-1.08+e*.18,2.55,2.58],surf:`stone`})),V(U(2.4,.07,.14),0xf0e6cf,{at:[0,2.92,2.58],surf:`stone`}),...ib(0,1.85,7028522,{w:.95,h:1.65,y:.38,frame:0xf4ecd8}),V(pb(.52,.42,.1),0xf0e6cf,{at:[0,2.16,1.84],scale:[1,.35,1],surf:`stone`}),...$(e=>fb(e*.78,1.5,1.83)),...sb(-3.4,5.1,-.4,1.15,.55),...sb(3.4,5.1,-.4,1.15,.55),...nb([[4.1,.8,.35,.8],[4.2,1.9,.28,.6],[4.25,2.8,.22,.6],[3.2,.35,.6,.25]],1.6,1500,4),...$(e=>[V(G(.34),3826993,{at:[e*1.7,.36,2],jitter:.05,surf:`leaf`}),V(wy([{at:[e*1.7,.36,2],r:[.38,.38,.38]}],500,.07,3+e),6261826,{surf:`leaf`})]),...$(e=>Q(5,t=>V(wy([{at:[e*(2.2+t*.5),.18,1.85],r:[.3,.2,.2]}],160,.08,t+20),t%2?5209402:4483375,{surf:`leaf`})))])],tent:()=>[H([V(n2(2.36,1.55,2.2),5061936,{surf:`cloth`}),V(Ey([[-1.38,0,0],[-1,.44,0],[-.5,1.03,0],[-.06,1.68,0],[0,1.73,0],[.06,1.68,0],[.5,1.03,0],[1,.44,0],[1.38,0,0]],2.42,.03,[0,0,1],46),0xe4cf9f,{surf:`cloth`,sway:.006}),...[-.6,.6].map(e=>V(Ey([[-1,.465,e],[-.5,1.055,e],[-.05,1.71,e],[0,1.755,e],[.05,1.71,e],[.5,1.055,e],[1,.465,e]],.05,.012,[0,0,1],30),0xc9ae78,{surf:`cloth`,sway:.006})),V(X(.42,.3,.02,.4),0xb8763a,{at:[.86,.66,.2],rot:[0,1.57,0],surf:`cloth`}),...$(e=>[V(Y([[e*1.3,0],[e*.72,0],[e*.42,.62],[e*.05,1.62],[0,1.68]],.025,.006),0xe4cf9f,{at:[0,0,1.19],surf:`cloth`}),V(q([[e*.72,.02,1.23],[e*.6,.35,1.29],[e*.42,.62,1.27],[e*.2,1.15,1.25],[e*.04,1.62,1.22]],.05,22,!1,8),0xd6bd88,{surf:`cloth`}),V(K(.055,.014,6,12),0xc8231a,{at:[e*.44,.6,1.27],rot:[1.3,0,0],surf:`cloth`})]),V(W(.035,.04,1.95,9),gb,{at:[0,.95,1.3]}),V(W(.028,.028,2.75,8),gb,{at:[0,1.76,0],rot:[1.57,0,0]}),V(G(.045),x6,{at:[0,1.95,1.3],surf:`metal`}),...$(e=>[-1,0,1].flatMap(t=>[V(q([[e*.72,.8,t],[e*1.75,.04,t*1.1]],.009,2,!1,5),0xf0e2c4,{surf:`cloth`}),V(vy(.025,.2,6),gb,{at:[e*1.76,.05,t*1.1],rot:[0,0,e*.5+3.14]})])),V(q([[0,1.9,1.3],[.1,.03,2.25]],.009,2,!1,5),0xf0e2c4,{surf:`cloth`}),...Q(3,e=>V(W(.1-e*.03,.1-e*.03,.72+e*.012,12),e%2?3753551:6257290,{at:[-.4,.11,1.55],rot:[0,.2,1.57],surf:`cloth`})),V(J([[0,0],[.09,0],[.09,.04],[.06,.05],[.06,.2],[.09,.21],[.03,.29],[0,.29]],16,!1),0xc8231a,{at:[.55,0,1.6],surf:`paint`}),V(W(.062,.062,.13,12),v6,{at:[.55,.12,1.6]}),V(K(.075,.007,5,12,3.14),Z,{at:[.55,.26,1.6]}),...db(1.05,.17,1.62,.4,.32,.34,.25)])],minecart:()=>[H([...$(e=>[V(Y([[-.62,0],[.62,0],[.82,.72],[-.82,.72]],.05,.01),5660515,{at:[0,.42,e*.5],rot:[e*.13,0,0],surf:`metal`}),V(U(.05,.75,1.02),5660515,{at:[e*.72,.78,0],rot:[0,0,-e*.27],surf:`metal`}),V(U(1.76,.07,.09),8014388,{at:[0,1.14,e*.56],surf:`metal`}),V(U(.09,.07,1.2),8014388,{at:[e*.84,1.14,0],surf:`metal`}),...[-.34,.34].map(t=>V(U(.08,.74,.03),4541776,{at:[t,.78,e*.545],rot:[e*.13,0,0],surf:`metal`})),...Q(9,t=>V(G(.02),9081494,{at:[-.66+t*.165,1.06,e*.6],surf:`metal`})),...Q(7,t=>V(G(.018),9081494,{at:[-.5+t*.167,.5,e*.545],surf:`metal`})),V(U(1.75,.13,.1),_b,{at:[0,.36,e*.3]}),V(U(.13,.13,.72),Z,{at:[e*.9,.36,0]})]),V(U(1.3,.06,1),4541776,{at:[0,.43,0],surf:`metal`}),...$(e=>$(t=>[V(K(.165,.032,8,16),3356987,{at:[e*.42,.24,t*.42]}),V(K(.2,.014,6,16),8226185,{at:[e*.42,.24,t*.385],surf:`metal`}),...Q(3,n=>V(U(.32,.03,.03),3356987,{at:[e*.42,.24,t*.42],rot:[0,0,n*1.047+.2]})),V(W(.045,.045,.09,10),8226185,{at:[e*.42,.24,t*.44],rot:[1.57,0,0],surf:`metal`})])),...[-.42,.42].map(e=>V(W(.028,.028,.9,8),3356987,{at:[e,.24,0],rot:[1.57,0,0]})),...Q(3,e=>V(K(.05,.014,6,10),Z,{at:[1+e*.07,.33-e*.05,0],rot:[e%2?0:1.57,0,-.6]})),...Q(15,e=>V(xy(.17+e*7%5*.025,e+2,2),e%3?9076856:7629668,{at:[Math.cos(e*2.4)*.15*Math.sqrt(e),1.12+.2*(1-e/15),Math.sin(e*2.4)*.09*Math.sqrt(e)]})),...Q(8,e=>V(yy(.075+e%3*.03),0xf0b93a,{at:[-.5+e*.14,1.27+e%2*.06,.12+Math.sin(e*2)*.17],rot:[e,e*2,0],surf:`metal`})),V(W(.022,.026,.8,8),gb,{at:[.45,1.42,-.15],rot:[.2,0,-.7]}),V(q([[.5,1.8,-.27],[.68,1.72,-.23],[.84,1.55,-.2]],.026,10,!1,6),8226185,{surf:`metal`}),...Q(6,e=>V(U(.17,.08,1.25),_b,{at:[-1.3+e*.52,.005,0],rot:[0,(e*5%3-1)*.03,0],jitter:.01})),...$(e=>[V(U(3,.02,.1),6969936,{at:[0,.045,e*.42],surf:`metal`}),V(U(3,.05,.03),6969936,{at:[0,.07,e*.42],surf:`metal`}),V(U(3,.02,.055),0x9aa2a6,{at:[0,.1,e*.42],surf:`metal`}),...Q(6,t=>V(U(.03,.025,.03),Z,{at:[-1.3+t*.52,.06,e*.48]}))])])],obelisk:()=>[H([V(X(1.55,.18,1.55,.2),yb,{at:[0,.08,0],jitter:.012}),V(X(1.24,.2,1.24,.2),yb,{at:[0,.26,0],jitter:.01}),V(t2(new hc(1,4,1,1,10,1),e=>{let t=.848-.0955*(e.y+2);e.x*=t,e.z*=t}),0xd6b98a,{at:[0,2.35,0],surf:`stone`}),V(vy(.35,.52,4),0xf0c24a,{at:[0,4.6,0],rot:[0,.785,0],surf:`metal`}),V(W(.365,.365,.05,4),0xc8942c,{at:[0,4.35,0],rot:[0,.785,0],surf:`metal`}),...Q(9,e=>s8(e,.8+e*.385)),...$(e=>[V(q([[e*.3,.55,.415],[e*.17,4.2,.243]],.012,2,!1,5),0x9b7a50,{surf:`plain`})]),V(q([[.38,1,.3],[.27,1.22,.385],[.3,1.4,.38],[.2,1.6,.37]],.008,14,!1,4),7033398,{surf:`plain`}),...Q(5,e=>V(xy(.09+e%3*.03,e+3,2),0xd6b98a,{at:[.95-e*.42,.03,.88+e%2*.12]})),V(J([[.62,0],[.4,.08],[.15,.16],[0,.18]],24),0xd9b987,{at:[-.72,-.02,.55],jitter:.03,surf:`plaster`})])]},l8=0xf0b93a,u8=(e,t,n,r,i)=>{let a=r/8;return[...Q(8,o=>{let s=e-r/2+(o+.5)*a,c=o%2?y6:i,l=new gl;return l.moveTo(-a/2,0),l.lineTo(a/2,0),l.lineTo(a/2,-.09),l.bezierCurveTo(a/2,-.21,-a/2,-.21,-a/2,-.09),[V(Ey([[s,t+.21,n-.42],[s,t+.07,n-.08],[s,t-.16,n+.37]],a,.018,[1,0,0],10),c,{surf:`cloth`}),V(Y(l,.016,.004),c,{at:[s,t-.16,n+.375],surf:`cloth`,sway:.003})]}),...$(i=>[V(q([[e+i*r*.48,t-.42,n-.42],[e+i*r*.48,t-.2,n],[e+i*r*.48,t-.15,n+.36]],.014,14),Z)]),V(W(.02,.02,r,8),Z,{at:[e,t-.155,n+.36],rot:[0,0,1.57]}),V(U(r+.1,.07,.1),y6,{at:[e,t+.24,n-.42]})]},d8={shop:()=>[V(U(4,2.7,2.8),5147270,{at:[0,1.35,0],paint:E6(-1.35,.5)}),...lb(4.05,1.38,.2),...$(e=>[V(U(.16,2.6,.16),y6,{at:[e*1.95,1.35,1.37]})]),V(U(4.3,.12,3.1),y6,{at:[0,2.72,0]}),V(U(4.42,.09,3.2),y6,{at:[0,2.86,0]}),...Q(13,e=>V(U(.09,.16,.12),y6,{at:[-1.98+e*.33,2.58,1.5]})),V(U(4.1,.1,2.8),5858410,{at:[0,2.93,-.05],surf:`metal`}),V(U(4.05,.86,.16),3894635,{at:[0,3.33,1.38]}),V(U(4.2,.09,.26),y6,{at:[0,3.79,1.38]}),V(Y(f8(1.5,.34),.16,.02),3894635,{at:[0,3.82,1.38],surf:`paint`}),V(Y(f8(1.62,.4),.1,.02),y6,{at:[0,3.82,1.36]}),...$(e=>[V(U(.18,1,.24),y6,{at:[e*1.98,3.36,1.38]}),V(G(.1),l8,{at:[e*1.98,3.95,1.38]})]),V(U(3.3,.62,.05),0xf0e2c4,{at:[0,3.32,1.475]}),V(U(3.2,.52,.05),2575177,{at:[0,3.32,1.485],surf:`paint`}),V(K(.17,.035,10,20),l8,{at:[-.36,3.24,1.55]}),V(K(.09,.018,8,16),l8,{at:[-.36,3.24,1.55]}),V(q([[-.36,3.24,1.56],[.1,3.4,1.56],[.3,3.5,1.56]],.02,12),l8,{surf:`metal`}),V(X(.16,.1,.06),l8,{at:[.1,3.42,1.57],rot:[0,0,.35]}),...$(e=>[V(Y([[-.09,.1],[.09,.1],[.08,-.04],[0,-.15],[-.08,-.04]],.03,.006),l8,{at:[e*1.12,3.2,1.55],rot:[0,0,e*.6]}),V(W(.016,.016,.42,8),l8,{at:[e*1.24-e*.28,3.4,1.55],rot:[0,0,e*.6+0]})]),...ib(1.1,1.42,0xb8412f,{light:!0}),...rb(-.75,1.22,1.42,1.9,1.02,{bars:[4,1],hood:!1}),...u8(-.62,2.12,1.86,2.55,0xc8513d),V(U(2.2,.34,.1),3894635,{at:[-.75,.42,1.44],surf:`paint`}),...Q(4,e=>V(X(.44,.22,.04,.25),5147270,{at:[-1.53+e*.52,.42,1.49],surf:`paint`})),V(U(1.8,.05,.12),0x9b6a3e,{at:[-.75,.78,1.5]}),V(J([[0,0],[.08,0],[.09,.05],[.06,.09],[.06,.2],[.09,.22],[0,.29]],14),0xb8372a,{at:[-1.5,.8,1.5],surf:`paint`}),V(K(.12,.022,8,14),4158353,{at:[-1.13,.95,1.5],surf:`paint`}),V(X(.24,.3,.1),9071170,{at:[-.62,.95,1.5],surf:`cloth`}),V(W(.13,.13,.04,14),0xc79a3c,{at:[-.1,.83,1.5],surf:`straw`}),V(G(.09),0xc79a3c,{at:[-.1,.88,1.5],scale:[1,.9,.8],surf:`straw`}),...fb(1.78,1.85,1.45),...db(1.7,.21,1.86,.48,.4,.42,.12),...db(1.66,.56,1.84,.36,.28,.34,-.2,0xa57545),...ub(-1.72,1.86,.21,.52),...[[-1.8,.1,0x9b6a3e],[-1.72,-.05,0xb8412f],[-1.63,-.22,0x9b6a3e]].flatMap(([e,t,n],r)=>[V(W(.02,.022,1,8),n,{at:[e-t*.35,.82,1.84+r*.03],rot:[0,0,t],surf:`wood`}),r===1?V(Y([[-.08,.1],[.08,.1],[.08,-.05],[0,-.13],[-.08,-.05]],.025,.006),8359059,{at:[e-t,1.36,1.87],rot:[0,0,3.14+t]}):V(q([[e-t-.05,1.31,1.86],[e-t-.05,1.4,1.86],[e-t+.05,1.4,1.86],[e-t+.05,1.31,1.86]],.014,14),8359059)]),V(U(.6,.02,.34),8019002,{at:[1.1,.02,1.98],surf:`straw`}),...ob(-1.98,1.48,2.6)],pawn:()=>[V(U(3,3.4,2.6),0xb77b4b,{at:[0,1.7,0],paint:E6(-1.7,.5)}),...lb(3.05,1.28,.26),...cb(-1.5,1.32,.25,3.3,0xd2c8b0),...cb(1.5,1.32,.25,3.3,0xd2c8b0),V(U(3.12,.1,2.72),0xd2c8b0,{at:[0,1.93,0]}),V(U(3.08,.05,2.68),0xd2c8b0,{at:[0,2,0]}),...ab(3.6,1.5,3,3.37,6111032,{infill:[2.95,1.23,0xb77b4b,`brick`]}),V(K(.2,.05,8,18),0xd2c8b0,{at:[0,3.92,1.48]}),V(W(.18,.18,.05,14),v6,{at:[0,3.92,1.47],rot:[1.57,0,0]}),...$(e=>[V(U(e>0?.36:.02,e>0?.02:.36,.03),y6,{at:[0,3.92,1.5]})]),...ib(-.75,1.32,4020810,{light:!0}),...rb(.62,1.05,1.32,1.1,.85,{bars:[3,2],hood:!1}),...rb(-.7,2.62,1.32,.52,.72,{shutters:4020810,curtain:0xc9d4c0,box:b6}),...rb(.7,2.62,1.32,.52,.72,{shutters:4020810,curtain:0xc9d4c0,box:b6}),...Q(6,e=>V(W(.011,.011,.86,6),Z,{at:[.16+e*.184,1.05,1.41]})),V(W(.075,.08,.03,14),x6,{at:[.3,.72,1.39],surf:`metal`}),V(J([[0,0],[.07,0],[.02,.05],[.02,.12],[.075,.2],[.07,.29],[.06,.21],[0,.14]],16),l8,{at:[.5,.63,1.38]}),V(K(.1,.02,8,16),l8,{at:[.82,.76,1.38]}),V(U(.17,.27,.05),8212268,{at:[1.02,.77,1.38]}),V(W(.055,.055,.02,12),0xf4ecd8,{at:[1.02,.83,1.41],rot:[1.57,0,0],surf:`plain`}),V(q([[1.4,2.32,1.42],[1.42,2.8,1.46],[1.75,2.92,1.52],[2.1,2.86,1.55],[2.14,2.78,1.55],[2.06,2.76,1.55]],.025,34,!1,9),Z),V(q([[1.42,2.4,1.44],[1.62,2.52,1.5],[1.76,2.72,1.52],[1.75,2.9,1.52]],.018,20),Z),...[[-.22,0],[.22,0],[0,-.33]].flatMap(([e,t])=>[V(G(.155,16,12),l8,{at:[1.75+e,2.52+t,1.54]}),V(W(.03,.045,.05,10),l8,{at:[1.75+e,2.68+t,1.54]}),V(W(.008,.008,.24-t,6),Z,{at:[1.75+e,2.8+t/2,1.54]})]),...fb(-1.24,1.55,1.4),...sb(.85,3.7,-.7,1.25),...ob(-1.58,1.4,3.3),...tb(-1.35,1.72,.17,.28,3),...$(e=>[V(U(.44,.62,.03),8212268,{at:[1.68,.31,1.75+e*.09],rot:[-e*.24,0,0]})]),V(U(.35,.44,.02),2831153,{at:[1.68,.33,1.863],rot:[-.24,0,0],surf:`plain`}),...Q(3,e=>V(U(.22-e*.04,.02,.01),0xf0e2c4,{at:[1.68,.44-e*.09,1.852+e*.022],rot:[-.24,0,0],surf:`plain`}))],auction:()=>[V(U(4.4,3.2,3),0x9b4a3f,{at:[0,1.6,0],paint:E6(-1.6,.5)}),...lb(4.45,1.48,.3,0xc9c0ab),...cb(-2.2,1.52,.3,3,0xe0d7c0),...cb(2.2,1.52,.3,3,0xe0d7c0),V(U(4.7,.16,3.3),y6,{at:[0,3.18,0]}),...Q(22,e=>V(U(.1,.1,.1),y6,{at:[-2.2+e*.21,3.06,1.62]})),V(U(4.82,.1,3.42),y6,{at:[0,3.31,0]}),V(Y([[-2.15,0],[2.15,0],[1.75,.95],[-1.75,.95]],2.6,.02),5661035,{at:[0,3.36,-.1]}),V(U(3.6,.08,2.5),5858410,{at:[0,4.33,-.1]}),...Q(17,e=>V(vy(.03,.16,6),Z,{at:[-1.68+e*.21,4.44,1.1]})),V(U(3.5,.03,.03),Z,{at:[0,4.4,1.1]}),...$(e=>[...rb(e*1.18,3.82,1.3,.4,.45,{hood:!1}),V(n2(.72,.28,.5),y6,{at:[e*1.18,4.1,1.14]})]),...$(e=>[V(U(.24,.42,.24),y6,{at:[e*2.24,3.56,1.52]}),V(J([[0,0],[.09,0],[.05,.05],[.12,.13],[.12,.2],[.04,.29],[0,.31]],18),y6,{at:[e*2.24,3.77,1.52]})]),...[-1.72,-.68,.68,1.72].flatMap(e=>[V(xb(.135,2.35),y6,{at:[e,1.52,1.86]}),V(U(.38,.09,.38),y6,{at:[e,.24,1.86]}),V(K(.145,.035,8,14),y6,{at:[e,.32,1.86],rot:[1.57,0,0]}),V(W(.17,.13,.09,12),y6,{at:[e,2.7,1.86]}),V(U(.36,.07,.36),y6,{at:[e,2.77,1.86]})]),V(U(4.5,.2,1.05),0xe0d7c0,{at:[0,.1,1.85]}),V(U(4.4,.24,.75),y6,{at:[0,2.92,1.82]}),V(U(4.55,.07,.87),y6,{at:[0,3.05,1.84]}),V(U(2,.1,.4),0xc9c0ab,{at:[0,.05,2.5]}),...ib(0,1.55,4860962,{w:.98,h:1.75,y:.17}),V(pb(.62,.5,.14),y6,{at:[0,2.12,1.55]}),V(W(.5,.5,.05,16),v6,{at:[0,2.12,1.53],rot:[1.57,0,0]}),...[-.6,0,.6].map(e=>V(U(.03,.5,.05),y6,{at:[Math.sin(e)*.25,2.12+Math.cos(e)*.25,1.57],rot:[0,0,-e]})),...$(e=>[...rb(e*1.2,1.5,1.52,.62,1.1,{bars:[2,3],curtain:9187114}),...fb(e*.68,1.75,1.55)]),V(W(1,1,.06,24),2572359,{at:[0,3.72,1.42],rot:[1.57,0,0],scale:[.45,1,.31],surf:`paint`}),V(K(1,.05,6,22),l8,{at:[0,3.72,1.45],scale:[.45,.31,.6]}),V(J([[0,-.2],[.1,-.2],[.12,-.16],[.085,-.12],[.085,.12],[.12,.16],[.1,.2],[0,.2]],20,!1),8212268,{at:[-.09,3.8,1.55],rot:[0,0,1.1]}),V(W(.024,.032,.5,9),8212268,{at:[.12,3.62,1.55],rot:[0,0,-.47+1.3]}),...$(e=>[V(K(.088,.01,6,14),l8,{at:[-.09-e*.07*Math.sin(1.1),3.8+e*.07*Math.cos(1.1),1.55],rot:[1.57,0,0],scale:1}).translate(0,0,0)]),...$(e=>[V(Ey([[e*1.2,2.86,2.23],[e*1.2,2.4,2.25],[e*1.2,1.95,2.24]],.42,.015,[1,0,0],12),9187114,{surf:`cloth`,sway:.006}),...$(t=>[V(Ey([[e*1.2+t*.17,2.86,2.242],[e*1.2+t*.17,2.4,2.262],[e*1.2+t*.17,1.95,2.252]],.025,.01,[1,0,0],12),l8,{surf:`cloth`,sway:.006})]),V(K(.085,.014,6,16),l8,{at:[e*1.2,2.42,2.262],surf:`cloth`,sway:.006}),V(W(.015,.015,.5,8),x6,{at:[e*1.2,2.87,2.23],rot:[0,0,1.57],surf:`metal`})]),...$(e=>[V(J([[0,0],[.15,0],[.11,.06],[.17,.26],[.2,.28],[.18,.3],[0,.27]],22),0xc9c0ab,{at:[e*2,.2,2.18]}),V(G(.21),3826993,{at:[e*2,.66,2.18],jitter:.03,surf:`leaf`}),...eb(e*2,.52,2.18,.3,4+e)])],museum:()=>[V(U(5.5,.18,3.5),0xcfc4ab,{at:[0,.09,0]}),V(U(5.3,.18,3.35),0xcfc4ab,{at:[0,.27,0]}),V(U(5.1,.16,3.2),0xcfc4ab,{at:[0,.44,0]}),...Q(3,e=>V(U(2.3-e*.04,.17,.34),0xe0d6bf,{at:[0,.42-e*.165,1.72+e*.27]})),...$(e=>[V(U(.3,.5,.95),0xcfc4ab,{at:[e*1.32,.25,1.98]})]),V(U(5,2.75,2.4),0xe0d6bf,{at:[0,1.88,-.3]}),...cb(-2.5,.92,.55,3,0xf4ecd8),...cb(2.5,.92,.55,3,0xf4ecd8),...$(e=>Q(4,t=>V(U(2.62,.012,.02),0xa89c84,{at:[e*1.18,.9+t*.6,.905],surf:`plain`}))),...[-2.1,-1.22,1.22,2.1].flatMap(e=>[V(xb(.18,2.3),0xf4ecd8,{at:[e,1.86,1.25]}),V(U(.48,.1,.48),0xf4ecd8,{at:[e,.57,1.25]}),V(K(.19,.045,8,16),0xf4ecd8,{at:[e,.66,1.25],rot:[1.57,0,0]}),V(W(.24,.17,.1,12),0xf4ecd8,{at:[e,3,1.25]}),V(U(.5,.08,.44),0xf4ecd8,{at:[e,3.09,1.25]}),...$(t=>[V(K(.07,.028,8,12),0xf4ecd8,{at:[e+t*.2,3.02,1.44]})])]),V(U(5.4,.16,3.1),0xf4ecd8,{at:[0,3.2,.05]}),...Q(26,e=>V(U(.1,.1,.1),0xf4ecd8,{at:[-2.6+e*.208,3.33,1.58]})),V(U(5.6,.1,3.3),0xf4ecd8,{at:[0,3.42,.05]}),V(n2(5.2,1.02,2.9),0xd6cbb2,{at:[0,3.46,.05]}),...$(e=>[V(U(2.86,.13,3.25),0xf4ecd8,{at:[e*1.36,4,.05],rot:[0,0,-e*.386]}),V(J([[0,0],[.12,0],[.07,.06],[.14,.2],[.02,.36],[0,.36]],18),0xf4ecd8,{at:[e*2.62,3.5,1.5]})]),V(W(.3,.3,.09,16),l8,{at:[0,3.86,1.53],rot:[1.57,0,0]}),V(K(.24,.025,8,18),0xc8942c,{at:[0,3.86,1.585],surf:`metal`}),...Q(16,e=>V(vy(.032,.12,6),l8,{at:[Math.cos(e*.393)*.36,3.86+Math.sin(e*.393)*.36,1.53],rot:[0,0,e*.393-1.57]})),...$(e=>[V(X(.62,.2,.12,.45),0xf4ecd8,{at:[e*.95,3.6,1.52]}),V(G(.12),0xf4ecd8,{at:[e*.6,3.74,1.54]}),V(K(.1,.045,8,12),0xf4ecd8,{at:[e*.62,3.74,1.52]}),V(q([[e*1.2,3.62,1.54],[e*1.38,3.66,1.54],[e*1.46,3.6,1.54],[e*1.62,3.58,1.54]],.028,14),0xf4ecd8,{surf:`stone`})]),...ib(0,.95,5977638,{w:1.15,h:1.95,y:.5,frame:0xf4ecd8}),V(U(.02,1.9,.02),2759186,{at:[0,1.5,1],surf:`plain`}),...$(e=>Q(4,t=>V(G(.022),x6,{at:[e*.08,.85+t*.42,1],surf:`metal`}))),...$(e=>[...rb(e*1.7,1.85,.93,.42,1.05,{frame:0xf4ecd8,bars:[2,3]})]),V(W(.95,.98,.34,20),0xe0d6bf,{at:[0,4.35,-.4]}),...Q(12,e=>V(U(.16,.2,.06),5006965,{at:[Math.sin(e*.5236)*.95,4.36,-.4+Math.cos(e*.5236)*.95],rot:[0,e*.5236,0]})),V(K(.95,.05,8,28),0xf4ecd8,{at:[0,4.53,-.4],rot:[1.57,0,0]}),V(t2(new ed(.9,96,20,0,6.2832,0,1.57),e=>{let t=1+.028*Math.abs(Math.cos(Math.atan2(e.z,e.x)*8))**8;e.x*=t,e.z*=t,e.y*=.92}),6265743,{at:[0,4.53,-.4]}),V(J([[0,0],[.16,0],[.12,.07],[.12,.2],[.16,.22],[.02,.36],[.02,.6],[0,.62]],18,!1),l8,{at:[0,5.34,-.4]}),...$(e=>[V(Ey([[e*1.7,3.08,1.5],[e*1.7,2.5,1.52],[e*1.7,1.7,1.5]],.4,.015,[1,0,0],14),e>0?3104115:9187114,{surf:`cloth`,sway:.006,paint:(e,t)=>{e.y<1.78&&t.set(l8)}}),V(K(.1,.016,6,18),l8,{at:[e*1.7,2.5,1.53],surf:`cloth`,sway:.006}),V(W(.045,.045,.012,12),l8,{at:[e*1.7,2.5,1.53],rot:[1.57,0,0],surf:`cloth`,sway:.006}),V(J([[0,0],[.12,0],[.06,.06],[.05,.1],[.17,.24],[.19,.36],[.15,.38],[0,.34]],22),0xf4ecd8,{at:[e*1.32,.5,2.2]}),...eb(e*1.32,.9,2.2,.28,6+e)])],land:()=>[V(U(3,2.4,2.6),0xcdb489,{at:[0,1.2,0],paint:E6(-1.2,.45)}),...lb(3.06,1.29,.3),...[-1.45,0,1.45].map(e=>V(U(.15,2.4,.12),b6,{at:[e,1.2,1.32],jitter:.012})),V(U(3.05,.15,.12),b6,{at:[0,1.96,1.33],jitter:.012}),V(U(3.05,.13,.12),b6,{at:[0,2.36,1.33]}),V(U(1.4,.11,.1),b6,{at:[.72,.6,1.32]}),...$(e=>[V(U(.09,.62,.09),b6,{at:[e*.72,2.16,1.32],rot:[0,0,+e]}),V(U(.1,.62,.1),b6,{at:[.72+e*.42,.37,1.32],rot:[0,0,e*.5]})]),...Q(7,e=>V(W(.018,.018,.03,6),0xb98a52,{at:[-1.45+e%3*1.45,e<3?1.96:e<6?2.36:.6,1.4],rot:[1.57,0,0]})),...ab(3.7,1.7,3.1,2.35,5535823,{trim:b6,infill:[3,1.36,0xe6d2a8,`plaster`]}),V(U(.12,1.2,.08),b6,{at:[0,2.95,1.55]}),V(U(1.7,.11,.08),b6,{at:[0,2.95,1.56]}),...$(e=>[V(U(.09,.62,.07),b6,{at:[e*.42,2.68,1.55],rot:[0,0,e*.75]})]),...ib(-.72,1.36,5535823,{light:!0}),...$(e=>[V(q([[-.72+e*.56,1.5,1.4],[-.72+e*.56,1.62,1.6],[-.72+e*.56,1.86,1.78]],.03,10),b6,{surf:`wood`})]),...Q(4,e=>V(U(1.4,.035,.2),5535823,{at:[-.72,1.98-e*.055,1.46+e*.12],rot:[.5,0,0]})),...rb(.72,1.25,1.36,.8,.8,{curtain:0xd9c7a5,box:5535823,bars:[3,3]}),...fb(-1.3,1.6,1.42),...sb(-.8,3.1,-.6,1.2,.4),...$(e=>[V(U(.09,1.75,.09),b6,{at:[2.15+e*.6,.87,1.3]})]),V(U(1.15,.85,.07),0xa57545,{at:[2.15,1.2,1.32]}),V(U(1.02,.72,.03),0xefe4c4,{at:[2.15,1.2,1.36],surf:`plain`,paint:(e,t)=>{let n=Math.abs(e.y-Math.sin(e.x*5)*.12-.02),r=Math.hypot(e.x-.27,e.y+.14);n<.03?t.set(6267837):r<.15&&t.set(8365658)}}),V(t2(new Tu(1,.7,40,28),()=>{}),0xefe4c4,{at:[2.15,1.2,1.378],surf:`plain`,paint:(e,t)=>{let n=Math.abs(e.y-Math.sin(e.x*5)*.12-.02),r=Math.hypot(e.x-.27,e.y+.17),i=Math.hypot(e.x+.28,e.y-.2);n<.028?t.set(6267837):r<.13?t.set(8365658):Math.abs(i-.1)<.012&&t.set(0xb08a5a)}}),...[[1.9,1.3],[2.3,1.35],[2.42,1.02],[2.05,1.05]].map(([e,t])=>V(G(.022),0xc8231a,{at:[e,t,1.39],surf:`paint`})),...$(e=>[V(U(.78,.035,.36),5535823,{at:[2.15+e*.34,1.79,1.32],rot:[0,0,-e*.38]})]),V(W(.03,.045,1.9,9),0xe9ddc4,{at:[0,4.7,.6],surf:`paint`}),V(G(.065),l8,{at:[0,5.68,.6]}),V(t2(new Tu(.95,.55,26,12),e=>{e.z=Math.sin(e.x*8)*.06*(e.x+.5),e.y-=(e.x+.47)*.06}),0xc8513d,{at:[.5,5.34,.6],surf:`cloth`,sway:.03,paint:(e,t)=>{let n=Math.hypot(e.x,e.y+.03);(Math.abs(e.y+.03+e.x*.06)<.045||n<.15&&n>.1)&&t.set(y6)}}),...Q(3,e=>{let t=e*2.09+.5;return V(q([[-2,.86,1.6],[-2+Math.cos(t)*.3,0,1.6+Math.sin(t)*.3]],.02,3),0xb98a52,{surf:`wood`})}),V(W(.07,.07,.05,12),x6,{at:[-2,.89,1.6],surf:`metal`}),V(W(.045,.045,.3,12),4154480,{at:[-2,.99,1.6],rot:[0,0,1.45],surf:`paint`}),V(W(.058,.058,.05,12),x6,{at:[-1.85,1.008,1.6],rot:[0,0,1.45],surf:`metal`}),...nb([[1.36,.9,.16,.6],[1.3,1.7,.2,.4],[1.05,2.2,.35,.16]],1.42,520,9)],workshop:()=>[V(U(3.7,2.3,2.8),7569027,{at:[0,1.15,0],paint:E6(-1.15,.5)}),...lb(3.75,1.38,.2),...$(e=>[V(U(.14,2.35,.14),4871513,{at:[e*1.8,1.17,1.37],surf:`paint`})]),V(t2(new hc(4.15,.05,3.35,150,1,1),e=>{e.y+=Math.sin(e.x*26)*.035}),0x9d5437,{at:[0,2.62,0],rot:[0,0,.13],surf:`paint`,paint:(e,t)=>{t.lerp(new L(8226185),.45+.45*Math.sin(e.x*2.3+e.z))}}),V(U(4.2,.13,.07),4871513,{at:[0,2.53,1.66],rot:[0,0,.13],surf:`paint`}),V(Y([[-1.85,0],[1.85,0],[1.85,.42],[-1.85,-.02]],2.75,.01),7569027,{at:[0,2.28,0],surf:`siding`}),...Q(10,e=>V(G(.022),0xc6cdd0,{at:[-1.9+e*.42,2.44+e*.055,1.7],surf:`metal`})),V(U(1.9,1.75,.08),1843748,{at:[-.6,.87,1.4],surf:`plain`}),...Q(9,e=>V(U(1.82,.115,.07),5858410,{at:[-.6,1.7-e*.118,1.45]})),V(U(1.86,.07,.11),0xe0a63a,{at:[-.6,.66,1.46],surf:`paint`}),V(U(.24,.035,.08),Z,{at:[-.6,.72,1.52]}),V(W(.13,.13,2.05,14),4871513,{at:[-.6,1.88,1.48],rot:[0,0,1.57],surf:`paint`}),...$(e=>[V(U(.09,1.8,.14),4871513,{at:[-.6+e*.97,.9,1.44],surf:`paint`})]),V(U(1.3,.06,.1),0x9b6a3e,{at:[-.6,.42,1.44]}),V(X(.26,.15,.1),0xb8372a,{at:[-.9,.52,1.45],surf:`paint`}),V(W(.05,.05,.14,10),9226198,{at:[-.45,.52,1.45],surf:`gloss`}),...rb(1.12,1.25,1.42,.78,.72,{frame:0xd9d2c2,bars:[3,3],hood:!1}),V(e2(.46,12,.12,.5),l8,{at:[-1.1,3.05,1.6]}),...[0,1.047,2.094].map(e=>V(U(.5,.07,.08),l8,{at:[-1.1,3.05,1.6],rot:[0,0,e]})),V(W(.1,.1,.16,12),0xc8942c,{at:[-1.1,3.05,1.6],rot:[1.57,0,0],surf:`metal`}),V(e2(.27,8,.1,.32),8359059,{at:[-.42,3.24,1.6],rot:[0,0,.2]}),V(W(.05,.05,.13,10),Z,{at:[-.42,3.24,1.6],rot:[1.57,0,0]}),...[-1.1,-.42].map(e=>V(U(.05,.62,.05),Z,{at:[e,2.78,1.54]})),V(W(.15,.15,1.45,14),6050896,{at:[1.2,3.25,-.5],surf:`metal`,paint:(e,t)=>{t.lerp(new L(9194028),.4+.3*Math.sin(e.y*9))}}),...[2.95,3.6].map(e=>V(K(.155,.02,6,14),8359059,{at:[1.2,e,-.5],rot:[1.57,0,0]})),V(J([[0,.18],[.27,.02],[.27,0],[0,.05]],18,!1),6050896,{at:[1.2,4.08,-.5],surf:`metal`}),...Q(3,e=>V(U(.02,.16,.02),Z,{at:[1.2+Math.cos(e*2.09)*.14,4.02,-.5+Math.sin(e*2.09)*.14]})),V(J([[0,0],[.27,0],[.285,.02],[.27,.05],[.27,.22],[.285,.24],[.27,.26],[.27,.45],[.285,.47],[.27,.49],[.27,.68],[.285,.7],[.26,.71],[0,.69]],28,!1),4154480,{at:[1.62,0,1.78],surf:`paint`}),V(W(.04,.04,.02,10),Z,{at:[1.52,.71,1.82]}),...Q(3,e=>V(K(.21,.085,10,20),2829101,{at:[1.02+e*.03,.09+e*.165,1.8],rot:[1.57,0,0],surf:`rubber`})),V(W(.17,.2,.36,10),8016435,{at:[-1.95,.18,1.8],jitter:.012}),V(Y([[-.22,.13],[.16,.13],[.33,.1],[.14,.05],[.07,0],[.12,-.08],[-.12,-.08],[-.07,0],[-.13,.05],[-.22,.06]],.13,.015),Z,{at:[-1.95,.44,1.8]}),V(U(.13,.08,.08),8359059,{at:[-1.98,.62,1.8]}),V(W(.013,.015,.3,8),0x9b6a3e,{at:[-1.83,.62,1.83],rot:[0,.3,1.5]}),...$(e=>[V(U(.05,2.15,.06),0xb98a52,{at:[2.03+e*.17,1.05,1.5],rot:[-.13,0,0]})]),...Q(6,e=>V(W(.018,.018,.34,8),0xb98a52,{at:[2.03,.25+e*.32,1.61-e*.042],rot:[0,0,1.57]})),...fb(.62,1.82,1.45)],home:()=>[V(U(2.9,2.1,2.5),0xf0dcb4,{at:[0,1.05,0],paint:E6(-1.05,.4)}),...lb(2.98,1.24,.28),...$(e=>[V(U(.13,2.05,.13),b6,{at:[e*1.42,1.05,1.24]})]),V(U(2.95,.12,.1),b6,{at:[0,2.03,1.26]}),...ab(3.7,1.9,3.1,2,0xb9512f,{infill:[2.85,1.47,0xf0dcb4,`plaster`]}),V(K(.24,.045,8,18),y6,{at:[0,2.8,1.55]}),V(W(.22,.22,.05,14),v6,{at:[0,2.8,1.53],rot:[1.57,0,0]}),V(U(.44,.025,.04),y6,{at:[0,2.8,1.56]}),V(U(.025,.44,.04),y6,{at:[0,2.8,1.56]}),...$(e=>[V(q([[e*.9,2.35,1.54],[e*.7,2.44,1.56],[e*.52,2.37,1.56],[e*.6,2.28,1.56],[e*.68,2.36,1.56]],.022,26),b6,{surf:`wood`})]),...ib(.6,1.28,4158353,{light:!0}),V(K(.13,.045,8,14),4483375,{at:[.6,1.16,1.38],surf:`leaf`}),V(X(.09,.06,.04),0xb8372a,{at:[.6,1.05,1.41],surf:`cloth`}),...$(e=>[V(U(.07,.42,.07),b6,{at:[.6+e*.52,1.72,1.42],rot:[-.65,0,0]})]),...Q(3,e=>V(U(1.3,.04,.22),0xb9512f,{at:[.6,1.98-e*.07,1.38+e*.14],rot:[.48,0,0]})),...rb(-.7,1.2,1.28,.62,.68,{shutters:4158353,curtain:0xe8b7a4,box:b6}),...sb(-.92,2.9,-.4,1.35),...fb(1.27,1.5,1.3),V(U(.7,.025,.36),8019002,{at:[.6,.09,1.62],surf:`straw`}),V(W(.035,.04,.95,8),b6,{at:[1.78,.47,1.45]}),V(U(.34,.16,.24),0xb8412f,{at:[1.78,1,1.45],surf:`paint`}),V(new _c(.12,.12,.34,20,1,!1,0,Math.PI),0xb8412f,{at:[1.78,1.075,1.45],rot:[0,0,1.57],surf:`paint`}),V(U(.17,.02,.01),3806224,{at:[1.78,1.05,1.575],surf:`plain`}),V(U(.02,.16,.05),l8,{at:[1.96,1.12,1.45],surf:`paint`}),...tb(1.2,1.62,.13,.22,5),...tb(.02,1.62,.15,.26,2),...nb([[-1.36,.6,.15,.5],[-1.32,1.4,.18,.5],[-1.2,2,.35,.2]],1.33,620,4),V(J([[0,0],[.11,0],[.13,.24],[.115,.24],[.1,.03],[0,.03]],20,!1),8359059,{at:[-.42,0,1.75]}),V(q([[-.31,.08,1.75],[-.18,.16,1.75],[-.13,.28,1.75]],.018,10),8359059),V(K(.1,.01,6,14),8359059,{at:[-.44,.27,1.75]}),...Q(7,e=>{let t=-1.98+e*.16;return V(Y([[-.045,0],[.045,0],[.045,.5],[0,.58],[-.045,.5]],.03,.006),0xf0e2c4,{at:[t-.35,0,1.6+e%2*.005],rot:[0,0,(e*3%4-1.5)*.018]})}),...[.17,.4].map(e=>V(U(1.15,.05,.025),0xf0e2c4,{at:[-1.85,e,1.57]}))]};function f8(e,t){let n=new gl;return n.moveTo(-e/2,0),n.lineTo(-e/2,t*.25),n.quadraticCurveTo(-e*.32,t*.3,-e*.28,t*.6),n.quadraticCurveTo(0,t*1.35,e*.28,t*.6),n.quadraticCurveTo(e*.32,t*.3,e/2,t*.25),n.lineTo(e/2,0),n.closePath(),n}var p8=e=>o2(H(d8[e]())),m8=(e,t,n,r)=>[V(K(.275,.115,14,24),2829101,{at:[e,t,n],scale:[1,1,1.05],surf:`rubber`,paint:(e,t)=>{Math.hypot(e.x,e.y)>.36&&t.lerp(new L(7035460),.5)}}),...Q(26,r=>{let i=r/26*6.283;return $(r=>[V(U(.04,.045,.1),2302757,{at:[e+Math.cos(i+r*.06)*.375,t+Math.sin(i+r*.06)*.375,n+r*.055],rot:[0,0,i+1.57],surf:`rubber`})])}),V(K(.19,.022,8,20),0xe9dcc0,{at:[e,t,n+r*.085],surf:`paint`}),V(J([[0,.02],[.05,.02],[.075,0],[.13,-.03],[.185,0],[.19,.02]],26,!1),0xe9dcc0,{at:[e,t,n+r*.07],rot:[r*1.57,0,0],surf:`paint`}),V(J([[0,.045],[.04,.035],[.065,0]],18),0xd9d2c2,{at:[e,t,n+r*.085],rot:[r*1.57,0,0]}),...Q(5,i=>V(W(.013,.013,.025,6),Z,{at:[e+Math.cos(i*1.257)*.098,t+Math.sin(i*1.257)*.098,n+r*.075],rot:[1.57,0,0]}))],h8=class{x;terrain;y=0;vx=0;facing=1;climbing=!1;stamina=w0.stamina.max;fall=0;constructor(e,t){this.x=e,this.terrain=t,this.y=t.footingAt(e)}update(e,t,n,r){let i=t*w0.player.speed*n;this.vx=Sv(this.vx,i,14,e),Math.abs(this.vx)<.02&&(this.vx=0),t&&(this.facing=t);let a=this.vx*e,o=this.terrain.footingAt(this.x+a)-this.y,s=r*e;this.climbing=o>s,this.climbing&&(a*=s/o),this.x=yv(this.x+a,1.2,this.terrain.width-1.5);let c=this.terrain.footingAt(this.x);c>=this.y?(this.y=Math.min(c,this.y+Math.max(s*1.6,(c-this.y)*.5)),this.fall=0):(this.fall+=16*e,this.y=Math.max(c,this.y-this.fall*e-(this.y-c)*6*e),this.y-c<.01&&(this.fall=0))}},g8=.1,_8=-9.5,v8=class{loc;n;h;h0;obstacles=[];dirtyMin=1/0;dirtyMax=-1/0;activeMin=1/0;activeMax=-1/0;constructor(e,t){this.loc=e,this.n=Math.round(e.width/g8)+1,this.h=new Float32Array(this.n),this.h0=new Float32Array(this.n);let n=t%1e3;for(let t=0;t<this.n;t++){let r=t*g8,i=yv((r-7)/8)*yv((e.width-r)/4),a=(vv(r*.07,n)*1.1+vv(r*.19,n+5)*.45)*e.roughness*i+vv(r*.9,n+9)*.03;this.h[t]=this.h0[t]=a}}get width(){return(this.n-1)*g8}sample(e,t){let n=yv(t/g8,0,this.n-1.001),r=Math.floor(n),i=n-r;return e[r]*(1-i)+e[r+1]*i}heightAt(e){return this.sample(this.h,e)}originalAt(e){return this.sample(this.h0,e)}depthAt(e){return this.originalAt(e)-this.heightAt(e)}footingAt(e){return(this.heightAt(e-.16)+this.heightAt(e)*2+this.heightAt(e+.16))/4}layerIndex(e){let t=this.loc.layers.findIndex(t=>e<t.until);return t<0?this.loc.layers.length-1:t}populateObstacles(e,t){let n=(n,r)=>{let i=Math.round(this.width/10*r);for(let r=0;r<i;r++){let r=e.range(10,this.width-2),i=n===`rock`,a=i?e.range(.24,.62):e.range(.45,1.1),o=i?a*e.range(.6,.9):e.range(.07,.13),s=i?e.range(.5,5.4):e.range(.25,1.5),c=this.originalAt(r)-s;if(t(r,c,Math.max(a,o)+.12)||this.obstacles.some(e=>Math.hypot(e.x-r,(e.y-c)*1.4)<e.rx+a))continue;let l=i?3+a*9:2.5+a*2.5;this.obstacles.push({kind:n,x:r,y:c,rx:a,ry:o,hp:l,maxHp:l,alive:!0,seed:e.next()})}};n(`rock`,this.loc.rocks),n(`root`,this.loc.roots)}obstacleTop(e,t){let n=(t-e.x)/e.rx;return Math.abs(n)>=1?-1/0:e.y+e.ry*Math.sqrt(1-n*n)}carve(e,t,n,r,i){let a=Math.max(1,Math.ceil((e-t)/g8)),o=Math.min(this.n-2,Math.floor((e+t)/g8)),s=this.layerIndex(this.depthAt(e)),c=0,l=null,u=this.obstacles.filter(n=>n.alive&&Math.abs(n.x-e)<n.rx+t);for(let r=a;r<=o;r++){let i=r*g8,a=(i-e)/t,o=this.h0[r]-this.h[r],s=this.loc.layers[this.layerIndex(o)].hardness,d=this.h[r]-n*Math.sqrt(1-a*a*.96)/s;for(let e of u){let t=this.obstacleTop(e,i);d<t&&(Math.abs(a)<.75&&(l=e),d=Math.min(this.h[r],t))}d=Math.max(d,-8.7),c+=(this.h[r]-d)*g8,this.h[r]=d}let d=null;return l&&(l.hp-=l.kind===`rock`?r:i,l.hp<=0&&(l.alive=!1,d=l)),this.touch(a,o),{removed:c,hit:l,broke:d,layer:s}}touch(e,t){this.dirtyMin=Math.min(this.dirtyMin,e),this.dirtyMax=Math.max(this.dirtyMax,t),this.activeMin=Math.min(this.activeMin,e-2),this.activeMax=Math.max(this.activeMax,t+2)}settle(e=4){if(this.activeMax<this.activeMin)return 0;let t=this.loc.maxSlope*g8,n=0;for(let r=0;r<e;r++){let e=Math.max(1,this.activeMin),r=Math.min(this.n-2,this.activeMax),i=1/0,a=-1/0;for(let o=e;o<r;o++){let e=this.h[o]-this.h[o+1],r=Math.abs(e)-t;if(r<=.002)continue;let s=r*.4*Math.sign(e);s>0?(this.h[o]-=s,this.h[o+1]+=s*.55):(this.h[o+1]+=s,this.h[o]-=s*.55),n+=Math.abs(s)*g8,i=Math.min(i,o),a=Math.max(a,o+1)}if(a<0){this.activeMin=1/0,this.activeMax=-1/0;break}this.dirtyMin=Math.min(this.dirtyMin,i),this.dirtyMax=Math.max(this.dirtyMax,a),this.activeMin=i-3,this.activeMax=a+3}return n}consumeDirty(){if(this.dirtyMax<this.dirtyMin)return null;let e=[this.dirtyMin,this.dirtyMax];return this.dirtyMin=1/0,this.dirtyMax=-1/0,e}},y8=class{max;mesh;pool=[];next=0;m=new lr;q=new pn;e=new yr;s=new I;v=new I;c=new L;constructor(e,t=!1){this.max=e;let n=t?new wu(.5):xy(.5,6,1),r=t?new ns:new fd({roughness:.95});this.mesh=new ic(n,r,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!t;for(let t=0;t<e;t++)this.pool.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:0,spin:0,gravity:0,floor:-99}),this.mesh.setMatrixAt(t,this.m.makeScale(0,0,0)),this.mesh.setColorAt(t,this.c.set(0xffffff))}burst(e){for(let t=0;t<e.count;t++){let t=this.next;this.next=(this.next+1)%this.max;let n=this.pool[t],r=Math.random()*6.283,i=Math.random(),a=e.spread??.2;n.x=e.x+(Math.random()-.5)*a,n.y=e.y,n.z=(e.z??-1.15)+(Math.random()-.5)*a,n.vx=Math.cos(r)*e.speed*i,n.vz=Math.sin(r)*e.speed*i*.6,n.vy=e.up*(.5+Math.random()*.7),n.life=n.max=e.life*(.6+Math.random()*.7),n.size=e.size*(.5+Math.random()),n.spin=Math.random()*12-6,n.gravity=e.gravity??14,n.floor=e.floor??-99,this.mesh.setColorAt(t,this.c.set(e.colors[Math.floor(Math.random()*e.colors.length)]).multiplyScalar(.85+Math.random()*.3))}this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}update(e,t){let n=!1;for(let r=0;r<this.max;r++){let i=this.pool[r];if(i.life<=0)continue;if(n=!0,i.life-=e,i.vy-=i.gravity*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,t&&i.gravity>0&&i.z<0){let e=t(i.x)+i.size*.3;i.y<e&&i.vy<0&&(i.y=e,i.vy*=-.22,i.vx*=.5,i.vz*=.5,i.spin*=.4)}let a=i.life<=0?0:Math.min(1,i.life/i.max*2.5)*i.size;this.q.setFromEuler(this.e.set(i.spin*i.life,i.spin*i.life*.7,0)),this.mesh.setMatrixAt(r,this.m.compose(this.v.set(i.x,i.y,i.z),this.q,this.s.set(a,a,a)))}n&&(this.mesh.instanceMatrix.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function b8(e,t){return yv((t.y+t.def.size-e.heightAt(t.x))/(2*t.def.size))}var x8=4.2,S8=10;function C8(e,t,n){let r=n?{junk:.65,common:.95,uncommon:1.3,rare:1.8,legendary:2.2}:{junk:1.15,common:1.05,uncommon:.9,rare:.6,legendary:.45};return t.weighted(Object.keys(e.rarity).map(t=>[t,e.rarity[t]*r[t]]))}function w8(e,t,n){let r=nv.filter(e=>e.rarity===t).map(t=>[t,t.tags.reduce((t,n)=>Math.max(t,e.tags[n]??0),0)*(t.weightFactor??1)]).filter(e=>e[1]>0);return r.length?n.weighted(r):w8(e,`common`,n)}var T8=0;function E8(e,t,n,r,i=!1){let a=new gv(n),o=t.width,s=[],c=a.int(2,4);for(let e=0;e<c;e++){let t=(o-26)/c;s.push({x:20+t*(e+a.range(.15,.85)),half:a.range(3,5.5)})}let l=[],u=(n,i,s,c=a.range(-1,1))=>{i=yv(i,S8,o-3);let u=t.originalAt(i)-Math.max(s,n.size+.08);return((e,t,n)=>l.every(r=>Math.hypot(r.x-e,r.y-t)>r.def.size+n+.35))(i,u,n.size)?(l.push({item:function(e,t,n,r){let i=t.corrosion*T0[e.metal].corrodes*n.range(.4,1.3)+n.range(0,.18);return{uid:`${r}-${(T8++).toString(36)}-${Math.floor(n.next()*1e6).toString(36)}`,defId:e.id,condition:yv(1-i,.22,1),baseValue:Math.round(n.range(e.value[0],e.value[1])*(e.rarity===`junk`?1:t.provenance)),estimateSeed:n.next(),appraised:e.rarity===`junk`,restored:!1,foundAt:t.id,day:r}}(n,e,a,r),def:n,x:i,y:u,bias:c,collected:!1}),!0):!1},d=t=>a.range(t.depth[0],t.depth[1])*e.depthScale;i&&(u(iv(`silvercoin`),15.5,.55,.25),u(iv(`wristwatch`),24,.75,-.4));let f=Math.round(o/10*e.density*a.range(.9,1.12));for(let t=0;t<f;t++){let t=a.chance(.5);for(let n=0;n<6;n++){let n=a.pick(s),r=t?n.x+a.range(-1,1)*n.half:a.range(S8+(i?18:0),o-3),c=w8(e,C8(e,a,t),a);if(u(c,r,d(c))){if(c.rarity===`legendary`){let t=w8(e,`uncommon`,a);for(let n=0;n<3;n++)u(n?w8(e,`common`,a):t,r+a.range(-2.6,2.6),a.range(.4,1.4))}break}}}let p=[],m=Math.round(o/10*e.mineralization*1.9);for(let e=0;e<m;e++){let e=a.range(12,o-3);i&&e<30||p.push({x:e,y:t.originalAt(e)-a.range(.3,1.4),size:a.range(.12,.3),bias:a.range(-1,1),seed:a.next()*100})}return{buried:l,hotRocks:p,hotSpots:s}}var ex=2.4,tx=80,nx=class{data;group=new fi;chunks=[];material;constructor(e){this.data=e,this.material=function(e){let t=new fd({roughness:.95}),n=e.loc.layers;return t.onBeforeCompile=t=>{Object.assign(t.uniforms,oy,{uL:{value:n.map(e=>new L(e.color))},uB:{value:new I(n[0].until,n[1].until,n[2].until)},uG:{value:e.loc.theme.grass.map(e=>new L(e))},uSand:{value:+(e.loc.maxSlope<2)},uStony:{value:Math.min(1,.35+e.loc.rocks*.16)},uTurf:{value:+(e.loc.theme.grassAmount>.3)}}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSurf; attribute float aKind; varying vec3 vW; varying float vSurf; varying float vKind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vW = position; vSurf = aSurf; vKind = aKind;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vW; varying float vSurf; varying float vKind;
        uniform sampler2D uRelief, uDetail; uniform vec3 uL[4]; uniform vec3 uB; uniform vec3 uG[2]; uniform float uSand, uStony, uTurf;
        vec3 soilN = vec3(0., 0., 1.); float soilRough = .95;
        float soft(vec2 p) { return texture2D(uRelief, p).a; }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float depth = vSurf - vW.y;
        bool top = vKind > .5 && vKind < 1.5;
        vec3 gn = normalize(cross(dFdx(vW), dFdy(vW)) + 1e-9); bool wall = top && abs(gn.x) > .62;
        vec2 q = wall ? vec2(vW.z + 5.1, vW.y) : top ? vec2(vW.x, vW.z) : vKind > 1.5 ? vW.xy + vec2(7.3, 3.1) : vW.xy;
        // Two differently scaled samples, swapped by a slow mask, hide the repeat.
        vec2 qa = q / ${4 .toFixed(1)}, qb = mat2(.8, .6, -.6, .8) * q / ${5.48.toFixed(2)} + .37;
        float pick = smoothstep(.47, .53, soft(q * .031 + .2));
        vec4 re = mix(texture2D(uRelief, qa), texture2D(uRelief, qb), pick), de = mix(texture2D(uDetail, qa), texture2D(uDetail, qb), pick);
        float big = soft(q * .045), mid = soft(q * vec2(.12, .3) + .5);
        // Strata wander, interfinger and blur into each other.
        float d = depth + ((soft(vec2(vW.x * .018, .31)) - .5) * 1.7 + (soft(vec2(vW.x * .11, .77)) - .5) * .42) * smoothstep(.15, .9, depth) + (de.r - .5) * .16 + (mid - .5) * .16;
        float w = mix(.05, .13, uSand);
        vec3 k = smoothstep(uB - w, uB + w, vec3(d));
        vec3 col = mix(mix(mix(uL[0], uL[1], k.x), uL[2], k.y), uL[3], k.z);
        float rock = k.z;
        // Fine bedding, damp patches, iron stains.
        float bed = soft(vec2(q.x * .035, d * .62)), thin = soft(vec2(q.x * .05 + .4, d * 2.3));
        col *= .66 + .42 * bed + .3 * thin;
        col = mix(col, col * vec3(1.22, .92, .66), smoothstep(.52, .72, big) * .5);
        col *= mix(1., .7, smoothstep(.5, .75, soft(q * .07 + .6)));
        float ghost = 0.;
        // Stones: more of them, and paler, further down.
        float dens = mix(mix(.22, .62, clamp(d / 5., 0., 1.)) * (.5 + uStony), .06, uSand * (1. - rock));
        float st = de.g * smoothstep(dens + .02, dens - .02, de.b);
        ghost = de.g * (1. - st) * (1. + .4 * uSand); col *= .55 + .55 * mix(re.z, .72, ghost * .8) + .3 * mix(de.r, .45, ghost * .8);
        vec3 stone = mix(vec3(.27, .245, .215), vec3(.47, .43, .37), fract(de.b * 7.3)); stone = mix(stone, col * 1.5, .32) * (.7 + .5 * re.a + .2 * de.r);
        col = mix(col, stone, st);
        // Cracked bedrock.
        float crack = 1. - smoothstep(0., .02, abs(soft(q * vec2(.09, .16) + .15) - .5)); col *= 1. - .5 * crack * rock;
        // Humus and rootlets just under the turf.
        if (!top) { float humus = (1. - smoothstep(.05, .55, depth + (mid - .5) * .4)) * uTurf; col *= mix(vec3(1.), vec3(.5, .46, .42), humus);
          col = mix(col, vec3(.42, .3, .18), de.a * (1. - smoothstep(.3, 1.6, depth)) * uTurf * .75); }
        else { col *= .9; }
        col *= 1. - .22 * smoothstep(1., 7., depth);
        col = mix(vec3(dot(col, vec3(.3, .59, .11))), col, .84);
        vec2 bump = (re.xy * 2. - 1.) * (1. - .7 * ghost) * mix(1., .42, uSand) * vec2(1., 1.) - vec2(0., (thin - .5) * .35);
        soilRough = mix(.97, .72, st); 
        // Turf mat, fraying over the lip.
        float fray = .05 + .17 * soft(vec2(vW.x * .55, .2)) + .1 * texture2D(uDetail, vec2(vW.x * .9, .5)).r;
        float turf = top ? 1. - smoothstep(.03, .07, depth) : 1. - smoothstep(fray - .012, fray + .012, depth);
        turf *= mix(.0, 1., uTurf);
        vec3 g = mix(uG[0], uG[1], smoothstep(.35, .65, soft(vec2(vW.x, vW.z) * .22))) * (top ? .5 : .34) * (.55 + .8 * texture2D(uDetail, top ? q * .9 : vec2(vW.x * 2.6, vW.y * .35)).r);
        g = mix(g, uL[0] * .55, .35 * (1. - re.z));
        col = mix(col, g, turf); bump *= 1. - .5 * turf;
        soilN = normalize(vec3(bump * 1.15, 1.));
        diffuseColor.rgb = col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = soilRough;`).replace(`#include <normal_fragment_maps>`,`{ vec3 T = normalize((viewMatrix * vec4(1., 0., 0., 0.)).xyz), N = normal; T = normalize(T - N * dot(T, N)); vec3 B = cross(N, T);
        normal = normalize(T * soilN.x + B * (vKind > .5 && vKind < 1.5 ? -soilN.y : soilN.y) + N * soilN.z); }`)},t}(e);for(let t=0;t<e.n-1;t+=tx)this.chunks.push(this.makeChunk(t,Math.min(tx,e.n-1-t)+1));for(let e of this.chunks)this.write(e)}makeChunk(e,t){let n=new _o,r=t*6;for(let[e,t]of[[`position`,3],[`normal`,3],[`aSurf`,1],[`aKind`,1]])n.setAttribute(e,new eo(new Float32Array(r*t),t).setUsage(xt));let i=[];for(let e=0;e<t-1;e++)for(let t=0;t<3;t++){let n=e*6+t*2,r=n+1,a=n+6,o=n+7;i.push(n,r,a,a,r,o)}n.setIndex(i);let a=new bs(n,this.material);return a.castShadow=a.receiveShadow=!0,n.boundingSphere=new oo(new I((e+t/2)*g8,-4,-1),14),this.group.add(a),{mesh:a,start:e,count:t}}write({mesh:e,start:t,count:n}){let{h:r,h0:i,n:a}=this.data,o=e.geometry,s=o.attributes.position.array,c=o.attributes.normal.array,l=o.attributes.aSurf.array,u=o.attributes.aKind.array;for(let e=0;e<n;e++){let n=t+e,o=n*g8,d=r[n],f=i[n],p=(r[Math.min(a-1,n+1)]-r[Math.max(0,n-1)])/(2*g8),m=1/Math.hypot(1,p),h=e*6,g=(e,t,n,r,i,a,d)=>{let p=(h+e)*3;s[p]=o,s[p+1]=t,s[p+2]=n,c[p]=r,c[p+1]=i,c[p+2]=a,l[h+e]=f,u[h+e]=d};g(0,d,0,0,.12,.99,0),g(1,_8-4,0,0,.12,.99,0),g(2,d,-2.4,-p*m,m,0,1),g(3,d,0,-p*m,m,0,1),g(4,f,-2.4,0,.1,.99,2),g(5,d,-2.4,0,.1,.99,2)}for(let e of[`position`,`normal`,`aSurf`,`aKind`])o.attributes[e].needsUpdate=!0}update(e){for(let t of this.chunks)e[1]+1>=t.start&&e[0]-1<=t.start+t.count&&this.write(t)}dispose(){this.chunks.forEach(e=>e.mesh.geometry.dispose()),this.material.dispose()}},rx=10,ix={barn:7,manor:8,ruinhouse:4,oak:3,boat:6},ax=class{terrain;loc;keepClear;group=new fi;tufts=new Map;layers=[];skyMat;sky;hillMat;disposables=[];constructor(e,t,n,r=()=>!1){this.terrain=e,this.loc=t,this.keepClear=r;let i=new gv(n+31);this.buildMeadow(n),this.buildGrass(i),this.buildProps(i),this.buildHills(n),this.buildLitter(i),this.skyMat=new ud({depthWrite:!1,depthTest:!1,uniforms:{...oy,uTop:{value:new L(t.theme.skyTop)},uBot:{value:new L(t.theme.skyBottom)},uSun:{value:new L(t.theme.sun)},uDay:{value:0},uNight:{value:0},uAspect:{value:1.6},uDrift:{value:0}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.99999, 1.); }`,fragmentShader:`varying vec2 v; uniform sampler2D uRelief; uniform vec3 uTop,uBot,uSun; uniform float uDay,uNight,uAspect,uDrift;
        float cl(vec2 p){ return texture2D(uRelief,p).a*.6+texture2D(uRelief,p*2.7+.3).a*.27+texture2D(uRelief,p*7.1+.6).a*.13; }
        void main(){
          float y = smoothstep(.5,1.,v.y), low = smoothstep(.55,1.,uDay);
          vec3 bot = mix(uBot*1.05, vec3(1.15,.55,.26), low*.8), top = mix(uTop*1.05, vec3(.2,.2,.38), low*.7);
          vec3 c = mix(bot, top, pow(y,.7));
          vec2 sp = vec2(.16 + uDay*.66, .93 - uDay*uDay*.3); float d = length((v-sp)*vec2(uAspect,1.));
          vec3 sun = mix(uSun, vec3(1.,.62,.32), low);
          c += sun*(.55*exp(-d*5.)+.5*exp(-d*16.));
          // Soft cumulus, lit from the sun's side.
          vec2 p = vec2(v.x*uAspect*.2+uDrift, v.y*.42); float n = cl(p), n2 = cl(p+normalize(sp-v+1e-4)*.012);
          float cover = smoothstep(.53,.66,n)*smoothstep(.55,.8,v.y);
          vec3 cc = mix(mix(uBot,vec3(.86,.92,1.),.75)*1.2, vec3(2.,1.95,1.85)*mix(vec3(1.),vec3(1.1,.62,.42),low), clamp(.55+(n-n2)*9.,0.,1.));
          c = mix(c, cc, cover*.85);
          c += sun*9.*smoothstep(.024,.020,d)*(1.-cover*.8);
          c = mix(c, mix(vec3(.05,.075,.17), vec3(.008,.013,.045), y)*(1.+cover*.7), uNight);
          vec2 g = floor(v*vec2(110.*uAspect,110.)), gf = fract(v*vec2(110.*uAspect,110.))-.5; float st = fract(sin(dot(g,vec2(12.9,78.2)))*43758.5);
          c += uNight*(1.-cover)*step(.99,st)*smoothstep(.25,.0,length(gf))*step(.5,v.y)*(.6+st);
          gl_FragColor = vec4(c,1.);
        }`}),this.sky=new bs(new Tu(2,2),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-100,this.group.add(this.sky),this.disposables.push(this.skyMat,this.sky.geometry)}groundAt(e,t){let n=Math.min(1,Math.max(0,(-t-ex)/5));return this.terrain.originalAt(e)*(1-n*.5)+n*vv(e*.13+t*.21,12)*.45}buildMeadow(e){let{terrain:t,loc:n}=this,r=t.width+30,i=Array.from({length:17},(e,t)=>t*.62),a=Math.ceil((r- -30)/.4)+1,o=[],s=[],c=[],l=new L(n.theme.grass[0]),u=new L(n.theme.grass[1]),d=new L(n.theme.sea?n.layers[0].color:n.theme.hills[0]),f=new L;i.forEach((r,p)=>{for(let m=0;m<a;m++){let h=-30+m*.4,g=-ex-r;if(o.push(h,p===0?t.originalAt(h)-.005:this.groundAt(h,g),g),f.copy(l).lerp(u,.5+.5*vv(h*.4+p*3.7,e%97)).lerp(d,p/i.length*.3).multiplyScalar(n.theme.grassAmount>.3?.55:.9),s.push(f.r,f.g,f.b),p&&m){let e=p*a+m;c.push(e-1-a,e-a,e-1,e-a,e,e-1)}}});let p=new _o;p.setAttribute(`position`,new R(o,3)),p.setAttribute(`color`,new R(s,3)),p.setIndex(c),p.computeVertexNormals();let m=new fd({vertexColors:!0,roughness:.96});m.onBeforeCompile=e=>{Object.assign(e.uniforms,oy),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vP; uniform sampler2D uRelief, uDetail;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec4 re = texture2D(uRelief, vP * .25); diffuseColor.rgb *= (.45 + .5 * texture2D(uDetail, vP * .4).r + .4 * re.z) * (.7 + .6 * texture2D(uRelief, vP * .06).a);`).replace(`#include <normal_fragment_maps>`,`normal = normalize(normal + mat3(viewMatrix) * vec3(re.x * 2. - 1., 0., -(re.y * 2. - 1.)) * .55);`)};let h=new bs(p,m);h.receiveShadow=!0,this.group.add(h),this.disposables.push(p,m)}buildGrass(e){let{terrain:t,loc:n}=this,r=n.theme.grassAmount,i=t.width;if(r<=.02)return;let a=[],o=[],s=[],c=[];for(let e=0;e<8;e++){let t=e*2.4,n=.028*Math.sqrt(e)*1.6,r=Math.cos(t)*n,i=Math.sin(t)*n,l=.17+e*37%10*.018,u=t+.6,d=Math.cos(t)*l*.42,f=Math.sin(t)*l*.3,p=Math.cos(u)*.0095,m=Math.sin(u)*.0095,h=(e,t)=>{let n=(1-e*.35)*t;a.push(r+d*e*e+p*n,l*e*(1-.12*e),i+f*e*e+m*n),o.push(d*1.5,1,.45);let u=.4+.75*e;s.push(u,u,u*(1-e*.12)),c.push(.045*e*e)};h(0,-1),h(0,1),h(.55,-1),h(.55,-1),h(0,1),h(.55,1),h(.55,-1),h(.55,1),h(1,0)}let l=new _o;for(let[e,t,n]of[[`position`,a,3],[`normal`,o,3],[`color`,s,3],[`aSway`,c,1]])l.setAttribute(e,new R(t,n));let u=new fd({vertexColors:!0,roughness:.7,side:2});u.onBeforeCompile=e=>{e.uniforms.uTime=r2.time,e.uniforms.uWind=r2.wind,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSway; uniform float uTime; uniform float uWind;`).replace(`#include <begin_vertex>`,i2(`aSway`)),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,bp.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`,`1.0`))},this.disposables.push(l,u);let d=new lr,f=new pn,p=new yr,m=new L(n.theme.grass[0]),h=new L(n.theme.grass[1]),g=new L(0xb39a55),_=new L,v=new I,y=new I;for(let n=-16;n<i+16;n+=8){let a=[];for(let t=0;t<840*r;t++){let t=n+e.range(0,8);t>.05&&t<i-.05&&a.push({x:t,z:-(e.next()**1.25)*(ex-.02)-.01,band:!0})}for(let t=0;t<1200*r;t++)a.push({x:n+e.range(0,8),z:-ex-e.next()**1.5*(rx-ex),band:!1});let o=new ic(l,u,a.length);o.receiveShadow=!0,a.forEach((n,r)=>{let i=.5+.5*vv(n.x*.5+n.z*.8,5),a=e.range(.55,1.05)*(n.band?.8:1+i*.75);if(f.setFromEuler(p.set(0,e.range(0,6.28),0)),o.setMatrixAt(r,d.compose(v.set(n.x,(n.band?t.originalAt(n.x):this.groundAt(n.x,n.z))-.01,n.z),f,y.set(a,a*e.range(.8,1.2),a))),o.setColorAt(r,_.copy(m).lerp(h,i*.6+e.next()*.4).lerp(g,e.next()<.12?.6:.08)),n.band){let e=Math.round(n.x/g8);(this.tufts.get(e)??this.tufts.set(e,[]).get(e)).push({mesh:o,i:r})}}),o.computeBoundingSphere(),this.group.add(o),this.disposables.push(o)}}trimGrass([e,t]){let n=new lr().makeScale(0,0,0);for(let r=e;r<=t;r++){let e=this.tufts.get(r);if(!(!e||this.terrain.h0[r]-this.terrain.h[r]<.05)){for(let t of e)t.mesh.setMatrixAt(t.i,n),t.mesh.instanceMatrix.needsUpdate=!0;this.tufts.delete(r)}}}buildLitter(e){let t=this.terrain.width,{grassAmount:n}=this.loc.theme,r=n>.5,i=(e,t)=>H([V(W(.006,.008,.26,4),6127418,{at:[0,.13,0],sway:.02,surf:`leaf`}),...[0,1,2,3,4].map(t=>V(G(.026,5,4),e,{at:[Math.cos(t*1.257)*.034,.265,Math.sin(t*1.257)*.034],scale:[1,.35,1],sway:.02,surf:`leaf`})),V(G(.018,5,4),t,{at:[0,.275,0],sway:.02})]),a=[[H([V(xy(.07,4,2),0x9a9084,{scale:[1.2,.7,1]})]),t*2.2,.4,1.5],[H([V(W(.012,.016,.5,5),7035982,{rot:[0,0,1.5],at:[0,.02,0]}),V(W(.006,.01,.2,5),7035982,{rot:[.7,0,1.1],at:[.08,.03,.06]})]),t*.5,.6,1.3],...r?[[i(0xf4efe4,0xe0b030),t*1.3,.7,1.2],[i(0xe2b93a,0xb07a20),t*.8,.7,1.2],[i(9337028,0xe8d070),t*.5,.7,1.3]]:[]],o=new lr,s=new pn,c=new I(0,1,0),l=new I,u=new I;for(let[n,r,i,d]of a){let a=new ic(n,a2,Math.round(r));a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1;let f=0,p=-4;for(let n=0;n<a.count;n++){n%6==0&&(f=e.range(-6,t+6),p=e.range(-9,-2.7));let r=f+e.range(-1.1,1.1),m=Math.min(-ex-.08,p+e.range(-.8,.8));a.setMatrixAt(n,o.compose(l.set(r,this.groundAt(r,m),m),s.setFromAxisAngle(c,e.range(0,6.28)),u.setScalar(e.range(i,d))))}this.group.add(a),this.disposables.push(n,a)}}buildProps(e){let t=this.terrain.width,n=[];for(let[r,i]of this.loc.theme.props){let a=c8[r](),o=i<=2?i:Math.round(i*t/100),s=a.map(()=>[]),c=ix[r]??1;for(let i=0;i<o;i++)for(let i=0;i<12;i++){let i=e.range(-6,t+6),o=c>3.5?e.range(-7.5,-6):[`oak`,`pine`,`birch`,`palm`].includes(r)?e.range(-9,-4.8):[`fence`,`bench`,`lamp`,`hedge`].includes(r)?e.range(-4.4,-3.4):-e.range(3.4,9);if(this.keepClear(i,o)||n.some(e=>Math.abs(e[0]-i)<(e[2]+c)*.55&&Math.abs(e[1]-o)<(Math.max(e[2],c)>=6?6:1.3)))continue;n.push([i,o,c]);let l=r===`oak`||r===`pine`||r===`birch`||r===`palm`,u=[`barn`,`manor`,`bench`,`fence`,`lamp`,`tent`].includes(r);s[e.int(0,a.length-1)].push({x:i,z:o,s:u?1:l?e.range(.72,1.05):e.range(.8,1.25),r:u?0:e.range(-.6,.6)});break}a.forEach((e,t)=>{this.disposables.push(e);let n=new Map;for(let e of s[t]){let t=Math.floor(e.x/16),r=n.get(t);r?r.push(e):n.set(t,[e])}let r=new lr,i=new pn,a=new I(0,1,0);for(let t of n.values()){let n=new ic(e,a2,t.length);n.castShadow=n.receiveShadow=!0,t.forEach((e,t)=>n.setMatrixAt(t,r.compose(new I(e.x,this.groundAt(e.x,e.z)-.05,e.z),i.setFromAxisAngle(a,e.r),new I(e.s,e.s,e.s)))),n.computeBoundingSphere(),this.group.add(n),this.disposables.push(n)}})}}buildHills(e){let{theme:t}=this.loc,n=this.terrain.width,r=new L(t.skyBottom).lerp(new L(t.skyTop),.3).multiplyScalar(1.18),i=this.hillMat=new ud({side:2,uniforms:{...oy,uTint:{value:new L},uTime:r2.time},vertexShader:`attribute vec3 color; attribute vec2 aHill; varying vec3 c; varying vec3 p; varying vec2 a; void main(){ c=color; p=position; a=aHill; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 c; varying vec3 p; varying vec2 a; uniform sampler2D uRelief,uDetail; uniform vec3 uTint; uniform float uTime;
        void main(){ vec3 k=c; float big=texture2D(uRelief,p.xy*vec2(.012,.03)+a.y*.1).a;
          if(a.y>8.5){ float w=texture2D(uRelief,vec2(p.x*.02+uTime*.004,p.y*.35)).a, w2=texture2D(uRelief,vec2(p.x*.09-uTime*.01,p.y*1.7)).a; k*=.78+.4*w; k+=smoothstep(.5,.75,w2)*.09+smoothstep(.62,.66,texture2D(uDetail,vec2(p.x*.3+uTime*.01,p.y*2.6)).r)*.16; }
          else { float wood=smoothstep(.48,.6,big), tree=texture2D(uDetail,p.xy*vec2(.16,.2)).r; k*=mix(.95+.25*big,.6+.55*tree,wood*step(a.y,5.)); k*=.72+.4*smoothstep(-3.,.5,-a.x); 
            if(a.y>5.){ float r=texture2D(uRelief,p.xy*vec2(.05,.035)).x-.5, sn=smoothstep(2.6,1.2,a.x+texture2D(uRelief,p.xy*.06).a*2.6-.8); k=mix(k*(.8+r*1.6),vec3(.95,.97,1.)*(.85+r*1.2),sn); } }
          gl_FragColor=vec4(k*uTint,1.); }`}),a=(e,t,r,a,o,s,c,l)=>{let u=n+60,d=[],f=[],p=[],m=[],h=e*Math.tan(Cv),g=(Ev-e)/Ev,_=Math.floor((u- -60)/.5)+1;for(let n=0;n<_;n++){let i=-60+n*.5,s=t+r*(vv(i*a,l)+.45*vv(i*a*2.7,l+4));if(c===6?s+=r*(.5-Math.abs(vv(i*.23,l+9)))*1.5+.22*vv(i*1.1,l+2):c<6&&(s+=.1*Math.abs(vv(i*1.9,l))+.07*vv(i*4.3,l+1)),[s,s-1.6,s-4,-7].forEach(t=>{d.push(i,t*g+h,e),p.push(o.r,o.g,o.b),m.push(s-t,c)}),n)for(let e=0;e<3;e++){let t=n*4+e;f.push(t-4,t-3,t,t,t-3,t+1)}}let v=new _o;v.setAttribute(`position`,new R(d,3)),v.setAttribute(`color`,new R(p,3)),v.setAttribute(`aHill`,new R(m,2)),v.setIndex(f);let y=new bs(v,i);y.frustumCulled=!1,this.layers.push({obj:y,factor:s}),this.group.add(y),this.disposables.push(v)},o=t.hills.map((e,n)=>new L(e).multiplyScalar(.8).lerp(r,(.06+n*.2)*(t.sea?.4:1)));t.mountains&&a(-40,6.4,1.7,.07,new L(6715530).lerp(r,.3),.4,6,e%50);let s=t.sea?.03:1,c=e=>t.sea?9:e;a(-34,4.7,1.4*s,.05,o[2],.25,c(3),(e+3)%50),a(-28,t.sea?4.2:3.9,1.1*s,.07,o[1],.12,c(2),(e+7)%50),a(-22,t.sea?3.7:3.1,.8*s,.1,o[0],0,c(1),(e+11)%50),this.disposables.push(i)}update(e,t,n,r,i){r2.time.value+=e,r2.lamp.value=.3+i*2.2+Math.max(0,r-.75)*2;let a=this.terrain.width/2;for(let e of this.layers)e.obj.position.x=(t-a)*e.factor;let o=Math.max(0,r-.6)/.4;this.hillMat.uniforms.uTint.value.setRGB((1+o*.05)*(1-i*.95),(1-o*.28)*(1-i*.93),(1-o*.45)*(1-i*.84));let s=this.skyMat.uniforms;s.uDay.value=r,s.uNight.value=i,s.uAspect.value=n,s.uDrift.value=r2.time.value*.0012+t*.0015}dispose(){this.disposables.forEach(e=>e.dispose())}},ox=new L(0xffffff),sx=new L(0xff7a38),cx=new L(4878296),lx=class{loc;terrain;engine;scene=new bi;terrainMesh;scenery;dirt=new y8(420);glow=new y8(260,!0);sun=new tp(0xffffff,2.4);hemi=new df(0xdcefff,0xa98a62,1.7);lantern=null;lanternFill=0;obstacles=new Map;finds=new Map;mounds=[];pulses=[];nextPulse=0;cursor;skyLight;t=0;constructor(e,t,n,r,i){this.loc=e,this.terrain=t,this.engine=r;let a=this.scene;this.terrainMesh=new nx(t),this.scenery=new ax(t,e,n,i.keepClear),a.add(this.terrainMesh.group,this.scenery.group,this.dirt.mesh,this.glow.mesh,this.sun,this.sun.target,this.hemi),this.sun.castShadow=i.shadows,this.sun.shadow.mapSize.set(4096,4096),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=2.6,this.skyLight=r.skyLight({top:e.theme.skyTop,horizon:e.theme.skyBottom,ground:e.layers[0].color,sun:e.theme.sun}),a.environment=this.skyLight.texture;let o=this.sun.shadow.camera;if(o.top=15,o.bottom=-15,o.near=1,o.far=70,i.lantern&&(this.lantern=new Tf(0xffb35a,0,11,1.3),a.add(this.lantern)),i.truck){let e=function(){let e=5212811,t=4157296,n=0xf0e2c4,r=3356987,i=new gl;i.moveTo(-.24,.5),i.lineTo(.92,.5),i.lineTo(.94,1.08),i.lineTo(.78,1.62),i.quadraticCurveTo(.74,1.7,.62,1.7),i.lineTo(-.14,1.7),i.quadraticCurveTo(-.24,1.7,-.24,1.6),i.closePath();let a=new gl;a.moveTo(-.1,1.12),a.lineTo(.82,1.12),a.lineTo(.7,1.52),a.quadraticCurveTo(.68,1.57,.6,1.57),a.lineTo(-.05,1.57),a.quadraticCurveTo(-.1,1.57,-.1,1.5),a.closePath();let o=(e,t=2573638,n=.007)=>V(q(e,n,20,!1,5),t,{surf:`plain`});return o2(H([V(U(3.9,.12,.8),3093558,{at:[0,.46,0],surf:`metal`}),...[1.32,-1.25].flatMap(e=>$(t=>m8(e,.39,t*.6,t))),V(W(.035,.035,1.2,9),8359059,{at:[-1.25,.39,0],rot:[1.57,0,0]}),V(W(.035,.035,1.2,9),8359059,{at:[1.32,.39,0],rot:[1.57,0,0]}),...$(e=>[V(pb(.52,.43,.32),t,{at:[1.32,.42,e*.58]}),V(pb(.5,.43,.26),t,{at:[-1.25,.42,e*.6]}),V(X(.95,.07,.26,.4),t,{at:[.33,.45,e*.62],surf:`paint`}),...Q(4,t=>V(U(.7,.012,.018),2303786,{at:[.33,.49,e*(.54+t*.045)],surf:`rubber`}))]),V(t2(new hc(1.18,.56,1.02,14,10,16),e=>{let t=(e.x+.59)/1.18,n=Math.max(0,e.y/.28);e.z*=1-.16*t-.24*n*n,e.y-=n*((Math.abs(e.z)/.5)**2.4*.12+t*t*.07),e.x+=e.x>.5?.05*(1-(e.z/.45)**2):0}),e,{at:[1.45,.82,0]}),o([[.9,1.1,0],[1.5,1.09,0],[2,1.03,0]],0xd9d2c2,.012),...$(e=>[...Q(6,n=>V(U(.035,.2,.02),t,{at:[1.02+n*.075,.87,e*(.462-n*.006)],rot:[0,0,.12],surf:`paint`})),o([[.9,.72,e*.5],[1.5,.71,e*.475],[2,.69,e*.42]])]),V(Y([[-.3,-.22],[.3,-.22],[.33,.12],[.22,.22],[-.22,.22],[-.33,.12]],.06,.015),0xd9d2c2,{at:[2.06,.82,0],rot:[0,1.57,0]}),...Q(9,e=>V(U(.03,.34,.022),2303786,{at:[2.095,.81,-.22+e*.055],surf:`plain`})),V(G(.035),x6,{at:[2.08,1.08,0],surf:`metal`}),...$(e=>[V(J([[0,-.1],[.06,-.09],[.115,0],[.125,.04],[.11,.05]],24),0xd9d2c2,{at:[1.98,.88,e*.52],rot:[0,0,-1.57]}),V(G(.108,14,10),0xfff0b8,{at:[2.02,.88,e*.52],scale:[.35,1,1]}),V(W(.02,.025,.2,8),t,{at:[1.94,.76,e*.52]}),V(W(.032,.032,.03,10),0xe8842c,{at:[1.86,.96,e*.6],surf:`gloss`})]),V(X(.09,.14,1.5,.4),0xd9d2c2,{at:[2.12,.5,0]}),...$(e=>[V(U(.3,.05,.06),3356987,{at:[2,.48,e*.33],surf:`metal`})]),...$(e=>[V(X(.07,.24,.06,.3),0xd9d2c2,{at:[2.15,.53,e*.33],surf:`metal`}),V(q([[2.12,.44,e*.55],[2.2,.42,e*.55],[2.21,.35,e*.55],[2.14,.34,e*.55]],.016,12),0xb8372a,{surf:`paint`})]),V(U(.02,.11,.34),0xf4eedd,{at:[2.17,.49,0],surf:`plain`}),...Q(5,e=>V(U(.012,.06,.03),2303786,{at:[2.182,.49,-.11+e*.055],surf:`plain`})),V(Y(i,1.2,.05,3),e),...$(t=>[V(Y(a,.03,.006),0x9fc4c6,{at:[0,0,t*.598],surf:`glass`}),...[[[-.1,1.12],[.82,1.12]],[[.82,1.12],[.7,1.52]],[[.7,1.52],[.6,1.57]],[[.6,1.57],[-.05,1.57]],[[-.05,1.57],[-.1,1.52]],[[-.1,1.52],[-.1,1.12]]].map(([e,n])=>V(q([[e[0],e[1],t*.612],[n[0],n[1],t*.612]],.012,1,!1,6),0xd9d2c2)),V(U(.026,.44,.03),e,{at:[.52,1.34,t*.605],surf:`paint`}),o([[-.13,1.08,t*.603],[-.13,.62,t*.603],[-.05,.56,t*.603],[.7,.56,t*.603],[.78,.64,t*.603],[.8,1.08,t*.603]]),V(q([[-.05,1,t*.6],[-.03,1,t*.64],[.09,1,t*.64],[.11,1,t*.6]],.013,12),0xd9d2c2),V(q([[.78,1.14,t*.6],[.84,1.2,t*.72],[.84,1.3,t*.75]],.01,10),r),V(X(.035,.17,.12,.4),0xd9d2c2,{at:[.84,1.36,t*.76],rot:[0,t*.3,0]}),o([[-.2,.9,t*.604],[.9,.9,t*.604]],n,.012)]),V(U(.03,.46,1),0x9fc4c6,{at:[.862,1.33,0],rot:[0,0,.29],surf:`glass`}),V(U(.035,.5,.03),e,{at:[.875,1.33,0],rot:[0,0,.29],surf:`paint`}),...[-.25,.25].map(e=>V(U(.012,.3,.012),r,{at:[.905,1.27,e],rot:[.5,0,.29]})),V(U(.02,.32,.7),0x9fc4c6,{at:[-.245,1.36,0],surf:`glass`}),V(X(1.12,.12,1.32,.45),n,{at:[.26,1.74,0]}),V(X(.18,.03,1.2,.45),n,{at:[.84,1.675,0],rot:[0,0,-.2]}),...$(e=>[V(q([[-.24,1.8,e*.5],[-.24,1.92,e*.52],[.74,1.92,e*.52],[.74,1.8,e*.5]],.016,30),r,{surf:`metal`})]),...Q(6,e=>V(W(.012,.012,1.04,6),r,{at:[-.18+e*.175,1.86,0],rot:[1.57,0,0],surf:`metal`})),V(W(.095,.095,.98,14),7306574,{at:[-.1,1.97,0],rot:[1.57,0,0],surf:`cloth`}),...$(e=>[V(K(.1,.014,6,14),5913125,{at:[-.1,1.97,e*.28],surf:`leather`})]),V(X(.52,.17,.42,.25),9064239,{at:[.36,1.96,.16],surf:`leather`}),...$(e=>[V(Ey([[.36+e*.15,1.88,.385],[.36+e*.15,2.05,.383],[.36+e*.15,2.055,-.06]],.04,.012),5913125,{surf:`leather`}),V(U(.05,.035,.012),x6,{at:[.36+e*.15,1.97,.395],surf:`metal`})]),V(q([[.31,2.05,.3],[.32,2.09,.3],[.4,2.09,.3],[.41,2.05,.3]],.011,12),5913125,{surf:`leather`}),V(U(1.85,.06,1.3),6110504,{at:[-1.2,.68,0]}),...Q(3,e=>[...$(t=>[V(U(1.82,.125,.045),0x9b6a3e,{at:[-1.2,.78+e*.145,t*.64],jitter:.006,seed:e+2+t})]),V(U(.045,.125,1.26),0x9b6a3e,{at:[-2.1,.78+e*.145,0],jitter:.006,seed:e})]),...$(e=>Q(4,t=>[V(U(.055,.5,.03),4157296,{at:[-2.03+t*.55,.92,e*.675],surf:`paint`}),...Q(3,n=>V(G(.012),0xc6cdd0,{at:[-2.03+t*.55,.78+n*.145,e*.695],surf:`metal`}))])),...$(e=>[V(W(.035,.035,.02,10),0xc8231a,{at:[-2.14,.74,e*.45],rot:[0,0,1.57],surf:`gloss`}),V(q([[-2.12,1.12,e*.6],[-2.17,.98,e*.61],[-2.12,.86,e*.62]],.009,10),8359059)]),...db(-1.72,.95,.12,.56,.46,.5,.1),...db(-1.08,.9,-.22,.46,.36,.44,-.12,0xa57545),V(X(.17,.44,.34,.25),7306574,{at:[-.48,.94,.32],surf:`paint`}),...$(e=>[V(U(.18,.025,.36),5595451,{at:[-.48,.94,.32],rot:[e*.75,0,0],surf:`paint`})]),V(W(.03,.03,.06,10),3356987,{at:[-.48,1.18,.42]}),V(q([[-.48,1.15,.2],[-.48,1.22,.22],[-.48,1.22,.33],[-.48,1.15,.35]],.014,12),7306574,{surf:`paint`}),V(X(.42,.26,.32,.48),0xc7b083,{at:[-1.1,.84,.36],jitter:.03,surf:`cloth`}),...Q(3,e=>V(K(.14-e*.008,.024,8,16),0xc9a56a,{at:[-1.66,1.21+e*.035,.1],rot:[1.57,0,0],surf:`straw`})),V(K(.24,.095,12,20),2829101,{at:[-.36,1.05,-.28],rot:[0,1.57,0],surf:`rubber`}),V(W(.16,.16,.06,14),0xe9dcc0,{at:[-.36,1.05,-.28],rot:[0,0,1.57],surf:`paint`}),V(q([[-.3,.42,.45],[-1.6,.36,.47],[-2.1,.34,.47]],.032,16,!1,9),7037536,{surf:`metal`}),...$(e=>[V(U(.02,.24,.26),2303786,{at:[-1.78,.36,e*.6],surf:`rubber`})]),V(U(.02,.12,.3),0xf4eedd,{at:[-2.14,.6,0],surf:`plain`})]))}();e.position.set(x8,t.originalAt(x8),-3.4),e.scale.setScalar(1.25),a.add(e)}for(let e of t.obstacles)this.addObstacle(e);for(let e=0;e<6;e++){let e=new bs(new Eu(.86,1,28),new ns({transparent:!0,opacity:0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.visible=!1,a.add(e),this.pulses.push({mesh:e,t:1})}this.cursor=new bs(new Eu(.82,1,24),new ns({color:0xffffff,transparent:!0,opacity:.85,depthTest:!1})),this.cursor.rotation.x=-Math.PI/2,this.cursor.renderOrder=10,this.cursor.visible=!1,a.add(this.cursor)}addObstacle(e){let t=new gv(e.seed*1e6),n;if(e.kind===`rock`)n=H([V(xy(1,e.seed*90,5),t.pick([9209470,8157556,0x9a9084]),{scale:[e.rx*1.02,e.ry*1.04,.72]})]);else{let r=t=>[t*e.rx,Math.sin(t*4+e.seed*9)*.09,Math.cos(t*3+e.seed*5)*.03],i=[],a=(e,t,n,r)=>{let a=new I(t[0]-e[0],t[1]-e[1],t[2]-e[2]),o=new yr().setFromQuaternion(new pn().setFromUnitVectors(new I(0,1,0),a.clone().normalize()));i.push(V(W(r,n,a.length()*1.12,7),8084798,{at:[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],rot:[o.x,o.y,o.z],surf:`wood`}))},o=t=>e.ry*(1-Math.abs(t)*.72);for(let e=0;e<16;e++){let t=e/16*2-1,n=(e+1)/16*2-1;a(r(t),r(n),o(t),o(n))}for(let n=0;n<6;n++){let i=r(t.range(-.8,.8)),o=n%2?1:-1,s=[i[0]+t.range(.08,.2)*o,i[1]-t.range(.08,.22),i[2]+.03],c=[s[0]+t.range(-.08,.12),s[1]-t.range(.06,.2),s[2]];a(i,s,e.ry*.3,e.ry*.2),a(s,c,e.ry*.2,e.ry*.06)}n=H(i)}let r=o2(n);if(r.position.set(e.x,e.y,e.kind===`rock`?-.34:.02),this.scene.add(r),this.obstacles.set(e,r),e.kind===`rock`){let e=new bs(n,r.material);e.position.set(0,0,-1.35),r.add(e)}}removeObstacle(e){let t=this.obstacles.get(e);t&&(this.scene.remove(t),t.geometry.dispose(),this.obstacles.delete(e)),this.dirt.burst({x:e.x,y:e.y+e.ry,count:e.kind===`rock`?34:16,colors:e.kind===`rock`?[9209470,0xa8a197,7170404]:[9267783,6965808],speed:3.4,up:4,size:.2,life:1.1,spread:e.rx})}nudgeObstacle(e){let t=this.obstacles.get(e);t&&(t.rotation.z=(Math.random()-.5)*.09)}syncFinds(e,t){for(let n of e){let e=this.finds.get(n);if(n.collected){e&&(this.scene.remove(e),b2(e),this.finds.delete(n));continue}if(Math.abs(n.x-t)>25)continue;let r=b8(this.terrain,n);!e&&r>.04&&(e=y2(n.def,n.item.condition,this.engine.env),e.scale.setScalar(n.def.size),e.rotation.set(-.25,n.bias*.7,n.bias*.5),this.scene.add(e),this.finds.set(n,e)),e&&(e.visible=r>.02,e.position.set(n.x,n.y,-1.15),r>.3&&n.def.rarity!==`junk`&&Math.random()<.05&&this.glow.burst({x:n.x,y:n.y+n.def.size,count:1,colors:[0xfff3b8,0xffd75a],speed:.4,up:.7,size:.09,life:.7,gravity:0,spread:n.def.size*2}))}}spoil(e,t,n){let r=this.mounds.find(t=>Math.abs(t.x-e)<1.5);r||((r={mesh:o2(H([V(xy(1,e,5),n,{scale:[1.35,.5,.55],surf:`stone`}),...Array.from({length:22},(e,t)=>{let r=t*2.4,i=.75+t%5*.14;return V(xy(.05+t%4*.025,t+1,2),n,{at:[Math.cos(r)*1.3*i,.06,Math.sin(r)*.55*i],surf:`stone`})})])),x:e,vol:0}).mesh.position.set(e,this.terrain.originalAt(e)-.05,-2.8),this.scene.add(r.mesh),this.mounds.push(r)),r.vol+=t,r.mesh.scale.setScalar(Math.min(1.25,r.vol**.42*.72))}flag(e,t){let n=o2(H([V(W(.022,.022,.9,5),6964524,{at:[0,.45,0]}),V(U(.34,.22,.02),t%2?0xe2574c:0xf0b93a,{at:[.18,.78,0],sway:.02})]));return n.position.set(e,this.terrain.originalAt(e),-2.1),this.scene.add(n),n}pulse(e,t,n,r){let i=this.pulses[this.nextPulse++%this.pulses.length];i.t=0,i.mesh.visible=!0,i.mesh.position.set(e,t+.05,-1.15),i.mesh.userData.s=.35+n*.75;let a=i.mesh.material;r===void 0?a.color.setHSL(.16-n*.14,1,.6):a.color.set(r)}update(e,t,n,r,i,a){this.t+=e;let o=this.terrain.consumeDirty();o&&(this.terrainMesh.update(o),this.scenery.trimGrass(o)),this.scenery.update(e,t.x,t.aspect,i,a),this.dirt.update(e,e=>this.terrain.heightAt(e)),this.glow.update(e);let s=xv(.55,1,i),c=1-xv(0,.3,i);this.sun.color.set(this.loc.theme.sun).lerp(ox,.3*(1-s)).lerp(sx,Math.max(s*.75,c*.25)),this.sun.intensity=(5.6-s*1.6)*(1-a*.965),this.scene.environmentIntensity=(.7-s*.2)*(1-a*.74),this.hemi.intensity=.25+a*.75,this.hemi.color.set(0xcfe2ff).lerp(cx,a);let l=Math.round(t.x*2)/2,u=Math.min(36,t.view*t.aspect/2*1.35+5),d=this.sun.shadow.camera;Math.abs(d.right-u)>.5&&(d.left=-u,d.right=u,d.updateProjectionMatrix()),this.sun.position.set(l-15+xv(.42,.82,i)*28,16-s*8-c*2,9.5),this.sun.target.position.set(l,-1,-2),this.lantern&&(this.lanternFill=a,this.lantern.position.set(n,r+1.9,1.1),this.lantern.intensity=this.lanternFill*(34+Math.sin(this.t*13)*1.6));for(let t of this.pulses)t.mesh.visible&&(t.t+=e*2.6,t.t>=1?t.mesh.visible=!1:(t.mesh.scale.setScalar(yv(.2+t.t)*t.mesh.userData.s),t.mesh.material.opacity=.9*(1-t.t)))}dispose(){this.terrainMesh.dispose(),this.scenery.dispose(),this.dirt.dispose(),this.glow.dispose(),this.sun.shadow.map?.dispose(),this.skyLight.dispose(),this.finds.forEach(b2),this.scene.traverse(e=>{e.isMesh&&e.geometry.dispose()})}},ux={...fv[0],id:`town`,name:`Tinker's Rest`,width:110,roughness:0,rocks:1,roots:.4,theme:{...fv[0].theme,skyTop:6005700,skyBottom:0xffe3b8,sun:0xffe7bd,hills:[8299355,0x9ab676,0xb9cda2],grassAmount:.8,props:[[`oak`,14],[`birch`,14],[`bush`,12],[`pine`,16]]}},dx=[{id:`home`,label:`Home`,sub:`Journal and accounts`,x:37.6,w:4,h:4.6},{id:`workshop`,label:`Workshop`,sub:`Restore finds`,x:43.1,w:4.2,h:4.2},{id:`shop`,label:`Equipment Shop`,sub:`Detectors and tools`,x:48.8,w:4.6,h:4.3},{id:`pawn`,label:`Pawn Shop`,sub:`Sell and appraise`,x:54.2,w:4,h:5},{id:`auction`,label:`Auction House`,sub:`Rare finds only`,x:59.8,w:4.8,h:4.6},{id:`museum`,label:`Museum`,sub:`Donate finds`,x:66,w:5.6,h:5.4},{id:`land`,label:`Land Office`,sub:`Choose a site`,x:71.9,w:4.4,h:5.4}],fx=class{engine;world;terrain=new v8(ux,4242);character=new _6;player;meshes=new Map;hover=null;t=0;dir=1;title=!1;constructor(e,t){this.engine=e,this.world=new lx(ux,this.terrain,4242,e,{truck:!1,lantern:!1,shadows:t,keepClear:(e,t)=>e>34&&e<75.5&&t>-7.2});for(let e of dx){let t=p8(e.id);t.position.set(e.x,0,-4.7),this.world.scene.add(t),this.meshes.set(e.id,t)}this.player=new h8(52,this.terrain),this.world.scene.add(this.character.group),this.character.setPack(0);let n=e.rig;n.limits=[30,80],n.minView=8,n.maxView=40,this.fit(),n.snap()}setHover(e){this.hover=e}setPack(e){this.character.setPack(e)}fit(){let e=this.engine.rig;e.targetView=Math.max(13,40.5/e.aspect),e.tx=54.8,e.ty=e.targetView*Math.max(this.title?.02:.235,.55-.317*(innerWidth/innerHeight))}update(e){this.t+=e,this.fit(),this.player.x>72?this.dir=-1:this.player.x<38&&(this.dir=1);let t=this.hover?dx.find(e=>e.id===this.hover).x:null,n=t===null?Math.sin(this.t*.35)>.1?this.dir:0:Math.abs(t-this.player.x)>.3?Math.sign(t-this.player.x):0;this.player.update(e,n,t===null?.45:1.5,2),this.character.update(e,{x:this.player.x,y:this.player.y,vx:this.player.vx,facing:this.player.facing,climbing:!1,tool:`none`,coil:new I,sweeping:!1,signal:0,dig:null,stroke:0,cheer:0});for(let[t,n]of this.meshes){let r=Sv(n.scale.x,this.hover===t?1.07:1,14,e);n.scale.setScalar(r)}this.engine.rig.update(e),this.world.update(e,this.engine.rig,this.player.x,this.player.y,.32,0)}rect(e){let{rig:t,width:n,height:r}=this.engine,i=t.project(new I(e.x-e.w/2,e.h,-4.7),n,r),a=t.project(new I(e.x+e.w/2,0,-3.2),n,r);return{x:i.x,y:i.y,w:a.x-i.x,h:a.y-i.y}}dispose(){this.world.dispose(),this.meshes.forEach(e=>e.geometry.dispose())}},px=(e,t)=>`<img class="thumb r-${iv(t.defId).rarity}" src="${e.preview.thumb(t.defId,t.condition)}" alt="">`;function mx(e,t,n){let r=iv(t.defId);return`<li class="item">${px(e,t)}<div class="item-main"><b>${r.name}</b><small><span style="color:${E0[r.rarity].color}">${E0[r.rarity].name}</span>, ${y4(t.condition).toLowerCase()}${t.restored?`, restored`:``}</small></div>
    <div class="item-value"><b>${b4(i4(e.profile,t))}</b><small>${t.appraised?`Appraised`:`Estimate`}</small></div><div class="item-actions">${n}</div></li>`}var hx=(e,t)=>`<div class="empty"><b>${e}</b><p>${t}</p></div>`,gx=(e,t,n,r={})=>`<button class="btn ${r.cls??``}" data-act="${e}" data-arg="${t}" ${r.off?`disabled`:``} ${r.title?`title="${r.title}"`:``}>${n}</button>`,_x=14,vx=class{ctx;root=document.createElement(`div`);q=e=>this.root.querySelector(e);ex;level=0;hold=0;shownId=`--`;label=``;strip;scan=null;scanned=new Set;last=new Map;onPause=()=>{};onBag=()=>{};constructor(e){this.ctx=e,this.root.className=`hud`,this.root.hidden=!0}mount(e){this.ex=e,this.level=0,this.scanned.clear(),this.last.clear();let t=e.detector,n=(e,t)=>`<img src="${this.ctx.preview.thumbOf(e,t)}" alt="">`,r=(e,t,n,r)=>`<button class="slot" data-slot="${e}" title="${n}">${r}<kbd>${t}</kbd></button>`;this.root.innerHTML=`
      <div class="hud-top"><div class="purse"><b data-h="money"></b><small>Finds <span data-h="finds"></span></small></div>
        <div class="day"><div class="day-row"><span data-h="place">${e.loc.name}</span><b data-h="time"></b></div><canvas data-h="strip" width="720" height="44"></canvas></div>
        <div class="hud-right"><button class="round" data-h="bag" title="Backpack (Tab)"><span data-h="slots"></span><small>Backpack</small></button><button class="round pause" data-h="pause" title="Pause (Esc)" aria-label="Pause"><i></i><i></i></button></div></div>
      <div class="hud-bottom"><div class="tools">${r(`detector`,`1`,t.name,n(t.id,()=>u3(t)))}${r(`digger`,`2`,e.digger.name,n(e.digger.id,()=>d3(e.digger)))}${e.digger.id===`s1`?``:r(`trowel`,`3`,`Hand Trowel`,n(`s1`,()=>d3(C2[0])))}
          <div class="stamina" title="Stamina"><i data-h="stamina"></i></div></div>
        <div class="device" style="--dc:#${t.color.toString(16).padStart(6,`0`)}"><div class="device-head"><span>${t.name}</span>${t.canDiscriminate?`<button data-h="disc" title="Mute iron (Q)"></button>`:``}</div>
          <div class="leds">${Array.from({length:_x},(e,t)=>`<u style="--i:${t}"></u>`).join(``)}</div>
          <div class="readout">${t.idError===null?``:`<b class="vdi" data-h="id">--</b>`}<span data-h="label"></span>${t.showsDepth?`<span class="deep" data-h="depth"></span>`:``}</div>${t.groundScan?`<canvas data-h="scan" width="300" height="110"></canvas>`:``}</div>
        <div class="hud-spacer"></div></div>
      <div class="bubble" data-h="bubble" hidden></div><div class="pin-arrow" data-h="pin" hidden><i></i></div><div class="dusk"></div>`,this.strip=this.q(`[data-h=strip]`),this.scan=t.groundScan?this.q(`[data-h=scan]`):null,this.root.querySelectorAll(`button`).forEach(e=>{e.tabIndex=-1}),this.root.querySelectorAll(`.slot`).forEach(t=>t.addEventListener(`click`,()=>e.setTool(t.dataset.slot))),this.q(`[data-h=pause]`).addEventListener(`click`,()=>this.onPause()),this.q(`[data-h=bag]`).addEventListener(`click`,()=>this.onBag()),t.canDiscriminate&&this.q(`[data-h=disc]`).addEventListener(`click`,()=>e.toggleDiscrimination()),this.root.hidden=!1}unmount(){this.root.hidden=!0,this.root.innerHTML=``}text(e,t){let n=this.q(`[data-h=${e}]`);n&&this.last.get(n)!==t&&(this.last.set(n,t),n.textContent=t)}update(e,t){let n=this.ex,r=n.reading;this.text(`money`,_4(this.ctx.profile.money)),this.text(`finds`,`about ${_4(n.estimatedValue)}`);let i=n.elapsed>n.duration&&n.timeLeft>0;this.text(`time`,(e=>`${Math.floor(Math.max(0,e)/60)}:${String(Math.floor(Math.max(0,e)%60)).padStart(2,`0`)}`)(n.timeLeft)),this.q(`[data-h=time]`).classList.toggle(`low`,n.timeLeft<25),this.text(`place`,i?`After dark`:n.loc.name),this.text(`slots`,`${n.slots}/${n.capacity}`),this.q(`[data-h=bag]`).classList.toggle(`full`,n.slots>=n.capacity),this.root.querySelectorAll(`.slot`).forEach(e=>e.classList.toggle(`on`,e.dataset.slot===n.tool));let a=this.q(`[data-h=stamina]`);a.style.transform=`scaleX(${n.player.stamina/100})`,a.classList.toggle(`low`,n.player.stamina<25),this.root.classList.toggle(`late`,n.timeLeft<25),this.level=r.strength>this.level?Sv(this.level,r.strength,26,e):Sv(this.level,r.strength,5,e);let o=this.level<.05?0:Math.round(this.level*_x);this.root.querySelectorAll(`.leds u`).forEach((e,t)=>e.classList.toggle(`on`,t<o)),r.strength>.2&&r.label?(this.hold=1.1,this.label=r.label+(r.size?`, ${r.size.toLowerCase()}`:``),r.id!==null&&(this.shownId=String(r.id).padStart(2,`0`)),r.depth!==null&&this.text(`depth`,`${r.depth.toFixed(1)} m`)):(this.hold-=e)<=0&&(this.shownId=`--`,this.label=r.label||(n.tool===`detector`?n.sweeping?`No signal`:`Hold Space to sweep`:`${n.activeDigger.name}`),n.detector.showsDepth&&this.text(`depth`,`-- m`)),this.text(`label`,this.label),n.detector.idError!==null&&this.text(`id`,this.shownId),n.detector.canDiscriminate&&this.text(`disc`,n.discriminate?`Q: iron muted`:`Q: all metals`);let s=this.q(`[data-h=bubble]`),c=n.nearest?{t:`<kbd>E</kbd> Pick up`,x:n.nearest.x,y:n.nearest.y+n.nearest.def.size+.55}:n.atTruck&&n.elapsed>4&&!n.sweeping?{t:`<kbd>E</kbd> Drive home`,x:4.2,y:n.terrain.originalAt(4.2)+2.2}:null;if(s.hidden=!c,c){this.last.get(s)!==c.t&&(this.last.set(s,c.t),s.innerHTML=c.t);let e=t(c.x,c.y,-1.15);s.style.transform=`translate(${e.x}px,${e.y}px) translate(-50%,-100%)`}let l=this.q(`[data-h=pin]`);if(l.hidden=!n.pinpoint,n.pinpoint){let e=n.player,r=t(e.x,e.y+2.35,-1.15);l.style.transform=`translate(${r.x}px,${r.y}px) rotate(${Math.atan2(-n.pinpoint.dy,n.pinpoint.dx)}rad)`,l.style.setProperty(`--c`,String(n.pinpoint.closeness)),l.classList.toggle(`near`,n.pinpoint.closeness>.75)}this.drawStrip(),this.scan&&this.drawScan()}drawStrip(){let e=this.strip.getContext(`2d`),t=this.ex,n=e=>8+e/t.terrain.width*704;e.clearRect(0,0,720,44),e.fillStyle=`rgba(255,255,255,.95)`,e.fillRect(8,25,704,2);for(let r=0;r<=t.terrain.width;r+=5)e.fillRect(n(r)-.75,r%20?20:15,1.5,r%20?5:10);if(t4(this.ctx.profile,`historicalMaps`))for(let r of t.deposit.hotSpots){let t=n(r.x-r.half),i=n(r.x+r.half)-t;e.fillStyle=`rgba(255,214,92,.9)`,e.fillRect(t,22,i,8)}e.fillStyle=`#fff`;for(let r=0;r<180;r++){let i=r/180*t.terrain.width,a=t.terrain.depthAt(i);a>.12&&e.fillRect(n(i),27,4,Math.min(15,4+a*4))}t.flags.forEach(t=>{e.fillStyle=`#ff5a45`,e.fillRect(n(t)-1,6,2,19),e.beginPath(),e.moveTo(n(t),6),e.lineTo(n(t)+11,10),e.lineTo(n(t),14),e.fill()}),e.fillStyle=`#fff`,e.beginPath(),e.roundRect(n(4.2)-8,13,10,9,1),e.roundRect(n(4.2)+1,16,7,6,1),e.fill(),e.fillStyle=`#c8231a`,e.strokeStyle=`#fff`,e.lineWidth=2.5,e.beginPath(),e.arc(n(t.player.x),26,8,0,7),e.fill(),e.stroke();let r=yv(t.elapsed/t.duration);e.fillStyle=`rgba(255,255,255,.35)`,e.fillRect(8,0,704,3),e.fillStyle=r<.85?`#fff`:`#ff5a45`,e.fillRect(8,0,704*(1-r),3)}drawScan(){let e=this.scan,t=e.getContext(`2d`),n=this.ex,r=e.width,i=e.height,a=n.player.x-5,o=r/10,s=i/8,c=n.elapsed;if(n.sweeping)for(let e=-1.6;e<=1.6;e+=.1)this.scanned.add(Math.round((n.player.x+n.player.facing+e)*10));t.fillStyle=`#18211b`,t.fillRect(0,0,r,i);for(let e=0;e<100;e++){let n=Math.round((a+e/10)*10);if(this.scanned.has(n)){t.fillStyle=`rgba(70,170,130,.22)`,t.fillRect(e*o/10,0,o/10+1,i),t.fillStyle=`rgba(120,230,180,.18)`;for(let r=1;r<8;r+=1.4)t.fillRect(e*o/10,r*s+Math.sin(n*.13+r*3)*4,o/10+1,1.5)}}for(let e of n.deposit.buried){if(e.collected||Math.abs(e.x-n.player.x)>5.4||!this.scanned.has(Math.round(e.x*10)))continue;let r=n.terrain.originalAt(e.x)-e.y;if(r>n.detector.maxDepth)continue;let i=(e.x-a)*o,l=r*s,u=(.22+e.def.size*.9)*o*(1+.05*Math.sin(c*5+e.x)),d=T0[e.def.metal].id,f=d<26?8:d<60?48:150,p=t.createRadialGradient(i,l,0,i,l,u);p.addColorStop(0,`hsla(${f},95%,70%,1)`),p.addColorStop(1,`hsla(${f},90%,45%,0)`),t.fillStyle=p,t.beginPath(),t.ellipse(i,l,u,u*.65,0,0,7),t.fill()}t.fillStyle=`#fff`,t.fillRect(r/2-1,0,2,7)}},yx=(e,t)=>`<div class="stat"><span>${e}</span><i class="pips">${[0,1,2,3,4].map(e=>`<u class="${t*5>e+.2?`on`:``}"></u>`).join(``)}</i></div>`,bx=`<svg class="map-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <rect width="100" height="100" fill="#eef1e6"/><path d="M0 70Q9 72 10 80T22 92T30 100H0z" fill="#bfdcea"/><path d="M0 74Q7 76 8 83T19 95T25 100H0z" fill="#9fcadf"/>
  <path d="M70 100Q72 78 100 70V100z" fill="#f0e2b4"/><path d="M38 100Q36 78 46 68T40 44T52 26T48 0" stroke="#8fc0da" stroke-width="1.3" fill="none"/>
  <path d="M30 30Q50 40 40 60T20 60Q10 44 30 30" fill="#e6e8c4"/><ellipse cx="46" cy="66" rx="12" ry="14" fill="#c5dcb0"/>
  <path d="M18 62Q26 54 31 40Q46 30 58 38Q66 46 72 60Q80 52 87 40Q80 26 63 16Q76 12 86 15M18 62Q30 64 44 60Q52 48 58 38M18 62Q12 72 14 82M72 60Q76 74 84 82" stroke="#c8231a" stroke-width=".5" stroke-dasharray="1.6 1" fill="none"/>
  ${[[70,14,26,15],[88,16,13,11],[26,46,13,15],[73,58,12,10],[88,40,9,8]].flatMap(([e,t,n,r],i)=>[1,.8,.61,.43,.26].map((a,o)=>`<path d="M${Array.from({length:28},(s,c)=>{let l=c/28*6.283,u=1+.09*Math.sin(l*3+i+o*.3)+.06*Math.sin(l*5+i*2);return`${(e+Math.cos(l)*n*a*u).toFixed(1)} ${(t+Math.sin(l)*r*a*u).toFixed(1)}`}).join(`L`)}z" fill="none" stroke="#c08a55" stroke-opacity=".55" stroke-width="${o===0?.32:.16}"/>`)).join(``)}${[[39,66],[43,70],[49,68],[52,63],[47,74],[41,76],[52,72],[37,58]].map(([e,t])=>`<path d="M${e} ${t}l2.1 4h-4.2z M${e} ${t+1.8}l2.5 4.2h-5z" fill="#5f9455"/>`).join(``)}${[[57,13,1.1],[68,11,1.4],[76,9,1],[91,10,1.2],[80,24,.8]].map(([e,t,n])=>`<path d="M${e-6*n} ${t}L${e} ${t-9*n}L${e+6*n} ${t}z" fill="#b9b6a8"/><path d="M${e-2*n} ${t-6*n}L${e} ${t-9*n}L${e+2*n} ${t-6*n}l-1.3 ${1.2*n}-1-${.9*n}-.9 ${n}z" fill="#ffffff"/>`).join(``)}</svg>`,xx=(e,t)=>`<div class="stat"><span>${e}</span><i class="pips">${[0,1,2,3,4,5].map(e=>`<u class="${t>e+.01?`on`:``}"></u>`).join(``)}</i></div>`,Sx=e=>[...e.profile.stash].sort((t,n)=>a4(e.profile,n)-a4(e.profile,t)),Cx=hx(`Nothing to show`,`Finds you bring home appear here.`),wx=e=>`<kbd>${e}</kbd>`,Tx=[{html:`Walk right with ${wx(`D`)} or ${wx(`→`)}`,done:e=>e.tutorial.moved>2.2},{html:`Hold ${wx(`Space`)} while you walk to sweep the detector`,done:e=>e.tutorial.swept>1.8},{html:`Keep sweeping. The beeps speed up as you get closer to metal`,done:e=>e.tutorial.heard},{html:`Stop where the beeps are fastest. <b>Hold the left mouse button</b> on the ground to dig`,done:e=>e.tutorial.dug>=4},{html:`Keep digging. If a metre down is empty, sweep again and adjust`,done:e=>!!e.nearest||e.tutorial.collected>0},{html:`Press ${wx(`E`)} to pick it up`,done:e=>e.tutorial.collected>0},{html:`You have until sunset. ${wx(`F`)} plants a flag, ${wx(`Tab`)} opens your backpack`,done:e=>e.tutorial.collected>1},{html:`To finish, press ${wx(`E`)} at the truck, or ${wx(`Esc`)} to drive home from anywhere`,done:e=>e.tutorial.collected>3}],Ex=class{onStep;root=document.createElement(`div`);i=-1;ex=null;wait=0;constructor(e){this.onStep=e,this.root.className=`coach`,this.root.hidden=!0}start(e){this.ex=e,this.i=0,this.wait=0,this.show()}stop(){this.ex=null,this.root.hidden=!0}show(){let e=Tx[this.i];this.root.hidden=!e,e&&(this.root.innerHTML=`<span>${this.i+1} of ${Tx.length}</span><p>${e.html}</p>`,this.root.classList.remove(`pop`),this.root.offsetWidth,this.root.classList.add(`pop`))}update(e){!this.ex||this.i>=Tx.length||(this.wait>0?(this.wait-=e,this.wait<=0&&(this.i++,this.root.classList.remove(`done`),this.show(),Tx[this.i]||this.stop())):Tx[this.i].done(this.ex)&&(this.wait=.55,this.root.classList.add(`done`),this.onStep()))}},e5={shop:function(e){let t=`detectors`,n=e.profile,r=e=>`
    <article class="gear ${e.equipped?`equipped`:``} ${e.owned?`owned`:``}">
      <img src="${e.img}" alt=""><h3>${e.name}</h3><p class="tagline">${e.tagline}</p><p class="perk">${e.perk}</p>${e.stats?`<div class="stats">${e.stats}</div>`:``}
      <footer>${e.equipped?`<span class="tag">In use</span>`:e.owned?e.act===`accessory`?`<span class="tag">Owned</span>`:gx(`equip-`+e.act,e.id,`Use`,{cls:`ghost`}):gx(`buy-`+e.act,e.id,e.locked??_4(e.price),{off:n.money<e.price||!!e.locked,cls:`gold`})}
      ${e.upkeep?`<small>${_4(e.upkeep)} per trip</small>`:``}</footer></article>`;return{title:`Equipment Shop`,subtitle:`Detectors, digging tools and field gear`,wide:!0,render(){return`<nav class="tabs">${[[`detectors`,`Detectors`],[`diggers`,`Digging tools`],[`accessories`,`Accessories`]].map(([e,n])=>`<button class="tab ${t===e?`on`:``}" data-act="tab" data-arg="${e}">${n}</button>`).join(``)}</nav><div class="gears">${(t===`detectors`?S2.map(t=>r({...t,img:e.preview.thumbOf(t.id,()=>u3(t)),owned:n.ownedDetectors.includes(t.id),equipped:n.detector===t.id,act:`detector`,stats:xx(`Depth`,t.maxDepth/7.5*6)+xx(`Clarity`,t.stability*6-1.8+t.tier*.32)+xx(`Reach`,(t.radius-.7)*4.6)})):t===`diggers`?C2.map(t=>r({...t,img:e.preview.thumbOf(t.id,()=>d3(t)),owned:n.ownedDiggers.includes(t.id),equipped:n.digger===t.id,act:`digger`,stats:xx(`Depth`,t.maxDepth/8*6)+xx(`Speed`,Math.min(6,t.bite/t.strokeTime*(t.radius/.4)*1.7+.4))+xx(`Care`,(1-t.roughness*1.9)*6)})):w2.map(t=>r({...t,img:e.preview.thumbOf(t.id,()=>function(e){let t=9067062,n=3093558,r=(e,t,n)=>[V(X(1.1,1.3,.6,.38),e,{jitter:.03,surf:`cloth`}),V(X(1.18,.55,.74,.32),t,{at:[0,.48,.02],jitter:.02,surf:`cloth`}),V(X(.72,.5,.26,.35),e,{at:[0,-.32,.36],surf:`cloth`}),V(X(.76,.18,.3,.3),t,{at:[0,-.12,.365],surf:`cloth`}),V(G(.035),E4,{at:[0,-.16,.53],surf:`metal`}),...[-.3,.3].flatMap(e=>[V(Ey([[e,.8,.05],[e,.74,.34],[e,.4,.43],[e,-.05,.38]],.1,.03),e3,{surf:`leather`}),V(U(.15,.11,.03),E4,{at:[e,.12,.44],surf:`metal`})]),...[-1,1].map(e=>V(X(.24,.6,.42,.4),t,{at:[e*.6,-.25,0],surf:`cloth`})),V(W(.2,.2,1.4,12),0xc7b083,{at:[0,.98,0],rot:[0,0,1.57],surf:`cloth`}),...[-1,1].flatMap(e=>[V(K(.205,.028,8,14),e3,{at:[e*.36,.98,0],rot:[0,1.57,0],surf:`leather`}),V(q(Array.from({length:22},(t,n)=>{let r=n*.72,i=.195*(1-n*.041);return[e*.7,.98+Math.sin(r)*i,Math.cos(r)*i]}),.02,60,!1,5),t,{surf:`cloth`})]),...n?[...[0,1,2].map(e=>V(K(.2-e*.012,.035,8,14),0xc9a56a,{at:[-.74,-.1,.1+e*.06],rot:[0,.4,0],surf:`straw`})),V(W(.09,.1,.25,12),0xffdf94,{at:[.8,-.05,.1],surf:`lamp`}),...[-.15,.15].map(e=>V(W(.11,.12,.07,12),0xb8372a,{at:[.8,-.05+e,.1],surf:`paint`}))]:[]],i=(e,t=0xe2c27c)=>V(q(e,.012,24,!1,5),t,{surf:`cloth`}),a={pinpointer:()=>[V(J([[0,.95],[.13,.94],[.17,.85],[.165,.5],[.13,.1],[.12,-.25]],32),0xe8742c,{surf:`paint`}),V(J([[.115,-.24],[.11,-.5],[.085,-.85],[.04,-.94],[0,-.95]],28),n,{surf:`rubber`}),...[0,1,2,3,4].map(e=>V(K(.112-e*.004,.012,8,14),S4,{at:[0,-.3-e*.07,0],rot:[1.57,0,0],surf:`rubber`})),...[0,1,2,3,4,5].map(e=>V(X(.17,.03,.05),S4,{at:[0,.12+e*.055,.115+e*.005],surf:`rubber`})),V(W(.07,.07,.05,12),S4,{at:[0,.62,.155],rot:[1.57,0,0],surf:`rubber`}),V(G(.045),0xffe27a,{at:[0,.62,.18],surf:`lamp`}),V(K(.17,.02,8,16),n,{at:[0,.84,0],rot:[1.57,0,0],surf:`rubber`}),V(q([[.1,.92,0],[.3,.98,.05],[.42,.6,.1],[.34,.1,.12],[.2,-.1,.1]],.022,40),e3,{surf:`leather`})],backpack1:()=>r(9071170,7032624,!1),backpack2:()=>r(4154480,3099991,!0),batteries:()=>[V(J([[0,-.92],[.5,-.92],[.54,-.86],[.52,-.7],[.42,-.62],[.3,-.6]],36),0xb8372a,{surf:`paint`}),V(J([[.3,-.6],[.4,-.35],[.4,0],[.28,.2]],32),0xffd879,{surf:`lamp`}),V(J([[.3,.17],[.46,.2],[.44,.27],[.28,.4],[.2,.52],[.1,.56],[0,.56]],36),0xb8372a,{surf:`paint`}),...[0,1,2,3].map(e=>{let t=e*1.57+.78;return V(q([[Math.cos(t)*.44,-.66,Math.sin(t)*.44],[Math.cos(t)*.49,-.2,Math.sin(t)*.49],[Math.cos(t)*.4,.22,Math.sin(t)*.4]],.018,14),w4,{surf:`metal`})}),...[-.42,0].map(e=>V(K(.475,.014,6,24),w4,{at:[0,e,0],rot:[1.57,0,0],surf:`metal`})),V(q([[-.44,.2,0],[-.5,.6,0],[-.25,.95,0],[.25,.95,0],[.5,.6,0],[.44,.2,0]],.02,40),w4,{surf:`metal`}),V(W(.035,.035,.3,10),t,{at:[0,.985,0],rot:[0,0,1.57]}),V(W(.05,.05,.06,12),E4,{at:[.35,-.8,.38],rot:[1.2,.7,0],surf:`metal`})],gloves:()=>[0,1].flatMap(e=>{let t=e?.42:-.42,n=e?0xc08a4a:0xa8743a,r=e*.2,a=e?1:-1;return[V(X(.56,.62,.26,.42),n,{at:[t,0,r],jitter:.02,surf:`leather`}),V(t2(J([[.24,0],[.28,-.12],[.36,-.4],[.35,-.42],[.26,-.12]],28),e=>{e.z*=.55}),7029286,{at:[t,-.22,r],surf:`leather`}),V(Ey([[t-.27,-.24,r+.1],[t,-.25,r+.17],[t+.27,-.24,r+.1]],.07,.025,[0,1,0]),e3,{surf:`leather`}),V(U(.07,.09,.03),E4,{at:[t+.08,-.25,r+.18],surf:`metal`}),...[0,1,2,3].flatMap(e=>{let a=t-.205+e*.137,o=.5-Math.abs(e-1.4)*.06;return[V(new gc(.068,.36,8,16),n,{at:[a,o,r],rot:[.12,0,(1.5-e)*.05],surf:`leather`}),i([[a,o-.32,r+.13],[a,o-.1,r+.075]])]}),V(new gc(.078,.3,8,16),n,{at:[t+a*.34,.08,r+.04],rot:[0,0,-a*.7],surf:`leather`}),V(X(.36,.3,.05,.4),0xd9a866,{at:[t,-.05,r+.12],surf:`leather`}),i([[t-.15,.06,r+.15],[t+.15,.06,r+.15]]),i([[t-.15,-.16,r+.15],[t+.15,-.16,r+.15]])]}),mineralScanner:()=>[V(X(.92,1.35,.28,.35),5205850,{surf:`paint`}),V(X(.98,1.41,.12,.45),n,{surf:`rubber`}),V(X(.76,.58,.08,.3),S4,{at:[0,.3,.13],surf:`gloss`}),V(U(.66,.48,.05),0xb7f0b0,{at:[0,.3,.15],surf:`lamp`}),V(q([[-.3,.2,.18],[-.18,.24,.18],[-.1,.46,.18],[-.02,.2,.18],[.08,.3,.18],[.16,.18,.18],[.3,.22,.18]],.012,50),2910778),...[0,1,2].map(e=>V(U(.62,.006,.05),8370298,{at:[0,.16+e*.13,.152]})),...[[-.22,0xe8742c],[.22,0xf0b93a]].flatMap(([e,t])=>[V(W(.12,.13,.1,14),t,{at:[e,-.3,.17],rot:[1.57,0,0],surf:`paint`}),V(U(.02,.1,.02),0xf4eedd,{at:[e,-.26,.225]}),...Array.from({length:9},(t,n)=>{let r=-.6+n*.54;return V(G(.011),0xf4eedd,{at:[e+Math.cos(r)*.17,-.3+Math.sin(r)*.17,.142]})})]),...[-.2,0,.2].map(e=>V(X(.12,.06,.05,.4),0xd9d2c2,{at:[e,-.54,.15],surf:`paint`})),V(W(.045,.05,.12,10),S4,{at:[.32,.72,0],surf:`rubber`}),V(W(.022,.022,.45,8),w4,{at:[.32,.95,0],surf:`metal`}),V(G(.05),0xe2574c,{at:[.32,1.19,0],surf:`paint`}),...[-1,1].flatMap(e=>[-1,1].map(t=>t3([e*.4,t*.6,.125],.022,[1.57,0,0])))],cleaningKit:()=>[...[0,1,2].map(e=>V(U(1.4,.11,.05),t,{at:[0,-.72+e*.12,.42]})),...[-1,1].flatMap(e=>[0,1,2].map(n=>V(U(.05,.11,.82),t,{at:[e*.69,-.72+n*.12,0]}))),V(U(1.4,.05,.84),7029286,{at:[0,-.77,0]}),...[-1,1].map(e=>V(U(.09,.38,.02),8359059,{at:[e*.62,-.6,.45],surf:`metal`})),...[-1,1].flatMap(e=>[-.12,.12].map(t=>t3([e*.62,-.6+t,.465],.02,[1.57,0,0]))),V(J([[0,-.6],[.2,-.6],[.22,-.55],[.22,0],[.17,.1],[.075,.16],[.075,.26]],28),9226198,{at:[-.36,.05,.05],surf:`gloss`}),V(W(.225,.225,.3,14),0xf4eedd,{at:[-.36,-.2,.05]}),V(U(.2,.05,.02),4158353,{at:[-.36,-.15,.275],surf:`plain`}),V(W(.085,.085,.13,12),n,{at:[-.36,.36,.05],surf:`rubber`}),V(xy(.3,4,3),0xf2c94c,{at:[.25,-.35,.16],scale:[1,.6,.7],surf:`straw`}),...[[.42,.25,-.3,0xc8513d],[.1,.2,.08,4158353]].flatMap(([e,t,n,r])=>[V(J([[0,-.7],[.035,-.68],[.05,-.3],[.035,.1],[.05,.3],[.045,.36]],18),r,{at:[e,t,-.15],rot:[0,0,n],surf:`paint`}),V(W(.055,.05,.13,10),E4,{at:[e-Math.sin(n)*.42,t+Math.cos(n)*.42,-.15],rot:[0,0,n],surf:`metal`}),V(J([[.05,0],[.075,.14],[.05,.27],[0,.33]],18),0xf0e2c4,{at:[e-Math.sin(n)*.48,t+Math.cos(n)*.48,-.15],rot:[0,0,n],surf:`straw`})]),V(Ey([[-.05,-.38,.4],[.02,-.33,.47],[.05,-.5,.5],[0,-.72,.49]],.32,.03),0xd97a5f,{surf:`cloth`})],appraisalKit:()=>[V(K(.5,.065,14,32),E4,{at:[-.1,.35,0],surf:`metal`}),V(K(.445,.02,8,32),0x9b7a30,{at:[-.1,.35,.05],surf:`metal`}),V(t2(G(.45,20,12),e=>{e.z*=.12}),0xc9ecf2,{at:[-.1,.35,0],surf:`gloss`}),V(Y([[-.24,.02],[-.16,.1],[.1,.24],[.08,.16]],.01,.002),0xffffff,{at:[-.18,.4,.055],surf:`gloss`}),V(W(.05,.06,.16,12),E4,{at:[.24,-.11,0],rot:[0,0,.65],surf:`metal`}),V(J([[0,-.4],[.075,-.38],[.1,-.25],[.075,0],[.085,.2],[.06,.32]],24),t,{at:[.47,-.42,0],rot:[0,0,.65],surf:`wood`}),V(J([[0,-.2],[.1,-.1],[.2,.05],[.14,.13],[0,.13]],8,!1),5886141,{at:[-.6,-.62,.22],rot:[.35,.3,.2],surf:`gloss`}),...[0,1,2].map(e=>V(W(.14-e*.03,.15-e*.03,.12,14),E4,{at:[-.18+e*.27,-.83,.2],surf:`metal`})),...[0,1,2].map(e=>V(G(.05),E4,{at:[-.18+e*.27,-.74,.2],surf:`metal`}))],historicalMaps:()=>[V(t2(new Tu(1.5,1.05,30,20),e=>{e.z=Math.sin(e.x*7)*.02+Math.abs((e.x+.75)%.5-.25)*.1+Math.sin(e.y*9+e.x*4)*.008}),0xe9d3a0,{rot:[-.2,0,.06],surf:`plain`,paint:(e,t)=>{let n=Math.sin(e.x*6+1)*.16-e.y;Math.abs(n)<.035?t.set(8368320):Math.abs(e.x)>.7||Math.abs(e.y)>.47?t.multiplyScalar(.72):t.multiplyScalar(.9+.12*Math.sin(e.x*11)*Math.sin(e.y*13))}}),...[-1,1].flatMap(e=>[V(W(.085,.085,1.12,12),0xd8bd85,{at:[e*.76,e*.045,.03],rot:[-.2,0,.06]}),...[-1,1].map(n=>V(J([[0,-.09],[.05,-.08],[.04,-.03],[.075,.02],[.05,.09],[0,.1]],16),t,{at:[e*.76-n*.036,e*.045+n*.63,.03-n*.12],rot:[-.2+(n<0?3.14:0),0,.06],surf:`wood`}))]),...[[-.45,.15],[-.1,.05],[.3,.3]].map(([e,t],n)=>V(K(.13-n*.02,.006,5,16),0x9a7148,{at:[e,t,.1],rot:[-.2,0,.06],scale:[1.2,.7,1],surf:`plain`})),...[.78,-.78].map(e=>V(X(.26,.05,.03),0xc0392b,{at:[.36,.02,.12],rot:[0,0,e],surf:`plain`})),...[0,1,2,3,4].map(e=>V(X(.09,.03,.02),8010538,{at:[-.42+e*.16,-.3+Math.sin(e)*.05+e*.05,.13],rot:[0,0,.35],surf:`plain`})),V(K(.17,.035,10,20),E4,{at:[.45,-.5,.25],rot:[-.3,0,0],surf:`metal`}),V(W(.16,.16,.05,14),0xf4eedd,{at:[.45,-.5,.24],rot:[1.27,0,0],surf:`plain`}),V(Y([[-.02,0],[0,.13],[.02,0],[0,-.13]],.012,.003),0xb8372a,{at:[.45,-.49,.28],rot:[-.3,0,-.6]})]},o=new fi;return o.add(o2(H(a[e]()))),o}(t.id)),owned:t4(n,t.id),act:`accessory`,locked:t.requires&&!t4(n,t.requires)?`Needs Canvas Rucksack`:void 0}))).join(``)}</div>`},act(r,i){if(r===`tab`){t=i,e.audio.click();return}r===`equip-detector`&&(n.detector=i,e.audio.click()),r===`equip-digger`&&(n.digger=i,e.audio.click());let a=r===`buy-detector`?function(e,t){let n=T2(t);return e.ownedDetectors.includes(t)||e.money<n.price?!1:(c4(e,`Bought ${n.name}`,-n.price),e.ownedDetectors.push(t),e.detector=t,!0)}(n,i):r===`buy-digger`?function(e,t){let n=E2(t);return e.ownedDiggers.includes(t)||e.money<n.price?!1:(c4(e,`Bought ${n.name}`,-n.price),e.ownedDiggers.push(t),e.digger=t,!0)}(n,i):r===`buy-accessory`?function(e,t){let n=w2.find(e=>e.id===t);return t4(e,t)||e.money<n.price||n.requires&&!t4(e,n.requires)?!1:(c4(e,`Bought ${n.name}`,-n.price),e.accessories.push(t),!0)}(n,i):null;a?(e.audio.purchase(),e.toast(`Bought. It's in the truck.`,`good`)):a===!1&&e.audio.deny(),e.save()}}},pawn:function(e){let t=e.profile;return{title:`Pawn Shop`,subtitle:`Pays 82% of market value, in cash`,wide:!0,render(){let n=Object.keys(ev).map(e=>{let n=n4(t,e),r=Math.round((n-1)*100);return`<li><span>${ev[e]}</span>${function(e){let t=e.length>1?e:[e[0],e[0]],n=t.map((e,n)=>`${(n/(t.length-1)*74).toFixed(1)},${(22-(e-.5)/1.3*22).toFixed(1)}`).join(` `),r=(22-.5/1.3*22).toFixed(1);return`<svg class="spark" viewBox="0 0 74 22"><line x1="0" x2="74" y1="${r}" y2="${r}"/><polyline points="${n}"/></svg>`}(t.market[e])}<b class="${r>4?`up`:r<-4?`down`:``}">${r>0?`+`:``}${r}%</b></li>`}).join(``),r=Sx(e),i=r.filter(e=>iv(e.defId).rarity===`junk`),a=r.map(n=>mx(e,n,`${n.appraised?``:gx(`appraise`,n.uid,`Appraise ${_4(o4(t,n))}`,{cls:`ghost`,off:t.money<o4(t,n),title:`Shows the exact value. Appraised items sell for more.`})}${gx(`sell`,n.uid,`Sell ${_4(a4(t,n))}`,{cls:`gold`})}`)).join(``);return`<div class="split"><section>${r.length?`<ul class="items">${a}</ul>`:Cx}</section>
        <aside><h3>Market prices</h3><p class="news">${t.headline}</p><ul class="market">${n}</ul>
        <p class="hint">Prices change after every trip.</p>
        ${i.length?gx(`junk`,``,`Sell scrap (${i.length})`,{cls:`ghost`}):``}${r.length>1?gx(`all`,``,`Sell all for ${_4(r.reduce((e,n)=>e+a4(t,n),0))}`,{cls:`gold`}):``}</aside></div>`},act(n,r){n===`sell`&&(e.toast(`Sold for ${_4(function(e,t){let n=l4(e,t);if(!n)return 0;let r=a4(e,n);return c4(e,`Sold ${iv(n.defId).name}`,r),r}(t,r))}`,`good`),e.audio.coins()),n===`junk`&&(e.toast(`Scrap sold for ${_4(u4(t,e=>iv(e.defId).rarity===`junk`))}`,`good`),e.audio.coins()),n===`all`&&(e.toast(`All sold for ${_4(u4(t,()=>!0))}`,`good`),e.audio.coins()),n===`appraise`&&(function(e,t){let n=e.stash.find(e=>e.uid===t);if(!n||n.appraised)return!1;let r=o4(e,n);return e.money<r?!1:(c4(e,`Appraised ${iv(n.defId).name}`,-r),n.appraised=!0,!0)}(t,r)?e.audio.uncover():e.audio.deny()),e.save()}}},auction:function(e){let t=e.profile;return{title:`Auction House`,subtitle:`Rare and legendary finds only`,render(){let n=Sx(e).filter(f4),r=Sx(e).filter(e=>!e.appraised&&[`rare`,`legendary`].includes(iv(e.defId).rarity)),i=t.auctions.map(t=>mx(e,t.item,`<span class="tag">Sells after next trip</span>`)).join(``);return`${i?`<h3>In the next sale</h3><ul class="items">${i}</ul>`:``}<h3>Ready to consign</h3>
        ${n.length?`<ul class="items">${n.map(t=>mx(e,t,gx(`consign`,t.uid,`Consign`,{cls:`gold`}))).join(``)}</ul>`:hx(`Nothing to consign`,r.length?`Your ${iv(r[0].defId).name} qualifies once the Pawn Shop has appraised it.`:`Bring rare or legendary finds that have been appraised.`)}
        <p class="hint">Lots sell for 72% to 175% of market value, less an 8% fee.</p>`},act(n,r){n===`consign`&&function(e,t){let n=e.stash.find(e=>e.uid===t);return!n||!f4(n)?!1:(l4(e,t),e.auctions.push({item:n,reserve:r4(e,n),settlesOn:e.day+1}),!0)}(t,r)&&(e.audio.purchase(),e.toast(`Consigned. It sells after your next trip.`,`info`),e.save())}}},museum:function(e){let t=e.profile;return{title:`Museum`,subtitle:`Complete a collection and the museum pays a grant`,wide:!0,render(){return`<div class="sets">${av.map(n=>{let r=t.setsClaimed.includes(n.id),i=n.items.filter(e=>t.museum.includes(e)).length;return`<section class="set ${r?`done`:``}"><header><div><h3>${n.name}</h3><p>${n.blurb}</p></div><b>${r?`Complete`:`${i} of ${n.items.length}, pays ${_4(n.reward)}`}</b></header><div class="cases">${n.items.map(n=>{let r=t.museum.includes(n),i=t.stash.filter(e=>e.defId===n).sort((e,n)=>a4(t,e)-a4(t,n))[0],a=r||t.journal[n];return`<div class="case ${r?`in`:``}"><img class="${a?``:`unknown`} ${r?``:`faded`}" src="${e.preview.thumb(n)}" alt=""><small>${a?iv(n).name:`Not found yet`}</small>${!r&&i?gx(`donate`,i.uid,`Donate`,{cls:`gold small`}):``}</div>`}).join(``)}</div></section>`}).join(``)}</div>`},act(n,r){if(n!==`donate`||!function(e,t){let n=e.stash.find(e=>e.uid===t);return!n||e.museum.includes(n.defId)?!1:(l4(e,t),e.museum.push(n.defId),!0)}(t,r))return;let i=function(e){let t=av.filter(t=>!e.setsClaimed.includes(t.id)&&t.items.every(t=>e.museum.includes(t)));for(let n of t)e.setsClaimed.push(n.id),c4(e,`Museum grant: ${n.name}`,n.reward);return t}(t);i.length?(e.audio.fanfare(`rare`),e.toast(`Collection complete. The museum paid ${_4(i[0].reward)}.`,`good`)):(e.audio.uncover(),e.toast(`Donated to the museum.`,`good`)),e.save()}}},land:function(e){let t=e.profile,n=[...fv].reverse().find(e=>t.permits.includes(e.id)&&t.money>=e.fee)??fv[0];return{title:`Land Office`,subtitle:`Permits and site fees`,wide:!0,render(){let e=t.permits.includes(n.id),r=t.money>=n.fee,i=T2(t.detector),a=E2(t.digger),o=n.mineralization>.55&&i.groundBalance<.6?`Your detector will give false signals in this ground.`:n.depthScale>1.2&&Math.min(i.maxDepth,a.maxDepth)<3?`The best finds here are deeper than your gear reaches.`:``;return`<div class="split map-split"><section class="map">${bx}${fv.map(e=>{let r=t.permits.includes(e.id);return`<button class="pin ${r?`open`:``} ${e.id===n.id?`on`:``}" style="left:${e.mapPos[0]}%;top:${e.mapPos[1]}%" data-act="pick" data-arg="${e.id}"><i></i><span>${e.name}${r?``:`<small>${_4(e.permit)}</small>`}</span></button>`}).join(``)}</section>
        <aside class="site"><h3>${n.name}</h3><p class="tagline">${n.blurb}</p><p>${n.history}</p>
        ${yx(`Value`,Math.min(1,.12+Math.log10((n.rarity.rare+n.rarity.legendary*6)*n.provenance)/2.6))}${yx(`Depth`,(n.depthScale-.6)/.85)}${yx(`Hard ground`,Math.min(1,(n.layers[1].hardness-.5)*.55+n.rocks*.1+n.roots*.09))}${yx(`False signals`,n.mineralization)}
        <p class="challenge">${n.challenge}</p>${o?`<p class="notice">${o}</p>`:``}
        <dl><dt>Site fee</dt><dd>${n.fee?_4(n.fee):`Free`}</dd><dt>Gear upkeep</dt><dd>${_4(p4(t))}</dd><dt>Daylight</dt><dd>${Math.floor(n.duration/60)}m ${n.duration%60}s</dd></dl>
        ${e?gx(`go`,n.id,r?`Drive there`:`Need ${_4(n.fee)}`,{cls:`gold big`,off:!r}):gx(`permit`,n.id,`Buy permit for ${_4(n.permit)}`,{cls:`gold big`,off:t.money<n.permit})}</aside></div>`},act(r,i){if(r===`pick`&&(n=pv(i),e.audio.click()),r===`permit`&&function(e,t){return e.permits.includes(t.id)||e.money<t.permit?!1:(c4(e,`Permit: ${t.name}`,-t.permit),e.permits.push(t.id),!0)}(t,n)&&(e.audio.fanfare(`uncommon`),e.toast(`You can now dig at ${n.name}.`,`good`),e.save()),r===`go`)return e.startExpedition(i),!1}}},workshop:function(e){let t=e.profile;return{title:`Workshop`,subtitle:`Restored finds sell for more`,render(){let n=Sx(e).filter(e=>iv(e.defId).rarity!==`junk`);return`<p class="notice ${t4(t,`cleaningKit`)?`good`:``}">${t4(t,`cleaningKit`)?`You have the Restoration Kit. Restoring always improves a find.`:`Without a Restoration Kit, restoring can also damage a find.`}</p>
        ${n.length?`<ul class="items">${n.map(n=>mx(e,n,`<div class="cond"><i style="width:${Math.round(n.condition*100)}%"></i></div>${n.restored?`<span class="tag">Restored</span>`:gx(`restore`,n.uid,`Restore ${_4(s4(t,n))}`,{cls:`gold`,off:t.money<s4(t,n)||n.condition>.97})}`)).join(``)}</ul>`:Cx}`},act(n,r){if(n!==`restore`)return;let i=d4(t,r);i===null?e.audio.deny():(i>=0?(e.audio.uncover(),e.toast(`Condition up ${Math.round(i*100)} points.`,`good`)):(e.audio.damage(),e.toast(`It went wrong. Condition down ${Math.round(-i*100)} points.`,`bad`)),e.save())}}},home:function(e){let t=`journal`,n=``,r=e.profile;return{title:`Home`,subtitle:`Your finds, records and accounts`,wide:!0,render(){let i=[[`journal`,`Journal`],[`stash`,`Stash (${r.stash.length})`],[`ledger`,`Ledger`]].map(([e,n])=>`<button class="tab ${t===e?`on`:``}" data-act="tab" data-arg="${e}">${n}</button>`).join(``),a=``;if(t===`journal`){let t=nv.filter(e=>r.journal[e.id]).length,i=nv.find(e=>e.id===n&&r.journal[e.id]);a=`<p class="count">${t} of ${nv.length} found</p><div class="journal">${nv.map(t=>{let i=r.journal[t.id];return`<button class="entry ${n===t.id?`on`:``}" data-act="entry" data-arg="${t.id}" ${i?``:`disabled`} style="--r:${E0[t.rarity].color}"><img class="${i?``:`unknown`}" src="${e.preview.thumb(t.id)}" alt=""><small>${i?t.name:`Not found`}</small></button>`}).join(``)}</div>
          ${i?`<div class="detail"><b>${i.name}</b><span style="color:${E0[i.rarity].color}">${E0[i.rarity].name}</span>${i.period?`<span>${i.period}</span>`:``}<span>Found ${r.journal[i.id].count}×</span><span>Best ${_4(r.journal[i.id].best)}</span><p>${i.desc}</p></div>`:``}`}else if(t===`stash`)a=r.stash.length?`<ul class="items">${r.stash.map(t=>mx(e,t,`<small>Pawn offer ${_4(a4(r,t))}</small>`)).join(``)}</ul>`:hx(`Nothing stored`,`Finds you bring home are kept here until you sell them.`);else{let e=r.stats;a=`<div class="tiles"><div><small>Net worth</small><b>${v4(m4(r))}</b></div><div><small>Earned</small><b class="up">${v4(e.earned)}</b></div><div><small>Spent</small><b class="down">${v4(e.spent)}</b></div><div><small>Trips</small><b>${e.expeditions}</b></div><div><small>Holes dug</small><b>${e.holes}</b></div><div><small>Best find</small><b>${e.bestFindName||`None yet`}</b></div></div>
          ${r.ledger.length?`<ul class="ledger">${r.ledger.map(e=>`<li><small>Day ${e.day}</small><span>${e.label}</span><b class="${e.amount>=0?`up`:`down`}">${e.amount>=0?`+`:``}${_4(e.amount)}</b></li>`).join(``)}</ul>`:``}`}return`<nav class="tabs">${i}</nav>${a}<footer class="row">${gx(`save`,``,`Save game`,{cls:`ghost`})}<small>Also saves after every purchase, sale and trip.</small></footer>`},act(r,i){e.audio.click(),r===`tab`&&(t=i),r===`entry`&&(n=i),r===`save`&&(e.save(),e.toast(`Saved.`,`good`))}}}},t5=class{root;ctx;hud;tutorial;layer=e=>{let t=document.createElement(`div`);return t.className=e,this.root.append(t),t};town;menu;host;toasts;reveal;fade;panel=null;onClosed=null;signs=new Map;townRef=null;revealDone=null;revealAt=0;purse=0;constructor(e,t){this.root=e,this.ctx=t,this.hud=new vx(t),this.tutorial=new Ex(()=>t.audio.uncover()),this.layer(`vignette`),e.append(this.hud.root,this.tutorial.root),this.town=this.layer(`town`),this.menu=this.layer(`menu`),this.host=this.layer(`modal`),this.reveal=this.layer(`reveal`),this.toasts=this.layer(`toasts`),this.fade=this.layer(`fade`);for(let e of[this.town,this.menu,this.host,this.reveal])e.hidden=!0;this.toasts.setAttribute(`role`,`status`),this.host.addEventListener(`click`,e=>{let t=e.target;if(t===this.host||t.closest(`[data-close]`)){this.panel?.closable!==!1&&this.closePanel();return}let n=t.closest(`[data-act]`);if(!n||!this.panel?.act)return;let r=this.panel;r.act(n.dataset.act,n.dataset.arg??``,n)!==!1&&this.panel===r&&this.renderPanel()}),this.host.addEventListener(`input`,e=>{let t=e.target;this.panel?.input?.(t.name,+t.value)}),this.reveal.addEventListener(`click`,()=>this.dismissReveal()),e.addEventListener(`pointerover`,e=>{e.target.closest?.(`button:not(:disabled)`)&&(document.body.style.cursor=``)})}get modalOpen(){return!this.host.hidden||!this.reveal.hidden}get revealing(){return!this.reveal.hidden}open(e,t=null){this.panel=e,this.onClosed=t,this.host.hidden=!1,this.host.innerHTML=``,this.renderPanel()}closePanel(){if(this.host.hidden)return;this.host.hidden=!0,this.host.innerHTML=``,this.panel=null,this.ctx.audio.click();let e=this.onClosed;this.onClosed=null,e?.(),this.refreshTown()}renderPanel(){let e=this.panel,t=this.host.querySelector(`.panel-body`),n=t?.scrollTop??0,r=e.render();t||(this.host.innerHTML=`<div class="panel ${e.wide?`wide`:``}" role="dialog" aria-label="${e.title}"><header class="panel-head"><div><h2>${e.title}</h2>${e.subtitle?`<p>${e.subtitle}</p>`:``}</div><b class="cash"></b>${e.closable===!1?``:`<button class="close" data-close aria-label="Close">×</button>`}</header><div class="panel-body"></div></div>`);let i=this.host.querySelector(`.panel-body`);i.innerHTML=r,i.scrollTop=n;let a=this.host.querySelector(`.cash`);a.hidden=e.closable===!1||!this.townRef,a.textContent=_4(this.ctx.profile.money)}showTown(e){this.townRef=e,this.menu.hidden=!0,this.town.hidden=!1,this.signs.clear(),this.town.innerHTML=`<div class="hud-top"><div class="purse"><b data-t="money"></b><small>Net worth <span data-t="worth"></span></small></div><div class="paper"><small data-t="day"></small><p data-t="news"></p></div><div class="hud-right"><button class="round pause" aria-label="Menu" data-t="menu"><i></i><i></i></button></div></div><div class="tip" data-t="tip"></div>`;for(let t of dx){let n=document.createElement(`button`);n.className=`sign`,n.innerHTML=`<span><b>${t.label}</b><small>${t.sub}</small></span>`;let r=()=>e.setHover(t.id),i=()=>e.setHover(null);n.addEventListener(`mouseenter`,r),n.addEventListener(`focus`,r),n.addEventListener(`mouseleave`,i),n.addEventListener(`blur`,i),n.addEventListener(`click`,()=>{this.ctx.audio.click(),this.open(e5[t.id](this.ctx))}),this.town.append(n),this.signs.set(t.id,n)}this.town.querySelector(`[data-t=menu]`).addEventListener(`click`,()=>this.onMenu()),this.purse=this.ctx.profile.money,this.refreshTown()}onMenu=()=>{};hideTown(){this.town.hidden=!0,this.townRef=null}refreshTown(){if(!this.townRef)return;let e=this.ctx.profile,t=(e,t)=>{this.town.querySelector(`[data-t=${e}]`).textContent=t};t(`worth`,_4(m4(e))),t(`day`,`Day ${e.day}`),t(`news`,e.headline);let n=e.stash.length>0,[r,i]=e.stats.expeditions===0?[`land`,`Start at the Land Office. Willow Park is free to dig.`]:n&&e.money<400?[`pawn`,`The Pawn Shop buys finds for cash.`]:e.money>=120&&e.digger===`s1`||e.money>=240&&e.detector===`d1`?[`shop`,`You can afford new gear at the Equipment Shop.`]:[`land`,``],a=this.town.querySelector(`[data-t=tip]`);a.textContent=i,a.hidden=!i,this.signs.forEach((e,t)=>e.classList.toggle(`hint`,!!i&&t===r))}updateTown(e){let t=this.townRef;this.purse+=(this.ctx.profile.money-this.purse)*Math.min(1,e*8),Math.abs(this.purse-this.ctx.profile.money)<.6&&(this.purse=this.ctx.profile.money),this.town.querySelector(`[data-t=money]`).textContent=_4(this.purse);for(let e of dx){let n=t.rect(e),r=this.signs.get(e.id);r.style.transform=`translate(${n.x}px,${n.y}px)`,r.style.width=`${n.w}px`,r.style.height=`${n.h}px`}}update(e){this.townRef&&!this.town.hidden&&this.updateTown(e),this.ctx.preview.update(e)}showMenu(e){this.hideTown(),this.menu.hidden=!1;let t=`root`,n=0,r=()=>{let r=e.slots(),i=r.map((e,t)=>({s:e,i:t})).filter(e=>e.s).sort((e,t)=>t.s.stats.expeditions-e.s.stats.expeditions)[0],a=`${i?`<button class="btn gold big" data-m="continue" data-i="${i.i+1}">Continue<small>Day ${i.s.day}, ${_4(i.s.money)}</small></button>`:``}<button class="btn ${i?``:`gold`} big" data-m="new">New game</button>${i?`<button class="btn big" data-m="load">Load game</button>`:``}<button class="btn big" data-m="settings">Settings</button>`,o=`<h2>${t===`new`?`New game`:`Load game`}</h2>${r.map((e,r)=>`<div class="save"><button class="btn ${n===r+1?`danger`:``}" data-m="slot" data-i="${r+1}" ${t===`load`&&!e?`disabled`:``}>${n===r+1?`Replace this save?`:e?`Day ${e.day}, ${_4(m4(e))}<small>Slot ${r+1}, ${e.stats.found} finds</small>`:`Slot ${r+1}<small>Empty</small>`}</button>${e&&t===`load`?`<button class="btn ghost" data-m="del" data-i="${r+1}">${n===-(r+1)?`Confirm`:`Delete`}</button>`:``}</div>`).join(``)}<button class="btn ghost" data-m="back">Back</button>`;this.menu.innerHTML=`<div class="title"><h1><span>Buried</span><span>Fortune</span></h1></div><div class="menu-box">${t===`root`?a:o}</div>`};this.menu.onclick=i=>{let a=i.target.closest(`[data-m]`);if(!a)return;this.ctx.audio.unlock(),this.ctx.audio.click();let o=+(a.dataset.i??0),s=a.dataset.m;if(s===`continue`)return e.continue(o);if(s===`settings`)return this.openSettings();if(s===`new`||s===`load`)t=s,n=0;else if(s===`back`)t=`root`,n=0;else if(s===`slot`){let r=e.slots()[o-1];if(t===`load`){if(r)return e.continue(o)}else if(!r||n===o)return e.create(o);else n=o}else s===`del`&&(n===-o?(e.remove(o),n=0):n=-o);r()},r()}hideMenu(){this.menu.hidden=!0}settingsHtml(){let e=this.ctx.settings;return`<div class="settings">${[`master`,`music`,`effects`,`detector`].map(t=>`<label><span>${{master:`Overall volume`,music:`Music`,effects:`Effects`,detector:`Detector`}[t]}</span><input type="range" name="${t}" min="0" max="1" step="0.05" value="${e[t]}"></label>`).join(``)}<label><span>Shadows</span>${gx(`shadows`,``,e.shadows?`On`:`Off`,{cls:`ghost`})}</label></div>`}onSettings=()=>{};settingsInput=(e,t)=>{this.ctx.settings[e]=t,this.onSettings(this.ctx.settings)};openSettings(e=null){this.open({title:`Settings`,render:()=>this.settingsHtml()+`<p class="hint">Shadows change when you next travel.</p>`,input:this.settingsInput,act:e=>{e===`shadows`&&(this.ctx.settings.shadows=!this.ctx.settings.shadows,this.onSettings(this.ctx.settings))}},e)}openPause(e,t,n){let r=[[`A D / ← →`,`Walk`],[`Space`,`Sweep detector`],[`Left mouse`,`Dig`],[`E`,`Pick up / drive home`],[`1 2 3`,`Switch tool`],[`Q`,`Mute iron`],[`F`,`Plant flag`],[`Tab`,`Backpack`],[`Wheel`,`Zoom`]];this.open({title:e===`field`?`Paused`:`Menu`,input:this.settingsInput,render:()=>`<div class="pause"><div class="col">${gx(`resume`,``,`Resume`,{cls:`gold big`})}${e===`field`?gx(`home`,``,`Drive home with your finds`,{cls:`big`}):``}${gx(`menu`,``,e===`field`?`Quit to menu and lose this trip`:`Save and quit to menu`,{cls:`ghost`})}</div>${this.settingsHtml()}<dl class="keys">${r.map(([e,t])=>`<dt><kbd>${e}</kbd></dt><dd>${t}</dd>`).join(``)}</dl></div>`,act:e=>{if(e===`resume`)return this.closePanel(),!1;if(e===`home`||e===`menu`)return this.onClosed=null,this.closePanel(),t[e](),!1;e===`shadows`&&(this.ctx.settings.shadows=!this.ctx.settings.shadows,this.onSettings(this.ctx.settings))}},n)}openBag(e,t){this.open({title:`Backpack`,subtitle:`${e.slots} of ${e.capacity} spaces used. Unload at the truck.`,render:()=>e.bag.length?`<ul class="items">${e.bag.map(e=>mx(this.ctx,e,gx(`drop`,e.uid,`Drop`,{cls:`ghost`}))).join(``)}</ul>`:hx(`Empty`,`Finds you pick up go in here.`),act:(t,n)=>{t===`drop`&&(e.dropFromBag(n),this.ctx.audio.click())}},t)}openResults(e,t){let n=this.ctx.profile,r=e.finds.reduce((e,t)=>e+a4(n,t),0),i=e.report.sales.reduce((e,t)=>e+t.price-t.fee,0),a=r-e.fee-e.upkeep,o=[...e.finds].sort((e,t)=>a4(n,t)-a4(n,e));this.open({title:e.late?`Sunset`:`Trip over`,subtitle:`${e.finds.length} find${e.finds.length===1?``:`s`} from ${e.place}`,closable:!1,render:()=>`<div class="haul">${o.map((e,t)=>`<figure style="--d:${t*60}ms" title="${iv(e.defId).name}">${px(this.ctx,e)}<figcaption>${b4(i4(n,e))}</figcaption></figure>`).join(``)||hx(`No finds`,`Try sweeping slower, and dig where the beeps are fastest.`)}</div>
        <ul class="ledger sum"><li><span>Pawn value of finds</span><b class="up">+${_4(r)}</b></li>${e.fee?`<li><span>Site fee, already paid</span><b class="down">-${_4(e.fee)}</b></li>`:``}${e.upkeep?`<li><span>Gear upkeep</span><b class="down">-${_4(e.upkeep)}</b></li>`:``}<li class="total"><span>${a>=0?`Estimated profit`:`Estimated loss`}</span><b class="${a>=0?`up`:`down`}">${a>=0?`+`:``}${_4(a)}</b></li>
        ${e.report.sales.map(e=>`<li><span>Auction: ${iv(e.item.defId).name} sold for ${_4(e.price)}</span><b class="up">+${_4(e.price-e.fee)}</b></li>`).join(``)}</ul>${i?`<p class="hint">Auction money has been added to your cash.</p>`:``}
        <footer class="row">${gx(`town`,``,`Back to town`,{cls:`gold big`})}</footer>`,act:e=>{if(e===`town`)return this.closePanel(),!1}},t)}showFind(e,t,n){let r=iv(e.defId),i=E0[r.rarity],a=b4(i4(this.ctx.profile,e));if(r.rarity!==`rare`&&r.rarity!==`legendary`){let o=document.createElement(`div`);return o.className=`card r-${r.rarity}`,o.style.setProperty(`--r`,i.color),o.innerHTML=`${px(this.ctx,e)}<div><small>${i.name}${t?`, <em>first one</em>`:``}</small><b>${r.name}</b><span>${a}</span></div>`,this.push(o,r.rarity===`junk`?1700:3e3),n()}this.revealDone=n,this.revealAt=performance.now(),this.reveal.hidden=!1,this.reveal.style.setProperty(`--r`,i.color),this.reveal.dataset.rarity=r.rarity,this.reveal.innerHTML=`<div class="rays"></div><div class="reveal-card"><div class="stage"></div><div class="label"><p class="rare-tag">${i.name}${t?`<em>First one found</em>`:``}</p><h2>${r.name}</h2><p class="desc">${r.desc}</p>
      <dl><div><dt>${e.appraised?`Value`:`Estimate`}</dt><dd>${a}</dd></div><div><dt>Condition</dt><dd>${y4(e.condition)}</dd></div><div><dt>Metal</dt><dd>${T0[r.metal].name}</dd></div><div><dt>Weight</dt><dd>${r.weight<1?`${Math.round(r.weight*1e3)} g`:`${r.weight} kg`}</dd></div>${r.period?`<div><dt>Period</dt><dd>${r.period}</dd></div>`:``}</dl><button class="btn gold big">Put it in the backpack</button></div></div>`,this.ctx.preview.start(e,this.reveal.querySelector(`.stage`))}dismissReveal(){if(this.reveal.hidden||performance.now()-this.revealAt<900)return;this.reveal.hidden=!0,this.ctx.preview.stop(),this.reveal.innerHTML=``,this.ctx.audio.pickup();let e=this.revealDone;this.revealDone=null,e?.()}push(e,t){for(this.toasts.append(e);this.toasts.children.length>4;)this.toasts.firstElementChild.remove();setTimeout(()=>e.classList.add(`out`),t),setTimeout(()=>e.remove(),t+350)}toast(e,t=`info`){let n=document.createElement(`div`);n.className=`toast ${t}`,n.textContent=e,this.push(n,2600)}async transition(e){this.fade.classList.add(`on`),await new Promise(e=>setTimeout(e,380));try{e()}finally{await new Promise(e=>setTimeout(e,120)),this.fade.classList.remove(`on`)}}},n5=26;function r5(e,t,n,r,i,a,o,s,c){let l=Math.max(.02,t-r),u=.85+a/99*.3,d=1-.55*c*(1-s.groundBalance),f=s.maxDepth*(.76+1.6*i)*u*d;if(l>=f)return 0;let p=s.radius*(.64+.14*l)+i,m=n+s.pinpointError*o*Math.min(1,l/1.1);return Math.exp(-1.6*((e-m)/p)**2)*(.3+.7*(1-(l/f)**1.8))}var i5=e=>.075+.85*(1-e)**1.7,a5=class{loc;profile;engine;input;audio;events;terrain;deposit;world;player;character=new _6;detector;digger;flags=[];bag=[];truck=[];tutorial={moved:0,swept:0,heard:!1,dug:0,collected:0};duration;tool=`detector`;timeLeft;elapsed=0;reading;sweeping=!1;discriminate=!1;pinpoint=null;nearest=null;atTruck=!1;holes=0;over=!1;coil=new I;beepIn=0;pinIn=0;stroke=0;digging=!1;struck=!1;cheer=0;stepIn=0;lastHoleX=-99;lastWarn=0;uncovered=new Set;rand;constructor(e,t,n,r,i,a,o,s){this.loc=e,this.profile=t,this.engine=r,this.input=i,this.audio=a,this.events=o,this.detector=T2(t.detector),this.digger=E2(t.digger),this.terrain=new v8(e,n),this.deposit=E8(e,this.terrain,n,t.day,!t.tutorialDone),this.terrain.populateObstacles(new gv(n+7),(e,t,n)=>this.deposit.buried.some(r=>Math.hypot(r.x-e,r.y-t)<n+r.def.size)),this.world=new lx(e,this.terrain,n,r,{truck:!0,lantern:t4(t,`batteries`),shadows:s,keepClear:e=>e>0&&e<9}),this.player=new h8(7.4,this.terrain),this.duration=e.duration,this.timeLeft=e.duration+(t4(t,`batteries`)?w0.lanternSeconds:0),this.character.setPack(t4(t,`backpack2`)?2:+!!t4(t,`backpack1`)),this.character.setDetector(this.detector),this.character.setDigger(this.digger),this.world.scene.add(this.character.group),this.reading=this.senseAt(this.player.x,this.player.y);let c=new gv(n+3);this.rand=()=>c.next();let l=r.rig;l.limits=[0,this.terrain.width],l.targetView=11,l.minView=7.5,l.maxView=17,this.follow(),l.snap(),a.setAmbience(e.theme.ambience)}get activeDigger(){return this.tool===`trowel`?C2[0]:this.digger}get capacity(){return(e=>t4(e,`backpack2`)?20:t4(e,`backpack1`)?12:7)(this.profile)}get slots(){return this.bag.reduce((e,t)=>e+iv(t.defId).slots,0)}get allFinds(){return[...this.truck,...this.bag]}get estimatedValue(){return this.allFinds.reduce((e,t)=>{let[n,r]=i4(this.profile,t);return e+(n+r)/2},0)}get dayProgress(){return yv(this.elapsed/this.duration)}get night(){return yv((this.elapsed-this.duration)/8)}senseAt(e,t){return function(e,t,n,r,i){let{detector:a,mineralization:o,time:s}=i,c=0,l=null,u=null,d=!1;for(let r of n){if(r.collected||Math.abs(r.x-e)>5)continue;let n=T0[r.def.metal].id,s=r5(e,t,r.x,r.y,r.def.size,n,r.bias,a,o);i.discriminate&&n<n5?s>.13&&(d=!0):s>c&&(c=s,l=r)}for(let n of r){if(Math.abs(n.x-e)>4)continue;let r=r5(e,t,n.x,n.y,n.size,40,n.bias,a,0)*(1-a.groundBalance)*1.05;r>c&&(c=r,l=null,u=n)}let f=o*(1-a.groundBalance)*.36*Math.max(0,vv(e*1.7+s*.25,3)),p=(1-a.stability)*.34*vv(s*5.3,7),m=c>.02?c+p*(.35+c):Math.max(0,f+p*.32);u&&(m*=.62+.38*vv(s*11,u.seed)),m=yv(m);let h={strength:m<.13?0:m,id:null,tone:`flat`,label:d?`Iron ignored`:``,depth:null,size:null,flaggedFalse:!1,rejected:d};if(m<.13)return h;if(!l&&!u)return{...h,label:`Ground noise`};if(u&&i.mineralScanner)return{...h,label:`False signal`,flaggedFalse:!0,strength:m*.5};let g=l?T0[l.def.metal].id:48+46*vv(s*6,u.seed+1),_=(a.idError??12)*vv(s*2.6,11)*(1.5-m),v=Math.round(yv(g+_,1,99)),y=a.tones===1?`flat`:v<n5?`low`:a.tones===2||v>=60?`high`:`mid`,b=a.idError===null?null:v,x=a.showsDepth&&l?Math.max(.1,(t-l.y)*(1+vv(s*.8,21)*(1-a.stability)*1.6)):null,S=l?.def.size??0;return{strength:m,id:b,tone:y,label:b===null?a.tones>1?v<n5?`Iron tone`:`Non-iron tone`:`Metal?`:v<14?`Iron`:v<n5?`Steel`:v<43?`Foil or nickel`:v<52?`Gold range`:v<60?`Lead`:v<72?`Bronze`:v<84?`Copper`:`Silver`,depth:x,size:a.showsSize&&l?S<.2?`small`:S<.34?`medium`:`large`:null,flaggedFalse:!1,rejected:d}}(e,t,this.deposit.buried,this.deposit.hotRocks,{detector:this.detector,mineralization:this.loc.mineralization,discriminate:this.discriminate,mineralScanner:t4(this.profile,`mineralScanner`),time:this.elapsed})}follow(){let e=this.engine.rig;e.tx=this.player.x+this.player.facing*1.2;let t=this.terrain.originalAt(this.player.x);e.ty=t*.5+this.player.y*.5-e.view*.02-(t-this.player.y)*.25}setTool(e){this.tool!==e&&(this.tool=e,this.stroke=0,this.digging=!1,this.audio.setMotor(!1),this.audio.click(),e!==`detector`&&this.character.setDigger(this.activeDigger))}key(e){e===`Digit1`?this.setTool(`detector`):e===`Digit2`?this.setTool(`digger`):e===`Digit3`?this.setTool(`trowel`):e===`KeyQ`?this.toggleDiscrimination():e===`KeyF`?this.plantFlag():e===`KeyE`&&(this.nearest?this.collect(this.nearest):this.atTruck&&this.finish(`home`))}toggleDiscrimination(){this.detector.canDiscriminate?(this.discriminate=!this.discriminate,this.audio.click(),this.events.toast(this.discriminate?`Iron muted. That includes iron relics.`:`All metals on.`,`info`)):this.events.toast(`This detector can't tell metals apart.`,`info`)}plantFlag(){let e=this.tool===`detector`?this.coil.x:this.player.x;this.flags.length>=12||this.flags.some(t=>Math.abs(t-e)<.5)||(this.flags.push(e),this.world.flag(e,this.flags.length),this.audio.click())}finish(e){this.over||(this.over=!0,this.audio.setMotor(!1),this.events.finished(e))}collect(e){if(e.collected)return;if(this.slots+e.def.slots>this.capacity){this.warn(e.def.slots>this.capacity?`Too big for your backpack.`:`Backpack full. Drop something (Tab) or unload at the truck.`);return}e.collected=!0,this.nearest=null,this.bag.push(e.item),this.tutorial.collected++,t4(this.profile,`appraisalKit`)&&(e.item.appraised=!0);let[t,n]=i4(this.profile,e.item),r=function(e,t,n,r){let i=e.journal[t.defId];return e.journal[t.defId]={count:(i?.count??0)+1,best:Math.max(i?.best??0,n)},e.stats.found+=1,n>e.stats.bestFind&&(e.stats.bestFind=n,e.stats.bestFindName=r),!i}(this.profile,e.item,Math.round((t+n)/2),e.def.name),i=e.def.rarity,a=i===`rare`||i===`legendary`;this.audio.pickup(),this.audio.fanfare(i),i!==`junk`&&(this.cheer=a?1.6:.7,this.world.glow.burst({x:e.x,y:e.y+.2,count:a?70:22,colors:[0xffd75a,0xfff3b8,0xffa93a],speed:a?3.4:1.8,up:a?6:3.4,size:.14,life:a?1.6:.9,gravity:7})),a&&this.engine.rig.addShake(i===`legendary`?.5:.25),this.events.found(e.item,r)}dropFromBag(e){let t=this.bag.findIndex(t=>t.uid===e);t>=0&&this.bag.splice(t,1)}warn(e){this.elapsed-this.lastWarn<1.6&&this.lastWarn||(this.lastWarn=this.elapsed,this.audio.deny(),this.events.toast(e,`bad`))}aimX(){let e=this.input.mouse,t=this.engine;return t.rig.unproject(e.x,e.y,t.width,t.height,-ex/2).x}update(e){if(this.over)return;if(this.elapsed+=e,this.timeLeft-=e,this.timeLeft<=0){this.timeLeft=0,this.finish(`time`);return}let t=this.player,n=this.input;n.sweep&&this.tool!==`detector`&&this.setTool(`detector`);let r=yv(this.aimX(),1,this.terrain.width-1),i=n.axis,a=(n.mouse.down||n.mouse.tapped)&&!n.sweep;if(n.mouse.tapped=!1,a&&this.stroke===0){let e=this.hoveredFind();e&&(this.collect(e),n.mouse.down=!1,a=!1)}a&&this.tool===`detector`&&this.setTool(`digger`);let o=this.activeDigger,s=!1;if(a){let e=r-t.x,n=t.y-this.terrain.heightAt(r),a=Math.abs(n)>1.1?.4:w0.player.reach;s=Math.abs(e)<=a,!i&&!s&&(i=Math.sign(e)),i&&(s=!1)}this.sweeping=n.sweep&&!a;let c=t4(this.profile,`gloves`)?w0.player.climbGloves:w0.player.climb;t.update(e,i,this.sweeping?w0.player.detectSpeed:1,c),this.tutorial.moved+=Math.abs(t.vx)*e,Math.abs(t.vx)>.6&&(this.stepIn-=Math.abs(t.vx)*e,this.stepIn<=0&&(this.stepIn=.87,this.audio.step(this.loc.maxSlope<2),this.loc.maxSlope<2&&this.world.dirt.burst({x:t.x,y:t.y+.05,count:2,colors:[this.loc.layers[0].color],speed:.5,up:.8,size:.08,life:.4}))),this.updateDigging(e,a&&s,r,o),this.terrain.settle(5),function(e,t,n){for(let r of t){if(r.collected)continue;let t=e.heightAt(r.x)+r.def.size*.75;r.y>t&&(r.y=Math.max(t,r.y-5*n))}}(this.terrain,this.deposit.buried,e),this.updateFinds(),this.updateDetector(e),this.updateTruck(),this.cheer=Math.max(0,this.cheer-e),this.follow(),this.render(e,r,a&&s)}hoveredFind(){let e=this.input.mouse,t=this.engine;for(let n of this.deposit.buried){if(n.collected||Math.abs(n.x-this.player.x)>2.2||b8(this.terrain,n)<.42)continue;let r=t.rig.project(new I(n.x,n.y,-1.15),t.width,t.height);if(Math.hypot(r.x-e.x,r.y-e.y)<Math.max(26,n.def.size*t.height/t.rig.view*1.2))return n}return null}updateDigging(e,t,n,r){let i=this.player,a=w0.stamina;if(r.powered&&this.audio.setMotor(t),!t&&this.stroke===0)this.digging=!1,i.stamina=Math.min(a.max,i.stamina+a.regen*e);else{if(this.digging=!0,this.stroke+=e/((e,t)=>e.strokeTime*(e.stamina>0&&t<4?w0.stamina.exhaustedSlowdown:1))(r,i.stamina),!this.struck&&this.stroke>=.72){this.struck=!0;let e=yv(n,i.x-w0.player.reach,i.x+w0.player.reach);this.strike(e,r)}this.stroke>=1&&(this.stroke=0,this.struck=!1)}}strike(e,t){let n=this.player,r=this.terrain;if(e<8.6){this.warn(`Too close to the truck to dig.`);return}let i=r.depthAt(e),a=function(e,t,n,r,i){let a=e.depthAt(n),o=a>r.maxDepth,s=r.bite/(1+a*w0.depthResistance)*(o?w0.beyondMaxDepthFactor:1),c=e.carve(n,r.radius,s,r.rockPower,r.rootPower),l=[];for(let a of t)a.collected||Math.abs(a.x-n)>r.radius*.7+a.def.size*.4||e.heightAt(a.x)<a.y+a.def.size*.8&&r.roughness>0&&i()<.35+r.roughness*.6&&(a.item.condition=yv(a.item.condition*(1-r.roughness*(.1+i()*.3)),.12,1),l.push(a));return{...c,x:n,depth:a,damaged:l,tooDeep:o}}(r,this.deposit.buried,e,t,this.rand);a.removed>.001&&this.tutorial.dug++,n.stamina=Math.max(0,n.stamina-t.stamina*(t4(this.profile,`gloves`)?.6:1)),i<.1&&Math.abs(e-this.lastHoleX)>1&&(this.holes++,this.lastHoleX=e,this.profile.stats.holes++);let o=this.loc.layers[a.layer].color,s=r.heightAt(e);a.hit?(this.audio.clank(),this.world.nudgeObstacle(a.hit),this.world.glow.burst({x:e,y:s+.1,count:5,colors:a.hit.kind===`rock`?[0xfff0b0,0xffc04a]:[0xd2a878],speed:2,up:2,size:.07,life:.3}),a.broke?(this.world.removeObstacle(a.broke),this.audio.crumble(),this.engine.rig.addShake(.16)):t.rockPower<1&&a.hit.kind===`rock`&&this.warn(`Rock. Dig around it, or buy a shovel that breaks stone.`)):this.audio.dig(a.layer,t.powered);let c=t.powered?5:7+Math.round(t.radius*14);this.world.dirt.burst({x:e,y:s+.12,count:c,colors:[o,o,i<.1?this.loc.theme.grass[0]:4008992],speed:1.8+t.radius,up:3.1+Math.min(1.8,i*.6),size:.13+t.radius*.07,life:.85,spread:t.radius}),a.removed>0&&this.world.spoil(e,a.removed,o),t.id===`s6`&&this.engine.rig.addShake(.07),a.tooDeep&&this.warn(`Too deep for the ${t.name}. You need a longer tool.`);for(let e of a.damaged)e.def.rarity===`junk`?this.audio.clank():(this.audio.damage(),this.warn(`You damaged a find. Use the trowel (3) up close.`),this.world.glow.burst({x:e.x,y:e.y+.1,count:8,colors:[0xff6a4a,0xffb090],speed:2,up:2.4,size:.08,life:.4}))}updateFinds(){this.nearest=null;let e=1.9;for(let t of this.deposit.buried){if(t.collected||Math.abs(t.x-this.player.x)>6)continue;let n=b8(this.terrain,t);n>.12&&!this.uncovered.has(t)&&(this.uncovered.add(t),this.audio.uncover());let r=Math.abs(t.x-this.player.x);n>=.42&&r<e&&(e=r,this.nearest=t)}this.world.syncFinds(this.deposit.buried,this.engine.rig.x)}updateDetector(e){let t=this.player,n=yv(t.x+t.facing*.98+(this.sweeping?Math.sin(this.elapsed*4.2)*.42:0),.6,this.terrain.width-.6);if(this.coil.set(n,this.terrain.heightAt(n)+.06,-1.05),this.coil.y=Math.max(this.coil.y,t.y-1.05),this.tool===`detector`&&this.sweeping){this.reading=this.senseAt(this.coil.x,this.coil.y),this.tutorial.swept+=e,this.beepIn-=e;let t=this.reading.strength;t>=.13&&(t>.35&&(this.tutorial.heard=!0),this.beepIn=Math.min(this.beepIn,i5(t)),this.beepIn<=0&&(this.beepIn=i5(t),this.audio.beep(this.reading),this.world.pulse(this.coil.x,this.coil.y,t,this.reading.flaggedFalse?0x9aa4ad:void 0)))}else this.reading={...this.reading,strength:0,label:``,id:null,depth:null,size:null,flaggedFalse:!1,rejected:!1};if(this.pinpoint=null,this.tool!==`detector`&&t4(this.profile,`pinpointer`)){let n=yv(this.aimX(),t.x-w0.player.reach,t.x+w0.player.reach),r=this.terrain.heightAt(n),i=1.4;for(let e of this.deposit.buried){if(e.collected)continue;let t=e.x-n,a=e.y-r,o=Math.hypot(t,a);o<i&&(i=o,this.pinpoint={dx:t,dy:a,closeness:1-o/1.4})}this.pinpoint&&(this.pinIn-=e,this.pinIn<=0&&(this.pinIn=.1+.55*(1-this.pinpoint.closeness),this.audio.pinpoint(this.pinpoint.closeness)))}}updateTruck(){this.atTruck=this.player.x<x8+3.4,this.atTruck&&this.bag.length&&this.elapsed>2&&this.player.x<6.6&&(this.truck.push(...this.bag),this.bag.length=0,this.audio.pickup(),this.events.toast(`Unloaded into the truck.`,`good`))}render(e,t=this.player.x,n=!1){let r=this.player,i=this.tool!==`detector`&&this.input.mouse.inside,a=this.world.cursor,o=a.material;if(a.visible=i&&t>8.6,i){let e=Math.abs(t-r.x)<=w0.player.reach&&Math.abs(r.y-this.terrain.heightAt(t))<1.2;a.position.set(t,this.terrain.heightAt(t)+.05,-1.15),a.scale.setScalar(this.activeDigger.radius),o.color.set(this.terrain.depthAt(t)>this.activeDigger.maxDepth?0xff6a4a:e?0xfff6dc:0xcabf9f),o.opacity=e?.95:.4}let s=yv(t,r.x-w0.player.reach,r.x+w0.player.reach);this.character.update(e,{x:r.x,y:r.y,vx:r.vx,facing:r.facing,climbing:r.climbing,tool:this.tool===`detector`?`detector`:`dig`,coil:this.coil,sweeping:this.sweeping,signal:this.reading.strength,dig:this.digging||n?new I(s,this.terrain.heightAt(s),-1.15):null,stroke:this.stroke,cheer:this.cheer}),this.audio.night=this.night,this.engine.rig.update(e),this.world.update(e,this.engine.rig,r.x,r.y,this.dayProgress,this.night)}dispose(){this.audio.setMotor(!1),this.world.dispose()}},o5=class{engine;input;saves=new dv(localStorage);settings=this.saves.loadSettings();audio=new S0(this.settings);ui;profile=lv();slot=1;mode=`menu`;town=null;expedition=null;paused=!1;busy=!1;last=0;constructor(e,t){this.engine=new cy(e),this.input=new C0(e);let n=this,r={get profile(){return n.profile},settings:this.settings,audio:this.audio,preview:new x2,save:()=>this.save(),toast:(e,t)=>this.ui.toast(e,t),startExpedition:e=>this.startExpedition(e)};this.ui=new t5(t,r),this.ui.onSettings=e=>{this.audio.apply(e),this.saves.saveSettings(e)},this.ui.onMenu=()=>this.pause(),this.ui.hud.onPause=()=>this.pause(),this.ui.hud.onBag=()=>this.openBag(),this.input.onKey=e=>this.key(e),this.input.onWheel=e=>{this.mode===`field`&&!this.paused&&this.engine.rig.zoom(e)},addEventListener(`pointerdown`,()=>this.audio.unlock()),addEventListener(`keydown`,()=>this.audio.unlock()),addEventListener(`blur`,()=>{this.mode===`field`&&!this.paused&&!this.busy&&this.pause()}),this.showMenu(),requestAnimationFrame(e=>{this.last=e,this.frame(e)})}save(){this.saves.save(this.slot,this.profile)||this.ui.toast(`Not saved. Browser storage is full or blocked.`,`bad`)}loadTown(){this.expedition?.dispose(),this.expedition=null,this.ui.hud.unmount(),this.ui.tutorial.stop(),this.town||=new fx(this.engine,this.settings.shadows),this.town.setPack(t4(this.profile,`backpack2`)?2:+!!t4(this.profile,`backpack1`)),this.audio.night=0,this.audio.setAmbience(`town`),this.input.enabled=!1,this.input.reset()}showMenu(){this.loadTown(),this.mode=`menu`,this.paused=!1,this.town.title=!0,this.ui.showMenu({slots:()=>ov.map(e=>this.saves.load(e)),continue:e=>{let t=this.saves.load(e);t&&(this.slot=e,this.profile=t,this.ui.transition(()=>this.enterTown()))},create:e=>{this.slot=e,this.profile=lv(),this.save(),this.ui.transition(()=>this.enterTown())},remove:e=>this.saves.remove(e)})}enterTown(){this.loadTown(),this.mode=`town`,this.paused=!1,this.town.title=!1,this.ui.showTown(this.town)}startExpedition(e){let t=pv(e),n=this.profile;this.busy||!n.permits.includes(e)||n.money<t.fee||(this.busy=!0,this.ui.transition(()=>{this.ui.closePanel(),this.ui.hideTown(),t.fee&&c4(n,`Site fee: ${t.name}`,-t.fee),n.seed=Math.imul(n.seed,1664525)+0x3c6ef35f>>>0,this.save(),this.town?.dispose(),this.town=null;let e=new a5(t,n,n.seed,this.engine,this.input,this.audio,{found:(e,t)=>{this.setPaused(!0),this.ui.showFind(e,t,()=>this.setPaused(!1))},toast:(e,t)=>this.ui.toast(e,t),finished:e=>this.finishExpedition(e===`time`)},this.settings.shadows);this.expedition=e,this.mode=`field`,this.paused=!1,this.input.enabled=!0,this.input.reset(),this.ui.hud.mount(e),n.tutorialDone||this.ui.tutorial.start(e),this.audio.arrive()}).finally(()=>{this.busy=!1}))}finishExpedition(e){let t=this.expedition,n=this.profile,r=Math.min(n.money,p4(n));this.setPaused(!0),this.ui.tutorial.stop(),this.audio.truck();let i=t.allFinds;n.stash.push(...i),n.stats.expeditions++,n.tutorialDone=!0,r&&c4(n,`Gear upkeep`,-r);let a=g4(n);this.save(),a.sales.length&&this.audio.coins(),this.ui.openResults({place:t.loc.name,finds:i,fee:t.loc.fee,upkeep:r,report:a,late:e},()=>{this.ui.transition(()=>this.enterTown())})}setPaused(e){this.paused=e,this.input.enabled=!e&&this.mode===`field`,e&&(this.input.reset(),this.audio.setMotor(!1))}pause(){this.mode===`menu`||this.ui.modalOpen||this.busy||(this.mode===`field`&&this.setPaused(!0),this.ui.openPause(this.mode,{home:()=>this.expedition?.finish(`home`),menu:()=>{this.save(),this.ui.transition(()=>this.showMenu())}},()=>{this.mode===`field`&&this.setPaused(!1)}))}openBag(){this.mode===`field`&&!this.ui.modalOpen&&this.expedition&&(this.setPaused(!0),this.ui.openBag(this.expedition,()=>this.setPaused(!1)))}key(e){this.ui.revealing?[`Space`,`Enter`,`KeyE`,`Escape`].includes(e)&&this.ui.dismissReveal():e===`Escape`||e===`Tab`&&this.mode===`field`&&this.ui.modalOpen?this.ui.modalOpen?this.expedition?.over&&this.mode===`field`||this.ui.closePanel():this.pause():this.mode!==`field`||this.paused||(e===`Tab`||e===`KeyI`?this.openBag():this.expedition?.key(e))}frame=e=>{requestAnimationFrame(this.frame);let t=(e-this.last)/1e3;this.last=e,this.step(Math.min(.05,Math.max(0,t))),this.engine.adapt(t)};step(e){let t=new I;if(this.mode===`field`&&this.expedition){let n=this.expedition;this.paused?n.render(e*(this.ui.revealing?1:1e-4)):(n.update(e),n.over||this.ui.tutorial.update(e)),this.ui.hud.update(this.paused?0:e,(e,n,r)=>this.engine.rig.project(t.set(e,n,r),this.engine.width,this.engine.height)),this.engine.render(n.world.scene)}else this.town&&(this.town.update(e),this.engine.render(this.town.world.scene));this.ui.update(e),this.audio.update(e)}},s5=document.querySelector(`#world`),c5=document.querySelector(`#ui`);try{new o5(s5,c5)}catch(e){console.error(e),c5.innerHTML=`<div class="fatal"><h1>Buried Fortune</h1><p>The game could not start. It needs a browser with WebGL 2 and hardware acceleration switched on.</p></div>`}