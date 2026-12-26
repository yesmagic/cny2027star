var ql=Object.defineProperty;var Yl=(i,t,e)=>t in i?ql(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var P=(i,t,e)=>Yl(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Er="170",Mi={ROTATE:0,DOLLY:1,PAN:2},gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zl=0,Hr=1,Kl=2,ol=1,jl=2,hn=3,In=0,Ce=1,Ke=2,Ln=0,Yn=1,xn=2,Vr=3,Wr=4,$l=5,Wn=100,Ql=101,Jl=102,tc=103,ec=104,nc=200,ic=201,sc=202,ac=203,Ia=204,Ua=205,rc=206,oc=207,lc=208,cc=209,hc=210,uc=211,dc=212,fc=213,pc=214,Na=0,Fa=1,Oa=2,Ti=3,Ba=4,za=5,ka=6,Ga=7,ll=0,mc=1,gc=2,_n=0,_c=1,vc=2,xc=3,Mc=4,Sc=5,yc=6,Tc=7,cl=300,Ei=301,bi=302,Ha=303,Va=304,Ws=306,Wa=1e3,Ne=1001,Xa=1002,Oe=1003,Ec=1004,as=1005,_e=1006,Qs=1007,pn=1008,nn=1009,hl=1010,ul=1011,Ki=1012,br=1013,Zn=1014,mn=1015,Ri=1016,Ar=1017,wr=1018,Ai=1020,dl=35902,fl=1021,pl=1022,Ge=1023,ml=1024,gl=1025,Si=1026,wi=1027,_l=1028,Cr=1029,vl=1030,Rr=1031,Pr=1033,Us=33776,Ns=33777,Fs=33778,Os=33779,qa=35840,Ya=35841,Za=35842,Ka=35843,ja=36196,$a=37492,Qa=37496,Ja=37808,tr=37809,er=37810,nr=37811,ir=37812,sr=37813,ar=37814,rr=37815,or=37816,lr=37817,cr=37818,hr=37819,ur=37820,dr=37821,Bs=36492,fr=36494,pr=36495,xl=36283,mr=36284,gr=36285,_r=36286,bc=3200,Ac=3201,wc=0,Cc=1,dn="",Ue="srgb",Pi="srgb-linear",Xs="linear",ee="srgb",ei=7680,Xr=519,Rc=512,Pc=513,Lc=514,Ml=515,Dc=516,Ic=517,Uc=518,Nc=519,qr=35044,Fc=35048,Yr="300 es",gn=2e3,Gs=2001;class Jn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zs=Math.PI/180,vr=180/Math.PI;function Qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function Js(i,t,e){return(1-e)*i+e*t}function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bc={DEG2RAD:zs};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,s,a,o,r,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],T=s[1],S=s[4],M=s[7],L=s[2],A=s[5],b=s[8];return a[0]=o*v+r*T+l*L,a[3]=o*m+r*S+l*A,a[6]=o*f+r*M+l*b,a[1]=c*v+h*T+u*L,a[4]=c*m+h*S+u*A,a[7]=c*f+h*M+u*b,a[2]=d*v+p*T+g*L,a[5]=d*m+p*S+g*A,a[8]=d*f+p*M+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*o-r*c,d=r*l-h*a,p=c*a-o*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(r*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ta=new Xt;function Sl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zc(){const i=ji("canvas");return i.style.display="block",i}const Zr={};function Xi(i){i in Zr||(Zr[i]=!0,console.warn(i))}function kc(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Gc(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hc(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=vn(i.r),i.g=vn(i.g),i.b=vn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===dn?Xs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Kr=[.64,.33,.3,.6,.15,.06],jr=[.2126,.7152,.0722],$r=[.3127,.329],Qr=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jr=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Pi]:{primaries:Kr,whitePoint:$r,transfer:Xs,toXYZ:Qr,fromXYZ:Jr,luminanceCoefficients:jr,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Kr,whitePoint:$r,transfer:ee,toXYZ:Qr,fromXYZ:Jr,luminanceCoefficients:jr,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});let ni;class Vc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ni===void 0&&(ni=ji("canvas")),ni.width=t.width,ni.height=t.height;const n=ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ji("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=vn(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vn(e[n]/255)*255):e[n]=vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wc=0;class yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(ea(s[o].image)):a.push(ea(s[o]))}else a=ea(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xc=0;class ve extends Jn{constructor(t=ve.DEFAULT_IMAGE,e=ve.DEFAULT_MAPPING,n=Ne,s=Ne,a=_e,o=pn,r=Ge,l=nn,c=ve.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=Qi(),this.name="",this.source=new yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case Ne:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case Ne:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ve.DEFAULT_IMAGE=null;ve.DEFAULT_MAPPING=cl;ve.DEFAULT_ANISOTROPY=1;class le{constructor(t=0,e=0,n=0,s=1){le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(p+1)/2,L=(f+1)/2,A=(h+d)/4,b=(u+v)/4,C=(g+m)/4;return S>M&&S>L?S<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(S),s=A/n,a=b/n):M>L?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=A/s,a=C/s):L<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(L),n=b/a,s=C/a),this.set(n,s,a,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-v)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qc extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new yl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tl extends ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yc extends ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=a[o+0],p=a[o+1],g=a[o+2],v=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-r;const f=l*d+c*p+h*g+u*v,T=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const L=Math.sqrt(S),A=Math.atan2(L,f*T);m=Math.sin(m*A)/L,r=Math.sin(r*A)/L}const M=r*T;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-r){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[o],d=a[o+1],p=a[o+2],g=a[o+3];return t[e]=r*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-r*p,t[e+2]=c*g+h*p+r*d-l*u,t[e+3]=h*g-r*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),u=r(a/2),d=l(n/2),p=l(s/2),g=l(a/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>u){const p=2*Math.sqrt(1+n-r-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-n-u);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,n=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(to.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(to.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),u=2*(a*n-o*e);return this.x=e+l*c+o*u-r*h,this.y=n+l*h+r*c-a*u,this.z=s+l*u+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const na=new G,to=new Kn;class Ji{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(a,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rs.copy(n.boundingBox)),rs.applyMatrix4(t.matrixWorld),this.union(rs)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),os.subVectors(this.max,zi),ii.subVectors(t.a,zi),si.subVectors(t.b,zi),ai.subVectors(t.c,zi),Tn.subVectors(si,ii),En.subVectors(ai,si),Fn.subVectors(ii,ai);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Fn.z,Fn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Fn.z,0,-Fn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Fn.y,Fn.x,0];return!ia(e,ii,si,ai,os)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,ii,si,ai,os))?!1:(ls.crossVectors(Tn,En),e=[ls.x,ls.y,ls.z],ia(e,ii,si,ai,os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const an=[new G,new G,new G,new G,new G,new G,new G,new G],Xe=new G,rs=new Ji,ii=new G,si=new G,ai=new G,Tn=new G,En=new G,Fn=new G,zi=new G,os=new G,ls=new G,On=new G;function ia(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){On.fromArray(i,a);const r=s.x*Math.abs(On.x)+s.y*Math.abs(On.y)+s.z*Math.abs(On.z),l=t.dot(On),c=e.dot(On),h=n.dot(On);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Zc=new Ji,ki=new G,sa=new G;class qs{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zc.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);const e=ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(sa)),this.expandByPoint(ki.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rn=new G,aa=new G,cs=new G,bn=new G,ra=new G,hs=new G,oa=new G;class Ys{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rn.copy(this.origin).addScaledVector(this.direction,e),rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){aa.copy(t).add(e).multiplyScalar(.5),cs.copy(e).sub(t).normalize(),bn.copy(this.origin).sub(aa);const a=t.distanceTo(e)*.5,o=-this.direction.dot(cs),r=bn.dot(this.direction),l=-bn.dot(cs),c=bn.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-r,d=o*r-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*a+r)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(o*a+r)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=o>0?-a:a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(aa).addScaledVector(cs,d),p}intersectSphere(t,e){rn.subVectors(t.center,this.origin);const n=rn.dot(this.direction),s=rn.dot(rn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rn)!==null}intersectTriangle(t,e,n,s,a){ra.subVectors(e,t),hs.subVectors(n,t),oa.crossVectors(ra,hs);let o=this.direction.dot(oa),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;bn.subVectors(this.origin,t);const l=r*this.direction.dot(hs.crossVectors(bn,hs));if(l<0)return null;const c=r*this.direction.dot(ra.cross(bn));if(c<0||l+c>o)return null;const h=-r*bn.dot(oa);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,a,o,r,l,c,h,u,d,p,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,u,d,p,g,v,m)}set(t,e,n,s,a,o,r,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ri.setFromMatrixColumn(t,0).length(),a=1/ri.setFromMatrixColumn(t,1).length(),o=1/ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=o*h,p=o*u,g=r*h,v=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-r*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*r,e[4]=g*r-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=p*r-g,e[6]=v+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*r,e[4]=-o*u,e[8]=g+p*r,e[1]=p+g*r,e[5]=o*h,e[9]=v-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=r*h,v=r*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,p=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=r*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kc,t,jc)}lookAt(t,e,n){const s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),An.crossVectors(n,De),An.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),An.crossVectors(n,De)),An.normalize(),us.crossVectors(De,An),s[0]=An.x,s[4]=us.x,s[8]=De.x,s[1]=An.y,s[5]=us.y,s[9]=De.y,s[2]=An.z,s[6]=us.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],T=n[3],S=n[7],M=n[11],L=n[15],A=s[0],b=s[4],C=s[8],y=s[12],x=s[1],R=s[5],W=s[9],z=s[13],j=s[2],V=s[6],Q=s[10],et=s[14],$=s[3],ht=s[7],Et=s[11],X=s[15];return a[0]=o*A+r*x+l*j+c*$,a[4]=o*b+r*R+l*V+c*ht,a[8]=o*C+r*W+l*Q+c*Et,a[12]=o*y+r*z+l*et+c*X,a[1]=h*A+u*x+d*j+p*$,a[5]=h*b+u*R+d*V+p*ht,a[9]=h*C+u*W+d*Q+p*Et,a[13]=h*y+u*z+d*et+p*X,a[2]=g*A+v*x+m*j+f*$,a[6]=g*b+v*R+m*V+f*ht,a[10]=g*C+v*W+m*Q+f*Et,a[14]=g*y+v*z+m*et+f*X,a[3]=T*A+S*x+M*j+L*$,a[7]=T*b+S*R+M*V+L*ht,a[11]=T*C+S*W+M*Q+L*Et,a[15]=T*y+S*z+M*et+L*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+a*l*u-s*c*u-a*r*d+n*c*d+s*r*p-n*l*p)+v*(+e*l*p-e*c*d+a*o*d-s*o*p+s*c*h-a*l*h)+m*(+e*c*u-e*r*p-a*o*u+n*o*p+a*r*h-n*c*h)+f*(-s*r*h-e*l*u+e*r*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],T=u*m*c-v*d*c+v*l*p-r*m*p-u*l*f+r*d*f,S=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,M=h*v*c-g*u*c+g*r*p-o*v*p-h*r*f+o*u*f,L=g*u*l-h*v*l-g*r*d+o*v*d+h*r*m-o*u*m,A=e*T+n*S+s*M+a*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return t[0]=T*b,t[1]=(v*d*a-u*m*a-v*s*p+n*m*p+u*s*f-n*d*f)*b,t[2]=(r*m*a-v*l*a+v*s*c-n*m*c-r*s*f+n*l*f)*b,t[3]=(u*l*a-r*d*a-u*s*c+n*d*c+r*s*p-n*l*p)*b,t[4]=S*b,t[5]=(h*m*a-g*d*a+g*s*p-e*m*p-h*s*f+e*d*f)*b,t[6]=(g*l*a-o*m*a-g*s*c+e*m*c+o*s*f-e*l*f)*b,t[7]=(o*d*a-h*l*a+h*s*c-e*d*c-o*s*p+e*l*p)*b,t[8]=M*b,t[9]=(g*u*a-h*v*a-g*n*p+e*v*p+h*n*f-e*u*f)*b,t[10]=(o*v*a-g*r*a+g*n*c-e*v*c-o*n*f+e*r*f)*b,t[11]=(h*r*a-o*u*a-h*n*c+e*u*c+o*n*p-e*r*p)*b,t[12]=L*b,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*b,t[14]=(g*r*s-o*v*s-g*n*l+e*v*l+o*n*m-e*r*m)*b,t[15]=(o*u*s-h*r*s+h*n*l-e*u*l-o*n*d+e*r*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,u=r+r,d=a*c,p=a*h,g=a*u,v=o*h,m=o*u,f=r*u,T=l*c,S=l*h,M=l*u,L=n.x,A=n.y,b=n.z;return s[0]=(1-(v+f))*L,s[1]=(p+M)*L,s[2]=(g-S)*L,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(d+f))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+S)*b,s[9]=(m-T)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=ri.set(s[0],s[1],s[2]).length();const o=ri.set(s[4],s[5],s[6]).length(),r=ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],qe.copy(this);const c=1/a,h=1/o,u=1/r;return qe.elements[0]*=c,qe.elements[1]*=c,qe.elements[2]*=c,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=u,qe.elements[9]*=u,qe.elements[10]*=u,e.setFromRotationMatrix(qe),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=gn){const l=this.elements,c=2*a/(e-t),h=2*a/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(r===gn)p=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===Gs)p=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=gn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-a),d=(e+t)*c,p=(n+s)*h;let g,v;if(r===gn)g=(o+a)*u,v=-2*u;else if(r===Gs)g=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ri=new G,qe=new oe,Kc=new G(0,0,0),jc=new G(1,1,1),An=new G,us=new G,De=new G,eo=new oe,no=new Kn;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return no.setFromEuler(this),this.setFromQuaternion(no,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Lr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $c=0;const io=new G,oi=new Kn,on=new oe,ds=new G,Gi=new G,Qc=new G,Jc=new Kn,so=new G(1,0,0),ao=new G(0,1,0),ro=new G(0,0,1),oo={type:"added"},th={type:"removed"},li={type:"childadded",child:null},la={type:"childremoved",child:null};class Re extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new G,e=new Mn,n=new Kn,s=new G(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Xt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.multiply(oi),this}rotateOnWorldAxis(t,e){return oi.setFromAxisAngle(t,e),this.quaternion.premultiply(oi),this}rotateX(t){return this.rotateOnAxis(so,t)}rotateY(t){return this.rotateOnAxis(ao,t)}rotateZ(t){return this.rotateOnAxis(ro,t)}translateOnAxis(t,e){return io.copy(t).applyQuaternion(this.quaternion),this.position.add(io.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(so,t)}translateY(t){return this.translateOnAxis(ao,t)}translateZ(t){return this.translateOnAxis(ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ds.copy(t):ds.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Gi,ds,this.up):on.lookAt(ds,Gi,this.up),this.quaternion.setFromRotationMatrix(on),s&&(on.extractRotation(s.matrixWorld),oi.setFromRotationMatrix(on),this.quaternion.premultiply(oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oo),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(th),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oo),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,t,Qc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Jc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Re.DEFAULT_UP=new G(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ye=new G,ln=new G,ca=new G,cn=new G,ci=new G,hi=new G,lo=new G,ha=new G,ua=new G,da=new G,fa=new le,pa=new le,ma=new le;class je{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ye.subVectors(t,e),s.cross(Ye);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Ye.subVectors(s,e),ln.subVectors(n,e),ca.subVectors(t,e);const o=Ye.dot(Ye),r=Ye.dot(ln),l=Ye.dot(ca),c=ln.dot(ln),h=ln.dot(ca),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(c*l-r*h)*d,g=(o*h-r*l)*d;return a.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,cn.x),l.addScaledVector(o,cn.y),l.addScaledVector(r,cn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fa,a.x),o.addScaledVector(pa,a.y),o.addScaledVector(ma,a.z),o}static isFrontFacing(t,e,n,s){return Ye.subVectors(n,e),ln.subVectors(t,e),Ye.cross(ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Ye.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return je.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;ci.subVectors(s,n),hi.subVectors(a,n),ha.subVectors(t,n);const l=ci.dot(ha),c=hi.dot(ha);if(l<=0&&c<=0)return e.copy(n);ua.subVectors(t,s);const h=ci.dot(ua),u=hi.dot(ua);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ci,o);da.subVectors(t,a);const p=ci.dot(da),g=hi.dot(da);if(g>=0&&p<=g)return e.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(hi,r);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lo.subVectors(a,s),r=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(lo,r);const f=1/(m+v+d);return o=v*f,r=d*f,e.copy(n).addScaledVector(ci,o).addScaledVector(hi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const El={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Oc(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=ga(o,a,t+1/3),this.g=ga(o,a,t),this.b=ga(o,a,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=El[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Zt.fromWorkingColorSpace(Se.copy(this),t),Math.round(Ee(Se.r*255,0,255))*65536+Math.round(Ee(Se.g*255,0,255))*256+Math.round(Ee(Se.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,s=Se.g,a=Se.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Ue){Zt.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,s=Se.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wn),this.setHSL(wn.h+t,wn.s+e,wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wn),t.getHSL(fs);const n=Js(wn.h,fs.h,e),s=Js(wn.s,fs.s,e),a=Js(wn.l,fs.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new kt;kt.NAMES=El;let eh=0;class ts extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=Qi(),this.name="",this.blending=Yn,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ua,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ei,this.stencilZFail=ei,this.stencilZPass=ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yn&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Ua&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dr extends ts{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ce=new G,ps=new Ht;class Ot{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qr,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ps.fromBufferAttribute(this,e),ps.applyMatrix3(t),this.setXY(e,ps.x,ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),a=Ae(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qr&&(t.usage=this.usage),t}}class bl extends Ot{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Al extends Ot{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Dn extends Ot{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nh=0;const ze=new oe,_a=new Re,ui=new G,Ie=new Ji,Hi=new Ji,ge=new G;class xe extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sl(t)?Al:bl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Xt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dn(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Ie.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Ie.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Ie.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Ie.min),this.boundingBox.expandByPoint(Ie.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){const n=this.boundingSphere.center;if(Ie.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Hi.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(Ie.min,Hi.min),Ie.expandByPoint(ge),ge.addVectors(Ie.max,Hi.max),Ie.expandByPoint(ge)):(Ie.expandByPoint(Hi.min),Ie.expandByPoint(Hi.max))}Ie.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)ge.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ge));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)ge.fromBufferAttribute(r,c),l&&(ui.fromBufferAttribute(t,c),ge.add(ui)),s=Math.max(s,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let C=0;C<n.count;C++)r[C]=new G,l[C]=new G;const c=new G,h=new G,u=new G,d=new Ht,p=new Ht,g=new Ht,v=new G,m=new G;function f(C,y,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,x),d.fromBufferAttribute(a,C),p.fromBufferAttribute(a,y),g.fromBufferAttribute(a,x),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),r[C].add(v),r[y].add(v),r[x].add(v),l[C].add(m),l[y].add(m),l[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,y=T.length;C<y;++C){const x=T[C],R=x.start,W=x.count;for(let z=R,j=R+W;z<j;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new G,M=new G,L=new G,A=new G;function b(C){L.fromBufferAttribute(s,C),A.copy(L);const y=r[C];S.copy(y),S.sub(L.multiplyScalar(L.dot(y))).normalize(),M.crossVectors(A,y);const R=M.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,y=T.length;C<y;++C){const x=T[C],R=x.start,W=x.count;for(let z=R,j=R+W;z<j;z+=3)b(t.getX(z+0)),b(t.getX(z+1)),b(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new G,a=new G,o=new G,r=new G,l=new G,c=new G,h=new G,u=new G;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const co=new oe,Bn=new Ys,ms=new qs,ho=new G,gs=new G,_s=new G,vs=new G,va=new G,xs=new G,uo=new G,Ms=new G;class Fe extends Re{constructor(t=new xe,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){xs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=r[l],u=a[l];h!==0&&(va.fromBufferAttribute(u,t),o?xs.addScaledVector(va,h):xs.addScaledVector(va.sub(e),h))}e.add(xs)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(a),Bn.copy(t.ray).recast(t.near),!(ms.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(ms,ho)===null||Bn.origin.distanceToSquared(ho)>(t.far-t.near)**2))&&(co.copy(a).invert(),Bn.copy(t.ray).applyMatrix4(co),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bn)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,L=S;M<L;M+=3){const A=r.getX(M),b=r.getX(M+1),C=r.getX(M+2);s=Ss(this,f,t,n,c,h,u,A,b,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const T=r.getX(m),S=r.getX(m+1),M=r.getX(m+2);s=Ss(this,o,t,n,c,h,u,T,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=T,L=S;M<L;M+=3){const A=M,b=M+1,C=M+2;s=Ss(this,f,t,n,c,h,u,A,b,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const T=m,S=m+1,M=m+2;s=Ss(this,o,t,n,c,h,u,T,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ih(i,t,e,n,s,a,o,r){let l;if(t.side===Ce?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===In,r),l===null)return null;Ms.copy(r),Ms.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ms);return c<e.near||c>e.far?null:{distance:c,point:Ms.clone(),object:i}}function Ss(i,t,e,n,s,a,o,r,l,c){i.getVertexPosition(r,gs),i.getVertexPosition(l,_s),i.getVertexPosition(c,vs);const h=ih(i,t,e,n,gs,_s,vs,uo);if(h){const u=new G;je.getBarycoord(uo,gs,_s,vs,u),s&&(h.uv=je.getInterpolatedAttribute(s,r,l,c,u,new Ht)),a&&(h.uv1=je.getInterpolatedAttribute(a,r,l,c,u,new Ht)),o&&(h.normal=je.getInterpolatedAttribute(o,r,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new G,materialIndex:0};je.getNormal(gs,_s,vs,d.normal),h.face=d,h.barycoord=u}return h}class es extends xe{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,a,0),g("z","y","x",1,-1,n,e,-t,o,a,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Dn(c,3)),this.setAttribute("normal",new Dn(h,3)),this.setAttribute("uv",new Dn(u,2));function g(v,m,f,T,S,M,L,A,b,C,y){const x=M/b,R=L/C,W=M/2,z=L/2,j=A/2,V=b+1,Q=C+1;let et=0,$=0;const ht=new G;for(let Et=0;Et<Q;Et++){const X=Et*R-z;for(let Y=0;Y<V;Y++){const rt=Y*x-W;ht[v]=rt*T,ht[m]=X*S,ht[f]=j,c.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[f]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Y/b),u.push(1-Et/C),et+=1}}for(let Et=0;Et<C;Et++)for(let X=0;X<b;X++){const Y=d+X+V*Et,rt=d+X+V*(Et+1),N=d+(X+1)+V*(Et+1),q=d+(X+1)+V*Et;l.push(Y,rt,q),l.push(rt,N,q),$+=6}r.addGroup(p,$,y),p+=$,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ci(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ye(i){const t={};for(let e=0;e<i.length;e++){const n=Ci(i[e]);for(const s in n)t[s]=n[s]}return t}function sh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const ah={clone:Ci,merge:ye};var rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class he extends ts{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rh,this.fragmentShader=oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=sh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cl extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new G,fo=new Ht,po=new Ht;class ke extends Cl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,fo,po),e.subVectors(po,fo)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const di=-90,fi=1;class lh extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(di,fi,t,e);s.layers=this.layers,this.add(s);const a=new ke(di,fi,t,e);a.layers=this.layers,this.add(a);const o=new ke(di,fi,t,e);o.layers=this.layers,this.add(o);const r=new ke(di,fi,t,e);r.layers=this.layers,this.add(r);const l=new ke(di,fi,t,e);l.layers=this.layers,this.add(l);const c=new ke(di,fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rl extends ve{constructor(t,e,n,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ch extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),a=new he({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Ln});a.uniforms.tEquirect.value=e;const o=new Fe(s,a),r=e.minFilter;return e.minFilter===pn&&(e.minFilter=_e),new lh(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const xa=new G,hh=new G,uh=new Xt;class un{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xa.subVectors(n,e).cross(hh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||uh.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zn=new qs,ys=new G;class Pl{constructor(t=new un,e=new un,n=new un,s=new un,a=new un,o=new un){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],T=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-a,d-c,m-p,M-f).normalize(),n[1].setComponents(l+a,d+c,m+p,M+f).normalize(),n[2].setComponents(l+o,d+h,m+g,M+T).normalize(),n[3].setComponents(l-o,d-h,m-g,M-T).normalize(),n[4].setComponents(l-r,d-u,m-v,M-S).normalize(),e===gn)n[5].setComponents(l+r,d+u,m+v,M+S).normalize();else if(e===Gs)n[5].setComponents(r,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zn)}intersectsSprite(t){return zn.center.set(0,0,0),zn.radius=.7071067811865476,zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ys.x=s.normal.x>0?t.max.x:t.min.x,ys.y=s.normal.y>0?t.max.y:t.min.y,ys.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ll(){let i=null,t=!1,e=null,n=null;function s(a,o){e(a,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function dh(i){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),r.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,r),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class Li extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,u=t/r,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const T=f*d-o;for(let S=0;S<c;S++){const M=S*u-a;g.push(M,-T,0),v.push(0,0,1),m.push(S/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<r;T++){const S=T+c*f,M=T+c*(f+1),L=T+1+c*(f+1),A=T+1+c*f;p.push(S,M,A),p.push(M,L,A)}this.setIndex(p),this.setAttribute("position",new Dn(g,3)),this.setAttribute("normal",new Dn(v,3)),this.setAttribute("uv",new Dn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.width,t.height,t.widthSegments,t.heightSegments)}}var fh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ph=`#ifdef USE_ALPHAHASH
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
#endif`,mh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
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
#endif`,Mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sh=`#ifdef USE_BATCHING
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
#endif`,yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Th=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ah=`#ifdef USE_IRIDESCENCE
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
#endif`,wh=`#ifdef USE_BUMPMAP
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fh=`#define PI 3.141592653589793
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
} // validated`,Oh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bh=`vec3 transformedNormal = objectNormal;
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
#endif`,zh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tu=`#ifdef USE_GRADIENTMAP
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
}`,eu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,su=`uniform bool receiveShadow;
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
#endif`,au=`#ifdef USE_ENVMAP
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
#endif`,ru=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hu=`PhysicalMaterial material;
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
#endif`,uu=`struct PhysicalMaterial {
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
}`,du=`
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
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
#endif`,pu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_u=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Su=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yu=`#if defined( USE_POINTS_UV )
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
#endif`,Tu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Du=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nu=`#ifdef USE_NORMALMAP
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
#endif`,Fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ou=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ku=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ju=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$u=`float getShadowMask() {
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
}`,Qu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ju=`#ifdef USE_SKINNING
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
#endif`,td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ed=`#ifdef USE_SKINNING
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
#endif`,nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,id=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ad=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,od=`#ifdef USE_TRANSMISSION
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ud=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fd=`uniform sampler2D t2D;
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,md=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`#include <common>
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
}`,xd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Md=`#define DISTANCE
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
}`,Sd=`#define DISTANCE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Td=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ed=`uniform float scale;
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
}`,bd=`uniform vec3 diffuse;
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
}`,Ad=`#include <common>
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
}`,wd=`uniform vec3 diffuse;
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
}`,Cd=`#define LAMBERT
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
}`,Rd=`#define LAMBERT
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
}`,Pd=`#define MATCAP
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
}`,Ld=`#define MATCAP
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
}`,Dd=`#define NORMAL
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
}`,Id=`#define NORMAL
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
}`,Ud=`#define PHONG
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
}`,Nd=`#define PHONG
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
}`,Fd=`#define STANDARD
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
}`,Od=`#define STANDARD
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
}`,Bd=`#define TOON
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
}`,zd=`#define TOON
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
}`,kd=`uniform float size;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,Hd=`#include <common>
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
}`,Vd=`uniform vec3 color;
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
}`,Wd=`uniform float rotation;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:fh,alphahash_pars_fragment:ph,alphamap_fragment:mh,alphamap_pars_fragment:gh,alphatest_fragment:_h,alphatest_pars_fragment:vh,aomap_fragment:xh,aomap_pars_fragment:Mh,batching_pars_vertex:Sh,batching_vertex:yh,begin_vertex:Th,beginnormal_vertex:Eh,bsdfs:bh,iridescence_fragment:Ah,bumpmap_pars_fragment:wh,clipping_planes_fragment:Ch,clipping_planes_pars_fragment:Rh,clipping_planes_pars_vertex:Ph,clipping_planes_vertex:Lh,color_fragment:Dh,color_pars_fragment:Ih,color_pars_vertex:Uh,color_vertex:Nh,common:Fh,cube_uv_reflection_fragment:Oh,defaultnormal_vertex:Bh,displacementmap_pars_vertex:zh,displacementmap_vertex:kh,emissivemap_fragment:Gh,emissivemap_pars_fragment:Hh,colorspace_fragment:Vh,colorspace_pars_fragment:Wh,envmap_fragment:Xh,envmap_common_pars_fragment:qh,envmap_pars_fragment:Yh,envmap_pars_vertex:Zh,envmap_physical_pars_fragment:au,envmap_vertex:Kh,fog_vertex:jh,fog_pars_vertex:$h,fog_fragment:Qh,fog_pars_fragment:Jh,gradientmap_pars_fragment:tu,lightmap_pars_fragment:eu,lights_lambert_fragment:nu,lights_lambert_pars_fragment:iu,lights_pars_begin:su,lights_toon_fragment:ru,lights_toon_pars_fragment:ou,lights_phong_fragment:lu,lights_phong_pars_fragment:cu,lights_physical_fragment:hu,lights_physical_pars_fragment:uu,lights_fragment_begin:du,lights_fragment_maps:fu,lights_fragment_end:pu,logdepthbuf_fragment:mu,logdepthbuf_pars_fragment:gu,logdepthbuf_pars_vertex:_u,logdepthbuf_vertex:vu,map_fragment:xu,map_pars_fragment:Mu,map_particle_fragment:Su,map_particle_pars_fragment:yu,metalnessmap_fragment:Tu,metalnessmap_pars_fragment:Eu,morphinstance_vertex:bu,morphcolor_vertex:Au,morphnormal_vertex:wu,morphtarget_pars_vertex:Cu,morphtarget_vertex:Ru,normal_fragment_begin:Pu,normal_fragment_maps:Lu,normal_pars_fragment:Du,normal_pars_vertex:Iu,normal_vertex:Uu,normalmap_pars_fragment:Nu,clearcoat_normal_fragment_begin:Fu,clearcoat_normal_fragment_maps:Ou,clearcoat_pars_fragment:Bu,iridescence_pars_fragment:zu,opaque_fragment:ku,packing:Gu,premultiplied_alpha_fragment:Hu,project_vertex:Vu,dithering_fragment:Wu,dithering_pars_fragment:Xu,roughnessmap_fragment:qu,roughnessmap_pars_fragment:Yu,shadowmap_pars_fragment:Zu,shadowmap_pars_vertex:Ku,shadowmap_vertex:ju,shadowmask_pars_fragment:$u,skinbase_vertex:Qu,skinning_pars_vertex:Ju,skinning_vertex:td,skinnormal_vertex:ed,specularmap_fragment:nd,specularmap_pars_fragment:id,tonemapping_fragment:sd,tonemapping_pars_fragment:ad,transmission_fragment:rd,transmission_pars_fragment:od,uv_pars_fragment:ld,uv_pars_vertex:cd,uv_vertex:hd,worldpos_vertex:ud,background_vert:dd,background_frag:fd,backgroundCube_vert:pd,backgroundCube_frag:md,cube_vert:gd,cube_frag:_d,depth_vert:vd,depth_frag:xd,distanceRGBA_vert:Md,distanceRGBA_frag:Sd,equirect_vert:yd,equirect_frag:Td,linedashed_vert:Ed,linedashed_frag:bd,meshbasic_vert:Ad,meshbasic_frag:wd,meshlambert_vert:Cd,meshlambert_frag:Rd,meshmatcap_vert:Pd,meshmatcap_frag:Ld,meshnormal_vert:Dd,meshnormal_frag:Id,meshphong_vert:Ud,meshphong_frag:Nd,meshphysical_vert:Fd,meshphysical_frag:Od,meshtoon_vert:Bd,meshtoon_frag:zd,points_vert:kd,points_frag:Gd,shadow_vert:Hd,shadow_frag:Vd,sprite_vert:Wd,sprite_frag:Xd},_t={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Je={basic:{uniforms:ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ye([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ye([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ye([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ye([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ye([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ye([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:ye([_t.common,_t.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:ye([_t.lights,_t.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Je.physical={uniforms:ye([Je.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Ts={r:0,b:0,g:0},kn=new Mn,qd=new oe;function Yd(i,t,e,n,s,a,o){const r=new kt(0);let l=a===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?e:t).get(S)),S}function v(T){let S=!1;const M=g(T);M===null?f(r,l):M&&M.isColor&&(f(M,1),S=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Ws)?(h===void 0&&(h=new Fe(new es(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Ci(Je.backgroundCube.uniforms),vertexShader:Je.backgroundCube.vertexShader,fragmentShader:Je.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),kn.copy(S.backgroundRotation),kn.x*=-1,kn.y*=-1,kn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qd.makeRotationFromEuler(kn)),h.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,(u!==M||d!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Fe(new Li(2,2),new he({name:"BackgroundMaterial",uniforms:Ci(Je.background.uniforms),vertexShader:Je.background.vertexShader,fragmentShader:Je.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,S){T.getRGB(Ts,wl(i)),n.buffers.color.setClear(Ts.r,Ts.g,Ts.b,S,o)}return{getClearColor:function(){return r},setClearColor:function(T,S=1){r.set(T),l=S,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(r,l)},render:v,addToRenderList:m}}function Zd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,o=!1;function r(x,R,W,z,j){let V=!1;const Q=u(z,W,R);a!==Q&&(a=Q,c(a.object)),V=p(x,z,W,j),V&&g(x,z,W,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(x,R,W,z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,R,W){const z=W.wireframe===!0;let j=n[x.id];j===void 0&&(j={},n[x.id]=j);let V=j[R.id];V===void 0&&(V={},j[R.id]=V);let Q=V[z];return Q===void 0&&(Q=d(l()),V[z]=Q),Q}function d(x){const R=[],W=[],z=[];for(let j=0;j<e;j++)R[j]=0,W[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:z,object:x,attributes:{},index:null}}function p(x,R,W,z){const j=a.attributes,V=R.attributes;let Q=0;const et=W.getAttributes();for(const $ in et)if(et[$].location>=0){const Et=j[$];let X=V[$];if(X===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),Et===void 0||Et.attribute!==X||X&&Et.data!==X.data)return!0;Q++}return a.attributesNum!==Q||a.index!==z}function g(x,R,W,z){const j={},V=R.attributes;let Q=0;const et=W.getAttributes();for(const $ in et)if(et[$].location>=0){let Et=V[$];Et===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(Et=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(Et=x.instanceColor));const X={};X.attribute=Et,Et&&Et.data&&(X.data=Et.data),j[$]=X,Q++}a.attributes=j,a.attributesNum=Q,a.index=z}function v(){const x=a.newAttributes;for(let R=0,W=x.length;R<W;R++)x[R]=0}function m(x){f(x,0)}function f(x,R){const W=a.newAttributes,z=a.enabledAttributes,j=a.attributeDivisors;W[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),j[x]!==R&&(i.vertexAttribDivisor(x,R),j[x]=R)}function T(){const x=a.newAttributes,R=a.enabledAttributes;for(let W=0,z=R.length;W<z;W++)R[W]!==x[W]&&(i.disableVertexAttribArray(W),R[W]=0)}function S(x,R,W,z,j,V,Q){Q===!0?i.vertexAttribIPointer(x,R,W,j,V):i.vertexAttribPointer(x,R,W,z,j,V)}function M(x,R,W,z){v();const j=z.attributes,V=W.getAttributes(),Q=R.defaultAttributeValues;for(const et in V){const $=V[et];if($.location>=0){let ht=j[et];if(ht===void 0&&(et==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),et==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor)),ht!==void 0){const Et=ht.normalized,X=ht.itemSize,Y=t.get(ht);if(Y===void 0)continue;const rt=Y.buffer,N=Y.type,q=Y.bytesPerElement,it=N===i.INT||N===i.UNSIGNED_INT||ht.gpuType===br;if(ht.isInterleavedBufferAttribute){const nt=ht.data,ft=nt.stride,ct=ht.offset;if(nt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<$.locationSize;Mt++)f($.location+Mt,nt.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<$.locationSize;Mt++)m($.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Mt=0;Mt<$.locationSize;Mt++)S($.location+Mt,X/$.locationSize,N,Et,ft*q,(ct+X/$.locationSize*Mt)*q,it)}else{if(ht.isInstancedBufferAttribute){for(let nt=0;nt<$.locationSize;nt++)f($.location+nt,ht.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let nt=0;nt<$.locationSize;nt++)m($.location+nt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let nt=0;nt<$.locationSize;nt++)S($.location+nt,X/$.locationSize,N,Et,X*q,X/$.locationSize*nt*q,it)}}else if(Q!==void 0){const Et=Q[et];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv($.location,Et);break;case 3:i.vertexAttrib3fv($.location,Et);break;case 4:i.vertexAttrib4fv($.location,Et);break;default:i.vertexAttrib1fv($.location,Et)}}}}T()}function L(){C();for(const x in n){const R=n[x];for(const W in R){const z=R[W];for(const j in z)h(z[j].object),delete z[j];delete R[W]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const W in R){const z=R[W];for(const j in z)h(z[j].object),delete z[j];delete R[W]}delete n[x.id]}function b(x){for(const R in n){const W=n[R];if(W[x.id]===void 0)continue;const z=W[x.id];for(const j in z)h(z[j].object),delete z[j];delete W[x.id]}}function C(){y(),o=!0,a!==s&&(a=s,c(a.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:C,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Kd(i,t,e){let n;function s(c){n=c}function a(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function r(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function jd(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Ge&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(b){const C=b===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==nn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==mn&&!C)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:L,maxSamples:A}}function $d(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new un,r=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const T=a?0:n,S=T*4;let M=f.clippingState||null;l.value=M,M=h(g,d,S,p);for(let L=0;L!==S;++L)M[L]=e[L];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,T=d.matrixWorldInverse;r.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,M=p;S!==v;++S,M+=4)o.copy(u[S]).applyMatrix4(T,r),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Qd(i){let t=new WeakMap;function e(o,r){return r===Ha?o.mapping=Ei:r===Va&&(o.mapping=bi),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===Ha||r===Va)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ch(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Dl extends Cl{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _i=4,mo=[.125,.215,.35,.446,.526,.582],Xn=20,Ma=new Dl,go=new kt;let Sa=null,ya=0,Ta=0,Ea=!1;const Vn=(1+Math.sqrt(5))/2,pi=1/Vn,_o=[new G(-Vn,pi,0),new G(Vn,pi,0),new G(-pi,0,Vn),new G(pi,0,Vn),new G(0,Vn,-pi),new G(0,Vn,pi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class vo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=So(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sa,ya,Ta),this._renderer.xr.enabled=Ea,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sa=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),Ea=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:Ri,format:Ge,colorSpace:Pi,depthBuffer:!1},s=xo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xo(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jd(a)),this._blurMaterial=tf(a,t,e)}return s}_compileMaterial(t){const e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,Ma)}_sceneToCubeUV(t,e,n,s){const r=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(go),h.toneMapping=_n,h.autoClear=!1;const p=new Dr({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new Fe(new es,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(go),v=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):T===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const S=this._cubeSize;Es(s,T*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,r),h.render(t,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ei||t.mapping===bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=So()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mo());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;Es(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=_o[(s-a-1)%_o.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",a),this._halfBlur(o,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Fe(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Xn-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):Xn;m>Xn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xn}`);const f=[];let T=0;for(let b=0;b<Xn;++b){const C=b/v,y=Math.exp(-C*C/2);f.push(y),b===0?T+=y:b<m&&(T+=2*y)}for(let b=0;b<f.length;b++)f[b]=f[b]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const M=this._sizeLods[s],L=3*M*(s>S-_i?s-S+_i:0),A=4*(this._cubeSize-M);Es(e,L,A,3*M,2*M),l.setRenderTarget(e),l.render(u,Ma)}}function Jd(i){const t=[],e=[],n=[];let s=i;const a=i-_i+1+mo.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>i-_i?l=mo[o-i+_i-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,T=new Float32Array(v*g*p),S=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let A=0;A<p;A++){const b=A%3*2/3-1,C=A>2?0:-1,y=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];T.set(y,v*g*A),S.set(d,m*g*A);const x=[A,A,A,A,A,A];M.set(x,f*g*A)}const L=new xe;L.setAttribute("position",new Ot(T,v)),L.setAttribute("uv",new Ot(S,m)),L.setAttribute("faceIndex",new Ot(M,f)),t.push(L),s>_i&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xo(i,t,e){const n=new en(i,t,e);return n.texture.mapping=Ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tf(i,t,e){const n=new Float32Array(Xn),s=new G(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Xn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Mo(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ir(),fragmentShader:`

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
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function So(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ir(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ln,depthTest:!1,depthWrite:!1})}function Ir(){return`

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
	`}function ef(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===Ha||l===Va,h=l===Ei||l===bi;if(c||h){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new vo(i)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new vo(i)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function s(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sf(i,t,e,n){const s={},a=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const T=p.array;v=p.version;for(let S=0,M=T.length;S<M;S+=3){const L=T[S+0],A=T[S+1],b=T[S+2];d.push(L,A,A,b,b,L)}}else if(g!==void 0){const T=g.array;v=g.version;for(let S=0,M=T.length/3-1;S<M;S+=3){const L=S+0,A=S+1,b=S+2;d.push(L,A,A,b,b,L)}}else return;const m=new(Sl(d)?Al:bl)(d,1);m.version=v;const f=a.get(u);f&&t.remove(f),a.set(u,m)}function h(u){const d=a.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function af(i,t,e){let n;function s(d){n=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,a,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,a,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,a,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,a,d,0,v,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*v[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function of(i,t,e){const n=new WeakMap,s=new le;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let x=function(){C.dispose(),n.delete(r),r.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,v=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],T=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let L=r.attributes.position.count*M,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const b=new Float32Array(L*A*4*u),C=new Tl(b,L,A,u);C.type=mn,C.needsUpdate=!0;const y=M*4;for(let R=0;R<u;R++){const W=f[R],z=T[R],j=S[R],V=L*A*4*R;for(let Q=0;Q<W.count;Q++){const et=Q*y;g===!0&&(s.fromBufferAttribute(W,Q),b[V+et+0]=s.x,b[V+et+1]=s.y,b[V+et+2]=s.z,b[V+et+3]=0),v===!0&&(s.fromBufferAttribute(z,Q),b[V+et+4]=s.x,b[V+et+5]=s.y,b[V+et+6]=s.z,b[V+et+7]=0),m===!0&&(s.fromBufferAttribute(j,Q),b[V+et+8]=s.x,b[V+et+9]=s.y,b[V+et+10]=s.z,b[V+et+11]=j.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Ht(L,A)},n.set(r,d),r.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function lf(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class Il extends ve{constructor(t,e,n,s,a,o,r,l,c,h=Si){if(h!==Si&&h!==wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Si&&(n=Zn),n===void 0&&h===wi&&(n=Ai),super(null,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Oe,this.minFilter=l!==void 0?l:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ul=new ve,yo=new Il(1,1),Nl=new Tl,Fl=new Yc,Ol=new Rl,To=[],Eo=[],bo=new Float32Array(16),Ao=new Float32Array(9),wo=new Float32Array(4);function Di(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=To[s];if(a===void 0&&(a=new Float32Array(s),To[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zs(i,t){let e=Eo[t];e===void 0&&(e=new Int32Array(t),Eo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function uf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function df(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function ff(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;wo.set(n),i.uniformMatrix2fv(this.addr,!1,wo),pe(e,n)}}function pf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Ao.set(n),i.uniformMatrix3fv(this.addr,!1,Ao),pe(e,n)}}function mf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;bo.set(n),i.uniformMatrix4fv(this.addr,!1,bo),pe(e,n)}}function gf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _f(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function xf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function Mf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function Tf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function Ef(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(yo.compareFunction=Ml,a=yo):a=Ul,e.setTexture2D(t||a,s)}function bf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fl,s)}function Af(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ol,s)}function wf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nl,s)}function Cf(i){switch(i){case 5126:return cf;case 35664:return hf;case 35665:return uf;case 35666:return df;case 35674:return ff;case 35675:return pf;case 35676:return mf;case 5124:case 35670:return gf;case 35667:case 35671:return _f;case 35668:case 35672:return vf;case 35669:case 35673:return xf;case 5125:return Mf;case 36294:return Sf;case 36295:return yf;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return Ef;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Af;case 36289:case 36303:case 36311:case 36292:return wf}}function Rf(i,t){i.uniform1fv(this.addr,t)}function Pf(i,t){const e=Di(t,this.size,2);i.uniform2fv(this.addr,e)}function Lf(i,t){const e=Di(t,this.size,3);i.uniform3fv(this.addr,e)}function Df(i,t){const e=Di(t,this.size,4);i.uniform4fv(this.addr,e)}function If(i,t){const e=Di(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Uf(i,t){const e=Di(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nf(i,t){const e=Di(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ff(i,t){i.uniform1iv(this.addr,t)}function Of(i,t){i.uniform2iv(this.addr,t)}function Bf(i,t){i.uniform3iv(this.addr,t)}function zf(i,t){i.uniform4iv(this.addr,t)}function kf(i,t){i.uniform1uiv(this.addr,t)}function Gf(i,t){i.uniform2uiv(this.addr,t)}function Hf(i,t){i.uniform3uiv(this.addr,t)}function Vf(i,t){i.uniform4uiv(this.addr,t)}function Wf(i,t,e){const n=this.cache,s=t.length,a=Zs(e,s);fe(n,a)||(i.uniform1iv(this.addr,a),pe(n,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ul,a[o])}function Xf(i,t,e){const n=this.cache,s=t.length,a=Zs(e,s);fe(n,a)||(i.uniform1iv(this.addr,a),pe(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fl,a[o])}function qf(i,t,e){const n=this.cache,s=t.length,a=Zs(e,s);fe(n,a)||(i.uniform1iv(this.addr,a),pe(n,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ol,a[o])}function Yf(i,t,e){const n=this.cache,s=t.length,a=Zs(e,s);fe(n,a)||(i.uniform1iv(this.addr,a),pe(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nl,a[o])}function Zf(i){switch(i){case 5126:return Rf;case 35664:return Pf;case 35665:return Lf;case 35666:return Df;case 35674:return If;case 35675:return Uf;case 35676:return Nf;case 5124:case 35670:return Ff;case 35667:case 35671:return Of;case 35668:case 35672:return Bf;case 35669:case 35673:return zf;case 5125:return kf;case 36294:return Gf;case 36295:return Hf;case 36296:return Vf;case 35678:case 36198:case 36298:case 36306:case 35682:return Wf;case 35679:case 36299:case 36307:return Xf;case 35680:case 36300:case 36308:case 36293:return qf;case 36289:case 36303:case 36311:case 36292:return Yf}}class Kf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cf(e.type)}}class jf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zf(e.type)}}class $f{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function Co(i,t){i.seq.push(t),i.map[t.id]=t}function Qf(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const a=ba.exec(n),o=ba.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){Co(e,c===void 0?new Kf(r,i,t):new jf(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new $f(r),Co(e,u)),e=u}}}class ks{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);Qf(a,o,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ro(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jf=37297;let tp=0;function ep(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Po=new Xt;function np(i){Zt._getMatrix(Po,Zt.workingColorSpace,i);const t=`mat3( ${Po.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Xs:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lo(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+ep(i.getShaderSource(t),o)}else return s}function ip(i,t){const e=np(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sp(i,t){let e;switch(t){case _c:e="Linear";break;case vc:e="Reinhard";break;case xc:e="Cineon";break;case Mc:e="ACESFilmic";break;case yc:e="AgX";break;case Tc:e="Neutral";break;case Sc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bs=new G;function ap(){Zt.getLuminanceCoefficients(bs);const i=bs.x.toFixed(4),t=bs.y.toFixed(4),e=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qi).join(`
`)}function op(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function qi(i){return i!==""}function Do(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Io(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function xr(i){return i.replace(cp,up)}const hp=new Map;function up(i,t){let e=Yt[t];if(e===void 0){const n=hp.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xr(e)}const dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uo(i){return i.replace(dp,fp)}function fp(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function No(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function mp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case bi:t="ENVMAP_TYPE_CUBE";break;case Ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bi:t="ENVMAP_MODE_REFRACTION";break}return t}function _p(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case mc:t="ENVMAP_BLENDING_MIX";break;case gc:t="ENVMAP_BLENDING_ADD";break}return t}function vp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xp(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=pp(e),c=mp(e),h=gp(e),u=_p(e),d=vp(e),p=rp(e),g=op(a),v=s.createProgram();let m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qi).join(`
`),f.length>0&&(f+=`
`)):(m=[No(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),f=[No(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Yt.tonemapping_pars_fragment:"",e.toneMapping!==_n?sp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,ip("linearToOutputTexel",e.outputColorSpace),ap(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qi).join(`
`)),o=xr(o),o=Do(o,e),o=Io(o,e),r=xr(r),r=Do(r,e),r=Io(r,e),o=Uo(o),r=Uo(r),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=T+m+o,M=T+f+r,L=Ro(s,s.VERTEX_SHADER,S),A=Ro(s,s.FRAGMENT_SHADER,M);s.attachShader(v,L),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(R){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(L).trim(),j=s.getShaderInfoLog(A).trim();let V=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,A);else{const et=Lo(s,L,"vertex"),$=Lo(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+et+`
`+$)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||j==="")&&(Q=!1);Q&&(R.diagnostics={runnable:V,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:j,prefix:f}})}s.deleteShader(L),s.deleteShader(A),C=new ks(s,v),y=lp(s,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Jf)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let Mp=0;class Sp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yp(t),e.set(t,n)),n}}class yp{constructor(t){this.id=Mp++,this.code=t,this.usedTimes=0}}function Tp(i,t,e,n,s,a,o){const r=new Lr,l=new Sp,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,R,W,z){const j=W.fog,V=z.geometry,Q=y.isMeshStandardMaterial?W.environment:null,et=(y.isMeshStandardMaterial?e:t).get(y.envMap||Q),$=et&&et.mapping===Ws?et.image.height:null,ht=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const Et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,X=Et!==void 0?Et.length:0;let Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let rt,N,q,it;if(ht){const jt=Je[ht];rt=jt.vertexShader,N=jt.fragmentShader}else rt=y.vertexShader,N=y.fragmentShader,l.update(y),q=l.getVertexShaderID(y),it=l.getFragmentShaderID(y);const nt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),ct=z.isInstancedMesh===!0,Mt=z.isBatchedMesh===!0,At=!!y.map,vt=!!y.matcap,Bt=!!et,I=!!y.aoMap,$t=!!y.lightMap,It=!!y.bumpMap,Ut=!!y.normalMap,bt=!!y.displacementMap,qt=!!y.emissiveMap,Ct=!!y.metalnessMap,w=!!y.roughnessMap,_=y.anisotropy>0,D=y.clearcoat>0,U=y.dispersion>0,k=y.iridescence>0,H=y.sheen>0,ot=y.transmission>0,st=_&&!!y.anisotropyMap,lt=D&&!!y.clearcoatMap,gt=D&&!!y.clearcoatNormalMap,tt=D&&!!y.clearcoatRoughnessMap,ut=k&&!!y.iridescenceMap,yt=k&&!!y.iridescenceThicknessMap,wt=H&&!!y.sheenColorMap,pt=H&&!!y.sheenRoughnessMap,Nt=!!y.specularMap,Ft=!!y.specularColorMap,Vt=!!y.specularIntensityMap,F=ot&&!!y.transmissionMap,xt=ot&&!!y.thicknessMap,J=!!y.gradientMap,at=!!y.alphaMap,St=y.alphaTest>0,mt=!!y.alphaHash,zt=!!y.extensions;let re=_n;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(re=i.toneMapping);const me={shaderID:ht,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:N,defines:y.defines,customVertexShaderID:q,customFragmentShaderID:it,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&z._colorsTexture!==null,instancing:ct,instancingColor:ct&&z.instanceColor!==null,instancingMorph:ct&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Pi,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:vt,envMap:Bt,envMapMode:Bt&&et.mapping,envMapCubeUVHeight:$,aoMap:I,lightMap:$t,bumpMap:It,normalMap:Ut,displacementMap:d&&bt,emissiveMap:qt,normalMapObjectSpace:Ut&&y.normalMapType===Cc,normalMapTangentSpace:Ut&&y.normalMapType===wc,metalnessMap:Ct,roughnessMap:w,anisotropy:_,anisotropyMap:st,clearcoat:D,clearcoatMap:lt,clearcoatNormalMap:gt,clearcoatRoughnessMap:tt,dispersion:U,iridescence:k,iridescenceMap:ut,iridescenceThicknessMap:yt,sheen:H,sheenColorMap:wt,sheenRoughnessMap:pt,specularMap:Nt,specularColorMap:Ft,specularIntensityMap:Vt,transmission:ot,transmissionMap:F,thicknessMap:xt,gradientMap:J,opaque:y.transparent===!1&&y.blending===Yn&&y.alphaToCoverage===!1,alphaMap:at,alphaTest:St,alphaHash:mt,combine:y.combine,mapUv:At&&v(y.map.channel),aoMapUv:I&&v(y.aoMap.channel),lightMapUv:$t&&v(y.lightMap.channel),bumpMapUv:It&&v(y.bumpMap.channel),normalMapUv:Ut&&v(y.normalMap.channel),displacementMapUv:bt&&v(y.displacementMap.channel),emissiveMapUv:qt&&v(y.emissiveMap.channel),metalnessMapUv:Ct&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:st&&v(y.anisotropyMap.channel),clearcoatMapUv:lt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(y.sheenRoughnessMap.channel),specularMapUv:Nt&&v(y.specularMap.channel),specularColorMapUv:Ft&&v(y.specularColorMap.channel),specularIntensityMapUv:Vt&&v(y.specularIntensityMap.channel),transmissionMapUv:F&&v(y.transmissionMap.channel),thicknessMapUv:xt&&v(y.thicknessMap.channel),alphaMapUv:at&&v(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ut||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(At||at),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ft,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Y,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&Zt.getTransfer(y.map.colorSpace)===ee,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(y.emissiveMap.colorSpace)===ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ke,flipSided:y.side===Ce,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function f(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)x.push(R),x.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(T(x,y),S(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function T(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function S(y,x){r.disableAll(),x.supportsVertexTextures&&r.enable(0),x.instancing&&r.enable(1),x.instancingColor&&r.enable(2),x.instancingMorph&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),x.dispersion&&r.enable(20),x.batchingColor&&r.enable(21),y.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reverseDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),y.push(r.mask)}function M(y){const x=g[y.type];let R;if(x){const W=Je[x];R=ah.clone(W.uniforms)}else R=y.uniforms;return R}function L(y,x){let R;for(let W=0,z=h.length;W<z;W++){const j=h[W];if(j.cacheKey===x){R=j,++R.usedTimes;break}}return R===void 0&&(R=new xp(i,x,y,a),h.push(R)),R}function A(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function b(y){l.remove(y)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:L,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:C}}function Ep(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Oo(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function r(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||bp),n.length>1&&n.sort(d||Fo),s.length>1&&s.sort(d||Fo)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function Ap(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Oo,i.set(n,[o])):s>=a.length?(o=new Oo,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new kt};break;case"SpotLight":e={position:new G,direction:new G,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Cp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Rp=0;function Pp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lp(i){const t=new wp,e=Cp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const s=new G,a=new oe,o=new oe;function r(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,T=0,S=0,M=0,L=0,A=0,b=0;c.sort(Pp);for(let y=0,x=c.length;y<x;y++){const R=c[y],W=R.color,z=R.intensity,j=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=W.r*z,u+=W.g*z,d+=W.b*z;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(R.sh.coefficients[Q],z);b++}else if(R.isDirectionalLight){const Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,$=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=R.shadow.matrix,T++}n.directional[p]=Q,p++}else if(R.isSpotLight){const Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(W).multiplyScalar(z),Q.distance=j,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[v]=Q;const et=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,et.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=et.matrix,R.castShadow){const $=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=V,M++}v++}else if(R.isRectAreaLight){const Q=t.get(R);Q.color.copy(W).multiplyScalar(z),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=Q,m++}else if(R.isPointLight){const Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){const et=R.shadow,$=e.get(R);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=Q,g++}else if(R.isHemisphereLight){const Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(z),Q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[f]=Q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==M||C.numSpotMaps!==L||C.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=M,C.numSpotMaps=L,C.numLightProbes=b,n.version=Rp++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const S=c[f];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),a.copy(S.matrixWorld),a.premultiply(m),o.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:r,setupView:l,state:n}}function Bo(i){const t=new Lp(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function Dp(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Bo(i),t.set(s,[r])):a>=o.length?(r=new Bo(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class Ip extends ts{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Up extends ts{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fp=`uniform sampler2D shadow_pass;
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
}`;function Op(i,t,e){let n=new Pl;const s=new Ht,a=new Ht,o=new le,r=new Ip({depthPacking:Ac}),l=new Up,c={},h=e.maxTextureSize,u={[In]:Ce,[Ce]:In,[Ke]:Ke},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Np,fragmentShader:Fp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let f=this.type;this.render=function(A,b,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ln),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=f!==hn&&this.type===hn,j=f===hn&&this.type!==hn;for(let V=0,Q=A.length;V<Q;V++){const et=A[V],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ht=$.getFrameExtents();if(s.multiply(ht),a.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/ht.x),s.x=a.x*ht.x,$.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/ht.y),s.y=a.y*ht.y,$.mapSize.y=a.y)),$.map===null||z===!0||j===!0){const X=this.type!==hn?{minFilter:Oe,magFilter:Oe}:{};$.map!==null&&$.map.dispose(),$.map=new en(s.x,s.y,X),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const Et=$.getViewportCount();for(let X=0;X<Et;X++){const Y=$.getViewport(X);o.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),W.viewport(o),$.updateMatrices(et,X),n=$.getFrustum(),M(b,C,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===hn&&T($,C),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,R)};function T(A,b){const C=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new en(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,C,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,C,p,v,null)}function S(A,b,C,y){let x=null;const R=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:r,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const W=x.uuid,z=b.uuid;let j=c[W];j===void 0&&(j={},c[W]=j);let V=j[z];V===void 0&&(V=x.clone(),j[z]=V,b.addEventListener("dispose",L)),x=V}if(x.visible=b.visible,x.wireframe=b.wireframe,y===hn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:u[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const W=i.properties.get(x);W.light=C}return x}function M(A,b,C,y,x){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===hn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const z=t.update(A),j=A.material;if(Array.isArray(j)){const V=z.groups;for(let Q=0,et=V.length;Q<et;Q++){const $=V[Q],ht=j[$.materialIndex];if(ht&&ht.visible){const Et=S(A,ht,y,x);A.onBeforeShadow(i,A,b,C,z,Et,$),i.renderBufferDirect(C,null,z,Et,A,$),A.onAfterShadow(i,A,b,C,z,Et,$)}}}else if(j.visible){const V=S(A,j,y,x);A.onBeforeShadow(i,A,b,C,z,V,null),i.renderBufferDirect(C,null,z,V,A,null),A.onAfterShadow(i,A,b,C,z,V,null)}}const W=A.children;for(let z=0,j=W.length;z<j;z++)M(W[z],b,C,y,x)}function L(A){A.target.removeEventListener("dispose",L);for(const C in c){const y=c[C],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Bp={[Na]:Fa,[Oa]:ka,[Ba]:Ga,[Ti]:za,[Fa]:Na,[ka]:Oa,[Ga]:Ba,[za]:Ti};function zp(i,t){function e(){let F=!1;const xt=new le;let J=null;const at=new le(0,0,0,0);return{setMask:function(St){J!==St&&!F&&(i.colorMask(St,St,St,St),J=St)},setLocked:function(St){F=St},setClear:function(St,mt,zt,re,me){me===!0&&(St*=re,mt*=re,zt*=re),xt.set(St,mt,zt,re),at.equals(xt)===!1&&(i.clearColor(St,mt,zt,re),at.copy(xt))},reset:function(){F=!1,J=null,at.set(-1,0,0,0)}}}function n(){let F=!1,xt=!1,J=null,at=null,St=null;return{setReversed:function(mt){if(xt!==mt){const zt=t.get("EXT_clip_control");xt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const re=St;St=null,this.setClear(re)}xt=mt},getReversed:function(){return xt},setTest:function(mt){mt?nt(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!F&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(xt&&(mt=Bp[mt]),at!==mt){switch(mt){case Na:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=mt}},setLocked:function(mt){F=mt},setClear:function(mt){St!==mt&&(xt&&(mt=1-mt),i.clearDepth(mt),St=mt)},reset:function(){F=!1,J=null,at=null,St=null,xt=!1}}}function s(){let F=!1,xt=null,J=null,at=null,St=null,mt=null,zt=null,re=null,me=null;return{setTest:function(jt){F||(jt?nt(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(jt){xt!==jt&&!F&&(i.stencilMask(jt),xt=jt)},setFunc:function(jt,Pe,Ve){(J!==jt||at!==Pe||St!==Ve)&&(i.stencilFunc(jt,Pe,Ve),J=jt,at=Pe,St=Ve)},setOp:function(jt,Pe,Ve){(mt!==jt||zt!==Pe||re!==Ve)&&(i.stencilOp(jt,Pe,Ve),mt=jt,zt=Pe,re=Ve)},setLocked:function(jt){F=jt},setClear:function(jt){me!==jt&&(i.clearStencil(jt),me=jt)},reset:function(){F=!1,xt=null,J=null,at=null,St=null,mt=null,zt=null,re=null,me=null}}}const a=new e,o=new n,r=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,T=null,S=null,M=null,L=null,A=null,b=new kt(0,0,0),C=0,y=!1,x=null,R=null,W=null,z=null,j=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,et=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=et>=2);let ht=null,Et={};const X=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),rt=new le().fromArray(X),N=new le().fromArray(Y);function q(F,xt,J,at){const St=new Uint8Array(4),mt=i.createTexture();i.bindTexture(F,mt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<J;zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(xt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return mt}const it={};it[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Ti),It(!1),Ut(Hr),nt(i.CULL_FACE),I(Ln);function nt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ft(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ct(F,xt){return u[F]!==xt?(i.bindFramebuffer(F,xt),u[F]=xt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function Mt(F,xt){let J=p,at=!1;if(F){J=d.get(xt),J===void 0&&(J=[],d.set(xt,J));const St=F.textures;if(J.length!==St.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,zt=St.length;mt<zt;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=St.length,at=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,at=!0);at&&i.drawBuffers(J)}function At(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const vt={[Wn]:i.FUNC_ADD,[Ql]:i.FUNC_SUBTRACT,[Jl]:i.FUNC_REVERSE_SUBTRACT};vt[tc]=i.MIN,vt[ec]=i.MAX;const Bt={[nc]:i.ZERO,[ic]:i.ONE,[sc]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[hc]:i.SRC_ALPHA_SATURATE,[lc]:i.DST_COLOR,[rc]:i.DST_ALPHA,[ac]:i.ONE_MINUS_SRC_COLOR,[Ua]:i.ONE_MINUS_SRC_ALPHA,[cc]:i.ONE_MINUS_DST_COLOR,[oc]:i.ONE_MINUS_DST_ALPHA,[uc]:i.CONSTANT_COLOR,[dc]:i.ONE_MINUS_CONSTANT_COLOR,[fc]:i.CONSTANT_ALPHA,[pc]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,xt,J,at,St,mt,zt,re,me,jt){if(F===Ln){v===!0&&(ft(i.BLEND),v=!1);return}if(v===!1&&(nt(i.BLEND),v=!0),F!==$l){if(F!==m||jt!==y){if((f!==Wn||M!==Wn)&&(i.blendEquation(i.FUNC_ADD),f=Wn,M=Wn),jt)switch(F){case Yn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case Vr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wr:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wr:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,S=null,L=null,A=null,b.set(0,0,0),C=0,m=F,y=jt}return}St=St||xt,mt=mt||J,zt=zt||at,(xt!==f||St!==M)&&(i.blendEquationSeparate(vt[xt],vt[St]),f=xt,M=St),(J!==T||at!==S||mt!==L||zt!==A)&&(i.blendFuncSeparate(Bt[J],Bt[at],Bt[mt],Bt[zt]),T=J,S=at,L=mt,A=zt),(re.equals(b)===!1||me!==C)&&(i.blendColor(re.r,re.g,re.b,me),b.copy(re),C=me),m=F,y=!1}function $t(F,xt){F.side===Ke?ft(i.CULL_FACE):nt(i.CULL_FACE);let J=F.side===Ce;xt&&(J=!J),It(J),F.blending===Yn&&F.transparent===!1?I(Ln):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),a.setMask(F.colorWrite);const at=F.stencilWrite;r.setTest(at),at&&(r.setMask(F.stencilWriteMask),r.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),r.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(F){x!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),x=F)}function Ut(F){F!==Zl?(nt(i.CULL_FACE),F!==R&&(F===Hr?i.cullFace(i.BACK):F===Kl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),R=F}function bt(F){F!==W&&(Q&&i.lineWidth(F),W=F)}function qt(F,xt,J){F?(nt(i.POLYGON_OFFSET_FILL),(z!==xt||j!==J)&&(i.polygonOffset(xt,J),z=xt,j=J)):ft(i.POLYGON_OFFSET_FILL)}function Ct(F){F?nt(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function w(F){F===void 0&&(F=i.TEXTURE0+V-1),ht!==F&&(i.activeTexture(F),ht=F)}function _(F,xt,J){J===void 0&&(ht===null?J=i.TEXTURE0+V-1:J=ht);let at=Et[J];at===void 0&&(at={type:void 0,texture:void 0},Et[J]=at),(at.type!==F||at.texture!==xt)&&(ht!==J&&(i.activeTexture(J),ht=J),i.bindTexture(F,xt||it[F]),at.type=F,at.texture=xt)}function D(){const F=Et[ht];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function U(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(F){rt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),rt.copy(F))}function pt(F){N.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),N.copy(F))}function Nt(F,xt){let J=c.get(xt);J===void 0&&(J=new WeakMap,c.set(xt,J));let at=J.get(F);at===void 0&&(at=i.getUniformBlockIndex(xt,F.name),J.set(F,at))}function Ft(F,xt){const at=c.get(xt).get(F);l.get(xt)!==at&&(i.uniformBlockBinding(xt,at,F.__bindingPointIndex),l.set(xt,at))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,Et={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,T=null,S=null,M=null,L=null,A=null,b=new kt(0,0,0),C=0,y=!1,x=null,R=null,W=null,z=null,j=null,rt.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:nt,disable:ft,bindFramebuffer:ct,drawBuffers:Mt,useProgram:At,setBlending:I,setMaterial:$t,setFlipSided:It,setCullFace:Ut,setLineWidth:bt,setPolygonOffset:qt,setScissorTest:Ct,activeTexture:w,bindTexture:_,unbindTexture:D,compressedTexImage2D:U,compressedTexImage3D:k,texImage2D:ut,texImage3D:yt,updateUBOMapping:Nt,uniformBlockBinding:Ft,texStorage2D:gt,texStorage3D:tt,texSubImage2D:H,texSubImage3D:ot,compressedTexSubImage2D:st,compressedTexSubImage3D:lt,scissor:wt,viewport:pt,reset:Vt}}function zo(i,t,e,n){const s=kp(n);switch(e){case fl:return i*t;case ml:return i*t;case gl:return i*t*2;case _l:return i*t/s.components*s.byteLength;case Cr:return i*t/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Rr:return i*t*2/s.components*s.byteLength;case pl:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case Pr:return i*t*4/s.components*s.byteLength;case Us:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Ka:return Math.max(i,16)*Math.max(t,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(t,8)/2;case ja:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case er:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ir:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ar:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case or:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ur:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bs:case fr:case pr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case mr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gr:case _r:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(i){switch(i){case nn:case hl:return{byteLength:1,components:1};case Ki:case ul:case Ri:return{byteLength:2,components:1};case Ar:case wr:return{byteLength:2,components:4};case Zn:case br:case mn:return{byteLength:4,components:1};case dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Gp(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return p?new OffscreenCanvas(w,_):ji("canvas")}function v(w,_,D){let U=1;const k=Ct(w);if((k.width>D||k.height>D)&&(U=D/Math.max(k.width,k.height)),U<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const H=Math.floor(U*k.width),ot=Math.floor(U*k.height);u===void 0&&(u=g(H,ot));const st=_?g(H,ot):u;return st.width=H,st.height=ot,st.getContext("2d").drawImage(w,0,0,H,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+H+"x"+ot+")."),st}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,_,D,U,k=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let H=_;if(_===i.RED&&(D===i.FLOAT&&(H=i.R32F),D===i.HALF_FLOAT&&(H=i.R16F),D===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.R8UI),D===i.UNSIGNED_SHORT&&(H=i.R16UI),D===i.UNSIGNED_INT&&(H=i.R32UI),D===i.BYTE&&(H=i.R8I),D===i.SHORT&&(H=i.R16I),D===i.INT&&(H=i.R32I)),_===i.RG&&(D===i.FLOAT&&(H=i.RG32F),D===i.HALF_FLOAT&&(H=i.RG16F),D===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RG8UI),D===i.UNSIGNED_SHORT&&(H=i.RG16UI),D===i.UNSIGNED_INT&&(H=i.RG32UI),D===i.BYTE&&(H=i.RG8I),D===i.SHORT&&(H=i.RG16I),D===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGB8UI),D===i.UNSIGNED_SHORT&&(H=i.RGB16UI),D===i.UNSIGNED_INT&&(H=i.RGB32UI),D===i.BYTE&&(H=i.RGB8I),D===i.SHORT&&(H=i.RGB16I),D===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),D===i.UNSIGNED_INT&&(H=i.RGBA32UI),D===i.BYTE&&(H=i.RGBA8I),D===i.SHORT&&(H=i.RGBA16I),D===i.INT&&(H=i.RGBA32I)),_===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),_===i.RGBA){const ot=k?Xs:Zt.getTransfer(U);D===i.FLOAT&&(H=i.RGBA32F),D===i.HALF_FLOAT&&(H=i.RGBA16F),D===i.UNSIGNED_BYTE&&(H=ot===ee?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function M(w,_){let D;return w?_===null||_===Zn||_===Ai?D=i.DEPTH24_STENCIL8:_===mn?D=i.DEPTH32F_STENCIL8:_===Ki&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zn||_===Ai?D=i.DEPTH_COMPONENT24:_===mn?D=i.DEPTH_COMPONENT32F:_===Ki&&(D=i.DEPTH_COMPONENT16),D}function L(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Oe&&w.minFilter!==_e?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){const _=w.target;_.removeEventListener("dispose",A),C(_),_.isVideoTexture&&h.delete(_)}function b(w){const _=w.target;_.removeEventListener("dispose",b),x(_)}function C(w){const _=n.get(w);if(_.__webglInit===void 0)return;const D=w.source,U=d.get(D);if(U){const k=U[_.__cacheKey];k.usedTimes--,k.usedTimes===0&&y(w),Object.keys(U).length===0&&d.delete(D)}n.remove(w)}function y(w){const _=n.get(w);i.deleteTexture(_.__webglTexture);const D=w.source,U=d.get(D);delete U[_.__cacheKey],o.memory.textures--}function x(w){const _=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(_.__webglFramebuffer[U]))for(let k=0;k<_.__webglFramebuffer[U].length;k++)i.deleteFramebuffer(_.__webglFramebuffer[U][k]);else i.deleteFramebuffer(_.__webglFramebuffer[U]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[U])}else{if(Array.isArray(_.__webglFramebuffer))for(let U=0;U<_.__webglFramebuffer.length;U++)i.deleteFramebuffer(_.__webglFramebuffer[U]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let U=0;U<_.__webglColorRenderbuffer.length;U++)_.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[U]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const D=w.textures;for(let U=0,k=D.length;U<k;U++){const H=n.get(D[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(D[U])}n.remove(w)}let R=0;function W(){R=0}function z(){const w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function j(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function V(w,_){const D=n.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){const U=w.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(D,w,_);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+_)}function Q(w,_){const D=n.get(w);if(w.version>0&&D.__version!==w.version){N(D,w,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+_)}function et(w,_){const D=n.get(w);if(w.version>0&&D.__version!==w.version){N(D,w,_);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+_)}function $(w,_){const D=n.get(w);if(w.version>0&&D.__version!==w.version){q(D,w,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+_)}const ht={[Wa]:i.REPEAT,[Ne]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},Et={[Oe]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[as]:i.NEAREST_MIPMAP_LINEAR,[_e]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},X={[Rc]:i.NEVER,[Nc]:i.ALWAYS,[Pc]:i.LESS,[Ml]:i.LEQUAL,[Lc]:i.EQUAL,[Uc]:i.GEQUAL,[Dc]:i.GREATER,[Ic]:i.NOTEQUAL};function Y(w,_){if(_.type===mn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===_e||_.magFilter===Qs||_.magFilter===as||_.magFilter===pn||_.minFilter===_e||_.minFilter===Qs||_.minFilter===as||_.minFilter===pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ht[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ht[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ht[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Et[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Et[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,X[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Oe||_.minFilter!==as&&_.minFilter!==pn||_.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function rt(w,_){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));const U=_.source;let k=d.get(U);k===void 0&&(k={},d.set(U,k));const H=j(_);if(H!==w.__cacheKey){k[H]===void 0&&(k[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),k[H].usedTimes++;const ot=k[w.__cacheKey];ot!==void 0&&(k[w.__cacheKey].usedTimes--,ot.usedTimes===0&&y(_)),w.__cacheKey=H,w.__webglTexture=k[H].texture}return D}function N(w,_,D){let U=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=i.TEXTURE_3D);const k=rt(w,_),H=_.source;e.bindTexture(U,w.__webglTexture,i.TEXTURE0+D);const ot=n.get(H);if(H.version!==ot.__version||k===!0){e.activeTexture(i.TEXTURE0+D);const st=Zt.getPrimaries(Zt.workingColorSpace),lt=_.colorSpace===dn?null:Zt.getPrimaries(_.colorSpace),gt=_.colorSpace===dn||st===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let tt=v(_.image,!1,s.maxTextureSize);tt=qt(_,tt);const ut=a.convert(_.format,_.colorSpace),yt=a.convert(_.type);let wt=S(_.internalFormat,ut,yt,_.colorSpace,_.isVideoTexture);Y(U,_);let pt;const Nt=_.mipmaps,Ft=_.isVideoTexture!==!0,Vt=ot.__version===void 0||k===!0,F=H.dataReady,xt=L(_,tt);if(_.isDepthTexture)wt=M(_.format===wi,_.type),Vt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,wt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,wt,tt.width,tt.height,0,ut,yt,null));else if(_.isDataTexture)if(Nt.length>0){Ft&&Vt&&e.texStorage2D(i.TEXTURE_2D,xt,wt,Nt[0].width,Nt[0].height);for(let J=0,at=Nt.length;J<at;J++)pt=Nt[J],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,pt.width,pt.height,ut,yt,pt.data):e.texImage2D(i.TEXTURE_2D,J,wt,pt.width,pt.height,0,ut,yt,pt.data);_.generateMipmaps=!1}else Ft?(Vt&&e.texStorage2D(i.TEXTURE_2D,xt,wt,tt.width,tt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,ut,yt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,wt,tt.width,tt.height,0,ut,yt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ft&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,wt,Nt[0].width,Nt[0].height,tt.depth);for(let J=0,at=Nt.length;J<at;J++)if(pt=Nt[J],_.format!==Ge)if(ut!==null)if(Ft){if(F)if(_.layerUpdates.size>0){const St=zo(pt.width,pt.height,_.format,_.type);for(const mt of _.layerUpdates){const zt=pt.data.subarray(mt*St/pt.data.BYTES_PER_ELEMENT,(mt+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,mt,pt.width,pt.height,1,ut,zt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,pt.width,pt.height,tt.depth,ut,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,wt,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,pt.width,pt.height,tt.depth,ut,yt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,wt,pt.width,pt.height,tt.depth,0,ut,yt,pt.data)}else{Ft&&Vt&&e.texStorage2D(i.TEXTURE_2D,xt,wt,Nt[0].width,Nt[0].height);for(let J=0,at=Nt.length;J<at;J++)pt=Nt[J],_.format!==Ge?ut!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,pt.width,pt.height,ut,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,wt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,pt.width,pt.height,ut,yt,pt.data):e.texImage2D(i.TEXTURE_2D,J,wt,pt.width,pt.height,0,ut,yt,pt.data)}else if(_.isDataArrayTexture)if(Ft){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,wt,tt.width,tt.height,tt.depth),F)if(_.layerUpdates.size>0){const J=zo(tt.width,tt.height,_.format,_.type);for(const at of _.layerUpdates){const St=tt.data.subarray(at*J/tt.data.BYTES_PER_ELEMENT,(at+1)*J/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,tt.width,tt.height,1,ut,yt,St)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,yt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,tt.width,tt.height,tt.depth,0,ut,yt,tt.data);else if(_.isData3DTexture)Ft?(Vt&&e.texStorage3D(i.TEXTURE_3D,xt,wt,tt.width,tt.height,tt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,yt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,wt,tt.width,tt.height,tt.depth,0,ut,yt,tt.data);else if(_.isFramebufferTexture){if(Vt)if(Ft)e.texStorage2D(i.TEXTURE_2D,xt,wt,tt.width,tt.height);else{let J=tt.width,at=tt.height;for(let St=0;St<xt;St++)e.texImage2D(i.TEXTURE_2D,St,wt,J,at,0,ut,yt,null),J>>=1,at>>=1}}else if(Nt.length>0){if(Ft&&Vt){const J=Ct(Nt[0]);e.texStorage2D(i.TEXTURE_2D,xt,wt,J.width,J.height)}for(let J=0,at=Nt.length;J<at;J++)pt=Nt[J],Ft?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ut,yt,pt):e.texImage2D(i.TEXTURE_2D,J,wt,ut,yt,pt);_.generateMipmaps=!1}else if(Ft){if(Vt){const J=Ct(tt);e.texStorage2D(i.TEXTURE_2D,xt,wt,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,yt,tt)}else e.texImage2D(i.TEXTURE_2D,0,wt,ut,yt,tt);m(_)&&f(U),ot.__version=H.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function q(w,_,D){if(_.image.length!==6)return;const U=rt(w,_),k=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+D);const H=n.get(k);if(k.version!==H.__version||U===!0){e.activeTexture(i.TEXTURE0+D);const ot=Zt.getPrimaries(Zt.workingColorSpace),st=_.colorSpace===dn?null:Zt.getPrimaries(_.colorSpace),lt=_.colorSpace===dn||ot===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const gt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,ut=[];for(let at=0;at<6;at++)!gt&&!tt?ut[at]=v(_.image[at],!0,s.maxCubemapSize):ut[at]=tt?_.image[at].image:_.image[at],ut[at]=qt(_,ut[at]);const yt=ut[0],wt=a.convert(_.format,_.colorSpace),pt=a.convert(_.type),Nt=S(_.internalFormat,wt,pt,_.colorSpace),Ft=_.isVideoTexture!==!0,Vt=H.__version===void 0||U===!0,F=k.dataReady;let xt=L(_,yt);Y(i.TEXTURE_CUBE_MAP,_);let J;if(gt){Ft&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Nt,yt.width,yt.height);for(let at=0;at<6;at++){J=ut[at].mipmaps;for(let St=0;St<J.length;St++){const mt=J[St];_.format!==Ge?wt!==null?Ft?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,mt.width,mt.height,wt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,Nt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,0,0,mt.width,mt.height,wt,pt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St,Nt,mt.width,mt.height,0,wt,pt,mt.data)}}}else{if(J=_.mipmaps,Ft&&Vt){J.length>0&&xt++;const at=Ct(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Nt,at.width,at.height)}for(let at=0;at<6;at++)if(tt){Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ut[at].width,ut[at].height,wt,pt,ut[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,ut[at].width,ut[at].height,0,wt,pt,ut[at].data);for(let St=0;St<J.length;St++){const zt=J[St].image[at].image;Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,zt.width,zt.height,wt,pt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,Nt,zt.width,zt.height,0,wt,pt,zt.data)}}else{Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,wt,pt,ut[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,wt,pt,ut[at]);for(let St=0;St<J.length;St++){const mt=J[St];Ft?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,0,0,wt,pt,mt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,St+1,Nt,wt,pt,mt.image[at])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),H.__version=k.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function it(w,_,D,U,k,H){const ot=a.convert(D.format,D.colorSpace),st=a.convert(D.type),lt=S(D.internalFormat,ot,st,D.colorSpace),gt=n.get(_),tt=n.get(D);if(tt.__renderTarget=_,!gt.__hasExternalTextures){const ut=Math.max(1,_.width>>H),yt=Math.max(1,_.height>>H);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,H,lt,ut,yt,_.depth,0,ot,st,null):e.texImage2D(k,H,lt,ut,yt,0,ot,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Ut(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,k,tt.__webglTexture,0,It(_)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,k,tt.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(w,_,D){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){const U=_.depthTexture,k=U&&U.isDepthTexture?U.type:null,H=M(_.stencilBuffer,k),ot=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=It(_);Ut(_)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,H,_.width,_.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,w)}else{const U=_.textures;for(let k=0;k<U.length;k++){const H=U[k],ot=a.convert(H.format,H.colorSpace),st=a.convert(H.type),lt=S(H.internalFormat,ot,st,H.colorSpace),gt=It(_);D&&Ut(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,lt,_.width,_.height):Ut(_)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,lt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,lt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const U=n.get(_.depthTexture);U.__renderTarget=_,(!U.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);const k=U.__webglTexture,H=It(_);if(_.depthTexture.format===Si)Ut(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(_.depthTexture.format===wi)Ut(_)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function ct(w){const _=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const U=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),U){const k=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,U.removeEventListener("dispose",k)};U.addEventListener("dispose",k),_.__depthDisposeCallback=k}_.__boundDepthTexture=U}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");ft(_.__webglFramebuffer,w)}else if(D){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]===void 0)_.__webglDepthbuffer[U]=i.createRenderbuffer(),nt(_.__webglDepthbuffer[U],w,!1);else{const k=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,H)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),nt(_.__webglDepthbuffer,w,!1);else{const U=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(w,_,D){const U=n.get(w);_!==void 0&&it(U.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&ct(w)}function At(w){const _=w.texture,D=n.get(w),U=n.get(_);w.addEventListener("dispose",b);const k=w.textures,H=w.isWebGLCubeRenderTarget===!0,ot=k.length>1;if(ot||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=_.version,o.memory.textures++),H){D.__webglFramebuffer=[];for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[st]=[];for(let lt=0;lt<_.mipmaps.length;lt++)D.__webglFramebuffer[st][lt]=i.createFramebuffer()}else D.__webglFramebuffer[st]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let st=0;st<_.mipmaps.length;st++)D.__webglFramebuffer[st]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ot)for(let st=0,lt=k.length;st<lt;st++){const gt=n.get(k[st]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ut(w)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let st=0;st<k.length;st++){const lt=k[st];D.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[st]);const gt=a.convert(lt.format,lt.colorSpace),tt=a.convert(lt.type),ut=S(lt.internalFormat,gt,tt,lt.colorSpace,w.isXRRenderTarget===!0),yt=It(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ut,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,D.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(D.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Y(i.TEXTURE_CUBE_MAP,_);for(let st=0;st<6;st++)if(_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)it(D.__webglFramebuffer[st][lt],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else it(D.__webglFramebuffer[st],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let st=0,lt=k.length;st<lt;st++){const gt=k[st],tt=n.get(gt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Y(i.TEXTURE_2D,gt),it(D.__webglFramebuffer,w,gt,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),m(gt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(st=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,U.__webglTexture),Y(st,_),_.mipmaps&&_.mipmaps.length>0)for(let lt=0;lt<_.mipmaps.length;lt++)it(D.__webglFramebuffer[lt],w,_,i.COLOR_ATTACHMENT0,st,lt);else it(D.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,st,0);m(_)&&f(st),e.unbindTexture()}w.depthBuffer&&ct(w)}function vt(w){const _=w.textures;for(let D=0,U=_.length;D<U;D++){const k=_[D];if(m(k)){const H=T(w),ot=n.get(k).__webglTexture;e.bindTexture(H,ot),f(H),e.unbindTexture()}}}const Bt=[],I=[];function $t(w){if(w.samples>0){if(Ut(w)===!1){const _=w.textures,D=w.width,U=w.height;let k=i.COLOR_BUFFER_BIT;const H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(w),st=_.length>1;if(st)for(let lt=0;lt<_.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let lt=0;lt<_.length;lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);const gt=n.get(_[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,D,U,0,0,D,U,k,i.NEAREST),l===!0&&(Bt.length=0,I.length=0,Bt.push(i.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Bt.push(H),I.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let lt=0;lt<_.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);const gt=n.get(_[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function It(w){return Math.min(s.maxSamples,w.samples)}function Ut(w){const _=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function bt(w){const _=o.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function qt(w,_){const D=w.colorSpace,U=w.format,k=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==Pi&&D!==dn&&(Zt.getTransfer(D)===ee?(U!==Ge||k!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function Ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=V,this.setTexture2DArray=Q,this.setTexture3D=et,this.setTextureCube=$,this.rebindTextures=Mt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ut}function Hp(i,t){function e(n,s=dn){let a;const o=Zt.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===Ar)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===Ki)return i.UNSIGNED_SHORT;if(n===br)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===fl)return i.ALPHA;if(n===pl)return i.RGB;if(n===Ge)return i.RGBA;if(n===ml)return i.LUMINANCE;if(n===gl)return i.LUMINANCE_ALPHA;if(n===Si)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===Cr)return i.RED_INTEGER;if(n===vl)return i.RG;if(n===Rr)return i.RG_INTEGER;if(n===Pr)return i.RGBA_INTEGER;if(n===Us||n===Ns||n===Fs||n===Os)if(o===ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Us)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ns)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Us)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ns)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ka)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===qa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===$a||n===Qa)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ja||n===$a)return o===ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===tr||n===er||n===nr||n===ir||n===sr||n===ar||n===rr||n===or||n===lr||n===cr||n===hr||n===ur||n===dr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Ja)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===er)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ir)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ar)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===or)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ur)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bs||n===fr||n===pr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Bs)return o===ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===mr||n===gr||n===_r)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Bs)return a.COMPRESSED_RED_RGTC1_EXT;if(n===mr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_r)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Vp extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class vi extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wp={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Xp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qp=`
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

}`;class Yp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ve,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new he({vertexShader:Xp,fragmentShader:qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zp extends Jn{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=new Yp,m=e.getContextAttributes();let f=null,T=null;const S=[],M=[],L=new Ht;let A=null;const b=new ke;b.viewport=new le;const C=new ke;C.viewport=new le;const y=[b,C],x=new Vp;let R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=S[N];return q===void 0&&(q=new Aa,S[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=S[N];return q===void 0&&(q=new Aa,S[N]=q),q.getGripSpace()},this.getHand=function(N){let q=S[N];return q===void 0&&(q=new Aa,S[N]=q),q.getHandSpace()};function z(N){const q=M.indexOf(N.inputSource);if(q===-1)return;const it=S[q];it!==void 0&&(it.update(N.inputSource,N.frame,c||o),it.dispatchEvent({type:N.type,data:N.inputSource}))}function j(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",V);for(let N=0;N<S.length;N++){const q=M[N];q!==null&&(M[N]=null,S[N].disconnect(q))}R=null,W=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new en(p.framebufferWidth,p.framebufferHeight,{format:Ge,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,it=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?wi:Si,it=m.stencil?Ai:Zn);const ft={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:a};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new en(d.textureWidth,d.textureHeight,{format:Ge,type:nn,depthTexture:new Il(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(N){for(let q=0;q<N.removed.length;q++){const it=N.removed[q],nt=M.indexOf(it);nt>=0&&(M[nt]=null,S[nt].disconnect(it))}for(let q=0;q<N.added.length;q++){const it=N.added[q];let nt=M.indexOf(it);if(nt===-1){for(let ct=0;ct<S.length;ct++)if(ct>=M.length){M.push(it),nt=ct;break}else if(M[ct]===null){M[ct]=it,nt=ct;break}if(nt===-1)break}const ft=S[nt];ft&&ft.connect(it)}}const Q=new G,et=new G;function $(N,q,it){Q.setFromMatrixPosition(q.matrixWorld),et.setFromMatrixPosition(it.matrixWorld);const nt=Q.distanceTo(et),ft=q.projectionMatrix.elements,ct=it.projectionMatrix.elements,Mt=ft[14]/(ft[10]-1),At=ft[14]/(ft[10]+1),vt=(ft[9]+1)/ft[5],Bt=(ft[9]-1)/ft[5],I=(ft[8]-1)/ft[0],$t=(ct[8]+1)/ct[0],It=Mt*I,Ut=Mt*$t,bt=nt/(-I+$t),qt=bt*-I;if(q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(qt),N.translateZ(bt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ft[10]===-1)N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ct=Mt+bt,w=At+bt,_=It-qt,D=Ut+(nt-qt),U=vt*At/w*Ct,k=Bt*At/w*Ct;N.projectionMatrix.makePerspective(_,D,U,k,Ct,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ht(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let q=N.near,it=N.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(it=v.depthFar)),x.near=C.near=b.near=q,x.far=C.far=b.far=it,(R!==x.near||W!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,W=x.far),b.layers.mask=N.layers.mask|2,C.layers.mask=N.layers.mask|4,x.layers.mask=b.layers.mask|C.layers.mask;const nt=N.parent,ft=x.cameras;ht(x,nt);for(let ct=0;ct<ft.length;ct++)ht(ft[ct],nt);ft.length===2?$(x,b,C):x.projectionMatrix.copy(b.projectionMatrix),Et(N,x,nt)};function Et(N,q,it){it===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(it.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=vr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let X=null;function Y(N,q){if(h=q.getViewerPose(c||o),g=q,h!==null){const it=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let nt=!1;it.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let ct=0;ct<it.length;ct++){const Mt=it[ct];let At=null;if(p!==null)At=p.getViewport(Mt);else{const Bt=u.getViewSubImage(d,Mt);At=Bt.viewport,ct===0&&(t.setRenderTargetTextures(T,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(T))}let vt=y[ct];vt===void 0&&(vt=new ke,vt.layers.enable(ct),vt.viewport=new le,y[ct]=vt),vt.matrix.fromArray(Mt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Mt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(At.x,At.y,At.width,At.height),ct===0&&(x.matrix.copy(vt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(vt)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")){const ct=u.getDepthInformation(it[0]);ct&&ct.isValid&&ct.texture&&v.init(t,ct,s.renderState)}}for(let it=0;it<S.length;it++){const nt=M[it],ft=S[it];nt!==null&&ft!==void 0&&ft.update(nt,q,c||o)}X&&X(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}const rt=new Ll;rt.setAnimationLoop(Y),this.setAnimationLoop=function(N){X=N},this.dispose=function(){}}}const Gn=new Mn,Kp=new oe;function jp(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,wl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,S,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,T,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ce&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ce&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=t.get(f),S=T.envMap,M=T.envMapRotation;S&&(m.envMap.value=S,Gn.copy(M),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),m.envMapRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(Gn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ce&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $p(i,t,e,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){const M=S.program;n.uniformBlockBinding(T,M)}function c(T,S){let M=s[T.id];M===void 0&&(g(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",m));const L=S.program;n.updateUBOMapping(T,L);const A=t.render.frame;a[T.id]!==A&&(d(T),a[T.id]=A)}function h(T){const S=u();T.__bindingPointIndex=S;const M=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let T=0;T<r;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const S=s[T.id],M=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,b=M.length;A<b;A++){const C=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,x=C.length;y<x;y++){const R=C[y];if(p(R,A,y,L)===!0){const W=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let j=0;for(let V=0;V<z.length;V++){const Q=z[V],et=v(Q);typeof Q=="number"||typeof Q=="boolean"?(R.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,W+j,R.__data)):Q.isMatrix3?(R.__data[0]=Q.elements[0],R.__data[1]=Q.elements[1],R.__data[2]=Q.elements[2],R.__data[3]=0,R.__data[4]=Q.elements[3],R.__data[5]=Q.elements[4],R.__data[6]=Q.elements[5],R.__data[7]=0,R.__data[8]=Q.elements[6],R.__data[9]=Q.elements[7],R.__data[10]=Q.elements[8],R.__data[11]=0):(Q.toArray(R.__data,j),j+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,M,L){const A=T.value,b=S+"_"+M;if(L[b]===void 0)return typeof A=="number"||typeof A=="boolean"?L[b]=A:L[b]=A.clone(),!0;{const C=L[b];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[b]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(T){const S=T.uniforms;let M=0;const L=16;for(let b=0,C=S.length;b<C;b++){const y=Array.isArray(S[b])?S[b]:[S[b]];for(let x=0,R=y.length;x<R;x++){const W=y[x],z=Array.isArray(W.value)?W.value:[W.value];for(let j=0,V=z.length;j<V;j++){const Q=z[j],et=v(Q),$=M%L,ht=$%et.boundary,Et=$+ht;M+=ht,Et!==0&&L-Et<et.storage&&(M+=L-Et),W.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=et.storage}}}const A=M%L;return A>0&&(M+=L-A),T.__size=M,T.__cache={},this}function v(T){const S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){const S=T.target;S.removeEventListener("dispose",m);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete a[S.id]}function f(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},a={}}return{bind:l,update:c,dispose:f}}class Qp{constructor(t={}){const{canvas:e=zc(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=_n,this.toneMappingExposure=1;const M=this;let L=!1,A=0,b=0,C=null,y=-1,x=null;const R=new le,W=new le;let z=null;const j=new kt(0);let V=0,Q=e.width,et=e.height,$=1,ht=null,Et=null;const X=new le(0,0,Q,et),Y=new le(0,0,Q,et);let rt=!1;const N=new Pl;let q=!1,it=!1;const nt=new oe,ft=new oe,ct=new G,Mt=new le,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function Bt(){return C===null?$:1}let I=n;function $t(E,O){return e.getContext(E,O)}try{const E={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Er}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",mt,!1),I===null){const O="webgl2";if(I=$t(O,E),I===null)throw $t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let It,Ut,bt,qt,Ct,w,_,D,U,k,H,ot,st,lt,gt,tt,ut,yt,wt,pt,Nt,Ft,Vt,F;function xt(){It=new nf(I),It.init(),Ft=new Hp(I,It),Ut=new jd(I,It,t,Ft),bt=new zp(I,It),Ut.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),qt=new rf(I),Ct=new Ep,w=new Gp(I,It,bt,Ct,Ut,Ft,qt),_=new Qd(M),D=new ef(M),U=new dh(I),Vt=new Zd(I,U),k=new sf(I,U,qt,Vt),H=new lf(I,k,U,qt),wt=new of(I,Ut,w),tt=new $d(Ct),ot=new Tp(M,_,D,It,Ut,Vt,tt),st=new jp(M,Ct),lt=new Ap,gt=new Dp(It),yt=new Yd(M,_,D,bt,H,p,l),ut=new Op(M,H,Ut),F=new $p(I,qt,Ut,bt),pt=new Kd(I,It,qt),Nt=new af(I,It,qt),qt.programs=ot.programs,M.capabilities=Ut,M.extensions=It,M.properties=Ct,M.renderLists=lt,M.shadowMap=ut,M.state=bt,M.info=qt}xt();const J=new Zp(M,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=It.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=It.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(Q,et,!1))},this.getSize=function(E){return E.set(Q,et)},this.setSize=function(E,O,Z=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,et=O,e.width=Math.floor(E*$),e.height=Math.floor(O*$),Z===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(Q*$,et*$).floor()},this.setDrawingBufferSize=function(E,O,Z){Q=E,et=O,$=Z,e.width=Math.floor(E*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(X)},this.setViewport=function(E,O,Z,K){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,O,Z,K),bt.viewport(R.copy(X).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(Y)},this.setScissor=function(E,O,Z,K){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,O,Z,K),bt.scissor(W.copy(Y).multiplyScalar($).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){bt.setScissorTest(rt=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(E=!0,O=!0,Z=!0){let K=0;if(E){let B=!1;if(C!==null){const dt=C.texture.format;B=dt===Pr||dt===Rr||dt===Cr}if(B){const dt=C.texture.type,Tt=dt===nn||dt===Zn||dt===Ki||dt===Ai||dt===Ar||dt===wr,Rt=yt.getClearColor(),Pt=yt.getClearAlpha(),Gt=Rt.r,Wt=Rt.g,Lt=Rt.b;Tt?(g[0]=Gt,g[1]=Wt,g[2]=Lt,g[3]=Pt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Gt,v[1]=Wt,v[2]=Lt,v[3]=Pt,I.clearBufferiv(I.COLOR,0,v))}else K|=I.COLOR_BUFFER_BIT}O&&(K|=I.DEPTH_BUFFER_BIT),Z&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),lt.dispose(),gt.dispose(),Ct.dispose(),_.dispose(),D.dispose(),H.dispose(),Vt.dispose(),F.dispose(),ot.dispose(),J.dispose(),J.removeEventListener("sessionstart",ns),J.removeEventListener("sessionend",Ni),Nn.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=qt.autoReset,O=ut.enabled,Z=ut.autoUpdate,K=ut.needsUpdate,B=ut.type;xt(),qt.autoReset=E,ut.enabled=O,ut.autoUpdate=Z,ut.needsUpdate=K,ut.type=B}function mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zt(E){const O=E.target;O.removeEventListener("dispose",zt),re(O)}function re(E){me(E),Ct.remove(E)}function me(E){const O=Ct.get(E).programs;O!==void 0&&(O.forEach(function(Z){ot.releaseProgram(Z)}),E.isShaderMaterial&&ot.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,K,B,dt){O===null&&(O=At);const Tt=B.isMesh&&B.matrixWorld.determinant()<0,Rt=Vl(E,O,Z,K,B);bt.setMaterial(K,Tt);let Pt=Z.index,Gt=1;if(K.wireframe===!0){if(Pt=k.getWireframeAttribute(Z),Pt===void 0)return;Gt=2}const Wt=Z.drawRange,Lt=Z.attributes.position;let Kt=Wt.start*Gt,ie=(Wt.start+Wt.count)*Gt;dt!==null&&(Kt=Math.max(Kt,dt.start*Gt),ie=Math.min(ie,(dt.start+dt.count)*Gt)),Pt!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,Pt.count)):Lt!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Lt.count));const se=ie-Kt;if(se<0||se===1/0)return;Vt.setup(B,K,Rt,Z,Pt);let be,Qt=pt;if(Pt!==null&&(be=U.get(Pt),Qt=Nt,Qt.setIndex(be)),B.isMesh)K.wireframe===!0?(bt.setLineWidth(K.wireframeLinewidth*Bt()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(B.isLine){let Dt=K.linewidth;Dt===void 0&&(Dt=1),bt.setLineWidth(Dt*Bt()),B.isLineSegments?Qt.setMode(I.LINES):B.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else B.isPoints?Qt.setMode(I.POINTS):B.isSprite&&Qt.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Dt=B._multiDrawStarts,sn=B._multiDrawCounts,Jt=B._multiDrawCount,We=Pt?U.get(Pt).bytesPerElement:1,ti=Ct.get(K).currentProgram.getUniforms();for(let Le=0;Le<Jt;Le++)ti.setValue(I,"_gl_DrawID",Le),Qt.render(Dt[Le]/We,sn[Le])}else if(B.isInstancedMesh)Qt.renderInstances(Kt,se,B.count);else if(Z.isInstancedBufferGeometry){const Dt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,sn=Math.min(Z.instanceCount,Dt);Qt.renderInstances(Kt,se,sn)}else Qt.render(Kt,se)};function jt(E,O,Z){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=Ce,E.needsUpdate=!0,ss(E,O,Z),E.side=In,E.needsUpdate=!0,ss(E,O,Z),E.side=Ke):ss(E,O,Z)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),f=gt.get(Z),f.init(O),S.push(f),Z.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==Z&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const K=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const dt=B.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){const Rt=dt[Tt];jt(Rt,Z,B),K.add(Rt)}else jt(dt,Z,B),K.add(dt)}),S.pop(),f=null,K},this.compileAsync=function(E,O,Z=null){const K=this.compile(E,O,Z);return new Promise(B=>{function dt(){if(K.forEach(function(Tt){Ct.get(Tt).currentProgram.isReady()&&K.delete(Tt)}),K.size===0){B(E);return}setTimeout(dt,10)}It.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Pe=null;function Ve(E){Pe&&Pe(E)}function ns(){Nn.stop()}function Ni(){Nn.start()}const Nn=new Ll;Nn.setAnimationLoop(Ve),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(E){Pe=E,J.setAnimationLoop(E),E===null?Nn.stop():Nn.start()},J.addEventListener("sessionstart",ns),J.addEventListener("sessionend",Ni),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(O),O=J.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,O,C),f=gt.get(E,S.length),f.init(O),S.push(f),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),N.setFromProjectionMatrix(ft),it=this.localClippingEnabled,q=tt.init(this.clippingPlanes,it),m=lt.get(E,T.length),m.init(),T.push(m),J.enabled===!0&&J.isPresenting===!0){const dt=M.xr.getDepthSensingMesh();dt!==null&&$s(dt,O,-1/0,M.sortObjects)}$s(E,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,Et),vt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,vt&&yt.addToRenderList(m,E),this.info.render.frame++,q===!0&&tt.beginShadows();const Z=f.state.shadowsArray;ut.render(Z,E,O),q===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const dt=O.cameras;if(B.length>0)for(let Tt=0,Rt=dt.length;Tt<Rt;Tt++){const Pt=dt[Tt];Or(K,B,E,Pt)}vt&&yt.render(E);for(let Tt=0,Rt=dt.length;Tt<Rt;Tt++){const Pt=dt[Tt];Fr(m,E,Pt,Pt.viewport)}}else B.length>0&&Or(K,B,E,O),vt&&yt.render(E),Fr(m,E,O);C!==null&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(M,E,O),Vt.resetDefaultState(),y=-1,x=null,S.pop(),S.length>0?(f=S[S.length-1],q===!0&&tt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function $s(E,O,Z,K){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||N.intersectsSprite(E)){K&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ft);const Tt=H.update(E),Rt=E.material;Rt.visible&&m.push(E,Tt,Rt,Z,Mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||N.intersectsObject(E))){const Tt=H.update(E),Rt=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(ft)),Array.isArray(Rt)){const Pt=Tt.groups;for(let Gt=0,Wt=Pt.length;Gt<Wt;Gt++){const Lt=Pt[Gt],Kt=Rt[Lt.materialIndex];Kt&&Kt.visible&&m.push(E,Tt,Kt,Z,Mt.z,Lt)}}else Rt.visible&&m.push(E,Tt,Rt,Z,Mt.z,null)}}const dt=E.children;for(let Tt=0,Rt=dt.length;Tt<Rt;Tt++)$s(dt[Tt],O,Z,K)}function Fr(E,O,Z,K){const B=E.opaque,dt=E.transmissive,Tt=E.transparent;f.setupLightsView(Z),q===!0&&tt.setGlobalState(M.clippingPlanes,Z),K&&bt.viewport(R.copy(K)),B.length>0&&is(B,O,Z),dt.length>0&&is(dt,O,Z),Tt.length>0&&is(Tt,O,Z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Or(E,O,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new en(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?Ri:nn,minFilter:pn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const dt=f.state.transmissionRenderTarget[K.id],Tt=K.viewport||R;dt.setSize(Tt.z,Tt.w);const Rt=M.getRenderTarget();M.setRenderTarget(dt),M.getClearColor(j),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),vt&&yt.render(Z);const Pt=M.toneMapping;M.toneMapping=_n;const Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),q===!0&&tt.setGlobalState(M.clippingPlanes,K),is(E,Z,K),w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Lt=0,Kt=O.length;Lt<Kt;Lt++){const ie=O[Lt],se=ie.object,be=ie.geometry,Qt=ie.material,Dt=ie.group;if(Qt.side===Ke&&se.layers.test(K.layers)){const sn=Qt.side;Qt.side=Ce,Qt.needsUpdate=!0,Br(se,Z,K,be,Qt,Dt),Qt.side=sn,Qt.needsUpdate=!0,Wt=!0}}Wt===!0&&(w.updateMultisampleRenderTarget(dt),w.updateRenderTargetMipmap(dt))}M.setRenderTarget(Rt),M.setClearColor(j,V),Gt!==void 0&&(K.viewport=Gt),M.toneMapping=Pt}function is(E,O,Z){const K=O.isScene===!0?O.overrideMaterial:null;for(let B=0,dt=E.length;B<dt;B++){const Tt=E[B],Rt=Tt.object,Pt=Tt.geometry,Gt=K===null?Tt.material:K,Wt=Tt.group;Rt.layers.test(Z.layers)&&Br(Rt,O,Z,Pt,Gt,Wt)}}function Br(E,O,Z,K,B,dt){E.onBeforeRender(M,O,Z,K,B,dt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(M,O,Z,K,E,dt),B.transparent===!0&&B.side===Ke&&B.forceSinglePass===!1?(B.side=Ce,B.needsUpdate=!0,M.renderBufferDirect(Z,O,K,B,E,dt),B.side=In,B.needsUpdate=!0,M.renderBufferDirect(Z,O,K,B,E,dt),B.side=Ke):M.renderBufferDirect(Z,O,K,B,E,dt),E.onAfterRender(M,O,Z,K,B,dt)}function ss(E,O,Z){O.isScene!==!0&&(O=At);const K=Ct.get(E),B=f.state.lights,dt=f.state.shadowsArray,Tt=B.state.version,Rt=ot.getParameters(E,B.state,dt,O,Z),Pt=ot.getProgramCacheKey(Rt);let Gt=K.programs;K.environment=E.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(E.isMeshStandardMaterial?D:_).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",zt),Gt=new Map,K.programs=Gt);let Wt=Gt.get(Pt);if(Wt!==void 0){if(K.currentProgram===Wt&&K.lightsStateVersion===Tt)return kr(E,Rt),Wt}else Rt.uniforms=ot.getUniforms(E),E.onBeforeCompile(Rt,M),Wt=ot.acquireProgram(Rt,Pt),Gt.set(Pt,Wt),K.uniforms=Rt.uniforms;const Lt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=tt.uniform),kr(E,Rt),K.needsLights=Xl(E),K.lightsStateVersion=Tt,K.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),K.currentProgram=Wt,K.uniformsList=null,Wt}function zr(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=ks.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function kr(E,O){const Z=Ct.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Vl(E,O,Z,K,B){O.isScene!==!0&&(O=At),w.resetTextureUnits();const dt=O.fog,Tt=K.isMeshStandardMaterial?O.environment:null,Rt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pi,Pt=(K.isMeshStandardMaterial?D:_).get(K.envMap||Tt),Gt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Lt=!!Z.morphAttributes.position,Kt=!!Z.morphAttributes.normal,ie=!!Z.morphAttributes.color;let se=_n;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(se=M.toneMapping);const be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=be!==void 0?be.length:0,Dt=Ct.get(K),sn=f.state.lights;if(q===!0&&(it===!0||E!==x)){const Be=E===x&&K.id===y;tt.setState(K,E,Be)}let Jt=!1;K.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==sn.state.version||Dt.outputColorSpace!==Rt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==Pt||K.fog===!0&&Dt.fog!==dt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==tt.numPlanes||Dt.numIntersection!==tt.numIntersection)||Dt.vertexAlphas!==Gt||Dt.vertexTangents!==Wt||Dt.morphTargets!==Lt||Dt.morphNormals!==Kt||Dt.morphColors!==ie||Dt.toneMapping!==se||Dt.morphTargetsCount!==Qt)&&(Jt=!0):(Jt=!0,Dt.__version=K.version);let We=Dt.currentProgram;Jt===!0&&(We=ss(K,O,B));let ti=!1,Le=!1,Fi=!1;const ae=We.getUniforms(),$e=Dt.uniforms;if(bt.useProgram(We.program)&&(ti=!0,Le=!0,Fi=!0),K.id!==y&&(y=K.id,Le=!0),ti||x!==E){bt.buffers.depth.getReversed()?(nt.copy(E.projectionMatrix),Gc(nt),Hc(nt),ae.setValue(I,"projectionMatrix",nt)):ae.setValue(I,"projectionMatrix",E.projectionMatrix),ae.setValue(I,"viewMatrix",E.matrixWorldInverse);const Sn=ae.map.cameraPosition;Sn!==void 0&&Sn.setValue(I,ct.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ae.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Le=!0,Fi=!0)}if(B.isSkinnedMesh){ae.setOptional(I,B,"bindMatrix"),ae.setOptional(I,B,"bindMatrixInverse");const Be=B.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ae.setValue(I,"boneTexture",Be.boneTexture,w))}B.isBatchedMesh&&(ae.setOptional(I,B,"batchingTexture"),ae.setValue(I,"batchingTexture",B._matricesTexture,w),ae.setOptional(I,B,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",B._indirectTexture,w),ae.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",B._colorsTexture,w));const Oi=Z.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&wt.update(B,Z,We),(Le||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,ae.setValue(I,"receiveShadow",B.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&($e.envMap.value=Pt,$e.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&($e.envMapIntensity.value=O.environmentIntensity),Le&&(ae.setValue(I,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&Wl($e,Fi),dt&&K.fog===!0&&st.refreshFogUniforms($e,dt),st.refreshMaterialUniforms($e,K,$,et,f.state.transmissionRenderTarget[E.id]),ks.upload(I,zr(Dt),$e,w)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ks.upload(I,zr(Dt),$e,w),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ae.setValue(I,"center",B.center),ae.setValue(I,"modelViewMatrix",B.modelViewMatrix),ae.setValue(I,"normalMatrix",B.normalMatrix),ae.setValue(I,"modelMatrix",B.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Be=K.uniformsGroups;for(let Sn=0,yn=Be.length;Sn<yn;Sn++){const Gr=Be[Sn];F.update(Gr,We),F.bind(Gr,We)}}return We}function Wl(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Xl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,O,Z){Ct.get(E.texture).__webglTexture=O,Ct.get(E.depthTexture).__webglTexture=Z;const K=Ct.get(E);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||It.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){const Z=Ct.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){C=E,A=O,b=Z;let K=!0,B=null,dt=!1,Tt=!1;if(E){const Pt=Ct.get(E);if(Pt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Pt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Pt.__hasExternalTextures)w.rebindTextures(E,Ct.get(E.texture).__webglTexture,Ct.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Tt=!0);const Wt=Ct.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[O])?B=Wt[O][Z]:B=Wt[O],dt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?B=Ct.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[Z]:B=Wt,R.copy(E.viewport),W.copy(E.scissor),z=E.scissorTest}else R.copy(X).multiplyScalar($).floor(),W.copy(Y).multiplyScalar($).floor(),z=rt;if(bt.bindFramebuffer(I.FRAMEBUFFER,B)&&K&&bt.drawBuffers(E,B),bt.viewport(R),bt.scissor(W),bt.setScissorTest(z),dt){const Pt=Ct.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,Z)}else if(Tt){const Pt=Ct.get(E.texture),Gt=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,Z||0,Gt)}y=-1},this.readRenderTargetPixels=function(E,O,Z,K,B,dt,Tt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){bt.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Pt=E.texture,Gt=Pt.format,Wt=Pt.type;if(!Ut.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-K&&Z>=0&&Z<=E.height-B&&I.readPixels(O,Z,K,B,Ft.convert(Gt),Ft.convert(Wt),dt)}finally{const Pt=C!==null?Ct.get(C).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,K,B,dt,Tt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ct.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Rt=Rt[Tt]),Rt){const Pt=E.texture,Gt=Pt.format,Wt=Pt.type;if(!Ut.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-K&&Z>=0&&Z<=E.height-B){bt.bindFramebuffer(I.FRAMEBUFFER,Rt);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),I.readPixels(O,Z,K,B,Ft.convert(Gt),Ft.convert(Wt),0);const Kt=C!==null?Ct.get(C).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Kt);const ie=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await kc(I,ie,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.deleteBuffer(Lt),I.deleteSync(ie),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,Z=0){E.isTexture!==!0&&(Xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);const K=Math.pow(2,-Z),B=Math.floor(E.image.width*K),dt=Math.floor(E.image.height*K),Tt=O!==null?O.x:0,Rt=O!==null?O.y:0;w.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,Tt,Rt,B,dt),bt.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,K=null,B=0){E.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,E=arguments[1],O=arguments[2],B=arguments[3]||0,Z=null);let dt,Tt,Rt,Pt,Gt,Wt,Lt,Kt,ie;const se=E.isCompressedTexture?E.mipmaps[B]:E.image;Z!==null?(dt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Gt=Z.min.y,Wt=Z.isBox3?Z.min.z:0):(dt=se.width,Tt=se.height,Rt=se.depth||1,Pt=0,Gt=0,Wt=0),K!==null?(Lt=K.x,Kt=K.y,ie=K.z):(Lt=0,Kt=0,ie=0);const be=Ft.convert(O.format),Qt=Ft.convert(O.type);let Dt;O.isData3DTexture?(w.setTexture3D(O,0),Dt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),Dt=I.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const sn=I.getParameter(I.UNPACK_ROW_LENGTH),Jt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),We=I.getParameter(I.UNPACK_SKIP_PIXELS),ti=I.getParameter(I.UNPACK_SKIP_ROWS),Le=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Gt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Wt);const Fi=E.isDataArrayTexture||E.isData3DTexture,ae=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const $e=Ct.get(E),Oi=Ct.get(O),Be=Ct.get($e.__renderTarget),Sn=Ct.get(Oi.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Be.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let yn=0;yn<Rt;yn++)Fi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(E).__webglTexture,B,Wt+yn),E.isDepthTexture?(ae&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,B,ie+yn),I.blitFramebuffer(Pt,Gt,dt,Tt,Lt,Kt,dt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ae?I.copyTexSubImage3D(Dt,B,Lt,Kt,ie+yn,Pt,Gt,dt,Tt):I.copyTexSubImage2D(Dt,B,Lt,Kt,ie+yn,Pt,Gt,dt,Tt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ae?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Dt,B,Lt,Kt,ie,dt,Tt,Rt,be,Qt,se.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,B,Lt,Kt,ie,dt,Tt,Rt,be,se.data):I.texSubImage3D(Dt,B,Lt,Kt,ie,dt,Tt,Rt,be,Qt,se):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,B,Lt,Kt,dt,Tt,be,Qt,se.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,B,Lt,Kt,se.width,se.height,be,se.data):I.texSubImage2D(I.TEXTURE_2D,B,Lt,Kt,dt,Tt,be,Qt,se);I.pixelStorei(I.UNPACK_ROW_LENGTH,sn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,We),I.pixelStorei(I.UNPACK_SKIP_ROWS,ti),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Le),B===0&&O.generateMipmaps&&I.generateMipmap(Dt),bt.unbindTexture()},this.copyTextureToTexture3D=function(E,O,Z=null,K=null,B=0){return E.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,E=arguments[2],O=arguments[3],B=arguments[4]||0),Xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,Z,K,B)},this.initRenderTarget=function(E){Ct.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){A=0,b=0,C=null,bt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class ko extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jp extends ve{constructor(t=null,e=1,n=1,s,a,o,r,l,c=Oe,h=Oe,u,d){super(null,o,r,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tm extends ts{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Go=new oe,Mr=new Ys,As=new qs,ws=new G;class jn extends Re{constructor(t=new xe,e=new tm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(s),As.radius+=a,t.ray.intersectsSphere(As)===!1)return;Go.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(Go);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);ws.fromBufferAttribute(u,m),Ho(ws,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)ws.fromBufferAttribute(u,g),Ho(ws,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ho(i,t,e,n,s,a,o){const r=Mr.distanceSqToPoint(i);if(r<e){const l=new G;Mr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vo extends ve{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const Wo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class em{constructor(t,e,n){const s=this;let a=!1,o=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const nm=new em;class Ur{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,a){n.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";class im extends Ur{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=Wo.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=ji("img");function l(){h(),Wo.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(u){h(),s&&s(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class sm extends Ur{constructor(t){super(t)}load(t,e,n,s){const a=new ve,o=new im(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},n,s),a}}const Xo=new oe;class am{constructor(t,e,n=0,s=1/0){this.ray=new Ys(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xo),this}intersectObject(t,e=!0,n=[]){return Sr(t,this,n,e),n.sort(qo),n}intersectObjects(t,e=!0,n=[]){for(let s=0,a=t.length;s<a;s++)Sr(t[s],this,n,e);return n.sort(qo),n}}function qo(i,t){return i.distance-t.distance}function Sr(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)Sr(a[o],t,e,!0)}}class Yo{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rm extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Er}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Er);const Zo={type:"change"},Nr={type:"start"},Bl={type:"end"},Cs=new Ys,Ko=new un,om=Math.cos(70*Bc.DEG2RAD),ue=new G,we=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wa=1e-6;class lm extends rm{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mi.ROTATE,MIDDLE:Mi.DOLLY,RIGHT:Mi.PAN},this.touches={ONE:gi.ROTATE,TWO:gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Kn,this._lastTargetPosition=new G,this._quat=new Kn().setFromUnitVectors(t.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yo,this._sphericalDelta=new Yo,this._scale=1,this._panOffset=new G,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new G,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hm.bind(this),this._onPointerDown=cm.bind(this),this._onPointerUp=um.bind(this),this._onContextMenu=vm.bind(this),this._onMouseWheel=pm.bind(this),this._onKeyDown=mm.bind(this),this._onTouchStart=gm.bind(this),this._onTouchMove=_m.bind(this),this._onMouseDown=dm.bind(this),this._onMouseMove=fm.bind(this),this._interceptControlDown=xm.bind(this),this._interceptControlUp=Mm.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zo),this.update(),this.state=ne.NONE}update(t=null){const e=this.object.position;ue.copy(e).sub(this.target),ue.applyQuaternion(this._quat),this._spherical.setFromVector3(ue),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=we:n>Math.PI&&(n-=we),s<-Math.PI?s+=we:s>Math.PI&&(s-=we),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(ue.setFromSpherical(this._spherical),ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=ue.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cs.origin.copy(this.object.position),Cs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cs.direction))<om?this.object.lookAt(this.target):(Ko.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cs.intersectPlane(Ko,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>wa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wa||this._lastTargetPosition.distanceToSquared(this.target)>wa?(this.dispatchEvent(Zo),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?we/60*this.autoRotateSpeed*t:we/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ue.setFromMatrixColumn(e,0),ue.multiplyScalar(-t),this._panOffset.add(ue)}_panUp(t,e){this.screenSpacePanning===!0?ue.setFromMatrixColumn(e,1):(ue.setFromMatrixColumn(e,0),ue.crossVectors(this.object.up,ue)),ue.multiplyScalar(t),this._panOffset.add(ue)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ue.copy(s).sub(this.target);let a=ue.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,o=n.width,r=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(we*this._rotateDelta.x/e.clientHeight),this._rotateUp(we*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(we*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-we*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(we*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-we*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(we*this._rotateDelta.x/e.clientHeight),this._rotateUp(we*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function cm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function hm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function um(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bl),this.state=ne.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function dm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Mi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case Mi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case Mi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Nr)}function fm(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pm(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(Nr),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bl))}function mm(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function gm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Nr)}function _m(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function vm(i){this.enabled!==!1&&i.preventDefault()}function xm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mm(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const yr={low:{id:"low",label:"流畅",mainCount:31e3,baseCount:12e3,ambientStarCount:3500,petalCount:180},medium:{id:"medium",label:"标准",mainCount:6e4,baseCount:24e3,ambientStarCount:6500,petalCount:324},high:{id:"high",label:"精细",mainCount:105e3,baseCount:42e3,ambientStarCount:11e3,petalCount:480}},Yi={lantern:"星河宫灯",year2027:"2027",goat:"丁未吉羊",nebula:"星云散开"},qn=["lantern","year2027","goat","nebula"];function Ii(i){return{positions:new Float32Array(i*3),colorWeights:new Float32Array(i*3),sizes:new Float32Array(i),phases:new Float32Array(i)}}function He(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Sm=["crimsonGold","peachBlossom","violetImperial"],Ui={crimsonGold:{id:"crimsonGold",name:"朱砂鎏金",dotGradient:"linear-gradient(135deg, #ff323e 0%, #ffb703 100%)",primary:"#ff2f3d",secondary:"#ffc13b",highlight:"#fff5da",deep:"#780b1c",baseInner:"#ff9d2e",baseOuter:"#7d1028",bgHex:"#1f0408",accent:"#ffb703",accentSoft:"rgba(255, 183, 3, 0.24)",greetingColor:"#fff2d2",greetingShadow:"0 0 18px rgba(255, 82, 64, 0.75), 0 0 42px rgba(255, 193, 59, 0.45)",fireworkColors:["#ff3645","#ffd166","#ff8c42","#fff3c4","#ff5e7e"],sparkColors:[[2.6,1.95,.75],[2.7,.82,.62],[2.85,2.35,1.55]]},peachBlossom:{id:"peachBlossom",name:"绯樱桃夭",dotGradient:"linear-gradient(135deg, #ff6b9d 0%, #ffd29d 100%)",primary:"#ff6a9b",secondary:"#ffd096",highlight:"#fff0f7",deep:"#701841",baseInner:"#ffc49b",baseOuter:"#661a45",bgHex:"#22050c",accent:"#ff8fb8",accentSoft:"rgba(255, 143, 184, 0.24)",greetingColor:"#fff0f6",greetingShadow:"0 0 18px rgba(255, 106, 155, 0.72), 0 0 42px rgba(255, 208, 150, 0.42)",fireworkColors:["#ff6a9b","#ffd199","#ff9ebb","#fff0f7","#ffb347"],sparkColors:[[2.55,1.85,.95],[2.5,1.35,1.9],[2.85,2.55,2.35]]},violetImperial:{id:"violetImperial",name:"星夜紫禁",dotGradient:"linear-gradient(135deg, #9d5cff 0%, #ff4f8b 100%)",primary:"#a362ff",secondary:"#ff5291",highlight:"#f5ebff",deep:"#2f1463",baseInner:"#df6bff",baseOuter:"#2d125c",bgHex:"#1d040b",accent:"#c084fc",accentSoft:"rgba(192, 132, 252, 0.24)",greetingColor:"#f5ebff",greetingShadow:"0 0 18px rgba(163, 98, 255, 0.78), 0 0 42px rgba(255, 82, 145, 0.45)",fireworkColors:["#b57aff","#ff5291","#ffd166","#f5ebff","#64dfdf"],sparkColors:[[2.15,1.4,2.8],[2.6,1.25,2.15],[2.75,2.55,2.95]]}};function Ca(i){const t=Ui[i];return{primary:new kt(t.primary),secondary:new kt(t.secondary),highlight:new kt(t.highlight),deep:new kt(t.deep),baseInner:new kt(t.baseInner),baseOuter:new kt(t.baseOuter),bg:new kt(t.bgHex)}}function ym(i,t,e){i.primary.lerp(t.primary,e),i.secondary.lerp(t.secondary,e),i.highlight.lerp(t.highlight,e),i.deep.lerp(t.deep,e),i.baseInner.lerp(t.baseInner,e),i.baseOuter.lerp(t.baseOuter,e),i.bg.lerp(t.bg,e)}function jo(i){const t=Ui[i],e=document.documentElement;e.style.setProperty("--accent",t.accent),e.style.setProperty("--accent-soft",t.accentSoft),e.style.setProperty("--greeting-color",t.greetingColor),e.style.setProperty("--greeting-shadow",t.greetingShadow),e.style.setProperty("--bg-color",t.bgHex)}const Tm=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`,Em=`
  uniform vec3 uBgColor;
  uniform float uTime;
  uniform float uAspect;
  uniform vec2 uParallax;
  uniform float uTexReady;
  uniform sampler2D uBrocadeTex;

  varying vec2 vUv;

  void main() {
    // 1. 兜底深中国红丝绒渐变（贴图加载前的无缝过渡底色）
    vec2 centered = (vUv - 0.5) * vec2(max(uAspect / 1.55, 0.85), 1.0);
    float rad = length(centered);
    float centerGlow = exp(-rad * rad * 2.0);
    vec3 fallbackCol = mix(uBgColor * 0.65, vec3(0.22, 0.036, 0.04), centerGlow * 0.85);

    // 2. 采样高精度四角全貌故宫烫金祥云贴图（微幅缩进边缘预留视差缓冲，永远完整展现四角云海）
    vec2 uv = (vUv - 0.5) * 0.97 + 0.5 + uParallax * 0.014;
    uv = clamp(uv, vec2(0.002), vec2(0.998));
    vec3 texCol = texture2D(uBrocadeTex, uv).rgb;

    // 仅对烫金祥云高光线条叠加柔和流动的金箔呼吸反光，深红丝绒底保持沉稳
    float goldMask = clamp((texCol.g - 0.055) * 6.0, 0.0, 1.0);
    float foilSheen = 0.88 + 0.24 * sin((vUv.x * 2.2 + vUv.y * 1.6) * 3.14159 - uTime * 0.32);
    texCol += vec3(0.18, 0.11, 0.03) * (goldMask * (foilSheen - 0.72));

    // 与当前国风主题微融一丝丝底色呼应（主视觉仍忠实保留纯正故宫深玄中国红）
    vec3 col = mix(fallbackCol, texCol, uTexReady);

    // 3. Interleaved Gradient Noise 蓝噪声抖动：彻底消除 8-bit 暗红渐变色带
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(uTime * 11.3) * 64.0, vec2(0.06711056, 0.00583715))));
    col += (ign - 0.5) * (1.35 / 255.0);

    gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
  }
`,bm=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Am=`
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec2 vUv;

  void main() {
    float crossAxis = abs(vUv.y - 0.5) * 2.0;
    float prog = clamp(vUv.x, 0.0, 1.0);
    // 沿飞行方向前粗后尖的锥形流霞包络 + 炽白慧核星点
    float widthFalloff = mix(14.5, 4.4, prog);
    float beam = exp(-crossAxis * crossAxis * widthFalloff);
    float trailEnv = pow(prog, 1.85) * smoothstep(0.0, 0.16, prog);
    float tipDist = length(vec2((prog - 0.93) * 14.0, crossAxis * 2.4));
    float starHead = exp(-tipDist * tipDist * 1.65);

    vec3 trailTint = mix(uColor * 0.85, uColor * 1.15 + vec3(0.2, 0.16, 0.08), prog);
    vec3 col = trailTint * (trailEnv * beam * 0.92) + vec3(1.0, 0.97, 0.9) * (starHead * 1.55);
    float alpha = clamp((trailEnv * beam + starHead) * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(col * uOpacity, alpha);
  }
`,wm=`
  attribute float aSize;
  attribute float aRandom;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    float twinkle = 0.52 + 0.48 * sin(uTime * (1.1 + aRandom * 2.5) + aRandom * 62.8);
    // 融入暖玉星白与璀璨流金远景繁星，在深中国红夜幕上呈现东方「红底撒金星」质感
    vec3 pearlStar = mix(vec3(1.0, 0.93, 0.8), vec3(1.0, 0.98, 0.94), fract(aRandom * 17.3));
    vec3 warmStar = mix(uColorHighlight, uColorSecondary, aRandom * 0.48);
    float pearlMix = smoothstep(0.32, 0.72, fract(aRandom * 7.13));
    vColor = mix(warmStar, pearlStar, pearlMix);

    // 极少量（约 2%）远景星点带有细腻小星芒点缀，克制不杂乱
    vSparkle = step(0.98, aRandom);
    vAlpha = (0.28 + 0.66 * twinkle) * (vSparkle > 0.5 ? 0.92 : (aRandom > 0.85 ? 0.72 : 0.46));

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float dist = max(-mvPosition.z, 8.0);
    float boost = vSparkle > 0.5 ? 1.35 : 1.0;
    gl_PointSize = clamp(aSize * boost * uPixelRatio * (135.0 / dist), 1.0, 18.0);
  }
`,Cm=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSparkle;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = exp(-d * d * 22.0) + pow(max(0.0, 1.0 - d * 2.0), 2.6) * 0.36;
    if (vSparkle > 0.5) {
      float ax = exp(-abs(uv.y) * 28.0) * exp(-abs(uv.x) * 6.5);
      float ay = exp(-abs(uv.x) * 28.0) * exp(-abs(uv.y) * 6.5);
      glow += (ax + ay) * 0.48;
    }
    gl_FragColor = vec4(vColor, clamp(glow * vAlpha, 0.0, 1.0));
  }
`,Rm=`
  attribute float aScale;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vBlur;
  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 1.8);

    // 前景虚焦因子：进入距离镜头 15.5 以内开始逐渐虚焦并变透
    float nearDefocus = smoothstep(15.5, 4.2, dist);
    // 远景微虚化因子：超过 30 开始轻柔融入深空
    float farDefocus = smoothstep(28.0, 44.0, dist);

    // 近镜字号自然透视放大 + 额外轻微虚焦散景扩张，中远景保持非常小巧的字号
    float sizeFactor = aScale * (1.0 + nearDefocus * 0.48);
    float pointSize = sizeFactor * uPixelRatio * (275.0 / dist);
    gl_PointSize = clamp(pointSize, 8.0, 62.0);

    // 光学虚焦混合权重：前景强烈虚焦，远景轻度雾化，中景清晰锐利
    vBlur = clamp(nearDefocus * 0.94 + farDefocus * 0.38, 0.0, 1.0);

    float twinkle = 0.86 + 0.14 * sin(uTime * 1.4 + aPhase);
    // 前景越靠近镜头越通透柔和，不遮挡中央宫灯/吉羊主体；远景自然淡出
    float nearAlpha = mix(0.82, 0.28, nearDefocus);
    float farAlpha = 1.0 - farDefocus * 0.62;
    vAlpha = nearAlpha * farAlpha * twinkle;
  }
`,Pm=`
  uniform sampler2D uTexSharp;
  uniform sampler2D uTexBlur;
  uniform vec3 uTint;

  varying float vBlur;
  varying float vAlpha;

  void main() {
    // 重要：gl_PointCoord 的 Y 轴从上到下为 0->1，而 CanvasTexture 默认 flipY=true（v=1 为顶部），
    // 必须翻转 Y 坐标，确保所有中文字严格端正显示、绝不倒立！
    vec2 uv = vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y);
    vec4 sharpSample = texture2D(uTexSharp, uv);
    vec4 blurSample = texture2D(uTexBlur, uv);
    vec4 tex = mix(sharpSample, blurSample, vBlur);

    float alpha = tex.a * vAlpha;
    if (alpha < 0.015) discard;

    gl_FragColor = vec4(tex.rgb * uTint, alpha);
  }
`,Ra=["福","吉","春"];function Lm(i){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n&&(n.clearRect(0,0,128,128),n.textAlign="center",n.textBaseline="middle",n.font='700 78px "Noto Serif SC", "ZCOOL XiaoWei", "Songti SC", "STKaiti", serif',n.shadowColor="rgba(255, 206, 108, 0.55)",n.shadowBlur=6,n.fillStyle="#fff6df",n.fillText(i,128/2,128/2+3),n.shadowBlur=0,n.fillStyle="#fffaf0",n.fillText(i,128/2,128/2+3));const s=document.createElement("canvas");s.width=128,s.height=128;const a=s.getContext("2d");a&&(a.clearRect(0,0,128,128),a.filter="blur(5.5px)",a.globalAlpha=.92,a.drawImage(e,0,0),a.filter="none");const o=new Vo(e);o.minFilter=pn,o.magFilter=_e,o.needsUpdate=!0;const r=new Vo(s);return r.minFilter=pn,r.magFilter=_e,r.needsUpdate=!0,{sharp:o,blur:r}}function Dm(){const i=new Uint8Array([44,10,10,255]),t=new Jp(i,1,1,Ge);return t.needsUpdate=!0,t}class Im{constructor(t,e,n){P(this,"group",new vi);P(this,"count");P(this,"domeGeo");P(this,"domeMat");P(this,"brocadeTex");P(this,"texLoaded",!1);P(this,"texReady",0);P(this,"starGeo");P(this,"starMat");P(this,"glyphGroups",[]);P(this,"meteors",[]);P(this,"meteorHead",new G);P(this,"meteorTail",new G);P(this,"meteorForwardXZ",new G);P(this,"meteorRightXZ",new G);P(this,"meteorViewDir",new G);P(this,"meteorSide",new G);const s=Math.max(1,Math.round(e/Ra.length)),a=s*Ra.length;this.count=t+a;const o=He(20270205);this.brocadeTex=Dm(),this.domeGeo=new Li(2,2),this.domeMat=new he({vertexShader:Tm,fragmentShader:Em,depthWrite:!1,depthTest:!1,uniforms:{uBgColor:{value:n.bg},uTime:{value:0},uAspect:{value:window.innerWidth/Math.max(window.innerHeight,1)},uParallax:{value:new Ht(0,0)},uTexReady:{value:0},uBrocadeTex:{value:this.brocadeTex}}});const r=new Fe(this.domeGeo,this.domeMat);r.frustumCulled=!1,r.renderOrder=-10,this.group.add(r),new sm().load("./palace-brocade-bg.jpg",v=>{v.colorSpace=dn,v.wrapS=Ne,v.wrapT=Ne,v.minFilter=_e,v.magFilter=_e,v.generateMipmaps=!1,v.needsUpdate=!0;const m=this.brocadeTex;this.brocadeTex=v,this.domeMat.uniforms.uBrocadeTex.value=v,this.texLoaded=!0,m.dispose()});const c=new Float32Array(t*3),h=new Float32Array(t),u=new Float32Array(t);for(let v=0;v<t;v++){const m=v*3,f=o()*Math.PI*2,T=o()*2-1,S=Math.sqrt(Math.max(0,1-T*T)),M=34+o()*68;c[m]=M*S*Math.cos(f),c[m+1]=M*T+5,c[m+2]=M*S*Math.sin(f),u[v]=o(),h[v]=u[v]>.93?2.2+o()*2:.65+o()*1.3}this.starGeo=new xe,this.starGeo.setAttribute("position",new Ot(c,3)),this.starGeo.setAttribute("aSize",new Ot(h,1)),this.starGeo.setAttribute("aRandom",new Ot(u,1)),this.starMat=new he({vertexShader:wm,fragmentShader:Cm,transparent:!0,depthWrite:!1,blending:xn,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uColorSecondary:{value:n.secondary},uColorHighlight:{value:n.highlight}}});const d=new jn(this.starGeo,this.starMat);d.frustumCulled=!1,d.renderOrder=1,this.group.add(d);const p={福:"#ffd78c",吉:"#ffe9ba",春:"#ffc6ba"},g=Math.min(window.devicePixelRatio||1,2);for(const v of Ra){const m=new Float32Array(s*3),f=new Float32Array(s),T=new Float32Array(s),S=new Float32Array(s);for(let C=0;C<s;C++){const y=C*3;m[y]=(o()-.5)*34,m[y+1]=-3+o()*23,m[y+2]=-15+o()*32.5,f[C]=.85+o()*.32,T[C]=.42+o()*.78,S[C]=o()*Math.PI*2}const M=new xe;M.setAttribute("position",new Ot(m,3)),M.setAttribute("aScale",new Ot(f,1)),M.setAttribute("aPhase",new Ot(S,1));const L=Lm(v),A=new he({vertexShader:Rm,fragmentShader:Pm,transparent:!0,depthWrite:!1,blending:Yn,uniforms:{uTime:{value:0},uPixelRatio:{value:g},uTexSharp:{value:L.sharp},uTexBlur:{value:L.blur},uTint:{value:new kt(p[v])}}}),b=new jn(M,A);b.frustumCulled=!1,this.group.add(b),this.glyphGroups.push({char:v,geometry:M,material:A,sharpTexture:L.sharp,blurTexture:L.blur,points:b,speeds:T,driftPhases:S,count:s})}for(let v=0;v<3;v++){const m=new Float32Array(12),f=new xe,T=new Ot(m,3);T.setUsage(Fc),f.setAttribute("position",T),f.setAttribute("uv",new Ot(new Float32Array([0,0,0,1,1,0,1,1]),2)),f.setIndex([0,1,2,2,1,3]);const S=new he({vertexShader:bm,fragmentShader:Am,transparent:!0,depthWrite:!1,depthTest:!0,side:Ke,blending:xn,uniforms:{uColor:{value:new kt("#ffd98a")},uOpacity:{value:0}}}),M=new Fe(f,S);M.frustumCulled=!1,M.visible=!1,M.renderOrder=1,this.group.add(M),this.meteors.push({mesh:M,geometry:f,material:S,positions:m,posAttr:T,active:!1,timer:0,duration:1.3,cooldown:1.8+v*2.6+o()*2.2,speed:24,trailLength:14,halfWidth:.2,start:new G,dir:new G})}}setPixelRatio(t){const e=Math.min(t,2);this.starMat.uniforms.uPixelRatio.value=e;for(const n of this.glyphGroups)n.material.uniforms.uPixelRatio.value=e}update(t,e,n,s){if(this.domeMat.uniforms.uTime.value=e,this.domeMat.uniforms.uAspect.value=window.innerWidth/Math.max(window.innerHeight,1),this.texLoaded&&this.texReady<1&&(this.texReady=Math.min(1,this.texReady+t*2.8),this.domeMat.uniforms.uTexReady.value=this.texReady),s){const r=Math.atan2(s.position.x,s.position.z),l=Math.max(-1,Math.min(1,(s.position.y-6.8)/14));this.domeMat.uniforms.uParallax.value.set(Math.sin(r)*.85,l*.45)}this.starMat.uniforms.uTime.value=e,this.group.rotation.y=e*.008;const a=new kt;for(let r=0;r<this.glyphGroups.length;r++){const l=this.glyphGroups[r];l.material.uniforms.uTime.value=e,a.copy(n.highlight).lerp(r===0?n.secondary:r===2?n.primary:n.highlight,.34),l.material.uniforms.uTint.value.lerp(a,Math.min(1,t*3));const c=l.geometry.getAttribute("position"),h=c.array;for(let u=0;u<l.count;u++){const d=u*3,p=l.driftPhases[u];h[d+1]-=l.speeds[u]*t,h[d]+=Math.sin(e*.72+p)*.36*t,h[d+2]+=Math.cos(e*.58+p)*.3*t,h[d+1]<-3.2&&(h[d+1]=19.8,h[d]=Math.sin(p*17.7+e+r)*16.5)}c.needsUpdate=!0}const o=s?s.position:new G(0,6.8,22.8);for(const r of this.meteors){if(!r.active){if(r.cooldown-=t,r.cooldown<=0){r.active=!0,r.timer=0,r.duration=1.15+Math.random()*.45,r.speed=21+Math.random()*9,r.trailLength=12+Math.random()*6,r.halfWidth=.17+Math.random()*.08,this.meteorForwardXZ.set(-o.x,0,-o.z),this.meteorForwardXZ.lengthSq()<1e-4?this.meteorForwardXZ.set(0,0,-1):this.meteorForwardXZ.normalize(),this.meteorRightXZ.set(-this.meteorForwardXZ.z,0,this.meteorForwardXZ.x);const p=26+Math.random()*12,g=Math.random()<.5?1:-1,v=g*(8+Math.random()*10);r.start.copy(this.meteorForwardXZ).multiplyScalar(p).addScaledVector(this.meteorRightXZ,v),r.start.y=12+Math.random()*8;const m=-g*(16+Math.random()*11),f=-(5.5+Math.random()*4.8),T=(Math.random()-.5)*6;r.dir.set(0,f,0).addScaledVector(this.meteorRightXZ,m).addScaledVector(this.meteorForwardXZ,T).normalize();const S=-this.group.rotation.y;r.start.applyAxisAngle(new G(0,1,0),S),r.dir.applyAxisAngle(new G(0,1,0),S).normalize(),r.material.uniforms.uColor.value.copy(n.secondary).lerp(n.highlight,.55),r.mesh.visible=!0}continue}r.timer+=t;const l=r.timer/r.duration;if(l>=1){r.active=!1,r.mesh.visible=!1,r.material.uniforms.uOpacity.value=0,r.cooldown=4.2+Math.random()*4.8;continue}const c=Math.sin(Math.pow(l,.72)*Math.PI);r.material.uniforms.uOpacity.value=c*c*.92;const h=r.speed*r.timer;this.meteorHead.copy(r.start).addScaledVector(r.dir,h);const u=Math.min(r.trailLength,h*.85+.6);this.meteorTail.copy(this.meteorHead).addScaledVector(r.dir,-u),this.meteorViewDir.subVectors(o,this.meteorHead).normalize(),this.meteorSide.crossVectors(r.dir,this.meteorViewDir),this.meteorSide.lengthSq()<1e-6?this.meteorSide.set(0,1,0):this.meteorSide.normalize(),this.meteorSide.multiplyScalar(r.halfWidth);const d=r.positions;d[0]=this.meteorTail.x-this.meteorSide.x,d[1]=this.meteorTail.y-this.meteorSide.y,d[2]=this.meteorTail.z-this.meteorSide.z,d[3]=this.meteorTail.x+this.meteorSide.x,d[4]=this.meteorTail.y+this.meteorSide.y,d[5]=this.meteorTail.z+this.meteorSide.z,d[6]=this.meteorHead.x-this.meteorSide.x,d[7]=this.meteorHead.y-this.meteorSide.y,d[8]=this.meteorHead.z-this.meteorSide.z,d[9]=this.meteorHead.x+this.meteorSide.x,d[10]=this.meteorHead.y+this.meteorSide.y,d[11]=this.meteorHead.z+this.meteorSide.z,r.posAttr.needsUpdate=!0}}dispose(){this.domeGeo.dispose(),this.domeMat.dispose(),this.brocadeTex.dispose(),this.starGeo.dispose(),this.starMat.dispose();for(const t of this.glyphGroups)t.geometry.dispose(),t.material.dispose(),t.sharpTexture.dispose(),t.blurTexture.dispose();for(const t of this.meteors)t.geometry.dispose(),t.material.dispose()}}function Ks(i,t={}){const{fontFamily:e='"Noto Serif SC", "ZCOOL XiaoWei", "Songti SC", Georgia, serif',fontWeight:n="700",canvasWidth:s=1024,canvasHeight:a=360,sampleStep:o=2,alphaThreshold:r=90}=t,l=document.createElement("canvas");l.width=s,l.height=a;const c=l.getContext("2d",{willReadFrequently:!0});if(!c)return[];c.clearRect(0,0,s,a),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle";const h=Math.max(1,[...i].length);let u=Math.floor(Math.min(a*.76,s*.86/(h*.82)));u=Math.max(48,Math.min(u,270)),c.font=`${n} ${u}px ${e}`;const d=c.measureText(i);d.width>s*.88&&(u=Math.floor(u*(s*.88/d.width)),c.font=`${n} ${u}px ${e}`),c.fillText(i,s/2,a/2);const p=c.getImageData(0,0,s,a).data,g=[];let v=s,m=0,f=a,T=0;const S=(b,C)=>b<0||b>=s||C<0||C>=a?0:p[(C*s+b)*4+3];for(let b=0;b<a;b+=o)for(let C=0;C<s;C+=o)if(S(C,b)>=r){const x=S(C-o*2,b)<r||S(C+o*2,b)<r||S(C,b-o*2)<r||S(C,b+o*2)<r;g.push({px:C,py:b,isEdge:x}),C<v&&(v=C),C>m&&(m=C),b<f&&(f=b),b>T&&(T=b)}if(g.length===0)return[];const M=(v+m)*.5,L=(f+T)*.5,A=Math.max(m-v,T-f,1);return g.map(b=>({x:(b.px-M)/A,y:-(b.py-L)/A,isEdge:b.isEdge}))}const Um=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aAlpha;

  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vAlpha = aAlpha;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(-mvPosition.z, 2.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (48.0 / dist), 0.0, 34.0);
  }
`,Nm=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.01) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 24.0);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 2.1) * 0.65;
    vec3 col = vColor * (0.85 + core * 0.95) + vec3(1.0, 0.96, 0.88) * core * 0.3;
    gl_FragColor = vec4(col, clamp((core + halo) * vAlpha, 0.0, 1.0));
  }
`,de=24e3;class Fm{constructor(t,e){P(this,"points");P(this,"geometry");P(this,"material");P(this,"positions",new Float32Array(de*3));P(this,"colors",new Float32Array(de*3));P(this,"sizes",new Float32Array(de));P(this,"alphas",new Float32Array(de));P(this,"vx",new Float32Array(de));P(this,"vy",new Float32Array(de));P(this,"vz",new Float32Array(de));P(this,"age",new Float32Array(de));P(this,"maxAge",new Float32Array(de));P(this,"drag",new Float32Array(de));P(this,"gravity",new Float32Array(de));P(this,"baseSize",new Float32Array(de));P(this,"sparkleMask",new Uint8Array(de));P(this,"isTextParticle",new Uint8Array(de));P(this,"targetX",new Float32Array(de));P(this,"targetY",new Float32Array(de));P(this,"targetZ",new Float32Array(de));P(this,"writeCursor",0);P(this,"activeCount",0);P(this,"phase","idle");P(this,"countdownTimer",0);P(this,"countdownStep",3);P(this,"launchTimer",0);P(this,"textBurstTimer",0);P(this,"wordIndex",0);P(this,"words",["2027","新年快乐","丁未大吉","三阳开泰"]);P(this,"wordCache",new Map);P(this,"rockets",[]);P(this,"themeId","crimsonGold");P(this,"callbacks");P(this,"audio");this.audio=t,this.callbacks=e,this.geometry=new xe,this.geometry.setAttribute("position",new Ot(this.positions,3)),this.geometry.setAttribute("aColor",new Ot(this.colors,3)),this.geometry.setAttribute("aSize",new Ot(this.sizes,1)),this.geometry.setAttribute("aAlpha",new Ot(this.alphas,1)),this.material=new he({vertexShader:Um,fragmentShader:Nm,transparent:!0,depthWrite:!1,blending:xn,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}}}),this.points=new jn(this.geometry,this.material),this.points.frustumCulled=!1}getPhase(){return this.phase}isRunning(){return this.phase!=="idle"}getWords(){return[...this.words]}setWords(t){const e=t.map(n=>n.trim()).filter(Boolean);e.length>0&&(this.words=e,this.wordIndex=0)}setTheme(t){this.themeId=t}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}start(){this.phase==="idle"&&(this.phase="countdown",this.countdownStep=3,this.countdownTimer=0,this.wordIndex=0,this.rockets.length=0,this.callbacks.onCountdownDigit("3"),this.audio.playCountdownChime(3))}stop(){this.phase!=="idle"&&(this.phase="idle",this.rockets.length=0,this.callbacks.onStopComplete())}pickThemeColor(){const t=Ui[this.themeId].fireworkColors,e=t[Math.floor(Math.random()*t.length)];return new kt(e)}spawnParticle(t,e,n,s,a,o,r,l,c,h,u,d=!1,p){const g=this.writeCursor;this.writeCursor=(this.writeCursor+1)%de;const v=g*3;this.positions[v]=t,this.positions[v+1]=e,this.positions[v+2]=n,this.colors[v]=r.r,this.colors[v+1]=r.g,this.colors[v+2]=r.b,this.vx[g]=s,this.vy[g]=a,this.vz[g]=o,this.age[g]=0,this.maxAge[g]=c,this.drag[g]=h,this.gravity[g]=u,this.baseSize[g]=l,this.sizes[g]=l,this.alphas[g]=1,this.sparkleMask[g]=d?1:0,p?(this.isTextParticle[g]=1,this.targetX[g]=p.tx,this.targetY[g]=p.ty,this.targetZ[g]=p.tz):this.isTextParticle[g]=0}launchRocket(t,e){const n=t==="text",s=Math.random()<.5?-1:1,a=n?(Math.random()-.5)*.8:s*(4.8+Math.random()*5.8),o=n?1.6:-3.5-Math.random()*5.5,r=n?7.1+Math.random()*.6:5.2+Math.random()*5.6;this.rockets.push({x:a,y:-1.2,z:o,vx:n?-a*.35:s*(.4+Math.random()*.8),vy:n?16.4:13.5+Math.random()*4.2,vz:n?0:(Math.random()-.5)*.8,targetY:r,color:this.pickThemeColor(),kind:t,textWord:e,trailTimer:0}),this.audio.playLift()}detonateRocket(t){if(t.kind==="text"&&t.textWord){this.explodeText(t.x,t.y,t.z,t.textWord),this.audio.playBurst(!0),this.callbacks.onWordBurst?.(t.textWord);return}this.audio.playBurst(!1);const e=t.color,n=this.pickThemeColor(),s=new kt("#fff2c6");if(t.kind==="peony"){const o=5.4+Math.random()*2.2;for(let r=0;r<340;r++){const l=Math.random()*Math.PI*2,c=Math.random()*2-1,h=Math.sqrt(Math.max(0,1-c*c)),u=o*(.86+Math.random()*.28),d=Math.random()<.72?e:s;this.spawnParticle(t.x,t.y,t.z,h*Math.cos(l)*u,c*u,h*Math.sin(l)*u,d,1.5+Math.random()*1.1,1.55+Math.random()*.75,.955,2.2,Math.random()<.35)}for(let r=0;r<140;r++){const l=Math.random()*Math.PI*2,c=Math.random()*2-1,h=Math.sqrt(Math.max(0,1-c*c)),u=o*.48*(.85+Math.random()*.3);this.spawnParticle(t.x,t.y,t.z,h*Math.cos(l)*u,c*u,h*Math.sin(l)*u,n,1.35+Math.random()*.9,1.25+Math.random()*.55,.95,1.8,!0)}}else if(t.kind==="willow"){const o=4.6+Math.random()*1.8;for(let r=0;r<320;r++){const l=Math.random()*Math.PI*2,c=Math.random()*2-1,h=Math.sqrt(Math.max(0,1-c*c)),u=o*(.55+Math.random()*.65),d=Math.random()<.7?s:e;this.spawnParticle(t.x,t.y,t.z,h*Math.cos(l)*u,c*u+1,h*Math.sin(l)*u,d,1.35+Math.random()*.9,2.35+Math.random()*.95,.968,2.9,Math.random()<.55)}}else{const o=(Math.random()-.5)*1.2,r=(Math.random()-.5)*1.2,l=6.2+Math.random()*1.8;for(let c=0;c<240;c++){const h=c/240*Math.PI*2+(Math.random()-.5)*.04,u=Math.cos(h)*l,d=(Math.random()-.5)*.4,p=Math.sin(h)*l,g=u*Math.cos(r)-d*Math.sin(r),v=u*Math.sin(r)+d*Math.cos(r),m=v*Math.cos(o)-p*Math.sin(o),f=v*Math.sin(o)+p*Math.cos(o);this.spawnParticle(t.x,t.y,t.z,g,m,f,c%2===0?e:s,1.6+Math.random()*.9,1.65+Math.random()*.65,.952,1.8,!0)}}}getWordSamplePoints(t){let e=this.wordCache.get(t);return e||(e=Ks(t,{fontFamily:'"ZCOOL XiaoWei", "Noto Serif SC", "Songti SC", serif',fontWeight:"700",canvasWidth:1024,canvasHeight:340,sampleStep:2,alphaThreshold:80}),this.wordCache.set(t,e)),e}explodeText(t,e,n,s){const a=this.getWordSamplePoints(s);if(a.length===0)return;const o=new kt("#ffd45c"),r=this.pickThemeColor(),l=new kt("#fff8e6"),c=[...s].length,h=c<=2?9.6:c<=4?13.8:15.2,u=Math.min(a.length,2800),d=Math.max(1,a.length/u);for(let p=0;p<u;p++){const g=a[Math.floor(p*d)],v=t+g.x*h+(Math.random()-.5)*.05,m=e+g.y*h+(Math.random()-.5)*.05,f=n+(Math.random()-.5)*.35,T=g.isEdge?Math.random()<.65?l:o:Math.random()<.7?o:r;this.spawnParticle(t+(Math.random()-.5)*.35,e+(Math.random()-.5)*.35,n+(Math.random()-.5)*.35,(Math.random()-.5)*.7,(Math.random()-.5)*.5,(Math.random()-.5)*.7,T,g.isEdge?1.55+Math.random()*.55:1.2+Math.random()*.45,3.5+Math.random()*.65,.96,.85,!0,{tx:v,ty:m,tz:f})}for(let p=0;p<140;p++){const g=p/140*Math.PI*2,v=8.4+Math.random()*2;this.spawnParticle(t,e,n-1.4,Math.cos(g)*v,Math.sin(g)*v*.55,(Math.random()-.5)*2,r,1.15+Math.random()*.6,1.75+Math.random()*.55,.955,1.6,!0)}}update(t,e){if(this.phase==="countdown"&&(this.countdownTimer+=t,this.countdownTimer>=1.05&&(this.countdownTimer=0,this.countdownStep-=1,this.countdownStep>=1?(this.callbacks.onCountdownDigit(String(this.countdownStep)),this.audio.playCountdownChime(this.countdownStep)):(this.phase="show",this.audio.playCountdownChime(0),this.callbacks.onShowStart(),this.launchTimer=.35,this.textBurstTimer=.05,this.launchRocket("peony"),this.launchRocket("willow")))),this.phase==="show"){if(this.launchTimer-=t,this.launchTimer<=0){const a=["peony","willow","ring"],o=a[Math.floor(Math.random()*a.length)];this.launchRocket(o),Math.random()<.36&&this.launchRocket(a[Math.floor(Math.random()*a.length)]),this.launchTimer=.68+Math.random()*.72}if(this.textBurstTimer-=t,this.textBurstTimer<=0&&this.words.length>0){const a=this.words[this.wordIndex%this.words.length];this.wordIndex+=1,this.launchRocket("text",a),this.textBurstTimer=4.1}}for(let a=this.rockets.length-1;a>=0;a--){const o=this.rockets[a];if(o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.vy-=5.8*t,o.trailTimer+=t,o.trailTimer>=.014){o.trailTimer=0;const r=new kt("#ffe09e");this.spawnParticle(o.x+(Math.random()-.5)*.08,o.y,o.z+(Math.random()-.5)*.08,(Math.random()-.5)*.6,-1.6-Math.random()*1,(Math.random()-.5)*.6,r,1.25,.38+Math.random()*.2,.92,1.4,!1)}(o.y>=o.targetY||o.vy<=1.2)&&(this.detonateRocket(o),this.rockets.splice(a,1))}let n=0;const s=t*60;for(let a=0;a<de;a++){const o=this.maxAge[a];if(o<=0||this.age[a]>=o){this.alphas[a]!==0&&(this.alphas[a]=0,this.sizes[a]=0);continue}n++,this.age[a]+=t;const r=this.age[a],l=r/o,c=a*3;if(this.isTextParticle[a]===1)if(r<.55){const u=Math.min(1,t*11.5);this.positions[c]+=(this.targetX[a]-this.positions[c])*u,this.positions[c+1]+=(this.targetY[a]-this.positions[c+1])*u,this.positions[c+2]+=(this.targetZ[a]-this.positions[c+2])*u}else r<2.15?(this.positions[c]+=Math.sin(e*2.5+a)*.06*t,this.positions[c+1]+=Math.cos(e*2+a)*.05*t):(this.vy[a]-=this.gravity[a]*t,this.positions[c]+=this.vx[a]*t,this.positions[c+1]+=this.vy[a]*t,this.positions[c+2]+=this.vz[a]*t);else{const u=Math.pow(this.drag[a],s);this.vx[a]*=u,this.vy[a]=this.vy[a]*u-this.gravity[a]*t,this.vz[a]*=u,this.positions[c]+=this.vx[a]*t,this.positions[c+1]+=this.vy[a]*t,this.positions[c+2]+=this.vz[a]*t}let h=1-Math.pow(l,1.85);this.sparkleMask[a]===1&&l>.35&&(h*=.55+.45*Math.sin(e*24+a*1.7)),this.alphas[a]=Math.max(0,h),this.sizes[a]=this.baseSize[a]*(.55+.45*(1-l))}this.activeCount=n,(n>0||this.rockets.length>0||this.phase!=="idle")&&(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aColor").needsUpdate=!0,this.geometry.getAttribute("aSize").needsUpdate=!0,this.geometry.getAttribute("aAlpha").needsUpdate=!0)}getActiveParticleCount(){return this.activeCount}dispose(){this.geometry.dispose(),this.material.dispose()}}const Rn=4.7,fn=-4.7,Om=1.92,Te=.52,tn=2.2,xi=3.24,Rs=2.92,Ps=-2.88,Ze=.84,Vi=1.03,Ls=1.66;function Pn(i){if(i>=2.34){const e=Math.min(1,Math.max(0,(i-2.34)/(Rn-2.34))),n=2.22-.14*e,s=e>.68?Math.pow((e-.68)/.32,2.15)*.44:0;return n-s}if(i>=.56){const e=(2.34-i)/1.7799999999999998,n=e*e*(3-2*e);return 2.22+(xi-2.22)*n}if(i>=-3.62){const e=(i- -1.2)/2.45;return xi+.1*(1-e*e*.92)}const t=Math.min(1,Math.max(0,(-3.62-i)/(-3.62-fn)));return xi+.02-(xi+.02-2.14)*Math.pow(t,1.72)}function te(i,t){let e=1;if(i>3.22){const a=Math.min(1,(i-3.22)/(Rn-3.22));e=Math.pow(Math.max(.04,1-Math.pow(a,2.45)*.8),.48)}else if(i<-3.45){const a=Math.min(1,(-3.45-i)/(-3.45-fn));e=Math.pow(Math.max(.05,1-Math.pow(a,2.65)*.74),.48)}const n=Math.max(tn+.05,Pn(i));let s=1;if(t<=tn){const a=Math.min(1,Math.max(0,(t-Te)/(tn-Te)));s=.89+.11*Math.sin(a*Math.PI*.82)}else{const a=Math.min(1,Math.max(0,(t-tn)/Math.max(.25,n-tn))),o=a>.72?Math.pow((a-.72)/.28,2)*.14:0;s=.95-.2*Math.pow(a,1.08)-o}return Om*e*Math.max(.24,s)}function $o(i){return Pn(i)-.19}function Qo(i){if(i>=-1.85)return tn+.02;const t=Math.min(1,(-1.85-i)/(-1.85- -3.12)),e=t*t*(3-2*t);return tn+.02+.26*e}function Bm(i=1,t=0){const a=[],o=[];for(let u=0;u<=52;u++){const d=u/52,p=.5-.5*Math.cos(d*Math.PI),g=fn+.06+p*(Rn-fn-.12),v=Math.max(Te+.35,Pn(g)-.04),m=Te+.05,f=(v+m)*.5,T=(v-m)*.5;for(let S=0;S<=30;S++){const M=S/30*Math.PI*2,L=Math.sin(M),A=Math.cos(M),b=Math.sign(L)*Math.pow(Math.abs(L),.7),C=f+b*T,y=te(g,C)*.972,R=Math.sign(A)*Math.pow(Math.abs(A),.7)*y;a.push(g*i,C*i+t,R*i)}}const r=31;for(let u=0;u<52;u++)for(let d=0;d<30;d++){const p=u*r+d,g=(u+1)*r+d,v=(u+1)*r+(d+1),m=u*r+(d+1);o.push(p,g,m,g,v,m)}const l=new xe;l.setAttribute("position",new Dn(a,3)),l.setIndex(o),l.computeVertexNormals();const c=new Dr({colorWrite:!1,depthWrite:!0,side:Ke}),h=new Fe(l,c);return h.renderOrder=-5,h}function zm(i,t=1,e=0){const n=Ii(i),s=He(20270528),{positions:a,colorWeights:o,sizes:r,phases:l}=n;let c=0;const h=(X,Y,rt,N,q,it,nt,ft)=>{if(c>=i)return;const ct=c*3;a[ct]=X*t,a[ct+1]=Y*t+e,a[ct+2]=rt*t,o[ct]=N,o[ct+1]=q,o[ct+2]=it,r[c]=nt,l[c]=Math.min(1,Math.max(0,(X+4.8)/9.6)),c++},u=(X,Y)=>{const rt=Math.hypot(X-Rs,Y-Ze),N=Math.hypot(X-Ps,Y-Ze);return rt<Vi&&Y<Ze+Vi*.94||N<Vi&&Y<Ze+Vi*.94},d=(X,Y)=>{const rt=Math.abs(X),N=te(Rn,Y),q=te(3.22,Y),it=Math.max(0,(Y-1.72)/.56),nt=.07*it*it;if(rt<=N){const At=rt/Math.max(.001,N);return Rn+.045*(1-At*At)-nt}const ft=Math.min(rt,q*.998);let ct=3.22,Mt=Rn;for(let At=0;At<12;At++){const vt=(ct+Mt)*.5;te(vt,Y)>ft?ct=vt:Mt=vt}return(ct+Mt)*.5-nt*.65},p=(X,Y)=>{const rt=Math.abs(X),N=te(fn,Y),q=te(-3.45,Y),it=Y>2.18?(Y-2.18)*.36:0;if(rt<=N){const Mt=rt/Math.max(.001,N);return fn-.04*(1-Mt*Mt)+it}const nt=Math.min(rt,q*.998);let ft=fn,ct=-3.45;for(let Mt=0;Mt<12;Mt++){const At=(ft+ct)*.5;te(At,Y)>nt?ct=At:ft=At}return(ft+ct)*.5+it},g=(X,Y,rt,N,q,it,nt,ft,ct,Mt,At)=>{const vt=Math.min(q,N),Bt=Math.max(0,N-vt);for(let I=0;I<it&&c<i;I++){const $t=s();let It,Ut;if($t<.65)Ut=(s()*2-1)*Bt,It=(s()*2-1)*vt;else{const Ct=s()<.5?1:-1,w=(s()-.5)*Math.PI,_=Math.sqrt(s())*vt;Ut=Ct*(Bt+Math.cos(w)*_),It=Math.sin(w)*_}const bt=Y+It,qt=rt+Ut;h(X(qt,bt)+(s()-.5)*.014,bt,qt,nt,ft,ct,Mt+s()*At)}},v=(X,Y,rt,N,q,it,nt,ft,ct=.016)=>{if(Y.length<2)return;const Mt=[];let At=0;for(let vt=0;vt<Y.length-1;vt++){const Bt=Math.hypot(Y[vt+1][0]-Y[vt][0],Y[vt+1][1]-Y[vt][1]);Mt.push(Bt),At+=Bt}for(let vt=0;vt<rt&&c<i;vt++){let Bt=s()*At,I=0;for(;I<Mt.length-1&&Bt>Mt[I];)Bt-=Mt[I],I++;const $t=Mt[I]>0?Bt/Mt[I]:0,It=Y[I][0]+(Y[I+1][0]-Y[I][0])*$t+(s()-.5)*ct,Ut=Y[I][1]+(Y[I+1][1]-Y[I][1])*$t+(s()-.5)*ct,bt=X(Ut,It)+(s()-.5)*ct*.7;h(bt,It,Ut,N,q,it,nt+s()*ft)}},m=(X,Y,rt,N,q,it,nt,ft,ct,Mt,At,vt=.068)=>{const I=Math.max(.2,q-.16);for(let $t=0;$t<it&&c<i;$t++){const It=s();let Ut=Y,bt=0;if(It<.36){const qt=s()*2-1;bt=qt*I,Ut=rt+(1-qt*qt)*.025+(s()-.5)*vt}else if(It<.52){const qt=s()<.5?1:-1,Ct=s()*(Math.PI*.5);bt=qt*(I+Math.cos(Ct)*.16+(s()-.5)*vt*.7),Ut=rt-.16+Math.sin(Ct)*.16+(s()-.5)*vt*.7}else if(It<.84){const qt=s()<.5?1:-1,Ct=s(),w=N+(q-N)*Ct;Ut=Y+(rt-.16-Y)*Ct,bt=qt*(w+(s()-.5)*vt)}else bt=(s()*2-1)*(N*.96),Ut=Y+(s()-.5)*vt*.8;h(X(bt,Ut),Ut,bt,nt,ft,ct,Mt+s()*At)}},f=(X,Y,rt,N,q,it,nt,ft=.02)=>{if(X.length<2)return;const ct=[];let Mt=0;for(let At=0;At<X.length-1;At++){const vt=Math.hypot(X[At+1][0]-X[At][0],X[At+1][1]-X[At][1],X[At+1][2]-X[At][2]);ct.push(vt),Mt+=vt}for(let At=0;At<Y&&c<i;At++){let vt=s()*Mt,Bt=0;for(;Bt<ct.length-1&&vt>ct[Bt];)vt-=ct[Bt],Bt++;const I=ct[Bt]>0?vt/ct[Bt]:0,$t=X[Bt],It=X[Bt+1];h($t[0]+(It[0]-$t[0])*I+(s()-.5)*ft,$t[1]+(It[1]-$t[1])*I+(s()-.5)*ft,$t[2]+(It[2]-$t[2])*I+(s()-.5)*ft,rt,N,q,it+s()*nt)}},T=Math.floor(i*.115),S=Math.floor(T*.5),M=T-S,L=(X,Y)=>d(X,Y)+.024,A=(X,Y)=>p(X,Y)-.024,b=Math.floor(S*.24);for(let X=0;X<b&&c<i;X++){const Y=(s()*2-1)*1.62,rt=2.01+(s()-.5)*.022;h(L(Y,rt),rt,Y,1,.86,.14,.78+s()*.36)}const C=Math.floor(S*.06);for(const X of[-.7,-.24,.24,.7])g(L,1.9,X,.132,.028,C,1,.88,.16,.82,.36);const y=Math.floor(S*.085),x=Math.floor(S*.085);for(const X of[-1,1]){const Y=X*1.38;v((rt,N)=>d(rt,N)+.018,[[2.01,X*1.06],[2,X*1.63],[1.58,X*1.59],[1.58,X*1.2],[1.84,X*1.06]],x,.66,.54,.24,.72,.32),g(L,1.87,Y,.2,.036,y,1,.88,.15,.84,.36),g(L,1.7,Y+X*.02,.165,.034,Math.floor(y*.85),1,.83,.12,.8,.34)}const R=Math.floor(M*.24);for(let X=0;X<R&&c<i;X++){const Y=(s()*2-1)*1.65,rt=2.12+(s()-.5)*.024;h(A(Y,rt),rt,Y,1,.08,.06,.8+s()*.36)}const W=Math.floor(M*.06);for(const X of[-.72,-.24,.24,.72])g(A,2.01,X,.135,.03,W,1,.07,.05,.84,.36);const z=Math.floor(M*.085),j=Math.floor(M*.085);for(const X of[-1,1]){const Y=X*1.39;v((rt,N)=>p(rt,N)-.018,[[2.12,X*1.08],[2.11,X*1.65],[1.68,X*1.61],[1.68,X*1.22],[1.94,X*1.08]],j,.48,.1,.08,.72,.32),g(A,1.98,Y,.2,.036,z,1,.07,.05,.84,.36),g(A,1.81,Y+X*.02,.165,.034,Math.floor(z*.85),.96,.06,.05,.8,.34)}const V=Math.floor(i*.07);m((X,Y)=>d(X,Y)+.022,.5,.96,1.18,.9,Math.floor(V*.38),.78,.64,.38,.8,.36),m((X,Y)=>p(X,Y)-.022,.52,.98,1.22,.94,Math.floor(V*.38),.78,.64,.38,.8,.36);const Q=Math.floor(V*.06);for(const X of[-1,1]){for(let Y=0;Y<Q&&c<i;Y++){const rt=.64+s()*.32,N=X*(1.4+(s()-.5)*.11);h(d(N,rt)+.018,rt,N,.7,.56,.32,.76+s()*.32)}for(let Y=0;Y<Q&&c<i;Y++){const rt=.68+s()*.28,N=X*(1.42+(s()-.5)*.1);h(p(N,rt)-.018,rt,N,.88,.1,.08,.76+s()*.32)}}const et=Math.floor(i*.21/4),$=[[Rs,Ls],[Rs,-Ls],[Ps,Ls],[Ps,-Ls]];for(const[X,Y]of $){const rt=Math.sign(Y),N=.28,q=.59;for(let it=0;it<et&&c<i;it++){const nt=s(),ft=s()*Math.PI*2;if(nt<.42){const ct=s()<.56,Mt=ct?Ze+(s()-.5)*.035:q+s()*(Ze-q),At=ct?(s()*2-1)*N:rt*N,vt=ct?.94:1.06;h(X+Math.cos(ft)*Mt,Ze+Math.sin(ft)*Mt,Y+At,.56*vt,.32*vt,.16*vt,.74+s()*.42)}else if(nt<.6){const ct=q+(s()-.5)*.036;h(X+Math.cos(ft)*ct,Ze+Math.sin(ft)*ct,Y+rt*(N-.015),.84,.71,.46,.8+s()*.36)}else if(nt<.92){const Mt=it%4/4*Math.PI*2+.35,At=Mt+(s()-.5)*.76,vt=.2+Math.sqrt(s())*.78,Bt=vt*q,I=Math.abs(At-Mt)>.32||vt>.92;h(X+Math.cos(At)*Bt,Ze+Math.sin(At)*Bt,Y+rt*(N-.025),I?.88:.74,I?.75:.61,I?.49:.37,I?.8+s()*.34:.7+s()*.34)}else{const ct=Math.sqrt(s())*.13;h(X+Math.cos(ft)*ct,Ze+Math.sin(ft)*ct,Y+rt*(N-.005),.9,.77,.52,.82+s()*.36)}}}const ht=Math.max(16,Math.floor(i*.16/38));for(const X of[-1,1]){const Y=[];for(let N=0;N<=18;N++){const q=1.66-N/18*4.74,it=$o(q);Y.push([q,it,X*(te(q,it)+.02)])}Y.push([-3.2,2.74,X*(te(-3.2,2.74)+.02)]),Y.push([-3.12,2.48,X*(te(-3.12,2.48)+.02)]);for(let N=0;N<=16;N++){const q=-3.12+N/16*4.78,it=Qo(q);Y.push([q,it,X*(te(q,it)+.02)])}f(Y,ht*5,.82,.69,.44,.78,.34);const rt=[];for(let N=0;N<=14;N++){const q=.25-N/14*3.6,it=Pn(q)+.052,nt=X*(te(q,Pn(q))*.85);rt.push([q,it,nt])}f(rt,Math.floor(ht*1.6),.74,.61,.37,.74,.32);for(let N=0;N<Math.floor(ht*.75)&&c<i;N++){const q=s()*Math.PI*2,it=.105+(s()-.5)*.022,nt=-3.48+Math.cos(q)*it,ft=2.86+Math.sin(q)*it;h(nt,ft,X*(te(nt,ft)+.03),.88,.76,.5,.8+s()*.32)}f([[1.82,2.04,X*(te(1.82,2.04)+.02)],[1.68,2.04,X*(te(1.68,2.04)+.02)],[1.66,1.72,X*(te(1.66,1.72)+.02)],[1.82,1.74,X*(te(1.82,1.74)+.02)],[1.86,1.88,X*(te(1.86,1.88)+.02)],[1.82,2.04,X*(te(1.82,2.04)+.02)]],Math.floor(ht*.9),.8,.67,.42,.74,.32),f([[1.85,Te+.14,X*1.84],[-1.8,Te+.14,X*1.84]],Math.floor(ht*1.8),.78,.64,.39,.78,.34),f([[-.36,1.94,X*(te(-.36,1.94)+.02)],[-.78,1.94,X*(te(-.78,1.94)+.02)]],Math.floor(ht*.5),.84,.71,.46,.76,.3),f([[-2.2,1.96,X*(te(-2.2,1.96)+.02)],[-2.62,1.96,X*(te(-2.62,1.96)+.02)]],Math.floor(ht*.5),.84,.71,.46,.76,.3);for(let N=0;N<Math.floor(ht*1.3)&&c<i;N++){const q=s()*Math.PI*2,it=s()*Math.PI-Math.PI/2,nt=1.48+Math.cos(it)*Math.cos(q)*.22,ft=2.28+Math.sin(it)*.18,ct=X*(2.06+Math.cos(it)*Math.sin(q)*.24);h(nt,ft,ct,.8,.66,.41,.76+s()*.34)}for(const N of[Rs,Ps]){const q=Math.floor(ht*2.1);for(let it=0;it<q&&c<i;it++){const nt=-.04*Math.PI+s()*1.08*Math.PI,ft=Vi+.01+s()*.13,ct=N+Math.cos(nt)*ft,Mt=Ze+Math.sin(nt)*ft*.96;if(Mt<Te-.03)continue;const At=X*(te(ct,Mt)+.03+s()*.045);h(ct,Mt,At,.72,.58,.34,.78+s()*.34)}}}f([[-3.68,3.06,-1.24],[-3.68,3.06,1.24],[-4.18,2.28,1.44],[-4.18,2.28,-1.44],[-3.68,3.06,-1.24]],ht*2,.78,.65,.4,.76,.32);const Et=Math.floor(i*.06);for(let X=0;X<Et&&c<i;X++){const Y=s()*Math.PI*2,rt=s()<.68,N=rt?5.65+(s()-.5)*.24:Math.sqrt(s())*5.65,q=rt?3.1+(s()-.5)*.22:Math.sqrt(s())*3.1;h(Math.cos(Y)*N,.03+(s()-.5)*.04,Math.sin(Y)*q,rt?.74:.5,rt?.58:.38,rt?.32:.2,.62+s()*.42)}for(;c<i;){const X=s();if(X<.48){const Y=s()<.5?1:-1,rt=fn+.18+s()*(Rn-fn-.36),N=Pn(rt),q=s()<.24,it=q?tn+s()*Math.max(.05,N-tn):Te+s()*(Math.min(tn,N)-Te);if(!q&&u(rt,it))continue;const nt=Y*(te(rt,it)+(s()-.5)*.03);if(q&&rt<1.62&&rt>-3.12&&it>Qo(rt)+.04&&it<$o(rt)-.03){if(s()<.65)continue;h(rt,it,nt,.2,.15,.11,.45+s()*.2)}else{const ct=.68+.32*Math.min(1,Math.max(0,(it-Te)/(xi-Te)));h(rt,it,nt,.83*ct,.68*ct,.41*ct,.78+s()*.42)}}else if(X<.67){const Y=2.28+s()*(Rn-2.4),rt=Pn(Y),N=te(Y,rt)*.96,q=(s()*2-1)*N,it=(1-(q/(N+.001))**2)*.09;h(Y,rt+it+(s()-.5)*.025,q,.85,.71,.44,.8+s()*.42)}else if(X<.8){const Y=-3.62+s()*4.24,rt=Pn(Y),N=te(Y,rt)*.95,q=(s()*2-1)*N,it=(1-(q/(N+.001))**2)*.075,nt=Math.abs(q)<N*.75&&Y>-2.95&&Y<.25;if(nt&&s()<.6)continue;h(Y,rt+it+(s()-.5)*.024,q,nt?.19:.84,nt?.15:.7,nt?.11:.43,nt?.46+s()*.22:.8+s()*.4)}else if(X<.9){const Y=Te+.05+s()*(2.06-Te),rt=te(3.22,Y)*.94,N=(s()*2-1)*rt,q=Y<.93&&Math.abs(N)<.96;if(q&&s()<.6)continue;h(d(N,Y)+(s()-.5)*.022,Y,N,q?.22:.8,q?.16:.65,q?.1:.39,q?.48+s()*.22:.8+s()*.4)}else{const Y=Te+.05+s()*(xi-.12-Te),rt=Y>2.28&&Y<3.06,N=te(-3.45,Y)*.93,q=(s()*2-1)*N,it=Y<.94&&Math.abs(q)<.98;if(rt&&Math.abs(q)<N*.82&&s()<.68||it&&s()<.6)continue;const nt=rt&&Math.abs(q)<N*.82||it;h(p(q,Y)+(s()-.5)*.022,Y,q,nt?.2:.8,nt?.15:.65,nt?.1:.39,nt?.46+s()*.22:.8+s()*.4)}}return n}const km=`
  attribute vec3 aTargetPosition;
  attribute vec3 aColorWeight;
  attribute vec3 aTargetColorWeight;
  attribute float aSize;
  attribute float aTargetSize;
  attribute vec4 aFlow;
  attribute vec4 aTargetFlow;
  attribute vec3 aMeta;
  attribute vec3 aTargetMeta;

  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform float uDensityGain;
  uniform vec3 uClickPulseOrigin;
  uniform float uClickPulseAge;
  uniform float uClickPulseStrength;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;
  uniform vec3 uColorDeep;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vRippleBoost;
  varying float vCarMode;

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  vec3 computeFlowOffset(vec3 basePos, vec4 flow, vec3 meta, out float alphaScale, out float sizeScale) {
    alphaScale = 1.0;
    sizeScale = 1.0;

    float speed = flow.z;
    float mode = meta.z;
    float seed = meta.x;

    // 模式 3：smart 精灵 #5 立体车模（保持精准几何轮廓，不加飘散偏移）
    if (mode > 2.5 || speed < 0.001) {
      if (mode < 2.5) {
        float radial = length(basePos.xz);
        basePos.y += sin(radial * 0.55 - uTime * 1.15 + seed * 3.14) * 0.1;
      }
      return basePos;
    }

    float trailLag = flow.w;
    float cycle = fract(uTime * speed + seed - trailLag);
    float maxDist = meta.y;
    float travel = pow(cycle, 0.88) * maxDist;

    float headness = clamp(1.0 - trailLag * 8.5, 0.18, 1.0);
    float lifeFade = smoothstep(0.0, 0.08, cycle) * (1.0 - smoothstep(0.56, 1.0, cycle));

    if (mode > 1.5) {
      // 模式 2：吉羊脚下云朵向下并向四周绵延扩散（柔缓翻涌云海）
      float curl = cycle * (0.38 + seed * 0.35);
      float c = cos(curl);
      float s = sin(curl);
      vec2 dir = vec2(flow.x * c - flow.y * s, flow.x * s + flow.y * c);
      basePos.x += dir.x * travel;
      basePos.z += dir.y * travel;
      basePos.y -= pow(cycle, 0.85) * (1.35 + seed * 0.75);
      basePos.y += sin(cycle * 6.2831 + seed * 9.0) * 0.24;
    } else if (mode > 0.5) {
      // 模式 1：宫灯下穗向下延伸并向四周柔顺蔓延扩散
      float dropPhase = clamp(cycle * 2.2, 0.0, 1.0);
      float spreadPhase = smoothstep(0.18, 1.0, cycle);
      float curl = spreadPhase * (0.45 + seed * 0.45);
      float c = cos(curl);
      float s = sin(curl);
      vec2 dir = vec2(flow.x * c - flow.y * s, flow.x * s + flow.y * c);
      basePos.y -= dropPhase * (1.6 + seed * 0.65);
      basePos.x += dir.x * spreadPhase * maxDist;
      basePos.z += dir.y * spreadPhase * maxDist;
      basePos.y += sin(cycle * 5.0 + seed * 6.28) * 0.14;
    } else {
      // 模式 0：平躺书法「春」字向外旋涡流光拖尾扩散
      float curl = cycle * (0.65 + seed * 0.55);
      float c = cos(curl);
      float s = sin(curl);
      vec2 dir = vec2(flow.x * c - flow.y * s, flow.x * s + flow.y * c);
      basePos.x += dir.x * travel;
      basePos.z += dir.y * travel;
      basePos.y += sin(cycle * 3.14159 + seed * 6.28) * 0.3 - cycle * 0.26;
    }

    sizeScale = 0.44 + 0.7 * headness * (1.0 - cycle * 0.32);
    alphaScale = lifeFade * (0.28 + 0.64 * headness);
    return basePos;
  }

  void main() {
    float seed = mix(aMeta.x, aTargetMeta.x, 0.5);
    float stagger = seed * 0.22;
    float localMorph = clamp((uMorph - stagger * 0.5) / (1.0 - stagger * 0.5), 0.0, 1.0);
    float m = easeInOutCubic(localMorph);

    float alphaA, sizeA, alphaB, sizeB;
    vec3 posA = computeFlowOffset(position, aFlow, aMeta, alphaA, sizeA);
    vec3 posB = computeFlowOffset(aTargetPosition, aTargetFlow, aTargetMeta, alphaB, sizeB);

    vec3 pos = mix(posA, posB, m);
    vec3 w = mix(aColorWeight, aTargetColorWeight, m);
    float sz = mix(aSize * sizeA, aTargetSize * sizeB, m);
    float flowAlpha = mix(alphaA, alphaB, m);

    // 底座切换过渡时叠加轻柔星河旋涡重组感
    float swirl = sin(m * 3.14159265);
    if (swirl > 0.001) {
      float swAng = swirl * (0.85 + seed * 0.7) * (seed > 0.5 ? 1.0 : -1.0);
      float cs = cos(swAng);
      float sn = sin(swAng);
      pos.xz = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
      pos.y += swirl * (seed - 0.5) * 1.1;
    }

    // 响应画布单击的 3D 球面涟漪脉冲（与主粒子场保持同步的克制变形幅度）
    float rippleBoost = 0.0;
    if (uClickPulseStrength > 0.001) {
      vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
      vec3 diff = worldPos - uClickPulseOrigin;
      float pDist = length(diff);
      float ringRadius = uClickPulseAge * 12.2;
      float delta = pDist - ringRadius;
      float ringEnvelope = exp(-delta * delta * 0.56) * exp(-uClickPulseAge * 1.55) * uClickPulseStrength;

      vec3 pushWorld = pDist > 0.001 ? diff / pDist : vec3(0.0, 1.0, 0.0);
      vec3 pushLocal = vec3(
        dot(modelMatrix[0].xyz, pushWorld),
        dot(modelMatrix[1].xyz, pushWorld),
        dot(modelMatrix[2].xyz, pushWorld)
      );
      pos += pushLocal * ringEnvelope * 0.32;
      rippleBoost = ringEnvelope * 1.45;
    }

    float sumW = max(w.x + w.y + w.z, 0.001);
    vec3 wn = w / sumW;
    vec3 themeCol = uColorPrimary * wn.x + uColorSecondary * wn.y + uColorHighlight * wn.z;
    themeCol = mix(uColorDeep, themeCol, 0.92);

    // 立体车模模式（mode ≈ 3.0）：aColorWeight 直接编码实车 RGB（流沙金车身 + 亮黄前灯 + 正红尾灯 + 棕色轮胎）
    float carBlend = smoothstep(2.2, 2.8, mix(aMeta.z, aTargetMeta.z, m));
    vec3 carCol = w;
    vec3 finalCol = mix(themeCol * (0.9 + 0.2 * wn.z), carCol * 0.96, carBlend);

    float twinkle = 0.78 + 0.22 * sin(uTime * (1.6 + seed * 2.4) + seed * 31.4);
    float carLuma = dot(carCol, vec3(0.299, 0.587, 0.114));
    float themeAlpha = flowAlpha * (0.44 + 0.22 * twinkle) * (0.76 + 0.34 * wn.z) * uDensityGain;
    // 车模模式：流沙金/亮黄/正红保持饱和通透，暗色玻璃窗自然柔和压暗
    float carAlpha = flowAlpha * (0.42 + 0.12 * twinkle) * (0.68 + 0.52 * clamp(carLuma * 1.25, 0.0, 1.0)) * uDensityGain;
    vColor = finalCol;
    vAlpha = clamp(mix(themeAlpha, carAlpha, carBlend), 0.0, mix(0.9, 0.92, carBlend));
    vHighlight = mix(wn.z, clamp(carLuma, 0.0, 1.0), carBlend);
    vRippleBoost = rippleBoost;
    vCarMode = carBlend;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float dist = max(-mvPosition.z, 1.8);
    float rippleScale = rippleBoost > 0.01 ? (1.0 + min(0.55, rippleBoost * 0.3)) : 1.0;
    float carSizeBoost = mix(1.0, 1.16, carBlend);
    gl_PointSize = clamp(sz * carSizeBoost * rippleScale * 2.0 * uPixelRatio * (22.0 / dist), 1.0, 22.0);
  }
`,Gm=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vRippleBoost;
  varying float vCarMode;

  void main() {
    if (vAlpha <= 0.008 && vRippleBoost <= 0.01) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 30.0);
    float glow = pow(max(0.0, 1.0 - d * 2.0), 2.4) * mix(0.42, 0.3, vCarMode);
    // 车模模式保持纯正色相（不额外叠加偏白内核，确保亮黄前灯、正红尾灯、棕色轮胎与流沙金不发白）
    float whiteCore = mix(0.08 * vHighlight, 0.012, vCarMode);
    vec3 col = vColor * (0.86 + core * mix(0.44, 0.28, vCarMode)) + vec3(1.0, 0.97, 0.92) * (core * whiteCore);
    if (vRippleBoost > 0.01) {
      col += (vec3(1.0, 0.95, 0.84) * 0.34 + vColor * 0.72) * (core + glow) * vRippleBoost;
    }
    float alpha = clamp((core * 0.88 + glow) * (vAlpha + vRippleBoost * 0.42), 0.0, 0.94);
    gl_FragColor = vec4(col, alpha);
  }
`;function js(i){return{positions:new Float32Array(i*3),colorWeights:new Float32Array(i*3),sizes:new Float32Array(i),flows:new Float32Array(i*4),meta:new Float32Array(i*3)}}function Hm(i){const t=js(i),e=He(20270301),{positions:n,colorWeights:s,sizes:a,flows:o,meta:r}=t,l=Math.floor(i*.4),c=6,h=Math.floor((i-l)/c);let u=0;const d=24;for(;u<l&&u<i;u++){const p=u*3,g=u*4,v=u%d,m=v/d*Math.PI*2,f=e(),S=.25+v%3*.16+Math.pow(f,1.85)*(4.6+v%4*.85),M=m+Math.pow(f,1.6)*.42+(e()-.5)*.05,L=1.45-Math.pow(f,.65)*2.85+(e()-.5)*.08;n[p]=Math.cos(M)*S,n[p+1]=L,n[p+2]=Math.sin(M)*S,s[p]=Math.max(.08,.92-f*.72),s[p+1]=.3+f*.68,s[p+2]=.16+Math.pow(f,1.6)*.58,a[u]=.74+e()*.56,o[g]=0,o[g+1]=0,o[g+2]=0,o[g+3]=0,r[p]=e(),r[p+1]=0,r[p+2]=1}for(let p=0;p<h&&u<i;p++){const g=e()*Math.PI*2,v=Math.cos(g)*(.45+e()*1.4),m=Math.sin(g)*(.45+e()*1.4),f=.35-e()*.65,T=g+(e()-.5)*.45,S=Math.cos(T),M=Math.sin(T),L=e(),A=.12+e()*.14,b=7.5+e()*8.5,C=.88+e()*.64;for(let y=0;y<c&&u<i;y++,u++){const x=u*3,R=u*4;n[x]=v,n[x+1]=f,n[x+2]=m;const W=1-y/c;s[x]=.68-W*.42,s[x+1]=.62+W*.34,s[x+2]=.18+W*.55,a[u]=C,o[R]=S,o[R+1]=M,o[R+2]=A,o[R+3]=y*.017,r[x]=L,r[x+1]=b,r[x+2]=1}}for(;u<i;u++){const p=u*3,g=e()*Math.PI*2,v=1+e()*10;n[p]=Math.cos(g)*v,n[p+1]=-1.35,n[p+2]=Math.sin(g)*v,s[p]=.35,s[p+1]=.78,s[p+2]=.3,a[u]=.7,r[p]=e(),r[p+2]=1}return t}function Vm(i){const t=js(i),e=He(20270022),{positions:n,colorWeights:s,sizes:a,flows:o,meta:r}=t,l=Ks("春",{fontFamily:'"Ma Shan Zheng", "STKaiti", "Kaiti SC", "BiauKai", "Noto Serif SC", serif',fontWeight:"700",canvasWidth:640,canvasHeight:640,sampleStep:2,alphaThreshold:75}),c=l.filter(T=>T.isEdge),h=l.filter(T=>!T.isEdge),u=-1.35,d=14,p=Math.floor(i*.48),g=6,v=Math.floor((i-p)/g);let m=0;for(;m<p&&m<i;m++){const T=m*3;if(l.length>0){const S=c.length>0&&e()<.36,M=S?c:h.length>0?h:l,L=M[Math.floor(e()*M.length)],A=S?.06:.13;n[T]=L.x*d+(e()-.5)*A,n[T+1]=u+(e()-.5)*(S?.09:.18),n[T+2]=-L.y*d+(e()-.5)*A,s[T]=S?.18:.55,s[T+1]=S?.85:.68,s[T+2]=S?.72:.25,a[m]=S?.96+e()*.52:.72+e()*.46,r[T]=e(),r[T+2]=0}}const f=c.length>0?c:l;for(let T=0;T<v&&m<i;T++){const S=f.length>0?f[Math.floor(e()*f.length)]:{x:(e()-.5)*.5,y:(e()-.5)*.5},M=S.x*d+(e()-.5)*.16,L=-S.y*d+(e()-.5)*.16,A=Math.hypot(M,L)||1,b=Math.atan2(L/A,M/A)+(e()-.5)*.55,C=Math.cos(b),y=Math.sin(b),x=e(),R=.12+e()*.14,W=7.5+e()*7.5,z=.9+e()*.65;for(let j=0;j<g&&m<i;j++,m++){const V=m*3,Q=m*4;n[V]=M,n[V+1]=u,n[V+2]=L;const et=1-j/g;s[V]=.52-et*.3,s[V+1]=.74+et*.2,s[V+2]=.18+et*.48,a[m]=z,o[Q]=C,o[Q+1]=y,o[Q+2]=R,o[Q+3]=j*.017,r[V]=x,r[V+1]=W,r[V+2]=0}}for(;m<i;m++){const T=m*3,S=e()*Math.PI*2,M=3+e()*6;n[T]=Math.cos(S)*M,n[T+1]=u,n[T+2]=Math.sin(S)*M,s[T]=.4,s[T+1]=.7,s[T+2]=.25,a[m]=.7,r[T]=e()}return t}function Wm(i){const t=js(i),e=He(20270818),{positions:n,colorWeights:s,sizes:a,flows:o,meta:r}=t,l=[[0,.2,0,2.8,.85],[-2.5,.35,.4,2.2,.78],[2.6,.3,-.3,2.3,.8],[-4.2,-.1,-.6,2,.72],[4.4,-.15,.5,2.1,.74],[-1.2,-.35,1.8,2.4,.7],[1.6,-.3,-1.7,2.4,.7]],c=Math.floor(i*.42),h=6,u=Math.floor((i-c)/h);let d=0;for(;d<c&&d<i;d++){const p=d*3,g=l[d%l.length],v=e()*Math.PI*2,m=e()*2-1,f=Math.sqrt(Math.max(0,1-m*m)),T=Math.pow(e(),.55),S=Math.cos(v)*f*g[3]*T,M=m*g[4]*T,L=Math.sin(v)*f*g[3]*.78*T,A=Math.sin(v*3)*.16;n[p]=g[0]+S,n[p+1]=g[1]+M+A,n[p+2]=g[2]+L;const b=Math.max(0,m);s[p]=.28*(1-b),s[p+1]=.65+.2*b,s[p+2]=.48+.45*b,a[d]=.78+e()*.64,r[p]=e(),r[p+2]=2}for(let p=0;p<u&&d<i;p++){const g=l[p%l.length],v=e()*Math.PI*2,m=(.4+e()*.65)*g[3],f=g[0]+Math.cos(v)*m,T=g[2]+Math.sin(v)*m*.8,S=g[1]-.15-e()*.35,M=Math.hypot(f,T)||1,L=Math.atan2(T/M,f/M)+(e()-.5)*.65,A=Math.cos(L),b=Math.sin(L),C=e(),y=.1+e()*.12,x=7+e()*8.5,R=.88+e()*.68;for(let W=0;W<h&&d<i;W++,d++){const z=d*3,j=d*4;n[z]=f,n[z+1]=S,n[z+2]=T;const V=1-W/h;s[z]=.34-V*.18,s[z+1]=.68+V*.18,s[z+2]=.44+V*.46,a[d]=R,o[j]=A,o[j+1]=b,o[j+2]=y,o[j+3]=W*.019,r[z]=C,r[z+1]=x,r[z+2]=2}}for(;d<i;d++){const p=d*3,g=e()*Math.PI*2,v=2+e()*8;n[p]=Math.cos(g)*v,n[p+1]=-1.2,n[p+2]=Math.sin(g)*v,s[p]=.25,s[p+1]=.7,s[p+2]=.55,a[d]=.8,r[p]=e(),r[p+2]=2}return t}function Xm(i,t,e){const n=js(i),s=zm(i,t,e);n.positions.set(s.positions),n.colorWeights.set(s.colorWeights),n.sizes.set(s.sizes);for(let a=0;a<i;a++){const o=a*3;n.meta[o]=s.phases[a],n.meta[o+1]=0,n.meta[o+2]=3}return n}const Jo=.83,tl=-1.05;class qm{constructor(t,e){P(this,"group",new vi);P(this,"points");P(this,"count");P(this,"geometry");P(this,"material");P(this,"occluderMesh");P(this,"shapes");P(this,"currentShape","lantern");P(this,"morphProgress",1);P(this,"morphDuration",1.45);P(this,"isMorphing",!1);P(this,"clickPulseAge",99);P(this,"clickPulseStrength",0);this.count=t,this.shapes={lantern:Hm(t),year2027:Vm(t),goat:Wm(t),nebula:Xm(t,Jo,tl)};const n=this.shapes.lantern;this.geometry=new xe,this.geometry.setAttribute("position",new Ot(new Float32Array(n.positions),3)),this.geometry.setAttribute("aTargetPosition",new Ot(new Float32Array(n.positions),3)),this.geometry.setAttribute("aColorWeight",new Ot(new Float32Array(n.colorWeights),3)),this.geometry.setAttribute("aTargetColorWeight",new Ot(new Float32Array(n.colorWeights),3)),this.geometry.setAttribute("aSize",new Ot(new Float32Array(n.sizes),1)),this.geometry.setAttribute("aTargetSize",new Ot(new Float32Array(n.sizes),1)),this.geometry.setAttribute("aFlow",new Ot(new Float32Array(n.flows),4)),this.geometry.setAttribute("aTargetFlow",new Ot(new Float32Array(n.flows),4)),this.geometry.setAttribute("aMeta",new Ot(new Float32Array(n.meta),3)),this.geometry.setAttribute("aTargetMeta",new Ot(new Float32Array(n.meta),3)),this.material=new he({vertexShader:km,fragmentShader:Gm,transparent:!0,depthTest:!0,depthWrite:!1,blending:xn,uniforms:{uTime:{value:0},uMorph:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uDensityGain:{value:Math.min(1.22,Math.sqrt(24e3/Math.max(t,1e4)))},uClickPulseOrigin:{value:new G(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep}}}),this.points=new jn(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2,this.occluderMesh=Bm(Jo,tl),this.occluderMesh.visible=!1,this.group.add(this.occluderMesh),this.group.add(this.points)}commitCurrentStateAsSource(){const t=this.morphProgress,e=[["position","aTargetPosition"],["aColorWeight","aTargetColorWeight"],["aSize","aTargetSize"],["aFlow","aTargetFlow"],["aMeta","aTargetMeta"]];for(const[n,s]of e){const a=this.geometry.getAttribute(n),o=this.geometry.getAttribute(s),r=a.array,l=o.array;if(t>=.999)r.set(l);else{const c=1-t;for(let h=0;h<r.length;h++)r[h]=r[h]*c+l[h]*t}a.needsUpdate=!0}}setShape(t,e=1.45){this.currentShape=t;const n=this.shapes[t];this.commitCurrentStateAsSource();const s=(a,o)=>{const r=this.geometry.getAttribute(a);r.array.set(o),r.needsUpdate=!0};s("aTargetPosition",n.positions),s("aTargetColorWeight",n.colorWeights),s("aTargetSize",n.sizes),s("aTargetFlow",n.flows),s("aTargetMeta",n.meta),this.morphProgress=0,this.morphDuration=e,this.isMorphing=!0,this.material.uniforms.uMorph.value=0,t!=="nebula"&&(this.occluderMesh.visible=!1)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e,n){this.material.uniforms.uTime.value=e,this.isMorphing&&(this.morphProgress=Math.min(1,this.morphProgress+t/this.morphDuration),this.material.uniforms.uMorph.value=this.morphProgress,this.morphProgress>=1&&(this.isMorphing=!1)),this.occluderMesh.visible=this.currentShape==="nebula"&&this.morphProgress>.62,this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.group.rotation.y=n}dispose(){this.geometry.dispose(),this.material.dispose(),this.occluderMesh.geometry.dispose(),this.occluderMesh.material.dispose()}}function Ym(i){const t=Ii(i),e=He(20270206),{positions:n,colorWeights:s,sizes:a,phases:o}=t,r=(A,b,C,y,x,R,W,z,j)=>{const V=A*3;n[V]=b,n[V+1]=C,n[V+2]=y,s[V]=x,s[V+1]=R,s[V+2]=W,a[A]=z,o[A]=j!==void 0?j:Math.min(1,Math.max(0,(C+1.2)/12.6))};let l=0;const c=Math.floor(i*.31),h=Math.floor(i*.19),u=Math.floor(i*.11),d=Math.floor(i*.11),p=Math.floor(i*.14),g=i-c-h-u-d-p,v=5.35,m=2.82,f=3.76,T=(A,b)=>{const C=Math.pow(Math.max(0,1-A*A*.84),.52),y=1+.045*Math.cos(12*b);return f*C*y};for(let A=0;A<c&&l<i;A++,l++){const C=(e()*2-1)*.985,y=e()<.34,x=e()*Math.PI*2,R=y?Math.round(C*14)/14+(e()-.5)*.018:C,z=T(R,x)+(e()-.5)*.1,j=v+R*m,V=Math.cos(x)*z,Q=Math.sin(x)*z,et=Math.pow(Math.abs(R),1.6)*.38;e()<.08?r(l,V,j,Q,.1,.62,.98,1.4+e()*.72):r(l,V,j,Q,.92-et*.35,.26+et,.12+et*.25,.64+e()*.62)}for(let A=0;A<h&&l<i;A++,l++){const C=A%12/12*Math.PI*2,y=(e()*2-1)*.99,x=(e()<.5?-1:1)*.018,R=C+x+(e()-.5)*.012,W=T(y,R)+.065+(e()-.5)*.03,z=v+y*m,j=Math.cos(R)*W,V=Math.sin(R)*W,Q=e()<.16;r(l,j,z,V,.04,.86,Q?1:.74,Q?1.48+e()*.62:.92+e()*.48)}for(let A=0;A<u&&l<i;A++,l++){const b=A%2===0,C=e()*Math.PI*2,y=Math.abs(Math.sin(C*6)),x=Math.pow(y,.75),R=e()<.62;let W;if(b){const V=.76-x*.2;W=R?V+(e()-.5)*.028:V+e()*(.96-V)}else{const V=-.76+x*.2;W=R?V+(e()-.5)*.028:-.96+e()*(V+.96)}const z=T(W,C)+.085,j=v+W*m;r(l,Math.cos(C)*z,j,Math.sin(C)*z,.05,.92,R?.96:.62,R?1.05+e()*.5:.78+e()*.42)}const S=Math.floor(d*.72),M=Math.floor(d*.18);for(let A=0;A<S&&l<i;A++,l++){const b=e(),C=e()*Math.PI*2,y=b<.14||b>.86,x=y?.08:0,R=1.56-b*.16+x,z=b>.9&&e()<.45?R*Math.sqrt(e()):R+(e()-.5)*.04,j=8.14+b*.62,V=!y&&Math.sin(C*18)*Math.sin(b*Math.PI*3)>.15;r(l,Math.cos(C)*z,j,Math.sin(C)*z,.05,.94,y||V?.96:.52,y?1.15+e()*.5:.85+e()*.42)}for(let A=S;A<d-M&&l<i;A++,l++){const b=e(),C=8.76+b*5.6,y=.032*(1-b*.4),x=e()*Math.PI*2;r(l,Math.cos(x)*y,C,Math.sin(x)*y,.04,.88,.95,.86+(1-b)*.45,.98)}for(let A=d-M;A<d&&l<i;A++,l++){const b=e(),C=e()*Math.PI*2,y=b<.16||b>.84,x=1.48-b*.18+(y?.07:0)+(e()-.5)*.04,R=2.54-b*.58;r(l,Math.cos(C)*x,R,Math.sin(C)*x,.05,.94,y?.96:.58,y?1.1+e()*.46:.82+e()*.4)}const L=24;for(let A=0;A<p&&l<i;A++,l++){const b=A%L,C=e(),y=b/L*Math.PI*2,x=.28+b%3*.34,R=2.65+b%4*.38,W=1.98-C*R,z=x+Math.pow(C,1.65)*(.95+b%3*.28),j=Math.pow(C,1.5)*.55,V=Math.sin(C*4.2+b*.9)*.14*C,Q=Math.cos(y+j)*z+V+(e()-.5)*.035,et=Math.sin(y+j)*z+Math.cos(C*3.6+b)*.12*C+(e()-.5)*.035,$=Math.pow(C,1.3);r(l,Q,W,et,.14*(1-$),.86,.56+$*.44,.72+(1-C*.35)*.54)}for(let A=0;A<g&&l<i;A++,l++){const b=A%10<6,C=e(),x=C*Math.PI*2*2.15+(b?.25:.25+Math.PI),R=Math.sin(Math.pow(C,.85)*Math.PI),W=Math.sin(x*1)*.58,z=2.15+R*3.65+(b?.12:-.18),j=(A%3-1)*(b?.13:.09),V=z+j+(e()-.5)*.07,Q=.45+C*9.65+W+j*.5+(e()-.5)*.08,et=Math.cos(x)*V,$=Math.sin(x)*V;if(b){const ht=e()<.38;r(l,et,Q,$,.03,.72,ht?1:.92,ht?1.58+e()*.72:.94+e()*.56)}else{const ht=e()<.24;r(l,et,Q,$,.92,.38,ht?.92:.28,ht?1.38+e()*.62:.76+e()*.5)}}return t}function Zm(i){const t=Ii(i),e=He(20271231),{positions:n,colorWeights:s,sizes:a,phases:o}=t,r=5,l=5.2;for(let c=0;c<i;c++){const h=c*3,u=c%r,d=1.68+Math.pow(e(),.78)*16.2,p=d*.44,g=u/r*Math.PI*2,v=(e()-.5)*(.45+d*.065),m=g+p+v,f=(e()-.5)*(1.15+Math.pow(d/16.5,1.2)*5.6),T=Math.cos(m)*d,S=Math.sin(m)*d,M=.26,L=f*Math.cos(M)+S*Math.sin(M)*.55,A=S*Math.cos(M)-f*Math.sin(M)*.3;n[h]=T,n[h+1]=l+L,n[h+2]=A;const b=Math.min(1,d/17.8);e()<.1?(s[h]=.15,s[h+1]=.65,s[h+2]=.96,a[c]=1.45+e()*.9):(s[h]=.88-b*.25,s[h+1]=.65*(1-b*.55),s[h+2]=.12+(1-b)*.25,a[c]=.65+e()*.85),o[c]=b}return t}function Km(i){const t=Ii(i),e=He(20270101),{positions:n,colorWeights:s,sizes:a,phases:o}=t,r=Ks("2027",{fontFamily:'"Noto Serif SC", "Songti SC", "Georgia", serif',fontWeight:"700",canvasWidth:1120,canvasHeight:420,sampleStep:2,alphaThreshold:80}),l=r.filter(T=>T.isEdge),c=r.filter(T=>!T.isEdge),h=Math.floor(i*.74),u=Math.floor(i*.16),d=i-h-u,p=12.2,g=12.2,v=5.1,m=1.25;let f=0;for(let T=0;T<h&&f<i;T++,f++){const S=l.length>0&&e()<.38,M=S?l:c.length>0?c:r,L=M[Math.floor(e()*M.length)]??{x:0,y:0},A=S?.045:.095,b=L.x*p+(e()-.5)*A,C=v+L.y*g+(e()-.5)*A;let y;S?y=(e()<.5?1:-1)*(m*.48)+(e()-.5)*.16:y=(e()-.5)*m;const x=f*3;if(n[x]=b,n[x+1]=C,n[x+2]=y,S)s[x]=.12,s[x+1]=.88,s[x+2]=.72+e()*.28,a[f]=1.15+e()*.85;else{const R=Math.min(1,Math.max(0,(L.y+.22)*2.4));s[x]=.82-R*.32,s[x+1]=.38+R*.55,s[x+2]=.18+e()*.22,a[f]=.78+e()*.68}o[f]=Math.min(1,Math.max(0,(L.x+.55)/1.1))}for(let T=0;T<u&&f<i;T++,f++){const S=T%2,M=e()*Math.PI*2,L=S===0?7.6:6.8,A=S===0?3.2:2.9,b=(e()-.5)*.32,C=Math.cos(M)*(L+b),y=Math.sin(M)*(A+b),x=(e()-.5)*.2,R=S===0?.34:-.3,W=S===0?.24:-.26,z=C*Math.cos(W)-x*Math.sin(W),j=C*Math.sin(W)+x*Math.cos(W),V=j*Math.cos(R)-y*Math.sin(R),Q=j*Math.sin(R)+y*Math.cos(R),et=f*3;n[et]=z,n[et+1]=v+V,n[et+2]=Q;const $=e()<.22;s[et]=.25,s[et+1]=.85,s[et+2]=$?.98:.38,a[f]=$?1.55+e()*.75:.75+e()*.55,o[f]=M/(Math.PI*2)}for(let T=0;T<d&&f<i;T++,f++){const S=e()<.45,M=f*3;if(S){const L=e()*Math.PI,A=4.8+(e()-.5)*.9;n[M]=Math.cos(L)*A,n[M+1]=v+2.3+Math.sin(L)*1.9+(e()-.5)*.45,n[M+2]=(e()-.5)*2.2,s[M]=.2,s[M+1]=.72,s[M+2]=.7,a[f]=.8+e()*.9}else{const L=(e()-.5)*13.5,A=Math.sin(L*.95)*.42+Math.cos(L*1.8)*.18;n[M]=L,n[M+1]=1.65+A+(e()-.5)*.55,n[M+2]=(e()-.5)*2.4,s[M]=.85,s[M+1]=.45,s[M+2]=.25,a[f]=.72+e()*.65}o[f]=e()}return t}function jm(i){const t=Ii(i),e=He(20270828),{positions:n,colorWeights:s,sizes:a,phases:o}=t;let r=0;const l=(_,D,U,k,H,ot,st,lt)=>{if(r>=i)return;const gt=r*3;n[gt]=_,n[gt+1]=D,n[gt+2]=U,s[gt]=k,s[gt+1]=H,s[gt+2]=ot,a[r]=st,o[r]=Math.min(1,Math.max(0,(_+3.8)/7.8)),r++},c=-1.42,h=6.38,u=.56,d=-.22,p=.085,g=Math.cos(d),v=Math.sin(d),m=Math.cos(p),f=Math.sin(p),T=(_,D,U)=>{const k=_*m-D*f,H=_*f+D*m,ot=k*g+U*v+c,st=-k*v+U*g+u;return[ot,H+h,st]},S=.52,M=4.46,L=-.04,A=.14,b=Math.cos(A),C=Math.sin(A),y=(_,D,U)=>{const k=_*b+U*C+S,H=-_*C+U*b+L;return[k,D+M,H]},x=1.24,R=1.06,W=1.12,z=-.14,j=.24,V=.52,Q=-.1,et=.24,$=Math.floor(i*.11),ht=Math.floor(i*.055),Et=Math.floor(i*.16),X=Math.floor(i*.075),Y=Math.floor(i*.075),rt=Math.floor(i*.22),N=Math.floor(i*.055),q=Math.floor(i*.11),it=i-($+ht+Et+X+Y+rt+N+q);for(let _=0;_<$&&r<i;_++){const D=e()*2-1,U=(e()-.5)*Math.PI*1.3,k=Math.sqrt(Math.max(0,1-D*D)),H=k*Math.sin(U),ot=D,st=k*Math.cos(U),lt=Math.max(0,-ot)*.14,gt=.96+e()*.05,tt=H*x*(1+lt)*gt,ut=z+ot*R*gt,yt=j+st*W*gt;if(st>.35&&Math.min(Math.hypot(tt+V,ut-Q),Math.hypot(tt-V,ut-Q))<et*1.08){_--;continue}const[wt,pt,Nt]=T(tt,ut,yt),Ft=Math.min(Math.hypot(tt+.78,ut+.34),Math.hypot(tt-.78,ut+.34)),Vt=st>.45?Math.max(0,1-Ft/.34):0;Vt>.1?l(wt,pt,Nt,.22*Vt+.04,.62*Vt+.22,.92-Vt*.22,.68+e()*.36):l(wt,pt,Nt,.03,.2,.96,.64+e()*.36)}const nt=(_,D)=>{const U=(D-z)/R,k=Math.max(0,-U)*.14,H=_/(x*(1+k)),ot=Math.max(.08,1-H*H-U*U);return j+Math.sqrt(ot)*W+.05},ft=Math.floor(ht*.38),ct=Math.floor(ht*.32),Mt=ht-ft-ct;for(let _=0;_<ft&&r<i;_++){const D=_%2===0?-1:1,U=e()*Math.PI*2,k=et*(.96+(e()-.5)*.08),H=D*V+Math.cos(U)*k,ot=Q+Math.sin(U)*k*1.04,st=nt(H,ot)+.01,[lt,gt,tt]=T(H,ot,st);l(lt,gt,tt,.14,.86,.56,.56+e()*.24)}for(let _=0;_<ct&&r<i;_++){const D=_%2===0?-1:1,U=e()<.78,k=U?-.075:.08,H=U?.08:-.085,ot=(U?.078:.036)*Math.sqrt(e()),st=e()*Math.PI*2,lt=D*V+k+Math.cos(st)*ot,gt=Q+H+Math.sin(st)*ot,tt=nt(lt,gt)+.04,[ut,yt,wt]=T(lt,gt,tt);l(ut,yt,wt,0,.22,1,U?1.05+e()*.45:.65+e()*.25)}for(let _=0;_<Mt&&r<i;_++){const D=e();let U=0,k=0;if(D<.34){const gt=e();U=(e()*2-1)*.09*gt,k=-.36+gt*.08}else if(D<.45)U=(e()-.5)*.02,k=-.36-e()*.08;else{const gt=e()<.5?-1:1,tt=e();U=gt*tt*.23,k=-.44-Math.sin(tt*Math.PI*.88)*.095+Math.pow(tt,2.2)*.065,k+=(e()-.5)*.02}const H=nt(U,k)+.03,[ot,st,lt]=T(U,k,H);l(ot,st,lt,.26,.86,.65,.62+e()*.26)}const At=[[0,.96,.84,.58],[-.56,.88,.72,.5],[.58,.86,.72,.5],[0,1.24,.16,.66],[-.64,1.06,.1,.54],[.64,1.06,.1,.54],[-1.16,.16,.36,.54],[1.16,.16,.36,.54],[-.92,-.68,.28,.5],[.92,-.68,.28,.5],[0,.26,-.78,1.06],[0,-.62,-.48,.86]];for(let _=0;_<Et&&r<i;_++){const D=At[_%At.length],U=e()*Math.PI*2,k=e()*2-1,H=Math.sqrt(Math.max(0,1-k*k)),ot=1+.09*Math.sin(U*3+k*4),st=D[3]*(.86+e()*.18)*ot,lt=D[0]+H*Math.cos(U)*st,gt=D[1]+k*st*.9,tt=D[2]+H*Math.sin(U)*st*.9;if(tt>.62&&Math.hypot(lt/1.05,(gt-z)/.84)<.92){_--;continue}if(tt<-.45&&Math.min(Math.hypot(lt+V,gt-Q),Math.hypot(lt-V,gt-Q))<et*1.15&&e()<.7){_--;continue}const[ut,yt,wt]=T(lt,gt,tt),pt=Math.sin(U*3+k*4)>.48;l(ut,yt,wt,.03,pt?.3:.2,pt?1:.92,.68+e()*.44)}const vt=(_,D)=>{const U=_*(.56+Math.pow(D,1.15)*.62),k=.98+Math.sin(D*Math.PI*.68)*.86,H=.14-D*.34;return[U,k,H]};for(let _=0;_<X&&r<i;_++){const D=_%2===0?-1:1,U=Math.pow(e(),.9),[k,H,ot]=vt(D,U),[st,lt,gt]=vt(D,Math.min(1,U+.02));let tt=st-k,ut=lt-H,yt=gt-ot;const wt=Math.hypot(tt,ut,yt)||1;tt/=wt,ut/=wt,yt/=wt;let pt=-yt,Nt=0,Ft=tt;const Vt=Math.hypot(pt,Nt,Ft);Vt<.01?(pt=0,Nt=1,Ft=0):(pt/=Vt,Nt/=Vt,Ft/=Vt);const F=ut*Ft-yt*Nt,xt=yt*pt-tt*Ft,J=tt*Nt-ut*pt,at=Math.sin(U*6.5*Math.PI*2),St=.27*Math.pow(1-U*.76,.72)*(1+.09*at),mt=e()*Math.PI*2,zt=St*(.93+e()*.09),re=k+(pt*Math.cos(mt)+F*Math.sin(mt))*zt,me=H+(Nt*Math.cos(mt)+xt*Math.sin(mt))*zt,jt=ot+(Ft*Math.cos(mt)+J*Math.sin(mt))*zt,[Pe,Ve,ns]=T(re,me,jt),Ni=at>.5;l(Pe,Ve,ns,.08,.96,Ni?.96:.48,Ni?.96+e()*.42:.72+e()*.36)}for(let _=0;_<Y&&r<i;_++){const D=_%2===0?-1:1,U=e(),k=e()*Math.PI*2,H=1.24,ot=Math.sin(Math.pow(U,.7)*Math.PI)*.44,st=Math.sin(Math.pow(U,.7)*Math.PI)*.16,lt=D<0?.34:.14,gt=D*(1.2+U*H),tt=.44+U*lt-Math.pow(U,2)*.16+Math.cos(k)*ot*.68,ut=.1-U*.18+Math.sin(k)*st,[yt,wt,pt]=T(gt,tt,ut),Nt=Math.sin(k)>.25&&Math.abs(Math.cos(k))<.75&&U>.16&&U<.86;l(yt,wt,pt,Nt?.08:.03,Nt?.95:.22,Nt?.74:.96,Nt?.74+e()*.4:.68+e()*.38)}const Bt=Math.floor(rt*.48),I=rt-Bt;for(let _=0;_<Bt&&r<i;_++){const D=e()*2-1,U=e()*Math.PI*2,k=Math.sqrt(Math.max(0,1-D*D)),H=1+.065*Math.sin(U*5+D*6.5),ot=(.9+e()*.12)*H,st=k*Math.cos(U)*2.04*ot,lt=-.14*Math.cos(st/2.1*Math.PI),gt=D*1.18*ot+lt,tt=k*Math.sin(U)*1.08*ot,[ut,yt,wt]=y(st,gt,tt),pt=Math.sin(U*5+D*6.5)>.55;l(ut,yt,wt,.03,pt?.32:.22,pt?.98:.92,.68+e()*.44)}const $t=[[-1.48,.56,.32,.78],[-1.56,-.02,.38,.74],[-.78,.46,.44,.78],[.05,.42,.48,.84],[.98,.46,.42,.82],[1.62,.18,.26,.84],[-.62,-.46,.42,.76],[.32,-.52,.44,.8],[1.26,-.36,.36,.76],[.12,.28,-.64,.88],[1.18,.16,-.58,.86],[-1.02,.26,-.44,.74]];for(let _=0;_<I&&r<i;_++){const D=$t[_%$t.length],U=e()*Math.PI*2,k=e()*2-1,H=Math.sqrt(Math.max(0,1-k*k)),ot=D[3]*(.86+e()*.18),st=D[0]+H*Math.cos(U)*ot,lt=D[1]+k*ot*.9,gt=D[2]+H*Math.sin(U)*ot*.88,[tt,ut,yt]=y(st,lt,gt);l(tt,ut,yt,.03,.24,.94,.68+e()*.44)}const It=[[2.16,.82,-.06,.56],[2.44,1.06,-.08,.44],[1.92,.98,.1,.38],[2.28,.62,.06,.38]];for(let _=0;_<N&&r<i;_++){const D=It[_%It.length],U=e()*Math.PI*2,k=e()*2-1,H=Math.sqrt(Math.max(0,1-k*k)),ot=D[3]*(.85+e()*.2),st=D[0]+H*Math.cos(U)*ot,lt=D[1]+k*ot,gt=D[2]+H*Math.sin(U)*ot,[tt,ut,yt]=y(st,lt,gt);l(tt,ut,yt,.03,.24,.96,.72+e()*.42)}const Ut=[{p0:[-1.32,-.32,.44],p1:[-1.92,-.82,.56],p2:[-2.36,-1.46,.52],rStart:.42,rEnd:.25},{p0:[-.62,-.52,-.32],p1:[-.88,-1.18,-.24],p2:[-1.18,-1.84,-.18],rStart:.4,rEnd:.25},{p0:[1.08,-.46,.44],p1:[1.26,-1.16,.46],p2:[1.34,-1.86,.4],rStart:.44,rEnd:.26},{p0:[1.62,-.36,-.28],p1:[2.16,-.96,-.32],p2:[2.62,-1.64,-.3],rStart:.44,rEnd:.25}];for(let _=0;_<q&&r<i;_++){const D=Ut[_%Ut.length],U=e(),k=1-U,H=k*k*D.p0[0]+2*k*U*D.p1[0]+U*U*D.p2[0],ot=k*k*D.p0[1]+2*k*U*D.p1[1]+U*U*D.p2[1],st=k*k*D.p0[2]+2*k*U*D.p1[2]+U*U*D.p2[2],lt=(D.rStart*k+D.rEnd*U)*(.86+e()*.16),gt=e()*Math.PI*2,tt=e()*Math.PI,ut=H+Math.sin(tt)*Math.cos(gt)*lt,yt=ot+Math.cos(tt)*lt*.72,wt=st+Math.sin(tt)*Math.sin(gt)*lt,[pt,Nt,Ft]=y(ut,yt,wt),Vt=U>.76;l(pt,Nt,Ft,Vt?.08:.04,Vt?.96:.24,Vt?.82:.94,Vt?.78+e()*.4:.66+e()*.38)}const bt=[[-1.45,1.88,.18,1.38,.64],[-2.58,1.72,.24,.92,.48],[-.18,1.66,.12,1.16,.5],[1.42,1.8,.04,1.18,.56],[2.68,1.62,-.08,.92,.36],[3.42,1.56,-.14,.54,.22]],qt=Math.floor(it*.44),Ct=it-qt;for(let _=0;_<Ct&&r<i;_++){const D=bt[_%bt.length],U=e()*Math.PI*2,k=e()*2-1,H=Math.sqrt(Math.max(0,1-k*k)),ot=.84+e()*.2,st=D[0]+H*Math.cos(U)*D[3]*ot,lt=D[1]+k*D[4]*ot,gt=D[2]+H*Math.sin(U)*D[3]*.54*ot,tt=Math.max(0,k);l(st,lt,gt,.04,.34+tt*.22,.86+tt*.14,.72+e()*.44)}const w=[[-2.35,1.76,.62,.44,1],[-1.22,1.92,.78,.62,-1],[.05,1.68,.66,.44,1],[1.46,1.84,.62,.5,-1]];for(let _=0;_<qt&&r<i;_++)if(e()<.74){const U=w[_%w.length],k=e(),H=k*Math.PI*3.15*U[4],ot=U[3]*(1-k*.74),st=e()<.76?1:-1,lt=U[0]+Math.cos(H)*ot,gt=U[1]+Math.sin(H)*ot*.68,tt=st*U[2]+(e()-.5)*.12;l(lt,gt,tt,.06,.96,.94,.92+e()*.44)}else{const U=e(),k=-3.35+U*7.15,ot=1.38+(Math.sin(U*Math.PI*3.2)*.18+Math.sin(U*Math.PI)*.16)+(e()-.5)*.06,st=.56*Math.sin(U*Math.PI)+(e()-.5)*.18;l(k,ot,st,.06,.96,.9,.88+e()*.42)}return t}const $m=`
  attribute vec3 aTargetPosition;
  attribute vec3 aColorWeight;
  attribute vec3 aTargetColorWeight;
  attribute float aSize;
  attribute float aTargetSize;
  attribute float aPhase;
  attribute float aTargetPhase;
  attribute float aRandom;

  uniform float uTime;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uPixelRatio;
  uniform float uPointScale;
  uniform float uDensityGain;
  uniform float uPulse;
  uniform vec3 uClickPulseOrigin;
  uniform float uClickPulseAge;
  uniform float uClickPulseStrength;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;
  uniform vec3 uColorDeep;
  uniform float uFacingStrength;
  uniform float uLanternFlow;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vTwinkle;
  varying float vRippleBoost;

  // 平滑三次缓动
  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  float easeOutCubic(float t) {
    return 1.0 - pow(1.0 - t, 3.0);
  }

  void main() {
    // 基于粒子随机值产生轻微错峰过渡，让星河重组富有层次
    float stagger = aRandom * 0.24;
    float localMorph = clamp((uMorph - stagger * 0.55) / (1.0 - stagger * 0.55), 0.0, 1.0);
    float m = easeInOutCubic(localMorph);

    vec3 pos = mix(position, aTargetPosition, m);
    vec3 w = mix(aColorWeight, aTargetColorWeight, m);
    float sz = mix(aSize, aTargetSize, m);
    float ph = mix(aPhase, aTargetPhase, m);

    // 形态切换中段的螺旋星河旋涡扭转
    float swirl = sin(m * 3.14159265);
    if (swirl > 0.001) {
      float swirlAngle = swirl * (1.35 + aRandom * 1.1) * (aRandom > 0.5 ? 1.0 : -1.0);
      float c = cos(swirlAngle);
      float s = sin(swirlAngle);
      vec2 xz = vec2(pos.x * c - pos.z * s, pos.x * s + pos.z * c);
      pos.x = xz.x;
      pos.z = xz.y;
      pos.y += swirl * (aRandom - 0.5) * 1.9;
      pos.xz *= (1.0 + swirl * 0.16);
    }

    // 倒计时/切换脉冲呼吸扩张
    if (uPulse > 0.001) {
      vec3 center = vec3(0.0, 5.2, 0.0);
      vec3 dir = pos - center;
      pos += dir * uPulse * (0.14 + aRandom * 0.12);
    }

    // 开场动画：粒子按高度相位从底部星河盘沿螺旋攀升汇聚
    if (uIntro < 0.999) {
      float delay = ph * 0.56 + aRandom * 0.12;
      float p = clamp((uIntro - delay) / 0.34, 0.0, 1.0);
      float ep = easeOutCubic(p);

      // 起点位于底部螺旋星河盘
      float baseAngle = aRandom * 6.2831853 + ph * 9.0 - uTime * 0.45;
      float baseR = 2.0 + sqrt(aRandom) * 12.5;
      vec3 startPos = vec3(
        cos(baseAngle) * baseR,
        -1.3 + sin(baseR * 0.5 + uTime) * 0.25,
        sin(baseAngle) * baseR
      );

      vec3 interp = mix(startPos, pos, ep);
      float riseSpin = (1.0 - ep) * 4.4;
      float cs = cos(riseSpin);
      float sn = sin(riseSpin);
      pos = vec3(
        interp.x * cs - interp.z * sn,
        interp.y,
        interp.x * sn + interp.z * cs
      );
      sz *= mix(0.62, 1.0, ep);
    }

    // 日常微动：轻柔呼吸漂浮 + 底部流苏微风轻摆
    float waveT = uTime * (0.9 + aRandom * 0.7) + aRandom * 6.2831;
    pos.x += sin(waveT) * 0.032;
    pos.y += cos(waveT * 0.85) * 0.038;
    pos.z += sin(waveT * 0.7 + 1.4) * 0.032;

    if (pos.y < 1.8 && pos.y > -1.0) {
      float sway = (1.8 - pos.y) * 0.045;
      pos.x += sin(uTime * 1.9 + pos.z * 1.8) * sway;
      pos.z += cos(uTime * 1.6 + pos.x * 1.8) * sway * 0.7;
    }

    // 点击画布触发的 3D 球面涟漪脉冲（独立平滑高斯环带，保持原有克制变形幅度）
    float rippleBoost = 0.0;
    if (uClickPulseStrength > 0.001) {
      vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
      vec3 diff = worldPos - uClickPulseOrigin;
      float pDist = length(diff);
      float ringRadius = uClickPulseAge * 12.2;
      float delta = pDist - ringRadius;
      float ringEnvelope = exp(-delta * delta * 0.56) * exp(-uClickPulseAge * 1.55) * uClickPulseStrength;

      vec3 pushWorld = pDist > 0.001 ? diff / pDist : vec3(0.0, 1.0, 0.0);
      vec3 pushLocal = vec3(
        dot(modelMatrix[0].xyz, pushWorld),
        dot(modelMatrix[1].xyz, pushWorld),
        dot(modelMatrix[2].xyz, pushWorld)
      );
      pos += pushLocal * ringEnvelope * 0.34;
      rippleBoost = ringEnvelope * 1.48;
    }

    // 宫灯形态专属：零分支余弦谐波自下而上流光扫描（让灯体与螺旋带更具律动生机）
    if (uLanternFlow > 0.01 && uIntro > 0.85) {
      float hNorm = clamp((pos.y - 1.2) / 7.8, 0.0, 1.0);
      float phaseWave = (hNorm - fract(uTime * 0.145)) * 6.2831853;
      float primaryWave = pow(0.5 + 0.5 * cos(phaseWave), 8.0);
      float echoWave = pow(0.5 + 0.5 * cos(phaseWave + 3.14159265), 10.0) * 0.55;
      float sweepBoost = (primaryWave + echoWave) * smoothstep(0.85, 1.0, uIntro) * uLanternFlow;
      rippleBoost += sweepBoost * (0.26 + 0.54 * smoothstep(0.35, 0.85, w.z));
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mvPosition;
    gl_Position = clip;

    // 合成主题颜色（支持国风主题丝滑换肤）
    float sumW = max(w.x + w.y + w.z, 0.001);
    vec3 wn = w / sumW;
    vec3 baseCol = uColorPrimary * wn.x + uColorSecondary * wn.y + uColorHighlight * wn.z;
    // 叠加少量深色层次避免大面积过曝发白
    baseCol = mix(uColorDeep, baseCol, 0.82 + 0.18 * aRandom);

    // 3D 前背面朝向明暗衰减（零额外矩阵乘法：正面更璀璨锐利、背面自然压暗增强立体纵深）
    vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * pos.y, 1.0);
    float facing = clamp((axisClip.w - clip.w) / max(length(pos.xz), 0.12), -1.0, 1.0);
    float facingShade = mix(1.0, 0.56 + 0.52 * smoothstep(-0.65, 0.65, facing), uFacingStrength);

    // 大气透视深度微调：远端粒子略暗并微融深中国红夜幕，近端更清透
    float depthNorm = clamp((clip.w - 11.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.08, 0.78, depthNorm);
    float luma = dot(baseCol, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.8 + vec3(0.14, 0.018, 0.022);
    baseCol = mix(baseCol, atmoTint, depthNorm * 0.16) * facingShade * depthAtten;

    float twinkle = 0.72 + 0.28 * sin(uTime * (2.2 + aRandom * 3.4) + aRandom * 40.0);
    vColor = baseCol * (0.9 + 0.28 * wn.z);
    vAlpha = clamp((0.32 + 0.22 * twinkle) * (0.78 + 0.36 * wn.z) * uDensityGain, 0.12, 0.9);
    vHighlight = wn.z;
    vTwinkle = twinkle;
    vRippleBoost = rippleBoost;

    float dist = max(-mvPosition.z, 1.5);
    float rippleScale = rippleBoost > 0.01 ? (1.0 + min(0.55, rippleBoost * 0.30)) : 1.0;
    float pointSize = sz * rippleScale * uPointScale * uPixelRatio * (26.0 / dist);
    gl_PointSize = clamp(pointSize, 1.0, 36.0);
  }
`,Qm=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vTwinkle;
  varying float vRippleBoost;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // 中心锐利星点 + 克制的柔和散景光晕，避免高密区域过曝发白
    float core = exp(-d * d * 34.0);
    float glow = pow(max(0.0, 1.0 - d * 2.0), 2.5) * 0.44;

    // 高光粒子附带精致十字星芒
    float star = 0.0;
    if (vHighlight > 0.5) {
      float ax = exp(-abs(uv.y) * 32.0) * exp(-abs(uv.x) * 5.2);
      float ay = exp(-abs(uv.x) * 32.0) * exp(-abs(uv.y) * 5.2);
      star = (ax + ay) * (vHighlight - 0.45) * 0.62 * vTwinkle;
    }

    float intensity = core * 0.85 + glow + star;
    vec3 col = vColor * (0.76 + core * 0.65) + vec3(1.0, 0.96, 0.88) * (core * 0.16 * vHighlight);
    if (vRippleBoost > 0.01) {
      col += (vec3(1.0, 0.94, 0.8) * 0.35 + vColor * 0.72) * (core + glow) * vRippleBoost;
    }
    float alpha = clamp(intensity * (vAlpha + vRippleBoost * 0.35), 0.0, 0.98);

    gl_FragColor = vec4(col, alpha);
  }
`;class Jm{constructor(t,e){P(this,"points");P(this,"count");P(this,"geometry");P(this,"material");P(this,"shapes");P(this,"currentShape","lantern");P(this,"morphProgress",1);P(this,"morphDuration",1.45);P(this,"isMorphing",!1);P(this,"introProgress",0);P(this,"introDuration",3.2);P(this,"pulseValue",0);P(this,"clickPulseAge",99);P(this,"clickPulseStrength",0);P(this,"digitCache",new Map);this.count=t,this.shapes={lantern:Ym(t),year2027:Km(t),goat:jm(t),nebula:Zm(t)},this.geometry=new xe;const n=this.shapes.lantern,s=new Float32Array(t),a=He(998877);for(let o=0;o<t;o++)s[o]=a();this.geometry.setAttribute("position",new Ot(new Float32Array(n.positions),3)),this.geometry.setAttribute("aTargetPosition",new Ot(new Float32Array(n.positions),3)),this.geometry.setAttribute("aColorWeight",new Ot(new Float32Array(n.colorWeights),3)),this.geometry.setAttribute("aTargetColorWeight",new Ot(new Float32Array(n.colorWeights),3)),this.geometry.setAttribute("aSize",new Ot(new Float32Array(n.sizes),1)),this.geometry.setAttribute("aTargetSize",new Ot(new Float32Array(n.sizes),1)),this.geometry.setAttribute("aPhase",new Ot(new Float32Array(n.phases),1)),this.geometry.setAttribute("aTargetPhase",new Ot(new Float32Array(n.phases),1)),this.geometry.setAttribute("aRandom",new Ot(s,1)),this.material=new he({vertexShader:$m,fragmentShader:Qm,transparent:!0,depthWrite:!1,blending:xn,uniforms:{uTime:{value:0},uMorph:{value:1},uIntro:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uPointScale:{value:2.08},uDensityGain:{value:Math.min(1.38,Math.pow(6e4/Math.max(t,1e4),.55))},uPulse:{value:0},uClickPulseOrigin:{value:new G(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep},uFacingStrength:{value:.92},uLanternFlow:{value:1}}}),this.points=new jn(this.geometry,this.material),this.points.frustumCulled=!1}getCurrentShape(){return this.currentShape}commitCurrentStateAsSource(){const t=this.morphProgress,e=this.geometry.getAttribute("position"),n=this.geometry.getAttribute("aTargetPosition"),s=this.geometry.getAttribute("aColorWeight"),a=this.geometry.getAttribute("aTargetColorWeight"),o=this.geometry.getAttribute("aSize"),r=this.geometry.getAttribute("aTargetSize"),l=this.geometry.getAttribute("aPhase"),c=this.geometry.getAttribute("aTargetPhase"),h=e.array,u=n.array,d=s.array,p=a.array,g=o.array,v=r.array,m=l.array,f=c.array;if(t>=.999)h.set(u),d.set(p),g.set(v),m.set(f);else{const T=1-t;for(let S=0;S<h.length;S++)h[S]=h[S]*T+u[S]*t,d[S]=d[S]*T+p[S]*t;for(let S=0;S<g.length;S++)g[S]=g[S]*T+v[S]*t,m[S]=m[S]*T+f[S]*t}e.needsUpdate=!0,s.needsUpdate=!0,o.needsUpdate=!0,l.needsUpdate=!0}applyTargetBuffer(t,e,n=0){this.commitCurrentStateAsSource();const s=this.geometry.getAttribute("aTargetPosition"),a=this.geometry.getAttribute("aTargetColorWeight"),o=this.geometry.getAttribute("aTargetSize"),r=this.geometry.getAttribute("aTargetPhase");s.array.set(t.positions),a.array.set(t.colorWeights),o.array.set(t.sizes),r.array.set(t.phases),s.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0,r.needsUpdate=!0,this.morphProgress=0,this.morphDuration=e,this.isMorphing=!0,this.material.uniforms.uMorph.value=0,n>0&&(this.pulseValue=Math.max(this.pulseValue,n))}setShape(t,e=1.45){this.currentShape=t,this.applyTargetBuffer(this.shapes[t],e)}morphToCountdownDigit(t){let e=this.digitCache.get(t);e||(e=this.buildCountdownDigitBuffer(t),this.digitCache.set(t,e)),this.applyTargetBuffer(e,.56,.85)}buildCountdownDigitBuffer(t){const e=Ii(this.count),n=He(t.charCodeAt(0)*1337),s=Ks(t,{fontFamily:'"Noto Serif SC", "Georgia", serif',fontWeight:"700",canvasWidth:512,canvasHeight:512,sampleStep:2,alphaThreshold:80}),a=s.filter(h=>h.isEdge),o=s.filter(h=>!h.isEdge),r=Math.floor(this.count*.72),l=9.2,c=5.3;for(let h=0;h<this.count;h++){const u=h*3;if(h<r&&s.length>0){const d=a.length>0&&n()<.42,p=d?a:o.length>0?o:s,g=p[Math.floor(n()*p.length)];e.positions[u]=g.x*l+(n()-.5)*.08,e.positions[u+1]=c+g.y*l+(n()-.5)*.08,e.positions[u+2]=(n()-.5)*(d?.55:1.1),e.colorWeights[u]=d?.1:.65,e.colorWeights[u+1]=d?.92:.72,e.colorWeights[u+2]=d?.98:.45,e.sizes[h]=d?1.35+n()*.8:.88+n()*.65,e.phases[h]=n()}else{const d=n()*Math.PI*2,p=5.8+(n()-.5)*1.4;e.positions[u]=Math.cos(d)*p,e.positions[u+1]=c+Math.sin(d)*p,e.positions[u+2]=(n()-.5)*2.5,e.colorWeights[u]=.35,e.colorWeights[u+1]=.85,e.colorWeights[u+2]=.55,e.sizes[h]=.7+n()*.7,e.phases[h]=d/(Math.PI*2)}}return e}replayIntro(){this.currentShape!=="lantern"&&this.setShape("lantern",.25),this.introProgress=0,this.material.uniforms.uIntro.value=0}isIntroPlaying(){return this.introProgress<.999}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e){this.material.uniforms.uTime.value=e,this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.introProgress<1&&(this.introProgress=Math.min(1,this.introProgress+t/this.introDuration),this.material.uniforms.uIntro.value=this.introProgress),this.isMorphing&&(this.morphProgress=Math.min(1,this.morphProgress+t/this.morphDuration),this.material.uniforms.uMorph.value=this.morphProgress,this.morphProgress>=1&&(this.isMorphing=!1)),this.pulseValue>.001&&(this.pulseValue=Math.max(0,this.pulseValue-t*1.85),this.material.uniforms.uPulse.value=this.pulseValue);const n=this.currentShape==="lantern"?.92:this.currentShape==="goat"?.78:this.currentShape==="nebula"?.42:.14,s=this.material.uniforms.uFacingStrength.value;this.material.uniforms.uFacingStrength.value=s+(n-s)*Math.min(1,t*3.5);const a=this.currentShape==="lantern"?1:0,o=this.material.uniforms.uLanternFlow.value;this.material.uniforms.uLanternFlow.value=o+(a-o)*Math.min(1,t*3.2)}dispose(){this.geometry.dispose(),this.material.dispose()}}function mi(i){return 440*Math.pow(2,(i-69)/12)}const t0="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA",el=["pointerdown","mousedown","touchstart","touchend","click","keydown"],e0={0:0,"5,":67,"6,":69,"7,":71,1:72,2:74,3:76,4:77,5:79,6:81,7:83,"1'":84,"2'":86,"3'":88,"4'":89,"5'":91,"6'":93,"7'":95,"1''":96},n0={C:{bass:48,notes:[60,64,67],guitarVoicing:[48,52,55,60,64,67]},"C/G":{bass:43,notes:[60,64,67],guitarVoicing:[43,48,52,55,60,64]},Dm:{bass:50,notes:[62,65,69],guitarVoicing:[50,57,62,65,69,62]},Em:{bass:52,notes:[59,64,67],guitarVoicing:[40,47,52,55,59,64]},F:{bass:41,notes:[57,60,65],guitarVoicing:[41,48,53,57,60,65]},G:{bass:43,notes:[59,62,67],guitarVoicing:[43,47,50,55,59,62]},G7:{bass:43,notes:[59,62,65,67],guitarVoicing:[43,47,50,53,59,65]},Am:{bass:45,notes:[57,60,64],guitarVoicing:[45,52,57,60,64,60]}},i0={waltz3:[{stringIdx:0,vel:1},{stringIdx:2,vel:.72},{stringIdx:3,vel:.84},{stringIdx:4,vel:.92},{stringIdx:3,vel:.78},{stringIdx:2,vel:.7}],ballad4:[{stringIdx:0,vel:1},{stringIdx:2,vel:.74},{stringIdx:3,vel:.86},{stringIdx:2,vel:.7},{stringIdx:4,vel:.94},{stringIdx:2,vel:.74},{stringIdx:3,vel:.84},{stringIdx:2,vel:.68}],festive4:[{stringIdx:0,vel:1},{stringIdx:3,vel:.78},{stringIdx:4,vel:.92},{stringIdx:2,vel:.74},{stringIdx:1,vel:.86},{stringIdx:3,vel:.82},{stringIdx:4,vel:.9},{stringIdx:2,vel:.72}],pop4:[{stringIdx:0,vel:1},{stringIdx:1,vel:.78},{stringIdx:2,vel:.84},{stringIdx:3,vel:.92},{stringIdx:4,vel:.96},{stringIdx:3,vel:.82},{stringIdx:2,vel:.78},{stringIdx:1,vel:.72}]};function s0(i,t){const e=i.sampleRate||44100,s=Math.floor(e*2.05),a=mi(t),o=e/a,r=Math.max(2,Math.floor(o)),l=o-r,c=i.createBuffer(1,s,e),h=c.getChannelData(0);let u=t*2654435761+17>>>0;const d=()=>(u=u*1664525+1013904223>>>0,u/4294967296*2-1),p=new Float32Array(r+2);let g=0;for(let x=0;x<r;x++){const R=d();g=g*.42+R*.58,p[x]=g}const v=Math.max(1,Math.floor(r*.24)),m=new Float32Array(r);let f=0;for(let x=0;x<r;x++){const R=p[x]-p[(x+v)%r]*.72;m[x]=R,f+=R}const T=f/r;let S=1e-4;for(let x=0;x<r;x++)m[x]-=T,S=Math.max(S,Math.abs(m[x]));for(let x=0;x<r;x++)p[x]=m[x]/S;p[r]=p[0];const L=.9962-Math.max(0,Math.min(1,(t-40)/30))*.0022,A=.56;let b=0,C=p[r-1],y=0;for(let x=0;x<s;x++){const R=(b+1)%r,W=p[b],z=p[R],j=W+(z-W)*l,V=(j*A+C*(1-A))*L;C=j,p[b]=V,b=R;const Q=x<90?x/90:1;y=y*.92+V*.08,h[x]=(V*.86+y*.32)*Q}return c}function Zi(i){return i.map(t=>({midi:e0[t[0]]??0,beats:t[1],chord:t[2],chordBeats:t[3]}))}const Wi=[{id:"xin-nian-hao",name:"🧧 新年好",bpm:97,transpose:0,guitarArp:"waltz3",notes:Zi([["1",.5,"C",3],["1",.5],["1",1],["5,",1],["3",.5,"C/G",3],["3",.5],["3",1],["1",1],["1",.5,"C",3],["3",.5],["5",1],["5",1],["4",.5,"G7",3],["3",.5],["2",1.75],["0",.25],["2",.5,"G7",3],["3",.5],["4",1],["4",1],["3",.5,"C",3],["2",.5],["3",1],["1",1],["1",.5,"C",1],["3",.5],["2",1,"G",2],["5,",1],["7,",.5,"G7",1],["2",.5],["1",2,"C",2.5],["0",1]])},{id:"zhu-fu-ni",name:"✨ 祝福你",bpm:104,transpose:-3,guitarArp:"ballad4",notes:Zi([["1'",1.5,"C",4],["6",.5],["5",.5],["0",1.5],["3",.5,"C",4],["5",.5],["6",.5],["1'",.5],["5",1.5],["0",.5],["5",.5,"F",4],["5",1],["6",.5],["1",1],["3",1],["2",3,"G",4],["0",1],["5",1.5,"G",4],["3",.5],["2",.5],["0",1.5],["6,",.5,"Am",2],["1",.5],["2",.5],["3",.5],["2",1.5,"G",2],["0",.5],["2",.5,"Dm",2],["2",1],["3",.5],["5",1,"G7",2],["6",1],["1",3,"C",4],["0",1],["1'",1.5,"C",4],["6",.5],["5",.5],["0",1.5],["3",.5,"C",4],["5",.5],["6",.5],["1'",.5],["5",1.5],["0",.5],["5",.5,"F",4],["5",1],["6",.5],["1",1],["3",1],["2",3,"G",4],["0",1],["5",1.5,"G",4],["3",.5],["2",.5],["0",1.5],["6,",.5,"Am",2],["1",.5],["2",.5],["3",.5],["2",1.5,"G",2],["0",.5],["2",.5,"Dm",2],["2",1],["3",.5],["5",1,"G7",2],["6",1],["1'",3,"C",4],["0",1]])},{id:"cai-shen-dao",name:"💰 财神到",bpm:117,transpose:-5,guitarArp:"festive4",notes:Zi([["3",.5,"C",2],["5",.5],["1'",1],["3",.5,"C/G",2],["5",.5],["1'",1],["3'",.5,"C",1.5],["2'",.5],["1'",.5],["6",.5,"F",2.2],["4",1.5],["0",.5],["2",.5,"G7",2],["4",.5],["7",1],["2",.5,"G",2],["4",.5],["7",1],["2'",.5,"G7",1.5],["1'",.5],["6",.5],["5",.5,"C",2.2],["3",1.5],["0",.5],["3",.5,"C",2],["5",.5],["1'",1],["3",.5,"C/G",2],["5",.5],["1'",1],["3'",.5,"C",1.5],["2'",.5],["1'",.5],["1'",.5,"F",2.2],["6",1.5],["0",.5],["2'",.5,"G7",3.5],["1'",.5],["7",.5],["7",.5],["6",.5],["5",1],["0",.5],["4",.5,"G7",1.5],["3",.5],["2",.5],["1",2,"C",2.3],["0",.5]])},{id:"gong-xi-fa-cai",name:"🏮 恭喜发财",bpm:112,transpose:0,guitarArp:"pop4",notes:Zi([["6",1,"Am",4],["5",1],["6",1],["5",.5],["3",.5],["0",4,"Am",4],["6",1,"Em",2],["5",1],["6",1,"Am",2],["5",.5],["6",.5],["0",3.5,"Am",3.5],["3",.5,"C",2],["2",.5],["3",.5],["2",.5],["1",.5,"Am",2],["6,",1],["0",.5],["3",.5,"C",2],["2",.5],["3",.5],["2",.5],["1",.5,"G",2],["2",1],["0",.5],["0",1,"F",2],["1",.5],["2",.5],["3",1,"G",2],["5",1],["6",3,"Am",4],["0",1]])}],nl={id:"chun-jie-xu-qu",name:"🎆 春节序曲",bpm:105,transpose:-7,percussion:!0,notes:Zi([["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",.5],["5",.5],["3",.5,"Am",1],["6",.5],["5",.75,"G",2],["6",.25],["5",.5],["6",.5],["5",.75,"G",2],["6",.25],["5",.5],["6",.5],["5",.25,"G",2],["7",.25],["6",.5],["5",.25],["7",.25],["6",.5],["5",.25,"G7",2],["7",.25],["6",.5],["5",.25],["7",.25],["6",.5],["5",.25,"G",2],["6",.25],["7",.25],["6",.25],["5",.25],["6",.25],["7",.25],["6",.25],["5'",.25,"G7",2],["6'",.25],["7'",.25],["6'",.25],["5'",.25],["6'",.25],["7'",.25],["6'",.25],["5'",1,"G",4],["5'",1],["5'",2],["5",.5,"C",2],["5",.25],["6",.25],["5",.5],["5",.25],["6",.25],["1'",.5,"C",2],["1'",.25],["6",.25],["1'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["3'",.5],["3'",.25],["2'",.25],["3'",.5,"Am",2],["3'",.25],["2'",.25],["1'",.5],["1'",.25],["6",.25],["5",.5,"C",2],["5",.25],["6",.25],["5",.5],["5",.25],["6",.25],["1'",.5,"C",2],["1'",.25],["6",.25],["1'",.5],["1'",.25],["2'",.25],["3'",.5,"G",2],["3'",.25],["2'",.25],["3'",.5],["3'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["4'",.5,"F",2],["4'",.5],["5'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["4'",.5,"F",2],["4'",.5],["5'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",.5],["5",.25],["6",.25],["1''",2,"C",4],["1''",2],["1''",.75,"F",2],["6'",.25],["1''",.5],["6'",.5],["5'",.5,"C",2],["1''",.5],["6'",.5],["5'",.5],["3'",.5,"G",2],["5'",.5],["2'",.5],["3'",.5],["5'",.5,"G7",2],["6'",.5],["3'",.5],["3'",.25],["2'",.25],["1'",1,"C",2],["3'",.5],["3'",.25],["2'",.25],["1'",3,"C",4],["0",1]])};class a0{constructor(){P(this,"ctx",null);P(this,"masterGain",null);P(this,"bgmBusGain",null);P(this,"melodyGain",null);P(this,"accompGain",null);P(this,"guitarBusGain",null);P(this,"percBusGain",null);P(this,"sfxGain",null);P(this,"noiseBuffer",null);P(this,"guitarBufferCache",new Map);P(this,"duckRestoreTimer",0);P(this,"trackNotifyTimer",0);P(this,"enabled",!0);P(this,"unlocked",!1);P(this,"primed",!1);P(this,"pageHidden",typeof document<"u"?document.hidden:!1);P(this,"unlockListenersBound",!1);P(this,"trackIndex",0);P(this,"fireworksMode",!1);P(this,"pausedForCountdown",!1);P(this,"stepIndex",0);P(this,"nextNoteTime",0);P(this,"schedulerTimer",0);P(this,"lastSparkMs",0);P(this,"activeBgmNotes",[]);P(this,"lastHighestMidi",72);P(this,"onUnlockCallback");P(this,"onTrackChangeCallback");P(this,"handleWeChatUnlock",()=>{this.enabled&&this.unlock(!0)});P(this,"handleUserUnlock",t=>{if(!this.enabled)return;const e=t.target;e&&e.closest("#btn-sound")||this.unlock(!0)});P(this,"handleVisibilityChange",()=>{this.pageHidden=document.hidden,this.ctx&&(this.pageHidden?(this.stopBgmLoop(),this.ctx.state==="running"&&this.ctx.suspend()):this.enabled&&this.unlock(!1))});this.configureAudioSession(),this.bindUnlockListeners(),document.addEventListener("visibilitychange",this.handleVisibilityChange)}setOnUnlock(t){this.onUnlockCallback=t}setOnTrackChange(t){this.onTrackChangeCallback=t}isEnabled(){return this.enabled}isUnlocked(){return this.unlocked}getTrackCount(){return Wi.length}getCurrentTrack(){return this.fireworksMode?nl:Wi[this.trackIndex]}enterFireworksCountdown(){this.pausedForCountdown=!0,this.fireworksMode=!1,window.clearTimeout(this.trackNotifyTimer),this.stopBgmLoop()}enterFireworksShow(){this.pausedForCountdown=!1,this.fireworksMode=!0,this.stepIndex=0,this.activeBgmNotes.length=0,window.clearTimeout(this.trackNotifyTimer),this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.05),this.enabled&&!this.pageHidden&&(this.startBgmLoop(),this.unlock(!1),this.onTrackChangeCallback?.(nl.name,"fireworks"))}exitFireworksShow(){const t=this.fireworksMode||this.pausedForCountdown;this.pausedForCountdown=!1,this.fireworksMode=!1,window.clearTimeout(this.trackNotifyTimer),t&&(this.stepIndex=0,this.activeBgmNotes.length=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.08),this.enabled&&!this.pageHidden&&(this.startBgmLoop(),this.onTrackChangeCallback?.(this.getCurrentTrack().name,"auto")))}markSceneReady(){!this.enabled||this.pageHidden||this.unlock(!1)}setEnabled(t){this.enabled=t,t?(this.bindUnlockListeners(),this.unlock(!0)):(this.ctx&&this.masterGain&&this.masterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.04),this.stopBgmLoop())}toggle(){return this.setEnabled(!this.enabled),this.enabled}nextTrack(){return this.fireworksMode=!1,this.pausedForCountdown=!1,this.trackIndex=(this.trackIndex+1)%Wi.length,this.stepIndex=0,this.activeBgmNotes.length=0,window.clearTimeout(this.trackNotifyTimer),this.enabled=!0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.06),this.unlock(!0),this.getCurrentTrack()}configureAudioSession(){const t=navigator;try{t.audioSession&&(t.audioSession.type="playback")}catch{}}bindUnlockListeners(){if(this.unlockListenersBound)return;this.unlockListenersBound=!0;for(const e of el)window.addEventListener(e,this.handleUserUnlock,{capture:!0,passive:!0});const t=window.WeixinJSBridge;typeof t?.invoke=="function"?t.invoke("getNetworkType",{},this.handleWeChatUnlock):document.addEventListener("WeixinJSBridgeReady",this.handleWeChatUnlock,{once:!0})}unbindUnlockListeners(){if(this.unlockListenersBound){this.unlockListenersBound=!1;for(const t of el)window.removeEventListener(t,this.handleUserUnlock,{capture:!0});document.removeEventListener("WeixinJSBridgeReady",this.handleWeChatUnlock)}}primeAudioPipeline(t,e){if(!this.primed){this.primed=!0;try{const n=t.createBuffer(1,1,22050),s=t.createBufferSource();s.buffer=n,s.connect(t.destination),s.start(0)}catch{}if(e&&/iPad|iPhone|iPod/i.test(navigator.userAgent))try{const n=new Audio(t0);n.setAttribute("playsinline","true"),n.play().catch(()=>{})}catch{}}}async unlock(t){if(!this.enabled||this.pageHidden)return!1;const e=this.ensureContext();if(!e)return!1;if(this.primeAudioPipeline(e,t),e.state==="suspended")try{await e.resume()}catch{}return e.state==="running"&&this.enabled&&!this.pageHidden?(this.onContextRunning(),!0):!1}onContextRunning(){if(!this.ctx||!this.enabled||this.pageHidden)return;this.masterGain&&this.masterGain.gain.setTargetAtTime(.92,this.ctx.currentTime,.04);const t=!this.unlocked;this.unlocked=!0,this.unbindUnlockListeners(),this.startBgmLoop(),t&&this.onUnlockCallback?.(this.getCurrentTrack().name)}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e,e.addEventListener("statechange",()=>{e.state==="running"&&this.enabled&&!this.pageHidden&&this.onContextRunning()}),this.masterGain=e.createGain(),this.masterGain.gain.value=this.enabled?.92:1e-4,this.masterGain.connect(e.destination),this.bgmBusGain=e.createGain(),this.bgmBusGain.gain.value=1,this.bgmBusGain.connect(this.masterGain),this.melodyGain=e.createGain(),this.melodyGain.gain.value=.65,this.melodyGain.connect(this.bgmBusGain),this.accompGain=e.createGain(),this.accompGain.gain.value=1,this.accompGain.connect(this.bgmBusGain);const n=e.createBiquadFilter();n.type="highpass",n.frequency.value=165;const s=e.createBiquadFilter();s.type="lowpass",s.frequency.value=3900,this.guitarBusGain=e.createGain(),this.guitarBusGain.gain.value=.44,this.guitarBusGain.connect(n),n.connect(s),s.connect(this.bgmBusGain),this.percBusGain=e.createGain(),this.percBusGain.gain.value=.72,this.percBusGain.connect(this.bgmBusGain);const a=e.createDynamicsCompressor();a.threshold.value=-10,a.knee.value=16,a.ratio.value=4,a.attack.value=.003,a.release.value=.18,a.connect(this.masterGain),this.sfxGain=e.createGain(),this.sfxGain.gain.value=.92,this.sfxGain.connect(a);const o=Math.floor((e.sampleRate||44100)*1.8),r=e.createBuffer(1,o,e.sampleRate||44100),l=r.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=r}return this.ctx}startBgmLoop(){if(!this.enabled||this.pageHidden||this.pausedForCountdown||!this.ctx||this.ctx.state!=="running"||this.schedulerTimer)return;this.nextNoteTime=Math.max(this.nextNoteTime,this.ctx.currentTime+.05);const t=()=>{if(!this.enabled||this.pageHidden||this.pausedForCountdown||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime,n=.24;for(this.nextNoteTime<e-.5&&(this.nextNoteTime=e+.05),this.activeBgmNotes.length>0&&(this.activeBgmNotes=this.activeBgmNotes.filter(s=>s.end>=e-.1));this.nextNoteTime<e+n;){const s=this.getCurrentTrack(),a=s.notes[this.stepIndex%s.notes.length],o=60/s.bpm,r=o*a.beats,l=this.nextNoteTime;if(a.chord){const c=n0[a.chord],h=a.chordBeats??2,u=o*h,d=c.bass+s.transpose,p=c.notes.map(f=>f+s.transpose);this.playBassNote(mi(d),l,u);const g=s.percussion?1.15:s.guitarArp?.75:1;this.playChordPad(p,l,u,g);const v=l+Math.max(.28,Math.min(u*.92,1.55))+.08,m=l+Math.max(.32,Math.min(u*.94,1.95))+.1;this.activeBgmNotes.push({midi:d,start:l,end:v});for(const f of p)this.activeBgmNotes.push({midi:f,start:l,end:m});if(s.percussion){const T=Math.max(2,Math.round(h/.5)),S=h>=4;for(let M=0;M<T;M++){const L=l+M*.5*o,A=M%4;A===0?(this.playTangguDrum(L,S&&M===0?1:.88),S&&M===0&&this.playSmallCymbal(L,.72)):A===1?this.playWoodblock(L,.45):A===2?(this.playTangguDrum(L,.52),this.playSmallCymbal(L,.62)):this.playWoodblock(L,.62)}}else if(s.guitarArp){const f=i0[s.guitarArp],T=.5,S=Math.max(1,Math.round(h/T)),M=l+u;for(let L=0;L<S;L++){const A=f[L%f.length];let C=c.guitarVoicing[A.stringIdx%c.guitarVoicing.length]+s.transpose;for(;C<43;)C+=12;for(;C>69;)C-=12;const y=L===0?0:(L%3-1)*.003,x=l+L*T*o+y,R=Math.max(.24,M-x+.14),W=Math.min(1.55,Math.max(.42,R));this.playFolkGuitarPluck(C,x,W,A.vel,A.stringIdx),this.activeBgmNotes.push({midi:C,start:x,end:x+W+.12})}}}if(a.midi>0){const c=a.midi+s.transpose;this.playClearMelodyNote(mi(c),l,r);const h=l+Math.max(.11,r*.86)+.03;this.activeBgmNotes.push({midi:c,start:l,end:h})}if(this.nextNoteTime+=r,this.stepIndex+=1,this.stepIndex>=s.notes.length&&(this.stepIndex=0,!this.fireworksMode)){this.trackIndex=(this.trackIndex+1)%Wi.length;const c=Wi[this.trackIndex].name,h=Math.max(0,(this.nextNoteTime-this.ctx.currentTime)*1e3);window.clearTimeout(this.trackNotifyTimer),this.trackNotifyTimer=window.setTimeout(()=>{!this.fireworksMode&&this.enabled&&this.onTrackChangeCallback?.(c,"auto")},h)}}};t(),this.schedulerTimer=window.setInterval(t,55)}stopBgmLoop(){this.schedulerTimer&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=0),this.activeBgmNotes.length=0}playClearMelodyNote(t,e,n){if(!this.ctx||!this.melodyGain)return;const s=this.ctx,a=Math.max(.11,n*.86),o=e+a+.03,r=s.createOscillator();r.type="triangle",r.frequency.setValueAtTime(t,e);const l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(t,e);const c=s.createGain();c.gain.value=.42;const h=s.createGain();h.gain.value=.58;const u=s.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(3400,e),u.frequency.exponentialRampToValueAtTime(1600,e+a);const d=s.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.4,e+.006),d.gain.setValueAtTime(.29,e+Math.min(.06,a*.35)),d.gain.linearRampToValueAtTime(.18,e+a*.85),d.gain.exponentialRampToValueAtTime(1e-4,o),r.connect(c),l.connect(h),c.connect(u),h.connect(u),u.connect(d),d.connect(this.melodyGain),r.start(e),l.start(e),r.stop(o+.01),l.stop(o+.01)}playBassNote(t,e,n){if(!this.ctx||!this.accompGain)return;const s=this.ctx,a=Math.max(.28,Math.min(n*.92,1.55)),o=e+a+.08,r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(t,e);const l=s.createOscillator();l.type="triangle",l.frequency.setValueAtTime(t,e);const c=s.createGain();c.gain.value=.18;const h=s.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(420,e);const u=s.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(.24,e+.018),u.gain.exponentialRampToValueAtTime(.11,e+a*.65),u.gain.exponentialRampToValueAtTime(1e-4,o),r.connect(h),l.connect(c),c.connect(h),h.connect(u),u.connect(this.accompGain),r.start(e),l.start(e),r.stop(o+.02),l.stop(o+.02)}playChordPad(t,e,n,s=1){if(!this.ctx||!this.accompGain)return;const a=this.ctx,o=Math.max(.32,Math.min(n*.94,1.95)),r=e+o+.1,l=a.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(980,e);const c=a.createGain(),h=.095*s/Math.sqrt(t.length);c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(h,e+.038),c.gain.setValueAtTime(h*.78,e+o*.7),c.gain.exponentialRampToValueAtTime(1e-4,r),l.connect(c),c.connect(this.accompGain);for(const u of t){const d=a.createOscillator();d.type="sine",d.frequency.setValueAtTime(mi(u),e),d.connect(l),d.start(e),d.stop(r+.02)}}playFolkGuitarPluck(t,e,n,s,a){if(!this.ctx||!this.guitarBusGain)return;const o=this.ctx;let r=this.guitarBufferCache.get(t);r||(r=s0(o,t),this.guitarBufferCache.set(t,r));const l=o.createBufferSource();l.buffer=r;const c=o.createGain(),h=.56*s,u=e+n+.12;if(c.gain.setValueAtTime(h,e),c.gain.setValueAtTime(h*.72,e+n*.68),c.gain.exponentialRampToValueAtTime(1e-4,u),typeof o.createStereoPanner=="function"){const d=o.createStereoPanner();d.pan.setValueAtTime(-.18+a/5*.36,e),l.connect(c),c.connect(d),d.connect(this.guitarBusGain)}else l.connect(c),c.connect(this.guitarBusGain);l.start(e),l.stop(u+.02)}playTangguDrum(t,e){if(!this.ctx||!this.percBusGain)return;const n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(142,t),s.frequency.exponentialRampToValueAtTime(68,t+.095);const a=n.createGain();if(a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.32*e,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+.24),s.connect(a),a.connect(this.percBusGain),s.start(t),s.stop(t+.26),this.noiseBuffer){const o=n.createBufferSource();o.buffer=this.noiseBuffer;const r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,t);const l=n.createGain();l.gain.setValueAtTime(.11*e,t),l.gain.exponentialRampToValueAtTime(1e-4,t+.045),o.connect(r),r.connect(l),l.connect(this.percBusGain),o.start(t),o.stop(t+.055)}}playWoodblock(t,e){if(!this.ctx||!this.percBusGain)return;const n=this.ctx,s=n.createOscillator();s.type="triangle",s.frequency.setValueAtTime(980,t),s.frequency.exponentialRampToValueAtTime(760,t+.035);const a=n.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1150,t),a.Q.value=4.5;const o=n.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.16*e,t+.003),o.gain.exponentialRampToValueAtTime(1e-4,t+.055),s.connect(a),a.connect(o),o.connect(this.percBusGain),s.start(t),s.stop(t+.065)}playSmallCymbal(t,e){if(!this.ctx||!this.percBusGain||!this.noiseBuffer)return;const n=this.ctx,s=n.createBufferSource();s.buffer=this.noiseBuffer;const a=n.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(4400,t);const o=n.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(6200,t),o.Q.value=1.4;const r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.12*e,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.14),s.connect(a),a.connect(o),o.connect(r),r.connect(this.percBusGain),s.start(t),s.stop(t+.16)}playSpark(t=0){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const e=performance.now();if(e-this.lastSparkMs<75)return;this.lastSparkMs=e;const n=this.ctx.currentTime;let s=-1;for(const o of this.activeBgmNotes)o.start<=n+.02&&o.end>=n&&o.midi>s&&(s=o.midi);if(s>0)this.lastHighestMidi=s;else{const o=this.getCurrentTrack();s=this.lastHighestMidi>0?this.lastHighestMidi:72+o.transpose}const a=mi(s+12);this.playBellNote(a,.28,.1,0,t)}playBellNote(t,e=.28,n=.1,s=0,a=0){if(!this.ctx||!this.sfxGain)return;const o=this.ctx,r=o.currentTime+s,l=o.createOscillator();l.type="sine",l.frequency.setValueAtTime(t,r);const c=o.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t*2,r);const h=o.createGain();h.gain.value=.24;const u=o.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(n,r+.008),u.gain.exponentialRampToValueAtTime(1e-4,r+e),l.connect(u),c.connect(h),h.connect(u);const d=Math.max(-.75,Math.min(.75,a));if(Math.abs(d)>.02&&typeof o.createStereoPanner=="function"){const p=o.createStereoPanner();p.pan.setValueAtTime(d,r),u.connect(p),p.connect(this.sfxGain)}else u.connect(this.sfxGain);l.start(r),c.start(r),l.stop(r+e+.02),c.stop(r+e+.02)}playMorphChime(){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const t=this.ctx.currentTime;[72,76,79].forEach((n,s)=>{const a=t+s*.05,o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(mi(n),a);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,a),r.gain.linearRampToValueAtTime(.07,a+.008),r.gain.exponentialRampToValueAtTime(1e-4,a+.24),o.connect(r),r.connect(this.sfxGain),o.start(a),o.stop(a+.26)})}playCountdownChime(t){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const e=this.ctx.currentTime,s={3:587.33,2:659.25,1:739.99,0:880}[t]??587.33,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(s,e),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.22,e+.012),o.gain.exponentialRampToValueAtTime(1e-4,e+.65),a.connect(o),o.connect(this.sfxGain),a.start(e),a.stop(e+.7)}duckBgm(t=2.2){if(!this.ctx||!this.bgmBusGain)return;const e=this.ctx.currentTime,n=this.fireworksMode?.78:.52;this.bgmBusGain.gain.cancelScheduledValues(e),this.bgmBusGain.gain.setValueAtTime(this.bgmBusGain.gain.value,e),this.bgmBusGain.gain.linearRampToValueAtTime(n,e+.14),window.clearTimeout(this.duckRestoreTimer),this.duckRestoreTimer=window.setTimeout(()=>{if(!this.ctx||!this.bgmBusGain)return;const s=this.ctx.currentTime;this.bgmBusGain.gain.cancelScheduledValues(s),this.bgmBusGain.gain.setValueAtTime(this.bgmBusGain.gain.value,s),this.bgmBusGain.gain.linearRampToValueAtTime(1,s+.8)},t*1e3)}playLift(){if(!this.enabled||this.pageHidden||!this.ctx||!this.noiseBuffer||!this.sfxGain||this.ctx.state!=="running")return;this.duckBgm(2);const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(700,t),n.frequency.exponentialRampToValueAtTime(2200,t+.45),n.Q.value=3;const s=this.ctx.createGain();s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.1,t+.07),s.gain.exponentialRampToValueAtTime(1e-4,t+.52),e.connect(n),n.connect(s),s.connect(this.sfxGain),e.start(t),e.stop(t+.55)}playBurst(t=!1){if(!this.enabled||this.pageHidden||!this.ctx||!this.noiseBuffer||!this.sfxGain||this.ctx.state!=="running")return;this.duckBgm(t?2.6:2.2);const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t?118:142,e),n.frequency.exponentialRampToValueAtTime(34,e+.36),s.gain.setValueAtTime(t?.34:.22,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.4),n.connect(s),s.connect(this.sfxGain),n.start(e),n.stop(e+.42);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(t?3e3:2200,e),o.frequency.exponentialRampToValueAtTime(260,e+.85);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(t?.32:.22,e+.015),r.gain.exponentialRampToValueAtTime(1e-4,e+.9),a.connect(o),o.connect(r),r.connect(this.sfxGain),a.start(e),a.stop(e+.92);const l=t?6:4;for(let c=0;c<l;c++){const h=.16+Math.random()*.42,u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer;const d=this.ctx.createBiquadFilter();d.type="highpass",d.frequency.value=2800+Math.random()*1800;const p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,e+h),p.gain.linearRampToValueAtTime(.1+Math.random()*.05,e+h+.006),p.gain.exponentialRampToValueAtTime(1e-4,e+h+.052),u.connect(d),d.connect(p),p.connect(this.sfxGain),u.start(e+h),u.stop(e+h+.065)}}dispose(){this.stopBgmLoop(),window.clearTimeout(this.duckRestoreTimer),window.clearTimeout(this.trackNotifyTimer),this.unbindUnlockListeners(),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.ctx&&(this.ctx.close(),this.ctx=null)}}const $n=1,$i=.02,Qn=.48,Un=.39,Hs=.495,zl=1.155,Vs=.895,il=.078,kl=Math.acos(Un/$n),r0=Math.PI*2-kl*2,Gl=Math.acos((Un-$i)/Qn),o0=Math.PI*2-Gl*2,l0=Math.sqrt($n*$n-Un*Un),sl=Math.sqrt(Qn*Qn-(Un-$i)*(Un-$i));function Hl(i){const t=Math.min(1,Math.max(0,i/Vs));return Hs+(zl-Hs)*(1-Math.pow(t,1.56))}function c0(i,t){if(i<=Un){if(i*i+t*t<=$n*$n){const n=i-$i;if(n*n+t*t>=Qn*Qn)return!0}return!1}if(i>=Hs){const e=Math.abs(t);if(e<=Vs&&i<=Hl(e))return!0}return!1}function Tr(i){const t=i()*11.57;if(t<3.94){const a=kl+i()*r0;return[Math.cos(a)*$n,Math.sin(a)*$n]}if(t<6.29){const a=Gl+i()*o0;return[$i+Math.cos(a)*Qn,Math.sin(a)*Qn]}if(t<7.52){const o=(i()<.5?1:-1)*(sl+i()*(l0-sl));return[Un,o]}if(t<9.31){const a=(i()*2-1)*Vs;return[Hs,a]}const e=i()<.5?1:-1,s=Math.pow(i(),.86)*Vs;return[Hl(s),e*s]}function h0(i){for(let t=0;t<24;t++){const e=-1+i()*(zl+1),n=(i()*2-1)*1;if(c0(e,n))return[e,n]}return Tr(i)}function u0(i){const{count:t,centerX:e=0,centerY:n,centerZ:s=0,scale:a,halfDepth:o,phaseAtY:r,rand:l,onPoint:c}=i,h=Math.floor(t*.42),u=Math.floor(t*.26);for(let d=0;d<t;d++){let p,g,v,m,f,T,S;if(d<h){[p,g]=Tr(l);const C=d%2===0?1:-1,y=(l()-.5)*.08;v=C*o*(.94+y),p+=(l()-.5)*.008,g+=(l()-.5)*.008;const x=l()<.22;m=.03,f=x?.36:.52,T=x?1:.94,S=x?1.08+l()*.42:.76+l()*.34}else if(d<h+u){[p,g]=Tr(l),v=(l()*2-1)*o*.96,p+=(l()-.5)*.01,g+=(l()-.5)*.01;const C=Math.abs(v)/Math.max(o,.001);m=.14,f=.88,T=.46+C*.34,S=.66+l()*.34}else{[p,g]=h0(l);const C=d%2===0?1:-1,y=Math.min(1,Math.hypot(p-il,g)/1.15),x=1+(1-y*y)*.16;v=C*o*x+(l()-.5)*(o*.1),m=.08,f=.62,T=.84,S=.7+l()*.36}const M=e+(p-il)*a,L=n+g*a,A=s+v,b=r?r(L):void 0;c(M,L,A,m,f,T,S,b)}}const d0=`
  attribute vec3 aColorWeight;
  attribute float aSize;
  attribute float aRandom;

  uniform float uTime;
  uniform float uVisibility;
  uniform float uScale;
  uniform float uPixelRatio;
  uniform float uDensityGain;
  uniform vec3 uClickPulseOrigin;
  uniform float uClickPulseAge;
  uniform float uClickPulseStrength;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;
  uniform vec3 uColorDeep;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vTwinkle;
  varying float vRippleBoost;

  void main() {
    float vis = clamp(uVisibility, 0.0, 1.0);
    // 随显隐做柔和的星尘聚合/微散动效，切入时从正面平滑凝结成形
    float scatter = pow(1.0 - vis, 1.8);
    vec3 pos = position * uScale;
    if (scatter > 0.001) {
      float ang = aRandom * 6.2831853 + scatter * 2.2;
      pos += vec3(cos(ang), (aRandom - 0.5) * 1.4, sin(ang)) * scatter * 1.15;
    }

    // 极轻柔呼吸微动，保持标志几何轮廓锐利稳重
    float waveT = uTime * (0.85 + aRandom * 0.55) + aRandom * 6.2831;
    pos.x += sin(waveT) * 0.009;
    pos.y += cos(waveT * 0.85) * 0.011;
    pos.z += sin(waveT * 0.7 + 1.2) * 0.009;

    // 响应画布单击 3D 球面涟漪脉冲
    float rippleBoost = 0.0;
    if (uClickPulseStrength > 0.001 && vis > 0.01) {
      vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
      vec3 diff = worldPos - uClickPulseOrigin;
      float pDist = length(diff);
      float ringRadius = uClickPulseAge * 12.2;
      float delta = pDist - ringRadius;
      float ringEnvelope = exp(-delta * delta * 0.56) * exp(-uClickPulseAge * 1.55) * uClickPulseStrength;

      vec3 pushWorld = pDist > 0.001 ? diff / pDist : vec3(0.0, 1.0, 0.0);
      vec3 pushLocal = vec3(
        dot(modelMatrix[0].xyz, pushWorld),
        dot(modelMatrix[1].xyz, pushWorld),
        dot(modelMatrix[2].xyz, pushWorld)
      );
      pos += pushLocal * ringEnvelope * 0.18;
      rippleBoost = ringEnvelope * 1.35;
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sumW = max(aColorWeight.x + aColorWeight.y + aColorWeight.z, 0.001);
    vec3 wn = aColorWeight / sumW;
    vec3 baseCol = uColorPrimary * wn.x + uColorSecondary * wn.y + uColorHighlight * wn.z;
    baseCol = mix(uColorDeep, baseCol, 0.86 + 0.14 * aRandom);

    float twinkle = 0.82 + 0.18 * sin(uTime * (2.0 + aRandom * 2.8) + aRandom * 36.0);
    // 在深中国红与宫灯红纱背景下保持清透璀璨的香槟玉白 / 烫金金属反差，清晰醒目
    vec3 metalTint = mix(baseCol, vec3(1.0, 0.95, 0.84), 0.26 * wn.z);
    vColor = metalTint * (0.98 + 0.32 * wn.z);
    vAlpha = clamp((0.4 + 0.22 * twinkle) * (0.84 + 0.32 * wn.z) * uDensityGain, 0.18, 0.96) * vis;
    vHighlight = wn.z;
    vTwinkle = twinkle;
    vRippleBoost = rippleBoost;

    float dist = max(-mvPosition.z, 1.5);
    float rippleScale = rippleBoost > 0.01 ? (1.0 + min(0.45, rippleBoost * 0.26)) : 1.0;
    float pointSize = aSize * rippleScale * 2.02 * uPixelRatio * (26.0 / dist) * (0.72 + 0.28 * vis);
    gl_PointSize = vis > 0.005 ? clamp(pointSize, 1.0, 32.0) : 0.0;
  }
`,f0=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHighlight;
  varying float vTwinkle;
  varying float vRippleBoost;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = exp(-d * d * 36.0);
    float glow = pow(max(0.0, 1.0 - d * 2.0), 2.5) * 0.42;

    float star = 0.0;
    if (vHighlight > 0.5) {
      float ax = exp(-abs(uv.y) * 32.0) * exp(-abs(uv.x) * 5.2);
      float ay = exp(-abs(uv.x) * 32.0) * exp(-abs(uv.y) * 5.2);
      star = (ax + ay) * (vHighlight - 0.45) * 0.58 * vTwinkle;
    }

    float intensity = core * 0.88 + glow + star;
    vec3 col = vColor * (0.8 + core * 0.65) + vec3(1.0, 0.97, 0.9) * (core * 0.18 * vHighlight);
    if (vRippleBoost > 0.01) {
      col += (vec3(1.0, 0.94, 0.8) * 0.35 + vColor * 0.72) * (core + glow) * vRippleBoost;
    }
    float alpha = clamp(intensity * (vAlpha + vRippleBoost * 0.32), 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`,p0=.042;function Ds(i){let t=i%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}class m0{constructor(t,e){P(this,"points");P(this,"count");P(this,"geometry");P(this,"material");P(this,"activeMode","lantern");P(this,"visibility",0);P(this,"targetVisibility",1);P(this,"currentScale",.79);P(this,"targetScale",.79);P(this,"currentY",5.35);P(this,"targetY",5.35);P(this,"alignAnimProgress",1);P(this,"alignStartRotY",0);P(this,"alignTargetRotY",0);P(this,"introGate",0);P(this,"clickPulseAge",99);P(this,"clickPulseStrength",0);this.count=t;const n=new Float32Array(t*3),s=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),r=He(20270505);let l=0;u0({count:t,centerY:0,scale:1,halfDepth:.215,rand:r,onPoint:(c,h,u,d,p,g,v)=>{if(l>=t)return;const m=l*3;n[m]=c,n[m+1]=h,n[m+2]=u,s[m]=d,s[m+1]=p,s[m+2]=g,a[l]=v,o[l]=r(),l++}}),this.geometry=new xe,this.geometry.setAttribute("position",new Ot(n,3)),this.geometry.setAttribute("aColorWeight",new Ot(s,3)),this.geometry.setAttribute("aSize",new Ot(a,1)),this.geometry.setAttribute("aRandom",new Ot(o,1)),this.material=new he({vertexShader:d0,fragmentShader:f0,transparent:!0,depthWrite:!1,blending:xn,uniforms:{uTime:{value:0},uVisibility:{value:0},uScale:{value:this.currentScale},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uDensityGain:{value:Math.min(1.36,Math.pow(5400/Math.max(t,1800),.45))},uClickPulseOrigin:{value:new G(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep}}}),this.points=new jn(this.geometry,this.material),this.points.position.set(0,this.currentY,0),this.points.frustumCulled=!1}setHostShape(t,e,n=!1){const s=this.activeMode;if(t==="lantern"||t==="nebula"){this.activeMode=t,this.targetVisibility=1,this.targetScale=t==="lantern"?.79:1.01,this.targetY=t==="lantern"?5.35:5.2;const a=Ds(e);if(n||s==="hidden"||this.visibility<.08)this.points.rotation.y=a,this.alignAnimProgress=1,this.currentScale=this.targetScale,this.currentY=this.targetY,this.points.position.y=this.currentY,n&&(this.visibility=1,this.introGate=1);else{const o=Ds(this.points.rotation.y);let r=Ds(a-o);this.alignStartRotY=o,this.alignTargetRotY=o+r,this.alignAnimProgress=0}}else this.activeMode="hidden",this.targetVisibility=0}replayIntro(t=0){this.activeMode="lantern",this.targetVisibility=1,this.visibility=0,this.introGate=0,this.currentScale=.79,this.targetScale=.79,this.currentY=5.35,this.targetY=5.35,this.points.position.y=this.currentY,this.points.rotation.y=Ds(t),this.alignAnimProgress=1}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e,n,s){this.material.uniforms.uTime.value=e,s&&this.activeMode==="lantern"?this.introGate=Math.min(1,this.introGate+t*.42):this.introGate=1;const a=this.targetVisibility*Math.max(0,Math.min(1,(this.introGate-.25)/.75)),o=a>this.visibility?2.4:4.2;if(this.visibility+=(a-this.visibility)*Math.min(1,t*o),this.visibility<.002&&a===0&&(this.visibility=0),this.currentScale+=(this.targetScale-this.currentScale)*Math.min(1,t*3.8),this.currentY+=(this.targetY-this.currentY)*Math.min(1,t*3.8),this.points.position.y=this.currentY,this.alignAnimProgress<1){this.alignAnimProgress=Math.min(1,this.alignAnimProgress+t/.75);const r=1-Math.pow(1-this.alignAnimProgress,3);this.points.rotation.y=this.alignStartRotY+(this.alignTargetRotY-this.alignStartRotY)*r}else n&&this.activeMode!=="hidden"&&this.visibility>.35&&!s&&(this.points.rotation.y+=t*p0);this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.material.uniforms.uVisibility.value=this.visibility,this.material.uniforms.uScale.value=this.currentScale}dispose(){this.geometry.dispose(),this.material.dispose()}}const Qe=2400,al=260,Hn=[[1,.24,.36],[1,.82,.16],[1,.42,.78],[.24,.94,.88],[.42,.68,1],[.78,.48,1],[1,.56,.18],[1,.97,.82]],g0=`
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aLife;
  attribute float aSeed;

  uniform float uPixelScale;
  uniform float uTime;

  varying vec3 vColor;
  varying float vLife;
  varying float vTwinkle;

  void main() {
    vColor = aColor;
    vLife = aLife;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    if (aLife <= 0.001) {
      gl_PointSize = 0.0;
      vTwinkle = 0.0;
      return;
    }

    // 烟花余韵尾段加入噼啪闪烁微光
    float endSparkle = 1.0 - smoothstep(0.0, 0.45, aLife);
    vTwinkle = mix(1.0, 0.55 + 0.65 * abs(sin(uTime * (16.0 + aSeed * 18.0) + aSeed * 40.0)), endSparkle);

    float sz = aSize * uPixelScale / max(gl_Position.w, 0.1);
    float pulse = 0.48 + 0.88 * sin(min(1.0, aLife * 1.15) * 3.14159265);
    gl_PointSize = clamp(sz * pulse, 0.0, 72.0);
  }
`,_0=`
  varying vec3 vColor;
  varying float vLife;
  varying float vTwinkle;

  void main() {
    if (vLife <= 0.001) discard;

    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float rr = dot(p, p);
    if (rr > 1.0) discard;

    // 夸张锋利的四角十字星芒 + 炽亮礼花核心
    float rays =
      exp(-abs(p.x) * 18.0) * exp(-abs(p.y) * 2.0) +
      exp(-abs(p.y) * 18.0) * exp(-abs(p.x) * 2.0);
    float core = 1.18 * exp(-rr * 14.0);
    float halo = 0.28 * exp(-rr * 3.2);
    float glow = (core + halo + 0.36 * rays) * vTwinkle;
    float fade = pow(vLife, 0.7);

    // 中心叠加一丝炽白高光，外围保留高饱和彩色光晕
    vec3 col = vColor * glow + vec3(1.0, 0.98, 0.92) * (core * 0.24 * vLife);
    gl_FragColor = vec4(col * fade, 1.0);
  }
`;class v0{constructor(t=46){P(this,"points");P(this,"geometry");P(this,"material");P(this,"positions",new Float32Array(Qe*3));P(this,"velocities",new Float32Array(Qe*3));P(this,"colors",new Float32Array(Qe*3));P(this,"sizes",new Float32Array(Qe));P(this,"lives",new Float32Array(Qe));P(this,"seeds",new Float32Array(Qe));P(this,"ages",new Float32Array(Qe));P(this,"maxAges",new Float32Array(Qe));P(this,"cursor",0);P(this,"activeCount",0);P(this,"elapsed",0);this.geometry=new xe,this.geometry.setAttribute("position",new Ot(this.positions,3)),this.geometry.setAttribute("aColor",new Ot(this.colors,3)),this.geometry.setAttribute("aSize",new Ot(this.sizes,1)),this.geometry.setAttribute("aLife",new Ot(this.lives,1)),this.geometry.setAttribute("aSeed",new Ot(this.seeds,1));const e=this.computePixelScale(window.innerHeight,window.devicePixelRatio||1,t);this.material=new he({vertexShader:g0,fragmentShader:_0,transparent:!0,depthWrite:!1,depthTest:!1,blending:xn,uniforms:{uPixelScale:{value:e},uTime:{value:0}}}),this.points=new jn(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=20}computePixelScale(t,e,n){return t*Math.min(e,2)*.5/Math.tan(n*Math.PI/360)}setViewport(t,e,n=46){this.material.uniforms.uPixelScale.value=this.computePixelScale(t,e,n)}spawnOne(t,e,n,s,a,o,r,l,c){const h=this.cursor;this.cursor=(this.cursor+1)%Qe;const u=h*3;this.positions[u]=t,this.positions[u+1]=e,this.positions[u+2]=n,this.velocities[u]=s,this.velocities[u+1]=a,this.velocities[u+2]=o,this.colors[u]=r[0],this.colors[u+1]=r[1],this.colors[u+2]=r[2],this.sizes[h]=l,this.seeds[h]=Math.random(),this.ages[h]=0,this.maxAges[h]=c,this.lives[h]=1}emit(t,e){const n=Ui[e].sparkColors,s=Math.floor(Math.random()*Hn.length),a=[n[0],n[1],Hn[s%Hn.length],Hn[(s+2)%Hn.length],Hn[(s+5)%Hn.length]];let o=0;for(let c=0;c<3;c++,o++)this.spawnOne(t.x+(Math.random()-.5)*.14,t.y+(Math.random()-.5)*.14,t.z+(Math.random()-.5)*.14,(Math.random()-.5)*.8,(Math.random()-.5)*.8+.4,(Math.random()-.5)*.8,c===0?[1,.97,.86]:a[c%a.length],c===0?1.45:.95+Math.random()*.35,.38+Math.random()*.22);const r=32,l=5;for(let c=0;c<r;c++){const h=(c+.5)/r,u=Math.acos(1-2*h)+(Math.random()-.5)*.28,d=c*2.3999632+Math.random()*.45,p=Math.sin(u)*Math.cos(d),g=Math.cos(u),v=Math.sin(u)*Math.sin(d),m=8.4+Math.random()*5.4,f=a[c%a.length],T=1.35+Math.random()*.85;for(let S=0;S<l&&o<al;S++,o++){const M=1-S*.13,L=m*M,A=.08*S;this.spawnOne(t.x+(Math.random()-.5)*.22,t.y+(Math.random()-.5)*.22,t.z+(Math.random()-.5)*.22,p*L+(Math.random()-.5)*A,g*L*.92+1.55+(Math.random()-.5)*A,v*L+(Math.random()-.5)*A,S===0?f:a[(c+S)%a.length],.68-S*.08+Math.random()*.28,T*(1-S*.07))}}for(;o<al;){const c=Math.random()*Math.PI*2,h=Math.acos(2*Math.random()-1),u=Math.random()<.35,d=u?2.8+Math.random()*4:5.4+Math.random()*5.8;this.spawnOne(t.x+(Math.random()-.5)*.32,t.y+(Math.random()-.5)*.32,t.z+(Math.random()-.5)*.32,Math.sin(h)*Math.cos(c)*d,Math.cos(h)*d*.9+1.35,Math.sin(h)*Math.sin(c)*d,a[o%a.length],u?.34+Math.random()*.36:.42+Math.random()*.46,u?.85+Math.random()*.65:1.15+Math.random()*.95),o++}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aColor").needsUpdate=!0,this.geometry.getAttribute("aSize").needsUpdate=!0,this.geometry.getAttribute("aLife").needsUpdate=!0,this.geometry.getAttribute("aSeed").needsUpdate=!0}update(t){this.elapsed+=t,this.material.uniforms.uTime.value=this.elapsed;const e=Math.exp(-t*1.45);let n=0;for(let s=0;s<Qe;s++){const a=this.maxAges[s];if(a<=0||this.ages[s]>=a){this.lives[s]!==0&&(this.lives[s]=0);continue}n++,this.ages[s]+=t;const o=Math.max(0,1-this.ages[s]/a);this.lives[s]=o;const r=s*3;this.velocities[r]*=e,this.velocities[r+1]=this.velocities[r+1]*e-1.45*t,this.velocities[r+2]*=e,this.positions[r]+=this.velocities[r]*t,this.positions[r+1]+=this.velocities[r+1]*t,this.positions[r+2]+=this.velocities[r+2]*t}(n>0||this.activeCount>0)&&(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aLife").needsUpdate=!0),this.activeCount=n}getActiveCount(){return this.activeCount}dispose(){this.geometry.dispose(),this.material.dispose()}}const Pa=new G(0,6.8,22.8),Is=new G(0,5.25,0),x0={lantern:7,year2027:7,goat:7,nebula:11},M0={low:1440,medium:1920,high:2400},La=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,S0=`
  uniform sampler2D uScene;
  uniform float uThreshold;
  varying vec2 vUv;

  void main() {
    vec3 c = texture2D(uScene, vUv).rgb;
    float peak = max(c.r, max(c.g, c.b));
    float contrib = max(0.0, peak - uThreshold) / max(peak, 0.0001);
    gl_FragColor = vec4(c * contrib, 1.0);
  }
`,y0=`
  uniform sampler2D uTex;
  uniform vec2 uStep;
  varying vec2 vUv;

  void main() {
    vec3 c = texture2D(uTex, vUv).rgb * 0.2270270;
    c += texture2D(uTex, vUv + uStep * 1.3846154).rgb * 0.3162162;
    c += texture2D(uTex, vUv - uStep * 1.3846154).rgb * 0.3162162;
    c += texture2D(uTex, vUv + uStep * 3.2307692).rgb * 0.0702703;
    c += texture2D(uTex, vUv - uStep * 3.2307692).rgb * 0.0702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,T0=`
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform float uBloomStrength;
  uniform float uAspect;
  uniform float uTime;
  varying vec2 vUv;

  vec3 softShoulderTone(vec3 x) {
    vec3 safe = max(x, vec3(0.0));
    // 低中亮度（<= 0.58）1:1 忠实还原原色，保住极夜深蓝太空、流沙金车模与正红/亮黄车灯纯度；
    // 高亮区平滑肩部压缩，杜绝死白裁切。
    vec3 excess = max(safe - vec3(0.58), vec3(0.0));
    return min(safe, vec3(0.58)) + (excess / (vec3(1.0) + excess * 1.35)) * 0.42;
  }

  void main() {
    vec3 base = texture2D(uScene, vUv).rgb;
    vec3 bloom = texture2D(uBloom, vUv).rgb * uBloomStrength;
    vec3 col = softShoulderTone(base + bloom);

    vec2 uv = (vUv - 0.5) * vec2(uAspect, 1.0);
    float vig = 1.0 - 0.16 * smoothstep(0.42, 1.42, length(uv));
    col *= vig;

    // Interleaved Gradient Noise 蓝噪声抖动：彻底消灭暗夜深蓝 8-bit 渐变色带
    float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(uTime * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
    col += (ign - 0.5) * (1.35 / 255.0);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;class E0{constructor(t){P(this,"canvas");P(this,"renderer");P(this,"scene");P(this,"camera");P(this,"controls");P(this,"currentColors");P(this,"targetColors");P(this,"themeId","crimsonGold");P(this,"qualityId","medium");P(this,"shapeId","lantern");P(this,"shapeBeforeFireworks","lantern");P(this,"autoRotate",!0);P(this,"autoCycleShapes",!0);P(this,"shapeCycleTimer",0);P(this,"mainParticles");P(this,"smartLogo");P(this,"galaxyBase");P(this,"ambientLayer");P(this,"sparkBurst",new v0(46));P(this,"audio",new a0);P(this,"fireworks");P(this,"raycaster",new am);P(this,"tapNdc",new Ht);P(this,"tapPlane",new un);P(this,"tapCamDir",new G);P(this,"tapHitPoint",new G);P(this,"activePointers",new Map);P(this,"pointerDownMeta",null);P(this,"lastTapAnchor",null);P(this,"consecutiveTapCount",0);P(this,"lastRandomTapNdc",new Ht(99,99));P(this,"onStatusUpdate");P(this,"onFireworksPhaseChange");P(this,"onShapeChange");P(this,"rafId",0);P(this,"lastTime",0);P(this,"elapsed",0);P(this,"fpsFrames",0);P(this,"fpsAccum",0);P(this,"currentFps",60);P(this,"resetAnimProgress",1);P(this,"resetAnimDuration",.65);P(this,"resetStartPos",new G);P(this,"resetEndPos",Pa.clone());P(this,"resetStartTarget",new G);P(this,"resetEndTarget",Is.clone());P(this,"lastRandomAzimuth",0);P(this,"nebulaCarRotationY",-.58);P(this,"postScene");P(this,"postCamera");P(this,"extractMat");P(this,"blurMat");P(this,"compositeMat");P(this,"postQuad");P(this,"mainTarget",null);P(this,"bloomA",null);P(this,"bloomB",null);P(this,"renderW",0);P(this,"renderH",0);P(this,"contextLost",!1);P(this,"handleCanvasPointerDown",t=>{this.activePointers.set(t.pointerId,[t.clientX,t.clientY]),this.activePointers.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null});P(this,"handleCanvasPointerMove",t=>{this.activePointers.has(t.pointerId)&&(this.activePointers.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&!this.pointerDownMeta.moved&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0))});P(this,"handleCanvasPointerUp",t=>{const e=t.type==="pointerup"&&this.activePointers.size===1&&this.pointerDownMeta!==null&&!this.pointerDownMeta.moved&&performance.now()-this.pointerDownMeta.t<320;this.activePointers.delete(t.pointerId),this.activePointers.size===0&&(this.pointerDownMeta=null),e&&this.triggerSparkAtClient(t.clientX,t.clientY,t.pointerType)});P(this,"handleContextLost",t=>{t.preventDefault(),this.contextLost=!0});P(this,"handleContextRestored",()=>{this.contextLost=!1,this.renderW=0,this.renderH=0,this.handleResize()});P(this,"handleResize",()=>{const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),n=window.matchMedia("(pointer: coarse)").matches||Math.min(t,e)<650,s=Math.min(window.devicePixelRatio||1,n?1.5:2),a=n?1080:M0[this.qualityId];let o=Math.max(1,Math.round(t*s)),r=Math.max(1,Math.round(e*s));const l=Math.min(1,a/Math.max(o,r));o=Math.max(1,Math.round(o*l)),r=Math.max(1,Math.round(r*l));const c=r/e;if(this.camera.aspect=t/e,t<640&&this.resetAnimProgress>=1){const h=Math.max(24.5,640/Math.max(t,320)*18.5);this.camera.position.z<h&&(this.camera.position.z=h)}this.camera.updateProjectionMatrix(),(o!==this.renderW||r!==this.renderH)&&(this.renderW=o,this.renderH=r,this.renderer.setPixelRatio(1),this.renderer.setSize(o,r,!1),this.rebuildRenderTargets(o,r),this.compositeMat.uniforms.uAspect.value=o/r),this.mainParticles?.setPixelRatio(c),this.smartLogo?.setPixelRatio(c),this.galaxyBase?.setPixelRatio(c),this.ambientLayer?.setPixelRatio(c),this.fireworks.setPixelRatio(c),this.sparkBurst.setViewport(e,c,this.camera.fov)});P(this,"loop",t=>{if(this.rafId=requestAnimationFrame(this.loop),this.contextLost)return;const e=Math.min((t-this.lastTime)/1e3,.05);this.lastTime=t,this.elapsed+=e;const n=Math.min(1,e*4.2);if(ym(this.currentColors,this.targetColors,n),this.scene.background instanceof kt&&this.scene.background.copy(this.currentColors.bg),this.resetAnimProgress<1){this.resetAnimProgress=Math.min(1,this.resetAnimProgress+e/this.resetAnimDuration);const r=1-Math.pow(1-this.resetAnimProgress,3);this.camera.position.lerpVectors(this.resetStartPos,this.resetEndPos,r),this.controls.target.lerpVectors(this.resetStartTarget,this.resetEndTarget,r)}const s=this.fireworks.getPhase();if(s==="countdown"||this.shapeId==="year2027"||this.shapeId==="goat"){const r=this.autoRotate&&s!=="countdown"?Math.sin(this.elapsed*.52)*.2:0;let l=this.mainParticles.points.rotation.y%(Math.PI*2);l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),this.mainParticles.points.rotation.y=l+(r-l)*Math.min(1,e*3.8)}else this.autoRotate&&(this.mainParticles.points.rotation.y+=e*(this.shapeId==="nebula"?.09:.22));if(this.autoCycleShapes&&s==="idle"&&!this.mainParticles.isIntroPlaying()&&(this.shapeCycleTimer+=e,this.shapeCycleTimer>=x0[this.shapeId])){const r=(qn.indexOf(this.shapeId)+1)%qn.length;this.setShape(qn[r],!0)}this.mainParticles.update(e,this.elapsed),this.smartLogo.update(e,this.elapsed,this.autoRotate,this.mainParticles.isIntroPlaying());let o=this.mainParticles.points.rotation.y;this.shapeId==="nebula"&&s==="idle"&&(this.autoRotate&&(this.nebulaCarRotationY+=e*.28),o=this.nebulaCarRotationY),this.galaxyBase.update(e,this.elapsed,o),this.ambientLayer.update(e,this.elapsed,this.currentColors,this.camera),this.fireworks.update(e,this.elapsed),this.sparkBurst.update(e),this.controls.update(),this.renderWithBloom(),this.fpsFrames+=1,this.fpsAccum+=e,this.fpsAccum>=.45&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0,this.emitStatus())});this.canvas=t.canvas,this.onStatusUpdate=t.onStatusUpdate,this.onFireworksPhaseChange=t.onFireworksPhaseChange,this.onShapeChange=t.onShapeChange,this.currentColors=Ca(this.themeId),this.targetColors=Ca(this.themeId),jo(this.themeId),this.scene=new ko,this.scene.background=this.currentColors.bg.clone();const e=window.innerWidth,n=window.innerHeight;this.camera=new ke(46,e/n,.1,220),this.camera.position.copy(Pa),this.renderer=new Qp({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!0,stencil:!1}),this.renderer.toneMapping=_n,this.renderer.outputColorSpace=Ue,this.renderer.autoClear=!1,this.postScene=new ko,this.postCamera=new Dl(-1,1,1,-1,0,1),this.extractMat=new he({vertexShader:La,fragmentShader:S0,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:null},uThreshold:{value:.62}}}),this.blurMat=new he({vertexShader:La,fragmentShader:y0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uStep:{value:new Ht(.002,0)}}}),this.compositeMat=new he({vertexShader:La,fragmentShader:T0,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:.42},uAspect:{value:e/Math.max(n,1)},uTime:{value:0}}}),this.postQuad=new Fe(new Li(2,2),this.compositeMat),this.postQuad.frustumCulled=!1,this.postScene.add(this.postQuad),this.controls=new lm(this.camera,this.canvas),this.controls.target.copy(Is),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.minDistance=8.5,this.controls.maxDistance=36,this.controls.maxPolarAngle=Math.PI*.72,this.controls.minPolarAngle=Math.PI*.14,this.controls.addEventListener("start",()=>{this.resetAnimProgress=1}),this.controls.update(),this.fireworks=new Fm(this.audio,{onCountdownDigit:s=>{s==="3"&&(this.audio.enterFireworksCountdown(),this.smartLogo.setHostShape("countdown",this.getPlannedCameraAzimuth())),this.mainParticles.morphToCountdownDigit(s),this.onFireworksPhaseChange?.("countdown"),this.emitStatus()},onShowStart:()=>{this.audio.enterFireworksShow(),this.mainParticles.setShape("nebula",1.3),this.galaxyBase.setShape("nebula",1.3),this.smartLogo.setHostShape("nebula",this.getPlannedCameraAzimuth()),this.onFireworksPhaseChange?.("show"),this.emitStatus()},onStopComplete:()=>{this.audio.exitFireworksShow(),this.mainParticles.setShape(this.shapeBeforeFireworks,1.35),this.galaxyBase.setShape(this.shapeBeforeFireworks,1.35),this.smartLogo.setHostShape(this.shapeBeforeFireworks,this.getPlannedCameraAzimuth()),this.shapeId=this.shapeBeforeFireworks,this.shapeCycleTimer=0,this.onFireworksPhaseChange?.("idle"),this.emitStatus()},onWordBurst:t.onWordBurst}),this.scene.add(this.fireworks.points),this.scene.add(this.sparkBurst.points),this.buildParticleLayers(this.qualityId,!0),this.handleResize(),window.addEventListener("resize",this.handleResize),this.canvas.addEventListener("webglcontextlost",this.handleContextLost),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.addEventListener("pointerdown",this.handleCanvasPointerDown),this.canvas.addEventListener("pointermove",this.handleCanvasPointerMove),this.canvas.addEventListener("pointerup",this.handleCanvasPointerUp),this.canvas.addEventListener("pointercancel",this.handleCanvasPointerUp),this.canvas.addEventListener("lostpointercapture",this.handleCanvasPointerUp),this.lastTime=performance.now(),this.loop(this.lastTime)}buildParticleLayers(t,e){const n=yr[t];this.mainParticles&&(this.scene.remove(this.mainParticles.points),this.mainParticles.dispose()),this.smartLogo&&(this.scene.remove(this.smartLogo.points),this.smartLogo.dispose()),this.galaxyBase&&(this.scene.remove(this.galaxyBase.group),this.galaxyBase.dispose()),this.ambientLayer&&(this.scene.remove(this.ambientLayer.group),this.ambientLayer.dispose());const s=Math.max(2800,Math.round(n.mainCount*.085));this.mainParticles=new Jm(n.mainCount,this.currentColors),this.smartLogo=new m0(s,this.currentColors),this.galaxyBase=new qm(n.baseCount,this.currentColors),this.ambientLayer=new Im(n.ambientStarCount,n.petalCount,this.currentColors),e?this.smartLogo.replayIntro(0):(this.mainParticles.update(10,this.elapsed),this.shapeId!=="lantern"&&(this.mainParticles.setShape(this.shapeId,.01),this.mainParticles.update(.1,this.elapsed),this.galaxyBase.setShape(this.shapeId,.01),this.galaxyBase.update(.1,this.elapsed,0)),this.smartLogo.setHostShape(this.shapeId,this.getPlannedCameraAzimuth(),!0)),this.scene.add(this.ambientLayer.group),this.scene.add(this.galaxyBase.group),this.scene.add(this.mainParticles.points),this.scene.add(this.smartLogo.points),this.emitStatus()}getThemeId(){return this.themeId}setTheme(t){this.themeId!==t&&(this.themeId=t,this.targetColors=Ca(t),this.fireworks.setTheme(t),jo(t),this.emitStatus())}getShapeId(){return this.shapeId}setShape(t,e=!1){if(this.shapeCycleTimer=0,this.fireworks.isRunning()){this.shapeBeforeFireworks=t,this.fireworks.stop();return}this.shapeId=t,this.mainParticles.setShape(t,1.45),this.galaxyBase.setShape(t,1.45),this.shiftCameraRandomly(t),this.smartLogo.setHostShape(t,this.getPlannedCameraAzimuth()),this.audio.playMorphChime(),this.onShapeChange?.(t,e),this.emitStatus()}isAutoCyclingShapes(){return this.autoCycleShapes}setAutoCycleShapes(t){this.autoCycleShapes=t,this.shapeCycleTimer=0}toggleAutoCycleShapes(){return this.setAutoCycleShapes(!this.autoCycleShapes),this.autoCycleShapes}getQualityId(){return this.qualityId}setQuality(t){this.qualityId!==t&&(this.qualityId=t,this.buildParticleLayers(t,!1),this.handleResize())}isAutoRotating(){return this.autoRotate}setAutoRotate(t){this.autoRotate=t}toggleAutoRotate(){return this.autoRotate=!this.autoRotate,this.autoRotate}replayIntro(){this.shapeCycleTimer=0,this.fireworks.isRunning()&&(this.shapeBeforeFireworks="lantern",this.fireworks.stop()),this.shapeId="lantern",this.mainParticles.points.rotation.y=0,this.mainParticles.replayIntro(),this.galaxyBase.setShape("lantern",.4),this.resetCamera(),this.smartLogo.replayIntro(0),this.onShapeChange?.("lantern",!1),this.emitStatus()}toggleFireworks(){return this.fireworks.isRunning()?this.fireworks.stop():(this.shapeBeforeFireworks=this.shapeId==="nebula"?"lantern":this.shapeId,this.resetCamera(),this.fireworks.start()),this.fireworks.getPhase()}shiftCameraRandomly(t){const e=38*Math.PI/180,n=16*Math.PI/180;let s=(Math.random()*2-1)*e;for(let u=0;u<6&&!(Math.abs(s-this.lastRandomAzimuth)>=n);u++)s=(Math.random()*2-1)*e;this.lastRandomAzimuth=s;const a=window.innerWidth<640?Math.max(4.5,640/Math.max(window.innerWidth,320)*5):0;let o=22.4+(Math.random()-.5)*2.2+a,r=Is.y,l=6+Math.random()*14;t==="nebula"&&(o=19.4+(Math.random()-.5)*1.4+a,r=2.45,l=12+Math.random()*8,this.nebulaCarRotationY=s>=0?-.92:-2.18);const c=l*Math.PI/180,h=Math.cos(c)*o;this.resetStartPos.copy(this.camera.position),this.resetStartTarget.copy(this.controls.target),this.resetEndTarget.set(0,r,0),this.resetEndPos.set(Math.sin(s)*h,r+Math.sin(c)*o,Math.cos(s)*h),this.resetAnimDuration=1.35,this.resetAnimProgress=0}resetCamera(){this.lastRandomAzimuth=0,this.resetStartPos.copy(this.camera.position),this.resetStartTarget.copy(this.controls.target),this.resetEndPos.copy(Pa),window.innerWidth<640&&(this.resetEndPos.z=Math.max(24.5,640/Math.max(window.innerWidth,320)*18.5)),this.resetEndTarget.copy(Is),this.resetAnimDuration=.65,this.resetAnimProgress=0}getPlannedCameraAzimuth(){const t=this.resetAnimProgress<1?this.resetEndPos:this.camera.position;return Math.atan2(t.x,t.z)}getTotalParticleCount(){return this.mainParticles.count+this.smartLogo.count+this.galaxyBase.count+this.ambientLayer.count+this.fireworks.getActiveParticleCount()+this.sparkBurst.getActiveCount()}triggerSparkAtClient(t,e,n="mouse"){const s=this.canvas.getBoundingClientRect();if(s.width<=0||s.height<=0)return;const a=performance.now(),o=n==="touch"?38:22;if(this.lastTapAnchor&&a-this.lastTapAnchor.t<=1500&&Math.hypot(t-this.lastTapAnchor.x,e-this.lastTapAnchor.y)<=o?(this.consecutiveTapCount+=1,this.lastTapAnchor.t=a):(this.consecutiveTapCount=1,this.lastTapAnchor={x:t,y:e,t:a}),this.consecutiveTapCount>=3){let h=0,u=0;for(let d=0;d<6;d++){const p=Math.random()*Math.PI*2,g=Math.sqrt(Math.random());if(h=Math.cos(p)*g*.46,u=Math.sin(p)*g*.36+.04,Math.hypot(h-this.lastRandomTapNdc.x,u-this.lastRandomTapNdc.y)>=.18)break}this.lastRandomTapNdc.set(h,u),this.tapNdc.set(h,u)}else{const h=(t-s.left)/s.width*2-1,u=1-(e-s.top)/s.height*2;this.tapNdc.set(Math.max(-.95,Math.min(.95,h)),Math.max(-.95,Math.min(.95,u)))}this.raycaster.setFromCamera(this.tapNdc,this.camera),this.camera.getWorldDirection(this.tapCamDir).negate();const l=s.height>s.width*1.1?5.25:4.85;this.tapPlane.setFromNormalAndCoplanarPoint(this.tapCamDir,new G(0,l,0)),this.raycaster.ray.intersectPlane(this.tapPlane,this.tapHitPoint)?(this.tapHitPoint.x=Math.max(-10,Math.min(10,this.tapHitPoint.x)),this.tapHitPoint.y=Math.max(.2,Math.min(11.2,this.tapHitPoint.y)),this.tapHitPoint.z=Math.max(-10,Math.min(10,this.tapHitPoint.z))):this.tapHitPoint.set(0,l,0),this.sparkBurst.emit(this.tapHitPoint,this.themeId),this.mainParticles.triggerClickPulse(this.tapHitPoint),this.smartLogo.triggerClickPulse(this.tapHitPoint),this.galaxyBase.triggerClickPulse(this.tapHitPoint),this.audio.playSpark(this.tapNdc.x*.55)}emitStatus(){if(!this.onStatusUpdate)return;const t=this.fireworks.getPhase(),e=t==="countdown"?"烟花倒计时":t==="show"?"新春烟花秀":Yi[this.shapeId];this.onStatusUpdate({particleCount:this.getTotalParticleCount(),themeId:this.themeId,themeName:Ui[this.themeId].name,shapeId:this.shapeId,shapeLabel:e,fireworksPhase:t,fps:this.currentFps})}rebuildRenderTargets(t,e){this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose();const n=this.renderer.getContext(),a=this.renderer.capabilities.isWebGL2&&!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float"))?Ri:nn;this.mainTarget=new en(t,e,{type:a,minFilter:_e,magFilter:_e,wrapS:Ne,wrapT:Ne,depthBuffer:!0,stencilBuffer:!1});const o=Math.max(1,t>>2),r=Math.max(1,e>>2),l={type:a,minFilter:_e,magFilter:_e,wrapS:Ne,wrapT:Ne,depthBuffer:!1,stencilBuffer:!1};this.bloomA=new en(o,r,l),this.bloomB=new en(o,r,l)}renderWithBloom(){if(!this.mainTarget||!this.bloomA||!this.bloomB){this.renderer.setRenderTarget(null),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera);return}this.renderer.setRenderTarget(this.mainTarget),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.extractMat.uniforms.uScene.value=this.mainTarget.texture,this.postQuad.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.uTex.value=this.bloomA.texture,this.blurMat.uniforms.uStep.value.set(1/this.bloomA.width,0),this.postQuad.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.uTex.value=this.bloomB.texture,this.blurMat.uniforms.uStep.value.set(0,1/this.bloomA.height),this.postQuad.material=this.blurMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera),this.compositeMat.uniforms.uScene.value=this.mainTarget.texture,this.compositeMat.uniforms.uBloom.value=this.bloomA.texture,this.compositeMat.uniforms.uTime.value=this.elapsed,this.postQuad.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.removeEventListener("pointerdown",this.handleCanvasPointerDown),this.canvas.removeEventListener("pointermove",this.handleCanvasPointerMove),this.canvas.removeEventListener("pointerup",this.handleCanvasPointerUp),this.canvas.removeEventListener("pointercancel",this.handleCanvasPointerUp),this.canvas.removeEventListener("lostpointercapture",this.handleCanvasPointerUp),this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.postQuad.geometry.dispose(),this.mainParticles.dispose(),this.smartLogo.dispose(),this.galaxyBase.dispose(),this.ambientLayer.dispose(),this.fireworks.dispose(),this.sparkBurst.dispose(),this.audio.dispose(),this.controls.dispose(),this.renderer.dispose()}}const rl="cny2027_fireworks_words",Da=["2027","新年快乐","丁未大吉","三阳开泰"];class b0{constructor(t){P(this,"manager");P(this,"greetingEl");P(this,"toastEl");P(this,"toolbarEl");P(this,"btnShowToolbar");P(this,"btnSound");P(this,"btnAutoCycle");P(this,"btnRotate");P(this,"btnFireworks");P(this,"shapeButtons",new Map);P(this,"themeDots",new Map);P(this,"qualitySelect");P(this,"statusTextEl");P(this,"modalBackdrop");P(this,"modalTextarea");P(this,"toolbarExpanded",!1);P(this,"toastTimer",0);P(this,"handleKeydown",t=>{const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable))return;const n=t.key.toLowerCase();if(t.code==="Space"){t.preventDefault();const s=this.manager.toggleAutoRotate();this.btnRotate.textContent=s?"❚❚":"▶",this.showToast(s?"已继续自动旋转":"已暂停自动旋转")}else if(n==="a"){const s=this.manager.toggleAutoCycleShapes();this.syncAutoCycle(s),this.showToast(s?"已开启形态自动切换（每 7 秒）":"已关闭形态自动切换")}else if(n==="n"&&this.manager.audio.getTrackCount()>1){const s=this.manager.audio.nextTrack();this.renderSoundIcon(!0),this.showToast(`正在播放：${s.name}`)}else if(n==="h")this.setToolbarExpanded(!this.toolbarExpanded);else if(n==="i")this.manager.replayIntro(),this.syncActiveShape("lantern"),this.showToast("重播星河聚灯开场动画");else if(n==="x"){const s=qn.indexOf(this.manager.getShapeId()),a=qn[(s+1)%qn.length];this.manager.setShape(a),this.syncActiveShape(a),this.showToast(`形态切换：${Yi[a]}`)}else n==="r"?(this.manager.resetCamera(),this.showToast("视角已重置")):n==="f"?this.toggleFullscreen():n==="m"&&this.handleToggleSound()});this.manager=t,this.greetingEl=document.getElementById("greeting"),this.toastEl=document.getElementById("toast"),this.restoreSavedPreferences();const e=document.createElement("div");e.className="top-corner-actions",this.btnShowToolbar=document.createElement("button"),this.btnShowToolbar.id="btn-toolbar-show",this.btnShowToolbar.type="button",this.btnShowToolbar.className="corner-btn",this.btnShowToolbar.setAttribute("aria-label","展开更多设置"),this.btnShowToolbar.title="展开更多控制 (H)",this.btnShowToolbar.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg><span>更多</span>',this.btnShowToolbar.addEventListener("click",()=>this.setToolbarExpanded(!0));const n=document.createElement("button");n.id="btn-music-next",n.type="button",n.className="corner-btn",n.setAttribute("aria-label","换歌"),n.title="切换下一首新春乐曲 (N)",n.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg><span>换歌</span>',n.addEventListener("click",()=>{const M=this.manager.audio.nextTrack();this.renderSoundIcon(!0),this.showToast(`正在播放：${M.name}`)}),this.btnSound=document.createElement("button"),this.btnSound.id="btn-sound",this.btnSound.type="button",this.btnSound.className="corner-btn icon-only",this.btnSound.setAttribute("aria-label","切换新春音乐与音效"),this.renderSoundIcon(this.manager.audio.isEnabled()),this.btnSound.addEventListener("click",()=>this.handleToggleSound()),this.manager.audio.setOnUnlock(M=>{this.renderSoundIcon(this.manager.audio.isEnabled()),this.showToast(`正在播放：${M}`)}),this.manager.audio.setOnTrackChange((M,L)=>{this.renderSoundIcon(this.manager.audio.isEnabled()),this.manager.audio.isEnabled()&&this.showToast(L==="fireworks"?`烟花秀配乐：${M}`:`顺序播放：${M}`)}),e.append(this.btnShowToolbar,n,this.btnSound),document.body.appendChild(e),this.toolbarEl=document.createElement("div"),this.toolbarEl.className="toolbar is-collapsed",this.toolbarEl.setAttribute("role","toolbar"),this.toolbarEl.setAttribute("aria-label","星河灯岁控制栏");const s=document.createElement("div");s.className="toolbar-row",this.btnRotate=this.createToolbarButton("❚❚","暂停/继续自动旋转 (Space)"),this.btnRotate.id="btn-rotate",this.btnRotate.addEventListener("click",()=>{const M=this.manager.toggleAutoRotate();this.btnRotate.textContent=M?"❚❚":"▶",this.showToast(M?"已继续自动旋转":"已暂停自动旋转")});const a=this.createToolbarButton("✦","重播星河聚合开场动画 (I)");a.id="btn-replay",a.addEventListener("click",()=>{this.manager.replayIntro(),this.syncActiveShape("lantern"),this.showToast("重播星河聚灯开场动画")});const o=document.createElement("div");o.className="shape-group",o.setAttribute("role","group"),o.setAttribute("aria-label","3D 粒子形态切换"),this.btnAutoCycle=document.createElement("button"),this.btnAutoCycle.id="btn-auto-cycle",this.btnAutoCycle.type="button",this.btnAutoCycle.className="tb-btn cycle-icon-btn active",this.btnAutoCycle.title="自动循环切换形态（每 7 秒）(A)",this.btnAutoCycle.setAttribute("aria-label","自动循环切换形态（每 7 秒）"),this.btnAutoCycle.setAttribute("aria-pressed","true"),this.btnAutoCycle.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',this.btnAutoCycle.addEventListener("click",()=>{const M=this.manager.toggleAutoCycleShapes();this.syncAutoCycle(M),this.showToast(M?"已开启形态自动循环（每 7 秒）":"已关闭形态自动循环")}),o.appendChild(this.btnAutoCycle);const r=document.createElement("span");r.className="shape-group-sep",r.setAttribute("aria-hidden","true"),o.appendChild(r);for(const M of qn){const L=this.createToolbarButton(Yi[M],`切换为${Yi[M]} (X 轮换)`);L.dataset.shape=M,M==="lantern"&&L.classList.add("active"),L.addEventListener("click",()=>{this.manager.setShape(M),this.syncActiveShape(M),this.showToast(`形态切换：${Yi[M]}`)}),this.shapeButtons.set(M,L),o.appendChild(L)}this.btnFireworks=this.createToolbarButton("烟花秀","触发 3-2-1 粒子倒计时与新春文字烟花秀"),this.btnFireworks.id="btn-fireworks",this.btnFireworks.addEventListener("click",()=>{this.manager.toggleFireworks()});const l=this.createToolbarButton("烟花词","自定义烟花轮播文字");l.id="btn-words",l.addEventListener("click",()=>this.openWordsModal());const c=document.createElement("div");c.id="theme-group",c.className="theme-group",c.setAttribute("role","group"),c.setAttribute("aria-label","国风配色主题");for(const M of Sm){const L=Ui[M],A=document.createElement("button");A.type="button",A.className="theme-dot"+(M==="crimsonGold"?" active":""),A.style.background=L.dotGradient,A.title=`主题：${L.name}`,A.setAttribute("aria-label",L.name),A.addEventListener("click",()=>{this.manager.setTheme(M),this.syncActiveTheme(M),this.showToast(`主题配色：${L.name}`)}),this.themeDots.set(M,A),c.appendChild(A)}const h=document.createElement("label");h.className="quality-wrap",h.textContent="画质",this.qualitySelect=document.createElement("select"),this.qualitySelect.id="select-quality",this.qualitySelect.className="quality-select",this.qualitySelect.setAttribute("aria-label","渲染画质");for(const M of Object.values(yr)){const L=document.createElement("option");L.value=M.id,L.textContent=M.label,M.id==="medium"&&(L.selected=!0),this.qualitySelect.appendChild(L)}this.qualitySelect.addEventListener("change",()=>{const M=this.qualitySelect.value;this.manager.setQuality(M),this.showToast(`渲染画质已切换为「${yr[M].label}」`)}),h.appendChild(this.qualitySelect);const u=this.createToolbarButton("重置","重置 3D 观察视角 (R)");u.id="btn-reset",u.addEventListener("click",()=>{this.manager.resetCamera(),this.showToast("视角已重置")});const d=this.createToolbarButton("全屏","切换全屏观赏 (F)");d.id="btn-full",d.addEventListener("click",()=>this.toggleFullscreen());const p=document.createElement("button");p.id="btn-toolbar-hide",p.type="button",p.className="toolbar-close-btn",p.title="关闭更多菜单 (H)",p.setAttribute("aria-label","关闭更多菜单"),p.textContent="X",p.addEventListener("click",()=>this.setToolbarExpanded(!1)),s.append(this.btnRotate,a,this.createDivider(),o,this.createDivider(),this.btnFireworks,l,this.createDivider(),c,this.createDivider(),h,this.createDivider(),u,d);const g=document.createElement("div");g.className="toolbar-status-row",this.statusTextEl=document.createElement("span"),this.statusTextEl.id="status",this.statusTextEl.className="status-text",this.statusTextEl.textContent="90,824 粒子 · 60 FPS",g.append(this.statusTextEl),this.toolbarEl.append(p,s,g),document.body.appendChild(this.toolbarEl);const v=document.createElement("div");v.className="shortcut-hint",v.setAttribute("aria-hidden","true"),v.textContent="拖拽旋转 · 滚轮缩放 · 快捷键 A 自动轮播 / Space 暂停 / X 切形态 / N 换歌 / M 静音 / H 收起",document.body.appendChild(v),this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop is-hidden";const m=document.createElement("div");m.className="modal-card",m.innerHTML=`
      <div class="modal-header">
        <h2 class="modal-title">自定义新春烟花文字</h2>
        <button type="button" class="modal-close" aria-label="关闭">&times;</button>
      </div>
      <p class="modal-desc">每行输入一个烟花词语（建议 2~6 字），开启烟花秀时将在夜空中依次绽放粒子文字烟花。</p>
    `,this.modalTextarea=document.createElement("textarea"),this.modalTextarea.className="modal-textarea",this.modalTextarea.placeholder=Da.join(`
`);const f=document.createElement("div");f.className="modal-actions";const T=document.createElement("button");T.type="button",T.className="modal-btn",T.textContent="恢复默认",T.addEventListener("click",()=>{this.modalTextarea.value=Da.join(`
`)});const S=document.createElement("button");S.type="button",S.className="modal-btn primary",S.textContent="保存并燃放",S.addEventListener("click",()=>{const M=this.modalTextarea.value.split(/[\n,，、]+/).map(A=>A.trim()).filter(Boolean),L=M.length>0?M:Da;this.manager.fireworks.setWords(L);try{localStorage.setItem(rl,JSON.stringify(L))}catch{}this.closeWordsModal(),this.manager.fireworks.isRunning()?this.showToast("已更新烟花文字序列"):this.manager.toggleFireworks()}),f.append(T,S),m.append(this.modalTextarea,f),this.modalBackdrop.appendChild(m),document.body.appendChild(this.modalBackdrop),m.querySelector(".modal-close")?.addEventListener("click",()=>this.closeWordsModal()),this.modalBackdrop.addEventListener("click",M=>{M.target===this.modalBackdrop&&this.closeWordsModal()}),window.addEventListener("keydown",this.handleKeydown),document.getElementById("scene")?.addEventListener("dblclick",()=>{this.manager.resetCamera(),this.showToast("视角已重置")})}createToolbarButton(t,e){const n=document.createElement("button");return n.type="button",n.className="tb-btn",n.textContent=t,n.title=e,n}createDivider(){const t=document.createElement("span");return t.className="toolbar-divider",t.setAttribute("aria-hidden","true"),t}restoreSavedPreferences(){try{const t=localStorage.getItem(rl);if(t){const e=JSON.parse(t);Array.isArray(e)&&e.length>0&&this.manager.fireworks.setWords(e.map(String))}}catch{}}renderSoundIcon(t){const e=this.manager.audio.getCurrentTrack().name;this.btnSound.classList.toggle("active",t),this.btnSound.setAttribute("aria-pressed",String(t)),this.btnSound.title=t?`新春音乐与音效已开启 · ${e}（点击静音 / M）`:"点击开启中国风新春音乐与烟花音效 (M)",this.btnSound.innerHTML=t?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13" opacity="0.45"/><circle cx="6" cy="18" r="3" opacity="0.45"/><circle cx="18" cy="16" r="3" opacity="0.45"/><line x1="3" y1="3" x2="21" y2="21"/></svg>'}handleToggleSound(){const t=this.manager.audio.toggle();this.renderSoundIcon(t),t?this.showToast(`正在播放：${this.manager.audio.getCurrentTrack().name}`):this.showToast("已关闭音乐与音效")}syncAutoCycle(t){this.btnAutoCycle.classList.toggle("active",t),this.btnAutoCycle.setAttribute("aria-pressed",String(t))}setToolbarExpanded(t){this.toolbarExpanded=t,this.toolbarEl.classList.toggle("is-collapsed",!t),this.btnShowToolbar.classList.toggle("is-hidden",t)}syncActiveShape(t){for(const[e,n]of this.shapeButtons)n.classList.toggle("active",e===t);this.updateGreetingVisibility(t,this.manager.fireworks.getPhase())}syncActiveTheme(t){for(const[e,n]of this.themeDots)n.classList.toggle("active",e===t)}syncFireworksPhase(t){const e=t!=="idle";this.btnFireworks.textContent=e?"停止烟花":"烟花秀",this.btnFireworks.classList.toggle("fireworks-active",e),this.btnFireworks.setAttribute("aria-pressed",String(e)),e?this.updateGreetingVisibility(this.manager.getShapeId(),t):this.syncActiveShape(this.manager.getShapeId())}updateGreetingVisibility(t,e){const n=t==="nebula"||e!=="idle";this.greetingEl.classList.toggle("is-hidden",n)}updateStatus(t){this.statusTextEl.textContent=`${t.particleCount.toLocaleString("en-US")} 粒子 · ${t.fps} FPS`}showToast(t){this.toastEl.textContent=t,this.toastEl.classList.add("is-visible"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible")},2200)}openWordsModal(){this.modalTextarea.value=this.manager.fireworks.getWords().join(`
`),this.modalBackdrop.classList.remove("is-hidden"),this.modalTextarea.focus()}closeWordsModal(){this.modalBackdrop.classList.add("is-hidden")}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}}async function A0(i=1200){"fonts"in document&&await Promise.race([Promise.all([document.fonts.ready,document.fonts.load('700 120px "Ma Shan Zheng"',"春吉").catch(()=>[]),document.fonts.load('400 48px "ZCOOL XiaoWei"',"羊年大吉贰零贰柒").catch(()=>[])]),new Promise(t=>window.setTimeout(t,i))])}async function w0(){await A0();const i=document.getElementById("scene");if(!i)return;let t=null;const e=new E0({canvas:i,onStatusUpdate:n=>{t?.updateStatus(n)},onFireworksPhaseChange:n=>{t?.syncFireworksPhase(n)},onShapeChange:(n,s)=>{if(t?.syncActiveShape(n),s){const a={lantern:"星河宫灯",year2027:"2027",goat:"丁未吉羊",nebula:"星云散开"};t?.showToast(`自动切换形态：${a[n]}`)}},onWordBurst:n=>{t?.showToast(`✦ ${n} ✦`)}});t=new b0(e),t.syncActiveShape(e.getShapeId()),t.syncActiveTheme(e.getThemeId()),requestAnimationFrame(()=>{e.audio.markSceneReady()})}w0();
