var Mh=Object.defineProperty;var vh=(i,t,e)=>t in i?Mh(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var W=(i,t,e)=>vh(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gr="170",is={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xh=0,rc=1,Sh=2,Rl=1,yh=2,Ln=3,oi=0,ze=1,Ne=2,ai=0,yi=1,Vn=2,cc=3,lc=4,Eh=5,vi=100,Th=101,bh=102,wh=103,Ah=104,Ch=200,Rh=201,Ph=202,Lh=203,Zo=204,$o=205,Dh=206,Ih=207,Uh=208,Nh=209,Fh=210,Oh=211,Bh=212,kh=213,zh=214,Ko=0,jo=1,Qo=2,rs=3,Jo=4,tr=5,er=6,nr=7,Pl=0,Hh=1,Gh=2,Hn=0,Vh=1,Wh=2,Xh=3,Yh=4,qh=5,Zh=6,$h=7,Ll=300,cs=301,ls=302,ir=303,sr=304,no=306,ar=1e3,qe=1001,or=1002,Ze=1003,Kh=1004,Zs=1005,Te=1006,fo=1007,Bn=1008,xn=1009,Dl=1010,Il=1011,Bs=1012,Vr=1013,Ei=1014,kn=1015,fs=1016,Wr=1017,Xr=1018,hs=1020,Ul=35902,Nl=1021,Fl=1022,Je=1023,Ol=1024,Bl=1025,ss=1026,us=1027,kl=1028,Yr=1029,zl=1030,qr=1031,Zr=1033,Na=33776,Fa=33777,Oa=33778,Ba=33779,rr=35840,cr=35841,lr=35842,hr=35843,ur=36196,dr=37492,fr=37496,pr=37808,mr=37809,gr=37810,_r=37811,Mr=37812,vr=37813,xr=37814,Sr=37815,yr=37816,Er=37817,Tr=37818,br=37819,wr=37820,Ar=37821,ka=36492,Cr=36494,Rr=36495,Hl=36283,Pr=36284,Lr=36285,Dr=36286,jh=3200,Qh=3201,Jh=0,tu=1,Nn="",Ye="srgb",ps="srgb-linear",io="linear",ee="srgb",Li=7680,hc=519,eu=512,nu=513,iu=514,Gl=515,su=516,au=517,ou=518,ru=519,uc=35044,cu=35048,dc="300 es",zn=2e3,Xa=2001;class Ci{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const n=s.slice(0);for(let a=0,o=n.length;a<o;a++)n[a].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],za=Math.PI/180,Ir=180/Math.PI;function Hs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[s&255]+Re[s>>8&255]+Re[s>>16&255]+Re[s>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function lu(i,t){return(i%t+t)%t}function po(i,t,e){return(1-e)*i+e*t}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hu={DEG2RAD:za};class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,s=this.y,n=t.elements;return this.x=n[0]*e+n[3]*s+n[6],this.y=n[1]*e+n[4]*s+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const s=Math.cos(e),n=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*s-o*n+t.x,this.y=a*n+o*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,s,n,a,o,r,h,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,n,a,o,r,h,c)}set(t,e,s,n,a,o,r,h,c){const l=this.elements;return l[0]=t,l[1]=n,l[2]=r,l[3]=e,l[4]=a,l[5]=h,l[6]=s,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,n=e.elements,a=this.elements,o=s[0],r=s[3],h=s[6],c=s[1],l=s[4],u=s[7],d=s[2],p=s[5],g=s[8],M=n[0],m=n[3],f=n[6],A=n[1],b=n[4],S=n[7],X=n[2],I=n[5],R=n[8];return a[0]=o*M+r*A+h*X,a[3]=o*m+r*b+h*I,a[6]=o*f+r*S+h*R,a[1]=c*M+l*A+u*X,a[4]=c*m+l*b+u*I,a[7]=c*f+l*S+u*R,a[2]=d*M+p*A+g*X,a[5]=d*m+p*b+g*I,a[8]=d*f+p*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],o=t[4],r=t[5],h=t[6],c=t[7],l=t[8];return e*o*l-e*r*c-s*a*l+s*r*h+n*a*c-n*o*h}invert(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],o=t[4],r=t[5],h=t[6],c=t[7],l=t[8],u=l*o-r*c,d=r*h-l*a,p=c*a-o*h,g=e*u+s*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return t[0]=u*M,t[1]=(n*c-l*s)*M,t[2]=(r*s-n*o)*M,t[3]=d*M,t[4]=(l*e-n*h)*M,t[5]=(n*a-r*e)*M,t[6]=p*M,t[7]=(s*h-c*e)*M,t[8]=(o*e-s*a)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,n,a,o,r){const h=Math.cos(a),c=Math.sin(a);return this.set(s*h,s*c,-s*(h*o+c*r)+o+t,-n*c,n*h,-n*(-c*o+h*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(mo.makeScale(t,e)),this}rotate(t){return this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,s=t.elements;for(let n=0;n<9;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const mo=new qt;function Vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){const i=ks("canvas");return i.style.display="block",i}const fc={};function Is(i){i in fc||(fc[i]=!0,console.warn(i))}function du(i,t,e){return new Promise(function(s,n){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:s()}}setTimeout(a,e)})}function fu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=as(i.r),i.g=as(i.g),i.b=as(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const pc=[.64,.33,.3,.6,.15,.06],mc=[.2126,.7152,.0722],gc=[.3127,.329],_c=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[ps]:{primaries:pc,whitePoint:gc,transfer:io,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:mc,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:pc,whitePoint:gc,transfer:ee,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:mc,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let Di;class mu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=ks("canvas")),Di.width=t.width,Di.height=t.height;const s=Di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ks("canvas");e.width=t.width,e.height=t.height;const s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const n=s.getImageData(0,0,t.width,t.height),a=n.data;for(let o=0;o<a.length;o++)a[o]=Gn(a[o]/255)*255;return s.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Gn(e[s]/255)*255):e[s]=Gn(e[s]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gu=0;class Wl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?a.push(go(n[o].image)):a.push(go(n[o]))}else a=go(n);s.url=a}return e||(t.images[this.uuid]=s),s}}function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _u=0;class Ce extends Ci{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,s=qe,n=qe,a=Te,o=Bn,r=Je,h=xn,c=Ce.DEFAULT_ANISOTROPY,l=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Hs(),this.name="",this.source=new Wl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=n,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=h,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case qe:t.x=t.x<0?0:1;break;case or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case qe:t.y=t.y<0?0:1;break;case or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Ll;Ce.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,s=0,n=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=s,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,n){return this.x=t,this.y=e,this.z=s,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,s=this.y,n=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*s+o[8]*n+o[12]*a,this.y=o[1]*e+o[5]*s+o[9]*n+o[13]*a,this.z=o[2]*e+o[6]*s+o[10]*n+o[14]*a,this.w=o[3]*e+o[7]*s+o[11]*n+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,s,n,a;const h=t.elements,c=h[0],l=h[4],u=h[8],d=h[1],p=h[5],g=h[9],M=h[2],m=h[6],f=h[10];if(Math.abs(l-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,S=(p+1)/2,X=(f+1)/2,I=(l+d)/4,R=(u+M)/4,U=(g+m)/4;return b>S&&b>X?b<.01?(s=0,n=.707106781,a=.707106781):(s=Math.sqrt(b),n=I/s,a=R/s):S>X?S<.01?(s=.707106781,n=0,a=.707106781):(n=Math.sqrt(S),s=I/n,a=U/n):X<.01?(s=.707106781,n=.707106781,a=0):(a=Math.sqrt(X),s=R/a,n=U/a),this.set(s,n,a,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-l)*(d-l));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-M)/A,this.z=(d-l)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mu extends Ci{constructor(t=1,e=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const n={width:t,height:e,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const a=new Ce(n,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);a.flipY=!1,a.generateMipmaps=s.generateMipmaps,a.internalFormat=s.internalFormat,this.textures=[];const o=s.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=s;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,n=t.textures.length;s<n;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vn extends Mu{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}}class Xl extends Ce{constructor(t=null,e=1,s=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends Ce{constructor(t=null,e=1,s=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ti{constructor(t=0,e=0,s=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=n}static slerpFlat(t,e,s,n,a,o,r){let h=s[n+0],c=s[n+1],l=s[n+2],u=s[n+3];const d=a[o+0],p=a[o+1],g=a[o+2],M=a[o+3];if(r===0){t[e+0]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=M;return}if(u!==M||h!==d||c!==p||l!==g){let m=1-r;const f=h*d+c*p+l*g+u*M,A=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const X=Math.sqrt(b),I=Math.atan2(X,f*A);m=Math.sin(m*I)/X,r=Math.sin(r*I)/X}const S=r*A;if(h=h*m+d*S,c=c*m+p*S,l=l*m+g*S,u=u*m+M*S,m===1-r){const X=1/Math.sqrt(h*h+c*c+l*l+u*u);h*=X,c*=X,l*=X,u*=X}}t[e]=h,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,s,n,a,o){const r=s[n],h=s[n+1],c=s[n+2],l=s[n+3],u=a[o],d=a[o+1],p=a[o+2],g=a[o+3];return t[e]=r*g+l*u+h*p-c*d,t[e+1]=h*g+l*d+c*u-r*p,t[e+2]=c*g+l*p+r*d-h*u,t[e+3]=l*g-r*u-h*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,n){return this._x=t,this._y=e,this._z=s,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const s=t._x,n=t._y,a=t._z,o=t._order,r=Math.cos,h=Math.sin,c=r(s/2),l=r(n/2),u=r(a/2),d=h(s/2),p=h(n/2),g=h(a/2);switch(o){case"XYZ":this._x=d*l*u+c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u-d*p*g;break;case"YXZ":this._x=d*l*u+c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u+d*p*g;break;case"ZXY":this._x=d*l*u-c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u-d*p*g;break;case"ZYX":this._x=d*l*u-c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u+d*p*g;break;case"YZX":this._x=d*l*u+c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u-d*p*g;break;case"XZY":this._x=d*l*u-c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const s=e/2,n=Math.sin(s);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,s=e[0],n=e[4],a=e[8],o=e[1],r=e[5],h=e[9],c=e[2],l=e[6],u=e[10],d=s+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-h)*p,this._y=(a-c)*p,this._z=(o-n)*p}else if(s>r&&s>u){const p=2*Math.sqrt(1+s-r-u);this._w=(l-h)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(a+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-s-u);this._w=(a-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(h+l)/p}else{const p=2*Math.sqrt(1+u-s-r);this._w=(o-n)/p,this._x=(a+c)/p,this._y=(h+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const s=this.angleTo(t);if(s===0)return this;const n=Math.min(1,e/s);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const s=t._x,n=t._y,a=t._z,o=t._w,r=e._x,h=e._y,c=e._z,l=e._w;return this._x=s*l+o*r+n*c-a*h,this._y=n*l+o*h+a*r-s*c,this._z=a*l+o*c+s*h-n*r,this._w=o*l-s*r-n*h-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const s=this._x,n=this._y,a=this._z,o=this._w;let r=o*t._w+s*t._x+n*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=s,this._y=n,this._z=a,this;const h=1-r*r;if(h<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*s+e*this._x,this._y=p*n+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(h),l=Math.atan2(c,r),u=Math.sin((1-e)*l)/c,d=Math.sin(e*l)/c;return this._w=o*u+this._w*d,this._x=s*u+this._x*d,this._y=n*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),n=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class st{constructor(t=0,e=0,s=0){st.prototype.isVector3=!0,this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,s=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*s+a[6]*n,this.y=a[1]*e+a[4]*s+a[7]*n,this.z=a[2]*e+a[5]*s+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,s=this.y,n=this.z,a=t.elements,o=1/(a[3]*e+a[7]*s+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*s+a[8]*n+a[12])*o,this.y=(a[1]*e+a[5]*s+a[9]*n+a[13])*o,this.z=(a[2]*e+a[6]*s+a[10]*n+a[14])*o,this}applyQuaternion(t){const e=this.x,s=this.y,n=this.z,a=t.x,o=t.y,r=t.z,h=t.w,c=2*(o*n-r*s),l=2*(r*e-a*n),u=2*(a*s-o*e);return this.x=e+h*c+o*u-r*l,this.y=s+h*l+r*c-a*u,this.z=n+h*u+a*l-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,s=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*s+a[8]*n,this.y=a[1]*e+a[5]*s+a[9]*n,this.z=a[2]*e+a[6]*s+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(e,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const s=t.x,n=t.y,a=t.z,o=e.x,r=e.y,h=e.z;return this.x=n*h-a*r,this.y=a*o-s*h,this.z=s*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const s=this.dot(t)/e;return Math.acos(Ue(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return e*e+s*s+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){const n=Math.sin(e)*t;return this.x=n*Math.sin(s),this.y=Math.cos(e)*t,this.z=n*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new st,vc=new Ti;class Gs{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const s=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const a=s.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,sn):sn.fromBufferAttribute(a,o),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$s.copy(s.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}const n=t.children;for(let a=0,o=n.length;a<o;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),Ks.subVectors(this.max,ys),Ii.subVectors(t.a,ys),Ui.subVectors(t.b,ys),Ni.subVectors(t.c,ys),qn.subVectors(Ui,Ii),Zn.subVectors(Ni,Ui),li.subVectors(Ii,Ni);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-li.z,li.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];return!Mo(e,Ii,Ui,Ni,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,Ii,Ui,Ni,Ks))?!1:(js.crossVectors(qn,Zn),e=[js.x,js.y,js.z],Mo(e,Ii,Ui,Ni,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new st,new st,new st,new st,new st,new st,new st,new st],sn=new st,$s=new Gs,Ii=new st,Ui=new st,Ni=new st,qn=new st,Zn=new st,li=new st,ys=new st,Ks=new st,js=new st,hi=new st;function Mo(i,t,e,s,n){for(let a=0,o=i.length-3;a<=o;a+=3){hi.fromArray(i,a);const r=n.x*Math.abs(hi.x)+n.y*Math.abs(hi.y)+n.z*Math.abs(hi.z),h=t.dot(hi),c=e.dot(hi),l=s.dot(hi);if(Math.max(-Math.max(h,c,l),Math.min(h,c,l))>r)return!1}return!0}const xu=new Gs,Es=new st,vo=new st;class so{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const s=this.center;e!==void 0?s.copy(e):xu.setFromPoints(t).getCenter(s);let n=0;for(let a=0,o=t.length;a<o;a++)n=Math.max(n,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const s=Math.sqrt(e),n=(s-this.radius)*.5;this.center.addScaledVector(Es,n/s),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(vo)),this.expandByPoint(Es.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new st,xo=new st,Qs=new st,$n=new st,So=new st,Js=new st,yo=new st;class ao{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,s,n){xo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(xo);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),r=$n.dot(this.direction),h=-$n.dot(Qs),c=$n.lengthSq(),l=Math.abs(1-o*o);let u,d,p,g;if(l>0)if(u=o*h-r,d=o*r-h,g=a*l,u>=0)if(d>=-g)if(d<=g){const M=1/l;u*=M,d*=M,p=u*(u+o*d+2*r)+d*(o*u+d+2*h)+c}else d=a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*h)+c;else d=-a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*h)+c;else d<=-g?(u=Math.max(0,-(-o*a+r)),d=u>0?-a:Math.min(Math.max(-a,-h),a),p=-u*u+d*(d+2*h)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-h),a),p=d*(d+2*h)+c):(u=Math.max(0,-(o*a+r)),d=u>0?a:Math.min(Math.max(-a,-h),a),p=-u*u+d*(d+2*h)+c);else d=o>0?-a:a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*h)+c;return s&&s.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(xo).addScaledVector(Qs,d),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const s=Tn.dot(this.direction),n=Tn.dot(Tn)-s*s,a=t.radius*t.radius;if(n>a)return null;const o=Math.sqrt(a-n),r=s-o,h=s+o;return h<0?null:r<0?this.at(h,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){const s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,n,a,o,r,h;const c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(s=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(s=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),l>=0?(a=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(a=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),s>o||a>n||((a>s||isNaN(s))&&(s=a),(o<n||isNaN(n))&&(n=o),u>=0?(r=(t.min.z-d.z)*u,h=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,h=(t.min.z-d.z)*u),s>h||r>n)||((r>s||s!==s)&&(s=r),(h<n||n!==n)&&(n=h),n<0)?null:this.at(s>=0?s:n,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,s,n,a){So.subVectors(e,t),Js.subVectors(s,t),yo.crossVectors(So,Js);let o=this.direction.dot(yo),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;$n.subVectors(this.origin,t);const h=r*this.direction.dot(Js.crossVectors($n,Js));if(h<0)return null;const c=r*this.direction.dot(So.cross($n));if(c<0||h+c>o)return null;const l=-r*$n.dot(yo);return l<0?null:this.at(l/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,s,n,a,o,r,h,c,l,u,d,p,g,M,m){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,n,a,o,r,h,c,l,u,d,p,g,M,m)}set(t,e,s,n,a,o,r,h,c,l,u,d,p,g,M,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=s,f[12]=n,f[1]=a,f[5]=o,f[9]=r,f[13]=h,f[2]=c,f[6]=l,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=M,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){const e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,s=t.elements,n=1/Fi.setFromMatrixColumn(t,0).length(),a=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=s[0]*n,e[1]=s[1]*n,e[2]=s[2]*n,e[3]=0,e[4]=s[4]*a,e[5]=s[5]*a,e[6]=s[6]*a,e[7]=0,e[8]=s[8]*o,e[9]=s[9]*o,e[10]=s[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,s=t.x,n=t.y,a=t.z,o=Math.cos(s),r=Math.sin(s),h=Math.cos(n),c=Math.sin(n),l=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=o*l,p=o*u,g=r*l,M=r*u;e[0]=h*l,e[4]=-h*u,e[8]=c,e[1]=p+g*c,e[5]=d-M*c,e[9]=-r*h,e[2]=M-d*c,e[6]=g+p*c,e[10]=o*h}else if(t.order==="YXZ"){const d=h*l,p=h*u,g=c*l,M=c*u;e[0]=d+M*r,e[4]=g*r-p,e[8]=o*c,e[1]=o*u,e[5]=o*l,e[9]=-r,e[2]=p*r-g,e[6]=M+d*r,e[10]=o*h}else if(t.order==="ZXY"){const d=h*l,p=h*u,g=c*l,M=c*u;e[0]=d-M*r,e[4]=-o*u,e[8]=g+p*r,e[1]=p+g*r,e[5]=o*l,e[9]=M-d*r,e[2]=-o*c,e[6]=r,e[10]=o*h}else if(t.order==="ZYX"){const d=o*l,p=o*u,g=r*l,M=r*u;e[0]=h*l,e[4]=g*c-p,e[8]=d*c+M,e[1]=h*u,e[5]=M*c+d,e[9]=p*c-g,e[2]=-c,e[6]=r*h,e[10]=o*h}else if(t.order==="YZX"){const d=o*h,p=o*c,g=r*h,M=r*c;e[0]=h*l,e[4]=M-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*l,e[9]=-r*l,e[2]=-c*l,e[6]=p*u+g,e[10]=d-M*u}else if(t.order==="XZY"){const d=o*h,p=o*c,g=r*h,M=r*c;e[0]=h*l,e[4]=-u,e[8]=c*l,e[1]=d*u+M,e[5]=o*l,e[9]=p*u-g,e[2]=g*u-p,e[6]=r*l,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,yu)}lookAt(t,e,s){const n=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Kn.crossVectors(s,We),Kn.lengthSq()===0&&(Math.abs(s.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Kn.crossVectors(s,We)),Kn.normalize(),ta.crossVectors(We,Kn),n[0]=Kn.x,n[4]=ta.x,n[8]=We.x,n[1]=Kn.y,n[5]=ta.y,n[9]=We.y,n[2]=Kn.z,n[6]=ta.z,n[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const s=t.elements,n=e.elements,a=this.elements,o=s[0],r=s[4],h=s[8],c=s[12],l=s[1],u=s[5],d=s[9],p=s[13],g=s[2],M=s[6],m=s[10],f=s[14],A=s[3],b=s[7],S=s[11],X=s[15],I=n[0],R=n[4],U=n[8],T=n[12],_=n[1],O=n[5],j=n[9],tt=n[13],H=n[2],y=n[6],L=n[10],z=n[14],D=n[3],$=n[7],P=n[11],E=n[15];return a[0]=o*I+r*_+h*H+c*D,a[4]=o*R+r*O+h*y+c*$,a[8]=o*U+r*j+h*L+c*P,a[12]=o*T+r*tt+h*z+c*E,a[1]=l*I+u*_+d*H+p*D,a[5]=l*R+u*O+d*y+p*$,a[9]=l*U+u*j+d*L+p*P,a[13]=l*T+u*tt+d*z+p*E,a[2]=g*I+M*_+m*H+f*D,a[6]=g*R+M*O+m*y+f*$,a[10]=g*U+M*j+m*L+f*P,a[14]=g*T+M*tt+m*z+f*E,a[3]=A*I+b*_+S*H+X*D,a[7]=A*R+b*O+S*y+X*$,a[11]=A*U+b*j+S*L+X*P,a[15]=A*T+b*tt+S*z+X*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],s=t[4],n=t[8],a=t[12],o=t[1],r=t[5],h=t[9],c=t[13],l=t[2],u=t[6],d=t[10],p=t[14],g=t[3],M=t[7],m=t[11],f=t[15];return g*(+a*h*u-n*c*u-a*r*d+s*c*d+n*r*p-s*h*p)+M*(+e*h*p-e*c*d+a*o*d-n*o*p+n*c*l-a*h*l)+m*(+e*c*u-e*r*p-a*o*u+s*o*p+a*r*l-s*c*l)+f*(-n*r*l-e*h*u+e*r*d+n*o*u-s*o*d+s*h*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=s),this}invert(){const t=this.elements,e=t[0],s=t[1],n=t[2],a=t[3],o=t[4],r=t[5],h=t[6],c=t[7],l=t[8],u=t[9],d=t[10],p=t[11],g=t[12],M=t[13],m=t[14],f=t[15],A=u*m*c-M*d*c+M*h*p-r*m*p-u*h*f+r*d*f,b=g*d*c-l*m*c-g*h*p+o*m*p+l*h*f-o*d*f,S=l*M*c-g*u*c+g*r*p-o*M*p-l*r*f+o*u*f,X=g*u*h-l*M*h-g*r*d+o*M*d+l*r*m-o*u*m,I=e*A+s*b+n*S+a*X;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/I;return t[0]=A*R,t[1]=(M*d*a-u*m*a-M*n*p+s*m*p+u*n*f-s*d*f)*R,t[2]=(r*m*a-M*h*a+M*n*c-s*m*c-r*n*f+s*h*f)*R,t[3]=(u*h*a-r*d*a-u*n*c+s*d*c+r*n*p-s*h*p)*R,t[4]=b*R,t[5]=(l*m*a-g*d*a+g*n*p-e*m*p-l*n*f+e*d*f)*R,t[6]=(g*h*a-o*m*a-g*n*c+e*m*c+o*n*f-e*h*f)*R,t[7]=(o*d*a-l*h*a+l*n*c-e*d*c-o*n*p+e*h*p)*R,t[8]=S*R,t[9]=(g*u*a-l*M*a-g*s*p+e*M*p+l*s*f-e*u*f)*R,t[10]=(o*M*a-g*r*a+g*s*c-e*M*c-o*s*f+e*r*f)*R,t[11]=(l*r*a-o*u*a-l*s*c+e*u*c+o*s*p-e*r*p)*R,t[12]=X*R,t[13]=(l*M*n-g*u*n+g*s*d-e*M*d-l*s*m+e*u*m)*R,t[14]=(g*r*n-o*M*n-g*s*h+e*M*h+o*s*m-e*r*m)*R,t[15]=(o*u*n-l*r*n+l*s*h-e*u*h-o*s*d+e*r*d)*R,this}scale(t){const e=this.elements,s=t.x,n=t.y,a=t.z;return e[0]*=s,e[4]*=n,e[8]*=a,e[1]*=s,e[5]*=n,e[9]*=a,e[2]*=s,e[6]*=n,e[10]*=a,e[3]*=s,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,n))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const s=Math.cos(e),n=Math.sin(e),a=1-s,o=t.x,r=t.y,h=t.z,c=a*o,l=a*r;return this.set(c*o+s,c*r-n*h,c*h+n*r,0,c*r+n*h,l*r+s,l*h-n*o,0,c*h-n*r,l*h+n*o,a*h*h+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,n,a,o){return this.set(1,s,a,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,s){const n=this.elements,a=e._x,o=e._y,r=e._z,h=e._w,c=a+a,l=o+o,u=r+r,d=a*c,p=a*l,g=a*u,M=o*l,m=o*u,f=r*u,A=h*c,b=h*l,S=h*u,X=s.x,I=s.y,R=s.z;return n[0]=(1-(M+f))*X,n[1]=(p+S)*X,n[2]=(g-b)*X,n[3]=0,n[4]=(p-S)*I,n[5]=(1-(d+f))*I,n[6]=(m+A)*I,n[7]=0,n[8]=(g+b)*R,n[9]=(m-A)*R,n[10]=(1-(d+M))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,s){const n=this.elements;let a=Fi.set(n[0],n[1],n[2]).length();const o=Fi.set(n[4],n[5],n[6]).length(),r=Fi.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],an.copy(this);const c=1/a,l=1/o,u=1/r;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=l,an.elements[5]*=l,an.elements[6]*=l,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),s.x=a,s.y=o,s.z=r,this}makePerspective(t,e,s,n,a,o,r=zn){const h=this.elements,c=2*a/(e-t),l=2*a/(s-n),u=(e+t)/(e-t),d=(s+n)/(s-n);let p,g;if(r===zn)p=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===Xa)p=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=l,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,s,n,a,o,r=zn){const h=this.elements,c=1/(e-t),l=1/(s-n),u=1/(o-a),d=(e+t)*c,p=(s+n)*l;let g,M;if(r===zn)g=(o+a)*u,M=-2*u;else if(r===Xa)g=a*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-d,h[1]=0,h[5]=2*l,h[9]=0,h[13]=-p,h[2]=0,h[6]=0,h[10]=M,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,s=t.elements;for(let n=0;n<16;n++)if(e[n]!==s[n])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){const s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}}const Fi=new st,an=new ce,Su=new st(0,0,0),yu=new st(1,1,1),Kn=new st,ta=new st,We=new st,xc=new ce,Sc=new Ti;class Wn{constructor(t=0,e=0,s=0,n=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,n=this._order){return this._x=t,this._y=e,this._z=s,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){const n=t.elements,a=n[0],o=n[4],r=n[8],h=n[1],c=n[5],l=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class $r{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Eu=0;const yc=new st,Oi=new Ti,bn=new ce,ea=new st,Ts=new st,Tu=new st,bu=new Ti,Ec=new st(1,0,0),Tc=new st(0,1,0),bc=new st(0,0,1),wc={type:"added"},wu={type:"removed"},Bi={type:"childadded",child:null},Eo={type:"childremoved",child:null};class He extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new st,e=new Wn,s=new Ti,n=new st(1,1,1);function a(){s.setFromEuler(e,!1)}function o(){e.setFromQuaternion(s,void 0,!1)}e._onChange(a),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?ea.copy(t):ea.set(t,e,s);const n=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Ts,ea,this.up):bn.lookAt(ea,Ts,this.up),this.quaternion.setFromRotationMatrix(bn),n&&(bn.extractRotation(n.matrixWorld),Oi.setFromRotationMatrix(bn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),Eo.child=t,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,n=this.children.length;s<n;s++){const o=this.children[s].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let s=0,n=e.length;s<n;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const h=r.shapes;if(Array.isArray(h))for(let c=0,l=h.length;c<l;c++){const u=h[c];a(t.shapes,u)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let h=0,c=this.material.length;h<c;h++)r.push(a(t.materials,this.material[h]));n.material=r}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const h=this.animations[r];n.animations.push(a(t.animations,h))}}if(e){const r=o(t.geometries),h=o(t.materials),c=o(t.textures),l=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);r.length>0&&(s.geometries=r),h.length>0&&(s.materials=h),c.length>0&&(s.textures=c),l.length>0&&(s.images=l),u.length>0&&(s.shapes=u),d.length>0&&(s.skeletons=d),p.length>0&&(s.animations=p),g.length>0&&(s.nodes=g)}return s.object=n,s;function o(r){const h=[];for(const c in r){const l=r[c];delete l.metadata,h.push(l)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){const n=t.children[s];this.add(n.clone())}return this}}He.DEFAULT_UP=new st(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new st,wn=new st,To=new st,An=new st,ki=new st,zi=new st,Ac=new st,bo=new st,wo=new st,Ao=new st,Co=new he,Ro=new he,Po=new he;class fn{constructor(t=new st,e=new st,s=new st){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,n){n.subVectors(s,e),on.subVectors(t,e),n.cross(on);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,s,n,a){on.subVectors(n,e),wn.subVectors(s,e),To.subVectors(t,e);const o=on.dot(on),r=on.dot(wn),h=on.dot(To),c=wn.dot(wn),l=wn.dot(To),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(c*h-r*l)*d,g=(o*l-r*h)*d;return a.set(1-p-g,g,p)}static containsPoint(t,e,s,n){return this.getBarycoord(t,e,s,n,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,s,n,a,o,r,h){return this.getBarycoord(t,e,s,n,An)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,An.x),h.addScaledVector(o,An.y),h.addScaledVector(r,An.z),h)}static getInterpolatedAttribute(t,e,s,n,a,o){return Co.setScalar(0),Ro.setScalar(0),Po.setScalar(0),Co.fromBufferAttribute(t,e),Ro.fromBufferAttribute(t,s),Po.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Co,a.x),o.addScaledVector(Ro,a.y),o.addScaledVector(Po,a.z),o}static isFrontFacing(t,e,s,n){return on.subVectors(s,e),wn.subVectors(t,e),on.cross(wn).dot(n)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,n){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,s,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),on.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,n,a){return fn.getInterpolation(t,this.a,this.b,this.c,e,s,n,a)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const s=this.a,n=this.b,a=this.c;let o,r;ki.subVectors(n,s),zi.subVectors(a,s),bo.subVectors(t,s);const h=ki.dot(bo),c=zi.dot(bo);if(h<=0&&c<=0)return e.copy(s);wo.subVectors(t,n);const l=ki.dot(wo),u=zi.dot(wo);if(l>=0&&u<=l)return e.copy(n);const d=h*u-l*c;if(d<=0&&h>=0&&l<=0)return o=h/(h-l),e.copy(s).addScaledVector(ki,o);Ao.subVectors(t,a);const p=ki.dot(Ao),g=zi.dot(Ao);if(g>=0&&p<=g)return e.copy(a);const M=p*c-h*g;if(M<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(s).addScaledVector(zi,r);const m=l*g-p*u;if(m<=0&&u-l>=0&&p-g>=0)return Ac.subVectors(a,n),r=(u-l)/(u-l+(p-g)),e.copy(n).addScaledVector(Ac,r);const f=1/(m+M+d);return o=M*f,r=d*f,e.copy(s).addScaledVector(ki,o).addScaledVector(zi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},na={h:0,s:0,l:0};function Lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,s,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=s,$t.toWorkingColorSpace(this,n),this}setHSL(t,e,s,n=$t.workingColorSpace){if(t=lu(t,1),e=Ue(e,0,1),s=Ue(s,0,1),e===0)this.r=this.g=this.b=s;else{const a=s<=.5?s*(1+e):s+e-s*e,o=2*s-a;this.r=Lo(o,a,t+1/3),this.g=Lo(o,a,t),this.b=Lo(o,a,t-1/3)}return $t.toWorkingColorSpace(this,n),this}setStyle(t,e=Ye){function s(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const s=Yl[t.toLowerCase()];return s!==void 0?this.setHex(s,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return $t.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Ue(Pe.r*255,0,255))*65536+Math.round(Ue(Pe.g*255,0,255))*256+Math.round(Ue(Pe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Pe.copy(this),e);const s=Pe.r,n=Pe.g,a=Pe.b,o=Math.max(s,n,a),r=Math.min(s,n,a);let h,c;const l=(r+o)/2;if(r===o)h=0,c=0;else{const u=o-r;switch(c=l<=.5?u/(o+r):u/(2-o-r),o){case s:h=(n-a)/u+(n<a?6:0);break;case n:h=(a-s)/u+2;break;case a:h=(s-n)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=l,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Ye){$t.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,s=Pe.g,n=Pe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(n*255)})`}offsetHSL(t,e,s){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(na);const s=po(jn.h,na.h,e),n=po(jn.s,na.s,e),a=po(jn.l,na.l,e);return this.setHSL(s,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,s=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*s+a[6]*n,this.g=a[1]*e+a[4]*s+a[7]*n,this.b=a[2]*e+a[5]*s+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new Gt;Gt.NAMES=Yl;let Au=0;class Vs extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Hs(),this.name="",this.blending=yi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=$o,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const s=t[e];if(s===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(s):n&&n.isVector3&&s&&s.isVector3?n.copy(s):this[e]=s}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(s.blending=this.blending),this.side!==oi&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Zo&&(s.blendSrc=this.blendSrc),this.blendDst!==$o&&(s.blendDst=this.blendDst),this.blendEquation!==vi&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function n(a){const o=[];for(const r in a){const h=a[r];delete h.metadata,o.push(h)}return o}if(e){const a=n(t.textures),o=n(t.images);a.length>0&&(s.textures=a),o.length>0&&(s.images=o)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let s=null;if(e!==null){const n=e.length;s=new Array(n);for(let a=0;a!==n;++a)s[a]=e[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ri extends Vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=new st,ia=new Wt;class zt{constructor(t,e,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=uc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[s+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=Ss(s,this.array)),s}setComponent(t,e,s){return this.normalized&&(s=Oe(s,this.array)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),s=Oe(s,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this}setXYZW(t,e,s,n,a){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),s=Oe(s,this.array),n=Oe(n,this.array),a=Oe(a,this.array)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class ql extends zt{constructor(t,e,s){super(new Uint16Array(t),e,s)}}class Zl extends zt{constructor(t,e,s){super(new Uint32Array(t),e,s)}}class tn extends zt{constructor(t,e,s){super(new Float32Array(t),e,s)}}let Cu=0;const Ke=new ce,Do=new He,Hi=new st,Xe=new Gs,bs=new Gs,Se=new st;class ue extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?Zl:ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const a=new qt().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,s){return Ke.makeTranslation(t,e,s),this.applyMatrix4(Ke),this}scale(t,e,s){return Ke.makeScale(t,e,s),this.applyMatrix4(Ke),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const s=[];for(let n=0,a=t.length;n<a;n++){const o=t[n];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tn(s,3))}else{for(let s=0,n=e.count;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,n=e.length;s<n;s++){const a=e[s];Xe.setFromBufferAttribute(a),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){const s=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];bs.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(Xe.min,bs.min),Xe.expandByPoint(Se),Se.addVectors(Xe.max,bs.max),Xe.expandByPoint(Se)):(Xe.expandByPoint(bs.min),Xe.expandByPoint(bs.max))}Xe.getCenter(s);let n=0;for(let a=0,o=t.count;a<o;a++)Se.fromBufferAttribute(t,a),n=Math.max(n,s.distanceToSquared(Se));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],h=this.morphTargetsRelative;for(let c=0,l=r.count;c<l;c++)Se.fromBufferAttribute(r,c),h&&(Hi.fromBufferAttribute(t,c),Se.add(Hi)),n=Math.max(n,s.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*s.count),4));const o=this.getAttribute("tangent"),r=[],h=[];for(let U=0;U<s.count;U++)r[U]=new st,h[U]=new st;const c=new st,l=new st,u=new st,d=new Wt,p=new Wt,g=new Wt,M=new st,m=new st;function f(U,T,_){c.fromBufferAttribute(s,U),l.fromBufferAttribute(s,T),u.fromBufferAttribute(s,_),d.fromBufferAttribute(a,U),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,_),l.sub(c),u.sub(c),p.sub(d),g.sub(d);const O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(M.copy(l).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(l,-g.x).multiplyScalar(O),r[U].add(M),r[T].add(M),r[_].add(M),h[U].add(m),h[T].add(m),h[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,T=A.length;U<T;++U){const _=A[U],O=_.start,j=_.count;for(let tt=O,H=O+j;tt<H;tt+=3)f(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const b=new st,S=new st,X=new st,I=new st;function R(U){X.fromBufferAttribute(n,U),I.copy(X);const T=r[U];b.copy(T),b.sub(X.multiplyScalar(X.dot(T))).normalize(),S.crossVectors(I,T);const O=S.dot(h[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,O)}for(let U=0,T=A.length;U<T;++U){const _=A[U],O=_.start,j=_.count;for(let tt=O,H=O+j;tt<H;tt+=3)R(t.getX(tt+0)),R(t.getX(tt+1)),R(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let d=0,p=s.count;d<p;d++)s.setXYZ(d,0,0,0);const n=new st,a=new st,o=new st,r=new st,h=new st,c=new st,l=new st,u=new st;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),l.subVectors(o,a),u.subVectors(n,a),l.cross(u),r.fromBufferAttribute(s,g),h.fromBufferAttribute(s,M),c.fromBufferAttribute(s,m),r.add(l),h.add(l),c.add(l),s.setXYZ(g,r.x,r.y,r.z),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,a),u.subVectors(n,a),l.cross(u),s.setXYZ(d+0,l.x,l.y,l.z),s.setXYZ(d+1,l.x,l.y,l.z),s.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(r,h){const c=r.array,l=r.itemSize,u=r.normalized,d=new c.constructor(h.length*l);let p=0,g=0;for(let M=0,m=h.length;M<m;M++){r.isInterleavedBufferAttribute?p=h[M]*r.data.stride+r.offset:p=h[M]*l;for(let f=0;f<l;f++)d[g++]=c[p++]}return new zt(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,s=this.index.array,n=this.attributes;for(const r in n){const h=n[r],c=t(h,s);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const h=[],c=a[r];for(let l=0,u=c.length;l<u;l++){const d=c[l],p=t(d,s);h.push(p)}e.morphAttributes[r]=h}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,h=o.length;r<h;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const s=this.attributes;for(const h in s){const c=s[h];t.data.attributes[h]=c.toJSON(t.data)}const n={};let a=!1;for(const h in this.morphAttributes){const c=this.morphAttributes[h],l=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];l.push(p.toJSON(t.data))}l.length>0&&(n[h]=l,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(e));const n=t.attributes;for(const c in n){const l=n[c];this.setAttribute(c,l.clone(e))}const a=t.morphAttributes;for(const c in a){const l=[],u=a[c];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,l=o.length;c<l;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cc=new ce,ui=new ao,sa=new so,Rc=new st,aa=new st,oa=new st,ra=new st,Io=new st,ca=new st,Pc=new st,la=new st;class Ae extends He{constructor(t=new ue,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=n.length;a<o;a++){const r=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const s=this.geometry,n=s.attributes.position,a=s.morphAttributes.position,o=s.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(a&&r){ca.set(0,0,0);for(let h=0,c=a.length;h<c;h++){const l=r[h],u=a[h];l!==0&&(Io.fromBufferAttribute(u,t),o?ca.addScaledVector(Io,l):ca.addScaledVector(Io.sub(e),l))}e.add(ca)}return e}raycast(t,e){const s=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sa.copy(s.boundingSphere),sa.applyMatrix4(a),ui.copy(t.ray).recast(t.near),!(sa.containsPoint(ui.origin)===!1&&(ui.intersectSphere(sa,Rc)===null||ui.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Cc.copy(a).invert(),ui.copy(t.ray).applyMatrix4(Cc),!(s.boundingBox!==null&&ui.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,s){let n;const a=this.geometry,o=this.material,r=a.index,h=a.attributes.position,c=a.attributes.uv,l=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),b=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,X=b;S<X;S+=3){const I=r.getX(S),R=r.getX(S+1),U=r.getX(S+2);n=ha(this,f,t,s,c,l,u,I,R,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),M=Math.min(r.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const A=r.getX(m),b=r.getX(m+1),S=r.getX(m+2);n=ha(this,o,t,s,c,l,u,A,b,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(h!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){const m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),b=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,X=b;S<X;S+=3){const I=S,R=S+1,U=S+2;n=ha(this,f,t,s,c,l,u,I,R,U),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),M=Math.min(h.count,p.start+p.count);for(let m=g,f=M;m<f;m+=3){const A=m,b=m+1,S=m+2;n=ha(this,o,t,s,c,l,u,A,b,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Ru(i,t,e,s,n,a,o,r){let h;if(t.side===ze?h=s.intersectTriangle(o,a,n,!0,r):h=s.intersectTriangle(n,a,o,t.side===oi,r),h===null)return null;la.copy(r),la.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ha(i,t,e,s,n,a,o,r,h,c){i.getVertexPosition(r,aa),i.getVertexPosition(h,oa),i.getVertexPosition(c,ra);const l=Ru(i,t,e,s,aa,oa,ra,Pc);if(l){const u=new st;fn.getBarycoord(Pc,aa,oa,ra,u),n&&(l.uv=fn.getInterpolatedAttribute(n,r,h,c,u,new Wt)),a&&(l.uv1=fn.getInterpolatedAttribute(a,r,h,c,u,new Wt)),o&&(l.normal=fn.getInterpolatedAttribute(o,r,h,c,u,new st),l.normal.dot(s.direction)>0&&l.normal.multiplyScalar(-1));const d={a:r,b:h,c,normal:new st,materialIndex:0};fn.getNormal(aa,oa,ra,d.normal),l.face=d,l.barycoord=u}return l}class Ws extends ue{constructor(t=1,e=1,s=1,n=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:n,heightSegments:a,depthSegments:o};const r=this;n=Math.floor(n),a=Math.floor(a),o=Math.floor(o);const h=[],c=[],l=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,s,e,t,o,a,0),g("z","y","x",1,-1,s,e,-t,o,a,1),g("x","z","y",1,1,t,s,e,n,o,2),g("x","z","y",1,-1,t,s,-e,n,o,3),g("x","y","z",1,-1,t,e,s,n,a,4),g("x","y","z",-1,-1,t,e,-s,n,a,5),this.setIndex(h),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(u,2));function g(M,m,f,A,b,S,X,I,R,U,T){const _=S/R,O=X/U,j=S/2,tt=X/2,H=I/2,y=R+1,L=U+1;let z=0,D=0;const $=new st;for(let P=0;P<L;P++){const E=P*O-tt;for(let N=0;N<y;N++){const V=N*_-j;$[M]=V*A,$[m]=E*b,$[f]=H,c.push($.x,$.y,$.z),$[M]=0,$[m]=0,$[f]=I>0?1:-1,l.push($.x,$.y,$.z),u.push(N/R),u.push(1-P/U),z+=1}}for(let P=0;P<U;P++)for(let E=0;E<R;E++){const N=d+E+y*P,V=d+E+y*(P+1),v=d+(E+1)+y*(P+1),w=d+(E+1)+y*P;h.push(N,V,w),h.push(V,v,w),D+=6}r.addGroup(p,D,T),p+=D,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const s in i[e]){const n=i[e][s];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=n.clone():Array.isArray(n)?t[e][s]=n.slice():t[e][s]=n}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const s=ds(i[e]);for(const n in s)t[n]=s[n]}return t}function Pu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const Lu={clone:ds,merge:De};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fe extends Vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const s={};for(const n in this.extensions)this.extensions[n]===!0&&(s[n]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}}class Kl extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new st,Lc=new Wt,Dc=new Wt;class je extends Kl{constructor(t=50,e=1,s=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,s,n,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(za*.5*this.fov)/this.zoom,s=2*e,n=this.aspect*s,a=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const h=o.fullWidth,c=o.fullHeight;a+=o.offsetX*n/h,e-=o.offsetY*s/c,n*=o.width/h,s*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class Uu extends He{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new je(Gi,Vi,t,e);n.layers=this.layers,this.add(n);const a=new je(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const o=new je(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const r=new je(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const h=new je(Gi,Vi,t,e);h.layers=this.layers,this.add(h);const c=new je(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[s,n,a,o,r,h]=e;for(const c of e)this.remove(c);if(t===zn)s.up.set(0,1,0),s.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Xa)s.up.set(0,-1,0),s.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,h,c,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,n),t.render(e,a),t.setRenderTarget(s,1,n),t.render(e,o),t.setRenderTarget(s,2,n),t.render(e,r),t.setRenderTarget(s,3,n),t.render(e,h),t.setRenderTarget(s,4,n),t.render(e,c),s.texture.generateMipmaps=M,t.setRenderTarget(s,5,n),t.render(e,l),t.setRenderTarget(u,d,p),t.xr.enabled=g,s.texture.needsPMREMUpdate=!0}}class jl extends Ce{constructor(t,e,s,n,a,o,r,h,c,l){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,s,n,a,o,r,h,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nu extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},n=[s,s,s,s,s,s];this.texture=new jl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Te}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ws(5,5,5),a=new fe({name:"CubemapFromEquirect",uniforms:ds(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ze,blending:ai});a.uniforms.tEquirect.value=e;const o=new Ae(n,a),r=e.minFilter;return e.minFilter===Bn&&(e.minFilter=Te),new Uu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,s,n){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,s,n);t.setRenderTarget(a)}}const Uo=new st,Fu=new st,Ou=new qt;class Un{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,n){return this.normal.set(t,e,s),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){const n=Uo.subVectors(s,e).cross(Fu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const s=t.delta(Uo),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const s=e||Ou.getNormalMatrix(t),n=this.coplanarPoint(Uo).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new so,ua=new st;class Ql{constructor(t=new Un,e=new Un,s=new Un,n=new Un,a=new Un,o=new Un){this.planes=[t,e,s,n,a,o]}set(t,e,s,n,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(s),r[3].copy(n),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=zn){const s=this.planes,n=t.elements,a=n[0],o=n[1],r=n[2],h=n[3],c=n[4],l=n[5],u=n[6],d=n[7],p=n[8],g=n[9],M=n[10],m=n[11],f=n[12],A=n[13],b=n[14],S=n[15];if(s[0].setComponents(h-a,d-c,m-p,S-f).normalize(),s[1].setComponents(h+a,d+c,m+p,S+f).normalize(),s[2].setComponents(h+o,d+l,m+g,S+A).normalize(),s[3].setComponents(h-o,d-l,m-g,S-A).normalize(),s[4].setComponents(h-r,d-u,m-M,S-b).normalize(),e===zn)s[5].setComponents(h+r,d+u,m+M,S+b).normalize();else if(e===Xa)s[5].setComponents(r,u,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,s=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(s)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let s=0;s<6;s++){const n=e[s];if(ua.x=n.normal.x>0?t.max.x:t.min.x,ua.y=n.normal.y>0?t.max.y:t.min.y,ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jl(){let i=null,t=!1,e=null,s=null;function n(a,o){e(a,o),s=i.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(s=i.requestAnimationFrame(n),t=!0)},stop:function(){i.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Bu(i){const t=new WeakMap;function e(r,h){const c=r.array,l=r.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,l),r.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function s(r,h,c){const l=h.array,u=h.updateRanges;if(i.bindBuffer(c,r),u.length===0)i.bufferSubData(c,0,l);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],M=u[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const M=u[p];i.bufferSubData(c,M.start*l.BYTES_PER_ELEMENT,l,M.start,M.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const h=t.get(r);h&&(i.deleteBuffer(h.buffer),t.delete(r))}function o(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const l=t.get(r);(!l||l.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,h));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(c.buffer,r,h),c.version=r.version}}return{get:n,remove:a,update:o}}class ms extends ue{constructor(t=1,e=1,s=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:n};const a=t/2,o=e/2,r=Math.floor(s),h=Math.floor(n),c=r+1,l=h+1,u=t/r,d=e/h,p=[],g=[],M=[],m=[];for(let f=0;f<l;f++){const A=f*d-o;for(let b=0;b<c;b++){const S=b*u-a;g.push(S,-A,0),M.push(0,0,1),m.push(b/r),m.push(1-f/h)}}for(let f=0;f<h;f++)for(let A=0;A<r;A++){const b=A+c*f,S=A+c*(f+1),X=A+1+c*(f+1),I=A+1+c*f;p.push(b,S,I),p.push(S,X,I)}this.setIndex(p),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(M,3)),this.setAttribute("uv",new tn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}var ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qu=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ju=`#ifdef USE_BUMPMAP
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cd=`#define PI 3.141592653589793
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
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_d=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cf=`#ifdef USE_NORMALMAP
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
#endif`,lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ef=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tf=`float getShadowMask() {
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
}`,bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Rf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Df=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,If=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Zf=`#define DISTANCE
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:ku,alphahash_pars_fragment:zu,alphamap_fragment:Hu,alphamap_pars_fragment:Gu,alphatest_fragment:Vu,alphatest_pars_fragment:Wu,aomap_fragment:Xu,aomap_pars_fragment:Yu,batching_pars_vertex:qu,batching_vertex:Zu,begin_vertex:$u,beginnormal_vertex:Ku,bsdfs:ju,iridescence_fragment:Qu,bumpmap_pars_fragment:Ju,clipping_planes_fragment:td,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:ad,color_pars_vertex:od,color_vertex:rd,common:cd,cube_uv_reflection_fragment:ld,defaultnormal_vertex:hd,displacementmap_pars_vertex:ud,displacementmap_vertex:dd,emissivemap_fragment:fd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:_d,envmap_common_pars_fragment:Md,envmap_pars_fragment:vd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Ld,envmap_vertex:Sd,fog_vertex:yd,fog_pars_vertex:Ed,fog_fragment:Td,fog_pars_fragment:bd,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Ad,lights_lambert_fragment:Cd,lights_lambert_pars_fragment:Rd,lights_pars_begin:Pd,lights_toon_fragment:Dd,lights_toon_pars_fragment:Id,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:kd,lights_fragment_end:zd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:Yd,map_particle_fragment:qd,map_particle_pars_fragment:Zd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Kd,morphinstance_vertex:jd,morphcolor_vertex:Qd,morphnormal_vertex:Jd,morphtarget_pars_vertex:tf,morphtarget_vertex:ef,normal_fragment_begin:nf,normal_fragment_maps:sf,normal_pars_fragment:af,normal_pars_vertex:of,normal_vertex:rf,normalmap_pars_fragment:cf,clearcoat_normal_fragment_begin:lf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:uf,iridescence_pars_fragment:df,opaque_fragment:ff,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:_f,dithering_pars_fragment:Mf,roughnessmap_fragment:vf,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:yf,shadowmap_vertex:Ef,shadowmask_pars_fragment:Tf,skinbase_vertex:bf,skinning_pars_vertex:wf,skinning_vertex:Af,skinnormal_vertex:Cf,specularmap_fragment:Rf,specularmap_pars_fragment:Pf,tonemapping_fragment:Lf,tonemapping_pars_fragment:Df,transmission_fragment:If,transmission_pars_fragment:Uf,uv_pars_fragment:Nf,uv_pars_vertex:Ff,uv_vertex:Of,worldpos_vertex:Bf,background_vert:kf,background_frag:zf,backgroundCube_vert:Hf,backgroundCube_frag:Gf,cube_vert:Vf,cube_frag:Wf,depth_vert:Xf,depth_frag:Yf,distanceRGBA_vert:qf,distanceRGBA_frag:Zf,equirect_vert:$f,equirect_frag:Kf,linedashed_vert:jf,linedashed_frag:Qf,meshbasic_vert:Jf,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:r0,meshphong_frag:c0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:_0,sprite_frag:M0},wt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},_n={basic:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:De([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:De([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:De([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:De([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:De([wt.points,wt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:De([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:De([wt.common,wt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:De([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:De([wt.sprite,wt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:De([wt.common,wt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:De([wt.lights,wt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};_n.physical={uniforms:De([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const da={r:0,b:0,g:0},fi=new Wn,v0=new ce;function x0(i,t,e,s,n,a,o){const r=new Gt(0);let h=a===!0?0:1,c,l,u=null,d=0,p=null;function g(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function M(A){let b=!1;const S=g(A);S===null?f(r,h):S&&S.isColor&&(f(S,1),b=!0);const X=i.xr.getEnvironmentBlendMode();X==="additive"?s.buffers.color.setClear(0,0,0,1,o):X==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===no)?(l===void 0&&(l=new Ae(new Ws(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:ds(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(X,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),fi.copy(b.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),l.material.uniforms.envMap.value=S,l.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(fi)),l.material.toneMapped=$t.getTransfer(S.colorSpace)!==ee,(u!==S||d!==S.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ae(new ms(2,2),new fe({name:"BackgroundMaterial",uniforms:ds(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=$t.getTransfer(S.colorSpace)!==ee,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,b){A.getRGB(da,$l(i)),s.buffers.color.setClear(da.r,da.g,da.b,b,o)}return{getClearColor:function(){return r},setClearColor:function(A,b=1){r.set(A),h=b,f(r,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,f(r,h)},render:M,addToRenderList:m}}function S0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},n=d(null);let a=n,o=!1;function r(_,O,j,tt,H){let y=!1;const L=u(tt,j,O);a!==L&&(a=L,c(a.object)),y=p(_,tt,j,H),y&&g(_,tt,j,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(y||o)&&(o=!1,S(_,O,j,tt),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function h(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function u(_,O,j){const tt=j.wireframe===!0;let H=s[_.id];H===void 0&&(H={},s[_.id]=H);let y=H[O.id];y===void 0&&(y={},H[O.id]=y);let L=y[tt];return L===void 0&&(L=d(h()),y[tt]=L),L}function d(_){const O=[],j=[],tt=[];for(let H=0;H<e;H++)O[H]=0,j[H]=0,tt[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:j,attributeDivisors:tt,object:_,attributes:{},index:null}}function p(_,O,j,tt){const H=a.attributes,y=O.attributes;let L=0;const z=j.getAttributes();for(const D in z)if(z[D].location>=0){const P=H[D];let E=y[D];if(E===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(E=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(E=_.instanceColor)),P===void 0||P.attribute!==E||E&&P.data!==E.data)return!0;L++}return a.attributesNum!==L||a.index!==tt}function g(_,O,j,tt){const H={},y=O.attributes;let L=0;const z=j.getAttributes();for(const D in z)if(z[D].location>=0){let P=y[D];P===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(P=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(P=_.instanceColor));const E={};E.attribute=P,P&&P.data&&(E.data=P.data),H[D]=E,L++}a.attributes=H,a.attributesNum=L,a.index=tt}function M(){const _=a.newAttributes;for(let O=0,j=_.length;O<j;O++)_[O]=0}function m(_){f(_,0)}function f(_,O){const j=a.newAttributes,tt=a.enabledAttributes,H=a.attributeDivisors;j[_]=1,tt[_]===0&&(i.enableVertexAttribArray(_),tt[_]=1),H[_]!==O&&(i.vertexAttribDivisor(_,O),H[_]=O)}function A(){const _=a.newAttributes,O=a.enabledAttributes;for(let j=0,tt=O.length;j<tt;j++)O[j]!==_[j]&&(i.disableVertexAttribArray(j),O[j]=0)}function b(_,O,j,tt,H,y,L){L===!0?i.vertexAttribIPointer(_,O,j,H,y):i.vertexAttribPointer(_,O,j,tt,H,y)}function S(_,O,j,tt){M();const H=tt.attributes,y=j.getAttributes(),L=O.defaultAttributeValues;for(const z in y){const D=y[z];if(D.location>=0){let $=H[z];if($===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){const P=$.normalized,E=$.itemSize,N=t.get($);if(N===void 0)continue;const V=N.buffer,v=N.type,w=N.bytesPerElement,B=v===i.INT||v===i.UNSIGNED_INT||$.gpuType===Vr;if($.isInterleavedBufferAttribute){const F=$.data,Y=F.stride,q=$.offset;if(F.isInstancedInterleavedBuffer){for(let Q=0;Q<D.locationSize;Q++)f(D.location+Q,F.meshPerAttribute);_.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Q=0;Q<D.locationSize;Q++)m(D.location+Q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Q=0;Q<D.locationSize;Q++)b(D.location+Q,E/D.locationSize,v,P,Y*w,(q+E/D.locationSize*Q)*w,B)}else{if($.isInstancedBufferAttribute){for(let F=0;F<D.locationSize;F++)f(D.location+F,$.meshPerAttribute);_.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let F=0;F<D.locationSize;F++)m(D.location+F);i.bindBuffer(i.ARRAY_BUFFER,V);for(let F=0;F<D.locationSize;F++)b(D.location+F,E/D.locationSize,v,P,E*w,E/D.locationSize*F*w,B)}}else if(L!==void 0){const P=L[z];if(P!==void 0)switch(P.length){case 2:i.vertexAttrib2fv(D.location,P);break;case 3:i.vertexAttrib3fv(D.location,P);break;case 4:i.vertexAttrib4fv(D.location,P);break;default:i.vertexAttrib1fv(D.location,P)}}}}A()}function X(){U();for(const _ in s){const O=s[_];for(const j in O){const tt=O[j];for(const H in tt)l(tt[H].object),delete tt[H];delete O[j]}delete s[_]}}function I(_){if(s[_.id]===void 0)return;const O=s[_.id];for(const j in O){const tt=O[j];for(const H in tt)l(tt[H].object),delete tt[H];delete O[j]}delete s[_.id]}function R(_){for(const O in s){const j=s[O];if(j[_.id]===void 0)continue;const tt=j[_.id];for(const H in tt)l(tt[H].object),delete tt[H];delete j[_.id]}}function U(){T(),o=!0,a!==n&&(a=n,c(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:U,resetDefaultState:T,dispose:X,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:A}}function y0(i,t,e){let s;function n(c){s=c}function a(c,l){i.drawArrays(s,c,l),e.update(l,s,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(s,c,l,u),e.update(l,s,u))}function r(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,c,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];e.update(p,s,1)}function h(c,l,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],l[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(s,c,0,l,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=l[M]*d[M];e.update(g,s,1)}}this.setMode=n,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=h}function E0(i,t,e,s){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Je&&s.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const U=R===fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==xn&&s.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==kn&&!U)}function h(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const l=h(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:X,maxSamples:I}}function T0(i){const t=this;let e=null,s=0,n=!1,a=!1;const o=new Un,r=new qt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||s!==0||n;return n=d,s=u.length,p},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!n||g===null||g.length===0||a&&!m)a?l(null):c();else{const A=a?0:s,b=A*4;let S=f.clippingState||null;h.value=S,S=l(g,d,b,p);for(let X=0;X!==b;++X)S[X]=e[X];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function l(u,d,p,g){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=h.value,g!==!0||m===null){const f=p+M*4,A=d.matrixWorldInverse;r.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,S=p;b!==M;++b,S+=4)o.copy(u[b]).applyMatrix4(A,r),o.normal.toArray(m,S),m[S+3]=o.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function b0(i){let t=new WeakMap;function e(o,r){return r===ir?o.mapping=cs:r===sr&&(o.mapping=ls),o}function s(o){if(o&&o.isTexture){const r=o.mapping;if(r===ir||r===sr)if(t.has(o)){const h=t.get(o).texture;return e(h,o.mapping)}else{const h=o.image;if(h&&h.height>0){const c=new Nu(h.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const h=t.get(r);h!==void 0&&(t.delete(r),h.dispose())}function a(){t=new WeakMap}return{get:s,dispose:a}}class th extends Kl{constructor(t=-1,e=1,s=1,n=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=n,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,n,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=n,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=s-t,o=s+t,r=n+e,h=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=l*this.view.offsetY,h=r-l*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,Ic=[.125,.215,.35,.446,.526,.582],xi=20,No=new th,Uc=new Gt;let Fo=null,Oo=0,Bo=0,ko=!1;const Mi=(1+Math.sqrt(5))/2,Wi=1/Mi,Nc=[new st(-Mi,Wi,0),new st(Mi,Wi,0),new st(-Wi,0,Mi),new st(Wi,0,Mi),new st(0,Mi,-Wi),new st(0,Mi,Wi),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)];class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,s=.1,n=100){Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,s,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=ko,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=e||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,s={magFilter:Te,minFilter:Te,generateMipmaps:!1,type:fs,format:Je,colorSpace:ps,depthBuffer:!1},n=Oc(t,e,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,s);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(a)),this._blurMaterial=A0(a,t,e)}return n}_compileMaterial(t){const e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,s,n){const r=new je(90,1,e,s),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(Uc),l.toneMapping=Hn,l.autoClear=!1;const p=new Ri({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Ae(new Ws,p);let M=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(Uc),M=!0);for(let f=0;f<6;f++){const A=f%3;A===0?(r.up.set(0,h[f],0),r.lookAt(c[f],0,0)):A===1?(r.up.set(0,0,h[f]),r.lookAt(0,c[f],0)):(r.up.set(0,h[f],0),r.lookAt(0,0,c[f]));const b=this._cubeSize;fa(n,A*b,f>2?b:0,b,b),l.setRenderTarget(n),M&&l.render(g,r),l.render(t,r)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=d,l.autoClear=u,t.background=m}_textureToCubeUV(t,e){const s=this._renderer,n=t.mapping===cs||t.mapping===ls;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const a=n?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const h=this._cubeSize;fa(e,0,0,3*h,2*h),s.setRenderTarget(e),s.render(o,No)}_applyPMREM(t){const e=this._renderer,s=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=Nc[(n-a-1)%Nc.length];this._blur(t,a-1,a,o,r)}e.autoClear=s}_blur(t,e,s,n,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,s,n,"latitudinal",a),this._halfBlur(o,t,s,s,n,"longitudinal",a)}_halfBlur(t,e,s,n,a,o,r){const h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new Ae(this._lodPlanes[n],c),d=c.uniforms,p=this._sizeLods[s]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*xi-1),M=a/g,m=isFinite(a)?1+Math.floor(l*M):xi;m>xi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);const f=[];let A=0;for(let R=0;R<xi;++R){const U=R/M,T=Math.exp(-U*U/2);f.push(T),R===0?A+=T:R<m&&(A+=2*T)}for(let R=0;R<f.length;R++)f[R]=f[R]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-s;const S=this._sizeLods[n],X=3*S*(n>b-Qi?n-b+Qi:0),I=4*(this._cubeSize-S);fa(e,X,I,3*S,2*S),h.setRenderTarget(e),h.render(u,No)}}function w0(i){const t=[],e=[],s=[];let n=i;const a=i-Qi+1+Ic.length;for(let o=0;o<a;o++){const r=Math.pow(2,n);e.push(r);let h=1/r;o>i-Qi?h=Ic[o-i+Qi-1]:o===0&&(h=0),s.push(h);const c=1/(r-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,M=3,m=2,f=1,A=new Float32Array(M*g*p),b=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let I=0;I<p;I++){const R=I%3*2/3-1,U=I>2?0:-1,T=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];A.set(T,M*g*I),b.set(d,m*g*I);const _=[I,I,I,I,I,I];S.set(_,f*g*I)}const X=new ue;X.setAttribute("position",new zt(A,M)),X.setAttribute("uv",new zt(b,m)),X.setAttribute("faceIndex",new zt(S,f)),t.push(X),n>Qi&&n--}return{lodPlanes:t,sizeLods:e,sigmas:s}}function Oc(i,t,e){const s=new vn(i,t,e);return s.texture.mapping=no,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fa(i,t,e,s,n){i.viewport.set(t,e,s,n),i.scissor.set(t,e,s,n)}function A0(i,t,e){const s=new Float32Array(xi),n=new st(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Bc(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kr(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function kc(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Kr(){return`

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
	`}function C0(i){let t=new WeakMap,e=null;function s(r){if(r&&r.isTexture){const h=r.mapping,c=h===ir||h===sr,l=h===cs||h===ls;if(c||l){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new Fc(i)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return c&&p&&p.height>0||l&&p&&n(p)?(e===null&&(e=new Fc(i)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function n(r){let h=0;const c=6;for(let l=0;l<c;l++)r[l]!==void 0&&h++;return h===c}function a(r){const h=r.target;h.removeEventListener("dispose",a);const c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:s,dispose:o}}function R0(i){const t={};function e(s){if(t[s]!==void 0)return t[s];let n;switch(s){case"WEBGL_depth_texture":n=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=i.getExtension(s)}return t[s]=n,n}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){const n=e(s);return n===null&&Is("THREE.WebGLRenderer: "+s+" extension not supported."),n}}}function P0(i,t,e,s){const n={},a=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const M=d.morphAttributes[g];for(let m=0,f=M.length;m<f;m++)t.remove(M[m])}d.removeEventListener("dispose",o),delete n[d.id];const p=a.get(d);p&&(t.remove(p),a.delete(d)),s.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function h(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const M=p[g];for(let m=0,f=M.length;m<f;m++)t.update(M[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let M=0;if(p!==null){const A=p.array;M=p.version;for(let b=0,S=A.length;b<S;b+=3){const X=A[b+0],I=A[b+1],R=A[b+2];d.push(X,I,I,R,R,X)}}else if(g!==void 0){const A=g.array;M=g.version;for(let b=0,S=A.length/3-1;b<S;b+=3){const X=b+0,I=b+1,R=b+2;d.push(X,I,I,R,R,X)}}else return;const m=new(Vl(d)?Zl:ql)(d,1);m.version=M;const f=a.get(u);f&&t.remove(f),a.set(u,m)}function l(u){const d=a.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:h,getWireframeAttribute:l}}function L0(i,t,e){let s;function n(d){s=d}let a,o;function r(d){a=d.type,o=d.bytesPerElement}function h(d,p){i.drawElements(s,p,a,d*o),e.update(p,s,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(s,p,a,d*o,g),e.update(p,s,g))}function l(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,p,0,a,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,s,1)}function u(d,p,g,M){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],M[f]);else{m.multiDrawElementsInstancedWEBGL(s,p,0,a,d,0,M,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*M[A];e.update(f,s,1)}}this.setMode=n,this.setIndex=r,this.render=h,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function D0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:s}}function I0(i,t,e){const s=new WeakMap,n=new he;function a(o,r,h){const c=o.morphTargetInfluences,l=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=l!==void 0?l.length:0;let d=s.get(r);if(d===void 0||d.count!==u){let _=function(){U.dispose(),s.delete(r),r.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,M=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],A=r.morphAttributes.normal||[],b=r.morphAttributes.color||[];let S=0;g===!0&&(S=1),M===!0&&(S=2),m===!0&&(S=3);let X=r.attributes.position.count*S,I=1;X>t.maxTextureSize&&(I=Math.ceil(X/t.maxTextureSize),X=t.maxTextureSize);const R=new Float32Array(X*I*4*u),U=new Xl(R,X,I,u);U.type=kn,U.needsUpdate=!0;const T=S*4;for(let O=0;O<u;O++){const j=f[O],tt=A[O],H=b[O],y=X*I*4*O;for(let L=0;L<j.count;L++){const z=L*T;g===!0&&(n.fromBufferAttribute(j,L),R[y+z+0]=n.x,R[y+z+1]=n.y,R[y+z+2]=n.z,R[y+z+3]=0),M===!0&&(n.fromBufferAttribute(tt,L),R[y+z+4]=n.x,R[y+z+5]=n.y,R[y+z+6]=n.z,R[y+z+7]=0),m===!0&&(n.fromBufferAttribute(H,L),R[y+z+8]=n.x,R[y+z+9]=n.y,R[y+z+10]=n.z,R[y+z+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:U,size:new Wt(X,I)},s.set(r,d),r.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const M=r.morphTargetsRelative?1:1-g;h.getUniforms().setValue(i,"morphTargetBaseInfluence",M),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function U0(i,t,e,s){let n=new WeakMap;function a(h){const c=s.render.frame,l=h.geometry,u=t.get(h,l);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",r)===!1&&h.addEventListener("dispose",r),n.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){const d=h.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function r(h){const c=h.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class eh extends Ce{constructor(t,e,s,n,a,o,r,h,c,l=ss){if(l!==ss&&l!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&l===ss&&(s=Ei),s===void 0&&l===us&&(s=hs),super(null,n,a,o,r,h,l,s,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Ze,this.minFilter=h!==void 0?h:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nh=new Ce,zc=new eh(1,1),ih=new Xl,sh=new vu,ah=new jl,Hc=[],Gc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function gs(i,t,e){const s=i[0];if(s<=0||s>0)return i;const n=t*e;let a=Hc[n];if(a===void 0&&(a=new Float32Array(n),Hc[n]=a),t!==0){s.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,s=t.length;e<s;e++)i[e]=t[e]}function oo(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let s=0;s!==t;++s)e[s]=i.allocateTextureUnit();return e}function N0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function k0(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(Me(e,s))return;Xc.set(s),i.uniformMatrix2fv(this.addr,!1,Xc),ve(e,s)}}function z0(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(Me(e,s))return;Wc.set(s),i.uniformMatrix3fv(this.addr,!1,Wc),ve(e,s)}}function H0(i,t){const e=this.cache,s=t.elements;if(s===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(Me(e,s))return;Vc.set(s),i.uniformMatrix4fv(this.addr,!1,Vc),ve(e,s)}}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function K0(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n);let a;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Gl,a=zc):a=nh,e.setTexture2D(t||a,n)}function j0(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture3D(t||sh,n)}function Q0(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTextureCube(t||ah,n)}function J0(i,t,e){const s=this.cache,n=e.allocateTextureUnit();s[0]!==n&&(i.uniform1i(this.addr,n),s[0]=n),e.setTexture2DArray(t||ih,n)}function tp(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return k0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return V0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return q0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return J0}}function ep(i,t){i.uniform1fv(this.addr,t)}function np(i,t){const e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function ip(i,t){const e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function sp(i,t){const e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function ap(i,t){const e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function op(i,t){const e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rp(i,t){const e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cp(i,t){i.uniform1iv(this.addr,t)}function lp(i,t){i.uniform2iv(this.addr,t)}function hp(i,t){i.uniform3iv(this.addr,t)}function up(i,t){i.uniform4iv(this.addr,t)}function dp(i,t){i.uniform1uiv(this.addr,t)}function fp(i,t){i.uniform2uiv(this.addr,t)}function pp(i,t){i.uniform3uiv(this.addr,t)}function mp(i,t){i.uniform4uiv(this.addr,t)}function gp(i,t,e){const s=this.cache,n=t.length,a=oo(e,n);Me(s,a)||(i.uniform1iv(this.addr,a),ve(s,a));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||nh,a[o])}function _p(i,t,e){const s=this.cache,n=t.length,a=oo(e,n);Me(s,a)||(i.uniform1iv(this.addr,a),ve(s,a));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||sh,a[o])}function Mp(i,t,e){const s=this.cache,n=t.length,a=oo(e,n);Me(s,a)||(i.uniform1iv(this.addr,a),ve(s,a));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||ah,a[o])}function vp(i,t,e){const s=this.cache,n=t.length,a=oo(e,n);Me(s,a)||(i.uniform1iv(this.addr,a),ve(s,a));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||ih,a[o])}function xp(i){switch(i){case 5126:return ep;case 35664:return np;case 35665:return ip;case 35666:return sp;case 35674:return ap;case 35675:return op;case 35676:return rp;case 5124:case 35670:return cp;case 35667:case 35671:return lp;case 35668:case 35672:return hp;case 35669:case 35673:return up;case 5125:return dp;case 36294:return fp;case 36295:return pp;case 36296:return mp;case 35678:case 36198:case 36298:case 36306:case 35682:return gp;case 35679:case 36299:case 36307:return _p;case 35680:case 36300:case 36308:case 36293:return Mp;case 36289:case 36303:case 36311:case 36292:return vp}}class Sp{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=tp(e.type)}}class yp{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xp(e.type)}}class Ep{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){const n=this.seq;for(let a=0,o=n.length;a!==o;++a){const r=n[a];r.setValue(t,e[r.id],s)}}}const zo=/(\w+)(\])?(\[|\.)?/g;function Yc(i,t){i.seq.push(t),i.map[t.id]=t}function Tp(i,t,e){const s=i.name,n=s.length;for(zo.lastIndex=0;;){const a=zo.exec(s),o=zo.lastIndex;let r=a[1];const h=a[2]==="]",c=a[3];if(h&&(r=r|0),c===void 0||c==="["&&o+2===n){Yc(e,c===void 0?new Sp(r,i,t):new yp(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new Ep(r),Yc(e,u)),e=u}}}class Ha{constructor(t,e){this.seq=[],this.map={};const s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<s;++n){const a=t.getActiveUniform(e,n),o=t.getUniformLocation(e,a.name);Tp(a,o,this)}}setValue(t,e,s,n){const a=this.map[e];a!==void 0&&a.setValue(t,s,n)}setOptional(t,e,s){const n=e[s];n!==void 0&&this.setValue(t,s,n)}static upload(t,e,s,n){for(let a=0,o=e.length;a!==o;++a){const r=e[a],h=s[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,n)}}static seqWithValue(t,e){const s=[];for(let n=0,a=t.length;n!==a;++n){const o=t[n];o.id in e&&s.push(o)}return s}}function qc(i,t,e){const s=i.createShader(t);return i.shaderSource(s,e),i.compileShader(s),s}const bp=37297;let wp=0;function Ap(i,t){const e=i.split(`
`),s=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=n;o<a;o++){const r=o+1;s.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return s.join(`
`)}const Zc=new qt;function Cp(i){$t._getMatrix(Zc,$t.workingColorSpace,i);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){const s=i.getShaderParameter(t,i.COMPILE_STATUS),n=i.getShaderInfoLog(t).trim();if(s&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+Ap(i.getShaderSource(t),o)}else return n}function Rp(i,t){const e=Cp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pp(i,t){let e;switch(t){case Vh:e="Linear";break;case Wh:e="Reinhard";break;case Xh:e="Cineon";break;case Yh:e="ACESFilmic";break;case Zh:e="AgX";break;case $h:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const pa=new st;function Lp(){$t.getLuminanceCoefficients(pa);const i=pa.x.toFixed(4),t=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function Ip(i){const t=[];for(const e in i){const s=i[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function Up(i,t){const e={},s=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let n=0;n<s;n++){const a=i.getActiveAttrib(t,n),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function Us(i){return i!==""}function Kc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Np=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ur(i){return i.replace(Np,Op)}const Fp=new Map;function Op(i,t){let e=Zt[t];if(e===void 0){const s=Fp.get(t);if(s!==void 0)e=Zt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Ur(e)}const Bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(Bp,kp)}function kp(i,t,e,s){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function zp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function Hp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cs:case ls:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Vp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Hh:t="ENVMAP_BLENDING_MIX";break;case Gh:t="ENVMAP_BLENDING_ADD";break}return t}function Wp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:s,maxMip:e}}function Xp(i,t,e,s){const n=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const h=zp(e),c=Hp(e),l=Gp(e),u=Vp(e),d=Wp(e),p=Dp(e),g=Ip(a),M=n.createProgram();let m,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),f.length>0&&(f+=`
`)):(m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),f=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Pp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Rp("linearToOutputTexel",e.outputColorSpace),Lp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=Ur(o),o=Kc(o,e),o=jc(o,e),r=Ur(r),r=Kc(r,e),r=jc(r,e),o=Qc(o),r=Qc(r),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=A+m+o,S=A+f+r,X=qc(n,n.VERTEX_SHADER,b),I=qc(n,n.FRAGMENT_SHADER,S);n.attachShader(M,X),n.attachShader(M,I),e.index0AttributeName!==void 0?n.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(M,0,"position"),n.linkProgram(M);function R(O){if(i.debug.checkShaderErrors){const j=n.getProgramInfoLog(M).trim(),tt=n.getShaderInfoLog(X).trim(),H=n.getShaderInfoLog(I).trim();let y=!0,L=!0;if(n.getProgramParameter(M,n.LINK_STATUS)===!1)if(y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,M,X,I);else{const z=$c(n,X,"vertex"),D=$c(n,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(M,n.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+j+`
`+z+`
`+D)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(tt===""||H==="")&&(L=!1);L&&(O.diagnostics={runnable:y,programLog:j,vertexShader:{log:tt,prefix:m},fragmentShader:{log:H,prefix:f}})}n.deleteShader(X),n.deleteShader(I),U=new Ha(n,M),T=Up(n,M)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(M,bp)),_},this.destroy=function(){s.releaseStatesOfProgram(this),n.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wp++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=X,this.fragmentShader=I,this}let Yp=0;class qp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,s=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(s),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){const e=this.shaderCache;let s=e.get(t);return s===void 0&&(s=new Zp(t),e.set(t,s)),s}}class Zp{constructor(t){this.id=Yp++,this.code=t,this.usedTimes=0}}function $p(i,t,e,s,n,a,o){const r=new $r,h=new qp,c=new Set,l=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,_,O,j,tt){const H=j.fog,y=tt.geometry,L=T.isMeshStandardMaterial?j.environment:null,z=(T.isMeshStandardMaterial?e:t).get(T.envMap||L),D=z&&z.mapping===no?z.image.height:null,$=g[T.type];T.precision!==null&&(p=n.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const P=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=P!==void 0?P.length:0;let N=0;y.morphAttributes.position!==void 0&&(N=1),y.morphAttributes.normal!==void 0&&(N=2),y.morphAttributes.color!==void 0&&(N=3);let V,v,w,B;if($){const jt=_n[$];V=jt.vertexShader,v=jt.fragmentShader}else V=T.vertexShader,v=T.fragmentShader,h.update(T),w=h.getVertexShaderID(T),B=h.getFragmentShaderID(T);const F=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),q=tt.isInstancedMesh===!0,Q=tt.isBatchedMesh===!0,ot=!!T.map,at=!!T.matcap,dt=!!z,G=!!T.aoMap,Et=!!T.lightMap,Mt=!!T.bumpMap,bt=!!T.normalMap,St=!!T.displacementMap,kt=!!T.emissiveMap,Lt=!!T.metalnessMap,k=!!T.roughnessMap,x=T.anisotropy>0,Z=T.clearcoat>0,K=T.dispersion>0,it=T.iridescence>0,rt=T.sheen>0,mt=T.transmission>0,ft=x&&!!T.anisotropyMap,gt=Z&&!!T.clearcoatMap,Tt=Z&&!!T.clearcoatNormalMap,ut=Z&&!!T.clearcoatRoughnessMap,_t=it&&!!T.iridescenceMap,Rt=it&&!!T.iridescenceThicknessMap,Dt=rt&&!!T.sheenColorMap,xt=rt&&!!T.sheenRoughnessMap,Ot=!!T.specularMap,Bt=!!T.specularColorMap,Xt=!!T.specularIntensityMap,J=mt&&!!T.transmissionMap,At=mt&&!!T.thicknessMap,ht=!!T.gradientMap,pt=!!T.alphaMap,Ct=T.alphaTest>0,yt=!!T.alphaHash,Ht=!!T.extensions;let oe=Hn;T.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(oe=i.toneMapping);const xe={shaderID:$,shaderType:T.type,shaderName:T.name,vertexShader:V,fragmentShader:v,defines:T.defines,customVertexShaderID:w,customFragmentShaderID:B,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Q,batchingColor:Q&&tt._colorsTexture!==null,instancing:q,instancingColor:q&&tt.instanceColor!==null,instancingMorph:q&&tt.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ps,alphaToCoverage:!!T.alphaToCoverage,map:ot,matcap:at,envMap:dt,envMapMode:dt&&z.mapping,envMapCubeUVHeight:D,aoMap:G,lightMap:Et,bumpMap:Mt,normalMap:bt,displacementMap:d&&St,emissiveMap:kt,normalMapObjectSpace:bt&&T.normalMapType===tu,normalMapTangentSpace:bt&&T.normalMapType===Jh,metalnessMap:Lt,roughnessMap:k,anisotropy:x,anisotropyMap:ft,clearcoat:Z,clearcoatMap:gt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:ut,dispersion:K,iridescence:it,iridescenceMap:_t,iridescenceThicknessMap:Rt,sheen:rt,sheenColorMap:Dt,sheenRoughnessMap:xt,specularMap:Ot,specularColorMap:Bt,specularIntensityMap:Xt,transmission:mt,transmissionMap:J,thicknessMap:At,gradientMap:ht,opaque:T.transparent===!1&&T.blending===yi&&T.alphaToCoverage===!1,alphaMap:pt,alphaTest:Ct,alphaHash:yt,combine:T.combine,mapUv:ot&&M(T.map.channel),aoMapUv:G&&M(T.aoMap.channel),lightMapUv:Et&&M(T.lightMap.channel),bumpMapUv:Mt&&M(T.bumpMap.channel),normalMapUv:bt&&M(T.normalMap.channel),displacementMapUv:St&&M(T.displacementMap.channel),emissiveMapUv:kt&&M(T.emissiveMap.channel),metalnessMapUv:Lt&&M(T.metalnessMap.channel),roughnessMapUv:k&&M(T.roughnessMap.channel),anisotropyMapUv:ft&&M(T.anisotropyMap.channel),clearcoatMapUv:gt&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:xt&&M(T.sheenRoughnessMap.channel),specularMapUv:Ot&&M(T.specularMap.channel),specularColorMapUv:Bt&&M(T.specularColorMap.channel),specularIntensityMapUv:Xt&&M(T.specularIntensityMap.channel),transmissionMapUv:J&&M(T.transmissionMap.channel),thicknessMapUv:At&&M(T.thicknessMap.channel),alphaMapUv:pt&&M(T.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(bt||x),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!y.attributes.uv&&(ot||pt),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:tt.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:N,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:ot&&T.map.isVideoTexture===!0&&$t.getTransfer(T.map.colorSpace)===ee,decodeVideoTextureEmissive:kt&&T.emissiveMap.isVideoTexture===!0&&$t.getTransfer(T.emissiveMap.colorSpace)===ee,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ne,flipSided:T.side===ze,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ht&&T.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&T.extensions.multiDraw===!0||Q)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(T){const _=[];if(T.shaderID?_.push(T.shaderID):(_.push(T.customVertexShaderID),_.push(T.customFragmentShaderID)),T.defines!==void 0)for(const O in T.defines)_.push(O),_.push(T.defines[O]);return T.isRawShaderMaterial===!1&&(A(_,T),b(_,T),_.push(i.outputColorSpace)),_.push(T.customProgramCacheKey),_.join()}function A(T,_){T.push(_.precision),T.push(_.outputColorSpace),T.push(_.envMapMode),T.push(_.envMapCubeUVHeight),T.push(_.mapUv),T.push(_.alphaMapUv),T.push(_.lightMapUv),T.push(_.aoMapUv),T.push(_.bumpMapUv),T.push(_.normalMapUv),T.push(_.displacementMapUv),T.push(_.emissiveMapUv),T.push(_.metalnessMapUv),T.push(_.roughnessMapUv),T.push(_.anisotropyMapUv),T.push(_.clearcoatMapUv),T.push(_.clearcoatNormalMapUv),T.push(_.clearcoatRoughnessMapUv),T.push(_.iridescenceMapUv),T.push(_.iridescenceThicknessMapUv),T.push(_.sheenColorMapUv),T.push(_.sheenRoughnessMapUv),T.push(_.specularMapUv),T.push(_.specularColorMapUv),T.push(_.specularIntensityMapUv),T.push(_.transmissionMapUv),T.push(_.thicknessMapUv),T.push(_.combine),T.push(_.fogExp2),T.push(_.sizeAttenuation),T.push(_.morphTargetsCount),T.push(_.morphAttributeCount),T.push(_.numDirLights),T.push(_.numPointLights),T.push(_.numSpotLights),T.push(_.numSpotLightMaps),T.push(_.numHemiLights),T.push(_.numRectAreaLights),T.push(_.numDirLightShadows),T.push(_.numPointLightShadows),T.push(_.numSpotLightShadows),T.push(_.numSpotLightShadowsWithMaps),T.push(_.numLightProbes),T.push(_.shadowMapType),T.push(_.toneMapping),T.push(_.numClippingPlanes),T.push(_.numClipIntersection),T.push(_.depthPacking)}function b(T,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),T.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),T.push(r.mask)}function S(T){const _=g[T.type];let O;if(_){const j=_n[_];O=Lu.clone(j.uniforms)}else O=T.uniforms;return O}function X(T,_){let O;for(let j=0,tt=l.length;j<tt;j++){const H=l[j];if(H.cacheKey===_){O=H,++O.usedTimes;break}}return O===void 0&&(O=new Xp(i,_,T,a),l.push(O)),O}function I(T){if(--T.usedTimes===0){const _=l.indexOf(T);l[_]=l[l.length-1],l.pop(),T.destroy()}}function R(T){h.remove(T)}function U(){h.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:X,releaseProgram:I,releaseShaderCache:R,programs:l,dispose:U}}function Kp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function s(o){i.delete(o)}function n(o,r,h){i.get(o)[r]=h}function a(){i=new WeakMap}return{has:t,get:e,remove:s,update:n,dispose:a}}function jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function el(){const i=[];let t=0;const e=[],s=[],n=[];function a(){t=0,e.length=0,s.length=0,n.length=0}function o(u,d,p,g,M,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=M,f.group=m),t++,f}function r(u,d,p,g,M,m){const f=o(u,d,p,g,M,m);p.transmission>0?s.push(f):p.transparent===!0?n.push(f):e.push(f)}function h(u,d,p,g,M,m){const f=o(u,d,p,g,M,m);p.transmission>0?s.unshift(f):p.transparent===!0?n.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||jp),s.length>1&&s.sort(d||tl),n.length>1&&n.sort(d||tl)}function l(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:s,transparent:n,init:a,push:r,unshift:h,finish:l,sort:c}}function Qp(){let i=new WeakMap;function t(s,n){const a=i.get(s);let o;return a===void 0?(o=new el,i.set(s,[o])):n>=a.length?(o=new el,a.push(o)):o=a[n],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new st,color:new Gt};break;case"SpotLight":e={position:new st,direction:new st,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let em=0;function nm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function im(i){const t=new Jp,e=tm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new st);const n=new st,a=new ce,o=new ce;function r(c){let l=0,u=0,d=0;for(let T=0;T<9;T++)s.probe[T].set(0,0,0);let p=0,g=0,M=0,m=0,f=0,A=0,b=0,S=0,X=0,I=0,R=0;c.sort(nm);for(let T=0,_=c.length;T<_;T++){const O=c[T],j=O.color,tt=O.intensity,H=O.distance,y=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)l+=j.r*tt,u+=j.g*tt,d+=j.b*tt;else if(O.isLightProbe){for(let L=0;L<9;L++)s.probe[L].addScaledVector(O.sh.coefficients[L],tt);R++}else if(O.isDirectionalLight){const L=t.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const z=O.shadow,D=e.get(O);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,s.directionalShadow[p]=D,s.directionalShadowMap[p]=y,s.directionalShadowMatrix[p]=O.shadow.matrix,A++}s.directional[p]=L,p++}else if(O.isSpotLight){const L=t.get(O);L.position.setFromMatrixPosition(O.matrixWorld),L.color.copy(j).multiplyScalar(tt),L.distance=H,L.coneCos=Math.cos(O.angle),L.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),L.decay=O.decay,s.spot[M]=L;const z=O.shadow;if(O.map&&(s.spotLightMap[X]=O.map,X++,z.updateMatrices(O),O.castShadow&&I++),s.spotLightMatrix[M]=z.matrix,O.castShadow){const D=e.get(O);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,s.spotShadow[M]=D,s.spotShadowMap[M]=y,S++}M++}else if(O.isRectAreaLight){const L=t.get(O);L.color.copy(j).multiplyScalar(tt),L.halfWidth.set(O.width*.5,0,0),L.halfHeight.set(0,O.height*.5,0),s.rectArea[m]=L,m++}else if(O.isPointLight){const L=t.get(O);if(L.color.copy(O.color).multiplyScalar(O.intensity),L.distance=O.distance,L.decay=O.decay,O.castShadow){const z=O.shadow,D=e.get(O);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,s.pointShadow[g]=D,s.pointShadowMap[g]=y,s.pointShadowMatrix[g]=O.shadow.matrix,b++}s.point[g]=L,g++}else if(O.isHemisphereLight){const L=t.get(O);L.skyColor.copy(O.color).multiplyScalar(tt),L.groundColor.copy(O.groundColor).multiplyScalar(tt),s.hemi[f]=L,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=wt.LTC_FLOAT_1,s.rectAreaLTC2=wt.LTC_FLOAT_2):(s.rectAreaLTC1=wt.LTC_HALF_1,s.rectAreaLTC2=wt.LTC_HALF_2)),s.ambient[0]=l,s.ambient[1]=u,s.ambient[2]=d;const U=s.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==M||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==A||U.numPointShadows!==b||U.numSpotShadows!==S||U.numSpotMaps!==X||U.numLightProbes!==R)&&(s.directional.length=p,s.spot.length=M,s.rectArea.length=m,s.point.length=g,s.hemi.length=f,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+X-I,s.spotLightMap.length=X,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=R,U.directionalLength=p,U.pointLength=g,U.spotLength=M,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=A,U.numPointShadows=b,U.numSpotShadows=S,U.numSpotMaps=X,U.numLightProbes=R,s.version=em++)}function h(c,l){let u=0,d=0,p=0,g=0,M=0;const m=l.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){const b=c[f];if(b.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(b.isSpotLight){const S=s.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const S=s.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=s.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const S=s.hemi[M];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),M++}}}return{setup:r,setupView:h,state:s}}function nl(i){const t=new im(i),e=[],s=[];function n(l){c.camera=l,e.length=0,s.length=0}function a(l){e.push(l)}function o(l){s.push(l)}function r(){t.setup(e)}function h(l){t.setupView(e,l)}const c={lightsArray:e,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:h,pushLight:a,pushShadow:o}}function sm(i){let t=new WeakMap;function e(n,a=0){const o=t.get(n);let r;return o===void 0?(r=new nl(i),t.set(n,[r])):a>=o.length?(r=new nl(i),o.push(r)):r=o[a],r}function s(){t=new WeakMap}return{get:e,dispose:s}}class am extends Vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class om extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const rm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cm=`uniform sampler2D shadow_pass;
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
}`;function lm(i,t,e){let s=new Ql;const n=new Wt,a=new Wt,o=new he,r=new am({depthPacking:Qh}),h=new om,c={},l=e.maxTextureSize,u={[oi]:ze,[ze]:oi,[Ne]:Ne},d=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:rm,fragmentShader:cm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let f=this.type;this.render=function(I,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;const T=i.getRenderTarget(),_=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),j=i.state;j.setBlending(ai),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const tt=f!==Ln&&this.type===Ln,H=f===Ln&&this.type!==Ln;for(let y=0,L=I.length;y<L;y++){const z=I[y],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;n.copy(D.mapSize);const $=D.getFrameExtents();if(n.multiply($),a.copy(D.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(a.x=Math.floor(l/$.x),n.x=a.x*$.x,D.mapSize.x=a.x),n.y>l&&(a.y=Math.floor(l/$.y),n.y=a.y*$.y,D.mapSize.y=a.y)),D.map===null||tt===!0||H===!0){const E=this.type!==Ln?{minFilter:Ze,magFilter:Ze}:{};D.map!==null&&D.map.dispose(),D.map=new vn(n.x,n.y,E),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const P=D.getViewportCount();for(let E=0;E<P;E++){const N=D.getViewport(E);o.set(a.x*N.x,a.y*N.y,a.x*N.z,a.y*N.w),j.viewport(o),D.updateMatrices(z,E),s=D.getFrustum(),S(R,U,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===Ln&&A(D,U),D.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(T,_,O)};function A(I,R){const U=t.update(M);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new vn(n.x,n.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,M,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,U,p,M,null)}function b(I,R,U,T){let _=null;const O=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(O!==void 0)_=O;else if(_=U.isPointLight===!0?h:r,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const j=_.uuid,tt=R.uuid;let H=c[j];H===void 0&&(H={},c[j]=H);let y=H[tt];y===void 0&&(y=_.clone(),H[tt]=y,R.addEventListener("dispose",X)),_=y}if(_.visible=R.visible,_.wireframe=R.wireframe,T===Ln?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,U.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const j=i.properties.get(_);j.light=U}return _}function S(I,R,U,T,_){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Ln)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const tt=t.update(I),H=I.material;if(Array.isArray(H)){const y=tt.groups;for(let L=0,z=y.length;L<z;L++){const D=y[L],$=H[D.materialIndex];if($&&$.visible){const P=b(I,$,T,_);I.onBeforeShadow(i,I,R,U,tt,P,D),i.renderBufferDirect(U,null,tt,P,I,D),I.onAfterShadow(i,I,R,U,tt,P,D)}}}else if(H.visible){const y=b(I,H,T,_);I.onBeforeShadow(i,I,R,U,tt,y,null),i.renderBufferDirect(U,null,tt,y,I,null),I.onAfterShadow(i,I,R,U,tt,y,null)}}const j=I.children;for(let tt=0,H=j.length;tt<H;tt++)S(j[tt],R,U,T,_)}function X(I){I.target.removeEventListener("dispose",X);for(const U in c){const T=c[U],_=I.target.uuid;_ in T&&(T[_].dispose(),delete T[_])}}}const hm={[Ko]:jo,[Qo]:er,[Jo]:nr,[rs]:tr,[jo]:Ko,[er]:Qo,[nr]:Jo,[tr]:rs};function um(i,t){function e(){let J=!1;const At=new he;let ht=null;const pt=new he(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!J&&(i.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){J=Ct},setClear:function(Ct,yt,Ht,oe,xe){xe===!0&&(Ct*=oe,yt*=oe,Ht*=oe),At.set(Ct,yt,Ht,oe),pt.equals(At)===!1&&(i.clearColor(Ct,yt,Ht,oe),pt.copy(At))},reset:function(){J=!1,ht=null,pt.set(-1,0,0,0)}}}function s(){let J=!1,At=!1,ht=null,pt=null,Ct=null;return{setReversed:function(yt){if(At!==yt){const Ht=t.get("EXT_clip_control");At?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const oe=Ct;Ct=null,this.setClear(oe)}At=yt},getReversed:function(){return At},setTest:function(yt){yt?F(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(yt){ht!==yt&&!J&&(i.depthMask(yt),ht=yt)},setFunc:function(yt){if(At&&(yt=hm[yt]),pt!==yt){switch(yt){case Ko:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case tr:i.depthFunc(i.GEQUAL);break;case er:i.depthFunc(i.GREATER);break;case nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=yt}},setLocked:function(yt){J=yt},setClear:function(yt){Ct!==yt&&(At&&(yt=1-yt),i.clearDepth(yt),Ct=yt)},reset:function(){J=!1,ht=null,pt=null,Ct=null,At=!1}}}function n(){let J=!1,At=null,ht=null,pt=null,Ct=null,yt=null,Ht=null,oe=null,xe=null;return{setTest:function(jt){J||(jt?F(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(jt){At!==jt&&!J&&(i.stencilMask(jt),At=jt)},setFunc:function(jt,Ge,en){(ht!==jt||pt!==Ge||Ct!==en)&&(i.stencilFunc(jt,Ge,en),ht=jt,pt=Ge,Ct=en)},setOp:function(jt,Ge,en){(yt!==jt||Ht!==Ge||oe!==en)&&(i.stencilOp(jt,Ge,en),yt=jt,Ht=Ge,oe=en)},setLocked:function(jt){J=jt},setClear:function(jt){xe!==jt&&(i.clearStencil(jt),xe=jt)},reset:function(){J=!1,At=null,ht=null,pt=null,Ct=null,yt=null,Ht=null,oe=null,xe=null}}}const a=new e,o=new s,r=new n,h=new WeakMap,c=new WeakMap;let l={},u={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,A=null,b=null,S=null,X=null,I=null,R=new Gt(0,0,0),U=0,T=!1,_=null,O=null,j=null,tt=null,H=null;const y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,z=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),L=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),L=z>=2);let $=null,P={};const E=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),V=new he().fromArray(E),v=new he().fromArray(N);function w(J,At,ht,pt){const Ct=new Uint8Array(4),yt=i.createTexture();i.bindTexture(J,yt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<ht;Ht++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(At+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return yt}const B={};B[i.TEXTURE_2D]=w(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=w(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=w(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=w(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),F(i.DEPTH_TEST),o.setFunc(rs),Mt(!1),bt(rc),F(i.CULL_FACE),G(ai);function F(J){l[J]!==!0&&(i.enable(J),l[J]=!0)}function Y(J){l[J]!==!1&&(i.disable(J),l[J]=!1)}function q(J,At){return u[J]!==At?(i.bindFramebuffer(J,At),u[J]=At,J===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),J===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Q(J,At){let ht=p,pt=!1;if(J){ht=d.get(At),ht===void 0&&(ht=[],d.set(At,ht));const Ct=J.textures;if(ht.length!==Ct.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=Ct.length;yt<Ht;yt++)ht[yt]=i.COLOR_ATTACHMENT0+yt;ht.length=Ct.length,pt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ht)}function ot(J){return g!==J?(i.useProgram(J),g=J,!0):!1}const at={[vi]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[bh]:i.FUNC_REVERSE_SUBTRACT};at[wh]=i.MIN,at[Ah]=i.MAX;const dt={[Ch]:i.ZERO,[Rh]:i.ONE,[Ph]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function G(J,At,ht,pt,Ct,yt,Ht,oe,xe,jt){if(J===ai){M===!0&&(Y(i.BLEND),M=!1);return}if(M===!1&&(F(i.BLEND),M=!0),J!==Eh){if(J!==m||jt!==T){if((f!==vi||S!==vi)&&(i.blendEquation(i.FUNC_ADD),f=vi,S=vi),jt)switch(J){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}A=null,b=null,X=null,I=null,R.set(0,0,0),U=0,m=J,T=jt}return}Ct=Ct||At,yt=yt||ht,Ht=Ht||pt,(At!==f||Ct!==S)&&(i.blendEquationSeparate(at[At],at[Ct]),f=At,S=Ct),(ht!==A||pt!==b||yt!==X||Ht!==I)&&(i.blendFuncSeparate(dt[ht],dt[pt],dt[yt],dt[Ht]),A=ht,b=pt,X=yt,I=Ht),(oe.equals(R)===!1||xe!==U)&&(i.blendColor(oe.r,oe.g,oe.b,xe),R.copy(oe),U=xe),m=J,T=!1}function Et(J,At){J.side===Ne?Y(i.CULL_FACE):F(i.CULL_FACE);let ht=J.side===ze;At&&(ht=!ht),Mt(ht),J.blending===yi&&J.transparent===!1?G(ai):G(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),a.setMask(J.colorWrite);const pt=J.stencilWrite;r.setTest(pt),pt&&(r.setMask(J.stencilWriteMask),r.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),r.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),kt(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(J){_!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),_=J)}function bt(J){J!==xh?(F(i.CULL_FACE),J!==O&&(J===rc?i.cullFace(i.BACK):J===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),O=J}function St(J){J!==j&&(L&&i.lineWidth(J),j=J)}function kt(J,At,ht){J?(F(i.POLYGON_OFFSET_FILL),(tt!==At||H!==ht)&&(i.polygonOffset(At,ht),tt=At,H=ht)):Y(i.POLYGON_OFFSET_FILL)}function Lt(J){J?F(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function k(J){J===void 0&&(J=i.TEXTURE0+y-1),$!==J&&(i.activeTexture(J),$=J)}function x(J,At,ht){ht===void 0&&($===null?ht=i.TEXTURE0+y-1:ht=$);let pt=P[ht];pt===void 0&&(pt={type:void 0,texture:void 0},P[ht]=pt),(pt.type!==J||pt.texture!==At)&&($!==ht&&(i.activeTexture(ht),$=ht),i.bindTexture(J,At||B[J]),pt.type=J,pt.texture=At)}function Z(){const J=P[$];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function rt(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function mt(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Tt(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Dt(J){V.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),V.copy(J))}function xt(J){v.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),v.copy(J))}function Ot(J,At){let ht=c.get(At);ht===void 0&&(ht=new WeakMap,c.set(At,ht));let pt=ht.get(J);pt===void 0&&(pt=i.getUniformBlockIndex(At,J.name),ht.set(J,pt))}function Bt(J,At){const pt=c.get(At).get(J);h.get(At)!==pt&&(i.uniformBlockBinding(At,pt,J.__bindingPointIndex),h.set(At,pt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,P={},u={},d=new WeakMap,p=[],g=null,M=!1,m=null,f=null,A=null,b=null,S=null,X=null,I=null,R=new Gt(0,0,0),U=0,T=!1,_=null,O=null,j=null,tt=null,H=null,V.set(0,0,i.canvas.width,i.canvas.height),v.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:F,disable:Y,bindFramebuffer:q,drawBuffers:Q,useProgram:ot,setBlending:G,setMaterial:Et,setFlipSided:Mt,setCullFace:bt,setLineWidth:St,setPolygonOffset:kt,setScissorTest:Lt,activeTexture:k,bindTexture:x,unbindTexture:Z,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:_t,texImage3D:Rt,updateUBOMapping:Ot,uniformBlockBinding:Bt,texStorage2D:Tt,texStorage3D:ut,texSubImage2D:rt,texSubImage3D:mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:gt,scissor:Dt,viewport:xt,reset:Xt}}function il(i,t,e,s){const n=dm(s);switch(e){case Nl:return i*t;case Ol:return i*t;case Bl:return i*t*2;case kl:return i*t/n.components*n.byteLength;case Yr:return i*t/n.components*n.byteLength;case zl:return i*t*2/n.components*n.byteLength;case qr:return i*t*2/n.components*n.byteLength;case Fl:return i*t*3/n.components*n.byteLength;case Je:return i*t*4/n.components*n.byteLength;case Zr:return i*t*4/n.components*n.byteLength;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cr:case hr:return Math.max(i,16)*Math.max(t,8)/4;case rr:case lr:return Math.max(i,8)*Math.max(t,8)/2;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _r:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Er:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case br:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ar:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ka:case Cr:case Rr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Pr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lr:case Dr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case xn:case Dl:return{byteLength:1,components:1};case Bs:case Il:case fs:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case Ei:case Vr:case kn:return{byteLength:4,components:1};case Ul:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fm(i,t,e,s,n,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,l=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,x){return p?new OffscreenCanvas(k,x):ks("canvas")}function M(k,x,Z){let K=1;const it=Lt(k);if((it.width>Z||it.height>Z)&&(K=Z/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const rt=Math.floor(K*it.width),mt=Math.floor(K*it.height);u===void 0&&(u=g(rt,mt));const ft=x?g(rt,mt):u;return ft.width=rt,ft.height=mt,ft.getContext("2d").drawImage(k,0,0,rt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+rt+"x"+mt+")."),ft}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),k;return k}function m(k){return k.generateMipmaps}function f(k){i.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(k,x,Z,K,it=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let rt=x;if(x===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8)),x===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),x===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8)),x===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),x===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),x===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),x===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),x===i.RGBA){const mt=it?io:$t.getTransfer(K);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=mt===ee?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function S(k,x){let Z;return k?x===null||x===Ei||x===hs?Z=i.DEPTH24_STENCIL8:x===kn?Z=i.DEPTH32F_STENCIL8:x===Bs&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ei||x===hs?Z=i.DEPTH_COMPONENT24:x===kn?Z=i.DEPTH_COMPONENT32F:x===Bs&&(Z=i.DEPTH_COMPONENT16),Z}function X(k,x){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ze&&k.minFilter!==Te?Math.log2(Math.max(x.width,x.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?x.mipmaps.length:1}function I(k){const x=k.target;x.removeEventListener("dispose",I),U(x),x.isVideoTexture&&l.delete(x)}function R(k){const x=k.target;x.removeEventListener("dispose",R),_(x)}function U(k){const x=s.get(k);if(x.__webglInit===void 0)return;const Z=k.source,K=d.get(Z);if(K){const it=K[x.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(k),Object.keys(K).length===0&&d.delete(Z)}s.remove(k)}function T(k){const x=s.get(k);i.deleteTexture(x.__webglTexture);const Z=k.source,K=d.get(Z);delete K[x.__cacheKey],o.memory.textures--}function _(k){const x=s.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),s.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let it=0;it<x.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[K][it]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const Z=k.textures;for(let K=0,it=Z.length;K<it;K++){const rt=s.get(Z[K]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),s.remove(Z[K])}s.remove(k)}let O=0;function j(){O=0}function tt(){const k=O;return k>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+n.maxTextures),O+=1,k}function H(k){const x=[];return x.push(k.wrapS),x.push(k.wrapT),x.push(k.wrapR||0),x.push(k.magFilter),x.push(k.minFilter),x.push(k.anisotropy),x.push(k.internalFormat),x.push(k.format),x.push(k.type),x.push(k.generateMipmaps),x.push(k.premultiplyAlpha),x.push(k.flipY),x.push(k.unpackAlignment),x.push(k.colorSpace),x.join()}function y(k,x){const Z=s.get(k);if(k.isVideoTexture&&St(k),k.isRenderTargetTexture===!1&&k.version>0&&Z.__version!==k.version){const K=k.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{v(Z,k,x);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+x)}function L(k,x){const Z=s.get(k);if(k.version>0&&Z.__version!==k.version){v(Z,k,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+x)}function z(k,x){const Z=s.get(k);if(k.version>0&&Z.__version!==k.version){v(Z,k,x);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+x)}function D(k,x){const Z=s.get(k);if(k.version>0&&Z.__version!==k.version){w(Z,k,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+x)}const $={[ar]:i.REPEAT,[qe]:i.CLAMP_TO_EDGE,[or]:i.MIRRORED_REPEAT},P={[Ze]:i.NEAREST,[Kh]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},E={[eu]:i.NEVER,[ru]:i.ALWAYS,[nu]:i.LESS,[Gl]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[su]:i.GREATER,[au]:i.NOTEQUAL};function N(k,x){if(x.type===kn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Te||x.magFilter===fo||x.magFilter===Zs||x.magFilter===Bn||x.minFilter===Te||x.minFilter===fo||x.minFilter===Zs||x.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,$[x.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,$[x.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,$[x.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,P[x.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,P[x.minFilter]),x.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,E[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ze||x.minFilter!==Zs&&x.minFilter!==Bn||x.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||s.get(x).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),s.get(x).__currentAnisotropy=x.anisotropy}}}function V(k,x){let Z=!1;k.__webglInit===void 0&&(k.__webglInit=!0,x.addEventListener("dispose",I));const K=x.source;let it=d.get(K);it===void 0&&(it={},d.set(K,it));const rt=H(x);if(rt!==k.__cacheKey){it[rt]===void 0&&(it[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),it[rt].usedTimes++;const mt=it[k.__cacheKey];mt!==void 0&&(it[k.__cacheKey].usedTimes--,mt.usedTimes===0&&T(x)),k.__cacheKey=rt,k.__webglTexture=it[rt].texture}return Z}function v(k,x,Z){let K=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(K=i.TEXTURE_3D);const it=V(k,x),rt=x.source;e.bindTexture(K,k.__webglTexture,i.TEXTURE0+Z);const mt=s.get(rt);if(rt.version!==mt.__version||it===!0){e.activeTexture(i.TEXTURE0+Z);const ft=$t.getPrimaries($t.workingColorSpace),gt=x.colorSpace===Nn?null:$t.getPrimaries(x.colorSpace),Tt=x.colorSpace===Nn||ft===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let ut=M(x.image,!1,n.maxTextureSize);ut=kt(x,ut);const _t=a.convert(x.format,x.colorSpace),Rt=a.convert(x.type);let Dt=b(x.internalFormat,_t,Rt,x.colorSpace,x.isVideoTexture);N(K,x);let xt;const Ot=x.mipmaps,Bt=x.isVideoTexture!==!0,Xt=mt.__version===void 0||it===!0,J=rt.dataReady,At=X(x,ut);if(x.isDepthTexture)Dt=S(x.format===us,x.type),Xt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Dt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Dt,ut.width,ut.height,0,_t,Rt,null));else if(x.isDataTexture)if(Ot.length>0){Bt&&Xt&&e.texStorage2D(i.TEXTURE_2D,At,Dt,Ot[0].width,Ot[0].height);for(let ht=0,pt=Ot.length;ht<pt;ht++)xt=Ot[ht],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt.width,xt.height,_t,Rt,xt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,xt.width,xt.height,0,_t,Rt,xt.data);x.generateMipmaps=!1}else Bt?(Xt&&e.texStorage2D(i.TEXTURE_2D,At,Dt,ut.width,ut.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,_t,Rt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,ut.width,ut.height,0,_t,Rt,ut.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Dt,Ot[0].width,Ot[0].height,ut.depth);for(let ht=0,pt=Ot.length;ht<pt;ht++)if(xt=Ot[ht],x.format!==Je)if(_t!==null)if(Bt){if(J)if(x.layerUpdates.size>0){const Ct=il(xt.width,xt.height,x.format,x.type);for(const yt of x.layerUpdates){const Ht=xt.data.subarray(yt*Ct/xt.data.BYTES_PER_ELEMENT,(yt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,yt,xt.width,xt.height,1,_t,Ht)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ut.depth,_t,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,xt.width,xt.height,ut.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,xt.width,xt.height,ut.depth,_t,Rt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Dt,xt.width,xt.height,ut.depth,0,_t,Rt,xt.data)}else{Bt&&Xt&&e.texStorage2D(i.TEXTURE_2D,At,Dt,Ot[0].width,Ot[0].height);for(let ht=0,pt=Ot.length;ht<pt;ht++)xt=Ot[ht],x.format!==Je?_t!==null?Bt?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?J&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,xt.width,xt.height,_t,Rt,xt.data):e.texImage2D(i.TEXTURE_2D,ht,Dt,xt.width,xt.height,0,_t,Rt,xt.data)}else if(x.isDataArrayTexture)if(Bt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Dt,ut.width,ut.height,ut.depth),J)if(x.layerUpdates.size>0){const ht=il(ut.width,ut.height,x.format,x.type);for(const pt of x.layerUpdates){const Ct=ut.data.subarray(pt*ht/ut.data.BYTES_PER_ELEMENT,(pt+1)*ht/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,ut.width,ut.height,1,_t,Rt,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,_t,Rt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,ut.width,ut.height,ut.depth,0,_t,Rt,ut.data);else if(x.isData3DTexture)Bt?(Xt&&e.texStorage3D(i.TEXTURE_3D,At,Dt,ut.width,ut.height,ut.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,_t,Rt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,ut.width,ut.height,ut.depth,0,_t,Rt,ut.data);else if(x.isFramebufferTexture){if(Xt)if(Bt)e.texStorage2D(i.TEXTURE_2D,At,Dt,ut.width,ut.height);else{let ht=ut.width,pt=ut.height;for(let Ct=0;Ct<At;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Dt,ht,pt,0,_t,Rt,null),ht>>=1,pt>>=1}}else if(Ot.length>0){if(Bt&&Xt){const ht=Lt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,At,Dt,ht.width,ht.height)}for(let ht=0,pt=Ot.length;ht<pt;ht++)xt=Ot[ht],Bt?J&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,_t,Rt,xt):e.texImage2D(i.TEXTURE_2D,ht,Dt,_t,Rt,xt);x.generateMipmaps=!1}else if(Bt){if(Xt){const ht=Lt(ut);e.texStorage2D(i.TEXTURE_2D,At,Dt,ht.width,ht.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Rt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Dt,_t,Rt,ut);m(x)&&f(K),mt.__version=rt.version,x.onUpdate&&x.onUpdate(x)}k.__version=x.version}function w(k,x,Z){if(x.image.length!==6)return;const K=V(k,x),it=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Z);const rt=s.get(it);if(it.version!==rt.__version||K===!0){e.activeTexture(i.TEXTURE0+Z);const mt=$t.getPrimaries($t.workingColorSpace),ft=x.colorSpace===Nn?null:$t.getPrimaries(x.colorSpace),gt=x.colorSpace===Nn||mt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Tt=x.isCompressedTexture||x.image[0].isCompressedTexture,ut=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let pt=0;pt<6;pt++)!Tt&&!ut?_t[pt]=M(x.image[pt],!0,n.maxCubemapSize):_t[pt]=ut?x.image[pt].image:x.image[pt],_t[pt]=kt(x,_t[pt]);const Rt=_t[0],Dt=a.convert(x.format,x.colorSpace),xt=a.convert(x.type),Ot=b(x.internalFormat,Dt,xt,x.colorSpace),Bt=x.isVideoTexture!==!0,Xt=rt.__version===void 0||K===!0,J=it.dataReady;let At=X(x,Rt);N(i.TEXTURE_CUBE_MAP,x);let ht;if(Tt){Bt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ot,Rt.width,Rt.height);for(let pt=0;pt<6;pt++){ht=_t[pt].mipmaps;for(let Ct=0;Ct<ht.length;Ct++){const yt=ht[Ct];x.format!==Je?Dt!==null?Bt?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,Ot,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,yt.width,yt.height,Dt,xt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,Ot,yt.width,yt.height,0,Dt,xt,yt.data)}}}else{if(ht=x.mipmaps,Bt&&Xt){ht.length>0&&At++;const pt=Lt(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(ut){Bt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,_t[pt].width,_t[pt].height,Dt,xt,_t[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ot,_t[pt].width,_t[pt].height,0,Dt,xt,_t[pt].data);for(let Ct=0;Ct<ht.length;Ct++){const Ht=ht[Ct].image[pt].image;Bt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,Ht.width,Ht.height,Dt,xt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,Ot,Ht.width,Ht.height,0,Dt,xt,Ht.data)}}else{Bt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Dt,xt,_t[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Ot,Dt,xt,_t[pt]);for(let Ct=0;Ct<ht.length;Ct++){const yt=ht[Ct];Bt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,Dt,xt,yt.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,Ot,Dt,xt,yt.image[pt])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),rt.__version=it.version,x.onUpdate&&x.onUpdate(x)}k.__version=x.version}function B(k,x,Z,K,it,rt){const mt=a.convert(Z.format,Z.colorSpace),ft=a.convert(Z.type),gt=b(Z.internalFormat,mt,ft,Z.colorSpace),Tt=s.get(x),ut=s.get(Z);if(ut.__renderTarget=x,!Tt.__hasExternalTextures){const _t=Math.max(1,x.width>>rt),Rt=Math.max(1,x.height>>rt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,rt,gt,_t,Rt,x.depth,0,mt,ft,null):e.texImage2D(it,rt,gt,_t,Rt,0,mt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),bt(x)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,ut.__webglTexture,0,Mt(x)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,ut.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(k,x,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,k),x.depthBuffer){const K=x.depthTexture,it=K&&K.isDepthTexture?K.type:null,rt=S(x.stencilBuffer,it),mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Mt(x);bt(x)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,rt,x.width,x.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,rt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,rt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,k)}else{const K=x.textures;for(let it=0;it<K.length;it++){const rt=K[it],mt=a.convert(rt.format,rt.colorSpace),ft=a.convert(rt.type),gt=b(rt.internalFormat,mt,ft,rt.colorSpace),Tt=Mt(x);Z&&bt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,gt,x.width,x.height):bt(x)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,gt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,gt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(k,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=s.get(x.depthTexture);K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),y(x.depthTexture,0);const it=K.__webglTexture,rt=Mt(x);if(x.depthTexture.format===ss)bt(x)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(x.depthTexture.format===us)bt(x)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function q(k){const x=s.get(k),Z=k.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==k.depthTexture){const K=k.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),K){const it=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),x.__depthDisposeCallback=it}x.__boundDepthTexture=K}if(k.depthTexture&&!x.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Y(x.__webglFramebuffer,k)}else if(Z){x.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[K]),x.__webglDepthbuffer[K]===void 0)x.__webglDepthbuffer[K]=i.createRenderbuffer(),F(x.__webglDepthbuffer[K],k,!1);else{const it=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=x.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),F(x.__webglDepthbuffer,k,!1);else{const K=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(k,x,Z){const K=s.get(k);x!==void 0&&B(K.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&q(k)}function ot(k){const x=k.texture,Z=s.get(k),K=s.get(x);k.addEventListener("dispose",R);const it=k.textures,rt=k.isWebGLCubeRenderTarget===!0,mt=it.length>1;if(mt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=x.version,o.memory.textures++),rt){Z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){Z.__webglFramebuffer[ft]=[];for(let gt=0;gt<x.mipmaps.length;gt++)Z.__webglFramebuffer[ft][gt]=i.createFramebuffer()}else Z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)Z.__webglFramebuffer[ft]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(mt)for(let ft=0,gt=it.length;ft<gt;ft++){const Tt=s.get(it[ft]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&bt(k)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){const gt=it[ft];Z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft]);const Tt=a.convert(gt.format,gt.colorSpace),ut=a.convert(gt.type),_t=b(gt.internalFormat,Tt,ut,gt.colorSpace,k.isXRRenderTarget===!0),Rt=Mt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,_t,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),F(Z.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),N(i.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)B(Z.__webglFramebuffer[ft][gt],k,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else B(Z.__webglFramebuffer[ft],k,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ft=0,gt=it.length;ft<gt;ft++){const Tt=it[ft],ut=s.get(Tt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),N(i.TEXTURE_2D,Tt),B(Z.__webglFramebuffer,k,Tt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Tt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ft=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),N(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)B(Z.__webglFramebuffer[gt],k,x,i.COLOR_ATTACHMENT0,ft,gt);else B(Z.__webglFramebuffer,k,x,i.COLOR_ATTACHMENT0,ft,0);m(x)&&f(ft),e.unbindTexture()}k.depthBuffer&&q(k)}function at(k){const x=k.textures;for(let Z=0,K=x.length;Z<K;Z++){const it=x[Z];if(m(it)){const rt=A(k),mt=s.get(it).__webglTexture;e.bindTexture(rt,mt),f(rt),e.unbindTexture()}}}const dt=[],G=[];function Et(k){if(k.samples>0){if(bt(k)===!1){const x=k.textures,Z=k.width,K=k.height;let it=i.COLOR_BUFFER_BIT;const rt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=s.get(k),ft=x.length>1;if(ft)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);const Tt=s.get(x[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,Z,K,0,0,Z,K,it,i.NEAREST),h===!0&&(dt.length=0,G.length=0,dt.push(i.COLOR_ATTACHMENT0+gt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(dt.push(rt),G.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[gt]);const Tt=s.get(x[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const x=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Mt(k){return Math.min(n.maxSamples,k.samples)}function bt(k){const x=s.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(k){const x=o.render.frame;l.get(k)!==x&&(l.set(k,x),k.update())}function kt(k,x){const Z=k.colorSpace,K=k.format,it=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Z!==ps&&Z!==Nn&&($t.getTransfer(Z)===ee?(K!==Je||it!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),x}function Lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=j,this.setTexture2D=y,this.setTexture2DArray=L,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=Q,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=B,this.useMultisampledRTT=bt}function pm(i,t){function e(s,n=Nn){let a;const o=$t.getTransfer(n);if(s===xn)return i.UNSIGNED_BYTE;if(s===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===Dl)return i.BYTE;if(s===Il)return i.SHORT;if(s===Bs)return i.UNSIGNED_SHORT;if(s===Vr)return i.INT;if(s===Ei)return i.UNSIGNED_INT;if(s===kn)return i.FLOAT;if(s===fs)return i.HALF_FLOAT;if(s===Nl)return i.ALPHA;if(s===Fl)return i.RGB;if(s===Je)return i.RGBA;if(s===Ol)return i.LUMINANCE;if(s===Bl)return i.LUMINANCE_ALPHA;if(s===ss)return i.DEPTH_COMPONENT;if(s===us)return i.DEPTH_STENCIL;if(s===kl)return i.RED;if(s===Yr)return i.RED_INTEGER;if(s===zl)return i.RG;if(s===qr)return i.RG_INTEGER;if(s===Zr)return i.RGBA_INTEGER;if(s===Na||s===Fa||s===Oa||s===Ba)if(o===ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Na)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Na)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Fa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Oa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ba)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rr||s===cr||s===lr||s===hr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===rr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===cr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===hr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ur||s===dr||s===fr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===ur||s===dr)return o===ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===fr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===pr||s===mr||s===gr||s===_r||s===Mr||s===vr||s===xr||s===Sr||s===yr||s===Er||s===Tr||s===br||s===wr||s===Ar)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===pr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_r)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===vr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===xr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===yr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Er)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Tr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===br)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===wr)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ar)return o===ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ka||s===Cr||s===Rr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===ka)return o===ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Rr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Hl||s===Pr||s===Lr||s===Dr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===ka)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Pr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Lr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Dr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===hs?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:e}}class mm extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ji extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let n=null,a=null,o=null;const r=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const m=e.getJointPose(M,s),f=this._getHandJoint(c,M);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,s),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,s),n===null&&a!==null&&(n=a),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return r!==null&&(r.visible=n!==null),h!==null&&(h.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const s=new Ji;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}}const _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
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

}`;class vm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,s){if(this.texture===null){const n=new Ce,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=s.depthNear||e.depthFar!=s.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,s=new fe({vertexShader:_m,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new ms(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xm extends Ci{constructor(t,e){super();const s=this;let n=null,a=1,o=null,r="local-floor",h=1,c=null,l=null,u=null,d=null,p=null,g=null;const M=new vm,m=e.getContextAttributes();let f=null,A=null;const b=[],S=[],X=new Wt;let I=null;const R=new je;R.viewport=new he;const U=new je;U.viewport=new he;const T=[R,U],_=new mm;let O=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let w=b[v];return w===void 0&&(w=new Ho,b[v]=w),w.getTargetRaySpace()},this.getControllerGrip=function(v){let w=b[v];return w===void 0&&(w=new Ho,b[v]=w),w.getGripSpace()},this.getHand=function(v){let w=b[v];return w===void 0&&(w=new Ho,b[v]=w),w.getHandSpace()};function tt(v){const w=S.indexOf(v.inputSource);if(w===-1)return;const B=b[w];B!==void 0&&(B.update(v.inputSource,v.frame,c||o),B.dispatchEvent({type:v.type,data:v.inputSource}))}function H(){n.removeEventListener("select",tt),n.removeEventListener("selectstart",tt),n.removeEventListener("selectend",tt),n.removeEventListener("squeeze",tt),n.removeEventListener("squeezestart",tt),n.removeEventListener("squeezeend",tt),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",y);for(let v=0;v<b.length;v++){const w=S[v];w!==null&&(S[v]=null,b[v].disconnect(w))}O=null,j=null,M.reset(),t.setRenderTarget(f),p=null,d=null,u=null,n=null,A=null,V.stop(),s.isPresenting=!1,t.setPixelRatio(I),t.setSize(X.width,X.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){a=v,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){r=v,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(v){c=v},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(v){if(n=v,n!==null){if(f=t.getRenderTarget(),n.addEventListener("select",tt),n.addEventListener("selectstart",tt),n.addEventListener("selectend",tt),n.addEventListener("squeeze",tt),n.addEventListener("squeezestart",tt),n.addEventListener("squeezeend",tt),n.addEventListener("end",H),n.addEventListener("inputsourceschange",y),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(X),n.renderState.layers===void 0){const w={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,e,w),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new vn(p.framebufferWidth,p.framebufferHeight,{format:Je,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let w=null,B=null,F=null;m.depth&&(F=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=m.stencil?us:ss,B=m.stencil?hs:Ei);const Y={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:a};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Y),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new vn(d.textureWidth,d.textureHeight,{format:Je,type:xn,depthTexture:new eh(d.textureWidth,d.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await n.requestReferenceSpace(r),V.setContext(n),V.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function y(v){for(let w=0;w<v.removed.length;w++){const B=v.removed[w],F=S.indexOf(B);F>=0&&(S[F]=null,b[F].disconnect(B))}for(let w=0;w<v.added.length;w++){const B=v.added[w];let F=S.indexOf(B);if(F===-1){for(let q=0;q<b.length;q++)if(q>=S.length){S.push(B),F=q;break}else if(S[q]===null){S[q]=B,F=q;break}if(F===-1)break}const Y=b[F];Y&&Y.connect(B)}}const L=new st,z=new st;function D(v,w,B){L.setFromMatrixPosition(w.matrixWorld),z.setFromMatrixPosition(B.matrixWorld);const F=L.distanceTo(z),Y=w.projectionMatrix.elements,q=B.projectionMatrix.elements,Q=Y[14]/(Y[10]-1),ot=Y[14]/(Y[10]+1),at=(Y[9]+1)/Y[5],dt=(Y[9]-1)/Y[5],G=(Y[8]-1)/Y[0],Et=(q[8]+1)/q[0],Mt=Q*G,bt=Q*Et,St=F/(-G+Et),kt=St*-G;if(w.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.translateX(kt),v.translateZ(St),v.matrixWorld.compose(v.position,v.quaternion,v.scale),v.matrixWorldInverse.copy(v.matrixWorld).invert(),Y[10]===-1)v.projectionMatrix.copy(w.projectionMatrix),v.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{const Lt=Q+St,k=ot+St,x=Mt-kt,Z=bt+(F-kt),K=at*ot/k*Lt,it=dt*ot/k*Lt;v.projectionMatrix.makePerspective(x,Z,K,it,Lt,k),v.projectionMatrixInverse.copy(v.projectionMatrix).invert()}}function $(v,w){w===null?v.matrixWorld.copy(v.matrix):v.matrixWorld.multiplyMatrices(w.matrixWorld,v.matrix),v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(n===null)return;let w=v.near,B=v.far;M.texture!==null&&(M.depthNear>0&&(w=M.depthNear),M.depthFar>0&&(B=M.depthFar)),_.near=U.near=R.near=w,_.far=U.far=R.far=B,(O!==_.near||j!==_.far)&&(n.updateRenderState({depthNear:_.near,depthFar:_.far}),O=_.near,j=_.far),R.layers.mask=v.layers.mask|2,U.layers.mask=v.layers.mask|4,_.layers.mask=R.layers.mask|U.layers.mask;const F=v.parent,Y=_.cameras;$(_,F);for(let q=0;q<Y.length;q++)$(Y[q],F);Y.length===2?D(_,R,U):_.projectionMatrix.copy(R.projectionMatrix),P(v,_,F)};function P(v,w,B){B===null?v.matrix.copy(w.matrixWorld):(v.matrix.copy(B.matrixWorld),v.matrix.invert(),v.matrix.multiply(w.matrixWorld)),v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy(w.projectionMatrix),v.projectionMatrixInverse.copy(w.projectionMatrixInverse),v.isPerspectiveCamera&&(v.fov=Ir*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return h},this.setFoveation=function(v){h=v,d!==null&&(d.fixedFoveation=v),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=v)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(_)};let E=null;function N(v,w){if(l=w.getViewerPose(c||o),g=w,l!==null){const B=l.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let F=!1;B.length!==_.cameras.length&&(_.cameras.length=0,F=!0);for(let q=0;q<B.length;q++){const Q=B[q];let ot=null;if(p!==null)ot=p.getViewport(Q);else{const dt=u.getViewSubImage(d,Q);ot=dt.viewport,q===0&&(t.setRenderTargetTextures(A,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(A))}let at=T[q];at===void 0&&(at=new je,at.layers.enable(q),at.viewport=new he,T[q]=at),at.matrix.fromArray(Q.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Q.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ot.x,ot.y,ot.width,ot.height),q===0&&(_.matrix.copy(at.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),F===!0&&_.cameras.push(at)}const Y=n.enabledFeatures;if(Y&&Y.includes("depth-sensing")){const q=u.getDepthInformation(B[0]);q&&q.isValid&&q.texture&&M.init(t,q,n.renderState)}}for(let B=0;B<b.length;B++){const F=S[B],Y=b[B];F!==null&&Y!==void 0&&Y.update(F,w,c||o)}E&&E(v,w),w.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:w}),g=null}const V=new Jl;V.setAnimationLoop(N),this.setAnimationLoop=function(v){E=v},this.dispose=function(){}}}const pi=new Wn,Sm=new ce;function ym(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function s(m,f){f.color.getRGB(m.fogColor.value,$l(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,A,b,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),l(m,f)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),M(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?h(m,f,A,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const A=t.get(f),b=A.envMap,S=A.envMapRotation;b&&(m.envMap.value=b,pi.copy(S),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(pi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function h(m,f,A,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function M(m,f){const A=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:n}}function Em(i,t,e,s){let n={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,b){const S=b.program;s.uniformBlockBinding(A,S)}function c(A,b){let S=n[A.id];S===void 0&&(g(A),S=l(A),n[A.id]=S,A.addEventListener("dispose",m));const X=b.program;s.updateUBOMapping(A,X);const I=t.render.frame;a[A.id]!==I&&(d(A),a[A.id]=I)}function l(A){const b=u();A.__bindingPointIndex=b;const S=i.createBuffer(),X=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,X,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let A=0;A<r;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const b=n[A.id],S=A.uniforms,X=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let I=0,R=S.length;I<R;I++){const U=Array.isArray(S[I])?S[I]:[S[I]];for(let T=0,_=U.length;T<_;T++){const O=U[T];if(p(O,I,T,X)===!0){const j=O.__offset,tt=Array.isArray(O.value)?O.value:[O.value];let H=0;for(let y=0;y<tt.length;y++){const L=tt[y],z=M(L);typeof L=="number"||typeof L=="boolean"?(O.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,j+H,O.__data)):L.isMatrix3?(O.__data[0]=L.elements[0],O.__data[1]=L.elements[1],O.__data[2]=L.elements[2],O.__data[3]=0,O.__data[4]=L.elements[3],O.__data[5]=L.elements[4],O.__data[6]=L.elements[5],O.__data[7]=0,O.__data[8]=L.elements[6],O.__data[9]=L.elements[7],O.__data[10]=L.elements[8],O.__data[11]=0):(L.toArray(O.__data,H),H+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,b,S,X){const I=A.value,R=b+"_"+S;if(X[R]===void 0)return typeof I=="number"||typeof I=="boolean"?X[R]=I:X[R]=I.clone(),!0;{const U=X[R];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return X[R]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function g(A){const b=A.uniforms;let S=0;const X=16;for(let R=0,U=b.length;R<U;R++){const T=Array.isArray(b[R])?b[R]:[b[R]];for(let _=0,O=T.length;_<O;_++){const j=T[_],tt=Array.isArray(j.value)?j.value:[j.value];for(let H=0,y=tt.length;H<y;H++){const L=tt[H],z=M(L),D=S%X,$=D%z.boundary,P=D+$;S+=$,P!==0&&X-P<z.storage&&(S+=X-P),j.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=S,S+=z.storage}}}const I=S%X;return I>0&&(S+=X-I),A.__size=S,A.__cache={},this}function M(A){const b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function m(A){const b=A.target;b.removeEventListener("dispose",m);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(n[b.id]),delete n[b.id],delete a[b.id]}function f(){for(const A in n)i.deleteBuffer(n[A]);o=[],n={},a={}}return{bind:h,update:c,dispose:f}}class Tm{constructor(t={}){const{canvas:e=uu(),context:s=null,depth:n=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=s.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),M=new Int32Array(4);let m=null,f=null;const A=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=Hn,this.toneMappingExposure=1;const S=this;let X=!1,I=0,R=0,U=null,T=-1,_=null;const O=new he,j=new he;let tt=null;const H=new Gt(0);let y=0,L=e.width,z=e.height,D=1,$=null,P=null;const E=new he(0,0,L,z),N=new he(0,0,L,z);let V=!1;const v=new Ql;let w=!1,B=!1;const F=new ce,Y=new ce,q=new st,Q=new he,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function dt(){return U===null?D:1}let G=s;function Et(C,et){return e.getContext(C,et)}try{const C={alpha:!0,depth:n,stencil:a,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gr}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){const et="webgl2";if(G=Et(et,C),G===null)throw Et(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Mt,bt,St,kt,Lt,k,x,Z,K,it,rt,mt,ft,gt,Tt,ut,_t,Rt,Dt,xt,Ot,Bt,Xt,J;function At(){Mt=new R0(G),Mt.init(),Bt=new pm(G,Mt),bt=new E0(G,Mt,t,Bt),St=new um(G,Mt),bt.reverseDepthBuffer&&d&&St.buffers.depth.setReversed(!0),kt=new D0(G),Lt=new Kp,k=new fm(G,Mt,St,Lt,bt,Bt,kt),x=new b0(S),Z=new C0(S),K=new Bu(G),Xt=new S0(G,K),it=new P0(G,K,kt,Xt),rt=new U0(G,it,K,kt),Dt=new I0(G,bt,k),ut=new T0(Lt),mt=new $p(S,x,Z,Mt,bt,Xt,ut),ft=new ym(S,Lt),gt=new Qp,Tt=new sm(Mt),Rt=new x0(S,x,Z,St,rt,p,h),_t=new lm(S,rt,bt),J=new Em(G,kt,bt,St),xt=new y0(G,Mt,kt),Ot=new L0(G,Mt,kt),kt.programs=mt.programs,S.capabilities=bt,S.extensions=Mt,S.properties=Lt,S.renderLists=gt,S.shadowMap=_t,S.state=St,S.info=kt}At();const ht=new xm(S,G);this.xr=ht,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=Mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(L,z,!1))},this.getSize=function(C){return C.set(L,z)},this.setSize=function(C,et,ct=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=C,z=et,e.width=Math.floor(C*D),e.height=Math.floor(et*D),ct===!0&&(e.style.width=C+"px",e.style.height=et+"px"),this.setViewport(0,0,C,et)},this.getDrawingBufferSize=function(C){return C.set(L*D,z*D).floor()},this.setDrawingBufferSize=function(C,et,ct){L=C,z=et,D=ct,e.width=Math.floor(C*ct),e.height=Math.floor(et*ct),this.setViewport(0,0,C,et)},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(E)},this.setViewport=function(C,et,ct,lt){C.isVector4?E.set(C.x,C.y,C.z,C.w):E.set(C,et,ct,lt),St.viewport(O.copy(E).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(N)},this.setScissor=function(C,et,ct,lt){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,et,ct,lt),St.scissor(j.copy(N).multiplyScalar(D).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(C){St.setScissorTest(V=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){P=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(C=!0,et=!0,ct=!0){let lt=0;if(C){let nt=!1;if(U!==null){const vt=U.texture.format;nt=vt===Zr||vt===qr||vt===Yr}if(nt){const vt=U.texture.type,Pt=vt===xn||vt===Ei||vt===Bs||vt===hs||vt===Wr||vt===Xr,It=Rt.getClearColor(),Ut=Rt.getClearAlpha(),Vt=It.r,Yt=It.g,Nt=It.b;Pt?(g[0]=Vt,g[1]=Yt,g[2]=Nt,g[3]=Ut,G.clearBufferuiv(G.COLOR,0,g)):(M[0]=Vt,M[1]=Yt,M[2]=Nt,M[3]=Ut,G.clearBufferiv(G.COLOR,0,M))}else lt|=G.COLOR_BUFFER_BIT}et&&(lt|=G.DEPTH_BUFFER_BIT),ct&&(lt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),gt.dispose(),Tt.dispose(),Lt.dispose(),x.dispose(),Z.dispose(),rt.dispose(),Xt.dispose(),J.dispose(),mt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Xs),ht.removeEventListener("sessionend",Ms),ci.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const C=kt.autoReset,et=_t.enabled,ct=_t.autoUpdate,lt=_t.needsUpdate,nt=_t.type;At(),kt.autoReset=C,_t.enabled=et,_t.autoUpdate=ct,_t.needsUpdate=lt,_t.type=nt}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){const et=C.target;et.removeEventListener("dispose",Ht),oe(et)}function oe(C){xe(C),Lt.remove(C)}function xe(C){const et=Lt.get(C).programs;et!==void 0&&(et.forEach(function(ct){mt.releaseProgram(ct)}),C.isShaderMaterial&&mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,et,ct,lt,nt,vt){et===null&&(et=ot);const Pt=nt.isMesh&&nt.matrixWorld.determinant()<0,It=mh(C,et,ct,lt,nt);St.setMaterial(lt,Pt);let Ut=ct.index,Vt=1;if(lt.wireframe===!0){if(Ut=it.getWireframeAttribute(ct),Ut===void 0)return;Vt=2}const Yt=ct.drawRange,Nt=ct.attributes.position;let Kt=Yt.start*Vt,ie=(Yt.start+Yt.count)*Vt;vt!==null&&(Kt=Math.max(Kt,vt.start*Vt),ie=Math.min(ie,(vt.start+vt.count)*Vt)),Ut!==null?(Kt=Math.max(Kt,0),ie=Math.min(ie,Ut.count)):Nt!=null&&(Kt=Math.max(Kt,0),ie=Math.min(ie,Nt.count));const se=ie-Kt;if(se<0||se===1/0)return;Xt.setup(nt,lt,It,ct,Ut);let Fe,Qt=xt;if(Ut!==null&&(Fe=K.get(Ut),Qt=Ot,Qt.setIndex(Fe)),nt.isMesh)lt.wireframe===!0?(St.setLineWidth(lt.wireframeLinewidth*dt()),Qt.setMode(G.LINES)):Qt.setMode(G.TRIANGLES);else if(nt.isLine){let Ft=lt.linewidth;Ft===void 0&&(Ft=1),St.setLineWidth(Ft*dt()),nt.isLineSegments?Qt.setMode(G.LINES):nt.isLineLoop?Qt.setMode(G.LINE_LOOP):Qt.setMode(G.LINE_STRIP)}else nt.isPoints?Qt.setMode(G.POINTS):nt.isSprite&&Qt.setMode(G.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)Qt.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Ft=nt._multiDrawStarts,yn=nt._multiDrawCounts,Jt=nt._multiDrawCount,nn=Ut?K.get(Ut).bytesPerElement:1,Pi=Lt.get(lt).currentProgram.getUniforms();for(let Ve=0;Ve<Jt;Ve++)Pi.setValue(G,"_gl_DrawID",Ve),Qt.render(Ft[Ve]/nn,yn[Ve])}else if(nt.isInstancedMesh)Qt.renderInstances(Kt,se,nt.count);else if(ct.isInstancedBufferGeometry){const Ft=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,yn=Math.min(ct.instanceCount,Ft);Qt.renderInstances(Kt,se,yn)}else Qt.render(Kt,se)};function jt(C,et,ct){C.transparent===!0&&C.side===Ne&&C.forceSinglePass===!1?(C.side=ze,C.needsUpdate=!0,qs(C,et,ct),C.side=oi,C.needsUpdate=!0,qs(C,et,ct),C.side=Ne):qs(C,et,ct)}this.compile=function(C,et,ct=null){ct===null&&(ct=C),f=Tt.get(ct),f.init(et),b.push(f),ct.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(f.pushLight(nt),nt.castShadow&&f.pushShadow(nt))}),C!==ct&&C.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(f.pushLight(nt),nt.castShadow&&f.pushShadow(nt))}),f.setupLights();const lt=new Set;return C.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const vt=nt.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){const It=vt[Pt];jt(It,ct,nt),lt.add(It)}else jt(vt,ct,nt),lt.add(vt)}),b.pop(),f=null,lt},this.compileAsync=function(C,et,ct=null){const lt=this.compile(C,et,ct);return new Promise(nt=>{function vt(){if(lt.forEach(function(Pt){Lt.get(Pt).currentProgram.isReady()&&lt.delete(Pt)}),lt.size===0){nt(C);return}setTimeout(vt,10)}Mt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ge=null;function en(C){Ge&&Ge(C)}function Xs(){ci.stop()}function Ms(){ci.start()}const ci=new Jl;ci.setAnimationLoop(en),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(C){Ge=C,ht.setAnimationLoop(C),C===null?ci.stop():ci.start()},ht.addEventListener("sessionstart",Xs),ht.addEventListener("sessionend",Ms),this.render=function(C,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(et),et=ht.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,et,U),f=Tt.get(C,b.length),f.init(et),b.push(f),Y.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),v.setFromProjectionMatrix(Y),B=this.localClippingEnabled,w=ut.init(this.clippingPlanes,B),m=gt.get(C,A.length),m.init(),A.push(m),ht.enabled===!0&&ht.isPresenting===!0){const vt=S.xr.getDepthSensingMesh();vt!==null&&uo(vt,et,-1/0,S.sortObjects)}uo(C,et,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort($,P),at=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,at&&Rt.addToRenderList(m,C),this.info.render.frame++,w===!0&&ut.beginShadows();const ct=f.state.shadowsArray;_t.render(ct,C,et),w===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=m.opaque,nt=m.transmissive;if(f.setupLights(),et.isArrayCamera){const vt=et.cameras;if(nt.length>0)for(let Pt=0,It=vt.length;Pt<It;Pt++){const Ut=vt[Pt];nc(lt,nt,C,Ut)}at&&Rt.render(C);for(let Pt=0,It=vt.length;Pt<It;Pt++){const Ut=vt[Pt];ec(m,C,Ut,Ut.viewport)}}else nt.length>0&&nc(lt,nt,C,et),at&&Rt.render(C),ec(m,C,et);U!==null&&(k.updateMultisampleRenderTarget(U),k.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(S,C,et),Xt.resetDefaultState(),T=-1,_=null,b.pop(),b.length>0?(f=b[b.length-1],w===!0&&ut.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function uo(C,et,ct,lt){if(C.visible===!1)return;if(C.layers.test(et.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(et);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||v.intersectsSprite(C)){lt&&Q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);const Pt=rt.update(C),It=C.material;It.visible&&m.push(C,Pt,It,ct,Q.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||v.intersectsObject(C))){const Pt=rt.update(C),It=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Q.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Q.copy(Pt.boundingSphere.center)),Q.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(It)){const Ut=Pt.groups;for(let Vt=0,Yt=Ut.length;Vt<Yt;Vt++){const Nt=Ut[Vt],Kt=It[Nt.materialIndex];Kt&&Kt.visible&&m.push(C,Pt,Kt,ct,Q.z,Nt)}}else It.visible&&m.push(C,Pt,It,ct,Q.z,null)}}const vt=C.children;for(let Pt=0,It=vt.length;Pt<It;Pt++)uo(vt[Pt],et,ct,lt)}function ec(C,et,ct,lt){const nt=C.opaque,vt=C.transmissive,Pt=C.transparent;f.setupLightsView(ct),w===!0&&ut.setGlobalState(S.clippingPlanes,ct),lt&&St.viewport(O.copy(lt)),nt.length>0&&Ys(nt,et,ct),vt.length>0&&Ys(vt,et,ct),Pt.length>0&&Ys(Pt,et,ct),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function nc(C,et,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[lt.id]===void 0&&(f.state.transmissionRenderTarget[lt.id]=new vn(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float")?fs:xn,minFilter:Bn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const vt=f.state.transmissionRenderTarget[lt.id],Pt=lt.viewport||O;vt.setSize(Pt.z,Pt.w);const It=S.getRenderTarget();S.setRenderTarget(vt),S.getClearColor(H),y=S.getClearAlpha(),y<1&&S.setClearColor(16777215,.5),S.clear(),at&&Rt.render(ct);const Ut=S.toneMapping;S.toneMapping=Hn;const Vt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),f.setupLightsView(lt),w===!0&&ut.setGlobalState(S.clippingPlanes,lt),Ys(C,ct,lt),k.updateMultisampleRenderTarget(vt),k.updateRenderTargetMipmap(vt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Nt=0,Kt=et.length;Nt<Kt;Nt++){const ie=et[Nt],se=ie.object,Fe=ie.geometry,Qt=ie.material,Ft=ie.group;if(Qt.side===Ne&&se.layers.test(lt.layers)){const yn=Qt.side;Qt.side=ze,Qt.needsUpdate=!0,ic(se,ct,lt,Fe,Qt,Ft),Qt.side=yn,Qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(k.updateMultisampleRenderTarget(vt),k.updateRenderTargetMipmap(vt))}S.setRenderTarget(It),S.setClearColor(H,y),Vt!==void 0&&(lt.viewport=Vt),S.toneMapping=Ut}function Ys(C,et,ct){const lt=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,vt=C.length;nt<vt;nt++){const Pt=C[nt],It=Pt.object,Ut=Pt.geometry,Vt=lt===null?Pt.material:lt,Yt=Pt.group;It.layers.test(ct.layers)&&ic(It,et,ct,Ut,Vt,Yt)}}function ic(C,et,ct,lt,nt,vt){C.onBeforeRender(S,et,ct,lt,nt,vt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),nt.onBeforeRender(S,et,ct,lt,C,vt),nt.transparent===!0&&nt.side===Ne&&nt.forceSinglePass===!1?(nt.side=ze,nt.needsUpdate=!0,S.renderBufferDirect(ct,et,lt,nt,C,vt),nt.side=oi,nt.needsUpdate=!0,S.renderBufferDirect(ct,et,lt,nt,C,vt),nt.side=Ne):S.renderBufferDirect(ct,et,lt,nt,C,vt),C.onAfterRender(S,et,ct,lt,nt,vt)}function qs(C,et,ct){et.isScene!==!0&&(et=ot);const lt=Lt.get(C),nt=f.state.lights,vt=f.state.shadowsArray,Pt=nt.state.version,It=mt.getParameters(C,nt.state,vt,et,ct),Ut=mt.getProgramCacheKey(It);let Vt=lt.programs;lt.environment=C.isMeshStandardMaterial?et.environment:null,lt.fog=et.fog,lt.envMap=(C.isMeshStandardMaterial?Z:x).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?et.environmentRotation:C.envMapRotation,Vt===void 0&&(C.addEventListener("dispose",Ht),Vt=new Map,lt.programs=Vt);let Yt=Vt.get(Ut);if(Yt!==void 0){if(lt.currentProgram===Yt&&lt.lightsStateVersion===Pt)return ac(C,It),Yt}else It.uniforms=mt.getUniforms(C),C.onBeforeCompile(It,S),Yt=mt.acquireProgram(It,Ut),Vt.set(Ut,Yt),lt.uniforms=It.uniforms;const Nt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=ut.uniform),ac(C,It),lt.needsLights=_h(C),lt.lightsStateVersion=Pt,lt.needsLights&&(Nt.ambientLightColor.value=nt.state.ambient,Nt.lightProbe.value=nt.state.probe,Nt.directionalLights.value=nt.state.directional,Nt.directionalLightShadows.value=nt.state.directionalShadow,Nt.spotLights.value=nt.state.spot,Nt.spotLightShadows.value=nt.state.spotShadow,Nt.rectAreaLights.value=nt.state.rectArea,Nt.ltc_1.value=nt.state.rectAreaLTC1,Nt.ltc_2.value=nt.state.rectAreaLTC2,Nt.pointLights.value=nt.state.point,Nt.pointLightShadows.value=nt.state.pointShadow,Nt.hemisphereLights.value=nt.state.hemi,Nt.directionalShadowMap.value=nt.state.directionalShadowMap,Nt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Nt.spotShadowMap.value=nt.state.spotShadowMap,Nt.spotLightMatrix.value=nt.state.spotLightMatrix,Nt.spotLightMap.value=nt.state.spotLightMap,Nt.pointShadowMap.value=nt.state.pointShadowMap,Nt.pointShadowMatrix.value=nt.state.pointShadowMatrix),lt.currentProgram=Yt,lt.uniformsList=null,Yt}function sc(C){if(C.uniformsList===null){const et=C.currentProgram.getUniforms();C.uniformsList=Ha.seqWithValue(et.seq,C.uniforms)}return C.uniformsList}function ac(C,et){const ct=Lt.get(C);ct.outputColorSpace=et.outputColorSpace,ct.batching=et.batching,ct.batchingColor=et.batchingColor,ct.instancing=et.instancing,ct.instancingColor=et.instancingColor,ct.instancingMorph=et.instancingMorph,ct.skinning=et.skinning,ct.morphTargets=et.morphTargets,ct.morphNormals=et.morphNormals,ct.morphColors=et.morphColors,ct.morphTargetsCount=et.morphTargetsCount,ct.numClippingPlanes=et.numClippingPlanes,ct.numIntersection=et.numClipIntersection,ct.vertexAlphas=et.vertexAlphas,ct.vertexTangents=et.vertexTangents,ct.toneMapping=et.toneMapping}function mh(C,et,ct,lt,nt){et.isScene!==!0&&(et=ot),k.resetTextureUnits();const vt=et.fog,Pt=lt.isMeshStandardMaterial?et.environment:null,It=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ps,Ut=(lt.isMeshStandardMaterial?Z:x).get(lt.envMap||Pt),Vt=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Yt=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Nt=!!ct.morphAttributes.position,Kt=!!ct.morphAttributes.normal,ie=!!ct.morphAttributes.color;let se=Hn;lt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(se=S.toneMapping);const Fe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Qt=Fe!==void 0?Fe.length:0,Ft=Lt.get(lt),yn=f.state.lights;if(w===!0&&(B===!0||C!==_)){const $e=C===_&&lt.id===T;ut.setState(lt,C,$e)}let Jt=!1;lt.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==yn.state.version||Ft.outputColorSpace!==It||nt.isBatchedMesh&&Ft.batching===!1||!nt.isBatchedMesh&&Ft.batching===!0||nt.isBatchedMesh&&Ft.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Ft.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Ft.instancing===!1||!nt.isInstancedMesh&&Ft.instancing===!0||nt.isSkinnedMesh&&Ft.skinning===!1||!nt.isSkinnedMesh&&Ft.skinning===!0||nt.isInstancedMesh&&Ft.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Ft.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Ft.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Ft.instancingMorph===!1&&nt.morphTexture!==null||Ft.envMap!==Ut||lt.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ut.numPlanes||Ft.numIntersection!==ut.numIntersection)||Ft.vertexAlphas!==Vt||Ft.vertexTangents!==Yt||Ft.morphTargets!==Nt||Ft.morphNormals!==Kt||Ft.morphColors!==ie||Ft.toneMapping!==se||Ft.morphTargetsCount!==Qt)&&(Jt=!0):(Jt=!0,Ft.__version=lt.version);let nn=Ft.currentProgram;Jt===!0&&(nn=qs(lt,et,nt));let Pi=!1,Ve=!1,vs=!1;const ae=nn.getUniforms(),pn=Ft.uniforms;if(St.useProgram(nn.program)&&(Pi=!0,Ve=!0,vs=!0),lt.id!==T&&(T=lt.id,Ve=!0),Pi||_!==C){St.buffers.depth.getReversed()?(F.copy(C.projectionMatrix),fu(F),pu(F),ae.setValue(G,"projectionMatrix",F)):ae.setValue(G,"projectionMatrix",C.projectionMatrix),ae.setValue(G,"viewMatrix",C.matrixWorldInverse);const Xn=ae.map.cameraPosition;Xn!==void 0&&Xn.setValue(G,q.setFromMatrixPosition(C.matrixWorld)),bt.logarithmicDepthBuffer&&ae.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ae.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,Ve=!0,vs=!0)}if(nt.isSkinnedMesh){ae.setOptional(G,nt,"bindMatrix"),ae.setOptional(G,nt,"bindMatrixInverse");const $e=nt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ae.setValue(G,"boneTexture",$e.boneTexture,k))}nt.isBatchedMesh&&(ae.setOptional(G,nt,"batchingTexture"),ae.setValue(G,"batchingTexture",nt._matricesTexture,k),ae.setOptional(G,nt,"batchingIdTexture"),ae.setValue(G,"batchingIdTexture",nt._indirectTexture,k),ae.setOptional(G,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ae.setValue(G,"batchingColorTexture",nt._colorsTexture,k));const xs=ct.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&Dt.update(nt,ct,nn),(Ve||Ft.receiveShadow!==nt.receiveShadow)&&(Ft.receiveShadow=nt.receiveShadow,ae.setValue(G,"receiveShadow",nt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(pn.envMap.value=Ut,pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&et.environment!==null&&(pn.envMapIntensity.value=et.environmentIntensity),Ve&&(ae.setValue(G,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&gh(pn,vs),vt&&lt.fog===!0&&ft.refreshFogUniforms(pn,vt),ft.refreshMaterialUniforms(pn,lt,D,z,f.state.transmissionRenderTarget[C.id]),Ha.upload(G,sc(Ft),pn,k)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Ha.upload(G,sc(Ft),pn,k),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ae.setValue(G,"center",nt.center),ae.setValue(G,"modelViewMatrix",nt.modelViewMatrix),ae.setValue(G,"normalMatrix",nt.normalMatrix),ae.setValue(G,"modelMatrix",nt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const $e=lt.uniformsGroups;for(let Xn=0,Yn=$e.length;Xn<Yn;Xn++){const oc=$e[Xn];J.update(oc,nn),J.bind(oc,nn)}}return nn}function gh(C,et){C.ambientLightColor.needsUpdate=et,C.lightProbe.needsUpdate=et,C.directionalLights.needsUpdate=et,C.directionalLightShadows.needsUpdate=et,C.pointLights.needsUpdate=et,C.pointLightShadows.needsUpdate=et,C.spotLights.needsUpdate=et,C.spotLightShadows.needsUpdate=et,C.rectAreaLights.needsUpdate=et,C.hemisphereLights.needsUpdate=et}function _h(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,et,ct){Lt.get(C.texture).__webglTexture=et,Lt.get(C.depthTexture).__webglTexture=ct;const lt=Lt.get(C);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,et){const ct=Lt.get(C);ct.__webglFramebuffer=et,ct.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(C,et=0,ct=0){U=C,I=et,R=ct;let lt=!0,nt=null,vt=!1,Pt=!1;if(C){const Ut=Lt.get(C);if(Ut.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(G.FRAMEBUFFER,null),lt=!1;else if(Ut.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Ut.__hasExternalTextures)k.rebindTextures(C,Lt.get(C.texture).__webglTexture,Lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Nt=C.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}const Vt=C.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Pt=!0);const Yt=Lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[et])?nt=Yt[et][ct]:nt=Yt[et],vt=!0):C.samples>0&&k.useMultisampledRTT(C)===!1?nt=Lt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?nt=Yt[ct]:nt=Yt,O.copy(C.viewport),j.copy(C.scissor),tt=C.scissorTest}else O.copy(E).multiplyScalar(D).floor(),j.copy(N).multiplyScalar(D).floor(),tt=V;if(St.bindFramebuffer(G.FRAMEBUFFER,nt)&&lt&&St.drawBuffers(C,nt),St.viewport(O),St.scissor(j),St.setScissorTest(tt),vt){const Ut=Lt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ut.__webglTexture,ct)}else if(Pt){const Ut=Lt.get(C.texture),Vt=et||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ut.__webglTexture,ct||0,Vt)}T=-1},this.readRenderTargetPixels=function(C,et,ct,lt,nt,vt,Pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){St.bindFramebuffer(G.FRAMEBUFFER,It);try{const Ut=C.texture,Vt=Ut.format,Yt=Ut.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=C.width-lt&&ct>=0&&ct<=C.height-nt&&G.readPixels(et,ct,lt,nt,Bt.convert(Vt),Bt.convert(Yt),vt)}finally{const Ut=U!==null?Lt.get(U).__webglFramebuffer:null;St.bindFramebuffer(G.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,et,ct,lt,nt,vt,Pt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(It=It[Pt]),It){const Ut=C.texture,Vt=Ut.format,Yt=Ut.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=C.width-lt&&ct>=0&&ct<=C.height-nt){St.bindFramebuffer(G.FRAMEBUFFER,It);const Nt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.bufferData(G.PIXEL_PACK_BUFFER,vt.byteLength,G.STREAM_READ),G.readPixels(et,ct,lt,nt,Bt.convert(Vt),Bt.convert(Yt),0);const Kt=U!==null?Lt.get(U).__webglFramebuffer:null;St.bindFramebuffer(G.FRAMEBUFFER,Kt);const ie=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await du(G,ie,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Nt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,vt),G.deleteBuffer(Nt),G.deleteSync(ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,et=null,ct=0){C.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,C=arguments[1]);const lt=Math.pow(2,-ct),nt=Math.floor(C.image.width*lt),vt=Math.floor(C.image.height*lt),Pt=et!==null?et.x:0,It=et!==null?et.y:0;k.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,Pt,It,nt,vt),St.unbindTexture()},this.copyTextureToTexture=function(C,et,ct=null,lt=null,nt=0){C.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,C=arguments[1],et=arguments[2],nt=arguments[3]||0,ct=null);let vt,Pt,It,Ut,Vt,Yt,Nt,Kt,ie;const se=C.isCompressedTexture?C.mipmaps[nt]:C.image;ct!==null?(vt=ct.max.x-ct.min.x,Pt=ct.max.y-ct.min.y,It=ct.isBox3?ct.max.z-ct.min.z:1,Ut=ct.min.x,Vt=ct.min.y,Yt=ct.isBox3?ct.min.z:0):(vt=se.width,Pt=se.height,It=se.depth||1,Ut=0,Vt=0,Yt=0),lt!==null?(Nt=lt.x,Kt=lt.y,ie=lt.z):(Nt=0,Kt=0,ie=0);const Fe=Bt.convert(et.format),Qt=Bt.convert(et.type);let Ft;et.isData3DTexture?(k.setTexture3D(et,0),Ft=G.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(k.setTexture2DArray(et,0),Ft=G.TEXTURE_2D_ARRAY):(k.setTexture2D(et,0),Ft=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,et.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,et.unpackAlignment);const yn=G.getParameter(G.UNPACK_ROW_LENGTH),Jt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),nn=G.getParameter(G.UNPACK_SKIP_PIXELS),Pi=G.getParameter(G.UNPACK_SKIP_ROWS),Ve=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,se.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,se.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),G.pixelStorei(G.UNPACK_SKIP_ROWS,Vt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Yt);const vs=C.isDataArrayTexture||C.isData3DTexture,ae=et.isDataArrayTexture||et.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const pn=Lt.get(C),xs=Lt.get(et),$e=Lt.get(pn.__renderTarget),Xn=Lt.get(xs.__renderTarget);St.bindFramebuffer(G.READ_FRAMEBUFFER,$e.__webglFramebuffer),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Yn=0;Yn<It;Yn++)vs&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(C).__webglTexture,nt,Yt+Yn),C.isDepthTexture?(ae&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(et).__webglTexture,nt,ie+Yn),G.blitFramebuffer(Ut,Vt,vt,Pt,Nt,Kt,vt,Pt,G.DEPTH_BUFFER_BIT,G.NEAREST)):ae?G.copyTexSubImage3D(Ft,nt,Nt,Kt,ie+Yn,Ut,Vt,vt,Pt):G.copyTexSubImage2D(Ft,nt,Nt,Kt,ie+Yn,Ut,Vt,vt,Pt);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ae?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ft,nt,Nt,Kt,ie,vt,Pt,It,Fe,Qt,se.data):et.isCompressedArrayTexture?G.compressedTexSubImage3D(Ft,nt,Nt,Kt,ie,vt,Pt,It,Fe,se.data):G.texSubImage3D(Ft,nt,Nt,Kt,ie,vt,Pt,It,Fe,Qt,se):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,nt,Nt,Kt,vt,Pt,Fe,Qt,se.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,nt,Nt,Kt,se.width,se.height,Fe,se.data):G.texSubImage2D(G.TEXTURE_2D,nt,Nt,Kt,vt,Pt,Fe,Qt,se);G.pixelStorei(G.UNPACK_ROW_LENGTH,yn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,nn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Pi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ve),nt===0&&et.generateMipmaps&&G.generateMipmap(Ft),St.unbindTexture()},this.copyTextureToTexture3D=function(C,et,ct=null,lt=null,nt=0){return C.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,C=arguments[2],et=arguments[3],nt=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,et,ct,lt,nt)},this.initRenderTarget=function(C){Lt.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){I=0,R=0,U=null,St.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}class sl extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bm extends Ce{constructor(t=null,e=1,s=1,n,a,o,r,h,c=Ze,l=Ze,u,d){super(null,o,r,h,c,l,n,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wm extends Vs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new ce,Nr=new ao,ma=new so,ga=new st;class bi extends He{constructor(t=new ue,e=new wm){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const s=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,o=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ma.copy(s.boundingSphere),ma.applyMatrix4(n),ma.radius+=a,t.ray.intersectsSphere(ma)===!1)return;al.copy(n).invert(),Nr.copy(t.ray).applyMatrix4(al);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=r*r,c=s.index,u=s.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,M=p;g<M;g++){const m=c.getX(g);ga.fromBufferAttribute(u,m),ol(ga,m,h,n,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,M=p;g<M;g++)ga.fromBufferAttribute(u,g),ol(ga,g,h,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){const n=e[s[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=n.length;a<o;a++){const r=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function ol(i,t,e,s,n,a,o){const r=Nr.distanceSqToPoint(i);if(r<e){const h=new st;Nr.closestPointToPoint(i,h),h.applyMatrix4(s);const c=n.ray.origin.distanceTo(h);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class rl extends Ce{constructor(t,e,s,n,a,o,r,h,c){super(t,e,s,n,a,o,r,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const cl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Am{constructor(t,e,s){const n=this;let a=!1,o=0,r=0,h;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this.itemStart=function(l){r++,a===!1&&n.onStart!==void 0&&n.onStart(l,o,r),a=!0},this.itemEnd=function(l){o++,n.onProgress!==void 0&&n.onProgress(l,o,r),o===r&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return h?h(l):l},this.setURLModifier=function(l){return h=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){const u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null}}}const Cm=new Am;class jr{constructor(t){this.manager=t!==void 0?t:Cm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const s=this;return new Promise(function(n,a){s.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}jr.DEFAULT_MATERIAL_NAME="__DEFAULT";class Rm extends jr{constructor(t){super(t)}load(t,e,s,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,o=cl.get(t);if(o!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(o),a.manager.itemEnd(t)},0),o;const r=ks("img");function h(){l(),cl.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(u){l(),n&&n(u),a.manager.itemError(t),a.manager.itemEnd(t)}function l(){r.removeEventListener("load",h,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",h,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),a.manager.itemStart(t),r.src=t,r}}class Pm extends jr{constructor(t){super(t)}load(t,e,s,n){const a=new Ce,o=new Rm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(r){a.image=r,a.needsUpdate=!0,e!==void 0&&e(a)},s,n),a}}const ll=new ce;class Lm{constructor(t,e,s=0,n=1/0){this.ray=new ao(t,e),this.near=s,this.far=n,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ll.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ll),this}intersectObject(t,e=!0,s=[]){return Fr(t,this,s,e),s.sort(hl),s}intersectObjects(t,e=!0,s=[]){for(let n=0,a=t.length;n<a;n++)Fr(t[n],this,s,e);return s.sort(hl),s}}function hl(i,t){return i.distance-t.distance}function Fr(i,t,e,s){let n=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(n=!1),n===!0&&s===!0){const a=i.children;for(let o=0,r=a.length;o<r;o++)Fr(a[o],t,e,!0)}}class ul{constructor(t=1,e=0,s=0){return this.radius=t,this.phi=e,this.theta=s,this}set(t,e,s){return this.radius=t,this.phi=e,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,s){return this.radius=Math.sqrt(t*t+e*e+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dm extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gr);const dl={type:"change"},Qr={type:"start"},oh={type:"end"},_a=new ao,fl=new Un,Im=Math.cos(70*hu.DEG2RAD),pe=new st,Be=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Go=1e-6;class Um extends Dm{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.enabled=!0,this.target=new st,this.cursor=new st,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new st,this._lastQuaternion=new Ti,this._lastTargetPosition=new st,this._quat=new Ti().setFromUnitVectors(t.up,new st(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ul,this._sphericalDelta=new ul,this._scale=1,this._panOffset=new st,this._rotateStart=new Wt,this._rotateEnd=new Wt,this._rotateDelta=new Wt,this._panStart=new Wt,this._panEnd=new Wt,this._panDelta=new Wt,this._dollyStart=new Wt,this._dollyEnd=new Wt,this._dollyDelta=new Wt,this._dollyDirection=new st,this._mouse=new Wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fm.bind(this),this._onPointerDown=Nm.bind(this),this._onPointerUp=Om.bind(this),this._onContextMenu=Wm.bind(this),this._onMouseWheel=zm.bind(this),this._onKeyDown=Hm.bind(this),this._onTouchStart=Gm.bind(this),this._onTouchMove=Vm.bind(this),this._onMouseDown=Bm.bind(this),this._onMouseMove=km.bind(this),this._interceptControlDown=Xm.bind(this),this._interceptControlUp=Ym.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dl),this.update(),this.state=ne.NONE}update(t=null){const e=this.object.position;pe.copy(e).sub(this.target),pe.applyQuaternion(this._quat),this._spherical.setFromVector3(pe),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(s)&&isFinite(n)&&(s<-Math.PI?s+=Be:s>Math.PI&&(s-=Be),n<-Math.PI?n+=Be:n>Math.PI&&(n-=Be),s<=n?this._spherical.theta=Math.max(s,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+n)/2?Math.max(s,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(pe.setFromSpherical(this._spherical),pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=pe.length();o=this._clampDistance(r*this._scale);const h=r-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){const r=new st(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;const c=new st(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_a.origin.copy(this.object.position),_a.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_a.direction))<Im?this.object.lookAt(this.target):(fl.setFromNormalAndCoplanarPoint(this.object.up,this.target),_a.intersectPlane(fl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Go||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Go||this._lastTargetPosition.distanceToSquared(this.target)>Go?(this.dispatchEvent(dl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Be/60*this.autoRotateSpeed*t:Be/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pe.setFromMatrixColumn(e,0),pe.multiplyScalar(-t),this._panOffset.add(pe)}_panUp(t,e){this.screenSpacePanning===!0?pe.setFromMatrixColumn(e,1):(pe.setFromMatrixColumn(e,0),pe.crossVectors(this.object.up,pe)),pe.multiplyScalar(t),this._panOffset.add(pe)}_pan(t,e){const s=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;pe.copy(n).sub(this.target);let a=pe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/s.clientHeight,this.object.matrix),this._panUp(2*e*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),n=t-s.left,a=e-s.top,o=s.width,r=s.height;this._mouse.x=n/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Be*this._rotateDelta.x/e.clientHeight),this._rotateUp(Be*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Be*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Be*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Be*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Be*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(s,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(s,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(s*s+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),n=.5*(t.pageX+s.x),a=.5*(t.pageY+s.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Be*this._rotateDelta.x/e.clientHeight),this._rotateUp(Be*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(s,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),s=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(s*s+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Nm(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Fm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Om(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(oh),this.state=ne.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Bm(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case is.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case is.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Qr)}function km(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function zm(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(Qr),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(oh))}function Hm(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Gm(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Qr)}function Vm(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function Wm(i){this.enabled!==!1&&i.preventDefault()}function Xm(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ym(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Or={low:{id:"low",label:"流畅",mainCount:31e3,baseCount:12e3,ambientStarCount:3500,petalCount:180},medium:{id:"medium",label:"标准",mainCount:6e4,baseCount:24e3,ambientStarCount:6500,petalCount:324},high:{id:"high",label:"精细",mainCount:105e3,baseCount:42e3,ambientStarCount:11e3,petalCount:480}},Ns={lantern:"星河宫灯",year2027:"2027",goat:"丁未吉羊",nebula:"星云散开"},Si=["lantern","year2027","goat","nebula"];function Sn(i){return{positions:new Float32Array(i*3),colorWeights:new Float32Array(i*3),sizes:new Float32Array(i),phases:new Float32Array(i)}}function Le(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const qm=4.34,Zm=-4.22,$m=1.82,ye=.52,Fn=2.16,rh=3.52,Ma=2.7,va=-2.8,rn=.82,ws=1,xa=1.56,Cn=2.16,Dn=.82,dn=-3.56,Ga=-2.96,Va=2.59,pl=.13;function ro(i,t){const e=i.length;if(e===0)return 0;if(i[e-1][0]>=i[0][0]){if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t>=a&&t<=o){const r=(t-a)/Math.max(1e-6,o-a);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}else{if(t>=i[0][0])return i[0][1];if(t<=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t<=a&&t>=o){const r=(a-t)/Math.max(1e-6,a-o);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}return i[e-1][1]}const Km=[[4.34,1.66],[4.26,1.82],[4.12,1.96],[3.88,2.09],[3.56,2.21],[3.18,2.31],[2.76,2.39],[2.42,2.43],[2.16,2.46],[1.86,2.63],[1.52,2.84],[1.16,3.06],[.82,3.28],[.44,3.4],[0,3.47],[-.55,3.51],[-1.2,3.52],[-1.85,3.5],[-2.35,3.44],[-2.78,3.37],[-3.2,3.29],[-3.46,3.24],[-3.56,3.16]],jm=[[.86,3.23],[.4,3.25],[-.35,3.26],[-1.25,3.26],[-2.05,3.24],[-2.7,3.22],[-3.18,3.22],[-3.48,3.23],[-3.58,3.16]],Qm=[[.52,-3.88],[.62,-3.94],[.74,-4.04],[.88,-4.14],[1.04,-4.2],[1.16,-4.22],[1.38,-4.22],[1.56,-4.18],[1.74,-4.13],[1.9,-4.09],[2.04,-4.06],[2.18,-4.04],[2.28,-4.01],[2.4,-3.9],[2.54,-3.74],[2.68,-3.61],[2.82,-3.51],[2.94,-3.44],[3.05,-3.53],[3.15,-3.58],[3.23,-3.48]],Jm=[[.52,3.98],[.62,4.1],[.76,4.23],[.98,4.31],[1.32,4.34],[1.62,4.34],[1.74,4.3],[1.86,4.22],[1.98,4.09],[2.09,3.88],[2.21,3.56],[2.31,3.18],[2.39,2.76],[2.46,2.16],[2.63,1.86],[2.84,1.52],[3.06,1.16],[3.26,.82],[3.37,.44],[3.43,0],[3.46,-.9]];function Os(i){return ro(Qm,i)}function Ya(i){return ro(Jm,i)}function ts(i){if(i>=dn)return ro(Km,i);if(i>=-4.01)return 2.72-.44*((dn-i)/(dn- -4.01));const t=Math.min(1,Math.max(0,(-4.01-i)/(-4.01-Zm)));return 2.28-.9*Math.pow(t,1.25)}function Yi(i){return i>=Dn?ts(i):ro(jm,i)}function ml(i){return 2.13+.14*Math.min(1,Math.max(0,(1.92-i)/5.93))}function le(i,t){const e=Ya(Math.min(t,2.44)),s=Os(Math.min(t,3.2));let n=1;const a=Math.min(e-.15,2.95),o=Math.max(s+.15,-3);if(i>a){const c=Math.min(1,Math.max(0,(i-a)/Math.max(.2,e-a)));n=Math.pow(Math.max(.08,1-Math.pow(c,2.35)*.78),.5)}else if(i<o){const c=Math.min(1,Math.max(0,(o-i)/Math.max(.2,o-s)));n=Math.pow(Math.max(.08,1-Math.pow(c,2.4)*.72),.52)}const r=Math.max(Fn+.1,ts(Math.max(dn,i)));let h=1;if(t<=Fn){const c=Math.min(1,Math.max(0,(t-ye)/(Fn-ye)));h=.88+.12*Math.sin(c*Math.PI*.86)}else{const c=Math.min(1,Math.max(0,(t-Fn)/Math.max(.26,r-Fn))),l=c>.74?Math.pow((c-.74)/.26,2)*.1:0;h=.96-.19*Math.pow(c,1.08)-l}return $m*n*Math.max(.26,h)}function qa(i){if(i>=-1.78)return 3+.03*Math.sin((.86-i)/2.64*Math.PI);const t=Math.min(1,Math.max(0,(-1.78-i)/(-1.78- -2.74))),e=Math.pow(t,1.2);return 3-(3-2.46)*e}function tg(i,t){const e=Yi(i);if(i>.88||i<dn||t>e+.01)return!1;if(i>=-1.78)return t>=qa(i);if(i<=-3.14&&t>=2.94+(-3.14-i)*.28)return t<=e+.01;const s=qa(i),n=-3.26+Math.max(0,2.94-t)*.26;return i>=n&&t>=s&&t>=2.54||Math.hypot((i-Ga)/.22,(t-Va)/.19)<=1&&t>=2.41}function eg(i=1,t=0){const a=[],o=[];for(let u=0;u<=30;u++){const d=u/30,p=ye+.04+d*(rh-.06-ye),g=Ya(p)-.03,M=Os(Math.min(p,3.2))+.03,m=Math.min(M,g-.1),f=Math.max(g,m+.1),A=(m+f)*.5,b=(f-m)*.5;for(let S=0;S<=40;S++){const X=S/40*Math.PI*2,I=Math.cos(X),R=Math.sin(X),U=Math.sign(I)*Math.pow(Math.abs(I),.72),T=A+U*b,_=le(T,p)*.968,j=Math.sign(R)*Math.pow(Math.abs(R),.76)*_;a.push(T*i,p*i+t,j*i)}}const r=41;for(let u=0;u<30;u++)for(let d=0;d<40;d++){const p=u*r+d,g=(u+1)*r+d,M=(u+1)*r+(d+1),m=u*r+(d+1);o.push(p,g,m,g,M,m)}const h=new ue;h.setAttribute("position",new tn(a,3)),h.setIndex(o),h.computeVertexNormals();const c=new Ri({colorWrite:!1,depthWrite:!0,side:Ne}),l=new Ae(h,c);return l.renderOrder=-5,l}function ng(i,t=1,e=0){const s=Sn(i),n=Le(20270120),{positions:a,colorWeights:o,sizes:r,phases:h}=s;let c=0;const l=(v,w,B,F,Y,q,Q,ot)=>{if(c>=i)return;const at=c*3;a[at]=v*t,a[at+1]=w*t+e,a[at+2]=B*t,o[at]=F,o[at+1]=Y,o[at+2]=q,r[c]=Q,h[c]=Math.min(1,Math.max(0,(v+4.35)/8.7)),c++},u=(v,w)=>{const B=Math.hypot(v-Ma,w-rn),F=Math.hypot(v-va,w-rn);return B<ws&&w<rn+ws*.94||F<ws&&w<rn+ws*.94},d=(v,w)=>{const B=Ya(w),F=le(Math.min(B-.5,2.95),w),Y=Math.min(1,Math.abs(v)/Math.max(.2,F)),q=Math.pow(Y,2.2)*.78;return B-q},p=(v,w)=>{const B=Os(w),F=le(Math.max(B+.5,-3),w),Y=Math.min(1,Math.abs(v)/Math.max(.2,F)),q=w>2.28?.34:.64,Q=Math.pow(Y,2.2)*q;return B+Q},g=(v,w,B,F,Y,q,Q,ot,at=.014)=>{if(w.length<2)return;const dt=[];let G=0;for(let Et=0;Et<w.length-1;Et++){const Mt=Math.hypot(w[Et+1][0]-w[Et][0],w[Et+1][1]-w[Et][1]);dt.push(Mt),G+=Mt}for(let Et=0;Et<B&&c<i;Et++){let Mt=n()*G,bt=0;for(;bt<dt.length-1&&Mt>dt[bt];)Mt-=dt[bt],bt++;const St=dt[bt]>0?Mt/dt[bt]:0,kt=w[bt][0]+(w[bt+1][0]-w[bt][0])*St+(n()-.5)*at,Lt=w[bt][1]+(w[bt+1][1]-w[bt][1])*St+(n()-.5)*at,k=v(Lt,kt)+(n()-.5)*at*.6;l(k,kt,Lt,F,Y,q,Q+n()*ot)}},M=(v,w,B,F,Y,q,Q,ot,at,dt)=>{for(let G=0;G<Y&&c<i;G++){let Et=n(),Mt=n();Et+Mt>1&&(Et=1-Et,Mt=1-Mt);const bt=1-Et-Mt,St=w[0]*bt+B[0]*Et+F[0]*Mt,kt=w[1]*bt+B[1]*Et+F[1]*Mt;l(v(kt,St)+(n()-.5)*.012,St,kt,q,Q,ot,at+n()*dt)}},m=(v,w,B,F,Y,q,Q,ot=.015)=>{if(v.length<2)return;const at=[];let dt=0;for(let G=0;G<v.length-1;G++){const Et=Math.hypot(v[G+1][0]-v[G][0],v[G+1][1]-v[G][1],v[G+1][2]-v[G][2]);at.push(Et),dt+=Et}for(let G=0;G<w&&c<i;G++){let Et=n()*dt,Mt=0;for(;Mt<at.length-1&&Et>at[Mt];)Et-=at[Mt],Mt++;const bt=at[Mt]>0?Et/at[Mt]:0,St=v[Mt],kt=v[Mt+1];l(St[0]+(kt[0]-St[0])*bt+(n()-.5)*ot,St[1]+(kt[1]-St[1])*bt+(n()-.5)*ot,St[2]+(kt[2]-St[2])*bt+(n()-.5)*ot,B,F,Y,q+n()*Q)}},f=Math.floor(i*.11),A=Math.floor(f*.5),b=f-A,S=(v,w)=>d(v,w)+.004,X=(v,w)=>p(v,w)-.006,I=Math.floor(A*.24);for(let v=0;v<I&&c<i;v++){const w=(n()*2-1)*1.06,F=1.69+(1-(w/1.12)**2)*.015+(n()-.5)*.018;l(S(w,F),F,w,1,.87,.14,.76+n()*.32)}const R=Math.floor(A*.22),U=Math.floor(A*.11),T=Math.floor(A*.05);for(const v of[-1,1]){const w=[[1.7,v*.96],[1.79,v*1.32],[1.87,v*1.68],[1.79,v*1.71],[1.66,v*1.57],[1.57,v*1.38],[1.55,v*1.2],[1.61,v*1.04],[1.7,v*.96]];g(S,w,R,1,.88,.15,.8,.34),g(S,[[1.7,v*1.02],[1.74,v*1.36],[1.83,v*1.65]],T,1,.91,.18,.8,.3),M((B,F)=>d(B,F)+.002,[1.7,v*.98],[1.86,v*1.66],[1.56,v*1.32],U,.92,.76,.16,.64,.26)}const _=Math.floor(b*.3);for(let v=0;v<_&&c<i;v++){const w=(n()*2-1)*1.36,F=2.06+(1-(w/1.4)**2)*.016+(n()-.5)*.02;l(X(w,F),F,w,1,.08,.06,.8+n()*.36)}const O=Math.floor(b*.22),j=Math.floor(b*.13);for(const v of[-1,1]){const w=[[2.08,v*1.02],[2.1,v*1.44],[2.08,v*1.72],[1.99,v*1.74],[1.86,v*1.58],[1.83,v*1.34],[1.94,v*1.12],[2.08,v*1.02]];g(X,w,O,1,.07,.05,.82,.36),M((B,F)=>p(B,F)-.006,[2.08,v*1.06],[2.08,v*1.7],[1.84,v*1.46],j,.92,.08,.06,.68,.28)}const tt=Math.floor(i*.065);g((v,w)=>d(v,w)+.014,[[.62,-.92],[.72,-.98],[1.1,-.8],[1.2,-.58],[1.22,0],[1.2,.58],[1.1,.8],[.72,.98],[.62,.92],[.6,0],[.62,-.92]],Math.floor(tt*.34),.66,.53,.31,.72,.3);const H=Math.floor(tt*.14);for(let v=0;v<H&&c<i;v++){const w=n(),B=.64+w*.56,F=.92-w*.24,Y=(n()*2-1)*F;l(d(Y,B)+.01,B,Y,.34,.25,.16,.52+n()*.24)}const y=Math.floor(tt*.08);for(const v of[-1,1])g((w,B)=>d(w,B)+.016,[[1.22,v*1.38],[.98,v*1.44],[.74,v*1.36]],y,.74,.6,.35,.74,.3);g((v,w)=>p(v,w)-.016,[[.64,-1.16],[.96,-.96],[1,0],[.96,.96],[.64,1.16],[.6,0],[.64,-1.16]],Math.floor(tt*.24),.74,.6,.35,.74,.32);for(const v of[-1,1])g((w,B)=>p(w,B)-.016,[[.88,v*1.2],[.86,v*1.46]],Math.floor(tt*.05),.92,.1,.08,.76,.3);const L=Math.floor(i*.205/4),z=[[Ma,xa],[Ma,-xa],[va,xa],[va,-xa]];for(const[v,w]of z){const B=Math.sign(w),F=.255,Y=.6;for(let q=0;q<L&&c<i;q++){const Q=n(),ot=n()*Math.PI*2;if(Q<.41){const at=n()<.56,dt=at?rn+(n()-.5)*.032:Y+n()*(rn-Y),G=at?(n()*2-1)*F:B*F,Et=at?.94:1.06;l(v+Math.cos(ot)*dt,rn+Math.sin(ot)*dt,w+G,.56*Et,.32*Et,.16*Et,.72+n()*.4)}else if(Q<.59){const at=Y+(n()-.5)*.032;l(v+Math.cos(ot)*at,rn+Math.sin(ot)*at,w+B*(F-.014),.86,.73,.48,.78+n()*.34)}else if(Q<.92){const at=q%5,dt=.18+Math.sqrt(n())*.8,G=dt*Y,Et=dt*.22,Mt=at/5*Math.PI*2+Et,bt=Mt+(n()-.5)*.44,St=Math.abs(bt-Mt)>.17||dt>.92;l(v+Math.cos(bt)*G,rn+Math.sin(bt)*G,w+B*(F-.022),St?.9:.75,St?.77:.62,St?.51:.38,St?.78+n()*.32:.68+n()*.32)}else{const at=Math.sqrt(n())*.125;l(v+Math.cos(ot)*at,rn+Math.sin(ot)*at,w+B*(F-.005),.92,.79,.54,.8+n()*.34)}}}const D=Math.max(16,Math.floor(i*.2/52)),$=[],P=[];for(let v=0;v<=12;v++){const w=v/12,B=Cn-w*(Cn-Dn),F=ts(B),Y=.18*(1-w*.7),q=B-Y,Q=le(q,F)*.94;$.push([q,F,Q]),P.push([q,F,-Q])}m($,D*2,.84,.71,.45,.74,.3),m(P,D*2,.84,.71,.45,.74,.3);const E=[];for(let v=0;v<=14;v++){const w=v/14*2-1,B=Yi(Dn),F=le(Dn,B)*.94;E.push([Dn-w*w*.055,B+(1-w*w)*.032,w*F])}m(E,Math.floor(D*1.5),.9,.77,.51,.78,.3);for(const v of[-1,1]){const w=(q,Q,ot,at=.02)=>{q.push([Q,ot,v*(le(Q,ot)+at)])},B=[];for(let q=0;q<=24;q++){const Q=.86-q/24*(.86-dn);w(B,Q,Yi(Q))}w(B,-3.44,3.04),w(B,-3.26,2.94),w(B,-3.21,2.75),w(B,-3.16,2.58);for(let q=0;q<=10;q++){const Q=Math.PI+q/10*Math.PI*.76,ot=Ga+Math.cos(Q)*.21,at=Va+Math.sin(Q)*.18;w(B,ot,at)}for(let q=0;q<=12;q++){const Q=-2.74+q/12*.9600000000000002;w(B,Q,qa(Q))}for(let q=1;q<=16;q++){const Q=-1.78+q/16*2.64;w(B,Q,qa(Q))}w(B,.86,Yi(.86)),m(B,D*7,.95,.83,.56,.82,.34);const F=[];for(let q=0;q<=20;q++){const Q=1.92-q/20*5.9,ot=ml(Q);w(F,Q,ot,.018)}m(F,Math.floor(D*3.4),.82,.69,.44,.76,.3);const Y=[];for(let q=0;q<=10;q++){const Q=2.94-q/10*.6600000000000001,ot=Os(Q);w(Y,ot+.06,Q,.015)}m(Y,Math.floor(D*1.4),.68,.55,.34,.72,.26);for(let q=0;q<Math.floor(D*1)&&c<i;q++){const Q=n()*Math.PI*2,ot=pl+(n()-.5)*.022,at=Ga+Math.cos(Q)*ot,dt=Va+Math.sin(Q)*ot;l(at,dt,v*(le(at,dt)+.03),.98,.88,.64,.84+n()*.32)}m([[1.64,1.94,v*(le(1.64,1.94)+.018)],[1.42,1.94,v*(le(1.42,1.94)+.018)]],Math.floor(D*.55),.86,.74,.48,.74,.3),m([[1.56,ye+.16,v*1.74],[-1.7,ye+.18,v*1.74],[-1.78,ye+.54,v*1.77],[1.5,ye+.25,v*1.75],[1.56,ye+.16,v*1.74]],Math.floor(D*2.2),.86,.73,.47,.76,.32),m([[.24,1.94,v*(le(.24,1.94)+.018)],[-.14,1.94,v*(le(-.14,1.94)+.018)]],Math.floor(D*.55),.86,.73,.48,.74,.3),m([[-1.68,2,v*(le(-1.68,2)+.018)],[-2.06,2,v*(le(-2.06,2)+.018)]],Math.floor(D*.55),.86,.73,.48,.74,.3);for(let q=0;q<Math.floor(D*1.35)&&c<i;q++){const Q=n()*Math.PI*2,ot=n()*Math.PI-Math.PI/2,at=1.42+Math.cos(ot)*Math.cos(Q)*.22,dt=2.24+Math.sin(ot)*.15,G=v*(1.92+Math.cos(ot)*Math.sin(Q)*.23);l(at,dt,G,.84,.71,.45,.74+n()*.34)}for(const q of[Ma,va]){const Q=Math.floor(D*2.1);for(let ot=0;ot<Q&&c<i;ot++){const at=-.04*Math.PI+n()*1.08*Math.PI,dt=ws+.01+n()*.12,G=q+Math.cos(at)*dt,Et=rn+Math.sin(at)*dt*.96;if(Et<ye-.02)continue;const Mt=v*(le(G,Et)+.024+n()*.034);l(G,Et,Mt,.72,.58,.34,.76+n()*.34)}}}const N=[];for(let v=0;v<=16;v++){const w=v/16*2-1,B=le(dn,3.16)*.92;N.push([dn+.02-(1-w*w)*.02,3.16+(1-w*w)*.036,w*B])}m(N,Math.floor(D*2),.96,.84,.58,.82,.34),m([[p(-1.12,2.94),2.94,-1.12],[p(1.12,2.94),2.94,1.12],[p(1.36,2.28),2.28,1.36],[p(-1.36,2.28),2.28,-1.36],[p(-1.12,2.94),2.94,-1.12]],Math.floor(D*1.8),.78,.66,.42,.72,.3);const V=Math.floor(i*.06);for(let v=0;v<V&&c<i;v++){const w=n()*Math.PI*2,B=n()<.68,F=B?5.15+(n()-.5)*.22:Math.sqrt(n())*5.15,Y=B?2.88+(n()-.5)*.2:Math.sqrt(n())*2.88;l(Math.cos(w)*F,.03+(n()-.5)*.04,Math.sin(w)*Y,B?.74:.5,B?.58:.38,B?.32:.2,.62+n()*.42)}for(;c<i;){const v=n();if(v<.46){const w=n()<.5?1:-1,B=n()<.32,F=B?Fn+n()*(3.25-Fn):ye+n()*(Fn+.14-ye),Y=Os(Math.min(F,3.22))+.08,q=Ya(Math.min(F,3.25)),Q=(F>Fn+.1?q-.15:q)-.08;if(Q<=Y+.1)continue;const ot=Y+n()*(Q-Y);if(!B&&u(ot,F)||F>Yi(Math.max(dn,ot))+.01)continue;const at=w*(le(ot,F)+(n()-.5)*.024);if(F>ml(ot))if(tg(ot,F)){if(Math.hypot(ot-Ga,F-Va)<pl-.01)continue;l(ot,F,at,.93,.8,.53,.78+n()*.38)}else{if(n()<.72)continue;l(ot,F,at,.18,.13,.1,.42+n()*.18)}else{const dt=.68+.32*Math.min(1,Math.max(0,(F-ye)/(rh-ye)));l(ot,F,at,.83*dt,.68*dt,.41*dt,.76+n()*.42)}}else if(v<.6){const w=Cn-.12+n()*(qm-.04-(Cn-.12)),B=ts(Math.max(Cn,w)),F=le(w,B)*.96,Y=(n()*2-1)*F,q=Y/(F+.001);if(w<Cn&&Math.abs(q)<.55)continue;const Q=q*q*.1;l(w,B-Q+(n()-.5)*.022,Y,.85,.71,.44,.78+n()*.42)}else if(v<.68){const w=Dn+n()*(Cn-Dn),B=(Cn-w)/(Cn-Dn),F=ts(w),Y=le(w,F)*.94,q=(n()*2-1)*Y,Q=q/(Y+.001),ot=Q*Q*.18*(1-B*.7),at=Q*Q*.06,dt=Math.abs(Q)>.92;if(!dt&&n()<.58)continue;l(w-ot,F-at,q,dt?.84:.22,dt?.7:.16,dt?.44:.12,dt?.72+n()*.28:.44+n()*.2)}else if(v<.82){const w=dn+n()*(Dn-dn),B=ts(w),F=Yi(w),Y=le(w,F)*.96,q=(n()*2-1)*Y,Q=q/(Y+.001),ot=B-(B-F)*Math.pow(Math.abs(Q),1.7),at=Math.abs(Q)<.72&&w>-2.7&&w<.45;if(at&&n()<.62)continue;l(w,ot+(n()-.5)*.022,q,at?.18:.93,at?.14:.8,at?.1:.52,at?.44+n()*.2:.8+n()*.4)}else if(v<.9){const w=ye+.04+n()*(1.78-ye),B=le(2.95,w)*.94,F=(n()*2-1)*B,Y=w>.6&&w<1.22&&Math.abs(F)<.94-(w-.6)*.42;if(Y&&n()<.62)continue;l(d(F,w)+(n()-.5)*.02,w,F,Y?.22:.81,Y?.16:.66,Y?.1:.4,Y?.48+n()*.22:.78+n()*.4)}else{const w=ye+.04+n()*(2.98-ye),B=w>2.28&&w<2.94,F=le(-3,w)*.94,Y=(n()*2-1)*F,q=w<.96&&Math.abs(Y)<1.06;if(B&&Math.abs(Y)<F*.82&&n()<.7||q&&n()<.6)continue;const Q=B&&Math.abs(Y)<F*.82||q;l(p(Y,w)+(n()-.5)*.02,w,Y,Q?.18:.81,Q?.14:.66,Q?.1:.4,Q?.44+n()*.2:.78+n()*.4)}}return s}const ig=2.84,sg=-2.8,ag=1.67,Ee=.44,Jn=1.98,Br=3.09,Sa=1.86,ya=-1.9,cn=.72,As=.88,Ea=1.42,Cs=1.38,Xi=.36,Qe=-2.36;function Jr(i,t){const e=i.length;if(e===0)return 0;if(i[e-1][0]>=i[0][0]){if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t>=a&&t<=o){const r=(t-a)/Math.max(1e-6,o-a);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}else{if(t>=i[0][0])return i[0][1];if(t<=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t<=a&&t>=o){const r=(a-t)/Math.max(1e-6,a-o);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}return i[e-1][1]}const og=[[2.84,1.48],[2.76,1.66],[2.62,1.82],[2.38,1.95],[2.04,2.04],[1.7,2.1],[1.38,2.14],[1.1,2.38],[.82,2.66],[.58,2.88],[.36,2.98],[0,3.06],[-.5,3.09],[-1.15,3.08],[-1.72,3.05],[-2.14,3.02],[-2.36,2.96]],rg=[[.44,-2.56],[.58,-2.68],[.76,-2.76],[.98,-2.8],[1.24,-2.79],[1.5,-2.74],[1.74,-2.68],[1.96,-2.61],[2.16,-2.53],[2.38,-2.44],[2.62,-2.35],[2.82,-2.31],[2.94,-2.34],[3.02,-2.2],[3.08,-1.7]],cg=[[.44,2.62],[.58,2.74],[.76,2.81],[1.02,2.84],[1.36,2.84],[1.54,2.81],[1.7,2.73],[1.86,2.56],[1.98,2.28],[2.08,1.84],[2.14,1.38],[2.42,1.06],[2.72,.75],[3.04,.36],[3.14,-.2],[3.16,-.6]];function os(i){return Jr(rg,i)}function Za(i){return Jr(cg,i)}function In(i){if(i>=Qe)return Jr(og,i);if(i>=-2.62)return 2.7-.72*((Qe-i)/(Qe- -2.62));const t=Math.min(1,Math.max(0,(-2.62-i)/(-2.62-sg)));return 1.98-.85*Math.pow(t,1.25)}function qi(i){return 1.96+.14*Math.min(1,Math.max(0,(1.36-i)/3.91))}function be(i,t){const e=Za(Math.min(t,2.12)),s=os(Math.min(t,3.04));let n=1;const a=Math.min(e-.12,1.95),o=Math.max(s+.12,-1.95);if(i>a){const c=Math.min(1,Math.max(0,(i-a)/Math.max(.2,e-a)));n=Math.pow(Math.max(.1,1-Math.pow(c,2.25)*.74),.52)}else if(i<o){const c=Math.min(1,Math.max(0,(o-i)/Math.max(.2,o-s)));n=Math.pow(Math.max(.12,1-Math.pow(c,2.35)*.68),.52)}const r=Math.max(Jn+.1,In(Math.max(Qe,i)));let h=1;if(t<=Jn){const c=Math.min(1,Math.max(0,(t-Ee)/(Jn-Ee)));h=.87+.13*Math.sin(c*Math.PI*.84)}else{const c=Math.min(1,Math.max(0,(t-Jn)/Math.max(.25,r-Jn))),l=c>.72?Math.pow((c-.72)/.28,2)*.12:0;h=.96-.22*Math.pow(c,1.08)-l}return ag*n*Math.max(.28,h)}function ch(i){const s=Math.min(1,Math.max(0,(i-2.06)/.8399999999999999));return-2.04+.76*Math.pow(s,1.55)}function lg(i,t){const e=In(Math.max(Qe,i));if(t>e+.01)return!1;if(i<=.42&&i>=Qe&&t>=e-.18)return!0;if(i<-1.24&&i>=-2.56){const s=ch(t),n=os(Math.min(t,2.96))+.1;if(i<=s&&i>=n&&t>=qi(i))return!0}return!1}function hg(i=1,t=0){const a=[],o=[];for(let l=0;l<=28;l++){const u=l/28,d=Ee+.04+u*(Br-.06-Ee),p=Za(d)-.03,g=os(Math.min(d,3.04))+.03,M=Math.min(g,p-.1),m=Math.max(p,M+.1),f=(M+m)*.5,A=(m-M)*.5;for(let b=0;b<=38;b++){const S=b/38*Math.PI*2,X=Math.cos(S),I=Math.sin(S),R=Math.sign(X)*Math.pow(Math.abs(X),.72),U=f+R*A,T=be(U,d)*.968,_=Math.sign(I)*Math.pow(Math.abs(I),.76);a.push(U*i,d*i+t,_*T*i)}}const r=39;for(let l=0;l<28;l++)for(let u=0;u<38;u++){const d=l*r+u,p=(l+1)*r+u,g=(l+1)*r+(u+1),M=l*r+(u+1);o.push(d,p,M,p,g,M)}const h=new ue;h.setAttribute("position",new tn(a,3)),h.setIndex(o),h.computeVertexNormals();const c=new Ae(h,new Ri({colorWrite:!1,depthWrite:!0,side:Ne}));return c.renderOrder=-5,c}function ug(i,t=1,e=0){const s=Sn(i),n=Le(20270202),{positions:a,colorWeights:o,sizes:r,phases:h}=s;let c=0;const l=(y,L,z,D,$,P,E,N)=>{if(c>=i)return;const V=c*3;a[V]=y*t,a[V+1]=L*t+e,a[V+2]=z*t,o[V]=D,o[V+1]=$,o[V+2]=P,r[c]=E,h[c]=Math.min(1,Math.max(0,(y+3)/6)),c++},u=(y,L)=>{const z=Math.hypot(y-Sa,L-cn),D=Math.hypot(y-ya,L-cn);return z<As&&L<cn+As*.94||D<As&&L<cn+As*.94},d=(y,L)=>{const z=Za(L),D=be(Math.min(z-.35,1.95),L),$=Math.min(1,Math.abs(y)/Math.max(.2,D));return z-Math.pow($,2.2)*.56},p=(y,L)=>{const z=os(L),D=be(Math.max(z+.35,-1.95),L),$=Math.min(1,Math.abs(y)/Math.max(.2,D)),P=L>2.02?.32:.48;return z+Math.pow($,2.25)*P},g=(y,L,z,D,$,P,E,N,V=.013)=>{if(L.length<2)return;const v=[];let w=0;for(let B=0;B<L.length-1;B++){const F=Math.hypot(L[B+1][0]-L[B][0],L[B+1][1]-L[B][1]);v.push(F),w+=F}for(let B=0;B<z&&c<i;B++){let F=n()*w,Y=0;for(;Y<v.length-1&&F>v[Y];)F-=v[Y],Y++;const q=v[Y]>0?F/v[Y]:0,Q=L[Y][0]+(L[Y+1][0]-L[Y][0])*q+(n()-.5)*V,ot=L[Y][1]+(L[Y+1][1]-L[Y][1])*q+(n()-.5)*V;l(y(ot,Q)+(n()-.5)*V*.6,Q,ot,D,$,P,E+n()*N)}},M=(y,L,z,D,$,P,E,N=.014)=>{if(y.length<2)return;const V=[];let v=0;for(let w=0;w<y.length-1;w++){const B=Math.hypot(y[w+1][0]-y[w][0],y[w+1][1]-y[w][1],y[w+1][2]-y[w][2]);V.push(B),v+=B}for(let w=0;w<L&&c<i;w++){let B=n()*v,F=0;for(;F<V.length-1&&B>V[F];)B-=V[F],F++;const Y=V[F]>0?B/V[F]:0,q=y[F],Q=y[F+1];l(q[0]+(Q[0]-q[0])*Y+(n()-.5)*N,q[1]+(Q[1]-q[1])*Y+(n()-.5)*N,q[2]+(Q[2]-q[2])*Y+(n()-.5)*N,z,D,$,P+n()*E)}},m=Math.floor(i*.115),f=Math.floor(m*.52),A=m-f,b=(y,L)=>d(y,L)+.012,S=(y,L)=>p(y,L)-.012,X=Math.floor(f*.5);for(const y of[-1,1]){const L=[[1.76,y*.86],[1.86,y*1.18],[1.82,y*1.44],[1.64,y*1.48],[1.48,y*1.32],[1.48,y*1.04],[1.6,y*.86],[1.76,y*.86]];g(b,L,Math.floor(X*.52),1,.88,.15,.82,.36),g(b,[[1.74,y*.96],[1.64,y*.92],[1.54,y*1.02]],Math.floor(X*.2),1,.92,.22,.84,.32),g(b,[[1.8,y*1.26],[1.72,y*1.4],[1.56,y*1.34]],Math.floor(X*.2),1,.92,.22,.84,.32);for(let z=0;z<Math.floor(X*.08)&&c<i;z++){const D=n()*Math.PI*2,$=Math.sqrt(n())*.14,P=1.66+Math.sin(D)*$,E=y*(1.16+Math.cos(D)*$*1.4);l(b(E,P),P,E,.94,.78,.16,.68+n()*.26)}}const I=Math.floor(A*.5);for(const y of[-1,1]){const L=[[1.92,y*1.04],[1.96,y*1.32],[1.86,y*1.48],[1.66,y*1.48],[1.56,y*1.32],[1.6,y*1.06],[1.76,y*.98],[1.92,y*1.04]];g(S,L,Math.floor(I*.54),1,.08,.06,.84,.36);for(const z of[1.84,1.74,1.64])g(S,[[z,y*1.08],[z,y*1.4]],Math.floor(I*.15),1,.1,.08,.8,.3)}const R=Math.floor(i*.07);g((y,L)=>d(y,L)+.014,[[.54,-.84],[.66,-.92],[1.14,-.76],[1.24,-.52],[1.26,0],[1.24,.52],[1.14,.76],[.66,.92],[.54,.84],[.52,0],[.54,-.84]],Math.floor(R*.32),.72,.58,.34,.74,.3);for(let y=0;y<Math.floor(R*.22)&&c<i;y++){const L=n(),z=.58+L*.62,D=.86-L*.24,$=(n()*2-1)*D;l(d($,z)+.012,z,$,.52,.4,.23,.58+n()*.24)}for(const y of[-1,1])g((L,z)=>d(L,z)+.016,[[1.14,y*1.28],[.86,y*1.32],[.62,y*1.24]],Math.floor(R*.08),.76,.62,.36,.74,.28);g((y,L)=>p(y,L)-.016,[[.52,-1.06],[.78,-.92],[.8,.92],[.52,1.06],[.5,0],[.52,-1.06]],Math.floor(R*.2),.7,.56,.33,.72,.3),g((y,L)=>p(y,L)-.016,[[1.96,-1.16],[1.98,0],[1.96,1.16]],Math.floor(R*.1),.82,.69,.44,.72,.26);const U=Math.floor(i*.22/4),T=[[Sa,Ea,.21],[Sa,-Ea,.21],[ya,Ea,.26],[ya,-Ea,.26]];for(const[y,L,z]of T){const D=Math.sign(L),$=.52;for(let P=0;P<U&&c<i;P++){const E=n(),N=n()*Math.PI*2;if(E<.42){const V=n()<.56,v=V?cn+(n()-.5)*.03:$+n()*(cn-$),w=V?(n()*2-1)*z:D*z,B=V?.94:1.06;l(y+Math.cos(N)*v,cn+Math.sin(N)*v,L+w,.56*B,.32*B,.16*B,.72+n()*.38)}else if(E<.62){const V=$+(n()-.5)*.03;l(y+Math.cos(N)*V,cn+Math.sin(N)*V,L+D*(z-.012),.88,.75,.5,.78+n()*.34)}else if(E<.92){const v=P%4/4*Math.PI*2+Math.PI*.25,w=.22+Math.sqrt(n())*.76,B=w*$,F=.46*(1-w*.35),Y=v+(n()-.5)*F,q=Math.abs(Y-v)>F*.34||w>.88;l(y+Math.cos(Y)*B,cn+Math.sin(Y)*B,L+D*(z-.018),q?.92:.72,q?.79:.58,q?.54:.36,q?.78+n()*.3:.64+n()*.28)}else{const V=Math.sqrt(n())*.11;l(y+Math.cos(N)*V,cn+Math.sin(N)*V,L+D*(z-.005),.94,.81,.56,.8+n()*.32)}}}const _=Math.max(16,Math.floor(i*.2/42)),O=[],j=[];for(let y=0;y<=12;y++){const L=y/12,z=Cs-L*(Cs-Xi),D=In(z),$=z-.12*(1-L*.7),P=be($,D)*.94;O.push([$,D,P]),j.push([$,D,-P])}M(O,_*2,.86,.73,.47,.74,.3),M(j,_*2,.86,.73,.47,.74,.3);for(const y of[-1,1]){const L=(P,E,N,V=.018)=>{P.push([E,N,y*(be(E,N)+V)])},z=[];for(let P=0;P<=20;P++){const E=Xi-P/20*(Xi-Qe);L(z,E,In(E)-.02,.012)}for(let P=1;P<=10;P++){const E=2.94-P/10*.8999999999999999,N=os(E)+.07;L(z,N,E,.01)}M(z,_*5,.94,.81,.54,.82,.34);const D=[];for(let P=0;P<=14;P++){const E=1.18-P/14*2.42,N=Math.min(In(E)-.17,2.91);L(D,E,N,.016)}for(let P=1;P<=10;P++){const E=2.9-P/10*(2.9-qi(-2.04)),N=ch(E);L(D,N,E,.016)}M(D,_*4,.88,.75,.49,.76,.3),M([[-1.34,2.86,y*(be(-1.34,2.86)+.016)],[-1.44,qi(-1.44),y*(be(-1.44,qi(-1.44))+.016)]],Math.floor(_*.9),.78,.66,.42,.7,.26);const $=[];for(let P=0;P<=16;P++){const E=1.32-P/16*3.76;L($,E,qi(E),.014)}M($,_*3,.84,.71,.45,.76,.3),M([[1,Ee+.12,y*1.58],[-1.02,Ee+.12,y*1.58],[-1.04,Ee+.28,y*1.6],[.98,Ee+.28,y*1.6],[1,Ee+.12,y*1.58]],Math.floor(_*1.8),.78,.65,.4,.74,.3),M([[-.78,1.86,y*(be(-.78,1.86)+.025)],[-1.12,1.86,y*(be(-1.12,1.86)+.025)]],Math.floor(_*.7),.9,.78,.52,.78,.3);for(let P=0;P<Math.floor(_*1.2)&&c<i;P++){const E=n()*Math.PI*2,N=n()*Math.PI-Math.PI/2;l(.92+Math.cos(N)*Math.cos(E)*.19,2.06+Math.sin(N)*.13,y*(1.76+Math.cos(N)*Math.sin(E)*.2),.84,.71,.45,.72+n()*.32)}for(const P of[Sa,ya])for(let E=0;E<Math.floor(_*2)&&c<i;E++){const N=-.04*Math.PI+n()*1.08*Math.PI,V=As+.01+n()*.11,v=P+Math.cos(N)*V,w=cn+Math.sin(N)*V*.96;w<Ee-.02||l(v,w,y*(be(v,w)+.022),.72,.58,.34,.74+n()*.32)}}const tt=[];for(let y=0;y<=14;y++){const L=y/14*2-1,z=be(Qe,2.94)*.94;tt.push([Qe+L*L*.04,2.95+(1-L*L)*.025,L*z])}M(tt,Math.floor(_*1.6),.94,.82,.56,.8,.32),M([[p(-.98,2.8),2.8,-.98],[p(.98,2.8),2.8,.98],[p(1.14,2.04),2.04,1.14],[p(-1.14,2.04),2.04,-1.14],[p(-.98,2.8),2.8,-.98]],Math.floor(_*1.6),.78,.66,.42,.72,.28);const H=Math.floor(i*.06);for(let y=0;y<H&&c<i;y++){const L=n()*Math.PI*2,z=n()<.68,D=z?3.8+(n()-.5)*.2:Math.sqrt(n())*3.8,$=z?2.55+(n()-.5)*.18:Math.sqrt(n())*2.55;l(Math.cos(L)*D,.03+(n()-.5)*.04,Math.sin(L)*$,z?.74:.5,z?.58:.38,z?.32:.2,.62+n()*.4)}for(;c<i;){const y=n();if(y<.46){const L=n()<.5?1:-1,z=n()<.34,D=z?Jn+n()*(Br-.04-Jn):Ee+n()*(Jn+.12-Ee),$=os(Math.min(D,3.04))+.06,P=Za(Math.min(D,3.12))-.06;if(P<=$+.1)continue;const E=$+n()*(P-$);if(!z&&u(E,D)||D>In(Math.max(Qe,E)))continue;const N=L*(be(E,D)+(n()-.5)*.022);if(D>qi(E))if(lg(E,D))l(E,D,N,.9,.77,.5,.76+n()*.36);else{if(n()<.74)continue;l(E,D,N,.18,.13,.1,.42+n()*.18)}else{const V=.68+.32*Math.min(1,Math.max(0,(D-Ee)/(Br-Ee)));l(E,D,N,.84*V,.69*V,.42*V,.76+n()*.42)}}else if(y<.58){const L=Cs-.04+n()*(ig-.04-Cs),z=In(L),D=be(L,z)*.95,$=(n()*2-1)*D,P=$/(D+.001);l(L,z-P*P*.09+(n()-.5)*.02,$,.85,.71,.44,.78+n()*.4)}else if(y<.67){const L=Xi+n()*(Cs-Xi),z=In(L),D=be(L,z)*.94,$=(n()*2-1)*D,P=$/(D+.001),E=Math.abs(P)>.91;if(!E&&n()<.6)continue;l(L-P*P*.12,z-P*P*.06,$,E?.84:.22,E?.7:.16,E?.44:.12,E?.72+n()*.28:.44+n()*.2)}else if(y<.81){const L=Qe+n()*(Xi-Qe),z=In(L),D=be(L,z)*.95,$=(n()*2-1)*D,P=$/(D+.001),E=Math.abs(P)<.7&&L>-1.7&&L<.1;if(E&&n()<.62)continue;l(L,z-P*P*.1+(n()-.5)*.02,$,E?.18:.9,E?.14:.77,E?.1:.5,E?.44+n()*.2:.78+n()*.38)}else if(y<.9){const L=Ee+.04+n()*(1.58-Ee),z=be(1.95,L)*.94,D=(n()*2-1)*z,$=L>.54&&L<1.24&&Math.abs(D)<.88-(L-.54)*.36;if($&&n()<.6)continue;l(d(D,L)+(n()-.5)*.02,L,D,$?.22:.82,$?.16:.67,$?.1:.41,$?.48+n()*.2:.78+n()*.38)}else{const L=Ee+.04+n()*(2.82-Ee),z=L>2.04&&L<2.8,D=be(-1.95,L)*.94,$=(n()*2-1)*D,P=L<.8&&Math.abs($)<.96;if(z&&Math.abs($)<D*.8&&n()<.7||P&&n()<.6)continue;const E=z&&Math.abs($)<D*.8||P;l(p($,L)+(n()-.5)*.02,L,$,E?.18:.82,E?.14:.67,E?.1:.41,E?.44+n()*.2:.78+n()*.38)}}return s}const dg=4.46,fg=-4.34,pg=1.85,ge=.48,ti=2.02,kr=3.16,Ta=2.78,ba=-2.8,ln=.8,Rs=.98,wa=1.58,Rn=2.02,mi=.48;function tc(i,t){const e=i.length;if(e===0)return 0;if(i[e-1][0]>=i[0][0]){if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t>=a&&t<=o){const r=(t-a)/Math.max(1e-6,o-a);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}else{if(t>=i[0][0])return i[0][1];if(t<=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t<=a&&t>=o){const r=(a-t)/Math.max(1e-6,a-o);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}return i[e-1][1]}const mg=[[4.46,1.48],[4.36,1.66],[4.18,1.82],[3.88,1.96],[3.48,2.08],[2.98,2.16],[2.46,2.21],[2.02,2.24],[1.64,2.46],[1.24,2.71],[.86,2.92],[.48,3.07],[0,3.15],[-.45,3.16],[-1.05,3.13],[-1.65,3.05],[-2.25,2.92],[-2.82,2.74],[-3.36,2.52],[-3.84,2.28],[-4.14,2.12]],gg=[[.48,-3.88],[.62,-4.04],[.78,-4.2],[.98,-4.3],[1.2,-4.34],[1.46,-4.34],[1.7,-4.3],[1.9,-4.26],[2.06,-4.2],[2.16,-4.1],[2.28,-3.84],[2.48,-3.44],[2.68,-2.98],[2.88,-2.44],[3.04,-1.72],[3.16,-.45]],_g=[[.48,4.16],[.62,4.32],[.82,4.4],[1.1,4.44],[1.44,4.46],[1.6,4.41],[1.76,4.26],[1.92,3.98],[2.06,3.56],[2.16,2.98],[2.24,2.02],[2.48,1.6],[2.76,1.16],[3.07,.48],[3.16,-.45]];function $a(i){return tc(gg,i)}function Ka(i){return tc(_g,i)}function gn(i){if(i>=-4.14)return tc(mg,i);const t=Math.min(1,Math.max(0,(-4.14-i)/(-4.14-fg)));return 2.12-.8*Math.pow(t,1.2)}function Wa(i){const t=Math.min(1,Math.max(0,(1.86-i)/5.8100000000000005));return 1.98+.24*Math.pow(t,1.15)}function we(i,t){const e=Ka(Math.min(t,2.22)),s=$a(Math.min(t,2.24));let n=1;const a=Math.min(e-.15,3),o=Math.max(s+.15,-3);if(i>a){const l=Math.min(1,Math.max(0,(i-a)/Math.max(.2,e-a)));n=Math.pow(Math.max(.08,1-Math.pow(l,2.25)*.8),.5)}else if(i<o){const l=Math.min(1,Math.max(0,(o-i)/Math.max(.2,o-s)));n=Math.pow(Math.max(.09,1-Math.pow(l,2.35)*.72),.5)}const r=t<2.1&&i<-1.2&&i>-3.7?.055*Math.sin((i- -3.7)/2.5*Math.PI)*Math.sin((t-ge)/1.65*Math.PI):0,h=Math.max(ti+.12,gn(i));let c=1;if(t<=ti){const l=Math.min(1,Math.max(0,(t-ge)/(ti-ge)));c=.88+.12*Math.sin(l*Math.PI*.84)}else{const l=Math.min(1,Math.max(0,(t-ti)/Math.max(.26,h-ti))),u=l>.7?Math.pow((l-.7)/.3,2)*.12:0;c=.96-.24*Math.pow(l,1.08)-u}return pg*n*Math.max(.25,c)+r}function Mg(i,t){const e=gn(i);if(t>e+.01)return!1;if(i<=.5&&i>=-3.85&&t>=e-.16)return!0;if(i<-2.3&&i>=-4.05){const s=2.22+(-3.75-i)*-.45;if(t>s&&t>=Wa(i))return!0}return!1}function vg(i=1,t=0){const a=[],o=[];for(let l=0;l<=30;l++){const u=l/30,d=ge+.04+u*(kr-.05-ge),p=Ka(d)-.03,g=$a(d)+.03,M=Math.min(g,p-.1),m=Math.max(p,M+.1),f=(M+m)*.5,A=(m-M)*.5;for(let b=0;b<=40;b++){const S=b/40*Math.PI*2,X=Math.cos(S),I=Math.sin(S),R=Math.sign(X)*Math.pow(Math.abs(X),.72),U=f+R*A,T=we(U,d)*.968,_=Math.sign(I)*Math.pow(Math.abs(I),.76);a.push(U*i,d*i+t,_*T*i)}}const r=41;for(let l=0;l<30;l++)for(let u=0;u<40;u++){const d=l*r+u,p=(l+1)*r+u,g=(l+1)*r+(u+1),M=l*r+(u+1);o.push(d,p,M,p,g,M)}const h=new ue;h.setAttribute("position",new tn(a,3)),h.setIndex(o),h.computeVertexNormals();const c=new Ae(h,new Ri({colorWrite:!1,depthWrite:!0,side:Ne}));return c.renderOrder=-5,c}function xg(i,t=1,e=0){const s=Sn(i),n=Le(20270303),{positions:a,colorWeights:o,sizes:r,phases:h}=s;let c=0;const l=(P,E,N,V,v,w,B,F)=>{if(c>=i)return;const Y=c*3;a[Y]=P*t,a[Y+1]=E*t+e,a[Y+2]=N*t,o[Y]=V,o[Y+1]=v,o[Y+2]=w,r[c]=B,h[c]=Math.min(1,Math.max(0,(P+4.5)/9)),c++},u=(P,E)=>{const N=Math.hypot(P-Ta,E-ln),V=Math.hypot(P-ba,E-ln);return N<Rs&&E<ln+Rs*.94||V<Rs&&E<ln+Rs*.94},d=(P,E)=>{const N=Ka(E),V=we(Math.min(N-.5,3),E),v=Math.min(1,Math.abs(P)/Math.max(.2,V));return N-Math.pow(v,2.15)*.84},p=(P,E)=>{const N=$a(E),V=we(Math.max(N+.5,-3),E),v=Math.min(1,Math.abs(P)/Math.max(.2,V)),w=E>2.16?.36:.66;return N+Math.pow(v,2.2)*w},g=(P,E,N,V,v,w,B,F,Y=.014)=>{if(E.length<2)return;const q=[];let Q=0;for(let ot=0;ot<E.length-1;ot++){const at=Math.hypot(E[ot+1][0]-E[ot][0],E[ot+1][1]-E[ot][1]);q.push(at),Q+=at}for(let ot=0;ot<N&&c<i;ot++){let at=n()*Q,dt=0;for(;dt<q.length-1&&at>q[dt];)at-=q[dt],dt++;const G=q[dt]>0?at/q[dt]:0,Et=E[dt][0]+(E[dt+1][0]-E[dt][0])*G+(n()-.5)*Y,Mt=E[dt][1]+(E[dt+1][1]-E[dt][1])*G+(n()-.5)*Y;l(P(Mt,Et)+(n()-.5)*Y*.6,Et,Mt,V,v,w,B+n()*F)}},M=(P,E,N,V,v,w,B,F,Y,q)=>{for(let Q=0;Q<v&&c<i;Q++){let ot=n(),at=n();ot+at>1&&(ot=1-ot,at=1-at);const dt=1-ot-at,G=E[0]*dt+N[0]*ot+V[0]*at,Et=E[1]*dt+N[1]*ot+V[1]*at;l(P(Et,G)+(n()-.5)*.012,G,Et,w,B,F,Y+n()*q)}},m=(P,E,N,V,v,w,B,F=.015)=>{if(P.length<2)return;const Y=[];let q=0;for(let Q=0;Q<P.length-1;Q++){const ot=Math.hypot(P[Q+1][0]-P[Q][0],P[Q+1][1]-P[Q][1],P[Q+1][2]-P[Q][2]);Y.push(ot),q+=ot}for(let Q=0;Q<E&&c<i;Q++){let ot=n()*q,at=0;for(;at<Y.length-1&&ot>Y[at];)ot-=Y[at],at++;const dt=Y[at]>0?ot/Y[at]:0,G=P[at],Et=P[at+1];l(G[0]+(Et[0]-G[0])*dt+(n()-.5)*F,G[1]+(Et[1]-G[1])*dt+(n()-.5)*F,G[2]+(Et[2]-G[2])*dt+(n()-.5)*F,N,V,v,w+n()*B)}},f=Math.floor(i*.11),A=Math.floor(f*.5),b=f-A,S=(P,E)=>d(P,E)+.006,X=(P,E)=>p(P,E)-.006;for(let P=0;P<Math.floor(A*.28)&&c<i;P++){const E=(n()*2-1)*1.18,V=1.54+(1-(E/1.24)**2)*.015+(n()-.5)*.018;l(S(E,V),V,E,1,.87,.14,.78+n()*.32)}for(const P of[-1,1]){const E=[[1.55,P*.98],[1.64,P*1.38],[1.72,P*1.72],[1.63,P*1.74],[1.5,P*1.54],[1.45,P*1.24],[1.55,P*.98]];g(S,E,Math.floor(A*.22),1,.88,.15,.82,.34),M((N,V)=>d(N,V)+.003,[1.55,P*1.02],[1.71,P*1.7],[1.47,P*1.34],Math.floor(A*.12),.92,.76,.16,.64,.26)}for(let P=0;P<Math.floor(b*.34)&&c<i;P++){const E=(n()*2-1)*1.48,V=1.98+(1-(E/1.52)**2)*.015+(n()-.5)*.018;l(X(E,V),V,E,1,.08,.06,.82+n()*.34)}for(const P of[-1,1]){const E=[[1.99,P*.98],[2.01,P*1.48],[1.98,P*1.75],[1.89,P*1.76],[1.82,P*1.52],[1.88,P*1.18],[1.99,P*.98]];g(X,E,Math.floor(b*.21),1,.07,.05,.82,.36),M((N,V)=>p(N,V)-.004,[1.99,P*1.04],[1.98,P*1.73],[1.83,P*1.48],Math.floor(b*.12),.92,.08,.06,.66,.26)}const I=Math.floor(i*.065);g((P,E)=>d(P,E)+.014,[[.56,-1.06],[.68,-1.12],[1.04,-.92],[1.14,-.64],[1.16,0],[1.14,.64],[1.04,.92],[.68,1.12],[.56,1.06],[.54,0],[.56,-1.06]],Math.floor(I*.34),.72,.58,.34,.72,.3);for(let P=0;P<Math.floor(I*.16)&&c<i;P++){const E=n(),N=.58+E*.54,V=1.04-E*.28,v=(n()*2-1)*V;l(d(v,N)+.01,N,v,.34,.25,.16,.52+n()*.22)}for(const P of[-1,1])g((E,N)=>d(E,N)+.016,[[1.12,P*1.44],[.9,P*1.54],[.64,P*1.38]],Math.floor(I*.08),.76,.62,.36,.74,.28);g((P,E)=>p(P,E)-.016,[[.56,-1.24],[.92,-1.08],[.96,0],[.92,1.08],[.56,1.24],[.54,0],[.56,-1.24]],Math.floor(I*.24),.74,.6,.35,.74,.3);for(const P of[-1,1])g((E,N)=>p(E,N)-.016,[[.86,P*1.18],[.82,P*1.52]],Math.floor(I*.05),.95,.12,.08,.76,.28);const R=Math.floor(i*.2/4),U=[[Ta,wa],[Ta,-wa],[ba,wa],[ba,-wa]];for(const[P,E]of U){const N=Math.sign(E),V=.26,v=.59;for(let w=0;w<R&&c<i;w++){const B=n(),F=n()*Math.PI*2;if(B<.41){const Y=n()<.56,q=Y?ln+(n()-.5)*.032:v+n()*(ln-v),Q=Y?(n()*2-1)*V:N*V,ot=Y?.94:1.06;l(P+Math.cos(F)*q,ln+Math.sin(F)*q,E+Q,.56*ot,.32*ot,.16*ot,.72+n()*.38)}else if(B<.59){const Y=v+(n()-.5)*.03;l(P+Math.cos(F)*Y,ln+Math.sin(F)*Y,E+N*(V-.014),.86,.73,.48,.78+n()*.34)}else if(B<.92){const Y=w%5,q=.18+Math.sqrt(n())*.8,Q=q*v,ot=q*.34,at=Y/5*Math.PI*2+ot,dt=at+(n()-.5)*.36,G=Math.abs(dt-at)>.13||q>.92;l(P+Math.cos(dt)*Q,ln+Math.sin(dt)*Q,E+N*(V-.022),G?.92:.74,G?.79:.61,G?.53:.37,G?.78+n()*.3:.66+n()*.3)}else{const Y=Math.sqrt(n())*.12;l(P+Math.cos(F)*Y,ln+Math.sin(F)*Y,E+N*(V-.005),.92,.79,.54,.8+n()*.32)}}}const T=Math.max(16,Math.floor(i*.21/54)),_=[],O=[];for(let P=0;P<=12;P++){const E=P/12,N=Rn-E*(Rn-mi),V=gn(N),v=N-.2*(1-E*.7),w=we(v,V)*.94;_.push([v,V,w]),O.push([v,V,-w])}m(_,T*2,.84,.71,.45,.74,.3),m(O,T*2,.84,.71,.45,.74,.3);const j=1.04,tt=P=>-2.26-(1-P*P)*.14,H=P=>-3.48+P*P*.06,y=(P,E)=>(P>-2.64?2.95+.11*Math.sin(Math.min(1,Math.max(0,(-2.26-P)/.38))*Math.PI*.5):3.06-Math.max(0,-2.64-P)*.035)-E*E*.018,L=[],z=[],D=[];for(let P=0;P<=18;P++){const E=P/18*2-1,N=E*j,V=H(E),v=y(V,E);L.push([V,v,N]),z.push([V+.03,v-.042,N*.99]);const w=tt(E);D.push([w,y(w,E),N*.94])}m(L,T*3,.96,.84,.58,.82,.32),m(z,Math.floor(T*1.8),.86,.73,.47,.72,.28),m(D,Math.floor(T*2),.88,.75,.49,.74,.28);for(let P=0;P<T*5&&c<i;P++){const E=n()*2-1,N=n(),V=E*j,v=Math.abs(E)>.72?tt(E):-2.56-(1-E*E)*.06,w=H(E),B=v+N*(w-v),F=n()<.32,Y=F?.042*(.55+.45*Math.sin(N*Math.PI)):0,q=y(B,E)-Y;l(B,q,V,F?.74:.9,F?.61:.77,F?.38:.5,.74+n()*.3)}for(const P of[-1,1]){const E=(F,Y,q,Q=.018)=>{F.push([Y,q,P*(we(Y,q)+Q)])},N=P*j,V=[[-2.26,2.94],[-2.58,3.04],[-3.42,3.01],[-3.45,2.96],[-3.38,2.84],[-3.26,2.74],[-3.12,2.73],[-2.82,2.82],[-2.5,2.89],[-2.26,2.94]];m(V.map(([F,Y])=>[F,Y,N]),Math.floor(T*2.6),.95,.83,.56,.8,.32);const v=[-2.96,2.9];for(let F=0;F<Math.floor(T*2)&&c<i;F++){const Y=Math.floor(n()*(V.length-1)),q=V[Y],Q=V[Y+1];let ot=n(),at=n();ot+at>1&&(ot=1-ot,at=1-at);const dt=1-ot-at,G=v[0]*dt+q[0]*ot+Q[0]*at,Et=v[1]*dt+q[1]*ot+Q[1]*at,Mt=N-P*n()*.05;l(G,Et,Mt,.86,.73,.46,.72+n()*.28)}for(let F=0;F<Math.floor(T*.8)&&c<i;F++){const q=-2.42-n()*.36,Q=gn(q)-.03,ot=y(q,.62)-.03,at=Q+n()*Math.max(.04,ot-Q),dt=P*(.64+(n()-.5)*.08);l(q,at,dt,.82,.69,.43,.7+n()*.26)}const w=[];for(let F=0;F<=26;F++){const Y=mi-F/26*(mi- -3.96);E(w,Y,gn(Y)-.06)}m(w,T*5,.94,.82,.55,.82,.34);const B=[];for(let F=0;F<=18;F++){const Y=1.68-F/18*5.16;E(B,Y,Wa(Y))}for(let F=1;F<=18;F++){const Y=-3.48+F/18*3.96,q=Math.max(Wa(Y)+.03,gn(Y)-.19);E(B,Y,q)}m(B,T*6,.84,.71,.45,.76,.3);for(let F=0;F<Math.floor(T*.9)&&c<i;F++){const Y=n()*Math.PI*2,q=.105+(n()-.5)*.018,Q=2.12+Math.cos(Y)*q,ot=1.68+Math.sin(Y)*q;l(Q,ot,P*(we(Q,ot)+.03),.98,.88,.64,.82+n()*.3)}m([[1.64,ge+.14,P*1.78],[-1.68,ge+.16,P*1.78],[-1.74,ge+.38,P*1.8],[1.58,ge+.24,P*1.79],[1.64,ge+.14,P*1.78]],Math.floor(T*2),.82,.69,.43,.74,.3),m([[.14,1.82,P*(we(.14,1.82)+.018)],[-.24,1.82,P*(we(-.24,1.82)+.018)]],Math.floor(T*.55),.86,.73,.48,.74,.28),m([[-1.54,1.9,P*(we(-1.54,1.9)+.018)],[-1.92,1.9,P*(we(-1.92,1.9)+.018)]],Math.floor(T*.55),.86,.73,.48,.74,.28);for(let F=0;F<Math.floor(T*1.2)&&c<i;F++){const Y=n()*Math.PI*2,q=n()*Math.PI-Math.PI/2;l(1.26+Math.cos(q)*Math.cos(Y)*.22,2.08+Math.sin(q)*.14,P*(1.94+Math.cos(q)*Math.sin(Y)*.23),.84,.71,.45,.74+n()*.32)}for(const F of[Ta,ba])for(let Y=0;Y<Math.floor(T*2.1)&&c<i;Y++){const q=-.04*Math.PI+n()*1.08*Math.PI,Q=Rs+.01+n()*.12,ot=F+Math.cos(q)*Q,at=ln+Math.sin(q)*Q*.96;at<ge-.02||l(ot,at,P*(we(ot,at)+.024),.72,.58,.34,.74+n()*.32)}}m([[p(-1.05,2.86),2.86,-1.05],[p(1.05,2.86),2.86,1.05],[p(1.36,2.2),2.2,1.36],[p(-1.36,2.2),2.2,-1.36],[p(-1.05,2.86),2.86,-1.05]],Math.floor(T*1.8),.78,.66,.42,.72,.28);const $=Math.floor(i*.06);for(let P=0;P<$&&c<i;P++){const E=n()*Math.PI*2,N=n()<.68,V=N?5.3+(n()-.5)*.22:Math.sqrt(n())*5.3,v=N?2.92+(n()-.5)*.2:Math.sqrt(n())*2.92;l(Math.cos(E)*V,.03+(n()-.5)*.04,Math.sin(E)*v,N?.74:.5,N?.58:.38,N?.32:.2,.62+n()*.4)}for(;c<i;){const P=n();if(P<.46){const E=n()<.5?1:-1,N=n()<.3,V=N?ti+n()*(kr-.06-ti):ge+n()*(ti+.16-ge),v=$a(V)+.08,w=Ka(V)-.08;if(w<=v+.1)continue;const B=v+n()*(w-v);if(!N&&u(B,V)||V>gn(B)-.04)continue;const F=E*(we(B,V)+(n()-.5)*.024);if(V>Wa(B))if(Mg(B,V))l(B,V,F,.89,.75,.48,.78+n()*.38);else{if(n()<.74)continue;l(B,V,F,.18,.13,.1,.42+n()*.18)}else{const Y=.68+.32*Math.min(1,Math.max(0,(V-ge)/(kr-ge)));l(B,V,F,.83*Y,.68*Y,.41*Y,.76+n()*.42)}}else if(P<.6){const E=Rn-.1+n()*(dg-.04-(Rn-.1)),N=gn(Math.max(Rn,E)),V=we(E,N)*.96,v=(n()*2-1)*V,w=v/(V+.001);if(E<Rn&&Math.abs(w)<.55)continue;l(E,N-w*w*.1+(n()-.5)*.022,v,.85,.71,.44,.78+n()*.42)}else if(P<.68){const E=mi+n()*(Rn-mi),N=(Rn-E)/(Rn-mi),V=gn(E),v=we(E,V)*.94,w=(n()*2-1)*v,B=w/(v+.001),F=Math.abs(B)>.92;if(!F&&n()<.58)continue;l(E-B*B*.2*(1-N*.7),V-B*B*.06,w,F?.84:.22,F?.7:.16,F?.44:.12,F?.72+n()*.28:.44+n()*.2)}else if(P<.83){const E=-3.86+n()*(mi- -3.86),N=gn(E),V=we(E,N)*.95,v=(n()*2-1)*V,w=v/(V+.001),B=Math.abs(w)<.76&&E<.3&&E>-3.7;if(B&&n()<.64)continue;l(E,N-w*w*.09+(n()-.5)*.022,v,B?.18:.91,B?.14:.78,B?.1:.5,B?.44+n()*.2:.78+n()*.38)}else if(P<.91){const E=ge+.04+n()*(1.6-ge),N=we(3,E)*.94,V=(n()*2-1)*N,v=E>.54&&E<1.16&&Math.abs(V)<1.08-(E-.54)*.45;if(v&&n()<.62)continue;l(d(V,E)+(n()-.5)*.02,E,V,v?.22:.81,v?.16:.66,v?.1:.4,v?.48+n()*.22:.78+n()*.4)}else{const E=ge+.04+n()*(2.22-ge),N=we(-3,E)*.94,V=(n()*2-1)*N,v=E<.94&&Math.abs(V)<1.16;if(v&&n()<.6)continue;l(p(V,E)+(n()-.5)*.02,E,V,v?.18:.82,v?.14:.67,v?.1:.41,v?.44+n()*.2:.78+n()*.4)}}return s}const ei=4.7,On=-4.7,Sg=1.92,Ie=.52,Mn=2.2,es=3.24,Aa=2.92,Ca=-2.88,hn=.84,Ps=1.03,Ra=1.66;function ni(i){if(i>=2.34){const e=Math.min(1,Math.max(0,(i-2.34)/(ei-2.34))),s=2.22-.14*e,n=e>.68?Math.pow((e-.68)/.32,2.15)*.44:0;return s-n}if(i>=.56){const e=(2.34-i)/1.7799999999999998,s=e*e*(3-2*e);return 2.22+(es-2.22)*s}if(i>=-3.62){const e=(i- -1.2)/2.45;return es+.1*(1-e*e*.92)}const t=Math.min(1,Math.max(0,(-3.62-i)/(-3.62-On)));return es+.02-(es+.02-2.14)*Math.pow(t,1.72)}function te(i,t){let e=1;if(i>3.22){const a=Math.min(1,(i-3.22)/(ei-3.22));e=Math.pow(Math.max(.04,1-Math.pow(a,2.45)*.8),.48)}else if(i<-3.45){const a=Math.min(1,(-3.45-i)/(-3.45-On));e=Math.pow(Math.max(.05,1-Math.pow(a,2.65)*.74),.48)}const s=Math.max(Mn+.05,ni(i));let n=1;if(t<=Mn){const a=Math.min(1,Math.max(0,(t-Ie)/(Mn-Ie)));n=.89+.11*Math.sin(a*Math.PI*.82)}else{const a=Math.min(1,Math.max(0,(t-Mn)/Math.max(.25,s-Mn))),o=a>.72?Math.pow((a-.72)/.28,2)*.14:0;n=.95-.2*Math.pow(a,1.08)-o}return Sg*e*Math.max(.24,n)}function gl(i){return ni(i)-.19}function _l(i){if(i>=-1.85)return Mn+.02;const t=Math.min(1,(-1.85-i)/(-1.85- -3.12)),e=t*t*(3-2*t);return Mn+.02+.26*e}function yg(i=1,t=0){const a=[],o=[];for(let u=0;u<=52;u++){const d=u/52,p=.5-.5*Math.cos(d*Math.PI),g=On+.06+p*(ei-On-.12),M=Math.max(Ie+.35,ni(g)-.04),m=Ie+.05,f=(M+m)*.5,A=(M-m)*.5;for(let b=0;b<=30;b++){const S=b/30*Math.PI*2,X=Math.sin(S),I=Math.cos(S),R=Math.sign(X)*Math.pow(Math.abs(X),.7),U=f+R*A,T=te(g,U)*.972,O=Math.sign(I)*Math.pow(Math.abs(I),.7)*T;a.push(g*i,U*i+t,O*i)}}const r=31;for(let u=0;u<52;u++)for(let d=0;d<30;d++){const p=u*r+d,g=(u+1)*r+d,M=(u+1)*r+(d+1),m=u*r+(d+1);o.push(p,g,m,g,M,m)}const h=new ue;h.setAttribute("position",new tn(a,3)),h.setIndex(o),h.computeVertexNormals();const c=new Ri({colorWrite:!1,depthWrite:!0,side:Ne}),l=new Ae(h,c);return l.renderOrder=-5,l}function Eg(i,t=1,e=0){const s=Sn(i),n=Le(20270528),{positions:a,colorWeights:o,sizes:r,phases:h}=s;let c=0;const l=(E,N,V,v,w,B,F,Y)=>{if(c>=i)return;const q=c*3;a[q]=E*t,a[q+1]=N*t+e,a[q+2]=V*t,o[q]=v,o[q+1]=w,o[q+2]=B,r[c]=F,h[c]=Math.min(1,Math.max(0,(E+4.8)/9.6)),c++},u=(E,N)=>{const V=Math.hypot(E-Aa,N-hn),v=Math.hypot(E-Ca,N-hn);return V<Ps&&N<hn+Ps*.94||v<Ps&&N<hn+Ps*.94},d=(E,N)=>{const V=Math.abs(E),v=te(ei,N),w=te(3.22,N),B=Math.max(0,(N-1.72)/.56),F=.07*B*B;if(V<=v){const ot=V/Math.max(.001,v);return ei+.045*(1-ot*ot)-F}const Y=Math.min(V,w*.998);let q=3.22,Q=ei;for(let ot=0;ot<12;ot++){const at=(q+Q)*.5;te(at,N)>Y?q=at:Q=at}return(q+Q)*.5-F*.65},p=(E,N)=>{const V=Math.abs(E),v=te(On,N),w=te(-3.45,N),B=N>2.18?(N-2.18)*.36:0;if(V<=v){const Q=V/Math.max(.001,v);return On-.04*(1-Q*Q)+B}const F=Math.min(V,w*.998);let Y=On,q=-3.45;for(let Q=0;Q<12;Q++){const ot=(Y+q)*.5;te(ot,N)>F?q=ot:Y=ot}return(Y+q)*.5+B},g=(E,N,V,v,w,B,F,Y,q,Q,ot)=>{const at=Math.min(w,v),dt=Math.max(0,v-at);for(let G=0;G<B&&c<i;G++){const Et=n();let Mt,bt;if(Et<.65)bt=(n()*2-1)*dt,Mt=(n()*2-1)*at;else{const Lt=n()<.5?1:-1,k=(n()-.5)*Math.PI,x=Math.sqrt(n())*at;bt=Lt*(dt+Math.cos(k)*x),Mt=Math.sin(k)*x}const St=N+Mt,kt=V+bt;l(E(kt,St)+(n()-.5)*.014,St,kt,F,Y,q,Q+n()*ot)}},M=(E,N,V,v,w,B,F,Y,q=.016)=>{if(N.length<2)return;const Q=[];let ot=0;for(let at=0;at<N.length-1;at++){const dt=Math.hypot(N[at+1][0]-N[at][0],N[at+1][1]-N[at][1]);Q.push(dt),ot+=dt}for(let at=0;at<V&&c<i;at++){let dt=n()*ot,G=0;for(;G<Q.length-1&&dt>Q[G];)dt-=Q[G],G++;const Et=Q[G]>0?dt/Q[G]:0,Mt=N[G][0]+(N[G+1][0]-N[G][0])*Et+(n()-.5)*q,bt=N[G][1]+(N[G+1][1]-N[G][1])*Et+(n()-.5)*q,St=E(bt,Mt)+(n()-.5)*q*.7;l(St,Mt,bt,v,w,B,F+n()*Y)}},m=(E,N,V,v,w,B,F,Y,q,Q,ot,at=.068)=>{const G=Math.max(.2,w-.16);for(let Et=0;Et<B&&c<i;Et++){const Mt=n();let bt=N,St=0;if(Mt<.36){const kt=n()*2-1;St=kt*G,bt=V+(1-kt*kt)*.025+(n()-.5)*at}else if(Mt<.52){const kt=n()<.5?1:-1,Lt=n()*(Math.PI*.5);St=kt*(G+Math.cos(Lt)*.16+(n()-.5)*at*.7),bt=V-.16+Math.sin(Lt)*.16+(n()-.5)*at*.7}else if(Mt<.84){const kt=n()<.5?1:-1,Lt=n(),k=v+(w-v)*Lt;bt=N+(V-.16-N)*Lt,St=kt*(k+(n()-.5)*at)}else St=(n()*2-1)*(v*.96),bt=N+(n()-.5)*at*.8;l(E(St,bt),bt,St,F,Y,q,Q+n()*ot)}},f=(E,N,V,v,w,B,F,Y=.02)=>{if(E.length<2)return;const q=[];let Q=0;for(let ot=0;ot<E.length-1;ot++){const at=Math.hypot(E[ot+1][0]-E[ot][0],E[ot+1][1]-E[ot][1],E[ot+1][2]-E[ot][2]);q.push(at),Q+=at}for(let ot=0;ot<N&&c<i;ot++){let at=n()*Q,dt=0;for(;dt<q.length-1&&at>q[dt];)at-=q[dt],dt++;const G=q[dt]>0?at/q[dt]:0,Et=E[dt],Mt=E[dt+1];l(Et[0]+(Mt[0]-Et[0])*G+(n()-.5)*Y,Et[1]+(Mt[1]-Et[1])*G+(n()-.5)*Y,Et[2]+(Mt[2]-Et[2])*G+(n()-.5)*Y,V,v,w,B+n()*F)}},A=Math.floor(i*.115),b=Math.floor(A*.5),S=A-b,X=(E,N)=>d(E,N)+.024,I=(E,N)=>p(E,N)-.024,R=Math.floor(b*.24);for(let E=0;E<R&&c<i;E++){const N=(n()*2-1)*1.62,V=2.01+(n()-.5)*.022;l(X(N,V),V,N,1,.86,.14,.78+n()*.36)}const U=Math.floor(b*.06);for(const E of[-.7,-.24,.24,.7])g(X,1.9,E,.132,.028,U,1,.88,.16,.82,.36);const T=Math.floor(b*.085),_=Math.floor(b*.085);for(const E of[-1,1]){const N=E*1.38;M((V,v)=>d(V,v)+.018,[[2.01,E*1.06],[2,E*1.63],[1.58,E*1.59],[1.58,E*1.2],[1.84,E*1.06]],_,.66,.54,.24,.72,.32),g(X,1.87,N,.2,.036,T,1,.88,.15,.84,.36),g(X,1.7,N+E*.02,.165,.034,Math.floor(T*.85),1,.83,.12,.8,.34)}const O=Math.floor(S*.24);for(let E=0;E<O&&c<i;E++){const N=(n()*2-1)*1.65,V=2.12+(n()-.5)*.024;l(I(N,V),V,N,1,.08,.06,.8+n()*.36)}const j=Math.floor(S*.06);for(const E of[-.72,-.24,.24,.72])g(I,2.01,E,.135,.03,j,1,.07,.05,.84,.36);const tt=Math.floor(S*.085),H=Math.floor(S*.085);for(const E of[-1,1]){const N=E*1.39;M((V,v)=>p(V,v)-.018,[[2.12,E*1.08],[2.11,E*1.65],[1.68,E*1.61],[1.68,E*1.22],[1.94,E*1.08]],H,.48,.1,.08,.72,.32),g(I,1.98,N,.2,.036,tt,1,.07,.05,.84,.36),g(I,1.81,N+E*.02,.165,.034,Math.floor(tt*.85),.96,.06,.05,.8,.34)}const y=Math.floor(i*.07);m((E,N)=>d(E,N)+.022,.5,.96,1.18,.9,Math.floor(y*.38),.78,.64,.38,.8,.36),m((E,N)=>p(E,N)-.022,.52,.98,1.22,.94,Math.floor(y*.38),.78,.64,.38,.8,.36);const L=Math.floor(y*.06);for(const E of[-1,1]){for(let N=0;N<L&&c<i;N++){const V=.64+n()*.32,v=E*(1.4+(n()-.5)*.11);l(d(v,V)+.018,V,v,.7,.56,.32,.76+n()*.32)}for(let N=0;N<L&&c<i;N++){const V=.68+n()*.28,v=E*(1.42+(n()-.5)*.1);l(p(v,V)-.018,V,v,.88,.1,.08,.76+n()*.32)}}const z=Math.floor(i*.21/4),D=[[Aa,Ra],[Aa,-Ra],[Ca,Ra],[Ca,-Ra]];for(const[E,N]of D){const V=Math.sign(N),v=.28,w=.59;for(let B=0;B<z&&c<i;B++){const F=n(),Y=n()*Math.PI*2;if(F<.42){const q=n()<.56,Q=q?hn+(n()-.5)*.035:w+n()*(hn-w),ot=q?(n()*2-1)*v:V*v,at=q?.94:1.06;l(E+Math.cos(Y)*Q,hn+Math.sin(Y)*Q,N+ot,.56*at,.32*at,.16*at,.74+n()*.42)}else if(F<.6){const q=w+(n()-.5)*.036;l(E+Math.cos(Y)*q,hn+Math.sin(Y)*q,N+V*(v-.015),.84,.71,.46,.8+n()*.36)}else if(F<.92){const Q=B%4/4*Math.PI*2+.35,ot=Q+(n()-.5)*.76,at=.2+Math.sqrt(n())*.78,dt=at*w,G=Math.abs(ot-Q)>.32||at>.92;l(E+Math.cos(ot)*dt,hn+Math.sin(ot)*dt,N+V*(v-.025),G?.88:.74,G?.75:.61,G?.49:.37,G?.8+n()*.34:.7+n()*.34)}else{const q=Math.sqrt(n())*.13;l(E+Math.cos(Y)*q,hn+Math.sin(Y)*q,N+V*(v-.005),.9,.77,.52,.82+n()*.36)}}}const $=Math.max(16,Math.floor(i*.16/38));for(const E of[-1,1]){const N=[];for(let v=0;v<=18;v++){const w=1.66-v/18*4.74,B=gl(w);N.push([w,B,E*(te(w,B)+.02)])}N.push([-3.2,2.74,E*(te(-3.2,2.74)+.02)]),N.push([-3.12,2.48,E*(te(-3.12,2.48)+.02)]);for(let v=0;v<=16;v++){const w=-3.12+v/16*4.78,B=_l(w);N.push([w,B,E*(te(w,B)+.02)])}f(N,$*5,.82,.69,.44,.78,.34);const V=[];for(let v=0;v<=14;v++){const w=.25-v/14*3.6,B=ni(w)+.052,F=E*(te(w,ni(w))*.85);V.push([w,B,F])}f(V,Math.floor($*1.6),.74,.61,.37,.74,.32);for(let v=0;v<Math.floor($*.75)&&c<i;v++){const w=n()*Math.PI*2,B=.105+(n()-.5)*.022,F=-3.48+Math.cos(w)*B,Y=2.86+Math.sin(w)*B;l(F,Y,E*(te(F,Y)+.03),.88,.76,.5,.8+n()*.32)}f([[1.82,2.04,E*(te(1.82,2.04)+.02)],[1.68,2.04,E*(te(1.68,2.04)+.02)],[1.66,1.72,E*(te(1.66,1.72)+.02)],[1.82,1.74,E*(te(1.82,1.74)+.02)],[1.86,1.88,E*(te(1.86,1.88)+.02)],[1.82,2.04,E*(te(1.82,2.04)+.02)]],Math.floor($*.9),.8,.67,.42,.74,.32),f([[1.85,Ie+.14,E*1.84],[-1.8,Ie+.14,E*1.84]],Math.floor($*1.8),.78,.64,.39,.78,.34),f([[-.36,1.94,E*(te(-.36,1.94)+.02)],[-.78,1.94,E*(te(-.78,1.94)+.02)]],Math.floor($*.5),.84,.71,.46,.76,.3),f([[-2.2,1.96,E*(te(-2.2,1.96)+.02)],[-2.62,1.96,E*(te(-2.62,1.96)+.02)]],Math.floor($*.5),.84,.71,.46,.76,.3);for(let v=0;v<Math.floor($*1.3)&&c<i;v++){const w=n()*Math.PI*2,B=n()*Math.PI-Math.PI/2,F=1.48+Math.cos(B)*Math.cos(w)*.22,Y=2.28+Math.sin(B)*.18,q=E*(2.06+Math.cos(B)*Math.sin(w)*.24);l(F,Y,q,.8,.66,.41,.76+n()*.34)}for(const v of[Aa,Ca]){const w=Math.floor($*2.1);for(let B=0;B<w&&c<i;B++){const F=-.04*Math.PI+n()*1.08*Math.PI,Y=Ps+.01+n()*.13,q=v+Math.cos(F)*Y,Q=hn+Math.sin(F)*Y*.96;if(Q<Ie-.03)continue;const ot=E*(te(q,Q)+.03+n()*.045);l(q,Q,ot,.72,.58,.34,.78+n()*.34)}}}f([[-3.68,3.06,-1.24],[-3.68,3.06,1.24],[-4.18,2.28,1.44],[-4.18,2.28,-1.44],[-3.68,3.06,-1.24]],$*2,.78,.65,.4,.76,.32);const P=Math.floor(i*.06);for(let E=0;E<P&&c<i;E++){const N=n()*Math.PI*2,V=n()<.68,v=V?5.65+(n()-.5)*.24:Math.sqrt(n())*5.65,w=V?3.1+(n()-.5)*.22:Math.sqrt(n())*3.1;l(Math.cos(N)*v,.03+(n()-.5)*.04,Math.sin(N)*w,V?.74:.5,V?.58:.38,V?.32:.2,.62+n()*.42)}for(;c<i;){const E=n();if(E<.48){const N=n()<.5?1:-1,V=On+.18+n()*(ei-On-.36),v=ni(V),w=n()<.24,B=w?Mn+n()*Math.max(.05,v-Mn):Ie+n()*(Math.min(Mn,v)-Ie);if(!w&&u(V,B))continue;const F=N*(te(V,B)+(n()-.5)*.03);if(w&&V<1.62&&V>-3.12&&B>_l(V)+.04&&B<gl(V)-.03){if(n()<.65)continue;l(V,B,F,.2,.15,.11,.45+n()*.2)}else{const q=.68+.32*Math.min(1,Math.max(0,(B-Ie)/(es-Ie)));l(V,B,F,.83*q,.68*q,.41*q,.78+n()*.42)}}else if(E<.67){const N=2.28+n()*(ei-2.4),V=ni(N),v=te(N,V)*.96,w=(n()*2-1)*v,B=(1-(w/(v+.001))**2)*.09;l(N,V+B+(n()-.5)*.025,w,.85,.71,.44,.8+n()*.42)}else if(E<.8){const N=-3.62+n()*4.24,V=ni(N),v=te(N,V)*.95,w=(n()*2-1)*v,B=(1-(w/(v+.001))**2)*.075,F=Math.abs(w)<v*.75&&N>-2.95&&N<.25;if(F&&n()<.6)continue;l(N,V+B+(n()-.5)*.024,w,F?.19:.84,F?.15:.7,F?.11:.43,F?.46+n()*.22:.8+n()*.4)}else if(E<.9){const N=Ie+.05+n()*(2.06-Ie),V=te(3.22,N)*.94,v=(n()*2-1)*V,w=N<.93&&Math.abs(v)<.96;if(w&&n()<.6)continue;l(d(v,N)+(n()-.5)*.022,N,v,w?.22:.8,w?.16:.65,w?.1:.39,w?.48+n()*.22:.8+n()*.4)}else{const N=Ie+.05+n()*(es-.12-Ie),V=N>2.28&&N<3.06,v=te(-3.45,N)*.93,w=(n()*2-1)*v,B=N<.94&&Math.abs(w)<.98;if(V&&Math.abs(w)<v*.82&&n()<.68||B&&n()<.6)continue;const F=V&&Math.abs(w)<v*.82||B;l(p(w,N)+(n()-.5)*.022,N,w,F?.2:.8,F?.15:.65,F?.1:.39,F?.46+n()*.22:.8+n()*.4)}}return s}const Tg=4.92,bg=1.92,_e=.44,ii=1.96,zr=3.08,Pa=2.96,La=-2.89,un=.8,Ls=.96,Da=1.64,Pn=2.24,gi=.72,ns=-4.86,wg=-2.46,Ag=2.33;function co(i,t){const e=i.length;if(e===0)return 0;if(i[e-1][0]>=i[0][0]){if(t<=i[0][0])return i[0][1];if(t>=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t>=a&&t<=o){const r=(t-a)/Math.max(1e-6,o-a);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}else{if(t>=i[0][0])return i[0][1];if(t<=i[e-1][0])return i[e-1][1];for(let n=0;n<e-1;n++){const a=i[n][0],o=i[n+1][0];if(t<=a&&t>=o){const r=(a-t)/Math.max(1e-6,a-o);return i[n][1]+(i[n+1][1]-i[n][1])*r}}}return i[e-1][1]}const Cg=[[4.92,1.46],[4.8,1.63],[4.56,1.78],[4.18,1.91],[3.68,2.01],[3.12,2.08],[2.62,2.12],[2.24,2.15],[1.82,2.38],[1.42,2.62],[1.04,2.84],[.72,2.98],[.2,3.06],[-.4,3.08],[-1.08,3.05],[-1.78,2.95],[-2.48,2.78],[-3.18,2.57],[-3.86,2.36],[-4.46,2.19],[-4.76,2.18],[-4.86,2.14]],Rg=[[.44,-4.26],[.58,-4.48],[.76,-4.7],[.98,-4.84],[1.22,-4.9],[1.48,-4.88],[1.72,-4.84],[1.96,-4.82],[2.1,-4.86],[2.18,-4.76],[2.32,-4.02],[2.56,-3.22],[2.8,-2.42],[3,-1.48],[3.08,-.4]],Pg=[[.44,4.62],[.58,4.78],[.8,4.86],[1.12,4.9],[1.42,4.92],[1.56,4.87],[1.72,4.68],[1.88,4.3],[2.02,3.62],[2.1,2.86],[2.15,2.24],[2.4,1.78],[2.7,1.28],[2.98,.72],[3.08,-.4]];function ja(i){return co(Rg,i)}function Qa(i){return co(Pg,i)}function ke(i){return i>=ns?co(Cg,i):2.14-Math.max(0,ns-i)*2.5}function Zi(i){if(i>=-2.12)return 1.98+.11*Math.min(1,Math.max(0,(1.72-i)/3.84));const t=Math.min(1,Math.max(0,(-2.12-i)/(-2.12- -2.9)));return 2.09+.21*Math.pow(t,1.45)}function $i(i){return co([[1.72,1.98],[1.4,2.22],[1.04,2.48],[.64,2.71],[.16,2.84],[-.35,2.88],[-.95,2.86],[-1.56,2.78],[-2.08,2.65],[-2.52,2.48],[-2.9,2.3]],i)}function lh(i,t){return i>1.7||i<-2.88?!1:t>Zi(i)+.015&&t<$i(i)-.015}function Lg(i,t){const e=ke(i);return t>e+.01?!1:!lh(i,t)}function re(i,t){const e=Qa(Math.min(t,2.14)),s=ja(Math.min(t,2.16));let n=1;const a=Math.min(e-.18,3.25),o=Math.max(s+.18,-3.35);if(i>a){const l=Math.min(1,Math.max(0,(i-a)/Math.max(.2,e-a)));n=Math.pow(Math.max(.08,1-Math.pow(l,2.2)*.78),.5)}else if(i<o){const l=Math.min(1,Math.max(0,(o-i)/Math.max(.2,o-s)));n=Math.pow(Math.max(.1,1-Math.pow(l,2.3)*.68),.5)}const r=t<2.08&&i<-1.5&&i>-4.2?.05*Math.sin((i- -4.2)/2.7*Math.PI)*Math.sin((t-_e)/1.65*Math.PI):0,h=Math.max(ii+.12,ke(i));let c=1;if(t<=ii){const l=Math.min(1,Math.max(0,(t-_e)/(ii-_e)));c=.89+.11*Math.sin(l*Math.PI*.84)}else{const l=Math.min(1,Math.max(0,(t-ii)/Math.max(.26,h-ii))),u=l>.7?Math.pow((l-.7)/.3,2)*.12:0;c=.96-.25*Math.pow(l,1.08)-u}return bg*n*Math.max(.25,c)+r}function Dg(i=1,t=0){const a=[],o=[];for(let l=0;l<=30;l++){const u=l/30,d=_e+.04+u*(zr-.05-_e),p=Qa(d)-.03,g=ja(d)+.03,M=Math.min(g,p-.1),m=Math.max(p,M+.1),f=(M+m)*.5,A=(m-M)*.5;for(let b=0;b<=42;b++){const S=b/42*Math.PI*2,X=Math.cos(S),I=Math.sin(S),R=Math.sign(X)*Math.pow(Math.abs(X),.72),U=f+R*A,T=re(U,d)*.968,_=Math.sign(I)*Math.pow(Math.abs(I),.76);a.push(U*i,d*i+t,_*T*i)}}const r=43;for(let l=0;l<30;l++)for(let u=0;u<42;u++){const d=l*r+u,p=(l+1)*r+u,g=(l+1)*r+(u+1),M=l*r+(u+1);o.push(d,p,M,p,g,M)}const h=new ue;h.setAttribute("position",new tn(a,3)),h.setIndex(o),h.computeVertexNormals();const c=new Ae(h,new Ri({colorWrite:!1,depthWrite:!0,side:Ne}));return c.renderOrder=-5,c}function Ig(i,t=1,e=0){const s=Sn(i),n=Le(20270606),{positions:a,colorWeights:o,sizes:r,phases:h}=s;let c=0;const l=(H,y,L,z,D,$,P,E)=>{if(c>=i)return;const N=c*3;a[N]=H*t,a[N+1]=y*t+e,a[N+2]=L*t,o[N]=z,o[N+1]=D,o[N+2]=$,r[c]=P,h[c]=Math.min(1,Math.max(0,(H+5)/10)),c++},u=(H,y)=>{const L=Math.hypot(H-Pa,y-un),z=Math.hypot(H-La,y-un);return L<Ls&&y<un+Ls*.94||z<Ls&&y<un+Ls*.94},d=(H,y)=>{const L=Qa(y),z=re(Math.min(L-.55,3.25),y),D=Math.min(1,Math.abs(H)/Math.max(.2,z));return L-Math.pow(D,2.2)*.88},p=(H,y)=>{const L=ja(y),z=re(Math.max(L+.55,-3.35),y),D=Math.min(1,Math.abs(H)/Math.max(.2,z)),$=y>2.16?.34:.62;return L+Math.pow(D,2.25)*$},g=(H,y,L,z,D,$,P,E,N=.014)=>{if(y.length<2)return;const V=[];let v=0;for(let w=0;w<y.length-1;w++){const B=Math.hypot(y[w+1][0]-y[w][0],y[w+1][1]-y[w][1]);V.push(B),v+=B}for(let w=0;w<L&&c<i;w++){let B=n()*v,F=0;for(;F<V.length-1&&B>V[F];)B-=V[F],F++;const Y=V[F]>0?B/V[F]:0,q=y[F][0]+(y[F+1][0]-y[F][0])*Y+(n()-.5)*N,Q=y[F][1]+(y[F+1][1]-y[F][1])*Y+(n()-.5)*N;l(H(Q,q)+(n()-.5)*N*.6,q,Q,z,D,$,P+n()*E)}},M=(H,y,L,z,D,$,P,E=.015)=>{if(H.length<2)return;const N=[];let V=0;for(let v=0;v<H.length-1;v++){const w=Math.hypot(H[v+1][0]-H[v][0],H[v+1][1]-H[v][1],H[v+1][2]-H[v][2]);N.push(w),V+=w}for(let v=0;v<y&&c<i;v++){let w=n()*V,B=0;for(;B<N.length-1&&w>N[B];)w-=N[B],B++;const F=N[B]>0?w/N[B]:0,Y=H[B],q=H[B+1];l(Y[0]+(q[0]-Y[0])*F+(n()-.5)*E,Y[1]+(q[1]-Y[1])*F+(n()-.5)*E,Y[2]+(q[2]-Y[2])*F+(n()-.5)*E,L,z,D,$+n()*P)}},m=Math.floor(i*.115),f=Math.floor(m*.48),A=m-f,b=(H,y)=>d(H,y)+.006,S=(H,y)=>p(H,y)-.006;g(b,[[1.62,-1.78],[1.56,-1.24],[1.54,0],[1.56,1.24],[1.62,1.78]],Math.floor(f*.34),1,.88,.15,.82,.34),g(b,[[1.52,-1.74],[1.46,-1.24],[1.44,0],[1.46,1.24],[1.52,1.74]],Math.floor(f*.24),.96,.82,.14,.76,.3);for(const H of[-1,1])for(let y=0;y<Math.floor(f*.21)&&c<i;y++){const L=n(),z=H*(1.02+L*.74),D=1.48+L*.08+(n()-.5)*.09;l(b(z,D),D,z,1,.87,.16,.72+n()*.28)}g(S,[[1.98,-1.76],[2,-1.1],[2.01,0],[2,1.1],[1.98,1.76],[1.76,1.72],[1.75,0],[1.76,-1.72],[1.98,-1.76]],Math.floor(A*.44),1,.08,.06,.84,.36);for(const H of[1.92,1.82])g(S,[[H,-1.68],[H+.01,0],[H,1.68]],Math.floor(A*.18),1,.1,.08,.8,.32);for(let H=0;H<Math.floor(A*.2)&&c<i;H++){const y=(n()*2-1)*1.66,L=1.77+n()*.21;l(S(y,L),L,y,.94,.09,.06,.64+n()*.26)}const X=Math.floor(i*.065);g((H,y)=>d(H,y)+.014,[[.52,-1.18],[.64,-1.24],[.98,-1.04],[1,1.04],[.64,1.24],[.52,1.18],[.5,0],[.52,-1.18]],Math.floor(X*.28),.72,.58,.34,.72,.3);for(const H of[.64,.78,.9])g((y,L)=>d(y,L)+.012,[[H,-1.06],[H,1.06]],Math.floor(X*.08),.66,.53,.3,.66,.26);for(const H of[-1,1])g((y,L)=>d(y,L)+.018,[[1.16,H*1.56],[.86,H*1.62],[.56,H*1.52]],Math.floor(X*.09),.8,.66,.39,.76,.28),g((y,L)=>p(y,L)-.018,[[1.36,H*1.66],[1.04,H*1.72],[.84,H*1.62]],Math.floor(X*.08),.95,.12,.08,.78,.28);g((H,y)=>p(H,y)-.016,[[.52,-1.32],[.84,-1.16],[.88,0],[.84,1.16],[.52,1.32],[.48,0],[.52,-1.32]],Math.floor(X*.2),.74,.6,.35,.74,.3);const I=Math.floor(i*.195/4),R=[[Pa,Da],[Pa,-Da],[La,Da],[La,-Da]];for(const[H,y]of R){const L=Math.sign(y),z=.26,D=.6;for(let $=0;$<I&&c<i;$++){const P=n(),E=n()*Math.PI*2;if(P<.4){const N=n()<.56,V=N?un+(n()-.5)*.032:D+n()*(un-D),v=N?(n()*2-1)*z:L*z,w=N?.94:1.06;l(H+Math.cos(E)*V,un+Math.sin(E)*V,y+v,.56*w,.32*w,.16*w,.72+n()*.38)}else if(P<.58){const N=D+(n()-.5)*.03;l(H+Math.cos(E)*N,un+Math.sin(E)*N,y+L*(z-.014),.88,.75,.5,.78+n()*.34)}else if(P<.92){const N=$%5,V=$%2===0?1:-1,v=.18+Math.sqrt(n())*.8,w=v*D,B=v>.38?V*(v-.38)*.42:0,Y=N/5*Math.PI*2+B+(n()-.5)*.13;l(H+Math.cos(Y)*w,un+Math.sin(Y)*w,y+L*(z-.02),.92,.8,.55,.74+n()*.3)}else{const N=Math.sqrt(n())*.12;l(H+Math.cos(E)*N,un+Math.sin(E)*N,y+L*(z-.005),.94,.81,.56,.8+n()*.32)}}}const U=Math.max(16,Math.floor(i*.21/56)),T=[];for(const H of[-.26,.26])M([[1.02,ke(1.02)-.01,H*.85],[.98,ke(.98)+.072,H*.92],[.72,ke(.72)+.045,H],[.44,ke(.44)+.008,H*.95]],Math.floor(U*.55),.92,.8,.54,.74,.24);for(let H=0;H<=10;H++){const y=H/10*2-1;T.push([.98+(1-y*y)*.02,ke(.98)+.072-y*y*.012,y*.24])}M(T,Math.floor(U*.9),.96,.84,.58,.78,.26);for(let H=0;H<Math.floor(U*1.1)&&c<i;H++){const y=n(),L=(n()*2-1)*.25,z=.48+y*.5,$=ke(z)+.072*Math.pow(y,.65)*(1-(L/.3)**2*.35);l(z,$,L,.86,.74,.48,.68+n()*.24)}const _=[],O=[];for(let H=0;H<=12;H++){const y=H/12,L=Pn-y*(Pn-gi),z=ke(L),D=L-.22*(1-y*.7),$=re(D,z)*.94;_.push([D,z,$]),O.push([D,z,-$])}M(_,U*2,.84,.71,.45,.74,.3),M(O,U*2,.84,.71,.45,.74,.3);const j=[];for(let H=0;H<=18;H++){const y=H/18*2-1,L=re(ns,2.14)*.96;j.push([ns+y*y*.24,2.15+(1-y*y)*.04,y*L])}M(j,U*3,.96,.84,.58,.84,.34),M([[p(-1.12,2.84),2.84,-1.12],[p(1.12,2.84),2.84,1.12],[p(1.42,2.18),2.18,1.42],[p(-1.42,2.18),2.18,-1.42],[p(-1.12,2.84),2.84,-1.12]],U*2,.78,.66,.42,.72,.28);for(const H of[-1,1]){const y=(D,$,P,E=.018)=>{D.push([$,P,H*(re($,P)+E)])},L=[];for(let D=0;D<=28;D++){const $=gi-D/28*(gi- -4.74);y(L,$,ke($)-.05)}M(L,U*5,.94,.82,.56,.82,.34);const z=[];for(let D=0;D<=24;D++){const $=1.72-D/24*4.62;y(z,$,Zi($),.016)}for(let D=1;D<=24;D++){const $=-2.9+D/24*4.62;y(z,$,$i($),.016)}M(z,U*6,.88,.75,.49,.76,.3);for(const D of[-.08,.08]){const $=-.14+D,P=-.26+D;M([[$,Zi($),H*(re($,Zi($))+.018)],[P,$i(P),H*(re(P,$i(P))+.018)]],Math.floor(U*.85),.82,.69,.44,.72,.26)}M([[-2.12,Zi(-2.12),H*(re(-2.12,Zi(-2.12))+.018)],[-2.02,$i(-2.02),H*(re(-2.02,$i(-2.02))+.018)]],Math.floor(U*.75),.82,.69,.44,.7,.26);for(let D=0;D<Math.floor(U*.7)&&c<i;D++){const $=n()*Math.PI*2,P=.056+(n()-.5)*.01,E=wg+Math.cos($)*P,N=Ag+Math.sin($)*P;l(E,N,H*(re(E,N)+.026),.98,.88,.64,.74+n()*.24)}M([[2.04,1.78,H*(re(2.04,1.78)+.02)],[1.76,1.78,H*(re(1.76,1.78)+.02)]],Math.floor(U*.55),.86,.74,.48,.74,.28),M([[1.82,_e+.12,H*1.84],[-1.78,_e+.14,H*1.84],[-1.84,_e+.32,H*1.86],[1.76,_e+.22,H*1.85],[1.82,_e+.12,H*1.84]],Math.floor(U*2.1),.82,.69,.43,.74,.3),M([[.42,1.78,H*(re(.42,1.78)+.018)],[.02,1.78,H*(re(.02,1.78)+.018)]],Math.floor(U*.55),.86,.73,.48,.74,.28),M([[-1.56,1.84,H*(re(-1.56,1.84)+.018)],[-1.96,1.84,H*(re(-1.96,1.84)+.018)]],Math.floor(U*.55),.86,.73,.48,.74,.28);for(let D=0;D<Math.floor(U*1.2)&&c<i;D++){const $=n()*Math.PI*2,P=n()*Math.PI-Math.PI/2;l(1.48+Math.cos(P)*Math.cos($)*.22,2.02+Math.sin(P)*.13,H*(2.02+Math.cos(P)*Math.sin($)*.22),.84,.71,.45,.74+n()*.32)}for(const D of[Pa,La])for(let $=0;$<Math.floor(U*2.1)&&c<i;$++){const P=-.04*Math.PI+n()*1.08*Math.PI,E=Ls+.01+n()*.11,N=D+Math.cos(P)*E,V=un+Math.sin(P)*E*.96;V<_e-.02||l(N,V,H*(re(N,V)+.024),.72,.58,.34,.74+n()*.32)}}const tt=Math.floor(i*.06);for(let H=0;H<tt&&c<i;H++){const y=n()*Math.PI*2,L=n()<.68,z=L?5.85+(n()-.5)*.24:Math.sqrt(n())*5.85,D=L?3.04+(n()-.5)*.2:Math.sqrt(n())*3.04;l(Math.cos(y)*z,.03+(n()-.5)*.04,Math.sin(y)*D,L?.74:.5,L?.58:.38,L?.32:.2,.62+n()*.4)}for(;c<i;){const H=n();if(H<.46){const y=n()<.5?1:-1,L=n()<.28,z=L?ii+n()*(zr-.05-ii):_e+n()*(ii+.14-_e),D=ja(z)+.08,$=Qa(z)-.08;if($<=D+.1)continue;const P=D+n()*($-D);if(!L&&u(P,z)||z>ke(P)-.04)continue;const E=y*(re(P,z)+(n()-.5)*.024);if(lh(P,z)){if(n()<.76)continue;l(P,z,E,.18,.13,.1,.42+n()*.18)}else if(z>2.02&&Lg(P,z))l(P,z,E,.89,.75,.48,.78+n()*.38);else{const N=.68+.32*Math.min(1,Math.max(0,(z-_e)/(zr-_e)));l(P,z,E,.83*N,.68*N,.41*N,.76+n()*.42)}}else if(H<.6){const y=Pn-.1+n()*(Tg-.04-(Pn-.1)),L=ke(Math.max(Pn,y)),z=re(y,L)*.96,D=(n()*2-1)*z,$=D/(z+.001);if(y<Pn&&Math.abs($)<.55)continue;const P=Math.exp(-Math.pow((Math.abs(D)-.55)/.12,2))*.025;l(y,L-$*$*.1+P+(n()-.5)*.02,D,.85,.71,.44,.78+n()*.42)}else if(H<.68){const y=gi+n()*(Pn-gi),L=(Pn-y)/(Pn-gi),z=ke(y),D=re(y,z)*.94,$=(n()*2-1)*D,P=$/(D+.001),E=Math.abs(P)>.92;if(!E&&n()<.58)continue;l(y-P*P*.22*(1-L*.7),z-P*P*.06,$,E?.84:.22,E?.7:.16,E?.44:.12,E?.72+n()*.28:.44+n()*.2)}else if(H<.84){const y=ns+.04+n()*(gi-(ns+.04)),L=ke(y),z=re(y,L)*.95,D=(n()*2-1)*z,$=D/(z+.001),P=Math.abs($)<.76&&y<.55&&y>-4.2;if(P&&n()<.64)continue;l(y,L-$*$*.09+(n()-.5)*.022,D,P?.18:.91,P?.14:.78,P?.1:.5,P?.44+n()*.2:.78+n()*.38)}else if(H<.92){const y=_e+.04+n()*(1.58-_e),L=re(3.25,y)*.94,z=(n()*2-1)*L,D=y>.5&&y<1&&Math.abs(z)<1.18-(y-.5)*.35;if(D&&n()<.62)continue;l(d(z,y)+(n()-.5)*.02,y,z,D?.22:.81,D?.16:.66,D?.1:.4,D?.48+n()*.22:.78+n()*.4)}else{const y=_e+.04+n()*(2.14-_e),L=re(-3.35,y)*.94,z=(n()*2-1)*L,D=y<.88&&Math.abs(z)<1.24;if(D&&n()<.6)continue;l(p(z,y)+(n()-.5)*.02,y,z,D?.18:.82,D?.14:.67,D?.1:.41,D?.44+n()*.2:.78+n()*.4)}}return s}const Ug=["smart1","smart2","smart3","smart5","smart6"],Ja="smart5",hh="cny2027_selected_smart_car_v1",si={smart1:{id:"smart1",badge:"#1",name:"smart 精灵 #1",shortName:"精灵 #1",tagline:"灵动都市跨界 · 灵感之环悬浮车顶",nebulaScale:.86,nebulaYOffset:-1.05,generate:ng,createOccluder:eg},smart2:{id:"smart2",badge:"#2",name:"smart 精灵 #2",shortName:"精灵 #2",tagline:"经典双门两座 · 四轮四角灵动微车",nebulaScale:1.05,nebulaYOffset:-1.05,generate:ug,createOccluder:hg},smart3:{id:"smart3",badge:"#3",name:"smart 精灵 #3",shortName:"精灵 #3",tagline:"动感大溜背轿跑 SUV · 双层镂空尾翼",nebulaScale:.85,nebulaYOffset:-1.05,generate:xg,createOccluder:vg},smart5:{id:"smart5",badge:"#5",name:"smart 精灵 #5",shortName:"精灵 #5",tagline:"豪华奇旅方盒 · 时空胶囊贯穿灯",nebulaScale:.83,nebulaYOffset:-1.05,generate:Eg,createOccluder:yg},smart6:{id:"smart6",badge:"#6",name:"smart 精灵 #6",shortName:"精灵 #6",tagline:"豪华低趴大掀背轿跑 · 智感交互光阵",nebulaScale:.79,nebulaYOffset:-1.05,generate:Ig,createOccluder:Dg}};function Ng(i){return typeof i=="string"&&i in si}function Fg(){try{const i=localStorage.getItem(hh);return Ng(i)?i:null}catch{return null}}function Og(i){try{localStorage.setItem(hh,i)}catch{}}const Bg=["crimsonGold","peachBlossom","violetImperial"],_s={crimsonGold:{id:"crimsonGold",name:"朱砂鎏金",dotGradient:"linear-gradient(135deg, #ff323e 0%, #ffb703 100%)",primary:"#ff2f3d",secondary:"#ffc13b",highlight:"#fff5da",deep:"#780b1c",baseInner:"#ff9d2e",baseOuter:"#7d1028",bgHex:"#1f0408",accent:"#ffb703",accentSoft:"rgba(255, 183, 3, 0.24)",greetingColor:"#fff2d2",greetingShadow:"0 0 18px rgba(255, 82, 64, 0.75), 0 0 42px rgba(255, 193, 59, 0.45)",fireworkColors:["#ff3645","#ffd166","#ff8c42","#fff3c4","#ff5e7e"],sparkColors:[[2.6,1.95,.75],[2.7,.82,.62],[2.85,2.35,1.55]]},peachBlossom:{id:"peachBlossom",name:"绯樱桃夭",dotGradient:"linear-gradient(135deg, #ff6b9d 0%, #ffd29d 100%)",primary:"#ff6a9b",secondary:"#ffd096",highlight:"#fff0f7",deep:"#701841",baseInner:"#ffc49b",baseOuter:"#661a45",bgHex:"#22050c",accent:"#ff8fb8",accentSoft:"rgba(255, 143, 184, 0.24)",greetingColor:"#fff0f6",greetingShadow:"0 0 18px rgba(255, 106, 155, 0.72), 0 0 42px rgba(255, 208, 150, 0.42)",fireworkColors:["#ff6a9b","#ffd199","#ff9ebb","#fff0f7","#ffb347"],sparkColors:[[2.55,1.85,.95],[2.5,1.35,1.9],[2.85,2.55,2.35]]},violetImperial:{id:"violetImperial",name:"星夜紫禁",dotGradient:"linear-gradient(135deg, #9d5cff 0%, #ff4f8b 100%)",primary:"#a362ff",secondary:"#ff5291",highlight:"#f5ebff",deep:"#2f1463",baseInner:"#df6bff",baseOuter:"#2d125c",bgHex:"#1d040b",accent:"#c084fc",accentSoft:"rgba(192, 132, 252, 0.24)",greetingColor:"#f5ebff",greetingShadow:"0 0 18px rgba(163, 98, 255, 0.78), 0 0 42px rgba(255, 82, 145, 0.45)",fireworkColors:["#b57aff","#ff5291","#ffd166","#f5ebff","#64dfdf"],sparkColors:[[2.15,1.4,2.8],[2.6,1.25,2.15],[2.75,2.55,2.95]]}};function Vo(i){const t=_s[i];return{primary:new Gt(t.primary),secondary:new Gt(t.secondary),highlight:new Gt(t.highlight),deep:new Gt(t.deep),baseInner:new Gt(t.baseInner),baseOuter:new Gt(t.baseOuter),bg:new Gt(t.bgHex)}}function kg(i,t,e){i.primary.lerp(t.primary,e),i.secondary.lerp(t.secondary,e),i.highlight.lerp(t.highlight,e),i.deep.lerp(t.deep,e),i.baseInner.lerp(t.baseInner,e),i.baseOuter.lerp(t.baseOuter,e),i.bg.lerp(t.bg,e)}function Ml(i){const t=_s[i],e=document.documentElement;e.style.setProperty("--accent",t.accent),e.style.setProperty("--accent-soft",t.accentSoft),e.style.setProperty("--greeting-color",t.greetingColor),e.style.setProperty("--greeting-shadow",t.greetingShadow),e.style.setProperty("--bg-color",t.bgHex)}const zg=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`,Hg=`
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
`,Gg=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Vg=`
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
`,Wg=`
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
`,Xg=`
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
`,Yg=`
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
`,qg=`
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
`,Wo=["福","吉","春"];function vl(i){const e=document.createElement("canvas");e.width=128,e.height=128;const s=e.getContext("2d");s&&(s.clearRect(0,0,128,128),s.textAlign="center",s.textBaseline="middle",s.font='700 78px "Noto Serif SC", "ZCOOL XiaoWei", "Songti SC", "STKaiti", serif',s.shadowColor="rgba(255, 206, 108, 0.55)",s.shadowBlur=6,s.fillStyle="#fff6df",s.fillText(i,128/2,128/2+3),s.shadowBlur=0,s.fillStyle="#fffaf0",s.fillText(i,128/2,128/2+3));const n=document.createElement("canvas");n.width=128,n.height=128;const a=n.getContext("2d");a&&(a.clearRect(0,0,128,128),a.filter="blur(5.5px)",a.globalAlpha=.92,a.drawImage(e,0,0),a.filter="none");const o=new rl(e);o.minFilter=Bn,o.magFilter=Te,o.needsUpdate=!0;const r=new rl(n);return r.minFilter=Bn,r.magFilter=Te,r.needsUpdate=!0,{sharp:o,blur:r}}function Zg(){const i=new Uint8Array([44,10,10,255]),t=new bm(i,1,1,Je);return t.needsUpdate=!0,t}class $g{constructor(t,e,s){W(this,"group",new Ji);W(this,"count");W(this,"domeGeo");W(this,"domeMat");W(this,"brocadeTex");W(this,"texLoaded",!1);W(this,"texReady",0);W(this,"starGeo");W(this,"starMat");W(this,"glyphGroups",[]);W(this,"meteors",[]);W(this,"meteorHead",new st);W(this,"meteorTail",new st);W(this,"meteorForwardXZ",new st);W(this,"meteorRightXZ",new st);W(this,"meteorViewDir",new st);W(this,"meteorSide",new st);const n=Math.max(1,Math.round(e/Wo.length)),a=n*Wo.length;this.count=t+a;const o=Le(20270205);this.brocadeTex=Zg(),this.domeGeo=new ms(2,2),this.domeMat=new fe({vertexShader:zg,fragmentShader:Hg,depthWrite:!1,depthTest:!1,uniforms:{uBgColor:{value:s.bg},uTime:{value:0},uAspect:{value:window.innerWidth/Math.max(window.innerHeight,1)},uParallax:{value:new Wt(0,0)},uTexReady:{value:0},uBrocadeTex:{value:this.brocadeTex}}});const r=new Ae(this.domeGeo,this.domeMat);r.frustumCulled=!1,r.renderOrder=-10,this.group.add(r),new Pm().load("./palace-brocade-bg.jpg",M=>{M.colorSpace=Nn,M.wrapS=qe,M.wrapT=qe,M.minFilter=Te,M.magFilter=Te,M.generateMipmaps=!1,M.needsUpdate=!0;const m=this.brocadeTex;this.brocadeTex=M,this.domeMat.uniforms.uBrocadeTex.value=M,this.texLoaded=!0,m.dispose()});const c=new Float32Array(t*3),l=new Float32Array(t),u=new Float32Array(t);for(let M=0;M<t;M++){const m=M*3,f=o()*Math.PI*2,A=o()*2-1,b=Math.sqrt(Math.max(0,1-A*A)),S=34+o()*68;c[m]=S*b*Math.cos(f),c[m+1]=S*A+5,c[m+2]=S*b*Math.sin(f),u[M]=o(),l[M]=u[M]>.93?2.2+o()*2:.65+o()*1.3}this.starGeo=new ue,this.starGeo.setAttribute("position",new zt(c,3)),this.starGeo.setAttribute("aSize",new zt(l,1)),this.starGeo.setAttribute("aRandom",new zt(u,1)),this.starMat=new fe({vertexShader:Wg,fragmentShader:Xg,transparent:!0,depthWrite:!1,blending:Vn,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uColorSecondary:{value:s.secondary},uColorHighlight:{value:s.highlight}}});const d=new bi(this.starGeo,this.starMat);d.frustumCulled=!1,d.renderOrder=1,this.group.add(d);const p={福:"#ffd78c",吉:"#ffe9ba",春:"#ffc6ba"},g=Math.min(window.devicePixelRatio||1,2);for(const M of Wo){const m=new Float32Array(n*3),f=new Float32Array(n),A=new Float32Array(n),b=new Float32Array(n);for(let U=0;U<n;U++){const T=U*3;m[T]=(o()-.5)*34,m[T+1]=-3+o()*23,m[T+2]=-15+o()*32.5,f[U]=.85+o()*.32,A[U]=.42+o()*.78,b[U]=o()*Math.PI*2}const S=new ue;S.setAttribute("position",new zt(m,3)),S.setAttribute("aScale",new zt(f,1)),S.setAttribute("aPhase",new zt(b,1));const X=vl(M),I=new fe({vertexShader:Yg,fragmentShader:qg,transparent:!0,depthWrite:!1,blending:yi,uniforms:{uTime:{value:0},uPixelRatio:{value:g},uTexSharp:{value:X.sharp},uTexBlur:{value:X.blur},uTint:{value:new Gt(p[M])}}}),R=new bi(S,I);R.frustumCulled=!1,this.group.add(R),this.glyphGroups.push({char:M,geometry:S,material:I,sharpTexture:X.sharp,blurTexture:X.blur,points:R,speeds:A,driftPhases:b,count:n})}for(let M=0;M<3;M++){const m=new Float32Array(12),f=new ue,A=new zt(m,3);A.setUsage(cu),f.setAttribute("position",A),f.setAttribute("uv",new zt(new Float32Array([0,0,0,1,1,0,1,1]),2)),f.setIndex([0,1,2,2,1,3]);const b=new fe({vertexShader:Gg,fragmentShader:Vg,transparent:!0,depthWrite:!1,depthTest:!0,side:Ne,blending:Vn,uniforms:{uColor:{value:new Gt("#ffd98a")},uOpacity:{value:0}}}),S=new Ae(f,b);S.frustumCulled=!1,S.visible=!1,S.renderOrder=1,this.group.add(S),this.meteors.push({mesh:S,geometry:f,material:b,positions:m,posAttr:A,active:!1,timer:0,duration:1.3,cooldown:1.8+M*2.6+o()*2.2,speed:24,trailLength:14,halfWidth:.2,start:new st,dir:new st})}}setPixelRatio(t){const e=Math.min(t,2);this.starMat.uniforms.uPixelRatio.value=e;for(const s of this.glyphGroups)s.material.uniforms.uPixelRatio.value=e}refreshGlyphTextures(){for(const t of this.glyphGroups){const e=vl(t.char),s=t.sharpTexture,n=t.blurTexture;t.sharpTexture=e.sharp,t.blurTexture=e.blur,t.material.uniforms.uTexSharp.value=e.sharp,t.material.uniforms.uTexBlur.value=e.blur,s.dispose(),n.dispose()}}update(t,e,s,n){if(this.domeMat.uniforms.uTime.value=e,this.domeMat.uniforms.uAspect.value=window.innerWidth/Math.max(window.innerHeight,1),this.texLoaded&&this.texReady<1&&(this.texReady=Math.min(1,this.texReady+t*2.8),this.domeMat.uniforms.uTexReady.value=this.texReady),n){const r=Math.atan2(n.position.x,n.position.z),h=Math.max(-1,Math.min(1,(n.position.y-6.8)/14));this.domeMat.uniforms.uParallax.value.set(Math.sin(r)*.85,h*.45)}this.starMat.uniforms.uTime.value=e,this.group.rotation.y=e*.008;const a=new Gt;for(let r=0;r<this.glyphGroups.length;r++){const h=this.glyphGroups[r];h.material.uniforms.uTime.value=e,a.copy(s.highlight).lerp(r===0?s.secondary:r===2?s.primary:s.highlight,.34),h.material.uniforms.uTint.value.lerp(a,Math.min(1,t*3));const c=h.geometry.getAttribute("position"),l=c.array;for(let u=0;u<h.count;u++){const d=u*3,p=h.driftPhases[u];l[d+1]-=h.speeds[u]*t,l[d]+=Math.sin(e*.72+p)*.36*t,l[d+2]+=Math.cos(e*.58+p)*.3*t,l[d+1]<-3.2&&(l[d+1]=19.8,l[d]=Math.sin(p*17.7+e+r)*16.5)}c.needsUpdate=!0}const o=n?n.position:new st(0,6.8,22.8);for(const r of this.meteors){if(!r.active){if(r.cooldown-=t,r.cooldown<=0){r.active=!0,r.timer=0,r.duration=1.15+Math.random()*.45,r.speed=21+Math.random()*9,r.trailLength=12+Math.random()*6,r.halfWidth=.17+Math.random()*.08,this.meteorForwardXZ.set(-o.x,0,-o.z),this.meteorForwardXZ.lengthSq()<1e-4?this.meteorForwardXZ.set(0,0,-1):this.meteorForwardXZ.normalize(),this.meteorRightXZ.set(-this.meteorForwardXZ.z,0,this.meteorForwardXZ.x);const p=26+Math.random()*12,g=Math.random()<.5?1:-1,M=g*(8+Math.random()*10);r.start.copy(this.meteorForwardXZ).multiplyScalar(p).addScaledVector(this.meteorRightXZ,M),r.start.y=12+Math.random()*8;const m=-g*(16+Math.random()*11),f=-(5.5+Math.random()*4.8),A=(Math.random()-.5)*6;r.dir.set(0,f,0).addScaledVector(this.meteorRightXZ,m).addScaledVector(this.meteorForwardXZ,A).normalize();const b=-this.group.rotation.y;r.start.applyAxisAngle(new st(0,1,0),b),r.dir.applyAxisAngle(new st(0,1,0),b).normalize(),r.material.uniforms.uColor.value.copy(s.secondary).lerp(s.highlight,.55),r.mesh.visible=!0}continue}r.timer+=t;const h=r.timer/r.duration;if(h>=1){r.active=!1,r.mesh.visible=!1,r.material.uniforms.uOpacity.value=0,r.cooldown=4.2+Math.random()*4.8;continue}const c=Math.sin(Math.pow(h,.72)*Math.PI);r.material.uniforms.uOpacity.value=c*c*.92;const l=r.speed*r.timer;this.meteorHead.copy(r.start).addScaledVector(r.dir,l);const u=Math.min(r.trailLength,l*.85+.6);this.meteorTail.copy(this.meteorHead).addScaledVector(r.dir,-u),this.meteorViewDir.subVectors(o,this.meteorHead).normalize(),this.meteorSide.crossVectors(r.dir,this.meteorViewDir),this.meteorSide.lengthSq()<1e-6?this.meteorSide.set(0,1,0):this.meteorSide.normalize(),this.meteorSide.multiplyScalar(r.halfWidth);const d=r.positions;d[0]=this.meteorTail.x-this.meteorSide.x,d[1]=this.meteorTail.y-this.meteorSide.y,d[2]=this.meteorTail.z-this.meteorSide.z,d[3]=this.meteorTail.x+this.meteorSide.x,d[4]=this.meteorTail.y+this.meteorSide.y,d[5]=this.meteorTail.z+this.meteorSide.z,d[6]=this.meteorHead.x-this.meteorSide.x,d[7]=this.meteorHead.y-this.meteorSide.y,d[8]=this.meteorHead.z-this.meteorSide.z,d[9]=this.meteorHead.x+this.meteorSide.x,d[10]=this.meteorHead.y+this.meteorSide.y,d[11]=this.meteorHead.z+this.meteorSide.z,r.posAttr.needsUpdate=!0}}dispose(){this.domeGeo.dispose(),this.domeMat.dispose(),this.brocadeTex.dispose(),this.starGeo.dispose(),this.starMat.dispose();for(const t of this.glyphGroups)t.geometry.dispose(),t.material.dispose(),t.sharpTexture.dispose(),t.blurTexture.dispose();for(const t of this.meteors)t.geometry.dispose(),t.material.dispose()}}function lo(i,t={}){const{fontFamily:e='"Noto Serif SC", "ZCOOL XiaoWei", "Songti SC", Georgia, serif',fontWeight:s="700",canvasWidth:n=1024,canvasHeight:a=360,sampleStep:o=2,alphaThreshold:r=90}=t,h=document.createElement("canvas");h.width=n,h.height=a;const c=h.getContext("2d",{willReadFrequently:!0});if(!c)return[];c.clearRect(0,0,n,a),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle";const l=Math.max(1,[...i].length);let u=Math.floor(Math.min(a*.76,n*.86/(l*.82)));u=Math.max(48,Math.min(u,270)),c.font=`${s} ${u}px ${e}`;const d=c.measureText(i);d.width>n*.88&&(u=Math.floor(u*(n*.88/d.width)),c.font=`${s} ${u}px ${e}`),c.fillText(i,n/2,a/2);const p=c.getImageData(0,0,n,a).data,g=[];let M=n,m=0,f=a,A=0;const b=(R,U)=>R<0||R>=n||U<0||U>=a?0:p[(U*n+R)*4+3];for(let R=0;R<a;R+=o)for(let U=0;U<n;U+=o)if(b(U,R)>=r){const _=b(U-o*2,R)<r||b(U+o*2,R)<r||b(U,R-o*2)<r||b(U,R+o*2)<r;g.push({px:U,py:R,isEdge:_}),U<M&&(M=U),U>m&&(m=U),R<f&&(f=R),R>A&&(A=R)}if(g.length===0)return[];const S=(M+m)*.5,X=(f+A)*.5,I=Math.max(m-M,A-f,1);return g.map(R=>({x:(R.px-S)/I,y:-(R.py-X)/I,isEdge:R.isEdge}))}const Kg=`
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
`,jg=`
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
`,me=24e3;class Qg{constructor(t,e){W(this,"points");W(this,"geometry");W(this,"material");W(this,"positions",new Float32Array(me*3));W(this,"colors",new Float32Array(me*3));W(this,"sizes",new Float32Array(me));W(this,"alphas",new Float32Array(me));W(this,"vx",new Float32Array(me));W(this,"vy",new Float32Array(me));W(this,"vz",new Float32Array(me));W(this,"age",new Float32Array(me));W(this,"maxAge",new Float32Array(me));W(this,"drag",new Float32Array(me));W(this,"gravity",new Float32Array(me));W(this,"baseSize",new Float32Array(me));W(this,"sparkleMask",new Uint8Array(me));W(this,"isTextParticle",new Uint8Array(me));W(this,"targetX",new Float32Array(me));W(this,"targetY",new Float32Array(me));W(this,"targetZ",new Float32Array(me));W(this,"writeCursor",0);W(this,"activeCount",0);W(this,"phase","idle");W(this,"countdownTimer",0);W(this,"countdownStep",3);W(this,"launchTimer",0);W(this,"textBurstTimer",0);W(this,"wordIndex",0);W(this,"words",["2027","新年快乐","丁未大吉","三阳开泰"]);W(this,"wordCache",new Map);W(this,"rockets",[]);W(this,"themeId","crimsonGold");W(this,"callbacks");W(this,"audio");this.audio=t,this.callbacks=e,this.geometry=new ue,this.geometry.setAttribute("position",new zt(this.positions,3)),this.geometry.setAttribute("aColor",new zt(this.colors,3)),this.geometry.setAttribute("aSize",new zt(this.sizes,1)),this.geometry.setAttribute("aAlpha",new zt(this.alphas,1)),this.material=new fe({vertexShader:Kg,fragmentShader:jg,transparent:!0,depthWrite:!1,blending:Vn,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}}}),this.points=new bi(this.geometry,this.material),this.points.frustumCulled=!1}getPhase(){return this.phase}isRunning(){return this.phase!=="idle"}getWords(){return[...this.words]}setWords(t){const e=t.map(s=>s.trim()).filter(Boolean);e.length>0&&(this.words=e,this.wordIndex=0)}setTheme(t){this.themeId=t}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}start(){this.phase==="idle"&&(this.phase="countdown",this.countdownStep=3,this.countdownTimer=0,this.wordIndex=0,this.rockets.length=0,this.callbacks.onCountdownDigit("3"),this.audio.playCountdownChime(3))}stop(){this.phase!=="idle"&&(this.phase="idle",this.rockets.length=0,this.callbacks.onStopComplete())}pickThemeColor(){const t=_s[this.themeId].fireworkColors,e=t[Math.floor(Math.random()*t.length)];return new Gt(e)}spawnParticle(t,e,s,n,a,o,r,h,c,l,u,d=!1,p){const g=this.writeCursor;this.writeCursor=(this.writeCursor+1)%me;const M=g*3;this.positions[M]=t,this.positions[M+1]=e,this.positions[M+2]=s,this.colors[M]=r.r,this.colors[M+1]=r.g,this.colors[M+2]=r.b,this.vx[g]=n,this.vy[g]=a,this.vz[g]=o,this.age[g]=0,this.maxAge[g]=c,this.drag[g]=l,this.gravity[g]=u,this.baseSize[g]=h,this.sizes[g]=h,this.alphas[g]=1,this.sparkleMask[g]=d?1:0,p?(this.isTextParticle[g]=1,this.targetX[g]=p.tx,this.targetY[g]=p.ty,this.targetZ[g]=p.tz):this.isTextParticle[g]=0}launchRocket(t,e){const s=t==="text",n=Math.random()<.5?-1:1,a=s?(Math.random()-.5)*.8:n*(4.8+Math.random()*5.8),o=s?1.6:-3.5-Math.random()*5.5,r=s?7.1+Math.random()*.6:5.2+Math.random()*5.6;this.rockets.push({x:a,y:-1.2,z:o,vx:s?-a*.35:n*(.4+Math.random()*.8),vy:s?16.4:13.5+Math.random()*4.2,vz:s?0:(Math.random()-.5)*.8,targetY:r,color:this.pickThemeColor(),kind:t,textWord:e,trailTimer:0}),this.audio.playLift()}detonateRocket(t){if(t.kind==="text"&&t.textWord){this.explodeText(t.x,t.y,t.z,t.textWord),this.audio.playBurst(!0),this.callbacks.onWordBurst?.(t.textWord);return}this.audio.playBurst(!1);const e=t.color,s=this.pickThemeColor(),n=new Gt("#fff2c6");if(t.kind==="peony"){const o=5.4+Math.random()*2.2;for(let r=0;r<340;r++){const h=Math.random()*Math.PI*2,c=Math.random()*2-1,l=Math.sqrt(Math.max(0,1-c*c)),u=o*(.86+Math.random()*.28),d=Math.random()<.72?e:n;this.spawnParticle(t.x,t.y,t.z,l*Math.cos(h)*u,c*u,l*Math.sin(h)*u,d,1.5+Math.random()*1.1,1.55+Math.random()*.75,.955,2.2,Math.random()<.35)}for(let r=0;r<140;r++){const h=Math.random()*Math.PI*2,c=Math.random()*2-1,l=Math.sqrt(Math.max(0,1-c*c)),u=o*.48*(.85+Math.random()*.3);this.spawnParticle(t.x,t.y,t.z,l*Math.cos(h)*u,c*u,l*Math.sin(h)*u,s,1.35+Math.random()*.9,1.25+Math.random()*.55,.95,1.8,!0)}}else if(t.kind==="willow"){const o=4.6+Math.random()*1.8;for(let r=0;r<320;r++){const h=Math.random()*Math.PI*2,c=Math.random()*2-1,l=Math.sqrt(Math.max(0,1-c*c)),u=o*(.55+Math.random()*.65),d=Math.random()<.7?n:e;this.spawnParticle(t.x,t.y,t.z,l*Math.cos(h)*u,c*u+1,l*Math.sin(h)*u,d,1.35+Math.random()*.9,2.35+Math.random()*.95,.968,2.9,Math.random()<.55)}}else{const o=(Math.random()-.5)*1.2,r=(Math.random()-.5)*1.2,h=6.2+Math.random()*1.8;for(let c=0;c<240;c++){const l=c/240*Math.PI*2+(Math.random()-.5)*.04,u=Math.cos(l)*h,d=(Math.random()-.5)*.4,p=Math.sin(l)*h,g=u*Math.cos(r)-d*Math.sin(r),M=u*Math.sin(r)+d*Math.cos(r),m=M*Math.cos(o)-p*Math.sin(o),f=M*Math.sin(o)+p*Math.cos(o);this.spawnParticle(t.x,t.y,t.z,g,m,f,c%2===0?e:n,1.6+Math.random()*.9,1.65+Math.random()*.65,.952,1.8,!0)}}}getWordSamplePoints(t){let e=this.wordCache.get(t);return e||(e=lo(t,{fontFamily:'"ZCOOL XiaoWei", "Noto Serif SC", "Songti SC", serif',fontWeight:"700",canvasWidth:1024,canvasHeight:340,sampleStep:2,alphaThreshold:80}),this.wordCache.set(t,e)),e}explodeText(t,e,s,n){const a=this.getWordSamplePoints(n);if(a.length===0)return;const o=new Gt("#ffd45c"),r=this.pickThemeColor(),h=new Gt("#fff8e6"),c=[...n].length,l=c<=2?9.6:c<=4?13.8:15.2,u=Math.min(a.length,2800),d=Math.max(1,a.length/u);for(let p=0;p<u;p++){const g=a[Math.floor(p*d)],M=t+g.x*l+(Math.random()-.5)*.05,m=e+g.y*l+(Math.random()-.5)*.05,f=s+(Math.random()-.5)*.35,A=g.isEdge?Math.random()<.65?h:o:Math.random()<.7?o:r;this.spawnParticle(t+(Math.random()-.5)*.35,e+(Math.random()-.5)*.35,s+(Math.random()-.5)*.35,(Math.random()-.5)*.7,(Math.random()-.5)*.5,(Math.random()-.5)*.7,A,g.isEdge?1.55+Math.random()*.55:1.2+Math.random()*.45,3.5+Math.random()*.65,.96,.85,!0,{tx:M,ty:m,tz:f})}for(let p=0;p<140;p++){const g=p/140*Math.PI*2,M=8.4+Math.random()*2;this.spawnParticle(t,e,s-1.4,Math.cos(g)*M,Math.sin(g)*M*.55,(Math.random()-.5)*2,r,1.15+Math.random()*.6,1.75+Math.random()*.55,.955,1.6,!0)}}update(t,e){if(this.phase==="countdown"&&(this.countdownTimer+=t,this.countdownTimer>=1.05&&(this.countdownTimer=0,this.countdownStep-=1,this.countdownStep>=1?(this.callbacks.onCountdownDigit(String(this.countdownStep)),this.audio.playCountdownChime(this.countdownStep)):(this.phase="show",this.audio.playCountdownChime(0),this.callbacks.onShowStart(),this.launchTimer=.35,this.textBurstTimer=.05,this.launchRocket("peony"),this.launchRocket("willow")))),this.phase==="show"){if(this.launchTimer-=t,this.launchTimer<=0){const a=["peony","willow","ring"],o=a[Math.floor(Math.random()*a.length)];this.launchRocket(o),Math.random()<.36&&this.launchRocket(a[Math.floor(Math.random()*a.length)]),this.launchTimer=.68+Math.random()*.72}if(this.textBurstTimer-=t,this.textBurstTimer<=0&&this.words.length>0){const a=this.words[this.wordIndex%this.words.length];this.wordIndex+=1,this.launchRocket("text",a),this.textBurstTimer=4.1}}for(let a=this.rockets.length-1;a>=0;a--){const o=this.rockets[a];if(o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.vy-=5.8*t,o.trailTimer+=t,o.trailTimer>=.014){o.trailTimer=0;const r=new Gt("#ffe09e");this.spawnParticle(o.x+(Math.random()-.5)*.08,o.y,o.z+(Math.random()-.5)*.08,(Math.random()-.5)*.6,-1.6-Math.random()*1,(Math.random()-.5)*.6,r,1.25,.38+Math.random()*.2,.92,1.4,!1)}(o.y>=o.targetY||o.vy<=1.2)&&(this.detonateRocket(o),this.rockets.splice(a,1))}let s=0;const n=t*60;for(let a=0;a<me;a++){const o=this.maxAge[a];if(o<=0||this.age[a]>=o){this.alphas[a]!==0&&(this.alphas[a]=0,this.sizes[a]=0);continue}s++,this.age[a]+=t;const r=this.age[a],h=r/o,c=a*3;if(this.isTextParticle[a]===1)if(r<.55){const u=Math.min(1,t*11.5);this.positions[c]+=(this.targetX[a]-this.positions[c])*u,this.positions[c+1]+=(this.targetY[a]-this.positions[c+1])*u,this.positions[c+2]+=(this.targetZ[a]-this.positions[c+2])*u}else r<2.15?(this.positions[c]+=Math.sin(e*2.5+a)*.06*t,this.positions[c+1]+=Math.cos(e*2+a)*.05*t):(this.vy[a]-=this.gravity[a]*t,this.positions[c]+=this.vx[a]*t,this.positions[c+1]+=this.vy[a]*t,this.positions[c+2]+=this.vz[a]*t);else{const u=Math.pow(this.drag[a],n);this.vx[a]*=u,this.vy[a]=this.vy[a]*u-this.gravity[a]*t,this.vz[a]*=u,this.positions[c]+=this.vx[a]*t,this.positions[c+1]+=this.vy[a]*t,this.positions[c+2]+=this.vz[a]*t}let l=1-Math.pow(h,1.85);this.sparkleMask[a]===1&&h>.35&&(l*=.55+.45*Math.sin(e*24+a*1.7)),this.alphas[a]=Math.max(0,l),this.sizes[a]=this.baseSize[a]*(.55+.45*(1-h))}this.activeCount=s,(s>0||this.rockets.length>0||this.phase!=="idle")&&(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aColor").needsUpdate=!0,this.geometry.getAttribute("aSize").needsUpdate=!0,this.geometry.getAttribute("aAlpha").needsUpdate=!0)}getActiveParticleCount(){return this.activeCount}dispose(){this.geometry.dispose(),this.material.dispose()}}const Jg=`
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
`,t_=`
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
`;function ho(i){return{positions:new Float32Array(i*3),colorWeights:new Float32Array(i*3),sizes:new Float32Array(i),flows:new Float32Array(i*4),meta:new Float32Array(i*3)}}function e_(i){const t=ho(i),e=Le(20270301),{positions:s,colorWeights:n,sizes:a,flows:o,meta:r}=t,h=Math.floor(i*.4),c=6,l=Math.floor((i-h)/c);let u=0;const d=24;for(;u<h&&u<i;u++){const p=u*3,g=u*4,M=u%d,m=M/d*Math.PI*2,f=e(),b=.25+M%3*.16+Math.pow(f,1.85)*(4.6+M%4*.85),S=m+Math.pow(f,1.6)*.42+(e()-.5)*.05,X=1.45-Math.pow(f,.65)*2.85+(e()-.5)*.08;s[p]=Math.cos(S)*b,s[p+1]=X,s[p+2]=Math.sin(S)*b,n[p]=Math.max(.08,.92-f*.72),n[p+1]=.3+f*.68,n[p+2]=.16+Math.pow(f,1.6)*.58,a[u]=.74+e()*.56,o[g]=0,o[g+1]=0,o[g+2]=0,o[g+3]=0,r[p]=e(),r[p+1]=0,r[p+2]=1}for(let p=0;p<l&&u<i;p++){const g=e()*Math.PI*2,M=Math.cos(g)*(.45+e()*1.4),m=Math.sin(g)*(.45+e()*1.4),f=.35-e()*.65,A=g+(e()-.5)*.45,b=Math.cos(A),S=Math.sin(A),X=e(),I=.12+e()*.14,R=7.5+e()*8.5,U=.88+e()*.64;for(let T=0;T<c&&u<i;T++,u++){const _=u*3,O=u*4;s[_]=M,s[_+1]=f,s[_+2]=m;const j=1-T/c;n[_]=.68-j*.42,n[_+1]=.62+j*.34,n[_+2]=.18+j*.55,a[u]=U,o[O]=b,o[O+1]=S,o[O+2]=I,o[O+3]=T*.017,r[_]=X,r[_+1]=R,r[_+2]=1}}for(;u<i;u++){const p=u*3,g=e()*Math.PI*2,M=1+e()*10;s[p]=Math.cos(g)*M,s[p+1]=-1.35,s[p+2]=Math.sin(g)*M,n[p]=.35,n[p+1]=.78,n[p+2]=.3,a[u]=.7,r[p]=e(),r[p+2]=1}return t}function xl(i){const t=ho(i),e=Le(20270022),{positions:s,colorWeights:n,sizes:a,flows:o,meta:r}=t,h=lo("春",{fontFamily:'"Ma Shan Zheng", "STKaiti", "Kaiti SC", "BiauKai", "Noto Serif SC", serif',fontWeight:"700",canvasWidth:640,canvasHeight:640,sampleStep:2,alphaThreshold:75}),c=h.filter(A=>A.isEdge),l=h.filter(A=>!A.isEdge),u=-1.35,d=14,p=Math.floor(i*.48),g=6,M=Math.floor((i-p)/g);let m=0;for(;m<p&&m<i;m++){const A=m*3;if(h.length>0){const b=c.length>0&&e()<.36,S=b?c:l.length>0?l:h,X=S[Math.floor(e()*S.length)],I=b?.06:.13;s[A]=X.x*d+(e()-.5)*I,s[A+1]=u+(e()-.5)*(b?.09:.18),s[A+2]=-X.y*d+(e()-.5)*I,n[A]=b?.18:.55,n[A+1]=b?.85:.68,n[A+2]=b?.72:.25,a[m]=b?.96+e()*.52:.72+e()*.46,r[A]=e(),r[A+2]=0}}const f=c.length>0?c:h;for(let A=0;A<M&&m<i;A++){const b=f.length>0?f[Math.floor(e()*f.length)]:{x:(e()-.5)*.5,y:(e()-.5)*.5},S=b.x*d+(e()-.5)*.16,X=-b.y*d+(e()-.5)*.16,I=Math.hypot(S,X)||1,R=Math.atan2(X/I,S/I)+(e()-.5)*.55,U=Math.cos(R),T=Math.sin(R),_=e(),O=.12+e()*.14,j=7.5+e()*7.5,tt=.9+e()*.65;for(let H=0;H<g&&m<i;H++,m++){const y=m*3,L=m*4;s[y]=S,s[y+1]=u,s[y+2]=X;const z=1-H/g;n[y]=.52-z*.3,n[y+1]=.74+z*.2,n[y+2]=.18+z*.48,a[m]=tt,o[L]=U,o[L+1]=T,o[L+2]=O,o[L+3]=H*.017,r[y]=_,r[y+1]=j,r[y+2]=0}}for(;m<i;m++){const A=m*3,b=e()*Math.PI*2,S=3+e()*6;s[A]=Math.cos(b)*S,s[A+1]=u,s[A+2]=Math.sin(b)*S,n[A]=.4,n[A+1]=.7,n[A+2]=.25,a[m]=.7,r[A]=e()}return t}function n_(i){const t=ho(i),e=Le(20270818),{positions:s,colorWeights:n,sizes:a,flows:o,meta:r}=t,h=[[0,.2,0,2.8,.85],[-2.5,.35,.4,2.2,.78],[2.6,.3,-.3,2.3,.8],[-4.2,-.1,-.6,2,.72],[4.4,-.15,.5,2.1,.74],[-1.2,-.35,1.8,2.4,.7],[1.6,-.3,-1.7,2.4,.7]],c=Math.floor(i*.42),l=6,u=Math.floor((i-c)/l);let d=0;for(;d<c&&d<i;d++){const p=d*3,g=h[d%h.length],M=e()*Math.PI*2,m=e()*2-1,f=Math.sqrt(Math.max(0,1-m*m)),A=Math.pow(e(),.55),b=Math.cos(M)*f*g[3]*A,S=m*g[4]*A,X=Math.sin(M)*f*g[3]*.78*A,I=Math.sin(M*3)*.16;s[p]=g[0]+b,s[p+1]=g[1]+S+I,s[p+2]=g[2]+X;const R=Math.max(0,m);n[p]=.28*(1-R),n[p+1]=.65+.2*R,n[p+2]=.48+.45*R,a[d]=.78+e()*.64,r[p]=e(),r[p+2]=2}for(let p=0;p<u&&d<i;p++){const g=h[p%h.length],M=e()*Math.PI*2,m=(.4+e()*.65)*g[3],f=g[0]+Math.cos(M)*m,A=g[2]+Math.sin(M)*m*.8,b=g[1]-.15-e()*.35,S=Math.hypot(f,A)||1,X=Math.atan2(A/S,f/S)+(e()-.5)*.65,I=Math.cos(X),R=Math.sin(X),U=e(),T=.1+e()*.12,_=7+e()*8.5,O=.88+e()*.68;for(let j=0;j<l&&d<i;j++,d++){const tt=d*3,H=d*4;s[tt]=f,s[tt+1]=b,s[tt+2]=A;const y=1-j/l;n[tt]=.34-y*.18,n[tt+1]=.68+y*.18,n[tt+2]=.44+y*.46,a[d]=O,o[H]=I,o[H+1]=R,o[H+2]=T,o[H+3]=j*.019,r[tt]=U,r[tt+1]=_,r[tt+2]=2}}for(;d<i;d++){const p=d*3,g=e()*Math.PI*2,M=2+e()*8;s[p]=Math.cos(g)*M,s[p+1]=-1.2,s[p+2]=Math.sin(g)*M,n[p]=.25,n[p+1]=.7,n[p+2]=.55,a[d]=.8,r[p]=e(),r[p+2]=2}return t}function Sl(i,t){const e=si[t],s=ho(i),n=e.generate(i,e.nebulaScale,e.nebulaYOffset);s.positions.set(n.positions),s.colorWeights.set(n.colorWeights),s.sizes.set(n.sizes);for(let a=0;a<i;a++){const o=a*3;s.meta[o]=n.phases[a],s.meta[o+1]=0,s.meta[o+2]=3}return s}class i_{constructor(t,e,s=Ja){W(this,"group",new Ji);W(this,"points");W(this,"count");W(this,"geometry");W(this,"material");W(this,"occluderMesh");W(this,"shapes");W(this,"carShapeCache",new Map);W(this,"currentCarId");W(this,"currentShape","lantern");W(this,"morphProgress",1);W(this,"morphDuration",1.45);W(this,"isMorphing",!1);W(this,"clickPulseAge",99);W(this,"clickPulseStrength",0);this.count=t,this.currentCarId=s;const n=Sl(t,s);this.carShapeCache.set(s,n),this.shapes={lantern:e_(t),year2027:xl(t),goat:n_(t),nebula:n};const a=this.shapes.lantern;this.geometry=new ue,this.geometry.setAttribute("position",new zt(new Float32Array(a.positions),3)),this.geometry.setAttribute("aTargetPosition",new zt(new Float32Array(a.positions),3)),this.geometry.setAttribute("aColorWeight",new zt(new Float32Array(a.colorWeights),3)),this.geometry.setAttribute("aTargetColorWeight",new zt(new Float32Array(a.colorWeights),3)),this.geometry.setAttribute("aSize",new zt(new Float32Array(a.sizes),1)),this.geometry.setAttribute("aTargetSize",new zt(new Float32Array(a.sizes),1)),this.geometry.setAttribute("aFlow",new zt(new Float32Array(a.flows),4)),this.geometry.setAttribute("aTargetFlow",new zt(new Float32Array(a.flows),4)),this.geometry.setAttribute("aMeta",new zt(new Float32Array(a.meta),3)),this.geometry.setAttribute("aTargetMeta",new zt(new Float32Array(a.meta),3)),this.material=new fe({vertexShader:Jg,fragmentShader:t_,transparent:!0,depthTest:!0,depthWrite:!1,blending:Vn,uniforms:{uTime:{value:0},uMorph:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uDensityGain:{value:Math.min(1.22,Math.sqrt(24e3/Math.max(t,1e4)))},uClickPulseOrigin:{value:new st(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep}}}),this.points=new bi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2;const o=si[s];this.occluderMesh=o.createOccluder(o.nebulaScale,o.nebulaYOffset),this.occluderMesh.visible=!1,this.group.add(this.occluderMesh),this.group.add(this.points)}setCarModel(t){if(this.currentCarId===t)return;this.currentCarId=t;let e=this.carShapeCache.get(t);e||(e=Sl(this.count,t),this.carShapeCache.set(t,e)),this.shapes.nebula=e,this.group.remove(this.occluderMesh),this.occluderMesh.geometry.dispose(),this.occluderMesh.material.dispose();const s=si[t];this.occluderMesh=s.createOccluder(s.nebulaScale,s.nebulaYOffset),this.occluderMesh.visible=!1,this.group.add(this.occluderMesh),this.currentShape==="nebula"&&this.setShape("nebula",1.05)}commitCurrentStateAsSource(){const t=this.morphProgress,e=[["position","aTargetPosition"],["aColorWeight","aTargetColorWeight"],["aSize","aTargetSize"],["aFlow","aTargetFlow"],["aMeta","aTargetMeta"]];for(const[s,n]of e){const a=this.geometry.getAttribute(s),o=this.geometry.getAttribute(n),r=a.array,h=o.array;if(t>=.999)r.set(h);else{const c=1-t;for(let l=0;l<r.length;l++)r[l]=r[l]*c+h[l]*t}a.needsUpdate=!0}}setShape(t,e=1.45){this.currentShape=t;const s=this.shapes[t];this.commitCurrentStateAsSource();const n=(a,o)=>{const r=this.geometry.getAttribute(a);r.array.set(o),r.needsUpdate=!0};n("aTargetPosition",s.positions),n("aTargetColorWeight",s.colorWeights),n("aTargetSize",s.sizes),n("aTargetFlow",s.flows),n("aTargetMeta",s.meta),this.morphProgress=0,this.morphDuration=e,this.isMorphing=!0,this.material.uniforms.uMorph.value=0,t!=="nebula"&&(this.occluderMesh.visible=!1)}refreshSpringChar(){this.shapes.year2027=xl(this.count),this.currentShape==="year2027"&&this.setShape("year2027",.45)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e,s){this.material.uniforms.uTime.value=e,this.isMorphing&&(this.morphProgress=Math.min(1,this.morphProgress+t/this.morphDuration),this.material.uniforms.uMorph.value=this.morphProgress,this.morphProgress>=1&&(this.isMorphing=!1)),this.occluderMesh.visible=this.currentShape==="nebula"&&this.morphProgress>.62,this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.group.rotation.y=s}dispose(){this.geometry.dispose(),this.material.dispose(),this.occluderMesh.geometry.dispose(),this.occluderMesh.material.dispose()}}function s_(i){const t=Sn(i),e=Le(20270206),{positions:s,colorWeights:n,sizes:a,phases:o}=t,r=(I,R,U,T,_,O,j,tt,H)=>{const y=I*3;s[y]=R,s[y+1]=U,s[y+2]=T,n[y]=_,n[y+1]=O,n[y+2]=j,a[I]=tt,o[I]=H!==void 0?H:Math.min(1,Math.max(0,(U+1.2)/12.6))};let h=0;const c=Math.floor(i*.31),l=Math.floor(i*.19),u=Math.floor(i*.11),d=Math.floor(i*.11),p=Math.floor(i*.14),g=i-c-l-u-d-p,M=5.35,m=2.82,f=3.76,A=(I,R)=>{const U=Math.pow(Math.max(0,1-I*I*.84),.52),T=1+.045*Math.cos(12*R);return f*U*T};for(let I=0;I<c&&h<i;I++,h++){const U=(e()*2-1)*.985,T=e()<.34,_=e()*Math.PI*2,O=T?Math.round(U*14)/14+(e()-.5)*.018:U,tt=A(O,_)+(e()-.5)*.1,H=M+O*m,y=Math.cos(_)*tt,L=Math.sin(_)*tt,z=Math.pow(Math.abs(O),1.6)*.38;e()<.08?r(h,y,H,L,.1,.62,.98,1.4+e()*.72):r(h,y,H,L,.92-z*.35,.26+z,.12+z*.25,.64+e()*.62)}for(let I=0;I<l&&h<i;I++,h++){const U=I%12/12*Math.PI*2,T=(e()*2-1)*.99,_=(e()<.5?-1:1)*.018,O=U+_+(e()-.5)*.012,j=A(T,O)+.065+(e()-.5)*.03,tt=M+T*m,H=Math.cos(O)*j,y=Math.sin(O)*j,L=e()<.16;r(h,H,tt,y,.04,.86,L?1:.74,L?1.48+e()*.62:.92+e()*.48)}for(let I=0;I<u&&h<i;I++,h++){const R=I%2===0,U=e()*Math.PI*2,T=Math.abs(Math.sin(U*6)),_=Math.pow(T,.75),O=e()<.62;let j;if(R){const y=.76-_*.2;j=O?y+(e()-.5)*.028:y+e()*(.96-y)}else{const y=-.76+_*.2;j=O?y+(e()-.5)*.028:-.96+e()*(y+.96)}const tt=A(j,U)+.085,H=M+j*m;r(h,Math.cos(U)*tt,H,Math.sin(U)*tt,.05,.92,O?.96:.62,O?1.05+e()*.5:.78+e()*.42)}const b=Math.floor(d*.72),S=Math.floor(d*.18);for(let I=0;I<b&&h<i;I++,h++){const R=e(),U=e()*Math.PI*2,T=R<.14||R>.86,_=T?.08:0,O=1.56-R*.16+_,tt=R>.9&&e()<.45?O*Math.sqrt(e()):O+(e()-.5)*.04,H=8.14+R*.62,y=!T&&Math.sin(U*18)*Math.sin(R*Math.PI*3)>.15;r(h,Math.cos(U)*tt,H,Math.sin(U)*tt,.05,.94,T||y?.96:.52,T?1.15+e()*.5:.85+e()*.42)}for(let I=b;I<d-S&&h<i;I++,h++){const R=e(),U=8.76+R*5.6,T=.032*(1-R*.4),_=e()*Math.PI*2;r(h,Math.cos(_)*T,U,Math.sin(_)*T,.04,.88,.95,.86+(1-R)*.45,.98)}for(let I=d-S;I<d&&h<i;I++,h++){const R=e(),U=e()*Math.PI*2,T=R<.16||R>.84,_=1.48-R*.18+(T?.07:0)+(e()-.5)*.04,O=2.54-R*.58;r(h,Math.cos(U)*_,O,Math.sin(U)*_,.05,.94,T?.96:.58,T?1.1+e()*.46:.82+e()*.4)}const X=24;for(let I=0;I<p&&h<i;I++,h++){const R=I%X,U=e(),T=R/X*Math.PI*2,_=.28+R%3*.34,O=2.65+R%4*.38,j=1.98-U*O,tt=_+Math.pow(U,1.65)*(.95+R%3*.28),H=Math.pow(U,1.5)*.55,y=Math.sin(U*4.2+R*.9)*.14*U,L=Math.cos(T+H)*tt+y+(e()-.5)*.035,z=Math.sin(T+H)*tt+Math.cos(U*3.6+R)*.12*U+(e()-.5)*.035,D=Math.pow(U,1.3);r(h,L,j,z,.14*(1-D),.86,.56+D*.44,.72+(1-U*.35)*.54)}for(let I=0;I<g&&h<i;I++,h++){const R=I%10<6,U=e(),_=U*Math.PI*2*2.15+(R?.25:.25+Math.PI),O=Math.sin(Math.pow(U,.85)*Math.PI),j=Math.sin(_*1)*.58,tt=2.15+O*3.65+(R?.12:-.18),H=(I%3-1)*(R?.13:.09),y=tt+H+(e()-.5)*.07,L=.45+U*9.65+j+H*.5+(e()-.5)*.08,z=Math.cos(_)*y,D=Math.sin(_)*y;if(R){const $=e()<.38;r(h,z,L,D,.03,.72,$?1:.92,$?1.58+e()*.72:.94+e()*.56)}else{const $=e()<.24;r(h,z,L,D,.92,.38,$?.92:.28,$?1.38+e()*.62:.76+e()*.5)}}return t}function a_(i){const t=Sn(i),e=Le(20271231),{positions:s,colorWeights:n,sizes:a,phases:o}=t,r=5,h=5.2;for(let c=0;c<i;c++){const l=c*3,u=c%r,d=1.68+Math.pow(e(),.78)*16.2,p=d*.44,g=u/r*Math.PI*2,M=(e()-.5)*(.45+d*.065),m=g+p+M,f=(e()-.5)*(1.15+Math.pow(d/16.5,1.2)*5.6),A=Math.cos(m)*d,b=Math.sin(m)*d,S=.26,X=f*Math.cos(S)+b*Math.sin(S)*.55,I=b*Math.cos(S)-f*Math.sin(S)*.3;s[l]=A,s[l+1]=h+X,s[l+2]=I;const R=Math.min(1,d/17.8);e()<.1?(n[l]=.15,n[l+1]=.65,n[l+2]=.96,a[c]=1.45+e()*.9):(n[l]=.88-R*.25,n[l+1]=.65*(1-R*.55),n[l+2]=.12+(1-R)*.25,a[c]=.65+e()*.85),o[c]=R}return t}function o_(i){const t=Sn(i),e=Le(20270101),{positions:s,colorWeights:n,sizes:a,phases:o}=t,r=lo("2027",{fontFamily:'"Noto Serif SC", "Songti SC", "Georgia", serif',fontWeight:"700",canvasWidth:1120,canvasHeight:420,sampleStep:2,alphaThreshold:80}),h=r.filter(A=>A.isEdge),c=r.filter(A=>!A.isEdge),l=Math.floor(i*.74),u=Math.floor(i*.16),d=i-l-u,p=12.2,g=12.2,M=5.1,m=1.25;let f=0;for(let A=0;A<l&&f<i;A++,f++){const b=h.length>0&&e()<.38,S=b?h:c.length>0?c:r,X=S[Math.floor(e()*S.length)]??{x:0,y:0},I=b?.045:.095,R=X.x*p+(e()-.5)*I,U=M+X.y*g+(e()-.5)*I;let T;b?T=(e()<.5?1:-1)*(m*.48)+(e()-.5)*.16:T=(e()-.5)*m;const _=f*3;if(s[_]=R,s[_+1]=U,s[_+2]=T,b)n[_]=.12,n[_+1]=.88,n[_+2]=.72+e()*.28,a[f]=1.15+e()*.85;else{const O=Math.min(1,Math.max(0,(X.y+.22)*2.4));n[_]=.82-O*.32,n[_+1]=.38+O*.55,n[_+2]=.18+e()*.22,a[f]=.78+e()*.68}o[f]=Math.min(1,Math.max(0,(X.x+.55)/1.1))}for(let A=0;A<u&&f<i;A++,f++){const b=A%2,S=e()*Math.PI*2,X=b===0?7.6:6.8,I=b===0?3.2:2.9,R=(e()-.5)*.32,U=Math.cos(S)*(X+R),T=Math.sin(S)*(I+R),_=(e()-.5)*.2,O=b===0?.34:-.3,j=b===0?.24:-.26,tt=U*Math.cos(j)-_*Math.sin(j),H=U*Math.sin(j)+_*Math.cos(j),y=H*Math.cos(O)-T*Math.sin(O),L=H*Math.sin(O)+T*Math.cos(O),z=f*3;s[z]=tt,s[z+1]=M+y,s[z+2]=L;const D=e()<.22;n[z]=.25,n[z+1]=.85,n[z+2]=D?.98:.38,a[f]=D?1.55+e()*.75:.75+e()*.55,o[f]=S/(Math.PI*2)}for(let A=0;A<d&&f<i;A++,f++){const b=e()<.45,S=f*3;if(b){const X=e()*Math.PI,I=4.8+(e()-.5)*.9;s[S]=Math.cos(X)*I,s[S+1]=M+2.3+Math.sin(X)*1.9+(e()-.5)*.45,s[S+2]=(e()-.5)*2.2,n[S]=.2,n[S+1]=.72,n[S+2]=.7,a[f]=.8+e()*.9}else{const X=(e()-.5)*13.5,I=Math.sin(X*.95)*.42+Math.cos(X*1.8)*.18;s[S]=X,s[S+1]=1.65+I+(e()-.5)*.55,s[S+2]=(e()-.5)*2.4,n[S]=.85,n[S+1]=.45,n[S+2]=.25,a[f]=.72+e()*.65}o[f]=e()}return t}function r_(i){const t=Sn(i),e=Le(20270828),{positions:s,colorWeights:n,sizes:a,phases:o}=t;let r=0;const h=(x,Z,K,it,rt,mt,ft,gt)=>{if(r>=i)return;const Tt=r*3;s[Tt]=x,s[Tt+1]=Z,s[Tt+2]=K,n[Tt]=it,n[Tt+1]=rt,n[Tt+2]=mt,a[r]=ft,o[r]=Math.min(1,Math.max(0,(x+3.8)/7.8)),r++},c=-1.42,l=6.38,u=.56,d=-.22,p=.085,g=Math.cos(d),M=Math.sin(d),m=Math.cos(p),f=Math.sin(p),A=(x,Z,K)=>{const it=x*m-Z*f,rt=x*f+Z*m,mt=it*g+K*M+c,ft=-it*M+K*g+u;return[mt,rt+l,ft]},b=.52,S=4.46,X=-.04,I=.14,R=Math.cos(I),U=Math.sin(I),T=(x,Z,K)=>{const it=x*R+K*U+b,rt=-x*U+K*R+X;return[it,Z+S,rt]},_=1.24,O=1.06,j=1.12,tt=-.14,H=.24,y=.52,L=-.1,z=.24,D=Math.floor(i*.11),$=Math.floor(i*.055),P=Math.floor(i*.16),E=Math.floor(i*.075),N=Math.floor(i*.075),V=Math.floor(i*.22),v=Math.floor(i*.055),w=Math.floor(i*.11),B=i-(D+$+P+E+N+V+v+w);for(let x=0;x<D&&r<i;x++){const Z=e()*2-1,K=(e()-.5)*Math.PI*1.3,it=Math.sqrt(Math.max(0,1-Z*Z)),rt=it*Math.sin(K),mt=Z,ft=it*Math.cos(K),gt=Math.max(0,-mt)*.14,Tt=.96+e()*.05,ut=rt*_*(1+gt)*Tt,_t=tt+mt*O*Tt,Rt=H+ft*j*Tt;if(ft>.35&&Math.min(Math.hypot(ut+y,_t-L),Math.hypot(ut-y,_t-L))<z*1.08){x--;continue}const[Dt,xt,Ot]=A(ut,_t,Rt),Bt=Math.min(Math.hypot(ut+.78,_t+.34),Math.hypot(ut-.78,_t+.34)),Xt=ft>.45?Math.max(0,1-Bt/.34):0;Xt>.1?h(Dt,xt,Ot,.22*Xt+.04,.62*Xt+.22,.92-Xt*.22,.68+e()*.36):h(Dt,xt,Ot,.03,.2,.96,.64+e()*.36)}const F=(x,Z)=>{const K=(Z-tt)/O,it=Math.max(0,-K)*.14,rt=x/(_*(1+it)),mt=Math.max(.08,1-rt*rt-K*K);return H+Math.sqrt(mt)*j+.05},Y=Math.floor($*.38),q=Math.floor($*.32),Q=$-Y-q;for(let x=0;x<Y&&r<i;x++){const Z=x%2===0?-1:1,K=e()*Math.PI*2,it=z*(.96+(e()-.5)*.08),rt=Z*y+Math.cos(K)*it,mt=L+Math.sin(K)*it*1.04,ft=F(rt,mt)+.01,[gt,Tt,ut]=A(rt,mt,ft);h(gt,Tt,ut,.14,.86,.56,.56+e()*.24)}for(let x=0;x<q&&r<i;x++){const Z=x%2===0?-1:1,K=e()<.78,it=K?-.075:.08,rt=K?.08:-.085,mt=(K?.078:.036)*Math.sqrt(e()),ft=e()*Math.PI*2,gt=Z*y+it+Math.cos(ft)*mt,Tt=L+rt+Math.sin(ft)*mt,ut=F(gt,Tt)+.04,[_t,Rt,Dt]=A(gt,Tt,ut);h(_t,Rt,Dt,0,.22,1,K?1.05+e()*.45:.65+e()*.25)}for(let x=0;x<Q&&r<i;x++){const Z=e();let K=0,it=0;if(Z<.34){const Tt=e();K=(e()*2-1)*.09*Tt,it=-.36+Tt*.08}else if(Z<.45)K=(e()-.5)*.02,it=-.36-e()*.08;else{const Tt=e()<.5?-1:1,ut=e();K=Tt*ut*.23,it=-.44-Math.sin(ut*Math.PI*.88)*.095+Math.pow(ut,2.2)*.065,it+=(e()-.5)*.02}const rt=F(K,it)+.03,[mt,ft,gt]=A(K,it,rt);h(mt,ft,gt,.26,.86,.65,.62+e()*.26)}const ot=[[0,.96,.84,.58],[-.56,.88,.72,.5],[.58,.86,.72,.5],[0,1.24,.16,.66],[-.64,1.06,.1,.54],[.64,1.06,.1,.54],[-1.16,.16,.36,.54],[1.16,.16,.36,.54],[-.92,-.68,.28,.5],[.92,-.68,.28,.5],[0,.26,-.78,1.06],[0,-.62,-.48,.86]];for(let x=0;x<P&&r<i;x++){const Z=ot[x%ot.length],K=e()*Math.PI*2,it=e()*2-1,rt=Math.sqrt(Math.max(0,1-it*it)),mt=1+.09*Math.sin(K*3+it*4),ft=Z[3]*(.86+e()*.18)*mt,gt=Z[0]+rt*Math.cos(K)*ft,Tt=Z[1]+it*ft*.9,ut=Z[2]+rt*Math.sin(K)*ft*.9;if(ut>.62&&Math.hypot(gt/1.05,(Tt-tt)/.84)<.92){x--;continue}if(ut<-.45&&Math.min(Math.hypot(gt+y,Tt-L),Math.hypot(gt-y,Tt-L))<z*1.15&&e()<.7){x--;continue}const[_t,Rt,Dt]=A(gt,Tt,ut),xt=Math.sin(K*3+it*4)>.48;h(_t,Rt,Dt,.03,xt?.3:.2,xt?1:.92,.68+e()*.44)}const at=(x,Z)=>{const K=x*(.56+Math.pow(Z,1.15)*.62),it=.98+Math.sin(Z*Math.PI*.68)*.86,rt=.14-Z*.34;return[K,it,rt]};for(let x=0;x<E&&r<i;x++){const Z=x%2===0?-1:1,K=Math.pow(e(),.9),[it,rt,mt]=at(Z,K),[ft,gt,Tt]=at(Z,Math.min(1,K+.02));let ut=ft-it,_t=gt-rt,Rt=Tt-mt;const Dt=Math.hypot(ut,_t,Rt)||1;ut/=Dt,_t/=Dt,Rt/=Dt;let xt=-Rt,Ot=0,Bt=ut;const Xt=Math.hypot(xt,Ot,Bt);Xt<.01?(xt=0,Ot=1,Bt=0):(xt/=Xt,Ot/=Xt,Bt/=Xt);const J=_t*Bt-Rt*Ot,At=Rt*xt-ut*Bt,ht=ut*Ot-_t*xt,pt=Math.sin(K*6.5*Math.PI*2),Ct=.27*Math.pow(1-K*.76,.72)*(1+.09*pt),yt=e()*Math.PI*2,Ht=Ct*(.93+e()*.09),oe=it+(xt*Math.cos(yt)+J*Math.sin(yt))*Ht,xe=rt+(Ot*Math.cos(yt)+At*Math.sin(yt))*Ht,jt=mt+(Bt*Math.cos(yt)+ht*Math.sin(yt))*Ht,[Ge,en,Xs]=A(oe,xe,jt),Ms=pt>.5;h(Ge,en,Xs,.08,.96,Ms?.96:.48,Ms?.96+e()*.42:.72+e()*.36)}for(let x=0;x<N&&r<i;x++){const Z=x%2===0?-1:1,K=e(),it=e()*Math.PI*2,rt=1.24,mt=Math.sin(Math.pow(K,.7)*Math.PI)*.44,ft=Math.sin(Math.pow(K,.7)*Math.PI)*.16,gt=Z<0?.34:.14,Tt=Z*(1.2+K*rt),ut=.44+K*gt-Math.pow(K,2)*.16+Math.cos(it)*mt*.68,_t=.1-K*.18+Math.sin(it)*ft,[Rt,Dt,xt]=A(Tt,ut,_t),Ot=Math.sin(it)>.25&&Math.abs(Math.cos(it))<.75&&K>.16&&K<.86;h(Rt,Dt,xt,Ot?.08:.03,Ot?.95:.22,Ot?.74:.96,Ot?.74+e()*.4:.68+e()*.38)}const dt=Math.floor(V*.48),G=V-dt;for(let x=0;x<dt&&r<i;x++){const Z=e()*2-1,K=e()*Math.PI*2,it=Math.sqrt(Math.max(0,1-Z*Z)),rt=1+.065*Math.sin(K*5+Z*6.5),mt=(.9+e()*.12)*rt,ft=it*Math.cos(K)*2.04*mt,gt=-.14*Math.cos(ft/2.1*Math.PI),Tt=Z*1.18*mt+gt,ut=it*Math.sin(K)*1.08*mt,[_t,Rt,Dt]=T(ft,Tt,ut),xt=Math.sin(K*5+Z*6.5)>.55;h(_t,Rt,Dt,.03,xt?.32:.22,xt?.98:.92,.68+e()*.44)}const Et=[[-1.48,.56,.32,.78],[-1.56,-.02,.38,.74],[-.78,.46,.44,.78],[.05,.42,.48,.84],[.98,.46,.42,.82],[1.62,.18,.26,.84],[-.62,-.46,.42,.76],[.32,-.52,.44,.8],[1.26,-.36,.36,.76],[.12,.28,-.64,.88],[1.18,.16,-.58,.86],[-1.02,.26,-.44,.74]];for(let x=0;x<G&&r<i;x++){const Z=Et[x%Et.length],K=e()*Math.PI*2,it=e()*2-1,rt=Math.sqrt(Math.max(0,1-it*it)),mt=Z[3]*(.86+e()*.18),ft=Z[0]+rt*Math.cos(K)*mt,gt=Z[1]+it*mt*.9,Tt=Z[2]+rt*Math.sin(K)*mt*.88,[ut,_t,Rt]=T(ft,gt,Tt);h(ut,_t,Rt,.03,.24,.94,.68+e()*.44)}const Mt=[[2.16,.82,-.06,.56],[2.44,1.06,-.08,.44],[1.92,.98,.1,.38],[2.28,.62,.06,.38]];for(let x=0;x<v&&r<i;x++){const Z=Mt[x%Mt.length],K=e()*Math.PI*2,it=e()*2-1,rt=Math.sqrt(Math.max(0,1-it*it)),mt=Z[3]*(.85+e()*.2),ft=Z[0]+rt*Math.cos(K)*mt,gt=Z[1]+it*mt,Tt=Z[2]+rt*Math.sin(K)*mt,[ut,_t,Rt]=T(ft,gt,Tt);h(ut,_t,Rt,.03,.24,.96,.72+e()*.42)}const bt=[{p0:[-1.32,-.32,.44],p1:[-1.92,-.82,.56],p2:[-2.36,-1.46,.52],rStart:.42,rEnd:.25},{p0:[-.62,-.52,-.32],p1:[-.88,-1.18,-.24],p2:[-1.18,-1.84,-.18],rStart:.4,rEnd:.25},{p0:[1.08,-.46,.44],p1:[1.26,-1.16,.46],p2:[1.34,-1.86,.4],rStart:.44,rEnd:.26},{p0:[1.62,-.36,-.28],p1:[2.16,-.96,-.32],p2:[2.62,-1.64,-.3],rStart:.44,rEnd:.25}];for(let x=0;x<w&&r<i;x++){const Z=bt[x%bt.length],K=e(),it=1-K,rt=it*it*Z.p0[0]+2*it*K*Z.p1[0]+K*K*Z.p2[0],mt=it*it*Z.p0[1]+2*it*K*Z.p1[1]+K*K*Z.p2[1],ft=it*it*Z.p0[2]+2*it*K*Z.p1[2]+K*K*Z.p2[2],gt=(Z.rStart*it+Z.rEnd*K)*(.86+e()*.16),Tt=e()*Math.PI*2,ut=e()*Math.PI,_t=rt+Math.sin(ut)*Math.cos(Tt)*gt,Rt=mt+Math.cos(ut)*gt*.72,Dt=ft+Math.sin(ut)*Math.sin(Tt)*gt,[xt,Ot,Bt]=T(_t,Rt,Dt),Xt=K>.76;h(xt,Ot,Bt,Xt?.08:.04,Xt?.96:.24,Xt?.82:.94,Xt?.78+e()*.4:.66+e()*.38)}const St=[[-1.45,1.88,.18,1.38,.64],[-2.58,1.72,.24,.92,.48],[-.18,1.66,.12,1.16,.5],[1.42,1.8,.04,1.18,.56],[2.68,1.62,-.08,.92,.36],[3.42,1.56,-.14,.54,.22]],kt=Math.floor(B*.44),Lt=B-kt;for(let x=0;x<Lt&&r<i;x++){const Z=St[x%St.length],K=e()*Math.PI*2,it=e()*2-1,rt=Math.sqrt(Math.max(0,1-it*it)),mt=.84+e()*.2,ft=Z[0]+rt*Math.cos(K)*Z[3]*mt,gt=Z[1]+it*Z[4]*mt,Tt=Z[2]+rt*Math.sin(K)*Z[3]*.54*mt,ut=Math.max(0,it);h(ft,gt,Tt,.04,.34+ut*.22,.86+ut*.14,.72+e()*.44)}const k=[[-2.35,1.76,.62,.44,1],[-1.22,1.92,.78,.62,-1],[.05,1.68,.66,.44,1],[1.46,1.84,.62,.5,-1]];for(let x=0;x<kt&&r<i;x++)if(e()<.74){const K=k[x%k.length],it=e(),rt=it*Math.PI*3.15*K[4],mt=K[3]*(1-it*.74),ft=e()<.76?1:-1,gt=K[0]+Math.cos(rt)*mt,Tt=K[1]+Math.sin(rt)*mt*.68,ut=ft*K[2]+(e()-.5)*.12;h(gt,Tt,ut,.06,.96,.94,.92+e()*.44)}else{const K=e(),it=-3.35+K*7.15,mt=1.38+(Math.sin(K*Math.PI*3.2)*.18+Math.sin(K*Math.PI)*.16)+(e()-.5)*.06,ft=.56*Math.sin(K*Math.PI)+(e()-.5)*.18;h(it,mt,ft,.06,.96,.9,.88+e()*.42)}return t}const c_=`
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
`,l_=`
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
`;class h_{constructor(t,e){W(this,"points");W(this,"count");W(this,"geometry");W(this,"material");W(this,"shapes");W(this,"currentShape","lantern");W(this,"morphProgress",1);W(this,"morphDuration",1.45);W(this,"isMorphing",!1);W(this,"introProgress",0);W(this,"introDuration",3.2);W(this,"pulseValue",0);W(this,"clickPulseAge",99);W(this,"clickPulseStrength",0);W(this,"digitCache",new Map);this.count=t,this.shapes={lantern:s_(t),year2027:o_(t),goat:r_(t),nebula:a_(t)},this.geometry=new ue;const s=this.shapes.lantern,n=new Float32Array(t),a=Le(998877);for(let o=0;o<t;o++)n[o]=a();this.geometry.setAttribute("position",new zt(new Float32Array(s.positions),3)),this.geometry.setAttribute("aTargetPosition",new zt(new Float32Array(s.positions),3)),this.geometry.setAttribute("aColorWeight",new zt(new Float32Array(s.colorWeights),3)),this.geometry.setAttribute("aTargetColorWeight",new zt(new Float32Array(s.colorWeights),3)),this.geometry.setAttribute("aSize",new zt(new Float32Array(s.sizes),1)),this.geometry.setAttribute("aTargetSize",new zt(new Float32Array(s.sizes),1)),this.geometry.setAttribute("aPhase",new zt(new Float32Array(s.phases),1)),this.geometry.setAttribute("aTargetPhase",new zt(new Float32Array(s.phases),1)),this.geometry.setAttribute("aRandom",new zt(n,1)),this.material=new fe({vertexShader:c_,fragmentShader:l_,transparent:!0,depthWrite:!1,blending:Vn,uniforms:{uTime:{value:0},uMorph:{value:1},uIntro:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uPointScale:{value:2.08},uDensityGain:{value:Math.min(1.38,Math.pow(6e4/Math.max(t,1e4),.55))},uPulse:{value:0},uClickPulseOrigin:{value:new st(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep},uFacingStrength:{value:.92},uLanternFlow:{value:1}}}),this.points=new bi(this.geometry,this.material),this.points.frustumCulled=!1}getCurrentShape(){return this.currentShape}commitCurrentStateAsSource(){const t=this.morphProgress,e=this.geometry.getAttribute("position"),s=this.geometry.getAttribute("aTargetPosition"),n=this.geometry.getAttribute("aColorWeight"),a=this.geometry.getAttribute("aTargetColorWeight"),o=this.geometry.getAttribute("aSize"),r=this.geometry.getAttribute("aTargetSize"),h=this.geometry.getAttribute("aPhase"),c=this.geometry.getAttribute("aTargetPhase"),l=e.array,u=s.array,d=n.array,p=a.array,g=o.array,M=r.array,m=h.array,f=c.array;if(t>=.999)l.set(u),d.set(p),g.set(M),m.set(f);else{const A=1-t;for(let b=0;b<l.length;b++)l[b]=l[b]*A+u[b]*t,d[b]=d[b]*A+p[b]*t;for(let b=0;b<g.length;b++)g[b]=g[b]*A+M[b]*t,m[b]=m[b]*A+f[b]*t}e.needsUpdate=!0,n.needsUpdate=!0,o.needsUpdate=!0,h.needsUpdate=!0}applyTargetBuffer(t,e,s=0){this.commitCurrentStateAsSource();const n=this.geometry.getAttribute("aTargetPosition"),a=this.geometry.getAttribute("aTargetColorWeight"),o=this.geometry.getAttribute("aTargetSize"),r=this.geometry.getAttribute("aTargetPhase");n.array.set(t.positions),a.array.set(t.colorWeights),o.array.set(t.sizes),r.array.set(t.phases),n.needsUpdate=!0,a.needsUpdate=!0,o.needsUpdate=!0,r.needsUpdate=!0,this.morphProgress=0,this.morphDuration=e,this.isMorphing=!0,this.material.uniforms.uMorph.value=0,s>0&&(this.pulseValue=Math.max(this.pulseValue,s))}setShape(t,e=1.45){this.currentShape=t,this.applyTargetBuffer(this.shapes[t],e)}morphToCountdownDigit(t){let e=this.digitCache.get(t);e||(e=this.buildCountdownDigitBuffer(t),this.digitCache.set(t,e)),this.applyTargetBuffer(e,.56,.85)}buildCountdownDigitBuffer(t){const e=Sn(this.count),s=Le(t.charCodeAt(0)*1337),n=lo(t,{fontFamily:'"Noto Serif SC", "Georgia", serif',fontWeight:"700",canvasWidth:512,canvasHeight:512,sampleStep:2,alphaThreshold:80}),a=n.filter(l=>l.isEdge),o=n.filter(l=>!l.isEdge),r=Math.floor(this.count*.72),h=9.2,c=5.3;for(let l=0;l<this.count;l++){const u=l*3;if(l<r&&n.length>0){const d=a.length>0&&s()<.42,p=d?a:o.length>0?o:n,g=p[Math.floor(s()*p.length)];e.positions[u]=g.x*h+(s()-.5)*.08,e.positions[u+1]=c+g.y*h+(s()-.5)*.08,e.positions[u+2]=(s()-.5)*(d?.55:1.1),e.colorWeights[u]=d?.1:.65,e.colorWeights[u+1]=d?.92:.72,e.colorWeights[u+2]=d?.98:.45,e.sizes[l]=d?1.35+s()*.8:.88+s()*.65,e.phases[l]=s()}else{const d=s()*Math.PI*2,p=5.8+(s()-.5)*1.4;e.positions[u]=Math.cos(d)*p,e.positions[u+1]=c+Math.sin(d)*p,e.positions[u+2]=(s()-.5)*2.5,e.colorWeights[u]=.35,e.colorWeights[u+1]=.85,e.colorWeights[u+2]=.55,e.sizes[l]=.7+s()*.7,e.phases[l]=d/(Math.PI*2)}}return e}replayIntro(){this.currentShape!=="lantern"&&this.setShape("lantern",.25),this.introProgress=0,this.material.uniforms.uIntro.value=0}isIntroPlaying(){return this.introProgress<.999}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e){this.material.uniforms.uTime.value=e,this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.introProgress<1&&(this.introProgress=Math.min(1,this.introProgress+t/this.introDuration),this.material.uniforms.uIntro.value=this.introProgress),this.isMorphing&&(this.morphProgress=Math.min(1,this.morphProgress+t/this.morphDuration),this.material.uniforms.uMorph.value=this.morphProgress,this.morphProgress>=1&&(this.isMorphing=!1)),this.pulseValue>.001&&(this.pulseValue=Math.max(0,this.pulseValue-t*1.85),this.material.uniforms.uPulse.value=this.pulseValue);const s=this.currentShape==="lantern"?.92:this.currentShape==="goat"?.78:this.currentShape==="nebula"?.42:.14,n=this.material.uniforms.uFacingStrength.value;this.material.uniforms.uFacingStrength.value=n+(s-n)*Math.min(1,t*3.5);const a=this.currentShape==="lantern"?1:0,o=this.material.uniforms.uLanternFlow.value;this.material.uniforms.uLanternFlow.value=o+(a-o)*Math.min(1,t*3.2)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Ki(i){return 440*Math.pow(2,(i-69)/12)}const u_="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA",yl=["pointerdown","mousedown","touchstart","touchend","click","keydown"],d_={0:0,"5,":67,"6,":69,"7,":71,1:72,2:74,3:76,4:77,5:79,6:81,7:83,"1'":84,"2'":86,"3'":88,"4'":89,"5'":91,"6'":93,"7'":95,"1''":96},f_={C:{bass:48,notes:[60,64,67],guitarVoicing:[48,52,55,60,64,67]},"C/G":{bass:43,notes:[60,64,67],guitarVoicing:[43,48,52,55,60,64]},Dm:{bass:50,notes:[62,65,69],guitarVoicing:[50,57,62,65,69,62]},Em:{bass:52,notes:[59,64,67],guitarVoicing:[40,47,52,55,59,64]},F:{bass:41,notes:[57,60,65],guitarVoicing:[41,48,53,57,60,65]},G:{bass:43,notes:[59,62,67],guitarVoicing:[43,47,50,55,59,62]},G7:{bass:43,notes:[59,62,65,67],guitarVoicing:[43,47,50,53,59,65]},Am:{bass:45,notes:[57,60,64],guitarVoicing:[45,52,57,60,64,60]}},p_={waltz3:[{stringIdx:0,vel:1},{stringIdx:2,vel:.72},{stringIdx:3,vel:.84},{stringIdx:4,vel:.92},{stringIdx:3,vel:.78},{stringIdx:2,vel:.7}],ballad4:[{stringIdx:0,vel:1},{stringIdx:2,vel:.74},{stringIdx:3,vel:.86},{stringIdx:2,vel:.7},{stringIdx:4,vel:.94},{stringIdx:2,vel:.74},{stringIdx:3,vel:.84},{stringIdx:2,vel:.68}],festive4:[{stringIdx:0,vel:1},{stringIdx:3,vel:.78},{stringIdx:4,vel:.92},{stringIdx:2,vel:.74},{stringIdx:1,vel:.86},{stringIdx:3,vel:.82},{stringIdx:4,vel:.9},{stringIdx:2,vel:.72}],pop4:[{stringIdx:0,vel:1},{stringIdx:1,vel:.78},{stringIdx:2,vel:.84},{stringIdx:3,vel:.92},{stringIdx:4,vel:.96},{stringIdx:3,vel:.82},{stringIdx:2,vel:.78},{stringIdx:1,vel:.72}]};function m_(i,t){const e=i.sampleRate||44100,n=Math.floor(e*2.05),a=Ki(t),o=e/a,r=Math.max(2,Math.floor(o)),h=o-r,c=i.createBuffer(1,n,e),l=c.getChannelData(0);let u=t*2654435761+17>>>0;const d=()=>(u=u*1664525+1013904223>>>0,u/4294967296*2-1),p=new Float32Array(r+2);let g=0;for(let _=0;_<r;_++){const O=d();g=g*.42+O*.58,p[_]=g}const M=Math.max(1,Math.floor(r*.24)),m=new Float32Array(r);let f=0;for(let _=0;_<r;_++){const O=p[_]-p[(_+M)%r]*.72;m[_]=O,f+=O}const A=f/r;let b=1e-4;for(let _=0;_<r;_++)m[_]-=A,b=Math.max(b,Math.abs(m[_]));for(let _=0;_<r;_++)p[_]=m[_]/b;p[r]=p[0];const X=.9962-Math.max(0,Math.min(1,(t-40)/30))*.0022,I=.56;let R=0,U=p[r-1],T=0;for(let _=0;_<n;_++){const O=(R+1)%r,j=p[R],tt=p[O],H=j+(tt-j)*h,y=(H*I+U*(1-I))*X;U=H,p[R]=y,R=O;const L=_<90?_/90:1;T=T*.92+y*.08,l[_]=(y*.86+T*.32)*L}return c}function Fs(i){return i.map(t=>({midi:d_[t[0]]??0,beats:t[1],chord:t[2],chordBeats:t[3]}))}const Ds=[{id:"xin-nian-hao",name:"🧧 新年好",bpm:97,transpose:0,guitarArp:"waltz3",notes:Fs([["1",.5,"C",3],["1",.5],["1",1],["5,",1],["3",.5,"C/G",3],["3",.5],["3",1],["1",1],["1",.5,"C",3],["3",.5],["5",1],["5",1],["4",.5,"G7",3],["3",.5],["2",1.75],["0",.25],["2",.5,"G7",3],["3",.5],["4",1],["4",1],["3",.5,"C",3],["2",.5],["3",1],["1",1],["1",.5,"C",1],["3",.5],["2",1,"G",2],["5,",1],["7,",.5,"G7",1],["2",.5],["1",2,"C",2.5],["0",1]])},{id:"zhu-fu-ni",name:"✨ 祝福你",bpm:104,transpose:-3,guitarArp:"ballad4",notes:Fs([["1'",1.5,"C",4],["6",.5],["5",.5],["0",1.5],["3",.5,"C",4],["5",.5],["6",.5],["1'",.5],["5",1.5],["0",.5],["5",.5,"F",4],["5",1],["6",.5],["1",1],["3",1],["2",3,"G",4],["0",1],["5",1.5,"G",4],["3",.5],["2",.5],["0",1.5],["6,",.5,"Am",2],["1",.5],["2",.5],["3",.5],["2",1.5,"G",2],["0",.5],["2",.5,"Dm",2],["2",1],["3",.5],["5",1,"G7",2],["6",1],["1",3,"C",4],["0",1],["1'",1.5,"C",4],["6",.5],["5",.5],["0",1.5],["3",.5,"C",4],["5",.5],["6",.5],["1'",.5],["5",1.5],["0",.5],["5",.5,"F",4],["5",1],["6",.5],["1",1],["3",1],["2",3,"G",4],["0",1],["5",1.5,"G",4],["3",.5],["2",.5],["0",1.5],["6,",.5,"Am",2],["1",.5],["2",.5],["3",.5],["2",1.5,"G",2],["0",.5],["2",.5,"Dm",2],["2",1],["3",.5],["5",1,"G7",2],["6",1],["1'",3,"C",4],["0",1]])},{id:"cai-shen-dao",name:"💰 财神到",bpm:117,transpose:-5,guitarArp:"festive4",notes:Fs([["3",.5,"C",2],["5",.5],["1'",1],["3",.5,"C/G",2],["5",.5],["1'",1],["3'",.5,"C",1.5],["2'",.5],["1'",.5],["6",.5,"F",2.2],["4",1.5],["0",.5],["2",.5,"G7",2],["4",.5],["7",1],["2",.5,"G",2],["4",.5],["7",1],["2'",.5,"G7",1.5],["1'",.5],["6",.5],["5",.5,"C",2.2],["3",1.5],["0",.5],["3",.5,"C",2],["5",.5],["1'",1],["3",.5,"C/G",2],["5",.5],["1'",1],["3'",.5,"C",1.5],["2'",.5],["1'",.5],["1'",.5,"F",2.2],["6",1.5],["0",.5],["2'",.5,"G7",3.5],["1'",.5],["7",.5],["7",.5],["6",.5],["5",1],["0",.5],["4",.5,"G7",1.5],["3",.5],["2",.5],["1",2,"C",2.3],["0",.5]])},{id:"gong-xi-fa-cai",name:"🏮 恭喜发财",bpm:112,transpose:0,guitarArp:"pop4",notes:Fs([["6",1,"Am",4],["5",1],["6",1],["5",.5],["3",.5],["0",4,"Am",4],["6",1,"Em",2],["5",1],["6",1,"Am",2],["5",.5],["6",.5],["0",3.5,"Am",3.5],["3",.5,"C",2],["2",.5],["3",.5],["2",.5],["1",.5,"Am",2],["6,",1],["0",.5],["3",.5,"C",2],["2",.5],["3",.5],["2",.5],["1",.5,"G",2],["2",1],["0",.5],["0",1,"F",2],["1",.5],["2",.5],["3",1,"G",2],["5",1],["6",3,"Am",4],["0",1]])}],El={id:"chun-jie-xu-qu",name:"🎆 春节序曲",bpm:105,transpose:-7,percussion:!0,notes:Fs([["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",.5],["5",.5],["3",.5,"Am",1],["6",.5],["5",.75,"G",2],["6",.25],["5",.5],["6",.5],["5",.75,"G",2],["6",.25],["5",.5],["6",.5],["5",.25,"G",2],["7",.25],["6",.5],["5",.25],["7",.25],["6",.5],["5",.25,"G7",2],["7",.25],["6",.5],["5",.25],["7",.25],["6",.5],["5",.25,"G",2],["6",.25],["7",.25],["6",.25],["5",.25],["6",.25],["7",.25],["6",.25],["5'",.25,"G7",2],["6'",.25],["7'",.25],["6'",.25],["5'",.25],["6'",.25],["7'",.25],["6'",.25],["5'",1,"G",4],["5'",1],["5'",2],["5",.5,"C",2],["5",.25],["6",.25],["5",.5],["5",.25],["6",.25],["1'",.5,"C",2],["1'",.25],["6",.25],["1'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["3'",.5],["3'",.25],["2'",.25],["3'",.5,"Am",2],["3'",.25],["2'",.25],["1'",.5],["1'",.25],["6",.25],["5",.5,"C",2],["5",.25],["6",.25],["5",.5],["5",.25],["6",.25],["1'",.5,"C",2],["1'",.25],["6",.25],["1'",.5],["1'",.25],["2'",.25],["3'",.5,"G",2],["3'",.25],["2'",.25],["3'",.5],["3'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["4'",.5,"F",2],["4'",.5],["5'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",1],["4'",.5,"F",2],["4'",.5],["5'",.5],["1'",.25],["2'",.25],["3'",.5,"C",2],["3'",.25],["2'",.25],["1'",.5],["5",.25],["6",.25],["1''",2,"C",4],["1''",2],["1''",.75,"F",2],["6'",.25],["1''",.5],["6'",.5],["5'",.5,"C",2],["1''",.5],["6'",.5],["5'",.5],["3'",.5,"G",2],["5'",.5],["2'",.5],["3'",.5],["5'",.5,"G7",2],["6'",.5],["3'",.5],["3'",.25],["2'",.25],["1'",1,"C",2],["3'",.5],["3'",.25],["2'",.25],["1'",3,"C",4],["0",1]])};class g_{constructor(){W(this,"ctx",null);W(this,"masterGain",null);W(this,"bgmBusGain",null);W(this,"melodyGain",null);W(this,"accompGain",null);W(this,"guitarBusGain",null);W(this,"percBusGain",null);W(this,"sfxGain",null);W(this,"noiseBuffer",null);W(this,"guitarBufferCache",new Map);W(this,"duckRestoreTimer",0);W(this,"trackNotifyTimer",0);W(this,"enabled",!0);W(this,"unlocked",!1);W(this,"primed",!1);W(this,"pageHidden",typeof document<"u"?document.hidden:!1);W(this,"unlockListenersBound",!1);W(this,"trackIndex",0);W(this,"fireworksMode",!1);W(this,"pausedForCountdown",!1);W(this,"stepIndex",0);W(this,"nextNoteTime",0);W(this,"schedulerTimer",0);W(this,"lastSparkMs",0);W(this,"activeBgmNotes",[]);W(this,"lastHighestMidi",72);W(this,"onUnlockCallback");W(this,"onTrackChangeCallback");W(this,"handleWeChatUnlock",()=>{this.enabled&&this.unlock(!0)});W(this,"handleUserUnlock",t=>{if(!this.enabled)return;const e=t.target;e&&e.closest("#btn-sound")||this.unlock(!0)});W(this,"handleVisibilityChange",()=>{this.pageHidden=document.hidden,this.ctx&&(this.pageHidden?(this.stopBgmLoop(),this.ctx.state==="running"&&this.ctx.suspend()):this.enabled&&this.unlock(!1))});this.configureAudioSession(),this.bindUnlockListeners(),document.addEventListener("visibilitychange",this.handleVisibilityChange)}setOnUnlock(t){this.onUnlockCallback=t}setOnTrackChange(t){this.onTrackChangeCallback=t}isEnabled(){return this.enabled}isUnlocked(){return this.unlocked}getTrackCount(){return Ds.length}getCurrentTrack(){return this.fireworksMode?El:Ds[this.trackIndex]}enterFireworksCountdown(){this.pausedForCountdown=!0,this.fireworksMode=!1,window.clearTimeout(this.trackNotifyTimer),this.stopBgmLoop()}enterFireworksShow(){this.pausedForCountdown=!1,this.fireworksMode=!0,this.stepIndex=0,this.activeBgmNotes.length=0,window.clearTimeout(this.trackNotifyTimer),this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.05),this.enabled&&!this.pageHidden&&(this.startBgmLoop(),this.unlock(!1),this.onTrackChangeCallback?.(El.name,"fireworks"))}exitFireworksShow(){const t=this.fireworksMode||this.pausedForCountdown;this.pausedForCountdown=!1,this.fireworksMode=!1,window.clearTimeout(this.trackNotifyTimer),t&&(this.stepIndex=0,this.activeBgmNotes.length=0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.08),this.enabled&&!this.pageHidden&&(this.startBgmLoop(),this.onTrackChangeCallback?.(this.getCurrentTrack().name,"auto")))}markSceneReady(){!this.enabled||this.pageHidden||this.unlock(!1)}setEnabled(t){this.enabled=t,t?(this.bindUnlockListeners(),this.unlock(!0)):(this.ctx&&this.masterGain&&this.masterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.04),this.stopBgmLoop())}toggle(){return this.setEnabled(!this.enabled),this.enabled}nextTrack(){return this.fireworksMode=!1,this.pausedForCountdown=!1,this.trackIndex=(this.trackIndex+1)%Ds.length,this.stepIndex=0,this.activeBgmNotes.length=0,window.clearTimeout(this.trackNotifyTimer),this.enabled=!0,this.ctx&&(this.nextNoteTime=this.ctx.currentTime+.06),this.unlock(!0),this.getCurrentTrack()}configureAudioSession(){const t=navigator;try{t.audioSession&&(t.audioSession.type="playback")}catch{}}bindUnlockListeners(){if(this.unlockListenersBound)return;this.unlockListenersBound=!0;for(const e of yl)window.addEventListener(e,this.handleUserUnlock,{capture:!0,passive:!0});const t=window.WeixinJSBridge;typeof t?.invoke=="function"?t.invoke("getNetworkType",{},this.handleWeChatUnlock):document.addEventListener("WeixinJSBridgeReady",this.handleWeChatUnlock,{once:!0})}unbindUnlockListeners(){if(this.unlockListenersBound){this.unlockListenersBound=!1;for(const t of yl)window.removeEventListener(t,this.handleUserUnlock,{capture:!0});document.removeEventListener("WeixinJSBridgeReady",this.handleWeChatUnlock)}}primeAudioPipeline(t,e){if(!this.primed){this.primed=!0;try{const s=t.createBuffer(1,1,22050),n=t.createBufferSource();n.buffer=s,n.connect(t.destination),n.start(0)}catch{}if(e&&/iPad|iPhone|iPod/i.test(navigator.userAgent))try{const s=new Audio(u_);s.setAttribute("playsinline","true"),s.play().catch(()=>{})}catch{}}}async unlock(t){if(!this.enabled||this.pageHidden)return!1;const e=this.ensureContext();if(!e)return!1;if(this.primeAudioPipeline(e,t),e.state==="suspended")try{await e.resume()}catch{}return e.state==="running"&&this.enabled&&!this.pageHidden?(this.onContextRunning(),!0):!1}onContextRunning(){if(!this.ctx||!this.enabled||this.pageHidden)return;this.masterGain&&this.masterGain.gain.setTargetAtTime(.92,this.ctx.currentTime,.04);const t=!this.unlocked;this.unlocked=!0,this.unbindUnlockListeners(),this.startBgmLoop(),t&&this.onUnlockCallback?.(this.getCurrentTrack().name)}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e,e.addEventListener("statechange",()=>{e.state==="running"&&this.enabled&&!this.pageHidden&&this.onContextRunning()}),this.masterGain=e.createGain(),this.masterGain.gain.value=this.enabled?.92:1e-4,this.masterGain.connect(e.destination),this.bgmBusGain=e.createGain(),this.bgmBusGain.gain.value=1,this.bgmBusGain.connect(this.masterGain),this.melodyGain=e.createGain(),this.melodyGain.gain.value=.65,this.melodyGain.connect(this.bgmBusGain),this.accompGain=e.createGain(),this.accompGain.gain.value=1,this.accompGain.connect(this.bgmBusGain);const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=165;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=3900,this.guitarBusGain=e.createGain(),this.guitarBusGain.gain.value=.44,this.guitarBusGain.connect(s),s.connect(n),n.connect(this.bgmBusGain),this.percBusGain=e.createGain(),this.percBusGain.gain.value=.72,this.percBusGain.connect(this.bgmBusGain);const a=e.createDynamicsCompressor();a.threshold.value=-10,a.knee.value=16,a.ratio.value=4,a.attack.value=.003,a.release.value=.18,a.connect(this.masterGain),this.sfxGain=e.createGain(),this.sfxGain.gain.value=.92,this.sfxGain.connect(a);const o=Math.floor((e.sampleRate||44100)*1.8),r=e.createBuffer(1,o,e.sampleRate||44100),h=r.getChannelData(0);for(let c=0;c<o;c++)h[c]=Math.random()*2-1;this.noiseBuffer=r}return this.ctx}startBgmLoop(){if(!this.enabled||this.pageHidden||this.pausedForCountdown||!this.ctx||this.ctx.state!=="running"||this.schedulerTimer)return;this.nextNoteTime=Math.max(this.nextNoteTime,this.ctx.currentTime+.05);const t=()=>{if(!this.enabled||this.pageHidden||this.pausedForCountdown||!this.ctx||this.ctx.state!=="running")return;const e=this.ctx.currentTime,s=.24;for(this.nextNoteTime<e-.5&&(this.nextNoteTime=e+.05),this.activeBgmNotes.length>0&&(this.activeBgmNotes=this.activeBgmNotes.filter(n=>n.end>=e-.1));this.nextNoteTime<e+s;){const n=this.getCurrentTrack(),a=n.notes[this.stepIndex%n.notes.length],o=60/n.bpm,r=o*a.beats,h=this.nextNoteTime;if(a.chord){const c=f_[a.chord],l=a.chordBeats??2,u=o*l,d=c.bass+n.transpose,p=c.notes.map(f=>f+n.transpose);this.playBassNote(Ki(d),h,u);const g=n.percussion?1.15:n.guitarArp?.75:1;this.playChordPad(p,h,u,g);const M=h+Math.max(.28,Math.min(u*.92,1.55))+.08,m=h+Math.max(.32,Math.min(u*.94,1.95))+.1;this.activeBgmNotes.push({midi:d,start:h,end:M});for(const f of p)this.activeBgmNotes.push({midi:f,start:h,end:m});if(n.percussion){const A=Math.max(2,Math.round(l/.5)),b=l>=4;for(let S=0;S<A;S++){const X=h+S*.5*o,I=S%4;I===0?(this.playTangguDrum(X,b&&S===0?1:.88),b&&S===0&&this.playSmallCymbal(X,.72)):I===1?this.playWoodblock(X,.45):I===2?(this.playTangguDrum(X,.52),this.playSmallCymbal(X,.62)):this.playWoodblock(X,.62)}}else if(n.guitarArp){const f=p_[n.guitarArp],A=.5,b=Math.max(1,Math.round(l/A)),S=h+u;for(let X=0;X<b;X++){const I=f[X%f.length];let U=c.guitarVoicing[I.stringIdx%c.guitarVoicing.length]+n.transpose;for(;U<43;)U+=12;for(;U>69;)U-=12;const T=X===0?0:(X%3-1)*.003,_=h+X*A*o+T,O=Math.max(.24,S-_+.14),j=Math.min(1.55,Math.max(.42,O));this.playFolkGuitarPluck(U,_,j,I.vel,I.stringIdx),this.activeBgmNotes.push({midi:U,start:_,end:_+j+.12})}}}if(a.midi>0){const c=a.midi+n.transpose;this.playClearMelodyNote(Ki(c),h,r);const l=h+Math.max(.11,r*.86)+.03;this.activeBgmNotes.push({midi:c,start:h,end:l})}if(this.nextNoteTime+=r,this.stepIndex+=1,this.stepIndex>=n.notes.length&&(this.stepIndex=0,!this.fireworksMode)){this.trackIndex=(this.trackIndex+1)%Ds.length;const c=Ds[this.trackIndex].name,l=Math.max(0,(this.nextNoteTime-this.ctx.currentTime)*1e3);window.clearTimeout(this.trackNotifyTimer),this.trackNotifyTimer=window.setTimeout(()=>{!this.fireworksMode&&this.enabled&&this.onTrackChangeCallback?.(c,"auto")},l)}}};t(),this.schedulerTimer=window.setInterval(t,55)}stopBgmLoop(){this.schedulerTimer&&(window.clearInterval(this.schedulerTimer),this.schedulerTimer=0),this.activeBgmNotes.length=0}playClearMelodyNote(t,e,s){if(!this.ctx||!this.melodyGain)return;const n=this.ctx,a=Math.max(.11,s*.86),o=e+a+.03,r=n.createOscillator();r.type="triangle",r.frequency.setValueAtTime(t,e);const h=n.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,e);const c=n.createGain();c.gain.value=.42;const l=n.createGain();l.gain.value=.58;const u=n.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(3400,e),u.frequency.exponentialRampToValueAtTime(1600,e+a);const d=n.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.4,e+.006),d.gain.setValueAtTime(.29,e+Math.min(.06,a*.35)),d.gain.linearRampToValueAtTime(.18,e+a*.85),d.gain.exponentialRampToValueAtTime(1e-4,o),r.connect(c),h.connect(l),c.connect(u),l.connect(u),u.connect(d),d.connect(this.melodyGain),r.start(e),h.start(e),r.stop(o+.01),h.stop(o+.01)}playBassNote(t,e,s){if(!this.ctx||!this.accompGain)return;const n=this.ctx,a=Math.max(.28,Math.min(s*.92,1.55)),o=e+a+.08,r=n.createOscillator();r.type="sine",r.frequency.setValueAtTime(t,e);const h=n.createOscillator();h.type="triangle",h.frequency.setValueAtTime(t,e);const c=n.createGain();c.gain.value=.18;const l=n.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(420,e);const u=n.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(.24,e+.018),u.gain.exponentialRampToValueAtTime(.11,e+a*.65),u.gain.exponentialRampToValueAtTime(1e-4,o),r.connect(l),h.connect(c),c.connect(l),l.connect(u),u.connect(this.accompGain),r.start(e),h.start(e),r.stop(o+.02),h.stop(o+.02)}playChordPad(t,e,s,n=1){if(!this.ctx||!this.accompGain)return;const a=this.ctx,o=Math.max(.32,Math.min(s*.94,1.95)),r=e+o+.1,h=a.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(980,e);const c=a.createGain(),l=.095*n/Math.sqrt(t.length);c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(l,e+.038),c.gain.setValueAtTime(l*.78,e+o*.7),c.gain.exponentialRampToValueAtTime(1e-4,r),h.connect(c),c.connect(this.accompGain);for(const u of t){const d=a.createOscillator();d.type="sine",d.frequency.setValueAtTime(Ki(u),e),d.connect(h),d.start(e),d.stop(r+.02)}}playFolkGuitarPluck(t,e,s,n,a){if(!this.ctx||!this.guitarBusGain)return;const o=this.ctx;let r=this.guitarBufferCache.get(t);r||(r=m_(o,t),this.guitarBufferCache.set(t,r));const h=o.createBufferSource();h.buffer=r;const c=o.createGain(),l=.56*n,u=e+s+.12;if(c.gain.setValueAtTime(l,e),c.gain.setValueAtTime(l*.72,e+s*.68),c.gain.exponentialRampToValueAtTime(1e-4,u),typeof o.createStereoPanner=="function"){const d=o.createStereoPanner();d.pan.setValueAtTime(-.18+a/5*.36,e),h.connect(c),c.connect(d),d.connect(this.guitarBusGain)}else h.connect(c),c.connect(this.guitarBusGain);h.start(e),h.stop(u+.02)}playTangguDrum(t,e){if(!this.ctx||!this.percBusGain)return;const s=this.ctx,n=s.createOscillator();n.type="sine",n.frequency.setValueAtTime(142,t),n.frequency.exponentialRampToValueAtTime(68,t+.095);const a=s.createGain();if(a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.32*e,t+.006),a.gain.exponentialRampToValueAtTime(1e-4,t+.24),n.connect(a),a.connect(this.percBusGain),n.start(t),n.stop(t+.26),this.noiseBuffer){const o=s.createBufferSource();o.buffer=this.noiseBuffer;const r=s.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,t);const h=s.createGain();h.gain.setValueAtTime(.11*e,t),h.gain.exponentialRampToValueAtTime(1e-4,t+.045),o.connect(r),r.connect(h),h.connect(this.percBusGain),o.start(t),o.stop(t+.055)}}playWoodblock(t,e){if(!this.ctx||!this.percBusGain)return;const s=this.ctx,n=s.createOscillator();n.type="triangle",n.frequency.setValueAtTime(980,t),n.frequency.exponentialRampToValueAtTime(760,t+.035);const a=s.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1150,t),a.Q.value=4.5;const o=s.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.16*e,t+.003),o.gain.exponentialRampToValueAtTime(1e-4,t+.055),n.connect(a),a.connect(o),o.connect(this.percBusGain),n.start(t),n.stop(t+.065)}playSmallCymbal(t,e){if(!this.ctx||!this.percBusGain||!this.noiseBuffer)return;const s=this.ctx,n=s.createBufferSource();n.buffer=this.noiseBuffer;const a=s.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(4400,t);const o=s.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(6200,t),o.Q.value=1.4;const r=s.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.linearRampToValueAtTime(.12*e,t+.005),r.gain.exponentialRampToValueAtTime(1e-4,t+.14),n.connect(a),a.connect(o),o.connect(r),r.connect(this.percBusGain),n.start(t),n.stop(t+.16)}playSpark(t=0){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const e=performance.now();if(e-this.lastSparkMs<75)return;this.lastSparkMs=e;const s=this.ctx.currentTime;let n=-1;for(const o of this.activeBgmNotes)o.start<=s+.02&&o.end>=s&&o.midi>n&&(n=o.midi);if(n>0)this.lastHighestMidi=n;else{const o=this.getCurrentTrack();n=this.lastHighestMidi>0?this.lastHighestMidi:72+o.transpose}const a=Ki(n+12);this.playBellNote(a,.28,.1,0,t)}playBellNote(t,e=.28,s=.1,n=0,a=0){if(!this.ctx||!this.sfxGain)return;const o=this.ctx,r=o.currentTime+n,h=o.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,r);const c=o.createOscillator();c.type="triangle",c.frequency.setValueAtTime(t*2,r);const l=o.createGain();l.gain.value=.24;const u=o.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(s,r+.008),u.gain.exponentialRampToValueAtTime(1e-4,r+e),h.connect(u),c.connect(l),l.connect(u);const d=Math.max(-.75,Math.min(.75,a));if(Math.abs(d)>.02&&typeof o.createStereoPanner=="function"){const p=o.createStereoPanner();p.pan.setValueAtTime(d,r),u.connect(p),p.connect(this.sfxGain)}else u.connect(this.sfxGain);h.start(r),c.start(r),h.stop(r+e+.02),c.stop(r+e+.02)}playMorphChime(){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const t=this.ctx.currentTime;[72,76,79].forEach((s,n)=>{const a=t+n*.05,o=this.ctx.createOscillator();o.type="sine",o.frequency.setValueAtTime(Ki(s),a);const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,a),r.gain.linearRampToValueAtTime(.07,a+.008),r.gain.exponentialRampToValueAtTime(1e-4,a+.24),o.connect(r),r.connect(this.sfxGain),o.start(a),o.stop(a+.26)})}playCountdownChime(t){if(!this.enabled||this.pageHidden||!this.ctx||!this.sfxGain||this.ctx.state!=="running")return;const e=this.ctx.currentTime,n={3:587.33,2:659.25,1:739.99,0:880}[t]??587.33,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,e),o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.22,e+.012),o.gain.exponentialRampToValueAtTime(1e-4,e+.65),a.connect(o),o.connect(this.sfxGain),a.start(e),a.stop(e+.7)}duckBgm(t=2.2){if(!this.ctx||!this.bgmBusGain)return;const e=this.ctx.currentTime,s=this.fireworksMode?.78:.52;this.bgmBusGain.gain.cancelScheduledValues(e),this.bgmBusGain.gain.setValueAtTime(this.bgmBusGain.gain.value,e),this.bgmBusGain.gain.linearRampToValueAtTime(s,e+.14),window.clearTimeout(this.duckRestoreTimer),this.duckRestoreTimer=window.setTimeout(()=>{if(!this.ctx||!this.bgmBusGain)return;const n=this.ctx.currentTime;this.bgmBusGain.gain.cancelScheduledValues(n),this.bgmBusGain.gain.setValueAtTime(this.bgmBusGain.gain.value,n),this.bgmBusGain.gain.linearRampToValueAtTime(1,n+.8)},t*1e3)}playLift(){if(!this.enabled||this.pageHidden||!this.ctx||!this.noiseBuffer||!this.sfxGain||this.ctx.state!=="running")return;this.duckBgm(2);const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(700,t),s.frequency.exponentialRampToValueAtTime(2200,t+.45),s.Q.value=3;const n=this.ctx.createGain();n.gain.setValueAtTime(.001,t),n.gain.linearRampToValueAtTime(.1,t+.07),n.gain.exponentialRampToValueAtTime(1e-4,t+.52),e.connect(s),s.connect(n),n.connect(this.sfxGain),e.start(t),e.stop(t+.55)}playBurst(t=!1){if(!this.enabled||this.pageHidden||!this.ctx||!this.noiseBuffer||!this.sfxGain||this.ctx.state!=="running")return;this.duckBgm(t?2.6:2.2);const e=this.ctx.currentTime,s=this.ctx.createOscillator(),n=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t?118:142,e),s.frequency.exponentialRampToValueAtTime(34,e+.36),n.gain.setValueAtTime(t?.34:.22,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.4),s.connect(n),n.connect(this.sfxGain),s.start(e),s.stop(e+.42);const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(t?3e3:2200,e),o.frequency.exponentialRampToValueAtTime(260,e+.85);const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(t?.32:.22,e+.015),r.gain.exponentialRampToValueAtTime(1e-4,e+.9),a.connect(o),o.connect(r),r.connect(this.sfxGain),a.start(e),a.stop(e+.92);const h=t?6:4;for(let c=0;c<h;c++){const l=.16+Math.random()*.42,u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer;const d=this.ctx.createBiquadFilter();d.type="highpass",d.frequency.value=2800+Math.random()*1800;const p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,e+l),p.gain.linearRampToValueAtTime(.1+Math.random()*.05,e+l+.006),p.gain.exponentialRampToValueAtTime(1e-4,e+l+.052),u.connect(d),d.connect(p),p.connect(this.sfxGain),u.start(e+l),u.stop(e+l+.065)}}dispose(){this.stopBgmLoop(),window.clearTimeout(this.duckRestoreTimer),window.clearTimeout(this.trackNotifyTimer),this.unbindUnlockListeners(),document.removeEventListener("visibilitychange",this.handleVisibilityChange),this.ctx&&(this.ctx.close(),this.ctx=null)}}const wi=1,zs=.02,Ai=.48,ri=.39,to=.495,uh=1.155,eo=.895,Tl=.078,dh=Math.acos(ri/wi),__=Math.PI*2-dh*2,fh=Math.acos((ri-zs)/Ai),M_=Math.PI*2-fh*2,v_=Math.sqrt(wi*wi-ri*ri),bl=Math.sqrt(Ai*Ai-(ri-zs)*(ri-zs));function ph(i){const t=Math.min(1,Math.max(0,i/eo));return to+(uh-to)*(1-Math.pow(t,1.56))}function x_(i,t){if(i<=ri){if(i*i+t*t<=wi*wi){const s=i-zs;if(s*s+t*t>=Ai*Ai)return!0}return!1}if(i>=to){const e=Math.abs(t);if(e<=eo&&i<=ph(e))return!0}return!1}function Hr(i){const t=i()*11.57;if(t<3.94){const a=dh+i()*__;return[Math.cos(a)*wi,Math.sin(a)*wi]}if(t<6.29){const a=fh+i()*M_;return[zs+Math.cos(a)*Ai,Math.sin(a)*Ai]}if(t<7.52){const o=(i()<.5?1:-1)*(bl+i()*(v_-bl));return[ri,o]}if(t<9.31){const a=(i()*2-1)*eo;return[to,a]}const e=i()<.5?1:-1,n=Math.pow(i(),.86)*eo;return[ph(n),e*n]}function S_(i){for(let t=0;t<24;t++){const e=-1+i()*(uh+1),s=(i()*2-1)*1;if(x_(e,s))return[e,s]}return Hr(i)}function y_(i){const{count:t,centerX:e=0,centerY:s,centerZ:n=0,scale:a,halfDepth:o,phaseAtY:r,rand:h,onPoint:c}=i,l=Math.floor(t*.42),u=Math.floor(t*.26);for(let d=0;d<t;d++){let p,g,M,m,f,A,b;if(d<l){[p,g]=Hr(h);const U=d%2===0?1:-1,T=(h()-.5)*.08;M=U*o*(.94+T),p+=(h()-.5)*.008,g+=(h()-.5)*.008;const _=h()<.22;m=.03,f=_?.36:.52,A=_?1:.94,b=_?1.08+h()*.42:.76+h()*.34}else if(d<l+u){[p,g]=Hr(h),M=(h()*2-1)*o*.96,p+=(h()-.5)*.01,g+=(h()-.5)*.01;const U=Math.abs(M)/Math.max(o,.001);m=.14,f=.88,A=.46+U*.34,b=.66+h()*.34}else{[p,g]=S_(h);const U=d%2===0?1:-1,T=Math.min(1,Math.hypot(p-Tl,g)/1.15),_=1+(1-T*T)*.16;M=U*o*_+(h()-.5)*(o*.1),m=.08,f=.62,A=.84,b=.7+h()*.36}const S=e+(p-Tl)*a,X=s+g*a,I=n+M,R=r?r(X):void 0;c(S,X,I,m,f,A,b,R)}}const E_=`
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
`,T_=`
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
`,b_=.042;function Ia(i){let t=i%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}class w_{constructor(t,e){W(this,"points");W(this,"count");W(this,"geometry");W(this,"material");W(this,"activeMode","lantern");W(this,"visibility",0);W(this,"targetVisibility",1);W(this,"currentScale",.79);W(this,"targetScale",.79);W(this,"currentY",5.35);W(this,"targetY",5.35);W(this,"alignAnimProgress",1);W(this,"alignStartRotY",0);W(this,"alignTargetRotY",0);W(this,"introGate",0);W(this,"clickPulseAge",99);W(this,"clickPulseStrength",0);this.count=t;const s=new Float32Array(t*3),n=new Float32Array(t*3),a=new Float32Array(t),o=new Float32Array(t),r=Le(20270505);let h=0;y_({count:t,centerY:0,scale:1,halfDepth:.215,rand:r,onPoint:(c,l,u,d,p,g,M)=>{if(h>=t)return;const m=h*3;s[m]=c,s[m+1]=l,s[m+2]=u,n[m]=d,n[m+1]=p,n[m+2]=g,a[h]=M,o[h]=r(),h++}}),this.geometry=new ue,this.geometry.setAttribute("position",new zt(s,3)),this.geometry.setAttribute("aColorWeight",new zt(n,3)),this.geometry.setAttribute("aSize",new zt(a,1)),this.geometry.setAttribute("aRandom",new zt(o,1)),this.material=new fe({vertexShader:E_,fragmentShader:T_,transparent:!0,depthWrite:!1,blending:Vn,uniforms:{uTime:{value:0},uVisibility:{value:0},uScale:{value:this.currentScale},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uDensityGain:{value:Math.min(1.36,Math.pow(5400/Math.max(t,1800),.45))},uClickPulseOrigin:{value:new st(0,5,0)},uClickPulseAge:{value:99},uClickPulseStrength:{value:0},uColorPrimary:{value:e.primary},uColorSecondary:{value:e.secondary},uColorHighlight:{value:e.highlight},uColorDeep:{value:e.deep}}}),this.points=new bi(this.geometry,this.material),this.points.position.set(0,this.currentY,0),this.points.frustumCulled=!1}setHostShape(t,e,s=!1){const n=this.activeMode;if(t==="lantern"||t==="nebula"){this.activeMode=t,this.targetVisibility=1,this.targetScale=t==="lantern"?.79:1.01,this.targetY=t==="lantern"?5.35:5.2;const a=Ia(e);if(s||n==="hidden"||this.visibility<.08)this.points.rotation.y=a,this.alignAnimProgress=1,this.currentScale=this.targetScale,this.currentY=this.targetY,this.points.position.y=this.currentY,s&&(this.visibility=1,this.introGate=1);else{const o=Ia(this.points.rotation.y);let r=Ia(a-o);this.alignStartRotY=o,this.alignTargetRotY=o+r,this.alignAnimProgress=0}}else this.activeMode="hidden",this.targetVisibility=0}replayIntro(t=0){this.activeMode="lantern",this.targetVisibility=1,this.visibility=0,this.introGate=0,this.currentScale=.79,this.targetScale=.79,this.currentY=5.35,this.targetY=5.35,this.points.position.y=this.currentY,this.points.rotation.y=Ia(t),this.alignAnimProgress=1}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=Math.min(t,2)}triggerClickPulse(t){this.material.uniforms.uClickPulseOrigin.value.copy(t),this.clickPulseAge=0,this.clickPulseStrength=1,this.material.uniforms.uClickPulseAge.value=0,this.material.uniforms.uClickPulseStrength.value=1}update(t,e,s,n){this.material.uniforms.uTime.value=e,n&&this.activeMode==="lantern"?this.introGate=Math.min(1,this.introGate+t*.42):this.introGate=1;const a=this.targetVisibility*Math.max(0,Math.min(1,(this.introGate-.25)/.75)),o=a>this.visibility?2.4:4.2;if(this.visibility+=(a-this.visibility)*Math.min(1,t*o),this.visibility<.002&&a===0&&(this.visibility=0),this.currentScale+=(this.targetScale-this.currentScale)*Math.min(1,t*3.8),this.currentY+=(this.targetY-this.currentY)*Math.min(1,t*3.8),this.points.position.y=this.currentY,this.alignAnimProgress<1){this.alignAnimProgress=Math.min(1,this.alignAnimProgress+t/.75);const r=1-Math.pow(1-this.alignAnimProgress,3);this.points.rotation.y=this.alignStartRotY+(this.alignTargetRotY-this.alignStartRotY)*r}else s&&this.activeMode!=="hidden"&&this.visibility>.35&&!n&&(this.points.rotation.y+=t*b_);this.clickPulseStrength>0&&(this.clickPulseAge+=t,this.clickPulseAge>3.2?(this.clickPulseStrength=0,this.material.uniforms.uClickPulseStrength.value=0):this.material.uniforms.uClickPulseAge.value=this.clickPulseAge),this.material.uniforms.uVisibility.value=this.visibility,this.material.uniforms.uScale.value=this.currentScale}dispose(){this.geometry.dispose(),this.material.dispose()}}const mn=2400,wl=260,_i=[[1,.24,.36],[1,.82,.16],[1,.42,.78],[.24,.94,.88],[.42,.68,1],[.78,.48,1],[1,.56,.18],[1,.97,.82]],A_=`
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
`,C_=`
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
`;class R_{constructor(t=46){W(this,"points");W(this,"geometry");W(this,"material");W(this,"positions",new Float32Array(mn*3));W(this,"velocities",new Float32Array(mn*3));W(this,"colors",new Float32Array(mn*3));W(this,"sizes",new Float32Array(mn));W(this,"lives",new Float32Array(mn));W(this,"seeds",new Float32Array(mn));W(this,"ages",new Float32Array(mn));W(this,"maxAges",new Float32Array(mn));W(this,"cursor",0);W(this,"activeCount",0);W(this,"elapsed",0);this.geometry=new ue,this.geometry.setAttribute("position",new zt(this.positions,3)),this.geometry.setAttribute("aColor",new zt(this.colors,3)),this.geometry.setAttribute("aSize",new zt(this.sizes,1)),this.geometry.setAttribute("aLife",new zt(this.lives,1)),this.geometry.setAttribute("aSeed",new zt(this.seeds,1));const e=this.computePixelScale(window.innerHeight,window.devicePixelRatio||1,t);this.material=new fe({vertexShader:A_,fragmentShader:C_,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn,uniforms:{uPixelScale:{value:e},uTime:{value:0}}}),this.points=new bi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=20}computePixelScale(t,e,s){return t*Math.min(e,2)*.5/Math.tan(s*Math.PI/360)}setViewport(t,e,s=46){this.material.uniforms.uPixelScale.value=this.computePixelScale(t,e,s)}spawnOne(t,e,s,n,a,o,r,h,c){const l=this.cursor;this.cursor=(this.cursor+1)%mn;const u=l*3;this.positions[u]=t,this.positions[u+1]=e,this.positions[u+2]=s,this.velocities[u]=n,this.velocities[u+1]=a,this.velocities[u+2]=o,this.colors[u]=r[0],this.colors[u+1]=r[1],this.colors[u+2]=r[2],this.sizes[l]=h,this.seeds[l]=Math.random(),this.ages[l]=0,this.maxAges[l]=c,this.lives[l]=1}emit(t,e){const s=_s[e].sparkColors,n=Math.floor(Math.random()*_i.length),a=[s[0],s[1],_i[n%_i.length],_i[(n+2)%_i.length],_i[(n+5)%_i.length]];let o=0;for(let c=0;c<3;c++,o++)this.spawnOne(t.x+(Math.random()-.5)*.14,t.y+(Math.random()-.5)*.14,t.z+(Math.random()-.5)*.14,(Math.random()-.5)*.8,(Math.random()-.5)*.8+.4,(Math.random()-.5)*.8,c===0?[1,.97,.86]:a[c%a.length],c===0?1.45:.95+Math.random()*.35,.38+Math.random()*.22);const r=32,h=5;for(let c=0;c<r;c++){const l=(c+.5)/r,u=Math.acos(1-2*l)+(Math.random()-.5)*.28,d=c*2.3999632+Math.random()*.45,p=Math.sin(u)*Math.cos(d),g=Math.cos(u),M=Math.sin(u)*Math.sin(d),m=8.4+Math.random()*5.4,f=a[c%a.length],A=1.35+Math.random()*.85;for(let b=0;b<h&&o<wl;b++,o++){const S=1-b*.13,X=m*S,I=.08*b;this.spawnOne(t.x+(Math.random()-.5)*.22,t.y+(Math.random()-.5)*.22,t.z+(Math.random()-.5)*.22,p*X+(Math.random()-.5)*I,g*X*.92+1.55+(Math.random()-.5)*I,M*X+(Math.random()-.5)*I,b===0?f:a[(c+b)%a.length],.68-b*.08+Math.random()*.28,A*(1-b*.07))}}for(;o<wl;){const c=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),u=Math.random()<.35,d=u?2.8+Math.random()*4:5.4+Math.random()*5.8;this.spawnOne(t.x+(Math.random()-.5)*.32,t.y+(Math.random()-.5)*.32,t.z+(Math.random()-.5)*.32,Math.sin(l)*Math.cos(c)*d,Math.cos(l)*d*.9+1.35,Math.sin(l)*Math.sin(c)*d,a[o%a.length],u?.34+Math.random()*.36:.42+Math.random()*.46,u?.85+Math.random()*.65:1.15+Math.random()*.95),o++}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aColor").needsUpdate=!0,this.geometry.getAttribute("aSize").needsUpdate=!0,this.geometry.getAttribute("aLife").needsUpdate=!0,this.geometry.getAttribute("aSeed").needsUpdate=!0}update(t){this.elapsed+=t,this.material.uniforms.uTime.value=this.elapsed;const e=Math.exp(-t*1.45);let s=0;for(let n=0;n<mn;n++){const a=this.maxAges[n];if(a<=0||this.ages[n]>=a){this.lives[n]!==0&&(this.lives[n]=0);continue}s++,this.ages[n]+=t;const o=Math.max(0,1-this.ages[n]/a);this.lives[n]=o;const r=n*3;this.velocities[r]*=e,this.velocities[r+1]=this.velocities[r+1]*e-1.45*t,this.velocities[r+2]*=e,this.positions[r]+=this.velocities[r]*t,this.positions[r+1]+=this.velocities[r+1]*t,this.positions[r+2]+=this.velocities[r+2]*t}(s>0||this.activeCount>0)&&(this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aLife").needsUpdate=!0),this.activeCount=s}getActiveCount(){return this.activeCount}dispose(){this.geometry.dispose(),this.material.dispose()}}const Xo=new st(0,6.8,22.8),Ua=new st(0,5.25,0),P_={lantern:7,year2027:7,goat:7,nebula:11},L_={low:1440,medium:1920,high:2400},Yo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,D_=`
  uniform sampler2D uScene;
  uniform float uThreshold;
  varying vec2 vUv;

  void main() {
    vec3 c = texture2D(uScene, vUv).rgb;
    float peak = max(c.r, max(c.g, c.b));
    float contrib = max(0.0, peak - uThreshold) / max(peak, 0.0001);
    gl_FragColor = vec4(c * contrib, 1.0);
  }
`,I_=`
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
`,U_=`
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
`;class N_{constructor(t){W(this,"canvas");W(this,"renderer");W(this,"scene");W(this,"camera");W(this,"controls");W(this,"currentColors");W(this,"targetColors");W(this,"themeId","crimsonGold");W(this,"qualityId","medium");W(this,"shapeId","lantern");W(this,"carId",Ja);W(this,"shapeBeforeFireworks","lantern");W(this,"autoRotate",!0);W(this,"autoCycleShapes",!0);W(this,"autoCycleModalPaused",!1);W(this,"shapeCycleTimer",0);W(this,"mainParticles");W(this,"smartLogo");W(this,"galaxyBase");W(this,"ambientLayer");W(this,"sparkBurst",new R_(46));W(this,"audio",new g_);W(this,"fireworks");W(this,"raycaster",new Lm);W(this,"tapNdc",new Wt);W(this,"tapPlane",new Un);W(this,"tapCamDir",new st);W(this,"tapHitPoint",new st);W(this,"activePointers",new Map);W(this,"pointerDownMeta",null);W(this,"lastTapAnchor",null);W(this,"consecutiveTapCount",0);W(this,"lastRandomTapNdc",new Wt(99,99));W(this,"onStatusUpdate");W(this,"onFireworksPhaseChange");W(this,"onShapeChange");W(this,"onCarChange");W(this,"rafId",0);W(this,"lastTime",0);W(this,"elapsed",0);W(this,"fpsFrames",0);W(this,"fpsAccum",0);W(this,"currentFps",60);W(this,"resetAnimProgress",1);W(this,"resetAnimDuration",.65);W(this,"resetStartPos",new st);W(this,"resetEndPos",Xo.clone());W(this,"resetStartTarget",new st);W(this,"resetEndTarget",Ua.clone());W(this,"lastRandomAzimuth",0);W(this,"nebulaCarRotationY",-.58);W(this,"postScene");W(this,"postCamera");W(this,"extractMat");W(this,"blurMat");W(this,"compositeMat");W(this,"postQuad");W(this,"mainTarget",null);W(this,"bloomA",null);W(this,"bloomB",null);W(this,"renderW",0);W(this,"renderH",0);W(this,"contextLost",!1);W(this,"handleCanvasPointerDown",t=>{this.activePointers.set(t.pointerId,[t.clientX,t.clientY]),this.activePointers.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null});W(this,"handleCanvasPointerMove",t=>{this.activePointers.has(t.pointerId)&&(this.activePointers.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&!this.pointerDownMeta.moved&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0))});W(this,"handleCanvasPointerUp",t=>{const e=t.type==="pointerup"&&this.activePointers.size===1&&this.pointerDownMeta!==null&&!this.pointerDownMeta.moved&&performance.now()-this.pointerDownMeta.t<320;this.activePointers.delete(t.pointerId),this.activePointers.size===0&&(this.pointerDownMeta=null),e&&this.triggerSparkAtClient(t.clientX,t.clientY,t.pointerType)});W(this,"handleContextLost",t=>{t.preventDefault(),this.contextLost=!0});W(this,"handleContextRestored",()=>{this.contextLost=!1,this.renderW=0,this.renderH=0,this.handleResize()});W(this,"handleResize",()=>{const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),s=window.matchMedia("(pointer: coarse)").matches||Math.min(t,e)<650,n=Math.min(window.devicePixelRatio||1,s?1.5:2),a=s?1080:L_[this.qualityId];let o=Math.max(1,Math.round(t*n)),r=Math.max(1,Math.round(e*n));const h=Math.min(1,a/Math.max(o,r));o=Math.max(1,Math.round(o*h)),r=Math.max(1,Math.round(r*h));const c=r/e;if(this.camera.aspect=t/e,t<640&&this.resetAnimProgress>=1){const l=Math.max(24.5,640/Math.max(t,320)*18.5);this.camera.position.z<l&&(this.camera.position.z=l)}this.camera.updateProjectionMatrix(),(o!==this.renderW||r!==this.renderH)&&(this.renderW=o,this.renderH=r,this.renderer.setPixelRatio(1),this.renderer.setSize(o,r,!1),this.rebuildRenderTargets(o,r),this.compositeMat.uniforms.uAspect.value=o/r),this.mainParticles?.setPixelRatio(c),this.smartLogo?.setPixelRatio(c),this.galaxyBase?.setPixelRatio(c),this.ambientLayer?.setPixelRatio(c),this.fireworks.setPixelRatio(c),this.sparkBurst.setViewport(e,c,this.camera.fov)});W(this,"loop",t=>{if(this.rafId=requestAnimationFrame(this.loop),this.contextLost)return;const e=Math.min((t-this.lastTime)/1e3,.05);this.lastTime=t,this.elapsed+=e;const s=Math.min(1,e*4.2);if(kg(this.currentColors,this.targetColors,s),this.scene.background instanceof Gt&&this.scene.background.copy(this.currentColors.bg),this.resetAnimProgress<1){this.resetAnimProgress=Math.min(1,this.resetAnimProgress+e/this.resetAnimDuration);const r=1-Math.pow(1-this.resetAnimProgress,3);this.camera.position.lerpVectors(this.resetStartPos,this.resetEndPos,r),this.controls.target.lerpVectors(this.resetStartTarget,this.resetEndTarget,r)}const n=this.fireworks.getPhase();if(n==="countdown"||this.shapeId==="year2027"||this.shapeId==="goat"){const r=this.autoRotate&&n!=="countdown"?Math.sin(this.elapsed*.52)*.2:0;let h=this.mainParticles.points.rotation.y%(Math.PI*2);h>Math.PI&&(h-=Math.PI*2),h<-Math.PI&&(h+=Math.PI*2),this.mainParticles.points.rotation.y=h+(r-h)*Math.min(1,e*3.8)}else this.autoRotate&&(this.mainParticles.points.rotation.y+=e*(this.shapeId==="nebula"?.09:.22));if(this.autoCycleShapes&&!this.autoCycleModalPaused&&n==="idle"&&!this.mainParticles.isIntroPlaying()&&(this.shapeCycleTimer+=e,this.shapeCycleTimer>=P_[this.shapeId])){const r=(Si.indexOf(this.shapeId)+1)%Si.length;this.setShape(Si[r],!0)}this.mainParticles.update(e,this.elapsed),this.smartLogo.update(e,this.elapsed,this.autoRotate,this.mainParticles.isIntroPlaying());let o=this.mainParticles.points.rotation.y;this.shapeId==="nebula"&&n==="idle"&&(this.autoRotate&&(this.nebulaCarRotationY+=e*.28),o=this.nebulaCarRotationY),this.galaxyBase.update(e,this.elapsed,o),this.ambientLayer.update(e,this.elapsed,this.currentColors,this.camera),this.fireworks.update(e,this.elapsed),this.sparkBurst.update(e),this.controls.update(),this.renderWithBloom(),this.fpsFrames+=1,this.fpsAccum+=e,this.fpsAccum>=.45&&(this.currentFps=Math.round(this.fpsFrames/this.fpsAccum),this.fpsFrames=0,this.fpsAccum=0,this.emitStatus())});this.canvas=t.canvas,this.carId=t.initialCarId??Ja,this.onStatusUpdate=t.onStatusUpdate,this.onFireworksPhaseChange=t.onFireworksPhaseChange,this.onShapeChange=t.onShapeChange,this.onCarChange=t.onCarChange,this.currentColors=Vo(this.themeId),this.targetColors=Vo(this.themeId),Ml(this.themeId),this.scene=new sl,this.scene.background=this.currentColors.bg.clone();const e=window.innerWidth,s=window.innerHeight;this.camera=new je(46,e/s,.1,220),this.camera.position.copy(Xo),this.renderer=new Tm({canvas:this.canvas,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!0,stencil:!1}),this.renderer.toneMapping=Hn,this.renderer.outputColorSpace=Ye,this.renderer.autoClear=!1,this.postScene=new sl,this.postCamera=new th(-1,1,1,-1,0,1),this.extractMat=new fe({vertexShader:Yo,fragmentShader:D_,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:null},uThreshold:{value:.62}}}),this.blurMat=new fe({vertexShader:Yo,fragmentShader:I_,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uStep:{value:new Wt(.002,0)}}}),this.compositeMat=new fe({vertexShader:Yo,fragmentShader:U_,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:null},uBloom:{value:null},uBloomStrength:{value:.42},uAspect:{value:e/Math.max(s,1)},uTime:{value:0}}}),this.postQuad=new Ae(new ms(2,2),this.compositeMat),this.postQuad.frustumCulled=!1,this.postScene.add(this.postQuad),this.controls=new Um(this.camera,this.canvas),this.controls.target.copy(Ua),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!1,this.controls.minDistance=8.5,this.controls.maxDistance=36,this.controls.maxPolarAngle=Math.PI*.72,this.controls.minPolarAngle=Math.PI*.14,this.controls.addEventListener("start",()=>{this.resetAnimProgress=1}),this.controls.update(),this.fireworks=new Qg(this.audio,{onCountdownDigit:n=>{n==="3"&&(this.audio.enterFireworksCountdown(),this.smartLogo.setHostShape("countdown",this.getPlannedCameraAzimuth())),this.mainParticles.morphToCountdownDigit(n),this.onFireworksPhaseChange?.("countdown"),this.emitStatus()},onShowStart:()=>{this.audio.enterFireworksShow(),this.mainParticles.setShape("nebula",1.3),this.galaxyBase.setShape("nebula",1.3),this.smartLogo.setHostShape("nebula",this.getPlannedCameraAzimuth()),this.onFireworksPhaseChange?.("show"),this.emitStatus()},onStopComplete:()=>{this.audio.exitFireworksShow(),this.mainParticles.setShape(this.shapeBeforeFireworks,1.35),this.galaxyBase.setShape(this.shapeBeforeFireworks,1.35),this.smartLogo.setHostShape(this.shapeBeforeFireworks,this.getPlannedCameraAzimuth()),this.shapeId=this.shapeBeforeFireworks,this.shapeCycleTimer=0,this.onFireworksPhaseChange?.("idle"),this.emitStatus()},onWordBurst:t.onWordBurst}),this.scene.add(this.fireworks.points),this.scene.add(this.sparkBurst.points),this.buildParticleLayers(this.qualityId,!0),this.handleResize(),window.addEventListener("resize",this.handleResize),this.canvas.addEventListener("webglcontextlost",this.handleContextLost),this.canvas.addEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.addEventListener("pointerdown",this.handleCanvasPointerDown),this.canvas.addEventListener("pointermove",this.handleCanvasPointerMove),this.canvas.addEventListener("pointerup",this.handleCanvasPointerUp),this.canvas.addEventListener("pointercancel",this.handleCanvasPointerUp),this.canvas.addEventListener("lostpointercapture",this.handleCanvasPointerUp),this.lastTime=performance.now(),this.loop(this.lastTime)}buildParticleLayers(t,e){const s=Or[t];this.mainParticles&&(this.scene.remove(this.mainParticles.points),this.mainParticles.dispose()),this.smartLogo&&(this.scene.remove(this.smartLogo.points),this.smartLogo.dispose()),this.galaxyBase&&(this.scene.remove(this.galaxyBase.group),this.galaxyBase.dispose()),this.ambientLayer&&(this.scene.remove(this.ambientLayer.group),this.ambientLayer.dispose());const n=Math.max(2800,Math.round(s.mainCount*.085));this.mainParticles=new h_(s.mainCount,this.currentColors),this.smartLogo=new w_(n,this.currentColors),this.galaxyBase=new i_(s.baseCount,this.currentColors,this.carId),this.ambientLayer=new $g(s.ambientStarCount,s.petalCount,this.currentColors),e?this.smartLogo.replayIntro(0):(this.mainParticles.update(10,this.elapsed),this.shapeId!=="lantern"&&(this.mainParticles.setShape(this.shapeId,.01),this.mainParticles.update(.1,this.elapsed),this.galaxyBase.setShape(this.shapeId,.01),this.galaxyBase.update(.1,this.elapsed,0)),this.smartLogo.setHostShape(this.shapeId,this.getPlannedCameraAzimuth(),!0)),this.scene.add(this.ambientLayer.group),this.scene.add(this.galaxyBase.group),this.scene.add(this.mainParticles.points),this.scene.add(this.smartLogo.points),this.emitStatus()}getThemeId(){return this.themeId}setTheme(t){this.themeId!==t&&(this.themeId=t,this.targetColors=Vo(t),this.fireworks.setTheme(t),Ml(t),this.emitStatus())}getShapeId(){return this.shapeId}setShape(t,e=!1){if(this.shapeCycleTimer=0,this.fireworks.isRunning()){this.shapeBeforeFireworks=t,this.fireworks.stop();return}this.shapeId=t,this.mainParticles.setShape(t,1.45),this.galaxyBase.setShape(t,1.45),this.shiftCameraRandomly(t),this.smartLogo.setHostShape(t,this.getPlannedCameraAzimuth()),this.audio.playMorphChime(),this.onShapeChange?.(t,e),this.emitStatus()}getCarId(){return this.carId}setCarModel(t){const e=this.carId!==t;this.carId=t,this.galaxyBase.setCarModel(t),this.shapeId==="nebula"&&(this.shapeCycleTimer=0,e&&this.audio.playMorphChime()),this.onCarChange?.(t)}setModalPauseAutoCycle(t){this.autoCycleModalPaused=t,t||(this.shapeCycleTimer=0)}isAutoCyclingShapes(){return this.autoCycleShapes}setAutoCycleShapes(t){this.autoCycleShapes=t,this.shapeCycleTimer=0}toggleAutoCycleShapes(){return this.setAutoCycleShapes(!this.autoCycleShapes),this.autoCycleShapes}getQualityId(){return this.qualityId}refreshTypography(){this.galaxyBase?.refreshSpringChar(),this.ambientLayer?.refreshGlyphTextures()}setQuality(t){this.qualityId!==t&&(this.qualityId=t,this.buildParticleLayers(t,!1),this.handleResize())}isAutoRotating(){return this.autoRotate}setAutoRotate(t){this.autoRotate=t}toggleAutoRotate(){return this.autoRotate=!this.autoRotate,this.autoRotate}replayIntro(){this.shapeCycleTimer=0,this.fireworks.isRunning()&&(this.shapeBeforeFireworks="lantern",this.fireworks.stop()),this.shapeId="lantern",this.mainParticles.points.rotation.y=0,this.mainParticles.replayIntro(),this.galaxyBase.setShape("lantern",.4),this.resetCamera(),this.smartLogo.replayIntro(0),this.onShapeChange?.("lantern",!1),this.emitStatus()}toggleFireworks(){return this.fireworks.isRunning()?this.fireworks.stop():(this.shapeBeforeFireworks=this.shapeId==="nebula"?"lantern":this.shapeId,this.resetCamera(),this.fireworks.start()),this.fireworks.getPhase()}shiftCameraRandomly(t){const e=38*Math.PI/180,s=16*Math.PI/180;let n=(Math.random()*2-1)*e;for(let u=0;u<6&&!(Math.abs(n-this.lastRandomAzimuth)>=s);u++)n=(Math.random()*2-1)*e;this.lastRandomAzimuth=n;const a=window.innerWidth<640?Math.max(4.5,640/Math.max(window.innerWidth,320)*5):0;let o=22.4+(Math.random()-.5)*2.2+a,r=Ua.y,h=6+Math.random()*14;t==="nebula"&&(o=19.4+(Math.random()-.5)*1.4+a,r=2.45,h=12+Math.random()*8,this.nebulaCarRotationY=n>=0?-.92:-2.18);const c=h*Math.PI/180,l=Math.cos(c)*o;this.resetStartPos.copy(this.camera.position),this.resetStartTarget.copy(this.controls.target),this.resetEndTarget.set(0,r,0),this.resetEndPos.set(Math.sin(n)*l,r+Math.sin(c)*o,Math.cos(n)*l),this.resetAnimDuration=1.35,this.resetAnimProgress=0}resetCamera(){this.lastRandomAzimuth=0,this.resetStartPos.copy(this.camera.position),this.resetStartTarget.copy(this.controls.target),this.resetEndPos.copy(Xo),window.innerWidth<640&&(this.resetEndPos.z=Math.max(24.5,640/Math.max(window.innerWidth,320)*18.5)),this.resetEndTarget.copy(Ua),this.resetAnimDuration=.65,this.resetAnimProgress=0}getPlannedCameraAzimuth(){const t=this.resetAnimProgress<1?this.resetEndPos:this.camera.position;return Math.atan2(t.x,t.z)}getTotalParticleCount(){return this.mainParticles.count+this.smartLogo.count+this.galaxyBase.count+this.ambientLayer.count+this.fireworks.getActiveParticleCount()+this.sparkBurst.getActiveCount()}triggerSparkAtClient(t,e,s="mouse"){const n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return;const a=performance.now(),o=s==="touch"?38:22;if(this.lastTapAnchor&&a-this.lastTapAnchor.t<=1500&&Math.hypot(t-this.lastTapAnchor.x,e-this.lastTapAnchor.y)<=o?(this.consecutiveTapCount+=1,this.lastTapAnchor.t=a):(this.consecutiveTapCount=1,this.lastTapAnchor={x:t,y:e,t:a}),this.consecutiveTapCount>=3){let l=0,u=0;for(let d=0;d<6;d++){const p=Math.random()*Math.PI*2,g=Math.sqrt(Math.random());if(l=Math.cos(p)*g*.46,u=Math.sin(p)*g*.36+.04,Math.hypot(l-this.lastRandomTapNdc.x,u-this.lastRandomTapNdc.y)>=.18)break}this.lastRandomTapNdc.set(l,u),this.tapNdc.set(l,u)}else{const l=(t-n.left)/n.width*2-1,u=1-(e-n.top)/n.height*2;this.tapNdc.set(Math.max(-.95,Math.min(.95,l)),Math.max(-.95,Math.min(.95,u)))}this.raycaster.setFromCamera(this.tapNdc,this.camera),this.camera.getWorldDirection(this.tapCamDir).negate();const h=n.height>n.width*1.1?5.25:4.85;this.tapPlane.setFromNormalAndCoplanarPoint(this.tapCamDir,new st(0,h,0)),this.raycaster.ray.intersectPlane(this.tapPlane,this.tapHitPoint)?(this.tapHitPoint.x=Math.max(-10,Math.min(10,this.tapHitPoint.x)),this.tapHitPoint.y=Math.max(.2,Math.min(11.2,this.tapHitPoint.y)),this.tapHitPoint.z=Math.max(-10,Math.min(10,this.tapHitPoint.z))):this.tapHitPoint.set(0,h,0),this.sparkBurst.emit(this.tapHitPoint,this.themeId),this.mainParticles.triggerClickPulse(this.tapHitPoint),this.smartLogo.triggerClickPulse(this.tapHitPoint),this.galaxyBase.triggerClickPulse(this.tapHitPoint),this.audio.playSpark(this.tapNdc.x*.55)}emitStatus(){if(!this.onStatusUpdate)return;const t=this.fireworks.getPhase(),e=t==="countdown"?"烟花倒计时":t==="show"?"新春烟花秀":Ns[this.shapeId];this.onStatusUpdate({particleCount:this.getTotalParticleCount(),themeId:this.themeId,themeName:_s[this.themeId].name,shapeId:this.shapeId,shapeLabel:e,fireworksPhase:t,fps:this.currentFps})}rebuildRenderTargets(t,e){this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose();const s=this.renderer.getContext(),a=this.renderer.capabilities.isWebGL2&&!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float"))?fs:xn;this.mainTarget=new vn(t,e,{type:a,minFilter:Te,magFilter:Te,wrapS:qe,wrapT:qe,depthBuffer:!0,stencilBuffer:!1});const o=Math.max(1,t>>2),r=Math.max(1,e>>2),h={type:a,minFilter:Te,magFilter:Te,wrapS:qe,wrapT:qe,depthBuffer:!1,stencilBuffer:!1};this.bloomA=new vn(o,r,h),this.bloomB=new vn(o,r,h)}renderWithBloom(){if(!this.mainTarget||!this.bloomA||!this.bloomB){this.renderer.setRenderTarget(null),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera);return}this.renderer.setRenderTarget(this.mainTarget),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.extractMat.uniforms.uScene.value=this.mainTarget.texture,this.postQuad.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.uTex.value=this.bloomA.texture,this.blurMat.uniforms.uStep.value.set(1/this.bloomA.width,0),this.postQuad.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.uTex.value=this.bloomB.texture,this.blurMat.uniforms.uStep.value.set(0,1/this.bloomA.height),this.postQuad.material=this.blurMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera),this.compositeMat.uniforms.uScene.value=this.mainTarget.texture,this.compositeMat.uniforms.uBloom.value=this.bloomA.texture,this.compositeMat.uniforms.uTime.value=this.elapsed,this.postQuad.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.canvas.removeEventListener("pointerdown",this.handleCanvasPointerDown),this.canvas.removeEventListener("pointermove",this.handleCanvasPointerMove),this.canvas.removeEventListener("pointerup",this.handleCanvasPointerUp),this.canvas.removeEventListener("pointercancel",this.handleCanvasPointerUp),this.canvas.removeEventListener("lostpointercapture",this.handleCanvasPointerUp),this.mainTarget?.dispose(),this.bloomA?.dispose(),this.bloomB?.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.postQuad.geometry.dispose(),this.mainParticles.dispose(),this.smartLogo.dispose(),this.galaxyBase.dispose(),this.ambientLayer.dispose(),this.fireworks.dispose(),this.sparkBurst.dispose(),this.audio.dispose(),this.controls.dispose(),this.renderer.dispose()}}const Al="cny2027_fireworks_words",qo=["2027","新年快乐","丁未大吉","三阳开泰"];class F_{constructor(t){W(this,"manager");W(this,"greetingEl");W(this,"toastEl");W(this,"toolbarEl");W(this,"btnShowToolbar");W(this,"btnSound");W(this,"btnAutoCycle");W(this,"btnRotate");W(this,"btnFireworks");W(this,"shapeButtons",new Map);W(this,"themeDots",new Map);W(this,"qualitySelect");W(this,"visitorStatusEl");W(this,"statusTextEl");W(this,"modalBackdrop");W(this,"modalTextarea");W(this,"btnNebulaCar");W(this,"nebulaCarLabelEl");W(this,"carModalBackdrop");W(this,"carModalCloseBtn");W(this,"carModalTitleEl");W(this,"carModalDescEl");W(this,"carOptionButtons",new Map);W(this,"carPickerRequired",!1);W(this,"disclaimerBackdrop");W(this,"toolbarExpanded",!1);W(this,"toastTimer",0);W(this,"handleKeydown",t=>{if(!this.disclaimerBackdrop.classList.contains("is-hidden")){t.key==="Escape"&&this.closeDisclaimerModal();return}if(!this.carModalBackdrop.classList.contains("is-hidden")){t.key==="Escape"&&!this.carPickerRequired&&this.closeCarPickerModal();return}const e=t.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable))return;const s=t.key.toLowerCase();if(t.code==="Space"){t.preventDefault();const n=this.manager.toggleAutoRotate();this.btnRotate.textContent=n?"❚❚":"▶",this.showToast(n?"已继续自动旋转":"已暂停自动旋转")}else if(s==="a"){const n=this.manager.toggleAutoCycleShapes();this.syncAutoCycle(n),this.showToast(n?"已开启形态自动切换（每 7 秒）":"已关闭形态自动切换")}else if(s==="n"&&this.manager.audio.getTrackCount()>1){const n=this.manager.audio.nextTrack();this.renderSoundIcon(!0),this.showToast(`正在播放：${n.name}`)}else if(s==="h")this.setToolbarExpanded(!this.toolbarExpanded);else if(s==="i")this.manager.replayIntro(),this.syncActiveShape("lantern"),this.showToast("重播星河聚灯开场动画");else if(s==="x"){const n=Si.indexOf(this.manager.getShapeId()),a=Si[(n+1)%Si.length];this.manager.setShape(a),this.syncActiveShape(a),this.showToast(`形态切换：${Ns[a]}`)}else s==="r"?(this.manager.resetCamera(),this.showToast("视角已重置")):s==="f"?this.toggleFullscreen():s==="m"&&this.handleToggleSound()});this.manager=t,this.greetingEl=document.getElementById("greeting"),this.toastEl=document.getElementById("toast"),this.restoreSavedPreferences();const e=document.createElement("div");e.className="top-corner-actions",this.btnShowToolbar=document.createElement("button"),this.btnShowToolbar.id="btn-toolbar-show",this.btnShowToolbar.type="button",this.btnShowToolbar.className="corner-btn",this.btnShowToolbar.setAttribute("aria-label","展开更多设置"),this.btnShowToolbar.title="展开更多控制 (H)",this.btnShowToolbar.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg><span>更多</span>',this.btnShowToolbar.addEventListener("click",()=>this.setToolbarExpanded(!0));const s=document.createElement("button");s.id="btn-music-next",s.type="button",s.className="corner-btn",s.setAttribute("aria-label","换歌"),s.title="切换下一首新春乐曲 (N)",s.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg><span>换歌</span>',s.addEventListener("click",()=>{const _=this.manager.audio.nextTrack();this.renderSoundIcon(!0),this.showToast(`正在播放：${_.name}`)}),this.btnSound=document.createElement("button"),this.btnSound.id="btn-sound",this.btnSound.type="button",this.btnSound.className="corner-btn icon-only",this.btnSound.setAttribute("aria-label","切换新春音乐与音效"),this.renderSoundIcon(this.manager.audio.isEnabled()),this.btnSound.addEventListener("click",()=>this.handleToggleSound()),this.manager.audio.setOnUnlock(_=>{this.renderSoundIcon(this.manager.audio.isEnabled()),this.showToast(`正在播放：${_}`)}),this.manager.audio.setOnTrackChange((_,O)=>{this.renderSoundIcon(this.manager.audio.isEnabled()),this.manager.audio.isEnabled()&&this.showToast(O==="fireworks"?`烟花秀配乐：${_}`:`顺序播放：${_}`)}),e.append(this.btnShowToolbar,s,this.btnSound),document.body.appendChild(e),this.toolbarEl=document.createElement("div"),this.toolbarEl.className="toolbar is-collapsed",this.toolbarEl.setAttribute("role","toolbar"),this.toolbarEl.setAttribute("aria-label","星河灯岁控制栏");const n=document.createElement("div");n.className="toolbar-row",this.btnRotate=this.createToolbarButton("❚❚","暂停/继续自动旋转 (Space)"),this.btnRotate.id="btn-rotate",this.btnRotate.addEventListener("click",()=>{const _=this.manager.toggleAutoRotate();this.btnRotate.textContent=_?"❚❚":"▶",this.showToast(_?"已继续自动旋转":"已暂停自动旋转")});const a=this.createToolbarButton("✦","重播星河聚合开场动画 (I)");a.id="btn-replay",a.addEventListener("click",()=>{this.manager.replayIntro(),this.syncActiveShape("lantern"),this.showToast("重播星河聚灯开场动画")});const o=document.createElement("div");o.className="shape-group",o.setAttribute("role","group"),o.setAttribute("aria-label","3D 粒子形态切换"),this.btnAutoCycle=document.createElement("button"),this.btnAutoCycle.id="btn-auto-cycle",this.btnAutoCycle.type="button",this.btnAutoCycle.className="tb-btn cycle-icon-btn active",this.btnAutoCycle.title="自动循环切换形态（每 7 秒）(A)",this.btnAutoCycle.setAttribute("aria-label","自动循环切换形态（每 7 秒）"),this.btnAutoCycle.setAttribute("aria-pressed","true"),this.btnAutoCycle.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',this.btnAutoCycle.addEventListener("click",()=>{const _=this.manager.toggleAutoCycleShapes();this.syncAutoCycle(_),this.showToast(_?"已开启形态自动循环（每 7 秒）":"已关闭形态自动循环")}),o.appendChild(this.btnAutoCycle);const r=document.createElement("span");r.className="shape-group-sep",r.setAttribute("aria-hidden","true"),o.appendChild(r);for(const _ of Si){const O=this.createToolbarButton(Ns[_],`切换为${Ns[_]} (X 轮换)`);O.dataset.shape=_,_==="lantern"&&O.classList.add("active"),O.addEventListener("click",()=>{this.manager.setShape(_),this.syncActiveShape(_),this.showToast(`形态切换：${Ns[_]}`)}),this.shapeButtons.set(_,O),o.appendChild(O)}this.btnFireworks=this.createToolbarButton("烟花秀","触发 3-2-1 粒子倒计时与新春文字烟花秀"),this.btnFireworks.id="btn-fireworks",this.btnFireworks.addEventListener("click",()=>{this.manager.toggleFireworks()});const h=this.createToolbarButton("烟花词","自定义烟花轮播文字");h.id="btn-words",h.addEventListener("click",()=>this.openWordsModal());const c=document.createElement("div");c.id="theme-group",c.className="theme-group",c.setAttribute("role","group"),c.setAttribute("aria-label","国风配色主题");for(const _ of Bg){const O=_s[_],j=document.createElement("button");j.type="button",j.className="theme-dot"+(_==="crimsonGold"?" active":""),j.style.background=O.dotGradient,j.title=`主题：${O.name}`,j.setAttribute("aria-label",O.name),j.addEventListener("click",()=>{this.manager.setTheme(_),this.syncActiveTheme(_),this.showToast(`主题配色：${O.name}`)}),this.themeDots.set(_,j),c.appendChild(j)}const l=document.createElement("label");l.className="quality-wrap",l.textContent="画质",this.qualitySelect=document.createElement("select"),this.qualitySelect.id="select-quality",this.qualitySelect.className="quality-select",this.qualitySelect.setAttribute("aria-label","渲染画质");for(const _ of Object.values(Or)){const O=document.createElement("option");O.value=_.id,O.textContent=_.label,_.id==="medium"&&(O.selected=!0),this.qualitySelect.appendChild(O)}this.qualitySelect.addEventListener("change",()=>{const _=this.qualitySelect.value;this.manager.setQuality(_),this.showToast(`渲染画质已切换为「${Or[_].label}」`)}),l.appendChild(this.qualitySelect);const u=this.createToolbarButton("重置","重置 3D 观察视角 (R)");u.id="btn-reset",u.addEventListener("click",()=>{this.manager.resetCamera(),this.showToast("视角已重置")});const d=this.createToolbarButton("全屏","切换全屏观赏 (F)");d.id="btn-full",d.addEventListener("click",()=>this.toggleFullscreen());const p=document.createElement("button");p.id="btn-toolbar-hide",p.type="button",p.className="toolbar-close-btn",p.title="关闭更多菜单 (H)",p.setAttribute("aria-label","关闭更多菜单"),p.textContent="X",p.addEventListener("click",()=>this.setToolbarExpanded(!1)),n.append(this.btnRotate,a,this.createDivider(),o,this.createDivider(),this.btnFireworks,h,this.createDivider(),c,this.createDivider(),l,this.createDivider(),u,d);const g=document.createElement("div");g.className="toolbar-status-row",this.visitorStatusEl=document.createElement("span"),this.visitorStatusEl.id="visitor-status",this.visitorStatusEl.className="visitor-status is-hidden",this.visitorStatusEl.setAttribute("aria-live","polite"),this.statusTextEl=document.createElement("span"),this.statusTextEl.id="status",this.statusTextEl.className="status-text",this.statusTextEl.textContent="90,824 粒子 · 60 FPS",g.append(this.visitorStatusEl,this.statusTextEl),this.toolbarEl.append(p,n,g),document.body.appendChild(this.toolbarEl);const M=document.createElement("div");M.className="shortcut-hint",M.setAttribute("aria-hidden","true"),M.textContent="拖拽旋转 · 滚轮缩放 · 快捷键 A 自动轮播 / Space 暂停 / X 切形态 / N 换歌 / M 静音 / H 收起",document.body.appendChild(M),this.modalBackdrop=document.createElement("div"),this.modalBackdrop.className="modal-backdrop is-hidden";const m=document.createElement("div");m.className="modal-card",m.innerHTML=`
      <div class="modal-header">
        <h2 class="modal-title">自定义新春烟花文字</h2>
        <button type="button" class="modal-close" aria-label="关闭">&times;</button>
      </div>
      <p class="modal-desc">每行输入一个烟花词语（建议 2~6 字），开启烟花秀时将在夜空中依次绽放粒子文字烟花。</p>
    `,this.modalTextarea=document.createElement("textarea"),this.modalTextarea.className="modal-textarea",this.modalTextarea.placeholder=qo.join(`
`);const f=document.createElement("div");f.className="modal-actions";const A=document.createElement("button");A.type="button",A.className="modal-btn",A.textContent="恢复默认",A.addEventListener("click",()=>{this.modalTextarea.value=qo.join(`
`)});const b=document.createElement("button");b.type="button",b.className="modal-btn primary",b.textContent="保存并燃放",b.addEventListener("click",()=>{const _=this.modalTextarea.value.split(/[\n,，、]+/).map(j=>j.trim()).filter(Boolean),O=_.length>0?_:qo;this.manager.fireworks.setWords(O);try{localStorage.setItem(Al,JSON.stringify(O))}catch{}this.closeWordsModal(),this.manager.fireworks.isRunning()?this.showToast("已更新烟花文字序列"):this.manager.toggleFireworks()}),f.append(A,b),m.append(this.modalTextarea,f),this.modalBackdrop.appendChild(m),document.body.appendChild(this.modalBackdrop),m.querySelector(".modal-close")?.addEventListener("click",()=>this.closeWordsModal()),this.modalBackdrop.addEventListener("click",_=>{_.target===this.modalBackdrop&&this.closeWordsModal()}),this.btnNebulaCar=document.createElement("button"),this.btnNebulaCar.id="btn-nebula-car",this.btnNebulaCar.type="button",this.btnNebulaCar.className="nebula-car-btn is-hidden",this.btnNebulaCar.setAttribute("aria-label","选择 smart 车型"),this.btnNebulaCar.innerHTML=`
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 14l1.7-4.5A2.5 2.5 0 0 1 9 8h6a2.5 2.5 0 0 1 2.3 1.5L19 14"/>
        <path d="M3.5 14h17a1.5 1.5 0 0 1 1.5 1.5v2a1 1 0 0 1-1 1h-1.5"/>
        <path d="M3.5 14A1.5 1.5 0 0 0 2 15.5v2a1 1 0 0 0 1 1h1.5"/>
        <circle cx="7.2" cy="18.2" r="1.8"/>
        <circle cx="16.8" cy="18.2" r="1.8"/>
        <path d="M9 18.2h6"/>
      </svg>
      <span class="nebula-car-prefix">选择车型</span>
      <span class="nebula-car-sep" aria-hidden="true">·</span>
      <span class="nebula-car-current">smart 精灵 #5</span>
    `,this.nebulaCarLabelEl=this.btnNebulaCar.querySelector(".nebula-car-current"),this.btnNebulaCar.addEventListener("click",()=>this.openCarPickerModal(!1)),document.body.appendChild(this.btnNebulaCar),this.carModalBackdrop=document.createElement("div"),this.carModalBackdrop.id="car-picker-modal",this.carModalBackdrop.className="car-modal-backdrop is-hidden",this.carModalBackdrop.setAttribute("role","dialog"),this.carModalBackdrop.setAttribute("aria-modal","true"),this.carModalBackdrop.setAttribute("aria-labelledby","car-modal-title");const S=document.createElement("div");S.className="car-modal-card";const X=document.createElement("div");X.className="car-modal-header";const I=document.createElement("div");I.className="car-modal-title-wrap";const R=document.createElement("div");R.className="car-modal-kicker",R.textContent="2027 丁未新春 · smart 全系星河定制",this.carModalTitleEl=document.createElement("h2"),this.carModalTitleEl.id="car-modal-title",this.carModalTitleEl.className="car-modal-title",this.carModalTitleEl.textContent="请选择您的专属车型",I.append(R,this.carModalTitleEl),this.carModalCloseBtn=document.createElement("button"),this.carModalCloseBtn.type="button",this.carModalCloseBtn.className="car-modal-close",this.carModalCloseBtn.setAttribute("aria-label","关闭车型选择"),this.carModalCloseBtn.textContent="X",this.carModalCloseBtn.addEventListener("click",()=>this.closeCarPickerModal()),X.append(I,this.carModalCloseBtn),this.carModalDescEl=document.createElement("p"),this.carModalDescEl.className="car-modal-desc",this.carModalDescEl.textContent="一键点选即刻记忆偏好，您的座驾将在「星云散开」星河中化作流沙金 3D 粒子闪耀登场。";const U=document.createElement("div");U.className="car-option-list",U.setAttribute("role","listbox"),U.setAttribute("aria-label","smart 全部车型列表");for(const _ of Ug){const O=si[_],j=document.createElement("button");j.type="button",j.className="car-option-btn",j.dataset.car=_,j.setAttribute("role","option"),j.innerHTML=`
        <span class="car-option-badge">${O.badge}</span>
        <span class="car-option-info">
          <span class="car-option-name">${O.name}</span>
          <span class="car-option-tagline">${O.tagline}</span>
        </span>
        <span class="car-option-check" aria-hidden="true">当前已选</span>
      `,j.addEventListener("click",()=>this.handleSelectCar(_)),this.carOptionButtons.set(_,j),U.appendChild(j)}S.append(X,this.carModalDescEl,U),this.carModalBackdrop.appendChild(S),document.body.appendChild(this.carModalBackdrop),this.carModalBackdrop.addEventListener("click",_=>{_.target===this.carModalBackdrop&&!this.carPickerRequired&&this.closeCarPickerModal()}),this.disclaimerBackdrop=document.createElement("div"),this.disclaimerBackdrop.id="disclaimer-modal",this.disclaimerBackdrop.className="disclaimer-backdrop is-hidden",this.disclaimerBackdrop.setAttribute("role","dialog"),this.disclaimerBackdrop.setAttribute("aria-modal","true"),this.disclaimerBackdrop.setAttribute("aria-labelledby","disclaimer-title");const T=document.createElement("div");T.className="disclaimer-card",T.innerHTML=`
      <div class="disclaimer-header">
        <div class="disclaimer-title-wrap">
          <div class="disclaimer-kicker">NOTICE · 非商业个人创意作品</div>
          <h2 id="disclaimer-title" class="disclaimer-title">免责声明</h2>
        </div>
        <button type="button" class="car-modal-close" aria-label="关闭免责声明">X</button>
      </div>
      <div class="disclaimer-body">
        <p>本页面由个人出于兴趣爱好与技术探索制作，仅用于新春祝福与创意交流，<strong>不涉及任何商业盈利及商业推广用途</strong>，亦非任何品牌的官方网站或合作项目。</p>
        <p>页面中呈现的品牌标识、车型外观元素及经典乐曲旋律等，其商标权、著作权及其他相关权益均归原品牌方与原权利人所有。</p>
        <p>若本页面内容在无意中侵犯了您的合法权益，烦请通过以下方式告知，我将在核实后第一时间修改或下架处理。</p>
      </div>
      <div class="disclaimer-contact">
        <span class="disclaimer-contact-label">联系反馈</span>
        <a
          class="disclaimer-contact-link"
          href="https://github.com/yesmagic/cny2027star/issues/new"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub Issues 反馈通道</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        </a>
      </div>
      <div class="disclaimer-actions">
        <button type="button" class="modal-btn primary disclaimer-ok-btn">我知道了</button>
      </div>
    `,this.disclaimerBackdrop.appendChild(T),document.body.appendChild(this.disclaimerBackdrop),document.getElementById("btn-disclaimer")?.addEventListener("click",()=>{this.openDisclaimerModal()}),T.querySelector(".car-modal-close")?.addEventListener("click",()=>this.closeDisclaimerModal()),T.querySelector(".disclaimer-ok-btn")?.addEventListener("click",()=>this.closeDisclaimerModal()),this.disclaimerBackdrop.addEventListener("click",_=>{_.target===this.disclaimerBackdrop&&this.closeDisclaimerModal()}),window.addEventListener("keydown",this.handleKeydown),document.getElementById("scene")?.addEventListener("dblclick",()=>{this.manager.resetCamera(),this.showToast("视角已重置")})}createToolbarButton(t,e){const s=document.createElement("button");return s.type="button",s.className="tb-btn",s.textContent=t,s.title=e,s}createDivider(){const t=document.createElement("span");return t.className="toolbar-divider",t.setAttribute("aria-hidden","true"),t}restoreSavedPreferences(){try{const t=localStorage.getItem(Al);if(t){const e=JSON.parse(t);Array.isArray(e)&&e.length>0&&this.manager.fireworks.setWords(e.map(String))}}catch{}}renderSoundIcon(t){const e=this.manager.audio.getCurrentTrack().name;this.btnSound.classList.toggle("active",t),this.btnSound.setAttribute("aria-pressed",String(t)),this.btnSound.title=t?`新春音乐与音效已开启 · ${e}（点击静音 / M）`:"点击开启中国风新春音乐与烟花音效 (M)",this.btnSound.innerHTML=t?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13" opacity="0.45"/><circle cx="6" cy="18" r="3" opacity="0.45"/><circle cx="18" cy="16" r="3" opacity="0.45"/><line x1="3" y1="3" x2="21" y2="21"/></svg>'}handleToggleSound(){const t=this.manager.audio.toggle();this.renderSoundIcon(t),t?this.showToast(`正在播放：${this.manager.audio.getCurrentTrack().name}`):this.showToast("已关闭音乐与音效")}syncAutoCycle(t){this.btnAutoCycle.classList.toggle("active",t),this.btnAutoCycle.setAttribute("aria-pressed",String(t))}setToolbarExpanded(t){this.toolbarExpanded=t,this.toolbarEl.classList.toggle("is-collapsed",!t),this.btnShowToolbar.classList.toggle("is-hidden",t)}syncActiveShape(t){for(const[e,s]of this.shapeButtons)s.classList.toggle("active",e===t);this.updateGreetingVisibility(t,this.manager.fireworks.getPhase())}syncActiveTheme(t){for(const[e,s]of this.themeDots)s.classList.toggle("active",e===t)}syncFireworksPhase(t){const e=t!=="idle";this.btnFireworks.textContent=e?"停止烟花":"烟花秀",this.btnFireworks.classList.toggle("fireworks-active",e),this.btnFireworks.setAttribute("aria-pressed",String(e)),e?this.updateGreetingVisibility(this.manager.getShapeId(),t):this.syncActiveShape(this.manager.getShapeId())}updateGreetingVisibility(t,e){const s=t==="nebula"||e!=="idle";this.greetingEl.classList.toggle("is-hidden",s);const n=t==="nebula"&&e==="idle";this.btnNebulaCar.classList.toggle("is-hidden",!n)}syncSelectedCar(t){const e=si[t];this.nebulaCarLabelEl.textContent=e.name;for(const[s,n]of this.carOptionButtons){const a=s===t;n.classList.toggle("is-selected",a),n.setAttribute("aria-selected",String(a))}}openCarPickerModal(t){if(this.carPickerRequired=t,this.carModalBackdrop.classList.toggle("is-required",t),this.carModalCloseBtn.classList.toggle("is-hidden",t),t){this.carModalTitleEl.textContent="请选择您的专属车型",this.carModalDescEl.textContent="首次进入请先选择一款 smart 座驾（将自动记忆您的选择），随后开启 2027 新春星河之旅。";for(const[,e]of this.carOptionButtons)e.classList.remove("is-selected"),e.setAttribute("aria-selected","false")}else this.carModalTitleEl.textContent="切换 smart 展示车型",this.carModalDescEl.textContent="一键选中即刻切换当前星云座驾，并自动更新本地记忆。",this.syncSelectedCar(this.manager.getCarId());this.manager.setModalPauseAutoCycle(!0),this.carModalBackdrop.classList.remove("is-hidden")}closeCarPickerModal(){this.carPickerRequired||(this.carModalBackdrop.classList.add("is-hidden"),this.manager.setModalPauseAutoCycle(!1))}handleSelectCar(t){const e=this.carPickerRequired;Og(t),this.manager.setCarModel(t),this.syncSelectedCar(t),this.carPickerRequired=!1,this.carModalBackdrop.classList.add("is-hidden"),this.manager.setModalPauseAutoCycle(!1),e?(this.manager.audio.markSceneReady(),this.showToast(`已选定专属座驾：${si[t].name}`)):this.showToast(`已切换为 ${si[t].name}`)}updateStatus(t){this.statusTextEl.textContent=`${t.particleCount.toLocaleString("en-US")} 粒子 · ${t.fps} FPS`}updateVisitorCount(t,e){const s=t.toLocaleString("en-US"),n=e?'<span class="visitor-preview-tag">（本地预览）</span>':"";this.visitorStatusEl.innerHTML=`<span class="visitor-dot" aria-hidden="true">✦</span>已有 <strong class="visitor-uv-num">${s}</strong> 位访客${n}`,this.visitorStatusEl.classList.remove("is-hidden")}showToast(t){this.toastEl.textContent=t,this.toastEl.classList.add("is-visible"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible")},2200)}openWordsModal(){this.modalTextarea.value=this.manager.fireworks.getWords().join(`
`),this.modalBackdrop.classList.remove("is-hidden"),this.modalTextarea.focus()}closeWordsModal(){this.modalBackdrop.classList.add("is-hidden")}openDisclaimerModal(){this.manager.setModalPauseAutoCycle(!0),this.disclaimerBackdrop.classList.remove("is-hidden")}closeDisclaimerModal(){this.disclaimerBackdrop.classList.add("is-hidden"),this.carModalBackdrop.classList.contains("is-hidden")&&this.manager.setModalPauseAutoCycle(!1)}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.()}}const Cl=["https://cn.vercount.one/js","https://events.vercount.one/js"],O_=3200,B_=1286;function k_(){const i=window.location.hostname;return i==="localhost"||i==="127.0.0.1"||i==="0.0.0.0"||i===""||i.endsWith(".local")}function z_(i){if(!i)return null;const t=i.replace(/[\s,，]+/g,"");if(!/^\d+$/.test(t))return null;const e=Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:null}function H_(i){if(k_()){const l=window.setTimeout(()=>{i(B_,!0)},180);return()=>window.clearTimeout(l)}let t=!1,e=null,s=0;const n=document.createElement("div");n.hidden=!0,n.setAttribute("aria-hidden","true");const a=document.createElement("span");a.id="vercount_value_site_uv",n.appendChild(a),document.body.appendChild(n);const o=()=>{window.clearTimeout(s),h.disconnect(),e&&e.parentNode&&(e.parentNode.removeChild(e),e=null),n.parentNode&&n.parentNode.removeChild(n)},r=()=>{if(t)return;const l=z_(a.textContent);l!==null&&(t=!0,i(l,!1),o())},h=new MutationObserver(()=>{r()});h.observe(a,{childList:!0,characterData:!0,subtree:!0});const c=l=>{if(t||l>=Cl.length){o();return}e&&e.parentNode&&e.parentNode.removeChild(e);const u=document.createElement("script");u.async=!0,u.defer=!0,u.src=Cl[l],e=u;const d=()=>{t||(window.clearTimeout(s),c(l+1))};u.onerror=d,s=window.setTimeout(d,O_),document.head.appendChild(u)};return c(0),()=>{t=!0,o()}}function G_(i){"fonts"in document&&Promise.all([document.fonts.load('400 120px "Ma Shan Zheng"',"春").catch(()=>[]),document.fonts.load('700 78px "Noto Serif SC"',"福吉春").catch(()=>[]),document.fonts.load('400 48px "ZCOOL XiaoWei"',"羊年大吉贰零贰柒").catch(()=>[])]).then(t=>{t.some(s=>Array.isArray(s)&&s.length>0)&&i.refreshTypography()})}function V_(){const i=document.getElementById("scene");if(!i)return;const t=Fg(),e=t===null;let s=null;const n=new N_({canvas:i,initialCarId:t??Ja,onStatusUpdate:a=>{s?.updateStatus(a)},onFireworksPhaseChange:a=>{s?.syncFireworksPhase(a)},onShapeChange:(a,o)=>{if(s?.syncActiveShape(a),o){const r={lantern:"星河宫灯",year2027:"2027",goat:"丁未吉羊",nebula:"星云散开"};s?.showToast(`自动切换形态：${r[a]}`)}},onCarChange:a=>{s?.syncSelectedCar(a)},onWordBurst:a=>{s?.showToast(`✦ ${a} ✦`)}});s=new F_(n),s.syncActiveShape(n.getShapeId()),s.syncActiveTheme(n.getThemeId()),s.syncSelectedCar(n.getCarId()),e&&s.openCarPickerModal(!0),requestAnimationFrame(()=>{e||n.audio.markSceneReady(),G_(n),H_((a,o)=>{s?.updateVisitorCount(a,o)})})}V_();
