/* Harbour Keep 3D Diorama Engine (tools/daily3d/), with three.js r170: MIT License, Copyright © 2010-2024 three.js authors, https://threejs.org */
(()=>{var hc="170";var Mh=0,Ic=1,Sh=2;var Hl=1,uc=2,Pn=3,Kn=0,ze=1,we=2,Zn=0,Wi=1,Pc=2,Lc=3,Dc=4,bh=5,fi=100,wh=101,Th=102,Eh=103,Ah=104,Ch=200,Rh=201,Ih=202,Ph=203,Go=204,Wo=205,Lh=206,Dh=207,Uh=208,Nh=209,Fh=210,Oh=211,Bh=212,zh=213,Vh=214,Xo=0,qo=1,Yo=2,$i=3,$o=4,Zo=5,Jo=6,Ko=7,Gl=0,kh=1,Hh=2,Jn=0,Gh=1,Wh=2,Xh=3,qh=4,Yh=5,$h=6,fc=7;var Wl=300,Zi=301,Ji=302,Es=303,Qo=304,no=306,Ke=1e3,mi=1001,jo=1002,fn=1003,Zh=1004;var Zs=1005;var xn=1006,lo=1007;var gi=1008;var Fn=1009,Xl=1010,ql=1011,As=1012,dc=1013,xi=1014,Dn=1015,Vs=1016,pc=1017,mc=1018,Ki=1020,Yl=35902,$l=1021,Zl=1022,un=1023,Jl=1024,Kl=1025,Xi=1026,Qi=1027,Ql=1028,gc=1029,jl=1030,xc=1031;var _c=1033,Sr=33776,br=33777,wr=33778,Tr=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,ra=37492,oa=37496,aa=37808,ca=37809,la=37810,ha=37811,ua=37812,fa=37813,da=37814,pa=37815,ma=37816,ga=37817,xa=37818,_a=37819,ya=37820,va=37821,Er=36492,Ma=36494,Sa=36495,th=36283,ba=36284,wa=36285,Ta=36286;var Ar=2300,Ea=2301,ho=2302,Uc=2400,Nc=2401,Fc=2402;var Jh=3200,Kh=3201;var eh=0,Qh=1,$n="",Oe="srgb",rs="srgb-linear",io="linear",he="srgb";var Ai=7680;var Oc=519,jh=512,tu=513,eu=514,nh=515,nu=516,iu=517,su=518,ru=519,Bc=35044;var zc="300 es",Un=2e3,Cr=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vc=1234567,vs=Math.PI/180,Cs=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function yc(i,t){return(i%t+t)%t}function ou(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function au(i,t,e){return i!==t?(e-i)/(t-i):0}function Ms(i,t,e){return(1-e)*i+e*t}function cu(i,t,e,n){return Ms(i,t,1-Math.exp(-e*n))}function lu(i,t=1){return t-Math.abs(yc(i,t*2)-t)}function hu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function du(i,t){return i+Math.random()*(t-i)}function pu(i){return i*(.5-Math.random())}function mu(i){i!==void 0&&(Vc=i);let t=Vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gu(i){return i*vs}function xu(i){return i*Cs}function _u(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),h=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae={DEG2RAD:vs,RAD2DEG:Cs,generateUUID:Si,clamp:be,euclideanModulo:yc,mapLinear:ou,inverseLerp:au,lerp:Ms,damp:cu,pingpong:lu,smoothstep:hu,smootherstep:uu,randInt:fu,randFloat:du,randFloatSpread:pu,seededRandom:mu,degToRad:gu,radToDeg:xu,isPowerOfTwo:_u,ceilPowerOfTwo:yu,floorPowerOfTwo:vu,setQuaternionFromProperEuler:Mu,normalize:Ge,denormalize:ki},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],v=s[4],y=s[7],N=s[2],C=s[5],E=s[8];return r[0]=o*_+a*M+c*N,r[3]=o*m+a*v+c*C,r[6]=o*p+a*y+c*E,r[1]=l*_+u*M+f*N,r[4]=l*m+u*v+f*C,r[7]=l*p+u*y+f*E,r[2]=h*_+d*M+g*N,r[5]=h*m+d*v+g*C,r[8]=h*p+d*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,g=e*f+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*l-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new Jt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=Rr("canvas");return i.style.display="block",i}var kc={};function _s(i){i in kc||(kc[i]=!0,console.warn(i))}function bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hc=[.64,.33,.3,.6,.15,.06],Gc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[rs]:{primaries:Hc,whitePoint:Wc,transfer:io,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:Hc,whitePoint:Wc,transfer:he,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Gc,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var Ci,Aa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ci===void 0&&(Ci=Rr("canvas")),Ci.width=t.width,Ci.height=t.height;let n=Ci.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ci}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fo(s[o].image)):r.push(fo(s[o]))}else r=fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Au=0,Qe=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=xn,o=gi,a=un,c=Fn,l=i.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Si(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Wl;Qe.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,N=(p+1)/2,C=(u+h)/4,E=(f+_)/4,R=(g+m)/4;return v>y&&v>N?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=E/n):y>N?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=R/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=E/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ir(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==h||l!==d||u!==g){let m=1-a,p=c*h+l*d+u*g+f*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let N=Math.sqrt(v),C=Math.atan2(N,p*M);m=Math.sin(m*C)/N,a=Math.sin(a*C)/N}let y=a*M;if(c=c*m+h*y,l=l*m+d*y,u=u*m+g*y,f=f*m+_*y,m===1-a){let N=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=N,l*=N,u*=N,f*=N}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*f+c*d-l*h,t[e+1]=c*g+u*h+l*f-a*d,t[e+2]=l*g+u*d+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},po=new F,Yc=new jn,_n=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Ks.subVectors(this.max,ds),Ri.subVectors(t.a,ds),Ii.subVectors(t.b,ds),Pi.subVectors(t.c,ds),Hn.subVectors(Ii,Ri),Gn.subVectors(Pi,Ii),ri.subVectors(Ri,Pi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ri.z,ri.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ri.z,0,-ri.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ri.y,ri.x,0];return!mo(e,Ri,Ii,Pi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,Ri,Ii,Pi,Ks))?!1:(Qs.crossVectors(Hn,Gn),e=[Qs.x,Qs.y,Qs.z],mo(e,Ri,Ii,Pi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},En=[new F,new F,new F,new F,new F,new F,new F,new F],cn=new F,Js=new _n,Ri=new F,Ii=new F,Pi=new F,Hn=new F,Gn=new F,ri=new F,ds=new F,Ks=new F,Qs=new F,oi=new F;function mo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){oi.fromArray(i,r);let a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),u=n.dot(oi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Cu=new _n,ps=new F,go=new F,ji=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(go)),this.expandByPoint(ps.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},An=new F,xo=new F,js=new F,Wn=new F,_o=new F,tr=new F,yo=new F,Rs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xo.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(xo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(js),a=Wn.dot(this.direction),c=-Wn.dot(js),l=Wn.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=r*u,f>=0)if(h>=-g)if(h<=g){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xo).addScaledVector(js,h),d}intersectSphere(t,e){An.subVectors(t.center,this.origin);let n=An.dot(this.direction),s=An.dot(An)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,n,s,r){_o.subVectors(e,t),tr.subVectors(n,t),yo.crossVectors(_o,tr);let o=this.direction.dot(yo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);let c=a*this.direction.dot(tr.crossVectors(Wn,tr));if(c<0)return null;let l=a*this.direction.dot(_o.cross(Wn));if(l<0||c+l>o)return null;let u=-a*Wn.dot(yo);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,h,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,h,d,g,_,m)}set(t,e,n,s,r,o,a,c,l,u,f,h,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),o=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,g=a*u,_=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=h-_*l,e[9]=-a*c,e[2]=_-h*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*u,d=c*f,g=l*u,_=l*f;e[0]=h+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*u,d=c*f,g=l*u,_=l*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*u,d=o*f,g=a*u,_=a*f;e[0]=c*u,e[4]=g*l-d,e[8]=h*l+_,e[1]=c*f,e[5]=_*l+h,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-h*f,e[8]=g*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+g,e[10]=h-_*f}else if(t.order==="XZY"){let h=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+_,e[5]=o*u,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Iu)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Xn.crossVectors(n,Ze),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Xn.crossVectors(n,Ze)),Xn.normalize(),er.crossVectors(Ze,Xn),s[0]=Xn.x,s[4]=er.x,s[8]=Ze.x,s[1]=Xn.y,s[5]=er.y,s[9]=Ze.y,s[2]=Xn.z,s[6]=er.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],v=n[7],y=n[11],N=n[15],C=s[0],E=s[4],R=s[8],w=s[12],b=s[1],D=s[5],G=s[9],H=s[13],Y=s[2],$=s[6],W=s[10],rt=s[14],z=s[3],ct=s[7],_t=s[11],pt=s[15];return r[0]=o*C+a*b+c*Y+l*z,r[4]=o*E+a*D+c*$+l*ct,r[8]=o*R+a*G+c*W+l*_t,r[12]=o*w+a*H+c*rt+l*pt,r[1]=u*C+f*b+h*Y+d*z,r[5]=u*E+f*D+h*$+d*ct,r[9]=u*R+f*G+h*W+d*_t,r[13]=u*w+f*H+h*rt+d*pt,r[2]=g*C+_*b+m*Y+p*z,r[6]=g*E+_*D+m*$+p*ct,r[10]=g*R+_*G+m*W+p*_t,r[14]=g*w+_*H+m*rt+p*pt,r[3]=M*C+v*b+y*Y+N*z,r[7]=M*E+v*D+y*$+N*ct,r[11]=M*R+v*G+y*W+N*_t,r[15]=M*w+v*H+y*rt+N*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*d-n*c*d)+_*(+e*c*d-e*l*h+r*o*h-s*o*d+s*l*u-r*c*u)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*f+e*a*h+s*o*f-n*o*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=f*m*l-_*h*l+_*c*d-a*m*d-f*c*p+a*h*p,v=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,y=u*_*l-g*f*l+g*a*d-o*_*d-u*a*p+o*f*p,N=g*f*c-u*_*c-g*a*h+o*_*h+u*a*m-o*f*m,C=e*M+n*v+s*y+r*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/C;return t[0]=M*E,t[1]=(_*h*r-f*m*r-_*s*d+n*m*d+f*s*p-n*h*p)*E,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*E,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*d-n*c*d)*E,t[4]=v*E,t[5]=(u*m*r-g*h*r+g*s*d-e*m*d-u*s*p+e*h*p)*E,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*E,t[7]=(o*h*r-u*c*r+u*s*l-e*h*l-o*s*d+e*c*d)*E,t[8]=y*E,t[9]=(g*f*r-u*_*r-g*n*d+e*_*d+u*n*p-e*f*p)*E,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*d-e*a*d)*E,t[12]=N*E,t[13]=(u*_*s-g*f*s+g*n*h-e*_*h-u*n*m+e*f*m)*E,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*E,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*h+e*a*h)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,g=r*f,_=o*u,m=o*f,p=a*f,M=c*l,v=c*u,y=c*f,N=n.x,C=n.y,E=n.z;return s[0]=(1-(_+p))*N,s[1]=(d+y)*N,s[2]=(g-v)*N,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(h+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+v)*E,s[9]=(m-M)*E,s[10]=(1-(h+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),a=Li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);let l=1/r,u=1/o,f=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,e.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Un){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),d,g;if(a===Un)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Un){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(o-r),h=(e+t)*l,d=(n+s)*u,g,_;if(a===Un)g=(o+r)*f,_=-2*f;else if(a===Cr)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new F,ln=new me,Ru=new F(0,0,0),Iu=new F(1,1,1),Xn=new F,er=new F,Ze=new F,$c=new me,Zc=new jn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,Jc=new F,Di=new jn,Cn=new me,nr=new F,ms=new F,Lu=new F,Du=new jn,Kc=new F(1,0,0),Qc=new F(0,1,0),jc=new F(0,0,1),tl={type:"added"},Uu={type:"removed"},Ui={type:"childadded",child:null},vo={type:"childremoved",child:null},Ve=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new yn,n=new jn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.multiply(Di),this}rotateOnWorldAxis(t,e){return Di.setFromAxisAngle(t,e),this.quaternion.premultiply(Di),this}rotateX(t){return this.rotateOnAxis(Kc,t)}rotateY(t){return this.rotateOnAxis(Qc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kc,t)}translateY(t){return this.translateOnAxis(Qc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(ms,nr,this.up):Cn.lookAt(nr,ms,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Cn),this.quaternion.premultiply(Di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uu),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tl),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new F(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new F,Rn=new F,Mo=new F,In=new F,Ni=new F,Fi=new F,el=new F,So=new F,bo=new F,wo=new F,To=new ue,Eo=new ue,Ao=new ue,di=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),Rn.subVectors(n,e),Mo.subVectors(t,e);let o=hn.dot(hn),a=hn.dot(Rn),c=hn.dot(Mo),l=Rn.dot(Rn),u=Rn.dot(Mo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(o,In.y),c.addScaledVector(a,In.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(To,r.x),o.addScaledVector(Eo,r.y),o.addScaledVector(Ao,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),Rn.subVectors(t,e),hn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),hn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),So.subVectors(t,n);let c=Ni.dot(So),l=Fi.dot(So);if(c<=0&&l<=0)return e.copy(n);bo.subVectors(t,s);let u=Ni.dot(bo),f=Fi.dot(bo);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ni,o);wo.subVectors(t,r);let d=Ni.dot(wo),g=Fi.dot(wo);if(g>=0&&d<=g)return e.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fi,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return el.subVectors(r,s),a=(f-u)/(f-u+(d-g)),e.copy(s).addScaledVector(el,a);let p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=yc(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Co(o,r,t+1/3),this.g=Co(o,r,t),this.b=Co(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ne.fromWorkingColorSpace(Fe.copy(this),t),Math.round(be(Fe.r*255,0,255))*65536+Math.round(be(Fe.g*255,0,255))*256+Math.round(be(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){ne.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(ir);let n=Ms(qn.h,ir.h,e),s=Ms(qn.s,ir.s,e),r=Ms(qn.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Wt;Wt.NAMES=sh;var Nu=0,ti=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Si(),this.name="",this.blending=Wi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ei=class extends ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new F,sr=new xt,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}};var Lr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,en=new me,Ro=new Ve,Oi=new F,Je=new _n,gs=new _n,Pe=new F,De=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Je.min,gs.min),Je.expandByPoint(Pe),Pe.addVectors(Je.max,gs.max),Je.expandByPoint(Pe)):(Je.expandByPoint(gs.min),Je.expandByPoint(gs.max))}Je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pe.fromBufferAttribute(a,l),c&&(Oi.fromBufferAttribute(t,l),Pe.add(Oi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new F,c[R]=new F;let l=new F,u=new F,f=new F,h=new xt,d=new xt,g=new xt,_=new F,m=new F;function p(R,w,b){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),h.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),a[R].add(_),a[w].add(_),a[b].add(_),c[R].add(m),c[w].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let b=M[R],D=b.start,G=b.count;for(let H=D,Y=D+G;H<Y;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new F,y=new F,N=new F,C=new F;function E(R){N.fromBufferAttribute(s,R),C.copy(N);let w=a[R];v.copy(w),v.sub(N.multiplyScalar(N.dot(w))).normalize(),y.crossVectors(C,w);let D=y.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,w=M.length;R<w;++R){let b=M[R],D=b.start,G=b.count;for(let H=D,Y=D+G;H<Y;H+=3)E(t.getX(H+0)),E(t.getX(H+1)),E(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,f=new F;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new qe(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=t(h,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nl=new me,ai=new Rs,rr=new ji,il=new F,or=new F,ar=new F,cr=new F,Io=new F,lr=new F,sl=new F,hr=new F,Le=class extends Ve{constructor(t=new De,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Io.fromBufferAttribute(f,t),o?lr.addScaledVector(Io,u):lr.addScaledVector(Io.sub(e),u))}e.add(lr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(rr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(rr,il)===null||ai.origin.distanceToSquared(il)>(t.far-t.near)**2))&&(nl.copy(r).invert(),ai.copy(t.ray).applyMatrix4(nl),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,N=v;y<N;y+=3){let C=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);s=ur(this,p,t,n,l,u,f,C,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=ur(this,o,t,n,l,u,f,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,N=v;y<N;y+=3){let C=y,E=y+1,R=y+2;s=ur(this,p,t,n,l,u,f,C,E,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let M=m,v=m+1,y=m+2;s=ur(this,o,t,n,l,u,f,M,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ou(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Kn,a),c===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(hr);return l<e.near||l>e.far?null:{distance:l,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,or),i.getVertexPosition(c,ar),i.getVertexPosition(l,cr);let u=Ou(i,t,e,n,or,ar,cr,sl);if(u){let f=new F;di.getBarycoord(sl,or,ar,cr,f),s&&(u.uv=di.getInterpolatedAttribute(s,a,c,l,f,new xt)),r&&(u.uv1=di.getInterpolatedAttribute(r,a,c,l,f,new xt)),o&&(u.normal=di.getInterpolatedAttribute(o,a,c,l,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new F,materialIndex:0};di.getNormal(or,ar,cr,h.normal),u.face=h,u.barycoord=f}return u}var ye=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(f,2));function g(_,m,p,M,v,y,N,C,E,R,w){let b=y/E,D=N/R,G=y/2,H=N/2,Y=C/2,$=E+1,W=R+1,rt=0,z=0,ct=new F;for(let _t=0;_t<W;_t++){let pt=_t*D-H;for(let ft=0;ft<$;ft++){let Nt=ft*b-G;ct[_]=Nt*M,ct[m]=pt*v,ct[p]=Y,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=C>0?1:-1,u.push(ct.x,ct.y,ct.z),f.push(ft/E),f.push(1-_t/R),rt+=1}}for(let _t=0;_t<R;_t++)for(let pt=0;pt<E;pt++){let ft=h+pt+$*_t,Nt=h+pt+$*(_t+1),Z=h+(pt+1)+$*(_t+1),ot=h+(pt+1)+$*_t;c.push(ft,Nt,ot),c.push(Nt,Z,ot),z+=6}a.addGroup(d,z,w),d+=z,h+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var zu={clone:ts,merge:We},Vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ur=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new F,rl=new xt,ol=new xt,Be=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,rl,ol),e.subVectors(ol,rl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bi=-90,zi=1,Ia=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Bi,zi,t,e);r.layers=this.layers,this.add(r);let o=new Be(Bi,zi,t,e);o.layers=this.layers,this.add(o);let a=new Be(Bi,zi,t,e);a.layers=this.layers,this.add(a);let c=new Be(Bi,zi,t,e);c.layers=this.layers,this.add(c);let l=new Be(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nr=class extends Qe{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pa=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Zn});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=xn),new Ia(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Po=new F,Hu=new F,Gu=new Jt,Ln=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Po.subVectors(n,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new ji,fr=new F,Ps=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],v=s[14],y=s[15];if(n[0].setComponents(c-r,h-l,m-d,y-p).normalize(),n[1].setComponents(c+r,h+l,m+d,y+p).normalize(),n[2].setComponents(c+o,h+u,m+g,y+M).normalize(),n[3].setComponents(c-o,h-u,m-g,y-M).normalize(),n[4].setComponents(c-a,h-f,m-_,y-v).normalize(),e===Un)n[5].setComponents(c+a,h+f,m+_,y+v).normalize();else if(e===Cr)n[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wu(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let _=f[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ve=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-o;for(let v=0;v<l;v++){let y=v*f-r;g.push(y,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,y=M+l*(p+1),N=M+1+l*(p+1),C=M+1+l*p;d.push(v,y,C),d.push(y,N,C)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qu=`#ifdef USE_ALPHAHASH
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
#endif`,Yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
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
#endif`,Qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,of=`#ifdef USE_BUMPMAP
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mf=`#define PI 3.141592653589793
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
} // validated`,gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xf=`vec3 transformedNormal = objectNormal;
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
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wf=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Df=`#ifdef USE_GRADIENTMAP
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
}`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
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
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gf=`PhysicalMaterial material;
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
#endif`,Wf=`struct PhysicalMaterial {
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
}`,Xf=`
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
#endif`,qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ad=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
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
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Td=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Id=`float getShadowMask() {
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
}`,Pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ld=`#ifdef USE_SKINNING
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
#endif`,Dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qd=`uniform sampler2D t2D;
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,Qd=`#if DEPTH_PACKING == 3200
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
}`,jd=`#define DISTANCE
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
}`,t0=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,u0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,m0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
}`,x0=`#define TOON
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
}`,_0=`#define TOON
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
}`,y0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,S0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,w0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Xu,alphahash_pars_fragment:qu,alphamap_fragment:Yu,alphamap_pars_fragment:$u,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:Ku,aomap_pars_fragment:Qu,batching_pars_vertex:ju,batching_vertex:tf,begin_vertex:ef,beginnormal_vertex:nf,bsdfs:sf,iridescence_fragment:rf,bumpmap_pars_fragment:of,clipping_planes_fragment:af,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:lf,clipping_planes_vertex:hf,color_fragment:uf,color_pars_fragment:ff,color_pars_vertex:df,color_vertex:pf,common:mf,cube_uv_reflection_fragment:gf,defaultnormal_vertex:xf,displacementmap_pars_vertex:_f,displacementmap_vertex:yf,emissivemap_fragment:vf,emissivemap_pars_fragment:Mf,colorspace_fragment:Sf,colorspace_pars_fragment:bf,envmap_fragment:wf,envmap_common_pars_fragment:Tf,envmap_pars_fragment:Ef,envmap_pars_vertex:Af,envmap_physical_pars_fragment:Bf,envmap_vertex:Cf,fog_vertex:Rf,fog_pars_vertex:If,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:Df,lightmap_pars_fragment:Uf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Vf,lights_phong_fragment:kf,lights_phong_pars_fragment:Hf,lights_physical_fragment:Gf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Zf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Kf,map_fragment:Qf,map_pars_fragment:jf,map_particle_fragment:td,map_particle_pars_fragment:ed,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:od,morphtarget_pars_vertex:ad,morphtarget_vertex:cd,normal_fragment_begin:ld,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:fd,normal_vertex:dd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:xd,iridescence_pars_fragment:_d,opaque_fragment:yd,packing:vd,premultiplied_alpha_fragment:Md,project_vertex:Sd,dithering_fragment:bd,dithering_pars_fragment:wd,roughnessmap_fragment:Td,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:Cd,shadowmap_vertex:Rd,shadowmask_pars_fragment:Id,skinbase_vertex:Pd,skinning_pars_vertex:Ld,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Nd,specularmap_pars_fragment:Fd,tonemapping_fragment:Od,tonemapping_pars_fragment:Bd,transmission_fragment:zd,transmission_pars_fragment:Vd,uv_pars_fragment:kd,uv_pars_vertex:Hd,uv_vertex:Gd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:$d,cube_vert:Zd,cube_frag:Jd,depth_vert:Kd,depth_frag:Qd,distanceRGBA_vert:jd,distanceRGBA_frag:t0,equirect_vert:e0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:o0,meshlambert_vert:a0,meshlambert_frag:c0,meshmatcap_vert:l0,meshmatcap_frag:h0,meshnormal_vert:u0,meshnormal_frag:f0,meshphong_vert:d0,meshphong_frag:p0,meshphysical_vert:m0,meshphysical_frag:g0,meshtoon_vert:x0,meshtoon_frag:_0,points_vert:y0,points_frag:v0,shadow_vert:M0,shadow_frag:S0,sprite_vert:b0,sprite_frag:w0},Tt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},gn={basic:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:We([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:We([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:We([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:We([Tt.points,Tt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:We([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:We([Tt.common,Tt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:We([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:We([Tt.sprite,Tt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:We([Tt.common,Tt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:We([Tt.lights,Tt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};gn.physical={uniforms:We([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var dr={r:0,b:0,g:0},li=new yn,T0=new me;function E0(i,t,e,n,s,r,o){let a=new Wt(0),c=r===!0?0:1,l,u,f=null,h=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1,y=g(M);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let y=g(v);y&&(y.isCubeTexture||y.mapping===no)?(u===void 0&&(u=new Le(new ye(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ts(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),li.copy(v.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(li)),u.material.toneMapped=ne.getTransfer(y.colorSpace)!==he,(f!==y||h!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,h=y.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Le(new ve(2,2),new vn({name:"BackgroundMaterial",uniforms:ts(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ne.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(dr,rh(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m}}function A0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(b,D,G,H,Y){let $=!1,W=f(H,G,D);r!==W&&(r=W,l(r.object)),$=d(b,H,G,Y),$&&g(b,H,G,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(b,D,G,H),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,D,G){let H=G.wireframe===!0,Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let $=Y[D.id];$===void 0&&($={},Y[D.id]=$);let W=$[H];return W===void 0&&(W=h(c()),$[H]=W),W}function h(b){let D=[],G=[],H=[];for(let Y=0;Y<e;Y++)D[Y]=0,G[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:H,object:b,attributes:{},index:null}}function d(b,D,G,H){let Y=r.attributes,$=D.attributes,W=0,rt=G.getAttributes();for(let z in rt)if(rt[z].location>=0){let _t=Y[z],pt=$[z];if(pt===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),_t===void 0||_t.attribute!==pt||pt&&_t.data!==pt.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function g(b,D,G,H){let Y={},$=D.attributes,W=0,rt=G.getAttributes();for(let z in rt)if(rt[z].location>=0){let _t=$[z];_t===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor));let pt={};pt.attribute=_t,_t&&_t.data&&(pt.data=_t.data),Y[z]=pt,W++}r.attributes=Y,r.attributesNum=W,r.index=H}function _(){let b=r.newAttributes;for(let D=0,G=b.length;D<G;D++)b[D]=0}function m(b){p(b,0)}function p(b,D){let G=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;G[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),Y[b]!==D&&(i.vertexAttribDivisor(b,D),Y[b]=D)}function M(){let b=r.newAttributes,D=r.enabledAttributes;for(let G=0,H=D.length;G<H;G++)D[G]!==b[G]&&(i.disableVertexAttribArray(G),D[G]=0)}function v(b,D,G,H,Y,$,W){W===!0?i.vertexAttribIPointer(b,D,G,Y,$):i.vertexAttribPointer(b,D,G,H,Y,$)}function y(b,D,G,H){_();let Y=H.attributes,$=G.getAttributes(),W=D.defaultAttributeValues;for(let rt in $){let z=$[rt];if(z.location>=0){let ct=Y[rt];if(ct===void 0&&(rt==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),rt==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){let _t=ct.normalized,pt=ct.itemSize,ft=t.get(ct);if(ft===void 0)continue;let Nt=ft.buffer,Z=ft.type,ot=ft.bytesPerElement,Mt=Z===i.INT||Z===i.UNSIGNED_INT||ct.gpuType===dc;if(ct.isInterleavedBufferAttribute){let ut=ct.data,Ut=ut.stride,Bt=ct.offset;if(ut.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)p(z.location+Ot,ut.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let Ot=0;Ot<z.locationSize;Ot++)v(z.location+Ot,pt/z.locationSize,Z,_t,Ut*ot,(Bt+pt/z.locationSize*Ot)*ot,Mt)}else{if(ct.isInstancedBufferAttribute){for(let ut=0;ut<z.locationSize;ut++)p(z.location+ut,ct.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ut=0;ut<z.locationSize;ut++)m(z.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ut=0;ut<z.locationSize;ut++)v(z.location+ut,pt/z.locationSize,Z,_t,pt*ot,pt/z.locationSize*ut*ot,Mt)}}else if(W!==void 0){let _t=W[rt];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(z.location,_t);break;case 3:i.vertexAttrib3fv(z.location,_t);break;case 4:i.vertexAttrib4fv(z.location,_t);break;default:i.vertexAttrib1fv(z.location,_t)}}}}M()}function N(){R();for(let b in n){let D=n[b];for(let G in D){let H=D[G];for(let Y in H)u(H[Y].object),delete H[Y];delete D[G]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let G in D){let H=D[G];for(let Y in H)u(H[Y].object),delete H[Y];delete D[G]}delete n[b.id]}function E(b){for(let D in n){let G=n[D];if(G[b.id]===void 0)continue;let H=G[b.id];for(let Y in H)u(H[Y].object),delete H[Y];delete G[b.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function C0(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];e.update(d,n,1)}function c(l,u,f,h){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function R0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==un&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:N,maxSamples:C}}function I0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ln,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,v=M*4,y=p.clippingState||null;c.value=y,y=u(g,h,v,d);for(let N=0;N!==v;++N)y[N]=e[N];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)o.copy(f[v]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function P0(i){let t=new WeakMap;function e(o,a){return a===Es?o.mapping=Zi:a===Qo&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Es||a===Qo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Pa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fr=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hi=4,al=[.125,.215,.35,.446,.526,.582],pi=20,Lo=new Fr,cl=new Wt,Do=null,Uo=0,No=0,Fo=!1,ui=(1+Math.sqrt(5))/2,Vi=1/ui,ll=[new F(-ui,Vi,0),new F(ui,Vi,0),new F(-Vi,0,ui),new F(Vi,0,ui),new F(0,ui,-Vi),new F(0,ui,Vi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Uo,No),this._renderer.xr.enabled=Fo,t.scissorTest=!1,pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Vs,format:un,colorSpace:rs,depthBuffer:!1},s=hl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L0(r)),this._blurMaterial=D0(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(cl),u.toneMapping=Jn,u.autoClear=!1;let d=new ei({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Le(new ye,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(cl),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;pr(s,M*v,p>2?v:0,v,v),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ul());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;pr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ll[(s-r-1)%ll.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Le(this._lodPlanes[s],l),h=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);let p=[],M=0;for(let E=0;E<pi;++E){let R=E/_,w=Math.exp(-R*R/2);p.push(w),E===0?M+=w:E<m&&(M+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let y=this._sizeLods[s],N=3*y*(s>v-Hi?s-v+Hi:0),C=4*(this._cubeSize-y);pr(e,N,C,3*y,2*y),c.setRenderTarget(e),c.render(f,Lo)}};function L0(i){let t=[],e=[],n=[],s=i,r=i-Hi+1+al.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Hi?c=al[o-i+Hi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*d),v=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let E=C%3*2/3-1,R=C>2?0:-1,w=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];M.set(w,_*g*C),v.set(h,m*g*C);let b=[C,C,C,C,C,C];y.set(b,p*g*C)}let N=new De;N.setAttribute("position",new qe(M,_)),N.setAttribute("uv",new qe(v,m)),N.setAttribute("faceIndex",new qe(y,p)),t.push(N),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hl(i,t,e){let n=new On(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function D0(i,t,e){let n=new Float32Array(pi),s=new F(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function ul(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function fl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function U0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Es||c===Qo,u=c===Zi||c===Ji;if(l||u){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Or(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Or(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function N0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function F0(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}h.removeEventListener("dispose",o),delete s[h.id];let d=r.get(h);d&&(t.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(f){let h=[],d=f.index,g=f.attributes.position,_=0;if(d!==null){let M=d.array;_=d.version;for(let v=0,y=M.length;v<y;v+=3){let N=M[v+0],C=M[v+1],E=M[v+2];h.push(N,C,C,E,E,N)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,y=M.length/3-1;v<y;v+=3){let N=v+0,C=v+1,E=v+2;h.push(N,C,C,E,E,N)}}else return;let m=new(ih(h)?Dr:Lr)(h,1);m.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function u(f){let h=r.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function O0(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function l(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*o,g),e.update(d,n,g))}function u(h,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(h,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function B0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,t,e){let n=new WeakMap,s=new ue;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,N=1;y>t.maxTextureSize&&(N=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*N*4*f),E=new Pr(C,y,N,f);E.type=Dn,E.needsUpdate=!0;let R=v*4;for(let b=0;b<f;b++){let D=m[b],G=p[b],H=M[b],Y=y*N*4*b;for(let $=0;$<D.count;$++){let W=$*R;d===!0&&(s.fromBufferAttribute(D,$),C[Y+W+0]=s.x,C[Y+W+1]=s.y,C[Y+W+2]=s.z,C[Y+W+3]=0),g===!0&&(s.fromBufferAttribute(G,$),C[Y+W+4]=s.x,C[Y+W+5]=s.y,C[Y+W+6]=s.z,C[Y+W+7]=0),_===!0&&(s.fromBufferAttribute(H,$),C[Y+W+8]=s.x,C[Y+W+9]=s.y,C[Y+W+10]=s.z,C[Y+W+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new xt(y,N)},n.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function V0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Br=class extends Qe{constructor(t,e,n,s,r,o,a,c,l,u=Xi){if(u!==Xi&&u!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Xi&&(n=xi),n===void 0&&u===Qi&&(n=Ki),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ah=new Qe,dl=new Br(1,1),ch=new Pr,lh=new Ra,hh=new Nr,pl=[],ml=[],gl=new Float32Array(16),xl=new Float32Array(9),_l=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pl[s];if(r===void 0&&(r=new Float32Array(s),pl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=ml[t];e===void 0&&(e=new Int32Array(t),ml[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function X0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;_l.set(n),i.uniformMatrix2fv(this.addr,!1,_l),Ee(e,n)}}function q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;xl.set(n),i.uniformMatrix3fv(this.addr,!1,xl),Ee(e,n)}}function Y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Te(e,n))return;gl.set(n),i.uniformMatrix4fv(this.addr,!1,gl),Ee(e,n)}}function $0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function Q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dl.compareFunction=nh,r=dl):r=ah,e.setTexture2D(t||r,s)}function ip(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lh,s)}function sp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||hh,s)}function rp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ch,s)}function op(i){switch(i){case 5126:return k0;case 35664:return H0;case 35665:return G0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return $0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return K0;case 5125:return Q0;case 36294:return j0;case 36295:return tp;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return rp}}function ap(i,t){i.uniform1fv(this.addr,t)}function cp(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function lp(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function hp(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function up(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fp(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dp(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pp(i,t){i.uniform1iv(this.addr,t)}function mp(i,t){i.uniform2iv(this.addr,t)}function gp(i,t){i.uniform3iv(this.addr,t)}function xp(i,t){i.uniform4iv(this.addr,t)}function _p(i,t){i.uniform1uiv(this.addr,t)}function yp(i,t){i.uniform2uiv(this.addr,t)}function vp(i,t){i.uniform3uiv(this.addr,t)}function Mp(i,t){i.uniform4uiv(this.addr,t)}function Sp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ah,r[o])}function bp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||lh,r[o])}function wp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hh,r[o])}function Tp(i,t,e){let n=this.cache,s=t.length,r=so(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ch,r[o])}function Ep(i){switch(i){case 5126:return ap;case 35664:return cp;case 35665:return lp;case 35666:return hp;case 35674:return up;case 35675:return fp;case 35676:return dp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return xp;case 5125:return _p;case 36294:return yp;case 36295:return vp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}var La=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=op(e.type)}},Da=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ep(e.type)}},Ua=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oo=/(\w+)(\])?(\[|\.)?/g;function yl(i,t){i.seq.push(t),i.map[t.id]=t}function Ap(i,t,e){let n=i.name,s=n.length;for(Oo.lastIndex=0;;){let r=Oo.exec(n),o=Oo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yl(e,l===void 0?new La(a,i,t):new Da(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ua(a),yl(e,f)),e=f}}}var Yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ap(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Cp=37297,Rp=0;function Ip(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ml=new Jt;function Pp(i){ne._getMatrix(Ml,ne.workingColorSpace,i);let t=`mat3( ${Ml.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ip(i.getShaderSource(t),o)}else return s}function Lp(i,t){let e=Pp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dp(i,t){let e;switch(t){case Gh:e="Linear";break;case Wh:e="Reinhard";break;case Xh:e="Cineon";break;case qh:e="ACESFilmic";break;case $h:e="AgX";break;case fc:e="Neutral";break;case Yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mr=new F;function Up(){ne.getLuminanceCoefficients(mr);let i=mr.x.toFixed(4),t=mr.y.toFixed(4),e=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Fp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Op(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ys(i){return i!==""}function bl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(i){return i.replace(Bp,Vp)}var zp=new Map;function Vp(i,t){let e=Kt[t];if(e===void 0){let n=zp.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Na(e)}var kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(i){return i.replace(kp,Hp)}function Hp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function El(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Gp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function qp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function Yp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function $p(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gp(e),l=Wp(e),u=Xp(e),f=qp(e),h=Yp(e),d=Np(e),g=Fp(r),_=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[El(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Dp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Lp("linearToOutputTexel",e.outputColorSpace),Up(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Na(o),o=bl(o,e),o=wl(o,e),a=Na(a),a=bl(a,e),a=wl(a,e),o=Tl(o),a=Tl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,y=M+p+a,N=vl(s,s.VERTEX_SHADER,v),C=vl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,N),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),H=s.getShaderInfoLog(N).trim(),Y=s.getShaderInfoLog(C).trim(),$=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,C);else{let rt=Sl(s,N,"vertex"),z=Sl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+rt+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||Y==="")&&(W=!1);W&&(D.diagnostics={runnable:$,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(N),s.deleteShader(C),R=new Yi(s,_),w=Op(s,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Cp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=C,this}var Zp=0,Fa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oa(t),e.set(t,n)),n}},Oa=class{constructor(t){this.id=Zp++,this.code=t,this.usedTimes=0}};function Jp(i,t,e,n,s,r,o){let a=new Is,c=new Fa,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,D,G,H){let Y=G.fog,$=H.geometry,W=w.isMeshStandardMaterial?G.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),z=rt&&rt.mapping===no?rt.image.height:null,ct=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let _t=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pt=_t!==void 0?_t.length:0,ft=0;$.morphAttributes.position!==void 0&&(ft=1),$.morphAttributes.normal!==void 0&&(ft=2),$.morphAttributes.color!==void 0&&(ft=3);let Nt,Z,ot,Mt;if(ct){let se=gn[ct];Nt=se.vertexShader,Z=se.fragmentShader}else Nt=w.vertexShader,Z=w.fragmentShader,c.update(w),ot=c.getVertexShaderID(w),Mt=c.getFragmentShaderID(w);let ut=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Bt=H.isInstancedMesh===!0,Ot=H.isBatchedMesh===!0,$t=!!w.map,et=!!w.matcap,dt=!!rt,U=!!w.aoMap,Ft=!!w.lightMap,lt=!!w.bumpMap,Pt=!!w.normalMap,vt=!!w.displacementMap,Ht=!!w.emissiveMap,It=!!w.metalnessMap,I=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,j=w.dispersion>0,nt=w.iridescence>0,Q=w.sheen>0,At=w.transmission>0,bt=S&&!!w.anisotropyMap,Et=X&&!!w.clearcoatMap,jt=X&&!!w.clearcoatNormalMap,mt=X&&!!w.clearcoatRoughnessMap,Lt=nt&&!!w.iridescenceMap,Gt=nt&&!!w.iridescenceThicknessMap,Xt=Q&&!!w.sheenColorMap,Dt=Q&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Yt=!!w.specularColorMap,ae=!!w.specularIntensityMap,O=At&&!!w.transmissionMap,St=At&&!!w.thicknessMap,K=!!w.gradientMap,st=!!w.alphaMap,Ct=w.alphaTest>0,wt=!!w.alphaHash,qt=!!w.extensions,de=Jn;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(de=i.toneMapping);let Re={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:Nt,fragmentShader:Z,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&H._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&H.instanceColor!==null,instancingMorph:Bt&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:rs,alphaToCoverage:!!w.alphaToCoverage,map:$t,matcap:et,envMap:dt,envMapMode:dt&&rt.mapping,envMapCubeUVHeight:z,aoMap:U,lightMap:Ft,bumpMap:lt,normalMap:Pt,displacementMap:h&&vt,emissiveMap:Ht,normalMapObjectSpace:Pt&&w.normalMapType===Qh,normalMapTangentSpace:Pt&&w.normalMapType===eh,metalnessMap:It,roughnessMap:I,anisotropy:S,anisotropyMap:bt,clearcoat:X,clearcoatMap:Et,clearcoatNormalMap:jt,clearcoatRoughnessMap:mt,dispersion:j,iridescence:nt,iridescenceMap:Lt,iridescenceThicknessMap:Gt,sheen:Q,sheenColorMap:Xt,sheenRoughnessMap:Dt,specularMap:ee,specularColorMap:Yt,specularIntensityMap:ae,transmission:At,transmissionMap:O,thicknessMap:St,gradientMap:K,opaque:w.transparent===!1&&w.blending===Wi&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:Ct,alphaHash:wt,combine:w.combine,mapUv:$t&&_(w.map.channel),aoMapUv:U&&_(w.aoMap.channel),lightMapUv:Ft&&_(w.lightMap.channel),bumpMapUv:lt&&_(w.bumpMap.channel),normalMapUv:Pt&&_(w.normalMap.channel),displacementMapUv:vt&&_(w.displacementMap.channel),emissiveMapUv:Ht&&_(w.emissiveMap.channel),metalnessMapUv:It&&_(w.metalnessMap.channel),roughnessMapUv:I&&_(w.roughnessMap.channel),anisotropyMapUv:bt&&_(w.anisotropyMap.channel),clearcoatMapUv:Et&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&_(w.sheenRoughnessMap.channel),specularMapUv:ee&&_(w.specularMap.channel),specularColorMapUv:Yt&&_(w.specularColorMap.channel),specularIntensityMapUv:ae&&_(w.specularIntensityMap.channel),transmissionMapUv:O&&_(w.transmissionMap.channel),thicknessMapUv:St&&_(w.thicknessMap.channel),alphaMapUv:st&&_(w.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Pt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&($t||st),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ut,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:$t&&w.map.isVideoTexture===!0&&ne.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:Ht&&w.emissiveMap.isVideoTexture===!0&&ne.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===we,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(b,w),v(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=g[w.type],D;if(b){let G=gn[b];D=zu.clone(G.uniforms)}else D=w.uniforms;return D}function N(w,b){let D;for(let G=0,H=u.length;G<H;G++){let Y=u[G];if(Y.cacheKey===b){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new $p(i,b,w,r),u.push(D)),D}function C(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function E(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:N,releaseProgram:C,releaseShaderCache:E,programs:u,dispose:R}}function Kp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Qp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Al(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,d,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,h,d,g,_,m){let p=o(f,h,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,h,d,g,_,m){let p=o(f,h,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,h){e.length>1&&e.sort(f||Qp),n.length>1&&n.sort(h||Al),s.length>1&&s.sort(h||Al)}function u(){for(let f=t,h=i.length;f<h;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function jp(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cl,i.set(n,[o])):s>=r.length?(o=new Cl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Wt};break;case"SpotLight":e={position:new F,direction:new F,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function em(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var nm=0;function im(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sm(i){let t=new tm,e=em(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new me,o=new me;function a(l){let u=0,f=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,M=0,v=0,y=0,N=0,C=0,E=0;l.sort(im);for(let w=0,b=l.length;w<b;w++){let D=l[w],G=D.color,H=D.intensity,Y=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=G.r*H,f+=G.g*H,h+=G.b*H;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],H);E++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let rt=D.shadow,z=e.get(D);z.shadowIntensity=rt.intensity,z.shadowBias=rt.bias,z.shadowNormalBias=rt.normalBias,z.shadowRadius=rt.radius,z.shadowMapSize=rt.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=D.shadow.matrix,M++}n.directional[d]=W,d++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(G).multiplyScalar(H),W.distance=Y,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;let rt=D.shadow;if(D.map&&(n.spotLightMap[N]=D.map,N++,rt.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=rt.matrix,D.castShadow){let z=e.get(D);z.shadowIntensity=rt.intensity,z.shadowBias=rt.bias,z.shadowNormalBias=rt.normalBias,z.shadowRadius=rt.radius,z.shadowMapSize=rt.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=$,y++}_++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(G).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=W,m++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let rt=D.shadow,z=e.get(D);z.shadowIntensity=rt.intensity,z.shadowBias=rt.bias,z.shadowNormalBias=rt.normalBias,z.shadowRadius=rt.radius,z.shadowMapSize=rt.mapSize,z.shadowCameraNear=rt.camera.near,z.shadowCameraFar=rt.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=W,g++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==N||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=E,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=N,R.numLightProbes=E,n.version=nm++)}function c(l,u){let f=0,h=0,d=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Rl(i){let t=new sm(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function rm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rl(i),t.set(s,[a])):r>=o.length?(a=new Rl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ba=class extends ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,am=`uniform sampler2D shadow_pass;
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
}`;function cm(i,t,e){let n=new Ps,s=new xt,r=new xt,o=new ue,a=new Ba({depthPacking:Kh}),c=new za,l={},u=e.maxTextureSize,f={[Kn]:ze,[ze]:Kn,[we]:we},h=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:om,fragmentShader:am}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Le(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let p=this.type;this.render=function(C,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Zn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=p!==Pn&&this.type===Pn,Y=p===Pn&&this.type!==Pn;for(let $=0,W=C.length;$<W;$++){let rt=C[$],z=rt.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ct=z.getFrameExtents();if(s.multiply(ct),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ct.x),s.x=r.x*ct.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ct.y),s.y=r.y*ct.y,z.mapSize.y=r.y)),z.map===null||H===!0||Y===!0){let pt=this.type!==Pn?{minFilter:fn,magFilter:fn}:{};z.map!==null&&z.map.dispose(),z.map=new On(s.x,s.y,pt),z.map.texture.name=rt.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let _t=z.getViewportCount();for(let pt=0;pt<_t;pt++){let ft=z.getViewport(pt);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),G.viewport(o),z.updateMatrices(rt,pt),n=z.getFrustum(),y(E,R,z.camera,rt,this.type)}z.isPointLightShadow!==!0&&this.type===Pn&&M(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,D)};function M(C,E){let R=t.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new On(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(E,null,R,h,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(E,null,R,d,_,null)}function v(C,E,R,w){let b=null,D=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=b.uuid,H=E.uuid,Y=l[G];Y===void 0&&(Y={},l[G]=Y);let $=Y[H];$===void 0&&($=b.clone(),Y[H]=$,E.addEventListener("dispose",N)),b=$}if(b.visible=E.visible,b.wireframe=E.wireframe,w===Pn?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=R}return b}function y(C,E,R,w,b){if(C.visible===!1)return;if(C.layers.test(E.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Pn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let H=t.update(C),Y=C.material;if(Array.isArray(Y)){let $=H.groups;for(let W=0,rt=$.length;W<rt;W++){let z=$[W],ct=Y[z.materialIndex];if(ct&&ct.visible){let _t=v(C,ct,w,b);C.onBeforeShadow(i,C,E,R,H,_t,z),i.renderBufferDirect(R,null,H,_t,C,z),C.onAfterShadow(i,C,E,R,H,_t,z)}}}else if(Y.visible){let $=v(C,Y,w,b);C.onBeforeShadow(i,C,E,R,H,$,null),i.renderBufferDirect(R,null,H,$,C,null),C.onAfterShadow(i,C,E,R,H,$,null)}}let G=C.children;for(let H=0,Y=G.length;H<Y;H++)y(G[H],E,R,w,b)}function N(C){C.target.removeEventListener("dispose",N);for(let R in l){let w=l[R],b=C.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var lm={[Xo]:qo,[Yo]:Jo,[$o]:Ko,[$i]:Zo,[qo]:Xo,[Jo]:Yo,[Ko]:$o,[Zo]:$i};function hm(i,t){function e(){let O=!1,St=new ue,K=null,st=new ue(0,0,0,0);return{setMask:function(Ct){K!==Ct&&!O&&(i.colorMask(Ct,Ct,Ct,Ct),K=Ct)},setLocked:function(Ct){O=Ct},setClear:function(Ct,wt,qt,de,Re){Re===!0&&(Ct*=de,wt*=de,qt*=de),St.set(Ct,wt,qt,de),st.equals(St)===!1&&(i.clearColor(Ct,wt,qt,de),st.copy(St))},reset:function(){O=!1,K=null,st.set(-1,0,0,0)}}}function n(){let O=!1,St=!1,K=null,st=null,Ct=null;return{setReversed:function(wt){if(St!==wt){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let de=Ct;Ct=null,this.setClear(de)}St=wt},getReversed:function(){return St},setTest:function(wt){wt?ut(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(wt){K!==wt&&!O&&(i.depthMask(wt),K=wt)},setFunc:function(wt){if(St&&(wt=lm[wt]),st!==wt){switch(wt){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=wt}},setLocked:function(wt){O=wt},setClear:function(wt){Ct!==wt&&(St&&(wt=1-wt),i.clearDepth(wt),Ct=wt)},reset:function(){O=!1,K=null,st=null,Ct=null,St=!1}}}function s(){let O=!1,St=null,K=null,st=null,Ct=null,wt=null,qt=null,de=null,Re=null;return{setTest:function(se){O||(se?ut(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(se){St!==se&&!O&&(i.stencilMask(se),St=se)},setFunc:function(se,Xe,on){(K!==se||st!==Xe||Ct!==on)&&(i.stencilFunc(se,Xe,on),K=se,st=Xe,Ct=on)},setOp:function(se,Xe,on){(wt!==se||qt!==Xe||de!==on)&&(i.stencilOp(se,Xe,on),wt=se,qt=Xe,de=on)},setLocked:function(se){O=se},setClear:function(se){Re!==se&&(i.clearStencil(se),Re=se)},reset:function(){O=!1,St=null,K=null,st=null,Ct=null,wt=null,qt=null,de=null,Re=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,M=null,v=null,y=null,N=null,C=null,E=new Wt(0,0,0),R=0,w=!1,b=null,D=null,G=null,H=null,Y=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,rt=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=rt>=1):z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=rt>=2);let ct=null,_t={},pt=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),Nt=new ue().fromArray(pt),Z=new ue().fromArray(ft);function ot(O,St,K,st){let Ct=new Uint8Array(4),wt=i.createTexture();i.bindTexture(O,wt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<K;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(St+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return wt}let Mt={};Mt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc($i),lt(!1),Pt(Ic),ut(i.CULL_FACE),U(Zn);function ut(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ut(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Bt(O,St){return f[O]!==St?(i.bindFramebuffer(O,St),f[O]=St,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Ot(O,St){let K=d,st=!1;if(O){K=h.get(St),K===void 0&&(K=[],h.set(St,K));let Ct=O.textures;if(K.length!==Ct.length||K[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,qt=Ct.length;wt<qt;wt++)K[wt]=i.COLOR_ATTACHMENT0+wt;K.length=Ct.length,st=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,st=!0);st&&i.drawBuffers(K)}function $t(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let et={[fi]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};et[Eh]=i.MIN,et[Ah]=i.MAX;let dt={[Ch]:i.ZERO,[Rh]:i.ONE,[Ih]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[Bh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Vh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,St,K,st,Ct,wt,qt,de,Re,se){if(O===Zn){_===!0&&(Ut(i.BLEND),_=!1);return}if(_===!1&&(ut(i.BLEND),_=!0),O!==bh){if(O!==m||se!==w){if((p!==fi||y!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,y=fi),se)switch(O){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,N=null,C=null,E.set(0,0,0),R=0,m=O,w=se}return}Ct=Ct||St,wt=wt||K,qt=qt||st,(St!==p||Ct!==y)&&(i.blendEquationSeparate(et[St],et[Ct]),p=St,y=Ct),(K!==M||st!==v||wt!==N||qt!==C)&&(i.blendFuncSeparate(dt[K],dt[st],dt[wt],dt[qt]),M=K,v=st,N=wt,C=qt),(de.equals(E)===!1||Re!==R)&&(i.blendColor(de.r,de.g,de.b,Re),E.copy(de),R=Re),m=O,w=!1}function Ft(O,St){O.side===we?Ut(i.CULL_FACE):ut(i.CULL_FACE);let K=O.side===ze;St&&(K=!K),lt(K),O.blending===Wi&&O.transparent===!1?U(Zn):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let st=O.stencilWrite;a.setTest(st),st&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ht(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function Pt(O){O!==Mh?(ut(i.CULL_FACE),O!==D&&(O===Ic?i.cullFace(i.BACK):O===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),D=O}function vt(O){O!==G&&(W&&i.lineWidth(O),G=O)}function Ht(O,St,K){O?(ut(i.POLYGON_OFFSET_FILL),(H!==St||Y!==K)&&(i.polygonOffset(St,K),H=St,Y=K)):Ut(i.POLYGON_OFFSET_FILL)}function It(O){O?ut(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+$-1),ct!==O&&(i.activeTexture(O),ct=O)}function S(O,St,K){K===void 0&&(ct===null?K=i.TEXTURE0+$-1:K=ct);let st=_t[K];st===void 0&&(st={type:void 0,texture:void 0},_t[K]=st),(st.type!==O||st.texture!==St)&&(ct!==K&&(i.activeTexture(K),ct=K),i.bindTexture(O,St||Mt[O]),st.type=O,st.texture=St)}function X(){let O=_t[ct];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(O){Nt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Nt.copy(O))}function Dt(O){Z.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Z.copy(O))}function ee(O,St){let K=l.get(St);K===void 0&&(K=new WeakMap,l.set(St,K));let st=K.get(O);st===void 0&&(st=i.getUniformBlockIndex(St,O.name),K.set(O,st))}function Yt(O,St){let st=l.get(St).get(O);c.get(St)!==st&&(i.uniformBlockBinding(St,st,O.__bindingPointIndex),c.set(St,st))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ct=null,_t={},f={},h=new WeakMap,d=[],g=null,_=!1,m=null,p=null,M=null,v=null,y=null,N=null,C=null,E=new Wt(0,0,0),R=0,w=!1,b=null,D=null,G=null,H=null,Y=null,Nt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ut,bindFramebuffer:Bt,drawBuffers:Ot,useProgram:$t,setBlending:U,setMaterial:Ft,setFlipSided:lt,setCullFace:Pt,setLineWidth:vt,setPolygonOffset:Ht,setScissorTest:It,activeTexture:I,bindTexture:S,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:Lt,texImage3D:Gt,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:jt,texStorage3D:mt,texSubImage2D:Q,texSubImage3D:At,compressedTexSubImage2D:bt,compressedTexSubImage3D:Et,scissor:Xt,viewport:Dt,reset:ae}}function Il(i,t,e,n){let s=um(n);switch(e){case $l:return i*t;case Jl:return i*t;case Kl:return i*t*2;case Ql:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Zl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Er:case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(i){switch(i){case Fn:case Xl:return{byteLength:1,components:1};case As:case ql:case Vs:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case xi:case dc:case Dn:return{byteLength:4,components:1};case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):Rr("canvas")}function _(I,S,X){let j=1,nt=It(I);if((nt.width>X||nt.height>X)&&(j=X/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Q=Math.floor(j*nt.width),At=Math.floor(j*nt.height);f===void 0&&(f=g(Q,At));let bt=S?g(Q,At):f;return bt.width=Q,bt.height=At,bt.getContext("2d").drawImage(I,0,0,Q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+At+")."),bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,S,X,j,nt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=S;if(S===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),S===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){let At=nt?io:ne.getTransfer(j);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=At===he?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,S){let X;return I?S===null||S===xi||S===Ki?X=i.DEPTH24_STENCIL8:S===Dn?X=i.DEPTH32F_STENCIL8:S===As&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===Ki?X=i.DEPTH_COMPONENT24:S===Dn?X=i.DEPTH_COMPONENT32F:S===As&&(X=i.DEPTH_COMPONENT16),X}function N(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),R(S),S.isVideoTexture&&u.delete(S)}function E(I){let S=I.target;S.removeEventListener("dispose",E),b(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let X=I.source,j=h.get(X);if(j){let nt=j[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(I),Object.keys(j).length===0&&h.delete(X)}n.remove(I)}function w(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let X=I.source,j=h.get(X);delete j[S.__cacheKey],o.memory.textures--}function b(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let nt=0;nt<S.__webglFramebuffer[j].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[j][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=I.textures;for(let j=0,nt=X.length;j<nt;j++){let Q=n.get(X[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[j])}n.remove(I)}let D=0;function G(){D=0}function H(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function Y(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function $(I,S){let X=n.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,I,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function W(I,S){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function rt(I,S){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Z(X,I,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function z(I,S){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ot(X,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let ct={[Ke]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},_t={[fn]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},pt={[jh]:i.NEVER,[ru]:i.ALWAYS,[tu]:i.LESS,[nh]:i.LEQUAL,[eu]:i.EQUAL,[su]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function ft(I,S){if(S.type===Dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===lo||S.magFilter===Zs||S.magFilter===gi||S.minFilter===xn||S.minFilter===lo||S.minFilter===Zs||S.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_t[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===fn||S.minFilter!==Zs&&S.minFilter!==gi||S.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Nt(I,S){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let j=S.source,nt=h.get(j);nt===void 0&&(nt={},h.set(j,nt));let Q=Y(S);if(Q!==I.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[Q].usedTimes++;let At=nt[I.__cacheKey];At!==void 0&&(nt[I.__cacheKey].usedTimes--,At.usedTimes===0&&w(S)),I.__cacheKey=Q,I.__webglTexture=nt[Q].texture}return X}function Z(I,S,X){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);let nt=Nt(I,S),Q=S.source;e.bindTexture(j,I.__webglTexture,i.TEXTURE0+X);let At=n.get(Q);if(Q.version!==At.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);let bt=ne.getPrimaries(ne.workingColorSpace),Et=S.colorSpace===$n?null:ne.getPrimaries(S.colorSpace),jt=S.colorSpace===$n||bt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let mt=_(S.image,!1,s.maxTextureSize);mt=Ht(S,mt);let Lt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),Xt=v(S.internalFormat,Lt,Gt,S.colorSpace,S.isVideoTexture);ft(j,S);let Dt,ee=S.mipmaps,Yt=S.isVideoTexture!==!0,ae=At.__version===void 0||nt===!0,O=Q.dataReady,St=N(S,mt);if(S.isDepthTexture)Xt=y(S.format===Qi,S.type),ae&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,Lt,Gt,null));else if(S.isDataTexture)if(ee.length>0){Yt&&ae&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let K=0,st=ee.length;K<st;K++)Dt=ee[K],Yt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,K,Xt,Dt.width,Dt.height,0,Lt,Gt,Dt.data);S.generateMipmaps=!1}else Yt?(ae&&e.texStorage2D(i.TEXTURE_2D,St,Xt,mt.width,mt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,Lt,Gt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,Lt,Gt,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,ee[0].width,ee[0].height,mt.depth);for(let K=0,st=ee.length;K<st;K++)if(Dt=ee[K],S.format!==un)if(Lt!==null)if(Yt){if(O)if(S.layerUpdates.size>0){let Ct=Il(Dt.width,Dt.height,S.format,S.type);for(let wt of S.layerUpdates){let qt=Dt.data.subarray(wt*Ct/Dt.data.BYTES_PER_ELEMENT,(wt+1)*Ct/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,wt,Dt.width,Dt.height,1,Lt,qt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Dt.width,Dt.height,mt.depth,Lt,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Xt,Dt.width,Dt.height,mt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Dt.width,Dt.height,mt.depth,Lt,Gt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Xt,Dt.width,Dt.height,mt.depth,0,Lt,Gt,Dt.data)}else{Yt&&ae&&e.texStorage2D(i.TEXTURE_2D,St,Xt,ee[0].width,ee[0].height);for(let K=0,st=ee.length;K<st;K++)Dt=ee[K],S.format!==un?Lt!==null?Yt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Dt.width,Dt.height,Lt,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Xt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Dt.width,Dt.height,Lt,Gt,Dt.data):e.texImage2D(i.TEXTURE_2D,K,Xt,Dt.width,Dt.height,0,Lt,Gt,Dt.data)}else if(S.isDataArrayTexture)if(Yt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Xt,mt.width,mt.height,mt.depth),O)if(S.layerUpdates.size>0){let K=Il(mt.width,mt.height,S.format,S.type);for(let st of S.layerUpdates){let Ct=mt.data.subarray(st*K/mt.data.BYTES_PER_ELEMENT,(st+1)*K/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,mt.width,mt.height,1,Lt,Gt,Ct)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Gt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,Lt,Gt,mt.data);else if(S.isData3DTexture)Yt?(ae&&e.texStorage3D(i.TEXTURE_3D,St,Xt,mt.width,mt.height,mt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Lt,Gt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,Lt,Gt,mt.data);else if(S.isFramebufferTexture){if(ae)if(Yt)e.texStorage2D(i.TEXTURE_2D,St,Xt,mt.width,mt.height);else{let K=mt.width,st=mt.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Xt,K,st,0,Lt,Gt,null),K>>=1,st>>=1}}else if(ee.length>0){if(Yt&&ae){let K=It(ee[0]);e.texStorage2D(i.TEXTURE_2D,St,Xt,K.width,K.height)}for(let K=0,st=ee.length;K<st;K++)Dt=ee[K],Yt?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Lt,Gt,Dt):e.texImage2D(i.TEXTURE_2D,K,Xt,Lt,Gt,Dt);S.generateMipmaps=!1}else if(Yt){if(ae){let K=It(mt);e.texStorage2D(i.TEXTURE_2D,St,Xt,K.width,K.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Lt,Gt,mt);m(S)&&p(j),At.__version=Q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ot(I,S,X){if(S.image.length!==6)return;let j=Nt(I,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Q=n.get(nt);if(nt.version!==Q.__version||j===!0){e.activeTexture(i.TEXTURE0+X);let At=ne.getPrimaries(ne.workingColorSpace),bt=S.colorSpace===$n?null:ne.getPrimaries(S.colorSpace),Et=S.colorSpace===$n||At===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let jt=S.isCompressedTexture||S.image[0].isCompressedTexture,mt=S.image[0]&&S.image[0].isDataTexture,Lt=[];for(let st=0;st<6;st++)!jt&&!mt?Lt[st]=_(S.image[st],!0,s.maxCubemapSize):Lt[st]=mt?S.image[st].image:S.image[st],Lt[st]=Ht(S,Lt[st]);let Gt=Lt[0],Xt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),ee=v(S.internalFormat,Xt,Dt,S.colorSpace),Yt=S.isVideoTexture!==!0,ae=Q.__version===void 0||j===!0,O=nt.dataReady,St=N(S,Gt);ft(i.TEXTURE_CUBE_MAP,S);let K;if(jt){Yt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,Gt.width,Gt.height);for(let st=0;st<6;st++){K=Lt[st].mipmaps;for(let Ct=0;Ct<K.length;Ct++){let wt=K[Ct];S.format!==un?Xt!==null?Yt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,wt.width,wt.height,Xt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,ee,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,0,0,wt.width,wt.height,Xt,Dt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct,ee,wt.width,wt.height,0,Xt,Dt,wt.data)}}}else{if(K=S.mipmaps,Yt&&ae){K.length>0&&St++;let st=It(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,ee,st.width,st.height)}for(let st=0;st<6;st++)if(mt){Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Lt[st].width,Lt[st].height,Xt,Dt,Lt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,Lt[st].width,Lt[st].height,0,Xt,Dt,Lt[st].data);for(let Ct=0;Ct<K.length;Ct++){let qt=K[Ct].image[st].image;Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,qt.width,qt.height,Xt,Dt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,ee,qt.width,qt.height,0,Xt,Dt,qt.data)}}else{Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Xt,Dt,Lt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,ee,Xt,Dt,Lt[st]);for(let Ct=0;Ct<K.length;Ct++){let wt=K[Ct];Yt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,0,0,Xt,Dt,wt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ct+1,ee,Xt,Dt,wt.image[st])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Mt(I,S,X,j,nt,Q){let At=r.convert(X.format,X.colorSpace),bt=r.convert(X.type),Et=v(X.internalFormat,At,bt,X.colorSpace),jt=n.get(S),mt=n.get(X);if(mt.__renderTarget=S,!jt.__hasExternalTextures){let Lt=Math.max(1,S.width>>Q),Gt=Math.max(1,S.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,Et,Lt,Gt,S.depth,0,At,bt,null):e.texImage2D(nt,Q,Et,Lt,Gt,0,At,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,nt,mt.__webglTexture,0,lt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,nt,mt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(I,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let j=S.depthTexture,nt=j&&j.isDepthTexture?j.type:null,Q=y(S.stencilBuffer,nt),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=lt(S);Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Q,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let j=S.textures;for(let nt=0;nt<j.length;nt++){let Q=j[nt],At=r.convert(Q.format,Q.colorSpace),bt=r.convert(Q.type),Et=v(Q.internalFormat,At,bt,Q.colorSpace),jt=lt(S);X&&Pt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Et,S.width,S.height):Pt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let nt=j.__webglTexture,Q=lt(S);if(S.depthTexture.format===Xi)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Qi)Pt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Bt(I){let S=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=j}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,I)}else if(X){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[j],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(I,S,X){let j=n.get(I);S!==void 0&&Mt(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(I)}function $t(I){let S=I.texture,X=n.get(I),j=n.get(S);I.addEventListener("dispose",E);let nt=I.textures,Q=I.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[bt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)X.__webglFramebuffer[bt][Et]=i.createFramebuffer()}else X.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)X.__webglFramebuffer[bt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(At)for(let bt=0,Et=nt.length;bt<Et;bt++){let jt=n.get(nt[bt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Pt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let bt=0;bt<nt.length;bt++){let Et=nt[bt];X.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[bt]);let jt=r.convert(Et.format,Et.colorSpace),mt=r.convert(Et.type),Lt=v(Et.internalFormat,jt,mt,Et.colorSpace,I.isXRRenderTarget===!0),Gt=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,X.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ft(i.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Mt(X.__webglFramebuffer[bt][Et],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Et);else Mt(X.__webglFramebuffer[bt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let bt=0,Et=nt.length;bt<Et;bt++){let jt=nt[bt],mt=n.get(jt);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),ft(i.TEXTURE_2D,jt),Mt(X.__webglFramebuffer,I,jt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,j.__webglTexture),ft(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Mt(X.__webglFramebuffer[Et],I,S,i.COLOR_ATTACHMENT0,bt,Et);else Mt(X.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,bt,0);m(S)&&p(bt),e.unbindTexture()}I.depthBuffer&&Bt(I)}function et(I){let S=I.textures;for(let X=0,j=S.length;X<j;X++){let nt=S[X];if(m(nt)){let Q=M(I),At=n.get(nt).__webglTexture;e.bindTexture(Q,At),p(Q),e.unbindTexture()}}}let dt=[],U=[];function Ft(I){if(I.samples>0){if(Pt(I)===!1){let S=I.textures,X=I.width,j=I.height,nt=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),bt=S.length>1;if(bt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let jt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,nt,i.NEAREST),c===!0&&(dt.length=0,U.length=0,dt.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(dt.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let jt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function lt(I){return Math.min(s.maxSamples,I.samples)}function Pt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function Ht(I,S){let X=I.colorSpace,j=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==rs&&X!==$n&&(ne.getTransfer(X)===he?(j!==un||nt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function It(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Pt}function dm(i,t){function e(n,s=$n){let r,o=ne.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xl)return i.BYTE;if(n===ql)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Vs)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Zl)return i.RGB;if(n===un)return i.RGBA;if(n===Jl)return i.LUMINANCE;if(n===Kl)return i.LUMINANCE_ALPHA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===jl)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Tr)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sa||n===ra)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa||n===_a||n===ya||n===va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===aa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ua)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===da)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===Ma||n===Sa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===ba||n===wa||n===Ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Va=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ht=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},pm={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gm=`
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

}`,ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:mm,fragmentShader:gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ha=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,_=new ka,m=e.getContextAttributes(),p=null,M=null,v=[],y=[],N=new xt,C=null,E=new Be;E.viewport=new ue;let R=new Be;R.viewport=new ue;let w=[E,R],b=new Va,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=v[Z];return ot===void 0&&(ot=new Ss,v[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=v[Z];return ot===void 0&&(ot=new Ss,v[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=v[Z];return ot===void 0&&(ot=new Ss,v[Z]=ot),ot.getHandSpace()};function H(Z){let ot=y.indexOf(Z.inputSource);if(ot===-1)return;let Mt=v[ot];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,l||o),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Y(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<v.length;Z++){let ot=y[Z];ot!==null&&(y[Z]=null,v[Z].disconnect(ot))}D=null,G=null,_.reset(),t.setRenderTarget(p),d=null,h=null,f=null,s=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new On(d.framebufferWidth,d.framebufferHeight,{format:un,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Mt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Qi:Xi,Mt=m.stencil?Ki:xi);let Ut={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Ut),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new On(h.textureWidth,h.textureHeight,{format:un,type:Fn,depthTexture:new Br(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let ot=0;ot<Z.removed.length;ot++){let Mt=Z.removed[ot],ut=y.indexOf(Mt);ut>=0&&(y[ut]=null,v[ut].disconnect(Mt))}for(let ot=0;ot<Z.added.length;ot++){let Mt=Z.added[ot],ut=y.indexOf(Mt);if(ut===-1){for(let Bt=0;Bt<v.length;Bt++)if(Bt>=y.length){y.push(Mt),ut=Bt;break}else if(y[Bt]===null){y[Bt]=Mt,ut=Bt;break}if(ut===-1)break}let Ut=v[ut];Ut&&Ut.connect(Mt)}}let W=new F,rt=new F;function z(Z,ot,Mt){W.setFromMatrixPosition(ot.matrixWorld),rt.setFromMatrixPosition(Mt.matrixWorld);let ut=W.distanceTo(rt),Ut=ot.projectionMatrix.elements,Bt=Mt.projectionMatrix.elements,Ot=Ut[14]/(Ut[10]-1),$t=Ut[14]/(Ut[10]+1),et=(Ut[9]+1)/Ut[5],dt=(Ut[9]-1)/Ut[5],U=(Ut[8]-1)/Ut[0],Ft=(Bt[8]+1)/Bt[0],lt=Ot*U,Pt=Ot*Ft,vt=ut/(-U+Ft),Ht=vt*-U;if(ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ht),Z.translateZ(vt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ut[10]===-1)Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let It=Ot+vt,I=$t+vt,S=lt-Ht,X=Pt+(ut-Ht),j=et*$t/I*It,nt=dt*$t/I*It;Z.projectionMatrix.makePerspective(S,X,j,nt,It,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ct(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,Mt=Z.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),b.near=R.near=E.near=ot,b.far=R.far=E.far=Mt,(D!==b.near||G!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,G=b.far),E.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,b.layers.mask=E.layers.mask|R.layers.mask;let ut=Z.parent,Ut=b.cameras;ct(b,ut);for(let Bt=0;Bt<Ut.length;Bt++)ct(Ut[Bt],ut);Ut.length===2?z(b,E,R):b.projectionMatrix.copy(E.projectionMatrix),_t(Z,b,ut)};function _t(Z,ot,Mt){Mt===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let pt=null;function ft(Z,ot){if(u=ot.getViewerPose(l||o),g=ot,u!==null){let Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ut=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Bt=0;Bt<Mt.length;Bt++){let Ot=Mt[Bt],$t=null;if(d!==null)$t=d.getViewport(Ot);else{let dt=f.getViewSubImage(h,Ot);$t=dt.viewport,Bt===0&&(t.setRenderTargetTextures(M,dt.colorTexture,h.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(M))}let et=w[Bt];et===void 0&&(et=new Be,et.layers.enable(Bt),et.viewport=new ue,w[Bt]=et),et.matrix.fromArray(Ot.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ot.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set($t.x,$t.y,$t.width,$t.height),Bt===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(et)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Bt=f.getDepthInformation(Mt[0]);Bt&&Bt.isValid&&Bt.texture&&_.init(t,Bt,s.renderState)}}for(let Mt=0;Mt<v.length;Mt++){let ut=y[Mt],Ut=v[Mt];ut!==null&&Ut!==void 0&&Ut.update(ut,ot,l||o)}pt&&pt(Z,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Nt=new oh;Nt.setAnimationLoop(ft),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}},hi=new yn,xm=new me;function _m(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,rh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,y=M.envMapRotation;v&&(m.envMap.value=v,hi.copy(y),hi.x*=-1,hi.y*=-1,hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(hi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ym(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let y=v.program;n.uniformBlockBinding(M,y)}function l(M,v){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));let N=v.program;n.updateUBOMapping(M,N);let C=t.render.frame;r[M.id]!==C&&(h(M),r[M.id]=C)}function u(M){let v=f();M.__bindingPointIndex=v;let y=i.createBuffer(),N=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let v=s[M.id],y=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,E=y.length;C<E;C++){let R=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,b=R.length;w<b;w++){let D=R[w];if(d(D,C,w,N)===!0){let G=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],Y=0;for(let $=0;$<H.length;$++){let W=H[$],rt=_(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,G+Y,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,Y),Y+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,v,y,N){let C=M.value,E=v+"_"+y;if(N[E]===void 0)return typeof C=="number"||typeof C=="boolean"?N[E]=C:N[E]=C.clone(),!0;{let R=N[E];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return N[E]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(M){let v=M.uniforms,y=0,N=16;for(let E=0,R=v.length;E<R;E++){let w=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,D=w.length;b<D;b++){let G=w[b],H=Array.isArray(G.value)?G.value:[G.value];for(let Y=0,$=H.length;Y<$;Y++){let W=H[Y],rt=_(W),z=y%N,ct=z%rt.boundary,_t=z+ct;y+=ct,_t!==0&&N-_t<rt.storage&&(y+=N-_t),G.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=rt.storage}}}let C=y%N;return C>0&&(y+=N-C),M.__size=y,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var zr=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Jn,this.toneMappingExposure=1;let y=this,N=!1,C=0,E=0,R=null,w=-1,b=null,D=new ue,G=new ue,H=null,Y=new Wt(0),$=0,W=e.width,rt=e.height,z=1,ct=null,_t=null,pt=new ue(0,0,W,rt),ft=new ue(0,0,W,rt),Nt=!1,Z=new Ps,ot=!1,Mt=!1,ut=new me,Ut=new me,Bt=new F,Ot=new ue,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function dt(){return R===null?z:1}let U=n;function Ft(T,B){return e.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hc}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",wt,!1),U===null){let B="webgl2";if(U=Ft(B,T),U===null)throw Ft(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let lt,Pt,vt,Ht,It,I,S,X,j,nt,Q,At,bt,Et,jt,mt,Lt,Gt,Xt,Dt,ee,Yt,ae,O;function St(){lt=new N0(U),lt.init(),Yt=new dm(U,lt),Pt=new R0(U,lt,t,Yt),vt=new hm(U,lt),Pt.reverseDepthBuffer&&h&&vt.buffers.depth.setReversed(!0),Ht=new B0(U),It=new Kp,I=new fm(U,lt,vt,It,Pt,Yt,Ht),S=new P0(y),X=new U0(y),j=new Wu(U),ae=new A0(U,j),nt=new F0(U,j,Ht,ae),Q=new V0(U,nt,j,Ht),Xt=new z0(U,Pt,I),mt=new I0(It),At=new Jp(y,S,X,lt,Pt,ae,mt),bt=new _m(y,It),Et=new jp,jt=new rm(lt),Gt=new E0(y,S,X,vt,Q,d,c),Lt=new cm(y,Q,Pt),O=new ym(U,Ht,Pt,vt),Dt=new C0(U,lt,Ht),ee=new O0(U,lt,Ht),Ht.programs=At.programs,y.capabilities=Pt,y.extensions=lt,y.properties=It,y.renderLists=Et,y.shadowMap=Lt,y.state=vt,y.info=Ht}St();let K=new Ha(y,U);this.xr=K,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(W,rt,!1))},this.getSize=function(T){return T.set(W,rt)},this.setSize=function(T,B,A=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,rt=B,e.width=Math.floor(T*z),e.height=Math.floor(B*z),A===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(W*z,rt*z).floor()},this.setDrawingBufferSize=function(T,B,A){W=T,rt=B,z=A,e.width=Math.floor(T*A),e.height=Math.floor(B*A),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,B,A,P){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,B,A,P),vt.viewport(D.copy(pt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,B,A,P){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,B,A,P),vt.scissor(G.copy(ft).multiplyScalar(z).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(T){vt.setScissorTest(Nt=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(T=!0,B=!0,A=!0){let P=0;if(T){let L=!1;if(R!==null){let V=R.texture.format;L=V===_c||V===xc||V===gc}if(L){let V=R.texture.type,q=V===Fn||V===xi||V===As||V===Ki||V===pc||V===mc,it=Gt.getClearColor(),tt=Gt.getClearAlpha(),gt=it.r,Rt=it.g,yt=it.b;q?(g[0]=gt,g[1]=Rt,g[2]=yt,g[3]=tt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=gt,_[1]=Rt,_[2]=yt,_[3]=tt,U.clearBufferiv(U.COLOR,0,_))}else P|=U.COLOR_BUFFER_BIT}B&&(P|=U.DEPTH_BUFFER_BIT),A&&(P|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Et.dispose(),jt.dispose(),It.dispose(),S.dispose(),X.dispose(),Q.dispose(),ae.dispose(),O.dispose(),At.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ws),K.removeEventListener("sessionend",Xs),Sn.stop()};function st(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let T=Ht.autoReset,B=Lt.enabled,A=Lt.autoUpdate,P=Lt.needsUpdate,L=Lt.type;St(),Ht.autoReset=T,Lt.enabled=B,Lt.autoUpdate=A,Lt.needsUpdate=P,Lt.type=L}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let B=T.target;B.removeEventListener("dispose",qt),de(B)}function de(T){Re(T),It.remove(T)}function Re(T){let B=It.get(T).programs;B!==void 0&&(B.forEach(function(A){At.releaseProgram(A)}),T.isShaderMaterial&&At.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,A,P,L,V){B===null&&(B=$t);let q=L.isMesh&&L.matrixWorld.determinant()<0,it=Ye(T,B,A,P,L);vt.setMaterial(P,q);let tt=A.index,gt=1;if(P.wireframe===!0){if(tt=nt.getWireframeAttribute(A),tt===void 0)return;gt=2}let Rt=A.drawRange,yt=A.attributes.position,kt=Rt.start*gt,Zt=(Rt.start+Rt.count)*gt;V!==null&&(kt=Math.max(kt,V.start*gt),Zt=Math.min(Zt,(V.start+V.count)*gt)),tt!==null?(kt=Math.max(kt,0),Zt=Math.min(Zt,tt.count)):yt!=null&&(kt=Math.max(kt,0),Zt=Math.min(Zt,yt.count));let Qt=Zt-kt;if(Qt<0||Qt===1/0)return;ae.setup(L,P,it,A,tt);let Ue,ie=Dt;if(tt!==null&&(Ue=j.get(tt),ie=ee,ie.setIndex(Ue)),L.isMesh)P.wireframe===!0?(vt.setLineWidth(P.wireframeLinewidth*dt()),ie.setMode(U.LINES)):ie.setMode(U.TRIANGLES);else if(L.isLine){let zt=P.linewidth;zt===void 0&&(zt=1),vt.setLineWidth(zt*dt()),L.isLineSegments?ie.setMode(U.LINES):L.isLineLoop?ie.setMode(U.LINE_LOOP):ie.setMode(U.LINE_STRIP)}else L.isPoints?ie.setMode(U.POINTS):L.isSprite&&ie.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ie.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ie.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let zt=L._multiDrawStarts,Tn=L._multiDrawCounts,re=L._multiDrawCount,an=tt?j.get(tt).bytesPerElement:1,Ei=It.get(P).currentProgram.getUniforms();for(let $e=0;$e<re;$e++)Ei.setValue(U,"_gl_DrawID",$e),ie.render(zt[$e]/an,Tn[$e])}else if(L.isInstancedMesh)ie.renderInstances(kt,Qt,L.count);else if(A.isInstancedBufferGeometry){let zt=A._maxInstanceCount!==void 0?A._maxInstanceCount:1/0,Tn=Math.min(A.instanceCount,zt);ie.renderInstances(kt,Qt,Tn)}else ie.render(kt,Qt)};function se(T,B,A){T.transparent===!0&&T.side===we&&T.forceSinglePass===!1?(T.side=ze,T.needsUpdate=!0,Ie(T,B,A),T.side=Kn,T.needsUpdate=!0,Ie(T,B,A),T.side=we):Ie(T,B,A)}this.compile=function(T,B,A=null){A===null&&(A=T),p=jt.get(A),p.init(B),v.push(p),A.traverseVisible(function(L){L.isLight&&L.layers.test(B.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),T!==A&&T.traverseVisible(function(L){L.isLight&&L.layers.test(B.layers)&&(p.pushLight(L),L.castShadow&&p.pushShadow(L))}),p.setupLights();let P=new Set;return T.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let V=L.material;if(V)if(Array.isArray(V))for(let q=0;q<V.length;q++){let it=V[q];se(it,A,L),P.add(it)}else se(V,A,L),P.add(V)}),v.pop(),p=null,P},this.compileAsync=function(T,B,A=null){let P=this.compile(T,B,A);return new Promise(L=>{function V(){if(P.forEach(function(q){It.get(q).currentProgram.isReady()&&P.delete(q)}),P.size===0){L(T);return}setTimeout(V,10)}lt.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Xe=null;function on(T){Xe&&Xe(T)}function Ws(){Sn.stop()}function Xs(){Sn.start()}let Sn=new oh;Sn.setAnimationLoop(on),typeof self!="undefined"&&Sn.setContext(self),this.setAnimationLoop=function(T){Xe=T,K.setAnimationLoop(T),T===null?Sn.stop():Sn.start()},K.addEventListener("sessionstart",Ws),K.addEventListener("sessionend",Xs),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,B,R),p=jt.get(T,v.length),p.init(B),v.push(p),Ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Ut),Mt=this.localClippingEnabled,ot=mt.init(this.clippingPlanes,Mt),m=Et.get(T,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){let V=y.xr.getDepthSensingMesh();V!==null&&hs(V,B,-1/0,y.sortObjects)}hs(T,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ct,_t),et=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,et&&Gt.addToRenderList(m,T),this.info.render.frame++,ot===!0&&mt.beginShadows();let A=p.state.shadowsArray;Lt.render(A,T,B),ot===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let P=m.opaque,L=m.transmissive;if(p.setupLights(),B.isArrayCamera){let V=B.cameras;if(L.length>0)for(let q=0,it=V.length;q<it;q++){let tt=V[q];Ys(P,L,T,tt)}et&&Gt.render(T);for(let q=0,it=V.length;q<it;q++){let tt=V[q];qs(m,T,tt,tt.viewport)}}else L.length>0&&Ys(P,L,T,B),et&&Gt.render(T),qs(m,T,B);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,B),ae.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&mt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function hs(T,B,A,P){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)A=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){P&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let q=Q.update(T),it=T.material;it.visible&&m.push(T,q,it,A,Ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){let q=Q.update(T),it=T.material;if(P&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),Ot.copy(q.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(it)){let tt=q.groups;for(let gt=0,Rt=tt.length;gt<Rt;gt++){let yt=tt[gt],kt=it[yt.materialIndex];kt&&kt.visible&&m.push(T,q,kt,A,Ot.z,yt)}}else it.visible&&m.push(T,q,it,A,Ot.z,null)}}let V=T.children;for(let q=0,it=V.length;q<it;q++)hs(V[q],B,A,P)}function qs(T,B,A,P){let L=T.opaque,V=T.transmissive,q=T.transparent;p.setupLightsView(A),ot===!0&&mt.setGlobalState(y.clippingPlanes,A),P&&vt.viewport(D.copy(P)),L.length>0&&Ti(L,B,A),V.length>0&&Ti(V,B,A),q.length>0&&Ti(q,B,A),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ys(T,B,A,P){if((A.isScene===!0?A.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[P.id]===void 0&&(p.state.transmissionRenderTarget[P.id]=new On(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Vs:Fn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let V=p.state.transmissionRenderTarget[P.id],q=P.viewport||D;V.setSize(q.z,q.w);let it=y.getRenderTarget();y.setRenderTarget(V),y.getClearColor(Y),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),et&&Gt.render(A);let tt=y.toneMapping;y.toneMapping=Jn;let gt=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),p.setupLightsView(P),ot===!0&&mt.setGlobalState(y.clippingPlanes,P),Ti(T,A,P),I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let yt=0,kt=B.length;yt<kt;yt++){let Zt=B[yt],Qt=Zt.object,Ue=Zt.geometry,ie=Zt.material,zt=Zt.group;if(ie.side===we&&Qt.layers.test(P.layers)){let Tn=ie.side;ie.side=ze,ie.needsUpdate=!0,Se(Qt,A,P,Ue,ie,zt),ie.side=Tn,ie.needsUpdate=!0,Rt=!0}}Rt===!0&&(I.updateMultisampleRenderTarget(V),I.updateRenderTargetMipmap(V))}y.setRenderTarget(it),y.setClearColor(Y,$),gt!==void 0&&(P.viewport=gt),y.toneMapping=tt}function Ti(T,B,A){let P=B.isScene===!0?B.overrideMaterial:null;for(let L=0,V=T.length;L<V;L++){let q=T[L],it=q.object,tt=q.geometry,gt=P===null?q.material:P,Rt=q.group;it.layers.test(A.layers)&&Se(it,B,A,tt,gt,Rt)}}function Se(T,B,A,P,L,V){T.onBeforeRender(y,B,A,P,L,V),T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),L.onBeforeRender(y,B,A,P,T,V),L.transparent===!0&&L.side===we&&L.forceSinglePass===!1?(L.side=ze,L.needsUpdate=!0,y.renderBufferDirect(A,B,P,L,T,V),L.side=Kn,L.needsUpdate=!0,y.renderBufferDirect(A,B,P,L,T,V),L.side=we):y.renderBufferDirect(A,B,P,L,T,V),T.onAfterRender(y,B,A,P,L,V)}function Ie(T,B,A){B.isScene!==!0&&(B=$t);let P=It.get(T),L=p.state.lights,V=p.state.shadowsArray,q=L.state.version,it=At.getParameters(T,L.state,V,B,A),tt=At.getProgramCacheKey(it),gt=P.programs;P.environment=T.isMeshStandardMaterial?B.environment:null,P.fog=B.fog,P.envMap=(T.isMeshStandardMaterial?X:S).get(T.envMap||P.environment),P.envMapRotation=P.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,gt===void 0&&(T.addEventListener("dispose",qt),gt=new Map,P.programs=gt);let Rt=gt.get(tt);if(Rt!==void 0){if(P.currentProgram===Rt&&P.lightsStateVersion===q)return bn(T,it),Rt}else it.uniforms=At.getUniforms(T),T.onBeforeCompile(it,y),Rt=At.acquireProgram(it,tt),gt.set(tt,Rt),P.uniforms=it.uniforms;let yt=P.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(yt.clippingPlanes=mt.uniform),bn(T,it),P.needsLights=$s(T),P.lightsStateVersion=q,P.needsLights&&(yt.ambientLightColor.value=L.state.ambient,yt.lightProbe.value=L.state.probe,yt.directionalLights.value=L.state.directional,yt.directionalLightShadows.value=L.state.directionalShadow,yt.spotLights.value=L.state.spot,yt.spotLightShadows.value=L.state.spotShadow,yt.rectAreaLights.value=L.state.rectArea,yt.ltc_1.value=L.state.rectAreaLTC1,yt.ltc_2.value=L.state.rectAreaLTC2,yt.pointLights.value=L.state.point,yt.pointLightShadows.value=L.state.pointShadow,yt.hemisphereLights.value=L.state.hemi,yt.directionalShadowMap.value=L.state.directionalShadowMap,yt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,yt.spotShadowMap.value=L.state.spotShadowMap,yt.spotLightMatrix.value=L.state.spotLightMatrix,yt.spotLightMap.value=L.state.spotLightMap,yt.pointShadowMap.value=L.state.pointShadowMap,yt.pointShadowMatrix.value=L.state.pointShadowMatrix),P.currentProgram=Rt,P.uniformsList=null,Rt}function si(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Yi.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function bn(T,B){let A=It.get(T);A.outputColorSpace=B.outputColorSpace,A.batching=B.batching,A.batchingColor=B.batchingColor,A.instancing=B.instancing,A.instancingColor=B.instancingColor,A.instancingMorph=B.instancingMorph,A.skinning=B.skinning,A.morphTargets=B.morphTargets,A.morphNormals=B.morphNormals,A.morphColors=B.morphColors,A.morphTargetsCount=B.morphTargetsCount,A.numClippingPlanes=B.numClippingPlanes,A.numIntersection=B.numClipIntersection,A.vertexAlphas=B.vertexAlphas,A.vertexTangents=B.vertexTangents,A.toneMapping=B.toneMapping}function Ye(T,B,A,P,L){B.isScene!==!0&&(B=$t),I.resetTextureUnits();let V=B.fog,q=P.isMeshStandardMaterial?B.environment:null,it=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:rs,tt=(P.isMeshStandardMaterial?X:S).get(P.envMap||q),gt=P.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,Rt=!!A.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),yt=!!A.morphAttributes.position,kt=!!A.morphAttributes.normal,Zt=!!A.morphAttributes.color,Qt=Jn;P.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Qt=y.toneMapping);let Ue=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ie=Ue!==void 0?Ue.length:0,zt=It.get(P),Tn=p.state.lights;if(ot===!0&&(Mt===!0||T!==b)){let tn=T===b&&P.id===w;mt.setState(P,T,tn)}let re=!1;P.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Tn.state.version||zt.outputColorSpace!==it||L.isBatchedMesh&&zt.batching===!1||!L.isBatchedMesh&&zt.batching===!0||L.isBatchedMesh&&zt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&zt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&zt.instancing===!1||!L.isInstancedMesh&&zt.instancing===!0||L.isSkinnedMesh&&zt.skinning===!1||!L.isSkinnedMesh&&zt.skinning===!0||L.isInstancedMesh&&zt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&zt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&zt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&zt.instancingMorph===!1&&L.morphTexture!==null||zt.envMap!==tt||P.fog===!0&&zt.fog!==V||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==mt.numPlanes||zt.numIntersection!==mt.numIntersection)||zt.vertexAlphas!==gt||zt.vertexTangents!==Rt||zt.morphTargets!==yt||zt.morphNormals!==kt||zt.morphColors!==Zt||zt.toneMapping!==Qt||zt.morphTargetsCount!==ie)&&(re=!0):(re=!0,zt.__version=P.version);let an=zt.currentProgram;re===!0&&(an=Ie(P,B,L));let Ei=!1,$e=!1,us=!1,pe=an.getUniforms(),mn=zt.uniforms;if(vt.useProgram(an.program)&&(Ei=!0,$e=!0,us=!0),P.id!==w&&(w=P.id,$e=!0),Ei||b!==T){vt.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),wu(ut),Tu(ut),pe.setValue(U,"projectionMatrix",ut)):pe.setValue(U,"projectionMatrix",T.projectionMatrix),pe.setValue(U,"viewMatrix",T.matrixWorldInverse);let Vn=pe.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,Bt.setFromMatrixPosition(T.matrixWorld)),Pt.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&pe.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,$e=!0,us=!0)}if(L.isSkinnedMesh){pe.setOptional(U,L,"bindMatrix"),pe.setOptional(U,L,"bindMatrixInverse");let tn=L.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),pe.setValue(U,"boneTexture",tn.boneTexture,I))}L.isBatchedMesh&&(pe.setOptional(U,L,"batchingTexture"),pe.setValue(U,"batchingTexture",L._matricesTexture,I),pe.setOptional(U,L,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",L._indirectTexture,I),pe.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",L._colorsTexture,I));let fs=A.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&Xt.update(L,A,an),($e||zt.receiveShadow!==L.receiveShadow)&&(zt.receiveShadow=L.receiveShadow,pe.setValue(U,"receiveShadow",L.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(mn.envMap.value=tt,mn.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),P.isMeshStandardMaterial&&P.envMap===null&&B.environment!==null&&(mn.envMapIntensity.value=B.environmentIntensity),$e&&(pe.setValue(U,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&wn(mn,us),V&&P.fog===!0&&bt.refreshFogUniforms(mn,V),bt.refreshMaterialUniforms(mn,P,z,rt,p.state.transmissionRenderTarget[T.id]),Yi.upload(U,si(zt),mn,I)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Yi.upload(U,si(zt),mn,I),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&pe.setValue(U,"center",L.center),pe.setValue(U,"modelViewMatrix",L.modelViewMatrix),pe.setValue(U,"normalMatrix",L.normalMatrix),pe.setValue(U,"modelMatrix",L.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let tn=P.uniformsGroups;for(let Vn=0,kn=tn.length;Vn<kn;Vn++){let Rc=tn[Vn];O.update(Rc,an),O.bind(Rc,an)}}return an}function wn(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function $s(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,B,A){It.get(T.texture).__webglTexture=B,It.get(T.depthTexture).__webglTexture=A;let P=It.get(T);P.__hasExternalTextures=!0,P.__autoAllocateDepthBuffer=A===void 0,P.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let A=It.get(T);A.__webglFramebuffer=B,A.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,A=0){R=T,C=B,E=A;let P=!0,L=null,V=!1,q=!1;if(T){let tt=It.get(T);if(tt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(U.FRAMEBUFFER,null),P=!1;else if(tt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(tt.__hasExternalTextures)I.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let yt=T.depthTexture;if(tt.__boundDepthTexture!==yt){if(yt!==null&&It.has(yt)&&(T.width!==yt.image.width||T.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let gt=T.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(q=!0);let Rt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[B])?L=Rt[B][A]:L=Rt[B],V=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?L=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?L=Rt[A]:L=Rt,D.copy(T.viewport),G.copy(T.scissor),H=T.scissorTest}else D.copy(pt).multiplyScalar(z).floor(),G.copy(ft).multiplyScalar(z).floor(),H=Nt;if(vt.bindFramebuffer(U.FRAMEBUFFER,L)&&P&&vt.drawBuffers(T,L),vt.viewport(D),vt.scissor(G),vt.setScissorTest(H),V){let tt=It.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,tt.__webglTexture,A)}else if(q){let tt=It.get(T.texture),gt=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,tt.__webglTexture,A||0,gt)}w=-1},this.readRenderTargetPixels=function(T,B,A,P,L,V,q){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&q!==void 0&&(it=it[q]),it){vt.bindFramebuffer(U.FRAMEBUFFER,it);try{let tt=T.texture,gt=tt.format,Rt=tt.type;if(!Pt.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-P&&A>=0&&A<=T.height-L&&U.readPixels(B,A,P,L,Yt.convert(gt),Yt.convert(Rt),V)}finally{let tt=R!==null?It.get(R).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(T,B,A,P,L,V,q){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&q!==void 0&&(it=it[q]),it){let tt=T.texture,gt=tt.format,Rt=tt.type;if(!Pt.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-P&&A>=0&&A<=T.height-L){vt.bindFramebuffer(U.FRAMEBUFFER,it);let yt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.bufferData(U.PIXEL_PACK_BUFFER,V.byteLength,U.STREAM_READ),U.readPixels(B,A,P,L,Yt.convert(gt),Yt.convert(Rt),0);let kt=R!==null?It.get(R).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,kt);let Zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bu(U,Zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,V),U.deleteBuffer(yt),U.deleteSync(Zt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,A=0){T.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let P=Math.pow(2,-A),L=Math.floor(T.image.width*P),V=Math.floor(T.image.height*P),q=B!==null?B.x:0,it=B!==null?B.y:0;I.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,A,0,0,q,it,L,V),vt.unbindTexture()},this.copyTextureToTexture=function(T,B,A=null,P=null,L=0){T.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),P=arguments[0]||null,T=arguments[1],B=arguments[2],L=arguments[3]||0,A=null);let V,q,it,tt,gt,Rt,yt,kt,Zt,Qt=T.isCompressedTexture?T.mipmaps[L]:T.image;A!==null?(V=A.max.x-A.min.x,q=A.max.y-A.min.y,it=A.isBox3?A.max.z-A.min.z:1,tt=A.min.x,gt=A.min.y,Rt=A.isBox3?A.min.z:0):(V=Qt.width,q=Qt.height,it=Qt.depth||1,tt=0,gt=0,Rt=0),P!==null?(yt=P.x,kt=P.y,Zt=P.z):(yt=0,kt=0,Zt=0);let Ue=Yt.convert(B.format),ie=Yt.convert(B.type),zt;B.isData3DTexture?(I.setTexture3D(B,0),zt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),zt=U.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),zt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Tn=U.getParameter(U.UNPACK_ROW_LENGTH),re=U.getParameter(U.UNPACK_IMAGE_HEIGHT),an=U.getParameter(U.UNPACK_SKIP_PIXELS),Ei=U.getParameter(U.UNPACK_SKIP_ROWS),$e=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Rt);let us=T.isDataArrayTexture||T.isData3DTexture,pe=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let mn=It.get(T),fs=It.get(B),tn=It.get(mn.__renderTarget),Vn=It.get(fs.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,tn.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let kn=0;kn<it;kn++)us&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(T).__webglTexture,L,Rt+kn),T.isDepthTexture?(pe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(B).__webglTexture,L,Zt+kn),U.blitFramebuffer(tt,gt,V,q,yt,kt,V,q,U.DEPTH_BUFFER_BIT,U.NEAREST)):pe?U.copyTexSubImage3D(zt,L,yt,kt,Zt+kn,tt,gt,V,q):U.copyTexSubImage2D(zt,L,yt,kt,Zt+kn,tt,gt,V,q);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pe?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(zt,L,yt,kt,Zt,V,q,it,Ue,ie,Qt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,L,yt,kt,Zt,V,q,it,Ue,Qt.data):U.texSubImage3D(zt,L,yt,kt,Zt,V,q,it,Ue,ie,Qt):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,yt,kt,V,q,Ue,ie,Qt.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,yt,kt,Qt.width,Qt.height,Ue,Qt.data):U.texSubImage2D(U.TEXTURE_2D,L,yt,kt,V,q,Ue,ie,Qt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Tn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re),U.pixelStorei(U.UNPACK_SKIP_PIXELS,an),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ei),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$e),L===0&&B.generateMipmaps&&U.generateMipmap(zt),vt.unbindTexture()},this.copyTextureToTexture3D=function(T,B,A=null,P=null,L=0){return T.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),A=arguments[0]||null,P=arguments[1]||null,T=arguments[2],B=arguments[3],L=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,A,P,L)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){C=0,E=0,R=null,vt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},Vr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ls=class extends ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pl=new me,Ga=new Rs,gr=new ji,xr=new F,Hr=class extends Ve{constructor(t=new De,e=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;Pl.copy(s).invert(),Ga.copy(t.ray).applyMatrix4(Pl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=h,_=d;g<_;g++){let m=l.getX(g);xr.fromBufferAttribute(f,m),Ll(xr,m,c,s,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=h,_=d;g<_;g++)xr.fromBufferAttribute(f,g),Ll(xr,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,t,e,n,s,r,o){let a=Ga.distanceSqToPoint(i);if(a<e){let c=new F;Ga.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends Qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new F,s=[],r=[],o=[],a=new F,c=new me;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Us=class extends nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var _r=new F,Bo=new Mc,zo=new Mc,Vo=new Mc,_i=class extends nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(_r.subVectors(s[0],s[1]).add(s[0]),l=_r);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(_r.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=_r),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Bo.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,_,m),zo.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,_,m),Vo.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Bo.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),zo.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Vo.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Bo.calc(c),zo.calc(c),Vo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Dl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function vm(i,t){let e=1-i;return e*e*t}function Mm(i,t){return 2*(1-i)*i*t}function Sm(i,t){return i*i*t}function bs(i,t,e,n){return vm(i,t)+Mm(i,e)+Sm(i,n)}function bm(i,t){let e=1-i;return e*e*e*t}function wm(i,t){let e=1-i;return 3*e*e*i*t}function Tm(i,t){return 3*(1-i)*i*i*t}function Em(i,t){return i*i*i*t}function ws(i,t,e,n,s){return bm(i,t)+wm(i,e)+Tm(i,n)+Em(i,s)}var Gr=class extends nn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends nn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ws(t,s.x,r.x,o.x,a.x),ws(t,s.y,r.y,o.y,a.y),ws(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends nn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends nn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends nn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends nn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y),bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Dl(a,c.x,l.x,u.x,f.x),Dl(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},$r=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:_i,CubicBezierCurve:Gr,CubicBezierCurve3:Xa,EllipseCurve:Us,LineCurve:Wr,LineCurve3:qa,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),Ya=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $r[s.type]().fromJSON(s))}return this}},Ns=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Us(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fs=class i extends De{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,f=new F,h=new xt,d=new F,g=new F,_=new F,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(g)}for(let M=0;M<=e;M++){let v=n+M*u*s,y=Math.sin(v),N=Math.cos(v);for(let C=0;C<=t.length-1;C++){f.x=t[C].x*y,f.y=t[C].y,f.z=t[C].x*N,o.push(f.x,f.y,f.z),h.x=M/e,h.y=C/(t.length-1),a.push(h.x,h.y);let E=c[3*C+0]*y,R=c[3*C+1],w=c[3*C+0]*N;l.push(E,R,w)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,N=y,C=y+t.length,E=y+t.length+1,R=y+1;r.push(N,C,R),r.push(E,R,C)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},es=class i extends Fs{constructor(t=1,e=1,n=4,s=8){let r=new Ns;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var J=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,_=[],m=n/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function M(){let y=new F,N=new F,C=0,E=(e-t)/n;for(let R=0;R<=r;R++){let w=[],b=R/r,D=b*(e-t)+t;for(let G=0;G<=s;G++){let H=G/s,Y=H*c+a,$=Math.sin(Y),W=Math.cos(Y);N.x=D*$,N.y=-b*n+m,N.z=D*W,f.push(N.x,N.y,N.z),y.set($,E,W).normalize(),h.push(y.x,y.y,y.z),d.push(H,1-b),w.push(g++)}_.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let b=_[w][R],D=_[w+1][R],G=_[w+1][R+1],H=_[w][R+1];(t>0||w!==0)&&(u.push(b,D,H),C+=3),(e>0||w!==r-1)&&(u.push(D,G,H),C+=3)}l.addGroup(p,C,0),p+=C}function v(y){let N=g,C=new xt,E=new F,R=0,w=y===!0?t:e,b=y===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,m*b,0),h.push(0,b,0),d.push(.5,.5),g++;let D=g;for(let G=0;G<=s;G++){let Y=G/s*c+a,$=Math.cos(Y),W=Math.sin(Y);E.x=w*W,E.y=m*b,E.z=w*$,f.push(E.x,E.y,E.z),h.push(0,b,0),C.x=$*.5+.5,C.y=W*.5*b+.5,d.push(C.x,C.y),g++}for(let G=0;G<s;G++){let H=N+G,Y=D+G;y===!0?u.push(Y,Y+1,H):u.push(Y+1,Y,H),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ke=class i extends J{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new F,y=new F,N=new F;for(let C=0;C<e.length;C+=3)d(e[C+0],v),d(e[C+1],y),d(e[C+2],N),c(v,y,N,M)}function c(M,v,y,N){let C=N+1,E=[];for(let R=0;R<=C;R++){E[R]=[];let w=M.clone().lerp(y,R/C),b=v.clone().lerp(y,R/C),D=C-R;for(let G=0;G<=D;G++)G===0&&R===C?E[R][G]=w:E[R][G]=w.clone().lerp(b,G/D)}for(let R=0;R<C;R++)for(let w=0;w<2*(C-R)-1;w++){let b=Math.floor(w/2);w%2===0?(h(E[R][b+1]),h(E[R+1][b]),h(E[R][b])):(h(E[R][b+1]),h(E[R+1][b+1]),h(E[R+1][b]))}}function l(M){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function u(){let M=new F;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=m(M)/2/Math.PI+.5,N=p(M)/Math.PI+.5;o.push(y,1-N)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let v=o[M+0],y=o[M+2],N=o[M+4],C=Math.max(v,y,N),E=Math.min(v,y,N);C>.9&&E<.1&&(v<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),N<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function d(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let M=new F,v=new F,y=new F,N=new F,C=new xt,E=new xt,R=new xt;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),C.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),N.copy(M).add(v).add(y).divideScalar(3);let D=m(N);_(C,b+0,M,D),_(E,b+2,v,D),_(R,b+4,y,D)}}function _(M,v,y,N){N<0&&M.x===1&&(o[v]=M.x-1),y.x===0&&y.z===0&&(o[v]=N/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Bn=class extends Ns{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ns().fromJSON(s))}return this}},Am={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,d;if(n&&(r=Lm(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)f=i[g],h=i[g+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return Os(r,o,e,a,c,d,0),o}};function uh(i,t,e,n,s){let r,o;if(s===Gm(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ul(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ul(r,i[r],i[r+1],o);return o&&ro(o,o.next)&&(zs(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||xe(e.prev,e,e.next)===0)){if(zs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Om(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Rm(i,n,s,r):Cm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Im(yi(i),t,e),Os(i,t,e,n,s,r,2)):o===2&&Pm(i,t,e,n,s,r):Os(yi(i),t,e,n,s,r,1);break}}}function Cm(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&Gi(s,a,r,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Rm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=a<c?a<l?a:l:c<l?c:l,g=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,m=u>f?u>h?u:h:f>h?f:h,p=Za(d,g,t,e,n),M=Za(_,m,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Gi(a,u,c,f,l,h,v.x,v.y)&&xe(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Gi(a,u,c,f,l,h,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Gi(a,u,c,f,l,h,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Gi(a,u,c,f,l,h,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Im(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ro(s,r)&&fh(s,n,n.next,r)&&Bs(s,r)&&Bs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zs(n),zs(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function Pm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vm(o,a)){let c=dh(o,a);o=yi(o,o.next),c=yi(c,c.next),Os(o,t,e,n,s,r,0),Os(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lm(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=uh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(zm(l));for(s.sort(Dm),r=0;r<s.length;r++)e=Um(s[r],e);return e}function Dm(i,t){return i.x-t.x}function Um(i,t){let e=Nm(i,t);if(!e)return t;let n=dh(e,i);return yi(n,n.next),yi(e,e.next)}function Nm(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Bs(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&Fm(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function Fm(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function Om(i,t,e,n){let s=i;do s.z===0&&(s.z=Za(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bm(s)}function Bm(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Za(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!km(i,t)&&(Bs(i,t)&&Bs(t,i)&&Hm(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||ro(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function fh(i,t,e,n){let s=vr(xe(i,t,e)),r=vr(xe(i,t,n)),o=vr(xe(e,n,i)),a=vr(xe(e,n,t));return!!(s!==r&&o!==a||s===0&&yr(i,e,t)||r===0&&yr(i,n,t)||o===0&&yr(e,i,n)||a===0&&yr(e,t,n))}function yr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vr(i){return i>0?1:i<0?-1:0}function km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bs(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function Hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dh(i,t){let e=new Ja(i.i,i.x,i.y),n=new Ja(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ul(i,t,e,n){let s=new Ja(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ja(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nl(t),Fl(n,t);let o=t.length;e.forEach(Nl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Fl(n,e[c]);let a=Am.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ni=class i extends De{constructor(t=new Bn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Wm,v,y=!1,N,C,E,R;p&&(v=p.getSpacedPoints(u),y=!0,h=!1,N=p.computeFrenetFrames(u,!1),C=new F,E=new F,R=new F),h||(m=0,d=0,g=0,_=0);let w=a.extractPoints(l),b=w.shape,D=w.holes;if(!Ts.isClockWise(b)){b=b.reverse();for(let et=0,dt=D.length;et<dt;et++){let U=D[et];Ts.isClockWise(U)&&(D[et]=U.reverse())}}let H=Ts.triangulateShape(b,D),Y=b;for(let et=0,dt=D.length;et<dt;et++){let U=D[et];b=b.concat(U)}function $(et,dt,U){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,U)}let W=b.length,rt=H.length;function z(et,dt,U){let Ft,lt,Pt,vt=et.x-dt.x,Ht=et.y-dt.y,It=U.x-et.x,I=U.y-et.y,S=vt*vt+Ht*Ht,X=vt*I-Ht*It;if(Math.abs(X)>Number.EPSILON){let j=Math.sqrt(S),nt=Math.sqrt(It*It+I*I),Q=dt.x-Ht/j,At=dt.y+vt/j,bt=U.x-I/nt,Et=U.y+It/nt,jt=((bt-Q)*I-(Et-At)*It)/(vt*I-Ht*It);Ft=Q+vt*jt-et.x,lt=At+Ht*jt-et.y;let mt=Ft*Ft+lt*lt;if(mt<=2)return new xt(Ft,lt);Pt=Math.sqrt(mt/2)}else{let j=!1;vt>Number.EPSILON?It>Number.EPSILON&&(j=!0):vt<-Number.EPSILON?It<-Number.EPSILON&&(j=!0):Math.sign(Ht)===Math.sign(I)&&(j=!0),j?(Ft=-Ht,lt=vt,Pt=Math.sqrt(S)):(Ft=vt,lt=Ht,Pt=Math.sqrt(S/2))}return new xt(Ft/Pt,lt/Pt)}let ct=[];for(let et=0,dt=Y.length,U=dt-1,Ft=et+1;et<dt;et++,U++,Ft++)U===dt&&(U=0),Ft===dt&&(Ft=0),ct[et]=z(Y[et],Y[U],Y[Ft]);let _t=[],pt,ft=ct.concat();for(let et=0,dt=D.length;et<dt;et++){let U=D[et];pt=[];for(let Ft=0,lt=U.length,Pt=lt-1,vt=Ft+1;Ft<lt;Ft++,Pt++,vt++)Pt===lt&&(Pt=0),vt===lt&&(vt=0),pt[Ft]=z(U[Ft],U[Pt],U[vt]);_t.push(pt),ft=ft.concat(pt)}for(let et=0;et<m;et++){let dt=et/m,U=d*Math.cos(dt*Math.PI/2),Ft=g*Math.sin(dt*Math.PI/2)+_;for(let lt=0,Pt=Y.length;lt<Pt;lt++){let vt=$(Y[lt],ct[lt],Ft);ut(vt.x,vt.y,-U)}for(let lt=0,Pt=D.length;lt<Pt;lt++){let vt=D[lt];pt=_t[lt];for(let Ht=0,It=vt.length;Ht<It;Ht++){let I=$(vt[Ht],pt[Ht],Ft);ut(I.x,I.y,-U)}}}let Nt=g+_;for(let et=0;et<W;et++){let dt=h?$(b[et],ft[et],Nt):b[et];y?(E.copy(N.normals[0]).multiplyScalar(dt.x),C.copy(N.binormals[0]).multiplyScalar(dt.y),R.copy(v[0]).add(E).add(C),ut(R.x,R.y,R.z)):ut(dt.x,dt.y,0)}for(let et=1;et<=u;et++)for(let dt=0;dt<W;dt++){let U=h?$(b[dt],ft[dt],Nt):b[dt];y?(E.copy(N.normals[et]).multiplyScalar(U.x),C.copy(N.binormals[et]).multiplyScalar(U.y),R.copy(v[et]).add(E).add(C),ut(R.x,R.y,R.z)):ut(U.x,U.y,f/u*et)}for(let et=m-1;et>=0;et--){let dt=et/m,U=d*Math.cos(dt*Math.PI/2),Ft=g*Math.sin(dt*Math.PI/2)+_;for(let lt=0,Pt=Y.length;lt<Pt;lt++){let vt=$(Y[lt],ct[lt],Ft);ut(vt.x,vt.y,f+U)}for(let lt=0,Pt=D.length;lt<Pt;lt++){let vt=D[lt];pt=_t[lt];for(let Ht=0,It=vt.length;Ht<It;Ht++){let I=$(vt[Ht],pt[Ht],Ft);y?ut(I.x,I.y+v[u-1].y,v[u-1].x+U):ut(I.x,I.y,f+U)}}}Z(),ot();function Z(){let et=s.length/3;if(h){let dt=0,U=W*dt;for(let Ft=0;Ft<rt;Ft++){let lt=H[Ft];Ut(lt[2]+U,lt[1]+U,lt[0]+U)}dt=u+m*2,U=W*dt;for(let Ft=0;Ft<rt;Ft++){let lt=H[Ft];Ut(lt[0]+U,lt[1]+U,lt[2]+U)}}else{for(let dt=0;dt<rt;dt++){let U=H[dt];Ut(U[2],U[1],U[0])}for(let dt=0;dt<rt;dt++){let U=H[dt];Ut(U[0]+W*u,U[1]+W*u,U[2]+W*u)}}n.addGroup(et,s.length/3-et,0)}function ot(){let et=s.length/3,dt=0;Mt(Y,dt),dt+=Y.length;for(let U=0,Ft=D.length;U<Ft;U++){let lt=D[U];Mt(lt,dt),dt+=lt.length}n.addGroup(et,s.length/3-et,1)}function Mt(et,dt){let U=et.length;for(;--U>=0;){let Ft=U,lt=U-1;lt<0&&(lt=et.length-1);for(let Pt=0,vt=u+m*2;Pt<vt;Pt++){let Ht=W*Pt,It=W*(Pt+1),I=dt+Ft+Ht,S=dt+lt+Ht,X=dt+lt+It,j=dt+Ft+It;Bt(I,S,X,j)}}}function ut(et,dt,U){c.push(et),c.push(dt),c.push(U)}function Ut(et,dt,U){Ot(et),Ot(dt),Ot(U);let Ft=s.length/3,lt=M.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);$t(lt[0]),$t(lt[1]),$t(lt[2])}function Bt(et,dt,U,Ft){Ot(et),Ot(dt),Ot(Ft),Ot(dt),Ot(U),Ot(Ft);let lt=s.length/3,Pt=M.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);$t(Pt[0]),$t(Pt[1]),$t(Pt[3]),$t(Pt[1]),$t(Pt[2]),$t(Pt[3])}function Ot(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function $t(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $r[s.type]().fromJSON(s)),new i(n,t.options)}},Wm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-f),new xt(h,1-g),new xt(_,1-p)]:[new xt(a,1-c),new xt(u,1-f),new xt(d,1-g),new xt(m,1-p)]}};function Xm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zn=class i extends $a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var at=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new F,h=new F,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let N=0;N<=e;N++){let C=N/e;f.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(C+y,1-v),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=u[p][M+1],y=u[p][M],N=u[p+1][M],C=u[p+1][M+1];(p!==0||o>0)&&d.push(v,y,C),(p!==n-1||c<Math.PI)&&d.push(y,N,C)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vt=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new F,f=new F,h=new F;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zr=class i extends De{constructor(t=new qr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new xt,u=new F,f=[],h=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){u=t.getPointAt(v/e,u);let y=o.normals[v],N=o.binormals[v];for(let C=0;C<=s;C++){let E=C/s*Math.PI*2,R=Math.sin(E),w=-Math.cos(E);c.x=w*y.x+R*N.x,c.y=w*y.y+R*N.y,c.z=w*y.z+R*N.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let N=(s+1)*(v-1)+(y-1),C=(s+1)*v+(y-1),E=(s+1)*v+y,R=(s+1)*(v-1)+y;g.push(N,C,R),g.push(C,E,R)}}function M(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $r[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var je=class extends ti{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dn=class extends je{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nc:r=t,a=2*e-n;break;case Fc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,c=2*n-e;break;case Fc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,v=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let N=0;N!==a;++N)r[N]=p*o[u+N]+M*o[l+N]+v*o[c+N]+y*o[f+N];return r}},Qa=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},ja=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[h+g]||_!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Ea;var vi=class extends pn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Ar;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends pn{};tc.prototype.ValueTypeName="color";var ec=class extends pn{};ec.prototype.ValueTypeName="number";var nc=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jr=class extends pn{InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends pn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ar;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends pn{};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},Ym=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:Ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kr=class extends is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ko=new me,Ol=new F,Bl=new F,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zl=new me,xs=new F,Ho=new F,oc=class extends Qr{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(xs),Ho.copy(n.position),Ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ho),n.updateMatrixWorld(),s.makeTranslation(-xs.x,-xs.y,-xs.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}},jr=class extends is{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ac=class extends Qr{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},to=class extends is{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Sc="\\[\\]\\.:\\/",$m=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",Zm="[^"+Sc.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",bc),Km=/(WCOD+)?/.source.replace("WCOD",Zm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),tg=new RegExp("^"+Jm+Km+Qm+jm+"$"),eg=["material","materials","bones","map"],cc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($m,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=cc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);var Vl=new me,eo=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(t,e=!0,n=[]){return lc(t,this,n,e),n.sort(kl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,n,e);return n.sort(kl),n}};function kl(i,t){return i.distance-t.distance}function lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)lc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hc);var sn='"Noto Sans HK", "PingFang HK", "Microsoft JhengHei", sans-serif',ii='"Gluten", "Trebuchet MS", "Arial Rounded MT Bold", sans-serif';function fe(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new Ds(n);return r.colorSpace=Oe,r.needsUpdate=!0,r}function wc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new Ds(n);return r.needsUpdate=!0,r}function bi(i){let t=i>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function ng(){let i=new Map,t={clayBump(){let e=wc(256,256,(n,s,r)=>{let o=bi(1337);n.fillStyle="#808080",n.fillRect(0,0,s,r);for(let a=0;a<160;a++){let c=o()*s,l=o()*r,u=Math.floor(118+o()*20);n.strokeStyle=`rgba(${u},${u},${u},0.22)`,n.lineWidth=1.5+o()*3,n.beginPath(),n.moveTo(c,l),n.quadraticCurveTo(c+(o()-.5)*28,l+(o()-.5)*16,c+(o()-.5)*40,l+(o()-.5)*24),n.stroke()}for(let a=0;a<820;a++){let c=o()*s,l=o()*r,u=1.2+o()*4.8,f=Math.floor(108+o()*42);n.fillStyle=`rgba(${f},${f},${f},0.3)`,n.beginPath(),n.arc(c,l,u,0,Math.PI*2),n.fill()}});return e.wrapS=e.wrapT=Ke,e.repeat.set(2,2),e},clayRough(){let e=wc(256,256,(n,s,r)=>{let o=bi(2026);n.fillStyle="#dcdcdc",n.fillRect(0,0,s,r);for(let a=0;a<480;a++){let c=Math.floor(196+o()*54);n.fillStyle=`rgba(${c},${c},${c},0.26)`,n.beginPath(),n.arc(o()*s,o()*r,4+o()*14,0,Math.PI*2),n.fill()}});return e.wrapS=e.wrapT=Ke,e.repeat.set(2,2),e},metalBrush(){let e=wc(256,256,(n,s,r)=>{let o=bi(909);n.fillStyle="#c8c8c8",n.fillRect(0,0,s,r);for(let a=0;a<r;a+=2){let c=Math.floor(170+o()*72);n.fillStyle=`rgba(${c},${c},${c},0.35)`,n.fillRect(0,a,s,1+o()*1.4)}});return e.wrapS=e.wrapT=Ke,e.repeat.set(2,2),e},woodPlank(){let e=fe(512,512,(n,s,r)=>{let o=bi(42),a=6,c=r/a,l=["#d49f64","#c78e52","#daa86f","#c3894e","#d19b60","#ce965a"];for(let u=0;u<a;u++){let f=u*c,h=n.createLinearGradient(0,f,s,f+c);h.addColorStop(0,l[u%l.length]),h.addColorStop(.55,l[(u+2)%l.length]),h.addColorStop(1,l[(u+4)%l.length]),n.fillStyle=h,n.fillRect(0,f,s,c);for(let m=0;m<22;m++){let p=f+4+o()*(c-8);n.strokeStyle=o()>.45?"rgba(102,58,22,0.18)":"rgba(255,238,204,0.16)",n.lineWidth=1.2+o()*2.2,n.beginPath(),n.moveTo(0,p),n.bezierCurveTo(s*.33,p+(o()-.5)*9,s*.66,p+(o()-.5)*9,s,p),n.stroke()}let d=(u*157+90)%(s-110)+55,g=f+c*(.35+u%3*.14);n.strokeStyle="rgba(96,52,20,0.2)",n.lineWidth=2,n.beginPath(),n.ellipse(d,g,18,6,0,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(68,36,14,0.48)",n.fillRect(0,f,s,4),n.fillStyle="rgba(255,244,218,0.26)",n.fillRect(0,f+4,s,2.5);let _=(u*149+86)%(s-84)+42;n.fillStyle="rgba(68,36,14,0.38)",n.fillRect(_,f,3.5,c);for(let m of[_-13,_+16])for(let p of[f+18,f+c-18])n.fillStyle="#5c3b1e",n.beginPath(),n.arc(m,p,4.6,0,Math.PI*2),n.fill(),n.fillStyle="#e8c474",n.beginPath(),n.arc(m-.8,p-.8,2.6,0,Math.PI*2),n.fill(),n.fillStyle="#fff6cf",n.beginPath(),n.arc(m-1.5,p-1.5,1.1,0,Math.PI*2),n.fill()}});return e.wrapS=e.wrapT=Ke,e.repeat.set(2,2),e},stoneWall(){let e=fe(512,256,(n,s,r)=>{let o=bi(88);n.fillStyle="#a59f93",n.fillRect(0,0,s,r);let a=4,c=r/a,l=["#d3ccc0","#c7c0b3","#dcd5c9","#bfb8ab","#cec7ba"];for(let u=0;u<a;u++){let f=u*c,h=u%2*-56;for(;h<s;){let d=88+Math.floor(o()*48);n.fillStyle=l[Math.floor(o()*l.length)],n.fillRect(h+4,f+4,d-8,c-8);for(let g=0;g<16;g++)n.fillStyle=g%2?"rgba(80,75,68,0.16)":"rgba(255,252,246,0.22)",n.fillRect(h+8+o()*(d-18),f+8+o()*(c-18),3,2);n.fillStyle="rgba(255,252,244,0.28)",n.fillRect(h+4,f+4,d-8,5),n.fillStyle="rgba(62,58,52,0.25)",n.fillRect(h+4,f+c-9,d-8,5),h+=d}}});return e.wrapS=e.wrapT=Ke,e.repeat.set(4,1),e},pineappleCrust(){return fe(512,512,(e,n,s)=>{let r=e.createRadialGradient(n*.48,s*.42,28,n*.5,s*.5,n*.62);r.addColorStop(0,"#ffe48c"),r.addColorStop(.58,"#f3ae3c"),r.addColorStop(1,"#c76e1c"),e.fillStyle=r,e.fillRect(0,0,n,s);let o=64;e.strokeStyle="#8f420c",e.lineWidth=9;for(let c=-s;c<n+s;c+=o)e.beginPath(),e.moveTo(c,0),e.lineTo(c+s,s),e.stroke(),e.beginPath(),e.moveTo(c,s),e.lineTo(c+s,0),e.stroke();e.strokeStyle="rgba(255,248,210,0.6)",e.lineWidth=3.5;for(let c=-s+7;c<n+s;c+=o)e.beginPath(),e.moveTo(c,0),e.lineTo(c+s,s),e.stroke(),e.beginPath(),e.moveTo(c,s),e.lineTo(c+s,0),e.stroke();let a=bi(777);for(let c=0;c<140;c++)e.fillStyle="rgba(255,252,224,0.45)",e.beginPath(),e.arc(a()*n,a()*s,1.4+a()*1.8,0,Math.PI*2),e.fill()})},riceSack(){return fe(512,512,(e,n,s)=>{e.fillStyle="#f4e5c8",e.fillRect(0,0,n,s);for(let r=0;r<n;r+=10)e.strokeStyle=r%20===0?"rgba(160,126,82,0.22)":"rgba(255,250,238,0.24)",e.lineWidth=3,e.beginPath(),e.moveTo(r,0),e.lineTo(r,s),e.stroke(),e.beginPath(),e.moveTo(0,r),e.lineTo(n,r),e.stroke();e.fillStyle="#c9352b",e.fillRect(0,48,n,20),e.fillRect(0,s-68,n,20),e.fillStyle="#2b7c6e",e.fillRect(0,74,n,6),e.fillRect(0,s-78,n,6),e.save(),e.translate(n/2,s/2+4),e.fillStyle="#fff9ed",e.strokeStyle="#c9352b",e.lineWidth=14,e.beginPath(),e.moveTo(0,-134),e.lineTo(134,0),e.lineTo(0,134),e.lineTo(-134,0),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="#e09c2b",e.lineWidth=4.5,e.beginPath(),e.moveTo(0,-110),e.lineTo(110,0),e.lineTo(0,110),e.lineTo(-110,0),e.closePath(),e.stroke(),e.fillStyle="#b8241d",e.font=`900 142px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u7C73",0,8),e.restore()})},checkerTile(){let e=fe(256,256,(n,s,r)=>{for(let a=0;a<r;a+=64)for(let c=0;c<s;c+=64){let l=(c/64+a/64)%2===0;n.fillStyle=l?"#1d8b79":"#fff7e5",n.fillRect(c,a,64,64),n.fillStyle="rgba(255,255,255,0.28)",n.fillRect(c+3,a+3,58,4),n.fillRect(c+3,a+3,4,58),n.strokeStyle="rgba(38,52,48,0.22)",n.lineWidth=3,n.strokeRect(c+1.5,a+1.5,61,61)}});return e.wrapS=e.wrapT=Ke,e.repeat.set(3,1.5),e},stripeRed(){let e=fe(256,128,(n,s,r)=>{let a=s/8;for(let c=0;c<8;c++)n.fillStyle=c%2===0?"#df443a":"#fff8eb",n.fillRect(c*a,0,a,r);n.fillStyle="rgba(255,255,255,0.12)";for(let c=0;c<r;c+=6)n.fillRect(0,c,s,2);n.fillStyle="#ffd15c",n.fillRect(0,r-14,s,14),n.strokeStyle="#b83028",n.lineWidth=2,n.setLineDash([6,4]),n.beginPath(),n.moveTo(0,r-17),n.lineTo(s,r-17),n.stroke()});return e.wrapS=e.wrapT=Ke,e},stripeCoral(){let e=fe(256,128,(n,s,r)=>{let a=s/8;for(let c=0;c<8;c++)n.fillStyle=c%2===0?"#ff6b4a":"#fff8eb",n.fillRect(c*a,0,a,r);n.fillStyle="rgba(255,255,255,0.12)";for(let c=0;c<r;c+=6)n.fillRect(0,c,s,2);n.fillStyle="#14968b",n.fillRect(0,r-15,s,15)});return e.wrapS=e.wrapT=Ke,e},brick(){let e=fe(512,512,(n,s,r)=>{let o=bi(450);n.fillStyle="#ddd1be",n.fillRect(0,0,s,r);let a=10,c=r/a,l=84,u=["#b84136","#c44b3e","#a9392f","#cc5545","#b23e33"];for(let f=0;f<a;f++){let h=f*c,d=f%2*(-l*.5);for(;d<s;)n.fillStyle=u[Math.floor(o()*u.length)],n.fillRect(d+4,h+4,l-8,c-8),n.fillStyle="rgba(255,224,196,0.2)",n.fillRect(d+4,h+4,l-8,5),n.fillStyle="rgba(70,22,18,0.2)",n.fillRect(d+4,h+c-9,l-8,5),d+=l}});return e.wrapS=e.wrapT=Ke,e.repeat.set(1.5,2.5),e},clockFace(){return fe(512,512,(e,n,s)=>{let r=n/2,o=s/2,a=n*.45,c=e.createRadialGradient(r,o-30,24,r,o,a+12);c.addColorStop(0,"#fffdf6"),c.addColorStop(.85,"#fff4db"),c.addColorStop(1,"#e8d8b6"),e.fillStyle=c,e.beginPath(),e.arc(r,o,a+12,0,Math.PI*2),e.fill(),e.strokeStyle="#3a2e28",e.lineWidth=14,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.stroke(),e.strokeStyle="#c89b3c",e.lineWidth=6,e.beginPath(),e.arc(r,o,a-20,0,Math.PI*2),e.stroke();let l=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];e.fillStyle="#222430",e.textAlign="center",e.textBaseline="middle";for(let u=0;u<12;u++){let f=u*Math.PI/6-Math.PI/2;e.strokeStyle="#222430",e.lineWidth=u%3===0?10:5,e.beginPath(),e.moveTo(r+Math.cos(f)*(a-24),o+Math.sin(f)*(a-24)),e.lineTo(r+Math.cos(f)*(a-48),o+Math.sin(f)*(a-48)),e.stroke(),e.font=u%3===0?"bold 46px Georgia, serif":"bold 32px Georgia, serif",e.fillText(l[u],r+Math.cos(f)*(a-80),o+Math.sin(f)*(a-80))}e.strokeStyle="#1b1d28",e.lineCap="round",e.lineWidth=18,e.beginPath(),e.moveTo(r,o),e.lineTo(r-84,o-68),e.stroke(),e.lineWidth=12,e.beginPath(),e.moveTo(r,o),e.lineTo(r+116,o-88),e.stroke(),e.fillStyle="#d9a426",e.beginPath(),e.arc(r,o,20,0,Math.PI*2),e.fill()})},badge18222(){return fe(512,288,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#233368"),r.addColorStop(1,"#141e42"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#ffd45c",e.lineWidth=14,e.strokeRect(14,14,n-28,s-28),e.fillStyle="#ff5c4a",e.fillRect(26,26,n-52,68),e.fillStyle="#fff9ec",e.font=`900 42px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u9632\u9A19\u6613 ANTI-SCAM",n/2,62),e.fillStyle="#ffe470",e.font=`900 124px ${ii}`,e.fillText("18222",n/2,190)})},neonSign(){return fe(512,288,(e,n,s)=>{e.fillStyle="#171c36",e.fillRect(0,0,n,s),e.shadowColor="#38f3dc",e.shadowBlur=26,e.strokeStyle="#5cffea",e.lineWidth=13,e.strokeRect(18,18,n-36,s-36),e.shadowColor="#ff5fa8",e.shadowBlur=28,e.strokeStyle="#ff7eb8",e.lineWidth=6,e.strokeRect(38,38,n-76,s-76),e.fillStyle="#ff8ac0",e.font=`900 112px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u8336\u9910\u5EF3",n/2,132),e.shadowColor="#ffe26a",e.shadowBlur=16,e.fillStyle="#ffeb8e",e.font=`800 34px ${ii}`,e.fillText("CHA CHAAN TENG",n/2,224)})},chalkboard(){return fe(512,384,(e,n,s)=>{e.fillStyle="#22342e",e.fillRect(0,0,n,s),e.strokeStyle="#b87c42",e.lineWidth=26,e.strokeRect(13,13,n-26,s-26),e.strokeStyle="rgba(255,232,175,0.3)",e.lineWidth=4,e.strokeRect(36,36,n-72,s-72),e.fillStyle="#ffe588",e.font=`900 66px ${sn}`,e.textAlign="center",e.fillText("\u65B0\u9BAE\u51FA\u7210",n/2,114),e.fillStyle="#fff8eb",e.font=`700 58px ${sn}`,e.fillText("\u83E0\u863F\u5305 $8",n/2,212),e.fillStyle="#ffc09c",e.font=`700 50px ${sn}`,e.fillText("\u6E2F\u5F0F\u5976\u8336 $16",n/2,296)})},kioskScreen(){return fe(512,384,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#125862"),r.addColorStop(1,"#0b323e"),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="#3bf0c8",e.font=`800 40px ${sn}`,e.textAlign="center",e.fillText("\u516B\u9054\u901A \xB7 \u5132\u84C4\u9918\u984D",n/2,68),e.fillStyle="#fff7d2",e.font=`900 84px ${ii}`,e.fillText("HK$1,888",n/2,170),[52,80,104,128,156].forEach((a,c)=>{e.fillStyle=c===4?"#ffd552":"#34e2bc",e.fillRect(76+c*76,344-a*.72,48,a*.72)})})},shopBanner(){return fe(512,192,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#1b5953"),r.addColorStop(1,"#12403c"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#f4c652",e.lineWidth=10,e.strokeRect(12,12,n-24,s-24),e.fillStyle="#ffe99a",e.font=`900 76px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u6D77\u508D\u5C0F\u5929\u5730",n/2,76),e.fillStyle="#fff7e8",e.font=`800 32px ${ii}`,e.fillText("HARBOUR KEEP \xB7 1/F",n/2,144)})},pierPlaque(){return fe(512,160,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#f7d262"),r.addColorStop(.5,"#d89c2e"),r.addColorStop(1,"#f4cb58"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#6c4814",e.lineWidth=10,e.strokeRect(12,12,n-24,s-24),e.strokeStyle="rgba(255,248,210,0.65)",e.lineWidth=3,e.strokeRect(20,20,n-40,s-40),e.fillStyle="#2b1d0c",e.font=`900 56px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u6D77\u508D\u5C0F\u5929\u5730",n/2,62),e.font=`800 26px ${ii}`,e.fillText("VICTORIA HARBOUR KEEP",n/2,118)})},passbook(){return fe(256,384,(e,n,s)=>{e.fillStyle="#14968b",e.fillRect(0,0,n,s),e.fillStyle="#fff7e6",e.fillRect(0,88,n,52),e.fillStyle="#ffd354",e.fillRect(0,140,n,14),e.fillStyle="#134d48",e.font=`900 40px ${sn}`,e.textAlign="center",e.fillText("\u5132\u84C4\u5B58\u647A",n/2,126),e.fillStyle="#fff6e5",e.font=`800 32px ${ii}`,e.fillText("SAVINGS",n/2,256)})},calcScreen(){return fe(256,340,(e,n,s)=>{e.fillStyle="#eee5d4",e.fillRect(0,0,n,s),e.fillStyle="#a8cdb0",e.fillRect(22,24,n-44,82),e.strokeStyle="#485a4e",e.lineWidth=6,e.strokeRect(22,24,n-44,82),e.fillStyle="#1b3324",e.font="bold 38px monospace",e.textAlign="right",e.fillText("APR 0%",n-34,78);for(let r=0;r<4;r++)for(let o=0;o<4;o++){e.fillStyle=o===3?"#f47e54":r===0?"#14968b":"#3a4556";let a=24+o*53,c=128+r*48;e.fillRect(a,c,44,38),e.fillStyle="rgba(255,255,255,0.28)",e.fillRect(a,c,44,7)}})},tramSign(){return fe(512,192,(e,n,s)=>{e.fillStyle="#145435",e.fillRect(0,0,n,s),e.fillStyle="#fff5dc",e.fillRect(16,18,n-32,s-36),e.strokeStyle="#d9a226",e.lineWidth=8,e.strokeRect(24,26,n-48,s-52),e.fillStyle="#11442b",e.font=`900 62px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u5805\u5C3C\u5730\u57CE \xB7 \u53EE\u53EE",n/2,78),e.font=`800 30px ${ii}`,e.fillText("HK TRAMWAYS \xB7 DAY 30",n/2,136)})},laisee(){return fe(256,320,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#e3312c"),r.addColorStop(1,"#bc1f1f"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#ffd552",e.lineWidth=10,e.strokeRect(18,18,n-36,s-36),e.fillStyle="#ffd552",e.beginPath(),e.arc(n/2,s/2,68,0,Math.PI*2),e.fill(),e.fillStyle="#b81d1d",e.font=`900 68px ${sn}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u5927\u5409",n/2,s/2+4)})},coinFace(){return fe(256,256,(e,n,s)=>{let r=n/2,o=s/2,a=e.createRadialGradient(r-24,o-24,16,r,o,120);a.addColorStop(0,"#fff4a8"),a.addColorStop(.58,"#f7be34"),a.addColorStop(1,"#c27c0e"),e.fillStyle=a,e.fillRect(0,0,n,s),e.strokeStyle="#fff6be",e.lineWidth=9,e.beginPath(),e.arc(r,o,102,0,Math.PI*2),e.stroke(),e.strokeStyle="#a8680a",e.lineWidth=3,e.beginPath(),e.arc(r,o,88,0,Math.PI*2),e.stroke(),e.fillStyle="#ffe984";for(let c=0;c<5;c++){let l=c*Math.PI*2/5-Math.PI/2;e.save(),e.translate(r+Math.cos(l)*36,o+Math.sin(l)*36),e.rotate(l),e.beginPath(),e.ellipse(0,0,28,14,0,0,Math.PI*2),e.fill(),e.restore()}e.fillStyle="#b3730e",e.beginPath(),e.arc(r,o,15,0,Math.PI*2),e.fill()})},waterRipple(){return fe(256,256,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r/2;for(let c=1;c<=5;c++){let l=22+c*21;n.strokeStyle=`rgba(230,252,255,${.28-c*.035})`,n.lineWidth=c===1?5:3,n.setLineDash([28,16,14,18]),n.beginPath(),n.arc(o,a,l,c*.4,Math.PI*2+c*.4),n.stroke()}})},shadowDisc(){return fe(128,128,(e,n,s)=>{let r=n/2,o=s/2,a=e.createRadialGradient(r,o,6,r,o,n*.48);a.addColorStop(0,"rgba(22,30,52,0.58)"),a.addColorStop(.55,"rgba(22,30,52,0.24)"),a.addColorStop(1,"rgba(22,30,52,0)"),e.fillStyle=a,e.fillRect(0,0,n,s)})},coasterDial(){return fe(512,512,(e,n,s)=>{let r=n/2,o=s/2,a=e.createRadialGradient(r-24,o-28,22,r,o,n*.5);a.addColorStop(0,"#ebd1a8"),a.addColorStop(.55,"#c59056"),a.addColorStop(.86,"#96602e"),a.addColorStop(1,"#6f411a"),e.fillStyle=a,e.fillRect(0,0,n,s),e.strokeStyle="rgba(86,46,16,0.16)",e.lineWidth=3;for(let c=34;c<240;c+=20)e.beginPath(),e.arc(r,o,c,0,Math.PI*2),e.stroke();e.strokeStyle="#f4d272",e.lineWidth=7,e.beginPath(),e.arc(r,o,214,0,Math.PI*2),e.stroke(),e.lineWidth=3.5,e.beginPath(),e.arc(r,o,192,0,Math.PI*2),e.stroke();for(let c=0;c<36;c++){let l=c*Math.PI*2/36,u=c%9===0,f=c%3===0,h=u?168:f?176:184;e.lineWidth=u?6:f?3.5:2,e.beginPath(),e.moveTo(r+Math.cos(l)*h,o+Math.sin(l)*h),e.lineTo(r+Math.cos(l)*208,o+Math.sin(l)*208),e.stroke()}e.strokeStyle="rgba(255,244,212,0.34)",e.lineWidth=3,e.beginPath(),e.arc(r,o,126,0,Math.PI*2),e.stroke()})},trophy100(){return fe(512,192,(e,n,s)=>{let r=e.createLinearGradient(0,0,n,s);r.addColorStop(0,"#f5c442"),r.addColorStop(.5,"#cf8f1a"),r.addColorStop(1,"#f2bf3c"),e.fillStyle=r,e.fillRect(0,0,n,s),e.strokeStyle="#fff5b8",e.lineWidth=10,e.strokeRect(14,14,n-28,s-28),e.fillStyle="#3a2204",e.font=`900 84px ${ii}`,e.textAlign="center",e.textBaseline="middle",e.fillText("100 DAYS",n/2,s/2+4)})}};return{get(e){if(!i.has(e)){let n=t[e];if(!n)throw new Error("Unknown texture: "+e);i.set(e,n())}return i.get(e)},dispose(){for(let e of i.values())e.dispose();i.clear()}}}function oo(i="day"){let t={day:["#ffffff","#d8f4ff","#ffeecd","#82c5cc"],dusk:["#ffe7c2","#ffab8a","#c88ec4","#554c82"],night:["#95b4ff","#3b5294","#272e62","#161a38"]},e=t[i]||t.day,n=fe(256,128,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,e[0]),a.addColorStop(.36,e[1]),a.addColorStop(.62,e[2]),a.addColorStop(1,e[3]),s.fillStyle=a,s.fillRect(0,0,r,o);let c=s.createLinearGradient(0,o*.44,0,o*.58);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.5,i==="night"?"rgba(130,210,255,0.45)":"rgba(255,252,240,0.68)"),c.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=c,s.fillRect(0,o*.44,r,o*.14);let l=(u,f,h,d)=>{let g=s.createRadialGradient(u,f,h*.1,u,f,h);g.addColorStop(0,d),g.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=g,s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fill()};l(r*.24,o*.2,34,i==="night"?"rgba(200,228,255,0.9)":"rgba(255,255,255,0.95)"),l(r*.72,o*.24,28,i==="dusk"?"rgba(255,214,170,0.85)":"rgba(255,255,255,0.82)"),l(r*.5,o*.08,26,"rgba(255,255,255,0.75)")});return n.mapping=Es,n}function ao(i="day"){let t={day:{stops:[[0,"#4ca9e6"],[.34,"#7cd0f5"],[.5,"#c9eef6"],[.68,"#d9f4eb"],[1,"#63b7c6"]],haze:"rgba(255,250,238,0.34)"},dusk:{stops:[[0,"#382f72"],[.27,"#8e589a"],[.48,"#f08a6d"],[.64,"#ffd18c"],[1,"#4a4375"]],haze:"rgba(255,218,162,0.3)"},night:{stops:[[0,"#0b112c"],[.34,"#16214f"],[.53,"#273774"],[.7,"#1f2e62"],[1,"#0c1532"]],haze:"rgba(110,162,235,0.18)"}},e=t[i]||t.day;return fe(64,512,(n,s,r)=>{let o=n.createLinearGradient(0,0,0,r);for(let[c,l]of e.stops)o.addColorStop(c,l);n.fillStyle=o,n.fillRect(0,0,s,r);let a=n.createLinearGradient(0,r*.42,0,r*.62);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.55,e.haze),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,r*.42,s,r*.2)})}function ph(i={}){let t=ng(),e=new Map,n=[],s=!!i.softwareGL,r=s?null:t.get("clayBump"),o=s?null:t.get("clayRough"),a=s?null:t.get("metalBrush");function c(f,h){return e.has(f)||e.set(f,h()),e.get(f)}function l(f,h=.52){return new Wt(f).lerp(new Wt(16775146),h)}return{tex:t,emissives:n,clay(f,h={}){var g,_;let d=`clay:${f}:${(g=h.rough)!=null?g:.46}:${h.flat?1:0}:${(_=h.side)!=null?_:0}`;return c(d,()=>{var m,p,M,v;return s?new je({color:f,roughness:(m=h.rough)!=null?m:.46,metalness:(p=h.metalness)!=null?p:.03,envMapIntensity:.78,flatShading:!!h.flat,side:h.side||0}):new dn({color:f,roughness:(M=h.rough)!=null?M:.48,roughnessMap:h.noBump?null:o,metalness:(v=h.metalness)!=null?v:.02,bumpMap:h.noBump?null:r,bumpScale:h.noBump?0:.007,clearcoat:.14,clearcoatRoughness:.45,sheen:.36,sheenRoughness:.58,sheenColor:l(f,.55),envMapIntensity:.85,flatShading:!!h.flat,side:h.side||0})})},gloss(f,h={}){var g;let d=`gloss:${f}:${(g=h.rough)!=null?g:.16}`;return c(d,()=>{var _,m,p,M;return s?new je({color:f,roughness:(_=h.rough)!=null?_:.16,metalness:(m=h.metalness)!=null?m:.08,envMapIntensity:1.15}):new dn({color:f,roughness:(p=h.rough)!=null?p:.15,metalness:(M=h.metalness)!=null?M:.03,clearcoat:.92,clearcoatRoughness:.07,ior:1.54,reflectivity:.78,envMapIntensity:1.32})})},enamel(f,h={}){var g,_,m;let d=`enamel:${f}:${(g=h.rough)!=null?g:.24}:${(_=h.metalness)!=null?_:""}:${(m=h.side)!=null?m:0}`;return c(d,()=>{var p,M,v,y;return s?new je({color:f,roughness:(p=h.rough)!=null?p:.24,metalness:Math.min(.14,(M=h.metalness)!=null?M:.08),envMapIntensity:1.05,side:h.side||0}):new dn({color:f,roughness:(v=h.rough)!=null?v:.22,metalness:(y=h.metalness)!=null?y:.08,clearcoat:.8,clearcoatRoughness:.1,ior:1.5,reflectivity:.72,envMapIntensity:1.24,side:h.side||0})})},fabric(f,h={}){var g,_;let d=`fabric:${f}:${(g=h.rough)!=null?g:.72}:${(_=h.side)!=null?_:0}`;return c(d,()=>{var m,p;return s?new je({color:f,roughness:(m=h.rough)!=null?m:.72,metalness:0,envMapIntensity:.55,side:h.side||0}):new dn({color:f,roughness:(p=h.rough)!=null?p:.74,metalness:0,bumpMap:r,bumpScale:.01,sheen:.68,sheenRoughness:.64,sheenColor:l(f,.62),envMapIntensity:.52,side:h.side||0})})},metal(f,h=.22,d=.82){let g=`metal:${f}:${h}:${d}`;return c(g,()=>s?new je({color:f,roughness:Math.max(.24,h),metalness:Math.min(.62,d),envMapIntensity:1.45}):new dn({color:f,roughness:Math.max(.18,h),roughnessMap:a,metalness:d,bumpMap:a,bumpScale:.003,clearcoat:.34,clearcoatRoughness:.18,envMapIntensity:1.58}))},glass(f=14677759,h=.42){let d=`glass:${f}:${h}`;return c(d,()=>{let g=s?je:dn;return new g({color:f,roughness:.06,metalness:.08,transparent:!0,opacity:h,depthWrite:!1,envMapIntensity:1.55,...s?{}:{clearcoat:1,clearcoatRoughness:.04,ior:1.48}})})},emissive(f,h=.7,d=2.1,g={}){let _=`em:${f}:${h}:${d}:${g.transparent?g.opacity:1}`;return c(_,()=>{var p,M,v,y,N;let m=new je({color:(p=g.color)!=null?p:f,emissive:new Wt(f),emissiveIntensity:h,roughness:(M=g.rough)!=null?M:.26,metalness:(v=g.metalness)!=null?v:.05,transparent:!!g.transparent,opacity:(y=g.opacity)!=null?y:1,depthWrite:(N=g.depthWrite)!=null?N:!g.transparent,side:g.side||0});return n.push({mat:m,base:h,night:d}),m})},textured(f,h={}){var _,m,p;let d=h.finish||"default",g=`tx:${f}:${d}:${(_=h.rough)!=null?_:""}:${(m=h.metal)!=null?m:""}:${h.emissive?1:0}:${(p=h.side)!=null?p:0}`;return c(g,()=>{var C,E,R,w,b,D,G,H,Y,$,W;let M=t.get(f),v=(C=h.rough)!=null?C:d==="glaze"?.2:d==="lacquer"?.34:d==="fabric"?.74:d==="metal"?.22:.54,y=(E=h.metal)!=null?E:d==="metal"?s?.55:.76:.04,N;return s?N=new je({map:M,color:(R=h.color)!=null?R:16777215,roughness:v,metalness:y,envMapIntensity:d==="glaze"||d==="metal"?1.25:.75,side:h.side||0,transparent:!!h.transparent,opacity:(w=h.opacity)!=null?w:1}):N=new dn({map:M,color:(b=h.color)!=null?b:16777215,roughness:v,metalness:y,bumpMap:d==="metal"?a:d==="glaze"?null:r,bumpScale:d==="metal"?.003:d==="fabric"?.008:.004,clearcoat:d==="glaze"?.86:d==="lacquer"?.48:d==="metal"?.35:0,clearcoatRoughness:d==="glaze"?.08:.22,sheen:d==="fabric"?.58:0,sheenRoughness:.66,sheenColor:new Wt(16774632),envMapIntensity:(D=h.env)!=null?D:d==="glaze"||d==="metal"?1.25:.78,side:h.side||0,transparent:!!h.transparent,opacity:(G=h.opacity)!=null?G:1}),h.emissive&&(N.emissive=new Wt((H=h.emissiveColor)!=null?H:16777215),N.emissiveMap=M,N.emissiveIntensity=(Y=h.baseEmissive)!=null?Y:.55,n.push({mat:N,base:($=h.baseEmissive)!=null?$:.55,night:(W=h.nightEmissive)!=null?W:1.65})),N})},shadowMat(f=.36){let h=`sh:${f}`;return c(h,()=>new ei({map:t.get("shadowDisc"),transparent:!0,opacity:f,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}))},lockedMat(f=0){let h=`locked:${f}`,d=f===0?13952754:f===1?11454684:15463674;return c(h,()=>s?new je({color:d,roughness:.34,metalness:f===2?.28:.1,emissive:new Wt(2638689),emissiveIntensity:.15,envMapIntensity:1}):new dn({color:d,roughness:.34,metalness:f===2?.26:.08,bumpMap:r,bumpScale:.005,clearcoat:.72,clearcoatRoughness:.18,sheen:.55,sheenColor:new Wt(12119807),emissive:new Wt(2638689),emissiveIntensity:.14,envMapIntensity:1.1}))},setNightFactor(f){let h=Math.max(0,Math.min(1,f));for(let d of n)d.mat.emissiveIntensity=d.base+(d.night-d.base)*h},dispose(){for(let f of e.values())f.dispose();e.clear(),n.length=0,t.dispose()}}}function k(i,t,e,n=.06,s=.024,r=3){let o=Math.min(s,i*.22,t*.22,e*.32),a=Math.max(.01,i-o*2),c=Math.max(.01,t-o*2),l=Math.max(.01,e-o*2),u=Math.min(n,a*.45,c*.45),f=-a/2,h=-c/2,d=new Bn;d.moveTo(f+u,h),d.lineTo(f+a-u,h),d.quadraticCurveTo(f+a,h,f+a,h+u),d.lineTo(f+a,h+c-u),d.quadraticCurveTo(f+a,h+c,f+a-u,h+c),d.lineTo(f+u,h+c),d.quadraticCurveTo(f,h+c,f,h+c-u),d.lineTo(f,h+u),d.quadraticCurveTo(f,h,f+u,h);let g=new ni(d,{depth:l,bevelEnabled:o>.001,bevelThickness:o,bevelSize:o,bevelSegments:r,curveSegments:r+2});return g.center(),g}function Mn(i,t=24){let e=i.map(([n,s])=>new xt(n,s));return new Fs(e,t)}function oe(i,t,e=20,n=8,s=!1){let r=new _i(i.map(o=>o instanceof F?o:new F(o[0],o[1],o[2])),s);return new Zr(r,e,t,n,s)}function te(i,t=.04,e=2.6,n=1,s={}){var f;let r=i.attributes.position;if(!r)return i;let o=1/0;if(s.flatBottom)for(let h=0;h<r.count;h++){let d=r.getY(h);d<o&&(o=d)}let a=(f=s.yScale)!=null?f:.82,c=n*1.73,l=n*2.31,u=n*3.17;for(let h=0;h<r.count;h++){let d=r.getX(h),g=r.getY(h),_=r.getZ(h),m=Math.sin(d*e+c)*Math.cos(g*e*1.13+l)+.45*Math.sin((_-d)*e*1.67+u)+.28*Math.cos((g+_)*e*2.05-n*.9),p=Math.hypot(d,g,_)||1,M=m*t*.65,v=g+g/p*M*a;s.flatBottom&&g<=o+.04&&(v=g),r.setXYZ(h,d+d/p*M,v,_+_/p*M)}return r.needsUpdate=!0,i.computeVertexNormals(),i}function x(i,t,e={}){let n=new Le(i,t);return n.castShadow=e.cast!==!1,n.receiveShadow=e.recv!==!1,e.pos&&n.position.set(e.pos[0],e.pos[1],e.pos[2]),e.rot&&n.rotation.set(e.rot[0],e.rot[1],e.rot[2]),e.scale!=null&&(Array.isArray(e.scale)?n.scale.set(e.scale[0],e.scale[1],e.scale[2]):n.scale.setScalar(e.scale)),n}function le(i,t,e){return i.userData.milestoneDay=t,i.userData.prop=e,i.traverse(n=>{n.userData.milestoneDay=t,n.userData.prop=e}),i}var Tc=null;function _e(i,t,e,n=.012,s=.34,r){Tc||(Tc=new ve(1,1));let o=new Le(Tc,r.shadowMat(s));return o.rotation.x=-Math.PI/2,o.position.y=n,o.scale.set(t*2,e*2,1),o.renderOrder=1,o.userData.ignoreBounds=!0,i.add(o),o}function mh(i,t){let e=0;i.traverse(n=>{if(n.isMesh){if(n.material&&n.material.transparent&&n.material.opacity<.5&&!n.castShadow){if(n.material.map===t.tex.get("shadowDisc"))return;n.visible=!1;return}n.material=t.lockedMat(e%3),e++}})}function ig(i,t,e=.04){let n=new Bn;for(let r=0;r<10;r++){let o=r%2?t:i,a=Math.PI/2+r*Math.PI/5,c=Math.cos(a)*o,l=Math.sin(a)*o;r?n.lineTo(c,l):n.moveTo(c,l)}n.closePath();let s=new ni(n,{depth:e,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2});return s.center(),s}function Hs(i,t){let e=new ht;if(!t)return{group:e,anim:null};if(t==="halo"){let n=i.metal(16763960,.18,.85),s=i.emissive(16769385,.6,1.4),r=x(new Vt(.28,.036,14,36),n,{rot:[Math.PI/2,0,0]}),o=x(new Vt(.28,.018,10,32),s,{rot:[Math.PI/2,0,0],cast:!1});e.add(r,o);let a=[];for(let c=0;c<3;c++){let l=c*Math.PI*2/3,u=x(new zn(.038,0),s,{pos:[Math.cos(l)*.37,.03,Math.sin(l)*.37],cast:!1});a.push(u),e.add(u)}return{group:e,anim(c){e.position.y=Math.sin(c*2.6)*.035,e.rotation.y=c*1.1,a.forEach((l,u)=>{l.scale.setScalar(.8+.3*Math.sin(c*4.2+u*2.1))})}}}if(t==="straw"){let n=i.fabric(15517807,{rough:.68}),s=i.fabric(16112010,{rough:.64}),r=i.fabric(15222844,{rough:.62}),o=x(Mn([[0,.02],[.22,.03],[.42,0],[.44,-.025],[.2,0],[0,0]],28),n),a=x(Mn([[.22,0],[.21,.14],[.16,.2],[0,.21]],24),s),c=x(new J(.218,.224,.055,24),r,{pos:[0,.05,0]}),l=x(new at(.042,10,10),r,{pos:[.21,.05,.06]});return e.add(o,a,c,l),{group:e,anim:null}}if(t==="tophat"){let n=i.enamel(2303282,{rough:.24}),s=i.metal(16763196,.22,.82),r=x(new J(.36,.37,.04,28),n,{pos:[0,.02,0]}),o=x(new Vt(.36,.02,10,28),n,{rot:[Math.PI/2,0,0],pos:[0,.02,0]}),a=x(new J(.25,.21,.34,28),n,{pos:[0,.21,0]}),c=x(new J(.225,.218,.075,28),s,{pos:[0,.08,0]});return e.add(r,o,a,c),{group:e,anim:null}}return{group:e,anim:null}}function gh(i=.2,t=.045,e=.13,n=.03){let s=new Bn;return s.moveTo(-i,t*.4),s.quadraticCurveTo(0,-t*.35,i,t*.4),s.bezierCurveTo(i*1.06,-e*.85,-i*1.06,-e*.85,-i,t*.4),s.closePath(),new ni(s,{depth:n,bevelEnabled:!1,curveSegments:14})}function ks(i,t=.05,e=.024,n=14,s=9){let r=oe(i,1,n,s,!1),o=r.attributes.position,a=new _i(i.map(u=>new F(u[0],u[1],u[2]))),c=[];for(let u=0;u<=n;u++)c.push(a.getPointAt(u/n));let l=s+1;for(let u=0;u<=n;u++){let f=u/n,h=c[u],d=t+(e-t)*Math.pow(f,1.25);f>.86&&(d*=Math.max(.18,Math.cos((f-.86)/.14*Math.PI*.48)));for(let g=0;g<l;g++){let _=u*l+g;if(_>=o.count)break;let m=o.getX(_)-h.x,p=o.getY(_)-h.y,M=o.getZ(_)-h.z;o.setXYZ(_,h.x+m*d,h.y+p*d,h.z+M*d)}}return o.needsUpdate=!0,r.computeVertexNormals(),r}function sg(){let i=new Bn;i.moveTo(.02,-.14),i.bezierCurveTo(.18,-.14,.22,.04,.14,.18),i.bezierCurveTo(.08,.26,-.03,.25,-.05,.17),i.bezierCurveTo(-.07,.11,-.02,.06,.02,.05),i.quadraticCurveTo(.06,.02,.01,-.015),i.bezierCurveTo(-.03,-.035,-.085,.015,-.115,.085),i.bezierCurveTo(-.14,.135,-.195,.115,-.175,.025),i.bezierCurveTo(-.15,-.08,-.075,-.14,.02,-.14),i.closePath();let t=new ni(i,{depth:.14,bevelEnabled:!0,bevelThickness:.065,bevelSize:.046,bevelSegments:5,curveSegments:12});return t.center(),t}function rg(i=.128,t=.23,e=.265,n=16){let s=new J(i,t,e,n*4,2),r=s.attributes.position;for(let a=0;a<r.count;a++){let c=r.getX(a),l=r.getY(a),u=r.getZ(a),f=Math.hypot(c,u);if(f<.01)continue;let h=Math.atan2(u,c),d=Math.max(0,Math.min(1,.5-l/e)),g=(h*n/Math.PI%2+2)%2,_=Math.abs(g-1)*2-1,m=.008+.019*d,p=(f+_*m)/f;r.setX(a,c*p),r.setZ(a,u*p)}r.needsUpdate=!0;let o=s.toNonIndexed();return o.computeVertexNormals(),o}function as(i,t=null,e={}){let n=new ht,s=new ht;n.add(s);let r=e.golden?i.metal(16762941,.2,.88):i.clay(13911080,{rough:.58}),o=e.golden?i.metal(16766814,.18,.88):i.clay(14701880,{rough:.55}),a=e.golden?i.metal(15377704,.24,.82):i.clay(12138014,{rough:.62}),c=e.golden?i.clay(4861448,{rough:.7}):i.clay(6887437,{rough:.84}),l=e.golden?i.metal(16096829,.22,.78):i.clay(15758682,{rough:.52}),u=i.clay(16182496,{rough:.34}),f=i.gloss(1579298,{rough:.12}),h=i.gloss(16777215,{rough:.1}),d=x(te(new at(.58,32,24),.014,3.5,11,{yScale:.65}),r,{pos:[0,.48,0],scale:[1.26,.78,.96]}),g=x(new Vt(.45,.056,10,28),a,{pos:[0,.25,.01],rot:[Math.PI/2,0,0],scale:[1.22,.92,.68]});s.add(d,g);let _=[.71,.78,.68],m=[-.21,.01,.22];for(let R of[-1,1])for(let w=0;w<3;w++){let b=m[w],D=_[w];s.add(x(oe([[R*.48,.31,b],[R*(D-.07),.22,b*1.06+.01],[R*D,.052,b*1.12+.02]],.056,12,10),o),x(new at(.055,10,8),o,{pos:[R*D,.052,b*1.12+.02]}))}let p=[],M=sg();for(let R of[-1,1]){let w=new ht;w.position.set(R*.48,.48,.12);let b=x(oe([[0,0,0],[R*.19,.13,.11],[R*.24,.27,.17]],.064,12,10),o),D=x(new Vt(.068,.02,8,16),a,{pos:[R*.24,.29,.17],rot:[Math.PI/2-.15,0,R*-.2]}),G=x(M,r,{pos:[R*.24,.43,.19],rot:[.16,R<0?Math.PI-.24:.24,R*.12]});w.add(b,D,G),s.add(w),p.push({pivot:w,sx:R})}for(let R of[-1,1])s.add(x(oe([[R*.14,.78,.13],[R*.152,.95,.165],[R*.158,1.1,.195]],.054,10,10),o),x(new Vt(.068,.018,8,16),a,{pos:[R*.158,1.07,.195],rot:[Math.PI/2-.12,0,0]}),x(new at(.164,24,20),u,{pos:[R*.162,1.21,.205],scale:[.98,1.04,.94]}),x(new at(.088,18,14),f,{pos:[R*.138,1.205,.322]}),x(new at(.027,8,8),h,{pos:[R*.166,1.252,.394],cast:!1}));let v=x(gh(.2,.052,.14,.045),c,{pos:[0,.468,.518],rot:[.02,0,0],cast:!1}),y=x(new at(.1,14,10),l,{pos:[0,.392,.554],scale:[1.18,.5,.46],cast:!1}),N=x(oe([[-.21,.488,.515],[0,.463,.562],[.21,.488,.515],[.135,.365,.525],[0,.34,.54],[-.135,.365,.525]],.019,24,8,!0),a,{cast:!1});s.add(v,y,N);let C=Hs(i,t),E=new ht;return E.position.set(0,t==="halo"?1.5:1.37,.17),E.add(C.group),s.add(E),e.noShadow||_e(n,.78,.62,.014,.34,i),{group:le(n,0,"crab"),anim(R,w,b={}){let D=b.mood||"idle",G=D==="happy"||D==="proud"?5.2:D==="focus"?1.4:2.3,H=D==="happy"?.07:.025;s.position.y=Math.abs(Math.sin(R*G))*H,s.rotation.z=Math.sin(R*G*.5)*(D==="happy"?.075:.028),p.forEach(({pivot:Y,sx:$},W)=>{let rt=D==="happy"||D==="proud"?.22+Math.sin(R*7.5+W*Math.PI)*.24:Math.sin(R*2.1+W*1.4)*.09;Y.rotation.z=$*rt,Y.rotation.x=D==="happy"?-.16:0}),C.anim&&C.anim(R,w,b)}}}function wi(i,t="jack",e=null,n={}){let s=t==="jackie",r=new ht,o=new ht;o.scale.setScalar(s?.97:1.02),r.add(o);let a=i.clay(15051652,{rough:.58}),c=i.clay(14523507,{rough:.58}),l=i.clay(14649462,{rough:.68}),u=s?2957338:3549474,f=i.clay(u,{rough:.64}),h=i.gloss(1579298,{rough:.12}),d=i.gloss(16777215,{rough:.1}),g=i.clay(7021355,{rough:.8}),_=i.clay(15431792,{rough:.52}),m=i.fabric(15721174,{rough:.74}),p=i.clay(s?15393494:13943988,{rough:.58}),M=i.clay(16184042,{rough:.62}),v=i.fabric(12949619,{rough:.78}),y=i.fabric(4600875,{rough:.76}),N=i.fabric(7893106,{rough:.76}),C=i.fabric(4025254,{rough:.68}),E=i.fabric(4155550,{rough:.74}),R=i.fabric(15392975,{rough:.76}),w=i.clay(14316676,{rough:.42});for(let ft of[-1,1])o.add(x(k(.115,.036,.19,.04,.01),M,{pos:[ft*.095,.018,.018]}),x(new at(.068,14,12),p,{pos:[ft*.095,.058,.022],scale:[.84,.62,1.32]}),x(k(.056,.012,.05,.005,.003),M,{pos:[ft*.095,.088,.045]})),s?o.add(x(new J(.042,.04,.14,14),M,{pos:[ft*.092,.15,0]}),x(new Vt(.043,.01,8,14),M,{pos:[ft*.092,.218,0],rot:[Math.PI/2,0,0]}),x(new J(.042,.039,.3,14),a,{pos:[ft*.092,.36,0]})):o.add(x(new es(.06,.46,6,12),y,{pos:[ft*.095,.38,0]}),x(new Vt(.06,.014,8,14),y,{pos:[ft*.095,.125,.005],rot:[Math.PI/2,0,0]}));if(s){o.add(x(rg(.128,.23,.265,16),N,{pos:[0,.59,0]}),x(new J(.132,.134,.045,24),N,{pos:[0,.72,0]}),x(k(.28,.34,.185,.07,.024),m,{pos:[0,.89,0]}));for(let ft of[-1,1])o.add(x(k(.064,.022,.074,.01,.005),m,{pos:[ft*.046,1.055,.062],rot:[.42,ft*-.25,ft*-.18]}));o.add(x(oe([[-.018,1.04,.094],[0,.99,.096],[.018,1.04,.094]],.009,8,6),i.clay(14008496),{cast:!1})),o.add(x(new at(.118,16,14),R,{pos:[-.17,.62,-.078],rot:[.1,.15,.08],scale:[.52,1.15,1.05]}),x(k(.068,.026,.21,.01,.006),R,{pos:[-.168,.735,-.074],rot:[.08,.15,.08]}),x(oe([[-.168,.74,-.01],[-.145,1.045,-.01],[-.168,.74,-.125]],.013,14,8),R))}else{o.add(x(k(.285,.14,.185,.06,.02),y,{pos:[0,.63,0]}),x(k(.305,.055,.195,.03,.012),m,{pos:[0,.71,0]}),x(k(.31,.34,.2,.075,.026),v,{pos:[0,.89,0]}),x(k(.32,.042,.206,.025,.01),i.fabric(11699294,{rough:.8}),{pos:[0,.735,0]}));let ft=i.fabric(11896416,{rough:.8});o.add(x(oe([[-.066,1.05,.088],[0,.945,.106],[.066,1.05,.088]],.013,12,8),ft),x(new J(.062,.008,.115,3),m,{pos:[0,1.01,.088],scale:[1.05,1,.25],rot:[0,Math.PI,0]}));for(let Nt of[-1,1])o.add(x(k(.064,.02,.072,.01,.005),m,{pos:[Nt*.048,1.06,.058],rot:[.42,Nt*-.25,Nt*-.18]}));o.add(x(oe([[-.052,1.055,.052],[0,.9,.113],[.052,1.055,.052]],.009,14,8),C),x(k(.066,.088,.012,.008,.004),M,{pos:[0,.855,.116]}),x(k(.066,.018,.014,.005,.003),C,{pos:[0,.892,.117]}),x(k(.26,.3,.12,.055,.02),E,{pos:[0,.895,-.145]}),x(k(.21,.14,.05,.03,.012),E,{pos:[0,.82,-.205]}));for(let Nt of[-1,1])o.add(x(oe([[Nt*.12,1.02,-.09],[Nt*.135,1.04,.02],[Nt*.135,.88,.09]],.018,12,8),E))}let b=x(new J(.05,.054,.11,14),m,{pos:[-.175,.99,.005],rot:[.08,0,.44]}),D=x(new at(.055,12,10),m,{pos:[-.145,1.025,0]}),G=x(new J(.05,.052,.105,14),m,{pos:[.175,.992,.012],rot:[.12,0,-.58]}),H=x(new at(.055,12,10),m,{pos:[.145,1.025,0]}),Y=x(new Vt(.044,.011,8,14),m,{pos:[.198,.955,.02],rot:[Math.PI/2-.12,0,-.58]});o.add(b,D,G,H,Y),o.add(x(oe([[-.185,.96,.01],[-.222,.81,.042],[-.214,.66,.075]],.041,12,10),a),x(new at(.049,12,10),a,{pos:[-.212,.635,.082],scale:[.92,1.08,.86]}));let $=x(oe([[.182,.962,.01],[.225,.88,.032]],.043,8,10),a),W=new ht;W.position.set(.225,.88,.032),W.add(x(oe([[0,0,0],[.048,.095,.05],[.062,.185,.09]],.039,10,10),a),x(new at(.048,12,10),a,{pos:[.064,.212,.095],scale:[1.02,.96,.74]}),x(new at(.024,10,8),a,{pos:[.064,.218,.12],scale:[1.1,.85,.8]}),x(new es(.0165,.042,6,10),a,{pos:[.042,.268,.098],rot:[.08,0,.26]}),x(new es(.0165,.042,6,10),a,{pos:[.086,.268,.098],rot:[.08,0,-.24]})),o.add($,W);let rt=x(new J(.054,.058,.11,12),a,{pos:[0,1.11,0]}),z=new ht;z.position.set(0,1.31,0);let ct=x(te(new at(.19,26,20),.005,7.5,s?21:17),a,{scale:[1,1.04,.96]});z.add(ct);for(let ft of[-1,1])z.add(x(new at(.042,10,10),a,{pos:[ft*.184,-.01,-.01],scale:[.55,1,.75]}));z.add(x(new at(.027,14,12),c,{pos:[0,-.016,.194],scale:[1.05,.9,1.05],cast:!1}));for(let ft of[-1,1])z.add(x(oe([[ft*.036,.06,.178],[ft*.066,.072,.184],[ft*.095,.06,.168]],.013,8,6),f,{cast:!1}),x(new at(.029,14,12),h,{pos:[ft*.064,.014,.171],scale:[.96,1.06,.85],cast:!1}),x(new at(.01,8,8),d,{pos:[ft*.072,.024,.194],cast:!1}),x(new at(.034,10,8),l,{pos:[ft*.106,-.034,.16],scale:[1.05,.68,.16],cast:!1}));if(z.add(x(gh(.056,.016,.046,.022),g,{pos:[0,-.066,.168],cast:!1}),x(new at(.025,10,8),_,{pos:[0,-.084,.184],scale:[1.22,.56,.48],cast:!1})),s){let ft=x(te(new at(.2,26,20),.006,7,19),f,{pos:[0,.026,-.03],scale:[1.03,1.04,1],cast:!1}),Nt=x(te(new at(.176,20,16),.01,7,29),f,{pos:[0,-.125,-.122],scale:[1.04,1.16,.56],cast:!1});z.add(ft,Nt),z.add(x(ks([[-.052,.178,.072],[-.126,.134,.112],[-.18,.046,.082],[-.194,-.072,.02],[-.182,-.195,-.062],[-.158,-.285,-.11]],.05,.028,16,10),f,{cast:!1}),x(ks([[-.044,.178,.08],[.058,.154,.124],[.146,.094,.11],[.186,.004,.054],[.192,-.112,-.018],[.168,-.268,-.095]],.052,.028,16,10),f,{cast:!1}),x(ks([[-.115,.145,.042],[-.186,.045,.028],[-.196,-.095,-.032],[-.178,-.245,-.098]],.048,.026,14,9),f,{cast:!1}),x(ks([[.118,.142,.045],[.188,.04,.026],[.196,-.098,-.036],[.176,-.252,-.102]],.048,.026,14,9),f,{cast:!1}),x(k(.074,.026,.022,.008,.005),w,{pos:[.13,.116,.148],rot:[.15,.56,-.36],cast:!1}));for(let Z=-6;Z<=6;Z++){let ot=Math.PI+Z*.21,Mt=Math.sin(ot),ut=Math.cos(ot),Ut=Z%2?.02:-.02,Ot=-.345+Math.abs(Z)/6*.058+(Z%2?.012:-.01);z.add(x(ks([[Mt*.145,.135,ut*.145-.025],[Mt*.192+Ut,-.025,ut*.178-.035],[Mt*.196-Ut,-.185,ut*.182-.05],[Mt*.182+Ut*.5,Ot,ut*.168-.048]],.052,.026,14,9),f,{cast:!1}))}}else{let ft=x(new at(.198,24,18,0,Math.PI*2,0,Math.PI*.56),f,{pos:[0,.022,-.028],rot:[-.22,0,0],cast:!1}),Nt=x(te(new at(.196,22,18),.012,9,31),f,{pos:[0,-.005,-.048],scale:[1.01,1.05,.96],cast:!1}),Z=x(te(new at(.165,16,12),.01,8,41),f,{pos:[0,-.115,-.105],scale:[1.08,.68,.62],cast:!1});z.add(ft,Nt,Z);let ot=[[[.01,.172,.1],[.035,.142,.155],[.055,.112,.174]],[[-.055,.17,.095],[-.08,.138,.15],[-.095,.105,.168]],[[.085,.152,.095],[.122,.122,.14],[.145,.085,.148]],[[-.12,.148,.08],[-.152,.112,.13],[-.168,.068,.135]],[[0,.182,.06],[0,.168,.135],[-.015,.135,.168]],[[.01,.184,-.01],[.04,.228,.02],[.07,.238,.055]],[[-.075,.168,0],[-.105,.2,.025],[-.125,.195,.055]],[[.08,.17,0],[.118,.21,.02],[.145,.212,.05]],[[-.035,.182,-.07],[-.04,.218,-.06],[-.045,.225,-.02]],[[.055,.18,-.075],[.085,.222,-.065],[.105,.228,-.025]],[[-.145,.12,-.01],[-.185,.115,.005],[-.196,.072,.025]],[[.145,.12,-.01],[.185,.12,.005],[.198,.078,.025]],[[-.158,.05,-.04],[-.194,.042,-.032],[-.192,-.015,-.02]],[[.158,.05,-.04],[.194,.042,-.032],[.192,-.015,-.02]],[[0,.165,-.105],[0,.195,-.165],[.01,.175,-.205]],[[-.09,.145,-.105],[-.125,.172,-.165],[-.142,.148,-.195]],[[.09,.145,-.105],[.125,.172,-.165],[.142,.148,-.195]],[[0,.07,-.165],[-.015,.015,-.218],[0,-.05,-.212]],[[-.085,.06,-.15],[-.115,0,-.195],[-.105,-.075,-.185]],[[.085,.06,-.15],[.115,0,-.195],[.105,-.075,-.185]],[[0,-.035,-.175],[.01,-.105,-.2],[0,-.165,-.182]],[[-.075,-.045,-.158],[-.09,-.112,-.178],[-.08,-.162,-.158]],[[.075,-.045,-.158],[.09,-.112,-.178],[.08,-.162,-.158]]];for(let Mt of ot)z.add(x(oe(Mt,.038,9,8),f,{cast:!1}))}let _t=Hs(i,e),pt=new ht;return pt.position.set(0,e==="halo"?.34:.21,0),pt.scale.setScalar(.76),pt.add(_t.group),z.add(pt),o.add(rt,z),n.noShadow||_e(r,.34,.28,.014,.32,i),{group:le(r,s?14:11,t),anim(ft,Nt,Z={}){let ot=Z.mood==="happy"||Z.mood==="proud",Mt=ot?5:2.6;o.position.y=Math.abs(Math.sin(ft*Mt))*(ot?.048:.012),W.rotation.z=Math.sin(ft*(ot?7.2:3.2))*(ot?.26:.14),z.rotation.z=Math.sin(ft*1.5)*.035,_t.anim&&_t.anim(ft,Nt,Z)}}}function xh(i,t=!1){let e=new ht,s=x(te(Mn([[.01,-2.15],[.95,-1.98],[2.15,-1.55],[3.25,-1.02],[3.92,-.58],[4.28,-.34],[4.22,-.12]],36),.14,1.45,7,{yScale:.4}),i.clay(10122584,{rough:.68}),{cast:!1}),r=x(te(new J(4.32,3.88,.36,36,2),.08,1.85,19),i.clay(8160910,{rough:.62}),{pos:[0,-.42,0],cast:!1});e.add(s,r);let o=i.glass(2668236,.72).clone();o.roughness=.16,o.metalness=.08;let a=x(new J(6.12,5.6,.34,48),o,{pos:[0,-.34,0],cast:!1,recv:!0}),c=i.clay(10350839,{rough:.35}).clone(),l=x(new Vt(6.05,.085,10,56),c,{pos:[0,-.19,0],rot:[Math.PI/2,0,0],cast:!1}),u=i.textured("waterRipple",{rough:.25,transparent:!0,opacity:.72,side:we});u.depthWrite=!1;let f=x(new ve(12,12),u,{pos:[0,-.155,0],rot:[-Math.PI/2,0,0],cast:!1,recv:!1}),h=x(new ve(11.4,11.4),u,{pos:[0,-.15,0],rot:[-Math.PI/2,0,.8],cast:!1,recv:!1});e.add(a,l,f,h);let d=x(new J(4.12,4.24,.44,40,1,!0),i.textured("stoneWall",{rough:.65}),{pos:[0,-.23,0]}),g=x(new Vt(4.12,.11,12,48),i.clay(15064528,{rough:.52}),{pos:[0,-.025,0],rot:[Math.PI/2,0,0]});e.add(d,g);let _=x(new J(4.06,4.08,.12,44),i.textured("woodPlank",{finish:"lacquer",rough:.4}),{pos:[0,-.06,0],cast:!1,recv:!0});if(e.add(_),t){let $=x(k(2.55,.04,2.1,.2,.014),i.clay(14662274,{rough:.52}),{pos:[0,.008,-.35],cast:!1,recv:!0});e.add($)}else{let $=x(new J(1.18,1.22,.036,36),[i.clay(10119224),i.textured("coasterDial",{finish:"lacquer",rough:.36}),i.clay(10119224)],{pos:[0,.006,.35],cast:!1,recv:!0}),W=x(new Vt(1.2,.028,10,40),i.metal(15251784,.24,.8),{pos:[0,.024,.35],rot:[Math.PI/2,0,0],cast:!1});e.add($,W)}let m=i.clay(8146994,{rough:.62}),p=i.clay(13629692,{rough:.34}),M=i.metal(15251784,.24,.8),v=i.metal(3817551,.38,.72);for(let $=0;$<12;$++){let W=$*Math.PI*2/12+.12,rt=Math.cos(W)*4.32,z=Math.sin(W)*4.32;e.add(x(new J(.11,.12,.92,12),m,{pos:[rt,-.38,z]}),x(te(new Vt(.145,.02,6,14),.012,12,$+1),p,{pos:[rt,-.175,z],rot:[Math.PI/2,0,$*.5],cast:!1}))}[.52,2.62,-.55,-2.58].forEach(($,W)=>{let rt=Math.cos($)*3.82,z=Math.sin($)*3.82,ct=new ht;if(ct.position.set(rt,0,z),ct.add(x(new J(.14,.17,.06,14),v,{pos:[0,.03,0]}),x(new J(.085,.1,.24,14),v,{pos:[0,.16,0]}),x(new at(.105,14,10),M,{pos:[0,.29,0],scale:[1,.6,1]})),W===1){let _t=[];for(let pt=0;pt<=26;pt++){let ft=pt/26,Nt=.12+ft*.14,Z=ft*Math.PI*5.2;_t.push([Math.cos(Z)*Nt+.28,.032+ft*.015,Math.sin(Z)*Nt+.12])}ct.add(x(oe(_t,.025,32,7),i.clay(14201980,{rough:.68})))}e.add(ct)});let N=x(k(1.02,.24,.06,.03,.012),M,{pos:[0,-.25,4.24],rot:[-.04,0,0]}),C=x(new ve(.92,.18),i.textured("pierPlaque",{finish:"metal",rough:.26}),{pos:[0,-.25,4.276],rot:[-.04,0,0],cast:!1});e.add(N,C);let E=i.clay(3909732,{rough:.56}),R=i.clay(5817465,{rough:.54}),w=i.clay(10266030,{rough:.6});[[-3.15,-2.05,1.05],[-2.55,-2.75,.85],[2.6,-2.65,.95],[3.2,-1.95,.8],[0,-3.55,1.15]].forEach(([$,W,rt],z)=>{let ct=new ht;ct.position.set($,0,W),ct.scale.setScalar(rt),ct.rotation.y=z*.67%1.2-.5,ct.add(x(te(new at(.28,14,12),.032,6.2,10+z,{flatBottom:!0}),z%2?E:R,{pos:[0,.2,0]}),x(te(new at(.21,12,10),.025,7.1,20+z,{flatBottom:!0}),z%2?R:E,{pos:[.2,.14,.1]}),x(te(new at(.19,12,10),.022,7.5,30+z,{flatBottom:!0}),E,{pos:[-.18,.13,.12]}),x(te(new at(.14,10,8),.022,8.2,40+z,{flatBottom:!0}),w,{pos:[.12,.07,.26],scale:[1.3,.7,1.1]})),e.add(ct)});let D=new ht;e.add(D);let G=[];function H($){for(;D.children.length;)D.remove(D.children[0]);G.length=0;let W=Math.max(0,Math.min(2,$|0));for(let rt=0;rt<W;rt++){let z=rt===0?1.15:2.02,ct=new ht;ct.position.set(Math.cos(z)*4.94,-.14,Math.sin(z)*4.94);let _t=x(new Vt(.26,.085,12,24),i.clay(15748670,{rough:.4}),{rot:[Math.PI/2,0,0]}),pt=x(new Vt(.36,.025,8,24),i.emissive(16767832,.55,1.35),{rot:[Math.PI/2,0,0],cast:!1});for(let ft=0;ft<4;ft++){let Nt=ft*Math.PI/2;ct.add(x(new Vt(.09,.026,8,12),i.clay(16775144,{rough:.42}),{pos:[Math.cos(Nt)*.26,0,Math.sin(Nt)*.26],rot:[0,-Nt,0]}))}ct.add(_t,pt),D.add(ct),G.push({bg:ct,phase:rt*1.9})}}function Y($){$==="night"?(o.color.setHex(1262182),o.opacity=.84,c.color.setHex(5148344),u.opacity=.48):$==="dusk"?(o.color.setHex(3046292),o.opacity=.76,c.color.setHex(16237980),u.opacity=.62):(o.color.setHex(2668236),o.opacity=.72,c.color.setHex(10350839),u.opacity=.72)}return{group:e,setShields:H,setSky:Y,anim($){f.rotation.z=$*.06,h.rotation.z=-$*.045+.8,a.position.y=-.34+Math.sin($*1.35)*.025,l.position.y=-.19+Math.sin($*1.35)*.025;for(let W of G)W.bg.position.y=-.13+Math.sin($*2.1+W.phase)*.045,W.bg.rotation.z=Math.sin($*1.6+W.phase)*.1}}}function og(i){let t=new ht,e=i.textured("woodPlank",{finish:"lacquer",rough:.44}),n=i.metal(15382596,.2,.86),s=i.gloss(16745640,{rough:.24}),r=i.gloss(16753598,{rough:.24}),o=i.gloss(1974316,{rough:.14}),a=i.textured("coinFace",{finish:"metal",rough:.2});for(let d of[-.34,0,.34])t.add(x(k(1.06,.075,.25,.03,.012),e,{pos:[0,.105,d]}));for(let d of[-.42,0,.42])t.add(x(k(.12,.07,.92,.02,.01),i.clay(10119226),{pos:[d,.035,0]}));let c=new ht;c.position.set(0,.14,0),c.rotation.y=-Math.PI*.58;let l=x(new at(.42,28,22),s,{pos:[0,.38,0],scale:[1.18,.94,.94]}),u=x(new J(.145,.165,.14,22),r,{pos:[.47,.36,0],rot:[0,0,-Math.PI/2],scale:[.85,1,1.15]});for(let d of[-.045,.045])c.add(x(new at(.028,10,8),i.clay(12995954),{pos:[.54,.37,d],scale:[.5,1.3,.8]}));for(let d of[-1,1])c.add(x(new ke(.11,.19,14),s,{pos:[.18,.72,d*.19],rot:[d*.42,0,-.35]})),c.add(x(new at(.048,12,10),o,{pos:[.435,.49,d*.175]}),x(new at(.017,8,8),i.gloss(16777215),{pos:[.474,.508,d*.185],cast:!1}),x(new at(.068,10,8),i.gloss(16736141),{pos:[.395,.36,d*.28],scale:[.55,.65,.4],cast:!1}));for(let[d,g]of[[-.24,-.18],[-.24,.18],[.22,-.18],[.22,.18]])c.add(x(new J(.088,.072,.19,14),s,{pos:[d,.095,g]}));let f=[];for(let d=0;d<=18;d++){let g=d/18,_=g*Math.PI*3.4;f.push([-.47-g*.14,.44+Math.sin(_)*.055,Math.cos(_)*.055])}c.add(x(oe(f,.026,22,8),s)),c.add(x(k(.24,.036,.075,.02,.008),n,{pos:[0,.77,0]}),x(k(.18,.02,.03,.006,.004),o,{pos:[0,.785,0],cast:!1})),c.add(l,u),t.add(c);let h=x(new J(.16,.16,.036,24),[n,a,a],{pos:[0,1.18,0],rot:[Math.PI/2,0,0]});t.add(h);for(let d=0;d<3;d++)t.add(x(new J(.095,.095,.026,18),[n,a,a],{pos:[.38,.158+d*.027,.28]}));return _e(t,.65,.56,.008,.34,i),{group:le(t,1,"piggy"),anim(d){h.rotation.z=d*2.4,h.position.y=1.15+Math.sin(d*2.8)*.06}}}function ag(i){let t=new ht,e=i.textured("woodPlank",{finish:"lacquer",rough:.44}),n=i.enamel(16774626,{rough:.28}),s=i.metal(14856516,.22,.85),r=i.metal(3816780,.36,.74),o=i.textured("pineappleCrust",{finish:"glaze",rough:.2}),a=i.clay(14919768,{rough:.5}),c=i.textured("stripeRed",{finish:"fabric",rough:.7,side:we});for(let E of[-.46,.46]){let R=new ht;R.position.set(-.28,.28,E),R.add(x(new Vt(.25,.036,12,26),i.clay(8145446)),x(new Vt(.275,.014,8,26),r),x(new J(.055,.055,.08,12),s,{rot:[Math.PI/2,0,0]}));for(let w=0;w<6;w++)R.add(x(new J(.014,.014,.48,8),i.clay(10117686),{rot:[0,0,w*Math.PI/6]}));t.add(R)}for(let E of[-.34,.34])t.add(x(new J(.025,.025,.2,8),r,{pos:[.46,.18,E]}),x(k(.06,.11,.08,.015,.005),r,{pos:[.46,.11,E]}),x(new J(.085,.085,.045,16),r,{pos:[.46,.085,E],rot:[Math.PI/2,0,0]}));let l=x(k(1.22,.58,.78,.06,.02),e,{pos:[0,.54,0]}),u=x(k(1.32,.08,.88,.04,.016),n,{pos:[0,.85,0]}),f=x(oe([[-.6,.76,-.32],[-.82,.86,-.32],[-.82,.86,.32],[-.6,.76,.32]],.026,20,8),s);t.add(l,u,f);let h=x(k(.76,.44,.64,.03,.01),i.glass(15399167,.36),{pos:[-.14,1.11,0],cast:!1}),d=x(k(.7,.028,.56,.01,.005),n,{pos:[-.14,1.08,0]});t.add(h,d),[[-.34,.94,-.14],[-.14,.94,-.14],[.06,.94,-.14],[-.32,.94,.14],[-.12,.94,.14],[-.24,1.14,0],[0,1.14,0]].forEach(([E,R,w],b)=>{let D=new ht;D.position.set(E,R,w),D.rotation.y=b*.45-.6,D.add(x(new J(.085,.075,.055,16),a,{pos:[0,.025,0]}),x(te(new at(.095,16,12,0,Math.PI*2,0,Math.PI*.62),.011,22,22+b,{flatBottom:!0}),o,{pos:[0,.045,0],scale:[1,.85,1]})),b===5&&D.add(x(k(.11,.03,.09,.008,.004),i.gloss(16770680),{pos:[.03,.052,.04],rot:[.1,.4,.12]})),t.add(D)});let _=x(Mn([[0,0],[.14,0],[.16,.28],[.13,.36],[.06,.42],[.03,.46],[0,.47]],20),s,{pos:[.42,.89,-.1]}),m=x(new J(.016,.016,.09,8),r,{pos:[.42,1,.08],rot:[Math.PI/2,0,0]}),p=x(new J(.055,.042,.09,14),n,{pos:[.44,.935,.22]}),M=x(new J(.048,.048,.01,14),i.gloss(11888682),{pos:[.44,.978,.22],cast:!1});t.add(_,m,p,M);for(let[E,R]of[[-.58,-.36],[.58,-.36],[-.58,.36],[.58,.36]])t.add(x(new J(.022,.022,.94,10),s,{pos:[E,1.34,R]}),x(new at(.038,10,8),s,{pos:[E,1.82,R]}));let v=x(k(1.44,.06,.98,.04,.015),c,{pos:[0,1.84,.02],rot:[.12,0,0]}),y=x(new ye(1.42,.14,.03),c,{pos:[0,1.72,.49]}),N=x(new ye(1.42,.11,.03),c,{pos:[0,1.83,-.45]});t.add(v,y,N);let C=new ht;return C.position.set(.84,0,.18),C.rotation.y=-.35,C.add(x(k(.46,.56,.05,.03,.01),i.clay(10117686),{pos:[0,.34,0],rot:[-.18,0,0]}),x(new ve(.4,.48),i.textured("chalkboard",{rough:.65}),{pos:[0,.34,.028],rot:[-.18,0,0],cast:!1}),x(k(.4,.48,.04,.02,.008),i.clay(8146474),{pos:[0,.3,-.14],rot:[.22,0,0]})),t.add(C),_e(t,.92,.66,.008,.34,i),{group:le(t,2,"bakery"),anim(E){v.rotation.x=.12+Math.sin(E*2)*.012}}}function cg(i){let t=new ht,e=i.enamel(1349259,{rough:.24}),n=i.enamel(1010532,{rough:.28}),s=i.enamel(16774627,{rough:.26}),r=i.metal(15777350,.22,.84),o=i.emissive(3601096,.8,1.9,{transparent:!0,opacity:.85});t.add(x(k(1.06,.12,.86,.12,.024),n,{pos:[0,.06,0]}),x(k(.92,1.38,.72,.12,.03),s,{pos:[0,.8,0]}),x(k(.96,.24,.76,.1,.02),e,{pos:[0,.24,0]}),x(k(1.18,.14,1.04,.18,.032),e,{pos:[0,1.56,.1],rot:[-.08,0,0]}),x(k(.9,.05,.18,.03,.01),i.emissive(16773298,.7,1.6),{pos:[0,1.48,.48],cast:!1})),t.add(x(k(.68,.5,.06,.05,.014),n,{pos:[0,1.12,.35]}),x(new ve(.6,.42),i.textured("kioskScreen",{finish:"glaze",rough:.18,emissive:!0,baseEmissive:.55,nightEmissive:1.45}),{pos:[0,1.12,.384],cast:!1}));let a=x(k(.92,.1,.36,.05,.016),s,{pos:[0,.72,.44]}),c=x(new J(.14,.15,.04,22),i.clay(2634564),{pos:[-.2,.79,.48],rot:[.22,0,0]}),l=x(new Vt(.12,.018,10,24),o,{pos:[-.2,.815,.485],rot:[Math.PI/2+.22,0,0],cast:!1}),u=x(k(.22,.14,.022,.025,.005),i.gloss(16753720),{pos:[-.2,.94,.52],rot:[.35,.15,-.12]});t.add(a,c,l,u);let f=i.textured("passbook",{rough:.48});for(let h=0;h<3;h++)t.add(x(k(.24,.042,.32,.02,.008),h===2?f:h===1?i.clay(16745570):e,{pos:[.24,.795+h*.044,.46],rot:[0,.14*(h-1),0]}));for(let h=0;h<4;h++)t.add(x(k(.56,.045,.04,.01,.006),n,{pos:[0,.52+h*.12,-.36]}));return t.add(x(new J(.028,.028,1.15,10),r,{pos:[.32,.74,-.38]})),_e(t,.72,.62,.008,.34,i),{group:le(t,3,"kiosk"),anim(h){let d=.85+.28*(h*.9%1);l.scale.setScalar(d),u.position.y=.94+Math.sin(h*2.8)*.045,u.rotation.z=-.12+Math.sin(h*2.8)*.08}}}function lg(i){let t=new ht,e=i.clay(16642264,{rough:.52}),n=i.clay(14185556,{rough:.48}),s=i.enamel(2059868,{rough:.28}),r=i.emissive(16770200,.66,1.85),o=i.emissive(16763254,.56,1.65),a=i.clay(14201438,{rough:.55}),c=i.clay(8959060,{rough:.54}),l=i.clay(2631988,{rough:.65});t.add(x(k(2.06,.14,1.66,.06,.02),i.clay(13354166),{pos:[0,.07,0]}),x(k(1.94,1.04,1.52,.06,.024),e,{pos:[0,.64,0]}),x(k(2.14,.14,1.72,.06,.024),n,{pos:[0,1.19,0]}));for(let _ of[-.88,-.3,.3,.88])t.add(x(k(.14,1.02,.16,.03,.012),e,{pos:[_,.62,.78]}));t.add(x(k(.5,.72,.06,.02,.008),s,{pos:[0,.49,.76]}));for(let _=-2;_<=2;_++)t.add(x(new ye(.025,.66,.08),i.clay(1264704),{pos:[_*.09,.49,.77]}));for(let[_,m]of[-.59,.59].entries())t.add(x(k(.38,.48,.06,.04,.01),s,{pos:[m,.64,.76]}),x(k(.3,.4,.07,.03,.008),_%2?o:r,{pos:[m,.64,.77],cast:!1}),x(new ye(.022,.38,.08),s,{pos:[m,.64,.78]}));for(let[_,m]of[-.52,0,.52].entries())t.add(x(k(.34,.44,.06,.04,.01),s,{pos:[m,.66,-.76]}),x(k(.26,.36,.07,.03,.008),_===1?o:r,{pos:[m,.66,-.77],cast:!1}),x(new ye(.26,.022,.08),s,{pos:[m,.68,-.78]}));for(let _ of[-1,1])for(let[m,p]of[-.34,.34].entries())t.add(x(k(.06,.44,.36,.03,.01),s,{pos:[_*.97,.66,p]}),x(k(.07,.36,.28,.02,.008),m%2?o:r,{pos:[_*.98,.66,p],cast:!1}));t.add(x(k(1.18,.32,.08,.03,.012),i.enamel(1593162,{rough:.28}),{pos:[0,1.05,.85]}),x(new ve(1.1,.26),i.textured("shopBanner",{finish:"lacquer",rough:.3}),{pos:[0,1.05,.895],cast:!1}));let u=new ht,f=new J(.024,.026,1.48,8),h=new J(.022,.022,1.85,8),d=new J(.022,.022,1.25,8);for(let _=0;_<4;_++){let m=-.82+_*.55;u.add(x(f,_%2?c:a,{pos:[-1.14,.74,m]}))}for(let _ of[.34,.78,1.22]){u.add(x(h,a,{pos:[-1.14,_,0],rot:[Math.PI/2,0,0]}));for(let m=0;m<4;m++)u.add(x(new at(.034,6,6),l,{pos:[-1.14,_,-.82+m*.55],cast:!1}))}u.add(x(new J(.02,.02,2.05,8),c,{pos:[-1.16,.76,0],rot:[.95,0,0]}),x(k(.24,.04,1.72,.015,.006),i.clay(12092492),{pos:[-1.06,.79,0]}));for(let _ of[.64,1.12])u.add(x(f,a,{pos:[_,.74,.94]}));for(let _ of[.42,.95])u.add(x(d,c,{pos:[.88,_,.94],rot:[0,0,Math.PI/2]}));let g=x(new ye(.46,.48,.02),i.glass(2668664,.65),{pos:[.88,.68,.96],cast:!1});return u.add(g),t.add(u),{group:le(t,4,"floor1"),anim(_){g.rotation.x=Math.sin(_*2.2)*.04}}}function hg(i){let t=new ht,e=i.textured("woodPlank",{finish:"lacquer",rough:.46}),n=i.textured("riceSack",{finish:"fabric",rough:.76}),s=i.fabric(13185322,{rough:.64}),r=i.clay(14464108,{rough:.54}),o=i.clay(11173180,{rough:.56}),a=i.gloss(2532256,{rough:.14});t.add(x(k(1.26,.1,.92,.05,.018),e,{pos:[0,.05,0]}));let c=te(Mn([[0,0],[.28,0],[.36,.16],[.35,.46],[.25,.68],[.13,.78],[.22,.9],[.16,.92],[0,.82]],26),.018,4.5,51,{flatBottom:!0}),l=x(c,n,{pos:[-.24,.1,.02],scale:[1.05,1,.88]}),u=x(new Vt(.145,.026,10,22),s,{pos:[-.24,.88,.02],rot:[Math.PI/2,0,0]}),f=x(new at(.055,10,8),s,{pos:[-.12,.88,.14],scale:[1.4,.75,.6]}),h=x(new at(.055,10,8),s,{pos:[-.36,.88,.14],scale:[1.4,.75,.6]});t.add(l,u,f,h);let d=new ht;d.position.set(.32,.1,-.08);for(let M=0;M<3;M++){let v=.09+M*.16;d.add(x(new J(.24,.24,.15,22),r,{pos:[0,v,0]}),x(new Vt(.242,.018,8,24),o,{pos:[0,v+.06,0],rot:[Math.PI/2,0,0]}))}for(let M=0;M<3;M++){let v=M*Math.PI*2/3+.4;d.add(x(te(new at(.068,12,10),.008,24,52+M,{flatBottom:!0}),i.clay(16774620,{rough:.36}),{pos:[Math.cos(v)*.1,.51,Math.sin(v)*.1],scale:[1.1,.78,.9]}))}let g=x(new J(.245,.25,.055,22),r,{pos:[.06,.56,-.05],rot:[.22,0,-.26]});g.add(x(new Vt(.05,.014,8,14),o,{pos:[0,.04,0],rot:[0,0,0]})),d.add(g);let _=i.glass(16777215,.48),m=[];for(let M=0;M<4;M++){let v=x(new at(.065+M%2*.02,10,8),_,{pos:[0,.65+M*.16,0],cast:!1});m.push({m:v,phase:M*.25}),d.add(v)}t.add(d);let p=new ht;return p.position.set(.28,.1,.3),p.add(x(new at(.14,18,14),a,{pos:[0,.12,0],scale:[1.08,.86,1.08]}),x(new J(.08,.095,.04,16),a,{pos:[0,.23,0]}),x(new at(.032,10,8),a,{pos:[0,.265,0]}),x(oe([[.12,.1,0],[.22,.16,0],[.25,.22,0]],.024,12,8),a),x(oe([[-.12,.16,0],[-.21,.14,0],[-.14,.07,0]],.02,12,8),a),x(new J(.042,.032,.055,12),a,{pos:[.26,.028,.12]}),x(new J(.042,.032,.055,12),a,{pos:[.14,.028,.19]})),t.add(p),_e(t,.72,.56,.008,.34,i),{group:le(t,5,"pantry"),anim(M){for(let v of m){let y=(M*.38+v.phase)%1;v.m.position.y=.6+y*.58,v.m.position.x=Math.sin(y*Math.PI*2+v.phase*6)*.07,v.m.scale.setScalar(.55+y*.95)}}}}function ug(i){let t=new ht,e=i.clay(16770539,{rough:.48}),n=i.textured("checkerTile",{finish:"glaze",rough:.22}),s=i.enamel(1797474,{rough:.28}),r=i.emissive(16768128,.7,1.95),o=i.emissive(16759912,.54,1.6),a=i.metal(2895936,.34,.78),c=i.emissive(16736168,1.1,2.6),l=i.emissive(3732444,1,2.5),u=i.emissive(16769638,.95,2.3),f=i.textured("neonSign",{finish:"glaze",rough:.18,emissive:!0,baseEmissive:.85,nightEmissive:2});t.add(x(k(1.88,1.04,1.46,.06,.024),e,{pos:[0,.54,0]}),x(k(1.92,.3,1.5,.04,.012),n,{pos:[0,.19,0]}),x(k(2.04,.13,1.62,.06,.022),s,{pos:[0,1.09,0]}));for(let[g,_]of[-.52,0,.52].entries())for(let m of[-1,1])t.add(x(k(.36,.48,.06,.08,.01),s,{pos:[_,.64,m*.73]}),x(k(.28,.4,.07,.06,.008),(g+(m>0?0:1))%3===1?o:r,{pos:[_,.64,m*.74],cast:!1}),x(new ye(.28,.022,.075),s,{pos:[_,.66,m*.745]}));for(let g of[-.32,.32])t.add(x(k(.06,.48,.36,.06,.01),s,{pos:[-.94,.64,g]}),x(k(.07,.4,.28,.05,.008),g<0?o:r,{pos:[-.95,.64,g],cast:!1}));t.add(x(k(.34,.24,.2,.03,.008),i.clay(14936042),{pos:[-.62,.36,-.82]}),x(new J(.085,.085,.03,14),i.clay(3817548),{pos:[-.66,.36,-.92],rot:[Math.PI/2,0,0]}));let h=new ht;h.position.set(.94,.68,.1),h.scale.setScalar(1.18),h.add(x(new J(.022,.022,.42,8),a,{pos:[.2,.28,0],rot:[0,0,Math.PI/2]}),x(new J(.022,.022,.42,8),a,{pos:[.2,-.24,0],rot:[0,0,Math.PI/2]}),x(new J(.018,.018,.56,8),a,{pos:[.16,.02,0],rot:[0,0,.72]}),x(k(1.06,.64,.14,.06,.018),i.clay(1580344,{rough:.36}),{pos:[.84,.04,0]}),x(new ve(.94,.52),f,{pos:[.84,.04,.075],cast:!1}),x(new ve(.94,.52),f,{pos:[.84,.04,-.075],rot:[0,Math.PI,0],cast:!1}));for(let g of[-.082,.082])h.add(x(oe([[.34,-.25,g],[1.34,-.25,g],[1.34,.33,g],[.34,.33,g]],.018,28,8,!0),l,{cast:!1}));let d=new ht;return d.position.set(.84,.48,0),d.add(x(new Vt(.11,.018,8,20,Math.PI),c,{rot:[0,0,Math.PI],cast:!1}),x(new J(.018,.018,.24,8),c,{rot:[0,0,Math.PI/2],cast:!1}),x(new Vt(.045,.014,8,12),u,{pos:[.12,-.04,0],cast:!1})),h.add(d),t.add(h),{group:le(t,6,"neon"),anim(g){let _=1+Math.sin(g*4.5)*.06;d.scale.setScalar(_)}}}function fg(i){let t=new ht,e=i.enamel(1473100,{rough:.24}),n=i.enamel(1005110,{rough:.28}),s=i.enamel(16775142,{rough:.24}),r=i.clay(12090436,{rough:.48}),o=i.metal(15778376,.2,.86),a=i.emissive(16770716,.55,1.75),c=i.glass(15400191,.62),l=new ht;l.position.set(-.1,.05,0);let u=x(k(1.78,.28,.66,.26,.04),e,{pos:[0,.14,0]}),f=x(k(1.84,.06,.72,.28,.015),s,{pos:[0,.27,0]}),h=x(k(1.42,.24,.56,.14,.02),s,{pos:[0,.41,0]}),d=x(k(1.22,.28,.54,.12,.02),s,{pos:[0,.65,0]}),g=x(k(1.32,.07,.6,.14,.018),n,{pos:[0,.81,0]});l.add(u,f,h,d,g);for(let C=-2;C<=2;C++)for(let E of[-1,1])l.add(x(new Vt(.05,.014,8,14),o,{pos:[C*.24,.41,E*.285]}),x(new J(.042,.042,.02,12),a,{pos:[C*.24,.41,E*.28],rot:[Math.PI/2,0,0],cast:!1}),x(k(.16,.14,.03,.02,.005),a,{pos:[C*.22,.65,E*.27],cast:!1}));for(let C of[-.74,.74])l.add(x(k(.14,.06,.36,.02,.006),r,{pos:[C,.33,0]}));let _=x(new J(.11,.13,.36,18),s,{pos:[0,1.01,0]}),m=x(new J(.115,.115,.08,18),n,{pos:[0,1.17,0]}),p=ig(.075,.032,.02);l.add(_,m,x(p,o,{pos:[0,1,.125]}),x(p,o,{pos:[0,1,-.125]}),x(new at(.036,10,8),i.emissive(16728642,.9,2.2),{pos:[.6,.86,.25],cast:!1}),x(new at(.036,10,8),i.emissive(3600522,.9,2.2),{pos:[.6,.86,-.25],cast:!1}));let M=i.clay(14678524,{rough:.36}),v=x(oe([[-.82,.02,.16],[-1.14,.015,.32],[-1.36,.01,.44]],.022,12,8),M,{scale:[1,.24,1],cast:!1}),y=x(oe([[-.82,.02,-.16],[-1.14,.015,-.32],[-1.36,.01,-.44]],.022,12,8),M,{scale:[1,.24,1],cast:!1});l.add(v,y),t.add(l);let N=new ht;N.position.set(.84,.14,.46),N.add(x(new Vt(.22,.075,14,28),i.enamel(15748670,{rough:.24}),{rot:[Math.PI/2,0,0]}),x(new Vt(.32,.02,8,28),o,{rot:[Math.PI/2,0,0]}));for(let C=0;C<4;C++){let E=C*Math.PI/2;N.add(x(new Vt(.078,.022,8,12),s,{pos:[Math.cos(E)*.22,0,Math.sin(E)*.22],rot:[0,-E,0]}),x(new J(.01,.01,.62,6),o,{pos:[0,-.02,0],rot:[Math.PI/2,E+Math.PI/4,0]}))}return t.add(N),{group:le(t,7,"ferry"),anim(C){l.position.y=.05+Math.sin(C*2)*.04,l.rotation.z=Math.sin(C*1.5)*.04,l.rotation.x=Math.cos(C*1.8)*.03,N.position.y=.14+Math.sin(C*2.4+1.2)*.045,N.rotation.y=C*.6}}}function dg(i){let t=new ht,e=i.enamel(5992078,{rough:.26,metalness:.26}),n=i.metal(16105272,.2,.88),s=i.metal(13734940,.24,.84),r=i.emissive(2945682,1,2.4),o=i.textured("coinFace",{finish:"metal",rough:.2});t.add(x(k(.94,.96,.86,.1,.03),e,{pos:[-.08,.54,-.04]}),x(k(.78,.8,.09,.07,.02),s,{pos:[-.08,.54,.39]}),x(k(.76,.78,.05,.05,.012),i.enamel(4938872,{rough:.3,metalness:.24}),{pos:[-.08,.54,-.47]}),x(new J(.042,.042,.16,12),n,{pos:[-.54,.76,.36]}),x(new J(.042,.042,.16,12),n,{pos:[-.54,.32,.36]}),x(new at(.042,12,10),r,{pos:[.18,.82,.445],cast:!1}));for(let[l,u]of[[-.4,-.34],[.24,-.34],[-.4,.26],[.24,.26]])t.add(x(new J(.07,.08,.08,12),s,{pos:[l,.04,u]}));let a=new ht;a.position.set(-.08,.54,.47),a.add(x(new Vt(.2,.032,12,26),n),x(new J(.065,.065,.06,16),n,{rot:[Math.PI/2,0,0]}));for(let l=0;l<4;l++)a.add(x(new J(.02,.02,.38,8),n,{rot:[0,0,l*Math.PI/4]}));t.add(a);let c=new ht;c.position.set(.56,0,.28),c.rotation.y=-.32,c.add(x(k(.46,.42,.2,.07,.026),n,{pos:[0,.21,0]}),x(new Vt(.15,.042,12,24,Math.PI),i.metal(16769400,.18,.88),{pos:[0,.41,0]}),x(new J(.042,.042,.12,12),i.metal(16769400,.18,.88),{pos:[-.15,.39,0]}),x(new J(.042,.042,.12,12),i.metal(16769400,.18,.88),{pos:[.15,.39,0]}),x(new J(.042,.042,.03,12),i.clay(2629656),{pos:[0,.25,.1],rot:[Math.PI/2,0,0],cast:!1}),x(new ye(.034,.1,.03),i.clay(2629656),{pos:[0,.18,.1],cast:!1})),t.add(c);for(let[l,u,f]of[[.56,-.18,5],[.76,.02,3]])for(let h=0;h<f;h++)t.add(x(new J(.11,.11,.036,20),[n,o,o],{pos:[l,.02+h*.038,u]}));return _e(t,.82,.68,.008,.35,i),{group:le(t,8,"vault"),anim(l){a.rotation.z=Math.sin(l*.9)*.8}}}function pg(i){let t=new ht,e=i.clay(14480878,{rough:.5}),n=i.clay(16774885,{rough:.48}),s=i.metal(2055246,.36,.72),r=i.emissive(16770976,.64,1.85),o=i.emissive(16763514,.52,1.6),a=i.clay(13938268,{rough:.54});t.add(x(k(1.82,.98,1.4,.06,.022),e,{pos:[0,.51,0]}),x(k(1.98,.13,1.56,.06,.022),n,{pos:[0,1.04,0]}));for(let[f,h]of[-.46,0,.46].entries())for(let d of[-1,1])t.add(x(k(.32,.56,.05,.04,.01),n,{pos:[h,.56,d*.7]}),x(k(.24,.46,.06,.03,.008),f===2?o:r,{pos:[h,.56,d*.71],cast:!1}),x(new ye(.02,.46,.065),s,{pos:[h,.56,d*.715]}));t.add(x(k(2.04,.08,.42,.04,.012),n,{pos:[0,.06,.84]})),t.add(x(k(2.02,.045,.045,.01,.005),s,{pos:[0,.42,1.02]}));for(let f=-4;f<=4;f++)t.add(x(new J(.014,.014,.36,6),s,{pos:[f*.23,.24,1.02]})),f<4&&t.add(x(new Vt(.055,.011,6,12),s,{pos:[f*.23+.115,.26,1.02]}));for(let f of[-1,1])t.add(x(k(.045,.045,.38,.01,.005),s,{pos:[f,.42,.84]}),x(new J(.014,.014,.36,6),s,{pos:[f,.24,.84]}));t.add(x(new J(.14,.14,.03,16),i.gloss(16776696),{pos:[.58,.24,.86]}),x(new J(.025,.04,.18,10),s,{pos:[.58,.14,.86]}),x(new J(.065,.065,.05,12),a,{pos:[.58,.28,.86]}),x(new J(.075,.055,.12,12),i.clay(14052420),{pos:[-.68,.15,.86]}),x(new at(.1,10,8),i.clay(3909732),{pos:[-.68,.25,.86]}));let c=new ht;c.position.set(-.92,.66,0);let l=[];return[{z:.24,tilt:.18,items:[{x:-.32,col:16739211,w:.22,h:.3},{x:-.64,col:6079743,w:.2,h:.28}]},{z:-.24,tilt:.12,items:[{x:-.36,col:16765516,w:.24,h:.26},{x:-.68,col:16774885,w:.18,h:.34}]}].forEach((f,h)=>{let d=x(new J(.018,.022,.96,8),a,{pos:[-.44,.08,f.z],rot:[0,0,Math.PI/2-f.tilt]});c.add(d),f.items.forEach((g,_)=>{let m=new ht;m.position.set(g.x,.08+(-g.x-.04)*Math.tan(f.tilt)*.45,f.z);let p=x(k(g.w,g.h,.045,.03,.01),i.fabric(g.col,{rough:.7}),{pos:[0,-g.h*.52,0]});g.w>=.2&&p.add(x(k(.07,.1,.04,.02,.008),i.fabric(g.col,{rough:.7}),{pos:[-g.w*.55,.06,0],rot:[0,0,.4]}),x(k(.07,.1,.04,.02,.008),i.fabric(g.col,{rough:.7}),{pos:[g.w*.55,.06,0],rot:[0,0,-.4]}));let M=x(new ye(.024,.055,.03),i.clay(10118196),{pos:[0,.01,0]});m.add(p,M),c.add(m),l.push({pivot:m,phase:h*1.7+_*.9})})}),t.add(c),{group:le(t,9,"laundry"),anim(f){for(let h of l)h.pivot.rotation.x=Math.sin(f*2.2+h.phase)*.18}}}function mg(i){let t=new ht,e=i.textured("stoneWall",{rough:.65}),n=i.enamel(14828344,{rough:.26}),s=i.enamel(16774886,{rough:.28}),r=i.metal(2633020,.34,.8),o=i.metal(15777348,.2,.86),a=i.emissive(16771194,1.35,3),c=i.emissive(16770168,.45,1.15,{transparent:!0,opacity:.14,depthWrite:!1,side:we});t.add(x(new J(.62,.7,.24,8),e,{pos:[0,.12,0]}),x(new J(.5,.56,.16,8),i.clay(14275269),{pos:[0,.32,0]}),x(k(.24,.32,.08,.08,.014),i.clay(8145446),{pos:[0,.56,.41]}),x(new at(.022,8,8),o,{pos:[.06,.54,.46]}));for(let[g,_,m,p]of[[0,-.58,.36,.16],[1,.62,.28,.14],[2,-.46,-.52,.18],[3,.52,-.48,.15]])t.add(x(te(new at(p,10,8),.028,8.2,100+g,{flatBottom:!0}),i.clay(9344670,{rough:.64}),{pos:[_,p*.55,m],scale:[1.25,.72,1.05]}));let l=[{y:.54,h:.32,rB:.44,rT:.4,mat:s},{y:.86,h:.32,rB:.4,rT:.36,mat:n},{y:1.18,h:.32,rB:.36,rT:.325,mat:s},{y:1.5,h:.32,rB:.325,rT:.29,mat:n},{y:1.76,h:.2,rB:.29,rT:.275,mat:s}];for(let g of l)t.add(x(new J(g.rT,g.rB,g.h,24),g.mat,{pos:[0,g.y,0]}));t.add(x(k(.46,.28,.06,.04,.01),o,{pos:[0,1.16,.34]}),x(new ve(.4,.23),i.textured("badge18222",{finish:"glaze",rough:.22}),{pos:[0,1.16,.375],cast:!1}));for(let g of[Math.PI*.5,Math.PI,Math.PI*1.5])t.add(x(new Vt(.055,.016,8,14),o,{pos:[Math.sin(g)*.34,1.18,Math.cos(g)*.34],rot:[0,g,0]}));t.add(x(new J(.44,.3,.1,24),r,{pos:[0,1.9,0]}),x(new Vt(.41,.018,8,28),r,{pos:[0,2.08,0],rot:[Math.PI/2,0,0]}));for(let g=0;g<12;g++){let _=g*Math.PI*2/12;t.add(x(new J(.012,.012,.16,6),r,{pos:[Math.cos(_)*.41,2,Math.sin(_)*.41]}))}t.add(x(new J(.24,.24,.36,20),i.glass(15399167,.38),{pos:[0,2.13,0],cast:!1}),x(new at(.14,16,14),a,{pos:[0,2.14,0],cast:!1}),x(new at(.27,20,14,0,Math.PI*2,0,Math.PI*.55),n,{pos:[0,2.31,0]}),x(new J(.014,.025,.24,8),o,{pos:[0,2.66,0]}),x(new at(.045,10,8),o,{pos:[0,2.57,0]}));let u=new ht;u.position.set(0,2.14,0);let f=new ke(.36,1.45,18,1,!0),h=x(f,c,{pos:[0,0,.84],rot:[-Math.PI/2,0,0],cast:!1,recv:!1}),d=x(f,c,{pos:[0,0,-.84],rot:[Math.PI/2,0,0],cast:!1,recv:!1});return h.userData.ignoreBounds=!0,d.userData.ignoreBounds=!0,u.add(h,d),t.add(u),_e(t,.74,.74,.008,.36,i),{group:le(t,10,"lighthouse"),anim(g){u.rotation.y=g*1.15}}}function gg(i){let t=new ht,e=wi(i,"jack",null,{noShadow:!0});e.group.position.set(-.28,.06,0),e.group.scale.setScalar(.8),t.add(e.group),t.add(x(k(1.26,.06,.86,.1,.015),i.textured("woodPlank",{rough:.58}),{pos:[0,.03,0]}));let n=i.enamel(1349259,{rough:.26}),s=i.metal(15777348,.2,.86),r=i.textured("coinFace",{finish:"metal",rough:.2}),o=new ht;o.position.set(.32,.06,.04),o.rotation.y=-.24,o.add(x(k(.56,.32,.4,.04,.016),n,{pos:[0,.16,0]}),x(k(.58,.055,.42,.02,.008),s,{pos:[0,.06,0]}),x(k(.58,.055,.42,.02,.008),s,{pos:[0,.28,0]}),x(k(.11,.13,.04,.03,.008),i.emissive(4978120,.65,1.5),{pos:[0,.24,.21]}));let a=new ht;a.position.set(0,.32,-.18),a.rotation.x=-.58,a.add(x(new J(.2,.2,.56,16,1,!1,0,Math.PI),n,{pos:[0,0,.18],rot:[0,0,Math.PI/2]}),x(new Vt(.205,.02,8,16,Math.PI),s,{pos:[-.22,0,.18],rot:[0,Math.PI/2,0]}),x(new Vt(.205,.02,8,16,Math.PI),s,{pos:[.22,0,.18],rot:[0,Math.PI/2,0]})),o.add(a);for(let c=0;c<6;c++)o.add(x(new J(.085,.085,.032,16),[s,r,r],{pos:[-.14+c%3*.14,.31+Math.floor(c/3)*.034,-.04+c%2*.09],rot:[.18*(c%2?1:-1),c,.14]}));return t.add(o),_e(t,.72,.52,.008,.34,i),{group:le(t,11,"jack"),anim(c,l,u){e.anim(c,l,u)}}}function xg(i){let t=new ht,e=i.clay(15920380,{rough:.5}),n=i.clay(14183244,{rough:.48}),s=i.clay(10775612,{rough:.54}),r=i.emissive(16768900,.7,1.9),o=i.clay(3119692,{rough:.52}),a=i.gloss(16745496,{rough:.14}),c=i.textured("laisee",{finish:"lacquer",rough:.3});t.add(x(k(1.76,.98,1.36,.06,.022),e,{pos:[0,.5,0]}),x(k(1.92,.13,1.52,.06,.022),n,{pos:[0,1.04,0]}),x(k(.68,.14,.44,.03,.01),i.clay(3818070),{pos:[-.26,1.12,.22],rot:[.22,0,0]}),x(k(.58,.04,.36,.02,.006),r,{pos:[-.26,1.18,.23],rot:[.22,0,0],cast:!1}));for(let d of[-1,1])for(let g of[-.42,.24])t.add(x(k(.42,.48,.05,.05,.01),s,{pos:[g,.56,d*.68]}),x(k(.34,.4,.06,.04,.008),r,{pos:[g,.56,d*.69],cast:!1}));let l=new ht;l.position.set(1.06,.32,.12),l.rotation.set(-.22,.42,0),l.add(x(k(.36,.06,.34,.03,.01),s,{pos:[-.08,-.22,0]}),x(k(.36,.46,.1,.04,.014),i.clay(15459026),{pos:[0,.04,0]}),x(new ve(.3,.4),i.textured("calcScreen",{finish:"lacquer",rough:.28}),{pos:[0,.04,.055],cast:!1})),t.add(l);let u=new ht;u.position.set(.68,.04,.84),t.add(x(k(.62,.08,.46,.04,.012),i.clay(16774370),{pos:[.68,.04,.82]}));let f=Mn([[0,0],[.16,0],[.22,.26],[.25,.31],[.22,.33],[.18,.28],[0,.26]],20);u.add(x(f,i.clay(13589816,{rough:.54})),x(new J(.18,.18,.04,16),i.clay(5914152),{pos:[0,.26,0]}),x(oe([[0,.26,0],[.04,.44,.02],[-.02,.62,-.02]],.042,12,8),i.clay(7227435)),x(te(new at(.24,16,14),.026,6.2,120),o,{pos:[0,.72,0]}),x(te(new at(.19,14,12),.022,6.8,121),i.clay(4371550),{pos:[.14,.66,.09]}),x(te(new at(.18,14,12),.022,7.1,122),o,{pos:[-.14,.65,-.06]}),x(te(new at(.16,14,12),.02,7.6,123),i.clay(4833124),{pos:[0,.86,.04]})),[[.16,.76,.18],[-.18,.73,.14],[.02,.92,.14],[.24,.64,-.02],[-.14,.82,-.14],[.1,.62,.22],[-.04,.7,-.22],[.18,.8,-.14]].forEach(([d,g,_])=>{u.add(x(new at(.056,12,10),a,{pos:[d,g,_],scale:[1.08,.92,1.08]}))});for(let[d,g,_,m]of[[.24,.56,.16,.4],[-.22,.56,.12,-.5]])u.add(x(new ye(.08,.11,.015),c,{pos:[d,g,_],rot:[0,m,.12]}));return t.add(u),{group:le(t,12,"loft"),anim(d){u.rotation.z=Math.sin(d*1.8)*.025}}}function Ec(i,t={}){let e=new ht,n=!!t.golden,s=n?i.enamel(10100772,{rough:.24}):i.textured("woodPlank",{finish:"lacquer",rough:.46}),r=n?i.metal(16763709,.18,.88):i.clay(8144932,{rough:.54}),o=n?i.metal(16763450,.22,.84):i.fabric(13577774,{rough:.72,side:we}),a=n?i.metal(10118162,.28,.8):i.clay(6043162,{rough:.58}),c=i.emissive(16760386,.95,2.3),l=new ht;l.position.y=.08;let u=x(k(1.72,.32,.66,.24,.05),s,{pos:[0,.18,0]}),f=x(k(.62,.22,.62,.12,.03),r,{pos:[-.52,.4,0],rot:[0,0,-.14]}),h=x(new ke(.24,.42,12),r,{pos:[.92,.28,0],rot:[0,0,-Math.PI/2.4]}),d=x(k(.46,.24,.44,.04,.015),i.clay(9195050),{pos:[-.46,.58,0]}),g=x(new at(.068,12,10),c,{pos:[-.74,.62,0],scale:[.9,1.25,.9],cast:!1});l.add(u,f,h,d,g);for(let v of[-1,1])l.add(x(new at(.045,10,8),i.gloss(16777215),{pos:[.74,.24,v*.24],scale:[1,1,.4]}),x(new at(.024,8,8),i.gloss(1776936),{pos:[.75,.24,v*.26],scale:[1,1,.4]}));if(n){let v=x(oe([[.82,.3,0],[1.06,.52,0],[1.14,.68,0]],.06,14,8),r),y=x(new at(.1,14,10),r,{pos:[1.18,.72,0],scale:[1.35,.9,.9]});l.add(v,y);for(let N=0;N<4;N++)l.add(x(new at(.075,10,8),r,{pos:[.05+N*.14,.41,N%2?.12:-.12],scale:[1.3,.65,.85]}))}function _(v,y,N,C){let E=new ht;E.position.set(v,.34,0),E.rotation.z=C,E.add(x(new J(.026,.038,y+.18,10),a,{pos:[0,(y+.18)*.5,0]}));let R=5;for(let w=0;w<R;w++){let b=w/(R-1),D=.26+b*(y-.34),G=N*(1-b*.28),H=Math.sin(b*Math.PI)*.09;E.add(x(k(G,(y-.3)/R+.02,.026,.015,.005),o,{pos:[.04,D,H]}),x(new J(.012,.012,G+.06,6),a,{pos:[.04,D,H+.02],rot:[0,0,Math.PI/2]}))}return l.add(E),E}let m=_(.08,1.48,.86,.06),p=_(.6,1.06,.58,-.14);e.add(l);let M=i.glass(7202034,.58);for(let[v,y,N]of[[-.65,.38,1],[.55,-.36,.9],[.05,.44,.85]])e.add(x(new Vt(.18*N,.045*N,8,16,Math.PI),M,{pos:[v,.02,y],rot:[0,.4,0],cast:!1}));return{group:le(e,n?60:13,n?"treasure":"junk"),anim(v){l.position.y=.08+Math.sin(v*1.9)*.045,l.rotation.z=Math.sin(v*1.45)*.055,l.rotation.x=Math.cos(v*1.6)*.035,m.rotation.y=Math.sin(v*1.6)*.05,p.rotation.y=Math.sin(v*1.6+.6)*.06}}}function _g(i){let t=new ht,e=i.clay(16774366,{rough:.48}),n=i.clay(15762792,{rough:.48}),s=i.clay(10380086,{rough:.56}),r=i.clay(3450458,{rough:.52}),o=i.metal(16763708,.18,.86),a=i.emissive(16770938,1,2.5);t.add(x(k(1.94,.14,1.54,.08,.022),e,{pos:[0,.07,0]}),x(k(1.96,.18,.09,.03,.01),n,{pos:[0,.21,-.72]}),x(k(.09,.18,1.48,.03,.01),n,{pos:[-.92,.21,0]}),x(k(.09,.18,1.48,.03,.01),n,{pos:[.92,.21,0]}));for(let[h,d]of[[-.8,-.6],[.8,-.6],[-.8,.56],[.8,.56]])t.add(x(k(.11,1.24,.11,.02,.008),s,{pos:[h,.72,d]}));for(let h of[-.6,.56])t.add(x(k(1.88,.09,.11,.02,.008),s,{pos:[0,1.36,h]}));for(let h=-3;h<=3;h++)t.add(x(k(.08,.07,1.38,.015,.006),s,{pos:[h*.25,1.42,-.02]}));for(let[h,[d,g,_]]of[[-.82,1.38,.56],[.82,1.38,.56],[-.74,1.22,-.58],[.76,1.26,-.58],[0,1.46,-.58]].entries())t.add(x(te(new at(.14,10,8),.022,9.2,140+h),r,{pos:[d,g,_]}),x(te(new at(.1,10,8),.018,10.4,150+h),i.clay(5227630),{pos:[d+.09,g-.08,_+.06]}));t.add(x(new Vt(.56,.042,12,28,Math.PI),o,{pos:[0,1.38,.56]}));let c=[];for(let h=0;h<7;h++){let d=h/6,g=-.72+d*1.44,_=Math.sin(d*Math.PI)*.14,m=x(new at(.044,10,8),a,{pos:[g,1.3-_,.58],cast:!1});c.push(m),t.add(m)}let l=wi(i,"jackie",null,{noShadow:!0});l.group.position.set(-.22,.14,.14),l.group.scale.setScalar(.68),t.add(l.group);let u=Hs(i,"halo"),f=new ht;return f.position.set(.38,.86,.14),f.scale.setScalar(1.15),f.add(u.group),t.add(x(new J(.2,.24,.36,18),i.clay(16773842),{pos:[.38,.32,.14]}),x(new Vt(.21,.022,8,20),o,{pos:[.38,.5,.14],rot:[Math.PI/2,0,0]}),f),{group:le(t,14,"sprint14"),anim(h,d,g){l.anim(h,d,g),u.anim&&u.anim(h,d,g),c.forEach((_,m)=>{_.scale.setScalar(.85+.28*Math.sin(h*3.8+m*1.1))})}}}function He(i,t){switch(i){case 1:return og(t);case 2:return ag(t);case 3:return cg(t);case 4:return lg(t);case 5:return hg(t);case 6:return ug(t);case 7:return fg(t);case 8:return dg(t);case 9:return pg(t);case 10:return mg(t);case 11:return gg(t);case 12:return xg(t);case 13:return Ec(t);case 14:return _g(t);default:return null}}function yg(i,t={}){let e=new ht,n=i.enamel(14829372,{rough:.26}),s=i.enamel(16774886,{rough:.28}),r=i.metal(15777348,.2,.86),o=i.emissive(4585396,1,2.5),a=new ht;a.position.y=.08,a.add(x(new J(.36,.42,.24,22),n,{pos:[0,.14,0]}),x(new Vt(.4,.045,10,24),s,{pos:[0,.24,0],rot:[Math.PI/2,0,0]}),x(new J(.022,.026,.72,8),r,{pos:[.16,.56,.16],rot:[-.22,0,.22]}),x(new J(.022,.026,.72,8),r,{pos:[-.16,.56,.16],rot:[-.22,0,-.22]}),x(new J(.022,.026,.72,8),r,{pos:[.16,.56,-.16],rot:[.22,0,.22]}),x(new J(.022,.026,.72,8),r,{pos:[-.16,.56,-.16],rot:[.22,0,-.22]}),x(new J(.14,.16,.06,16),n,{pos:[0,.9,0]}),x(new at(.08,12,10),o,{pos:[0,1,0],cast:!1}));let c=x(Mn([[0,0],[.13,0],[.11,.08],[.08,.19],[.03,.24],[0,.24]],18),r,{pos:[0,.56,0]});a.add(c),e.add(a);let l=i.clay(16645110,{rough:.44}),u=i.clay(5924986,{rough:.48}),f=i.clay(16754222,{rough:.4}),h=t.island?2.6:.74,d=t.island?3.2:1.38,g=[];for(let _=0;_<3;_++){let m=new ht;m.add(x(new at(.085,14,10),l,{scale:[.82,.76,1.55]}),x(new at(.058,12,10),l,{pos:[0,.035,.12]}),x(new ke(.024,.085,8),f,{pos:[0,.025,.195],rot:[Math.PI/2,0,0]}),x(k(.09,.018,.09,.01,.004),u,{pos:[0,.01,-.14]}));let p=new ht;p.position.set(-.06,.02,.02),p.add(x(k(.22,.024,.09,.014,.005),l,{pos:[-.11,0,0]}),x(k(.14,.02,.075,.01,.004),u,{pos:[-.26,-.015,-.01],rot:[0,.15,-.18]}));let M=new ht;M.position.set(.06,.02,.02),M.add(x(k(.22,.024,.09,.014,.005),l,{pos:[.11,0,0]}),x(k(.14,.02,.075,.01,.004),u,{pos:[.26,-.015,-.01],rot:[0,-.15,.18]})),m.add(p,M),t.island&&(m.userData.ignoreBounds=!0),e.add(m),g.push({bird:m,wingL:p,wingR:M,phase:_*Math.PI*2/3,yOff:(_-1)*.18})}return{group:le(e,18,"gulls"),anim(_){a.position.y=.08+Math.sin(_*2.2)*.05,a.rotation.z=Math.sin(_*1.7)*.1,c.rotation.z=-Math.sin(_*1.7)*.24;for(let m of g){let p=_*.65+m.phase;m.bird.position.set(Math.cos(p)*h,d+m.yOff+Math.sin(_*2.4+m.phase)*.1,Math.sin(p)*h),m.bird.rotation.y=-p,m.bird.rotation.z=.18;let M=Math.sin(_*6.5+m.phase*2)*.42;m.wingL.rotation.z=M,m.wingR.rotation.z=-M}}}}function vg(i){let t=new ht,e=i.clay(2635110,{rough:.4}),n=i.metal(2663594,.28,.72),s=i.metal(16107596,.22,.84),r=i.emissive(4978920,.85,2.3),o=i.emissive(16769128,.85,2.3),a=i.emissive(5044202,.55,1.5,{transparent:!0,opacity:.2,depthWrite:!1,side:we}),c=i.emissive(16769390,.55,1.5,{transparent:!0,opacity:.2,depthWrite:!1,side:we});t.add(x(k(1.06,.22,.9,.06,.02),i.clay(3819640),{pos:[0,.11,0]}),x(k(.84,1.15,.72,.05,.02),e,{pos:[0,.78,0]}),x(k(.62,.85,.54,.05,.018),e,{pos:[0,1.72,0]}),x(k(.4,.48,.36,.04,.014),n,{pos:[0,2.34,0]}),x(new ke(.24,.46,4),s,{pos:[0,2.8,0],rot:[0,Math.PI/4,0]}),x(new J(.016,.032,.55,10),s,{pos:[0,3.24,0]}),x(new at(.065,12,10),o,{pos:[0,3.52,0],cast:!1}));for(let f=0;f<4;f++){let h=.42+f*.24;t.add(x(k(.87,.055,.75,.02,.005),f%2?o:r,{pos:[0,h,0],cast:!1}))}for(let f=0;f<3;f++){let h=1.48+f*.24;t.add(x(k(.65,.05,.57,.02,.005),f%2?r:o,{pos:[0,h,0],cast:!1}))}let l=x(new ke(.55,2.4,16,1,!0),a,{pos:[-.24,3.2,0],rot:[0,0,Math.PI+.24],cast:!1,recv:!1}),u=x(new ke(.55,2.4,16,1,!0),c,{pos:[.24,3.2,0],rot:[0,0,Math.PI-.24],cast:!1,recv:!1});return l.userData.ignoreBounds=!0,u.userData.ignoreBounds=!0,t.add(l,u),_e(t,.68,.6,.008,.36,i),{group:le(t,21,"twilight"),anim(f){l.rotation.z=Math.PI+.26+Math.sin(f*.9)*.16,u.rotation.z=Math.PI-.26+Math.cos(f*.85)*.16}}}function Mg(i){let t=new ht,e=i.textured("woodPlank",{finish:"lacquer",rough:.44}),n=i.clay(9328946,{rough:.5}),s=i.metal(15777348,.22,.84),r=i.textured("stripeCoral",{finish:"fabric",rough:.7,side:we}),o=i.gloss(16776694,{rough:.16}),a=i.metal(3817551,.36,.76);t.add(x(new J(.82,.86,.1,24),e,{pos:[0,.05,0]})),t.add(x(new J(.16,.22,.06,16),a,{pos:[0,.12,0]}),x(new J(.04,.04,.54,12),a,{pos:[0,.4,0]}),x(new J(.46,.46,.05,24),o,{pos:[0,.68,0]}),x(new Vt(.46,.02,8,28),s,{pos:[0,.68,0],rot:[Math.PI/2,0,0]}),x(new J(.03,.034,1.54,12),n,{pos:[0,.96,0]}),x(new ke(.92,.36,8),r,{pos:[0,1.66,0]}),x(new at(.065,12,10),s,{pos:[0,1.86,0]})),[1807996,15886411,16762941].forEach((h,d)=>{let g=d*Math.PI*2/3+.4,_=Math.cos(g)*.56,m=Math.sin(g)*.56,p=new ht;p.position.set(_,.1,m),p.add(x(new J(.145,.135,.05,16),i.gloss(h,{rough:.32}),{pos:[0,.34,0]}),x(new J(.018,.02,.34,8),a,{pos:[-.07,.17,-.07],rot:[.1,0,-.1]}),x(new J(.018,.02,.34,8),a,{pos:[.07,.17,-.07],rot:[.1,0,.1]}),x(new J(.018,.02,.34,8),a,{pos:[-.07,.17,.07],rot:[-.1,0,-.1]}),x(new J(.018,.02,.34,8),a,{pos:[.07,.17,.07],rot:[-.1,0,.1]})),t.add(p)});let l=i.glass(16771276,.45),u=i.gloss(13200414,{rough:.18}),f=i.clay(16769346,{rough:.38});for(let[h,d,g]of[[.2,.14,1],[-.18,.2,.94]]){let _=new ht;_.position.set(h,.71,d),_.scale.setScalar(g),_.add(x(new J(.068,.052,.19,14),l,{pos:[0,.095,0],cast:!1}),x(new J(.058,.044,.145,14),u,{pos:[0,.08,0]}),x(new J(.048,.048,.014,12),f,{pos:[.01,.135,.01],rot:[.4,.2,.3]}),x(new J(.009,.009,.25,6),i.clay(16732754),{pos:[.02,.14,-.01],rot:[.1,0,-.22]})),t.add(_)}return _e(t,.88,.88,.008,.34,i),{group:le(t,25,"umbrella"),anim(h){t.children[5].rotation.y=Math.sin(h*.9)*.04}}}function Sg(i,t={}){let e=new ht,n=i.enamel(1469758,{rough:.22}),s=i.enamel(16774622,{rough:.24}),r=i.clay(2962752,{rough:.5}),o=i.metal(15777348,.2,.86),a=i.metal(4607580,.34,.8),c=i.emissive(16770452,.65,1.9),l=i.emissive(16774590,1,2.6),u=i.textured("tramSign",{finish:"glaze",rough:.22});for(let h of[-.26,.26])e.add(x(new ye(1.96,.035,.04),a,{pos:[0,.04,h]}));for(let h=-4;h<=4;h++)e.add(x(new ye(.08,.03,.72),i.clay(8213814),{pos:[h*.22,.018,0]}));let f=new ht;f.position.y=.06;for(let[h,d]of[[-.46,-.26],[-.46,.26],[.46,-.26],[.46,.26]])f.add(x(new J(.11,.11,.05,16),a,{pos:[h,.11,d],rot:[Math.PI/2,0,0]}));f.add(x(k(1.56,.54,.66,.08,.025),n,{pos:[0,.45,0]}),x(k(1.6,.24,.69,.06,.016),s,{pos:[0,.82,0]}),x(k(1.56,.48,.66,.08,.024),n,{pos:[0,1.16,0]}),x(k(1.64,.11,.72,.1,.028),r,{pos:[0,1.44,0]}),x(new ve(1.22,.2),u,{pos:[0,.82,.35],cast:!1}),x(new ve(1.22,.2),u,{pos:[0,.82,-.35],rot:[0,Math.PI,0],cast:!1}));for(let h=-2;h<=2;h++)for(let d of[-1,1])f.add(x(k(.22,.24,.03,.025,.005),c,{pos:[h*.27,.52,d*.33],cast:!1}),x(k(.22,.24,.03,.025,.005),c,{pos:[h*.27,1.18,d*.33],cast:!1}));for(let h of[-1,1])f.add(x(k(.03,.24,.44,.03,.006),c,{pos:[h*.78,.54,0],cast:!1}),x(k(.03,.24,.44,.03,.006),c,{pos:[h*.78,1.18,0],cast:!1}),x(new J(.06,.065,.06,14),o,{pos:[h*.8,.32,0],rot:[0,0,Math.PI/2]}),x(new at(.048,10,8),l,{pos:[h*.82,.32,0],cast:!1}),x(k(.12,.07,.56,.03,.01),a,{pos:[h*.81,.19,0]}));if(f.add(x(new J(.04,.055,.12,12),o,{pos:[0,1.54,0]}),x(new J(.014,.018,.62,8),a,{pos:[-.18,1.76,0],rot:[0,0,.68]}),x(new J(.025,.025,.16,8),o,{pos:[-.39,1.98,0],rot:[Math.PI/2,0,0]})),e.add(f),!t.island){let h=Hs(i,"straw");h.group.position.set(.42,1.54,0),h.group.scale.setScalar(.86),h.group.rotation.z=-.14,f.add(h.group)}return _e(e,1.05,.5,.008,.34,i),{group:le(e,30,"tram"),anim(h){f.position.x=Math.sin(h*1.1)*.12,f.position.y=.06+Math.abs(Math.sin(h*4.4))*.008}}}function bg(i){let t=new ht,e=i.clay(8142374,{rough:.52}),n=i.metal(15777348,.22,.84),s=i.emissive(16731192,.8,2.25),r=i.clay(16764746,{rough:.45});for(let l of[-.95,.95])t.add(x(new J(.1,.13,.14,14),i.clay(14209220),{pos:[l,.07,0]}),x(new J(.052,.06,1.62,14),e,{pos:[l,.92,0]}),x(new at(.08,12,10),n,{pos:[l,1.76,0]}),x(k(.24,.06,.12,.02,.008),e,{pos:[l,1.64,0]}));let o=[];for(let l=0;l<=16;l++){let u=l/16,f=-.95+u*1.9,h=1.64-Math.sin(u*Math.PI)*.28;o.push([f,h,0])}t.add(x(oe(o,.018,22,8),n));let a=[],c=Mn([[0,-.15],[.06,-.15],[.13,-.09],[.155,0],[.13,.09],[.06,.15],[0,.15]],18);for(let l=0;l<5;l++){let u=(l+1)/6,f=-.95+u*1.9,h=1.64-Math.sin(u*Math.PI)*.28,d=new ht;d.position.set(f,h,0),d.add(x(new J(.008,.008,.16,6),n,{pos:[0,-.08,0]}),x(new J(.072,.072,.036,14),n,{pos:[0,-.17,0]}),x(c,s,{pos:[0,-.32,0],cast:!1}),x(new J(.072,.072,.036,14),n,{pos:[0,-.47,0]}),x(new J(.022,.034,.16,8),r,{pos:[0,-.57,0]})),t.add(d),a.push({pivot:d,phase:l*.9})}return _e(t,1.05,.34,.008,.3,i),{group:le(t,35,"lanterns"),anim(l){for(let u of a)u.pivot.rotation.z=Math.sin(l*2.1+u.phase)*.14,u.pivot.rotation.x=Math.cos(l*1.6+u.phase)*.08}}}function wg(i){let t=new ht,e=i.textured("stoneWall",{rough:.62}),n=i.textured("brick",{rough:.56}),s=i.clay(15919318,{rough:.48}),r=i.metal(4958354,.28,.55),o=i.metal(15777348,.2,.86),a=i.textured("clockFace",{finish:"glaze",rough:.2,emissive:!0,baseEmissive:.25,nightEmissive:1.05});t.add(x(k(1.06,.24,1.06,.05,.02),e,{pos:[0,.12,0]}),x(k(.92,.44,.92,.04,.018),e,{pos:[0,.44,0]}),x(k(.32,.38,.08,.1,.014),i.clay(6043168),{pos:[0,.42,.46]}),x(k(.98,.1,.98,.04,.015),s,{pos:[0,.68,0]})),t.add(x(k(.76,1.44,.76,.03,.014),n,{pos:[0,1.44,0]}));for(let[l,u]of[[-.36,-.36],[.36,-.36],[-.36,.36],[.36,.36]])t.add(x(k(.11,1.44,.11,.02,.008),s,{pos:[l,1.44,u]}));let c=i.emissive(16769428,.45,1.6);for(let l=0;l<4;l++){let u=l*Math.PI/2,f=new ht;f.rotation.y=u,f.add(x(k(.18,.32,.04,.07,.008),c,{pos:[0,1.42,.385],cast:!1})),t.add(f)}t.add(x(k(.9,.1,.9,.04,.014),s,{pos:[0,2.2,0]}),x(k(.82,.66,.82,.04,.016),s,{pos:[0,2.58,0]}),x(k(.92,.1,.92,.04,.016),s,{pos:[0,2.94,0]}));for(let l=0;l<4;l++){let u=l*Math.PI/2,f=new ht;f.rotation.y=u,f.add(x(new Vt(.25,.028,10,24),o,{pos:[0,2.58,.415]}),x(new J(.24,.24,.02,24),[o,a,a],{pos:[0,2.58,.412],rot:[Math.PI/2,0,0],cast:!1})),t.add(f)}for(let l=0;l<8;l++){let u=l*Math.PI*2/8;t.add(x(new J(.032,.036,.36,10),s,{pos:[Math.cos(u)*.28,3.16,Math.sin(u)*.28]}))}return t.add(x(new J(.32,.34,.08,16),s,{pos:[0,3.36,0]}),x(new at(.31,20,14,0,Math.PI*2,0,Math.PI*.55),r,{pos:[0,3.4,0]}),x(new J(.018,.042,.46,10),o,{pos:[0,3.86,0]}),x(new at(.055,10,8),o,{pos:[0,3.74,0]})),_e(t,.72,.72,.008,.36,i),{group:le(t,45,"clock"),anim:null}}function Tg(i){return Ec(i,{golden:!0})}function Eg(i){let t=new ht,e=i.clay(3909732,{rough:.56}),n=i.clay(2655308,{rough:.56}),s=i.clay(12103328,{rough:.62}),r=i.clay(14238264,{rough:.46}),o=i.clay(14248760,{rough:.48}),a=i.metal(15777348,.24,.84);t.add(x(te(new at(1.12,20,14,0,Math.PI*2,0,Math.PI*.55),.075,2.2,71,{flatBottom:!0}),e,{pos:[0,0,0],scale:[1.35,.85,.92]}),x(te(new at(.68,18,14),.065,3.1,72),s,{pos:[-.36,.72,.04],scale:[1.05,1.15,.85]}),x(te(new at(.74,18,14),.06,2.8,73),e,{pos:[.34,.56,-.04],scale:[1.28,.85,.88]}),x(te(new at(.48,14,12),.05,3.4,74),s,{pos:[-.74,.48,.12],scale:[1.1,.78,.8]}));for(let u=0;u<6;u++)t.add(x(k(.22,.05,.14,.02,.006),i.clay(15064528),{pos:[.82-u*.14,.14+u*.16,.54-u*.06],rot:[0,-.35+(u%2?.04:-.03),0]}));[[-.95,.34,.42],[.95,.36,.28],[.58,.76,-.45],[-.12,.68,.56],[.22,.86,.38]].forEach(([u,f,h],d)=>{t.add(x(new J(.025,.035,.18,6),i.clay(8146474),{pos:[u,f,h]}),x(te(new ke(.14,.28,8),.018,5.2,80+d),d%2?n:e,{pos:[u,f+.18,h]}))});let l=new ht;l.position.set(-.34,1.38,.04),l.add(x(new J(.38,.42,.1,6),i.clay(15064528),{pos:[0,.05,0]}),x(new ke(.5,.24,6),o,{pos:[0,.52,0]}),x(new ke(.32,.22,6),o,{pos:[0,.72,0]}),x(new at(.055,10,8),a,{pos:[0,.86,0]}),x(new at(.075,10,8),i.emissive(16765528,.7,1.8),{pos:[0,.34,0],cast:!1}));for(let u=0;u<6;u++){let f=u*Math.PI*2/6;l.add(x(new J(.024,.026,.36,8),r,{pos:[Math.cos(f)*.28,.26,Math.sin(f)*.28]}))}return t.add(l),_e(t,1.38,.96,.008,.36,i),{group:le(t,75,"lionrock"),anim:null}}function Ag(i){let t=new ht,e=i.clay(3578460,{rough:.56}),n=i.enamel(16775146,{rough:.24}),s=i.enamel(1478021,{rough:.26}),r=i.emissive(8122111,.55,1.75),o=i.enamel(14234156,{rough:.22}),a=i.metal(15777348,.2,.86);t.add(x(te(new J(.84,1.18,.68,24,3),.06,2.4,90,{flatBottom:!0}),e,{pos:[0,.34,0]}),x(te(new at(.24,12,10),.026,4.4,91),i.clay(5027950),{pos:[-.74,.52,.48]}),x(te(new at(.22,12,10),.024,4.6,92),i.clay(2982988),{pos:[.78,.46,-.44]})),t.add(x(k(1.02,.42,.66,.06,.02),n,{pos:[0,.86,0]}),x(k(.88,.28,.69,.04,.01),r,{pos:[0,.88,0],cast:!1}),x(k(1.42,.16,.72,.08,.025),n,{pos:[0,1.14,0]}),x(k(1.74,.16,.76,.12,.028),s,{pos:[0,1.3,0]}),x(k(1.94,.12,.82,.14,.026),n,{pos:[0,1.44,0]}),x(k(1.66,.1,.79,.04,.01),r,{pos:[0,1.3,0],cast:!1}));for(let u of[-.52,.52])t.add(x(new J(.018,.026,.18,8),a,{pos:[u,1.58,.28]}),x(new J(.026,.02,.14,10),a,{pos:[u,1.67,.3],rot:[Math.PI/2-.15,0,0]}));let c=x(k(.28,.05,1.24,.02,.008),i.clay(5396582),{pos:[.84,.42,.42],rot:[-.52,.22,0]}),l=new ht;return l.add(x(k(.24,.2,.46,.04,.012),o,{pos:[0,.12,0]}),x(k(.25,.09,.36,.02,.006),i.emissive(16771222,.7,1.8),{pos:[0,.14,0],cast:!1}),x(k(.25,.04,.48,.02,.006),n,{pos:[0,.23,0]})),l.rotation.set(-.52,.22,0),t.add(c,l),_e(t,1.18,1.02,.008,.36,i),{group:le(t,90,"peaktram"),anim(u){let f=Math.sin(u*.9)*.28;l.position.set(.84+f*.18,.45-f*.5,.42+f*.85)}}}function Cg(i){let t=new ht,e=i.gloss(16775920,{rough:.16}),n=i.metal(16106557,.18,.88),s=i.textured("trophy100",{finish:"metal",rough:.2}),r=i.emissive(16770936,1,2.4);t.add(x(new J(.76,.84,.16,8),e,{pos:[0,.08,0]}),x(new J(.62,.68,.52,8),e,{pos:[0,.42,0]}),x(new J(.68,.64,.1,8),n,{pos:[0,.72,0]}),x(new Vt(.64,.028,10,28),n,{pos:[0,.18,0],rot:[Math.PI/2,0,0]}),x(k(.56,.24,.05,.03,.01),n,{pos:[0,.42,.62]}),x(new ve(.5,.19),s,{pos:[0,.42,.648],cast:!1}));let o=as(i,"tophat",{golden:!0,noShadow:!0});o.group.position.set(0,.78,0),o.group.scale.setScalar(.86),t.add(o.group);let a=[];for(let c=0;c<4;c++){let l=x(new zn(.065,0),r,{cast:!1});t.add(l),a.push({m:l,phase:c*Math.PI/2})}return _e(t,.88,.88,.008,.36,i),{group:le(t,100,"centennial"),anim(c,l,u){o.anim(c,l,{mood:"proud"});for(let f of a){let h=c*1.15+f.phase;f.m.position.set(Math.cos(h)*.82,1.38+Math.sin(c*3+f.phase)*.16,Math.sin(h)*.82),f.m.rotation.y=c*2.5}}}}function Ac(i,t){let e=new ht,n=[16773836,14677480,16770262,14872319,15918847],s=[1349259,15232072,3896004,9329604,13932066],r=Math.max(0,i-15)%n.length,o=t.clay(n[r],{rough:.5}),a=t.clay(s[r],{rough:.46}),c=t.emissive(16770454,.65,1.9);e.add(x(k(1.74,.94,1.34,.06,.022),o,{pos:[0,.48,0]}),x(k(1.88,.12,1.48,.06,.02),a,{pos:[0,.99,0]}));for(let l of[-1,1])for(let u of[-.46,0,.46])e.add(x(k(.32,.42,.05,.04,.01),a,{pos:[u,.52,l*.67]}),x(k(.24,.34,.06,.03,.008),c,{pos:[u,.52,l*.68],cast:!1}));for(let l of[-.46,.46])e.add(x(k(.32,.1,.14,.02,.008),t.clay(13132858),{pos:[l,.25,.74]}),x(new at(.08,10,8),t.clay(3909732),{pos:[l-.06,.34,.74]}),x(new at(.075,10,8),t.clay(16743836),{pos:[l+.06,.34,.74]}));return{group:le(e,i,"brick_"+i),anim:null}}function Cc(i,t){let e=Math.max(1,Math.floor((i-100)/14)),n=new ht,s=t.metal(16106557,.22,.84),r=t.clay(1346692,{rough:.42}),o=t.emissive(16771204,.85,2.25);n.add(x(k(.84,.2,.84,.06,.02),r,{pos:[0,.1,0]}),x(k(.64,1.38,.64,.06,.02),s,{pos:[0,.88,0]}),x(k(.46,.68,.46,.05,.016),r,{pos:[0,1.88,0]}),x(new ke(.28,.56,6),s,{pos:[0,2.5,0]}),x(new at(.08,12,10),o,{pos:[0,2.82,0],cast:!1}));for(let a=0;a<4;a++)n.add(x(k(.67,.07,.67,.02,.006),o,{pos:[0,.44+a*.3,0],cast:!1}));for(let a=0;a<4;a++){let c=a*Math.PI/2+.4;n.add(x(new at(.11,10,8),t.clay(3909732),{pos:[Math.cos(c)*.32,1.62,Math.sin(c)*.32]}))}return _e(n,.54,.54,.008,.34,t),{group:le(n,i,"wing_"+e),anim:null}}function rn(i,t,e={}){switch(i){case 18:return yg(t,e);case 21:return vg(t);case 25:return Mg(t);case 30:return Sg(t,e);case 35:return bg(t);case 45:return wg(t);case 60:return Tg(t);case 75:return Eg(t);case 90:return Ag(t);case 100:return Cg(t);default:return i>100&&(i-100)%14===0?Cc(i,t):i>14?Ac(i,t):null}}var cs=.22,ls=1.18,Ce={day:{bg:9230327,fog:12446455,fogDensity:.011,hemiSky:16775920,hemiGround:6338756,hemiInt:1.05,keyColor:16774366,keyInt:1.75,keyPos:[8.5,13.5,9],rimColor:16769220,rimInt:.72,ambInt:.24,nightGlow:0,nightFactor:0,cloudCol:16776696,starOpacity:0,sunY:14.5,sunVisible:!0,moonVisible:!1},dusk:{bg:15108986,fog:15703940,fogDensity:.013,hemiSky:16765352,hemiGround:6049674,hemiInt:.92,keyColor:16754794,keyInt:1.65,keyPos:[11.5,6.8,7.5],rimColor:12752127,rimInt:.95,ambInt:.22,nightGlow:1.45,nightFactor:.58,cloudCol:16763824,starOpacity:.42,sunY:5.5,sunVisible:!0,moonVisible:!1},night:{bg:1450319,fog:1713752,fogDensity:.014,hemiSky:5665996,hemiGround:1582154,hemiInt:.56,keyColor:10206463,keyInt:.9,keyPos:[-7.5,12.5,8.5],rimColor:5691624,rimInt:.82,ambInt:.14,nightGlow:3.4,nightFactor:1,cloudCol:4938898,starOpacity:.96,sunY:-10,sunVisible:!1,moonVisible:!0}},Gs=null,yh=!1;function vh(){if(Gs!==null)return Gs;try{let i=document.createElement("canvas"),t=i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl");if(Gs=!!t,t){let e="";try{let s=t.getExtension("WEBGL_debug_renderer_info");e=String(s?t.getParameter(s.UNMASKED_RENDERER_WEBGL)||"":t.getParameter(t.RENDERER)||"")}catch{}yh=/SwiftShader|llvmpipe|Software|Mesa|Basic Render/i.test(e);let n=t.getExtension("WEBGL_lose_context");n&&n.loseContext()}}catch{Gs=!1}return Gs}function _h(i){return i>=100?"tophat":i>=30?"straw":i>=14?"halo":null}function Rg(i){i.updateMatrixWorld(!0);let t=new _n,e=new _n;return i.traverse(n=>{!n.isMesh||!n.visible||n.userData.ignoreBounds||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),e.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),t.union(e))}),t.isEmpty()&&t.set(new F(-.5,0,-.5),new F(.5,1,.5)),t}function co(i){i.traverse(t=>{t.isMesh&&t.geometry&&!t.userData.sharedGeo&&t.geometry.dispose()})}function Ig(i){let t=new ht,e=i.enamel(7225633,{rough:.28,metalness:.06}),n=i.clay(5386264,{rough:.44}),s=i.metal(15777348,.2,.86),r=i.textured("coasterDial",{finish:"lacquer",rough:.34}),o=i.emissive(8181503,.75,1.5,{transparent:!0,opacity:.65});t.add(x(new J(1.74,1.84,.16,48),[e,r,n],{pos:[0,.08,0],cast:!1,recv:!0}),x(new Vt(1.75,.048,14,56),s,{pos:[0,.155,0],rot:[Math.PI/2,0,0]}),x(new Vt(1.68,.02,10,56),s,{pos:[0,.164,0],rot:[Math.PI/2,0,0],cast:!1}),x(new Vt(1.85,.032,10,56),n,{pos:[0,.02,0],rot:[Math.PI/2,0,0],cast:!1}));for(let h=0;h<8;h++){let d=h*Math.PI*2/8;t.add(x(new at(.03,10,8),s,{pos:[Math.cos(d)*1.81,.09,Math.sin(d)*1.81],cast:!1}))}let a=x(new Vt(1.64,.03,10,48),o,{pos:[0,.18,0],rot:[Math.PI/2,0,0],cast:!1});a.visible=!1,t.add(a);let c=i.glass(2668236,.72).clone();c.roughness=.16;let l=i.clay(11137785,{rough:.34}).clone(),u=new ht;u.add(x(new J(1.56,1.56,.028,44),c,{pos:[0,.168,0],cast:!1,recv:!0}),x(new Vt(1.54,.022,8,48),l,{pos:[0,.182,0],rot:[Math.PI/2,0,0],cast:!1})),u.visible=!1,t.add(u);let f=_e(t,1.85,1.85,.164,.32,i);return _e(t,2.25,2.25,-.01,.36,i),{group:t,lockRing:a,boatPond:u,itemShadow:f,setSky(h){h==="night"?(c.color.setHex(1262182),l.color.setHex(5148344)):h==="dusk"?(c.color.setHex(3046292),l.color.setHex(16237980)):(c.color.setHex(2668236),l.color.setHex(11137785))}}}function Pg(i){let t=new ht,e={day:ao("day"),dusk:ao("dusk"),night:ao("night")},n=new ei({map:e.day,side:ze,depthWrite:!1,fog:!1}),s=new Le(new at(46,32,20),n);t.add(s);let r=i.clay(16776696,{rough:.68,noBump:!0}).clone();r.fog=!1;let o=new ht;t.add(o);let a=[];[{a:4.12,r:21,y:1.1,s:1.02},{a:4.46,r:22.5,y:-1.4,s:.78},{a:5.52,r:20.5,y:1.4,s:.92},{a:5.88,r:22,y:-1.2,s:.84},{a:1.25,r:21,y:.6,s:.92},{a:2.75,r:21.5,y:.2,s:.88}].forEach((M,v)=>{let y=new ht;y.add(x(te(new at(1.15,14,12),.11,1.9,10+v,{flatBottom:!0,yScale:.55}),r,{scale:[1.35,.72,.92],cast:!1,recv:!1}),x(te(new at(.85,12,10),.08,2.2,20+v,{flatBottom:!0,yScale:.55}),r,{pos:[1,-.08,.15],scale:[1.14,.7,.85],cast:!1,recv:!1}),x(te(new at(.78,12,10),.08,2.4,30+v,{flatBottom:!0,yScale:.55}),r,{pos:[-.95,-.12,-.1],scale:[1.18,.68,.88],cast:!1,recv:!1}),x(te(new at(.68,12,10),.07,2.6,40+v),r,{pos:[.22,.42,-.05],scale:[1.1,.8,.85],cast:!1,recv:!1})),y.scale.setScalar(M.s),o.add(y),a.push({cg:y,...M})});let l=new ht;l.position.set(-11.5,4.8,-26),l.add(x(new at(1.9,20,16),i.emissive(16770682,1.1,1.1),{cast:!1,recv:!1}),x(new at(2.85,18,14),i.emissive(16768916,.35,.35,{transparent:!0,opacity:.24,depthWrite:!1}),{cast:!1,recv:!1})),t.add(l);let u=new ht;u.position.set(7.6,3.8,-11.5),u.rotation.y=-.35,u.add(x(new Vt(.92,.3,12,26,Math.PI*1.28),i.emissive(16773542,1.4,1.75),{rot:[0,0,Math.PI*.62],cast:!1,recv:!1}),x(new at(1.65,16,12),i.emissive(16771484,.4,.55,{transparent:!0,opacity:.16,depthWrite:!1}),{cast:!1,recv:!1})),u.visible=!1,t.add(u);let f=320,h=new Float32Array(f*3),d=9001,g=()=>(d=Math.imul(1664525,d)+1013904223>>>0,d/4294967296);for(let M=0;M<f;M++){let v=g()*Math.PI*2,y=.42+g()*1.42,N=28+g()*8;h[M*3]=N*Math.sin(y)*Math.cos(v),h[M*3+1]=N*Math.cos(y)+1.2,h[M*3+2]=N*Math.sin(y)*Math.sin(v)}let _=new De;_.setAttribute("position",new qe(h,3));let m=new Ls({color:16775378,size:.78,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),p=new Hr(_,m);return t.add(p),{group:t,setInspectLook(M){o.visible=!M},setSky(M){let v=Ce[M]||Ce.day;n.map=e[M]||e.day,n.needsUpdate=!0,r.color.setHex(v.cloudCol),l.visible=v.sunVisible,l.position.y=M==="dusk"?1.8:4.8,u.visible=v.moonVisible,m.opacity=v.starOpacity},anim(M,v){let y=v?0:.022;for(let N of a){let C=N.a+M*y;N.cg.position.set(Math.cos(C)*N.r,N.y+Math.sin(M*.6+N.a)*.25,Math.sin(C)*N.r),N.cg.lookAt(0,N.y,0)}m.opacity>.01&&!v&&(m.size=.44+Math.sin(M*2.4)*.07)},dispose(){Object.values(e).forEach(M=>M.dispose()),s.geometry.dispose(),n.dispose(),r.dispose(),_.dispose(),m.dispose()}}}function Lg(i){let t=new ht;t.visible=!1;let e=i.emissive(3993768,.9,1.9,{transparent:!0,opacity:.55,depthWrite:!1}),n=i.emissive(16769126,.85,1.85,{transparent:!0,opacity:.45,depthWrite:!1}),s=i.clay(3057242,{rough:.42}),r=i.clay(4837230,{rough:.38}),o=i.emissive(16769902,.9,2),a=x(new Vt(1.55,.045,10,48),e,{rot:[Math.PI/2,0,0],cast:!1,recv:!1}),c=x(new Vt(1.95,.035,10,48),n,{rot:[Math.PI/2,0,0],cast:!1,recv:!1});t.add(a,c);let l=new ht;l.position.set(0,.05,0);let u=x(oe([[0,0,0],[.04,.45,.02],[-.02,.95,0]],.055,14,10),s),f=x(new at(.24,14,10),r,{pos:[-.22,.62,.04],rot:[.15,.2,.58],scale:[1.45,.42,.78]}),h=x(new at(.24,14,10),r,{pos:[.22,.72,-.02],rot:[-.1,-.2,-.58],scale:[1.45,.42,.78]}),d=x(new zn(.18,1),o,{pos:[-.02,1.06,0],cast:!1});l.add(u,f,h,d),t.add(l);let g=[];for(let m=0;m<8;m++){let p=x(new at(.055,8,8),m%2?n:e,{cast:!1,recv:!1});t.add(p),g.push({m:p,phase:m/8,rad:1.15+m%3*.35})}let _=0;return{group:t,setProgress(m){_=Math.max(0,Math.min(1,Number(m)||0)),t.visible=_>.005},anim(m,p,M=.35){if(!t.visible)return;t.position.set(0,p?.16:.04,p?0:M);let v=p?1:.86,y=_,N=m*.45%1,C=(m*.45+.5)%1;a.position.y=.08+N*(1.2+y*1.4),a.scale.setScalar(v*(.7+N*.55)),c.position.y=.08+C*(1.2+y*1.4),c.scale.setScalar(v*(.65+C*.65));let E=.24+y*.92;l.position.set(p?1.2:.95,.04,p?.55:.25),l.scale.setScalar(E),l.rotation.y=Math.sin(m*1.4)*.2,d.scale.setScalar(.6+y*.8+Math.sin(m*4)*.08),d.rotation.y=m*1.8;for(let R of g){let w=(m*(.28+y*.35)+R.phase)%1,b=m*1.1+R.phase*Math.PI*2;R.m.position.set(Math.cos(b)*R.rad*v,.15+w*(1.5+y*1.6),Math.sin(b)*R.rad*v),R.m.scale.setScalar(Math.sin(w*Math.PI)*(.7+y*.6))}}}}function Dg(i){let t=new ht,e=new J(.11,.11,.028,14),n=new ye(.13,.07,.02),s=new zn(.1,0),r=new at(.11,12,10),o=i.metal(16763708,.18,.88),a=i.glass(6287615,.65),l=[16739154,1349259,16764996,16740520,4576888,7125247].map(h=>i.gloss(h,{rough:.28})),u=[];function f(h="yes",d=1.6){let g=h==="sprint14"||h==="milestone"?36:24;for(let _=0;_<g;_++){let m=n,p=l[_%l.length];h==="shield"?(m=_%3===0?s:r,p=_%3===0?o:a):h==="rescue"?(m=_%2===0?s:n,p=_%3===0?o:l[4]):h==="sprint14"||h==="milestone"?(m=_%2===0?e:s,p=_%3===0?l[_%l.length]:o):(m=_%2===0?e:n,p=_%2===0?o:l[_%l.length]);let M=new Le(m,p);M.castShadow=!1,M.position.set((Math.random()-.5)*.8,d+Math.random()*.4,(Math.random()-.5)*.8);let v=Math.random()*Math.PI*2,y=1.3+Math.random()*2.4,N=(h==="shield"?2.4:4.2)+Math.random()*2.8;t.add(M),u.push({m:M,vx:Math.cos(v)*y,vy:N,vz:Math.sin(v)*y,rx:(Math.random()-.5)*9,ry:(Math.random()-.5)*9,life:0,maxLife:1.45+Math.random()*.6,grav:h==="shield"?-2.4:-7.6})}}return{group:t,spawn:f,update(h){for(let d=u.length-1;d>=0;d--){let g=u[d];if(g.life+=h,g.life>=g.maxLife){t.remove(g.m),u.splice(d,1);continue}g.vy+=g.grav*h,g.m.position.x+=g.vx*h,g.m.position.y+=g.vy*h,g.m.position.z+=g.vz*h,g.m.rotation.x+=g.rx*h,g.m.rotation.y+=g.ry*h;let _=1-Math.max(0,(g.life-g.maxLife*.65)/(g.maxLife*.35));g.m.scale.setScalar(Math.max(.01,_))}},dispose(){e.dispose(),n.dispose(),s.dispose(),r.dispose()}}}function Ug(i,t={}){if(!i||!vh())return null;let e=yh,n;try{n=new zr({antialias:!e,alpha:!1,powerPreference:"high-performance"})}catch{return null}n.outputColorSpace=Oe,n.toneMapping=fc,n.toneMappingExposure=1.06,n.shadowMap.enabled=!e,n.shadowMap.type=uc,n.shadowMap.autoUpdate=!1;let s=()=>{n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0)},r=n.domElement;r.style.width="100%",r.style.height="100%",r.style.display="block",r.style.touchAction="none",r.setAttribute("aria-label","Interactive 3D Harbour Keep Diorama"),i.replaceChildren(r);let o=new kr;o.background=new Wt(Ce.day.bg),o.fog=new Vr(Ce.day.fog,Ce.day.fogDensity);let a=new Be(36,1,.2,120),c=ph({softwareGL:e}),l=e?null:{day:oo("day"),dusk:oo("dusk"),night:oo("night")};l&&(o.environment=l.day);let u=new to(16777215,.24),f=new Kr(Ce.day.hemiSky,Ce.day.hemiGround,Ce.day.hemiInt),h=new ss(Ce.day.keyColor,Ce.day.keyInt);h.position.set(...Ce.day.keyPos),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.camera.left=-7.2,h.shadow.camera.right=7.2,h.shadow.camera.top=8.4,h.shadow.camera.bottom=-6.2,h.shadow.camera.near=2,h.shadow.camera.far=32,h.shadow.bias=-5e-4,h.shadow.normalBias=.025,h.shadow.radius=2.4;let d=new ss(Ce.day.rimColor,Ce.day.rimInt);d.position.set(-9.5,6.5,-8.5);let g=new ss(16775664,.48);g.position.set(4,9,12);let _=new jr(16758892,0,14,1.5);_.position.set(1.2,2.4,2.2),o.add(u,f,h,d,g,_);let m=Pg(c);o.add(m.group);let p=new ht,M=new ht;M.visible=!1,o.add(p,M);let v=Ig(c);M.add(v.group);let y=new ht;M.add(y);let N=Lg(c),C=Dg(c);o.add(N.group,C.group);let E={totalDays:Math.max(0,Math.floor(Number(t.totalDays)||0)),streak:Math.max(0,Math.floor(Number(t.streak)||0)),shields:Math.max(0,Math.floor(Number(t.shields)||0)),sky:t.sky||"day",avatar:t.avatar||"crab",mood:t.mood||"idle"},R="island",w=null,b=!1,D="",G=null,H=[],Y=[],$=null,W=null,rt=0,z=0,ct=0,_t=0,pt=!1,ft=-.34,Nt=-.34,Z=1.04,ot=1.04,Mt=11.2,ut=11.2,Ut=.85,Bt=.85,Ot=0,$t=0,et=1,dt=1,U=1,Ft=()=>!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);function lt(){let A=dt/Math.max(1,U),P=A<.8,L=P?44:36;a.fov!==L&&(a.fov=L);let V=Math.tan(Ae.degToRad(L*.5))*A;if(R==="item"){let Zt=2.15/Math.max(.14,V),Qt=Math.max(8.2,Zt);return{y:.98,r:Qt,phi:1.11,theta:-.34,minR:Math.max(4.4,Qt*.56),maxR:Qt*1.55}}let q=E.totalDays,it=q>=14?Math.min(3,Math.floor((q-14)/8)):0,tt=.62,gt=12.6;q>=14?(tt=2.62+it*.68,gt=23.2+it*2.2):q>=12?(tt=1.95,gt=16.6):q>=9?(tt=1.62,gt=15.2):q>=6?(tt=1.32,gt=14):q>=4&&(tt=1.02,gt=13.2);let Rt=q>=7?5.35:4.95,yt=P?Rt/Math.max(.14,V*.96):0,kt=Math.max(gt,yt);return{y:tt,r:kt,phi:1.04,theta:-.34,minR:Math.max(6.8,kt*.56),maxR:kt*1.58}}function Pt(A){let P=Ce[A]?A:"day",L=Ce[P];E.sky=P,o.background.setHex(L.bg),o.fog.color.setHex(L.fog),o.fog.density=L.fogDensity,l&&(o.environment=l[P]),f.color.setHex(L.hemiSky),f.groundColor.setHex(L.hemiGround);let V=e?P==="night"?.1:.28:0;f.intensity=L.hemiInt+V,h.color.setHex(L.keyColor),h.intensity=L.keyInt+(e?P==="night"?.12:.22:0),h.position.set(...L.keyPos),d.color.setHex(L.rimColor),d.intensity=L.rimInt+(e?.14:0),g.color.setHex(P==="night"?12769535:P==="dusk"?16765608:16775664),g.intensity=P==="night"?.34:P==="dusk"?.52:.48,u.intensity=L.ambInt+(e?P==="night"?.08:.22:0),_.intensity=L.nightGlow,c.setNightFactor(L.nightFactor),m.setSky(P),G&&typeof G.setSky=="function"&&G.setSky(P),v&&typeof v.setSky=="function"&&v.setSky(P),s()}function vt(A){let P=String(A||"");return P==="ferry"||P==="junk"||P==="treasure"||P==="gulls"?"water":P==="tram"?"tram":P==="floor1"||P==="neon"||P==="laundry"||P==="loft"||P==="sprint14"||P==="lighthouse"||P==="twilight"||P==="clock"||P.startsWith("brick_")||P.startsWith("wing_")?"arch":"pop"}function Ht(A,P,L,V,q,it){let tt={group:A,baseY:P,baseRotY:L,baseScale:V,day:q,prop:it||"",kind:vt(it),timer:0,dur:.68,dir:1};return A.userData.tapTarget=tt,A.traverse(gt=>{gt.userData.tapTarget=tt}),tt}function It(A){A&&(A.dir=-A.dir,A.timer=A.dur,Ye())}function I(A,P,L){if(!A||A.timer<=0)return!1;let V=A.group;if(L)return A.timer=0,V.position.y=A.baseY,V.rotation.x=0,V.rotation.y=A.baseRotY,V.rotation.z=0,V.scale.setScalar(A.baseScale),!1;if(A.timer=Math.max(0,A.timer-P),A.timer===0)return V.position.y=A.baseY,V.rotation.x=0,V.rotation.y=A.baseRotY,V.rotation.z=0,V.scale.setScalar(A.baseScale),!1;let q=1-A.timer/A.dur,it=A.dir,tt=A.baseScale;if(A.kind==="water"){let gt=-Math.sin(q*Math.PI*2)*Math.exp(-q*2.4)*.085,Rt=Math.sin(q*Math.PI*3)*Math.exp(-q*2.2)*.16*it,yt=Math.cos(q*Math.PI*2.5)*Math.exp(-q*2.5)*.085,kt=1+Math.sin(q*Math.PI*2)*Math.exp(-q*3)*.06;V.position.y=A.baseY+gt,V.rotation.x=Rt,V.rotation.y=A.baseRotY+Math.sin(q*Math.PI*2)*Math.exp(-q*2.8)*.07*it,V.rotation.z=yt,V.scale.setScalar(tt*kt)}else if(A.kind==="arch"){let gt=1+Math.sin(q*Math.PI*2.5)*Math.exp(-q*3)*.095,Rt=1/Math.sqrt(gt);V.position.y=A.baseY,V.rotation.x=Math.sin(q*Math.PI*2)*Math.exp(-q*3.2)*.03,V.rotation.y=A.baseRotY+Math.sin(q*Math.PI*2)*Math.exp(-q*2.8)*.085*it,V.rotation.z=Math.sin(q*Math.PI*3)*Math.exp(-q*2.8)*.055*it,V.scale.set(tt*Rt,tt*gt,tt*Rt)}else if(A.kind==="tram"){let gt=Math.sin(q*Math.PI)*Math.exp(-q*2.4)*.1,Rt=1+Math.sin(q*Math.PI*2.5)*Math.exp(-q*3)*.1,yt=1/Math.sqrt(Rt);V.position.y=A.baseY+gt,V.rotation.x=Math.sin(q*Math.PI*3)*Math.exp(-q*2.6)*.09*it,V.rotation.y=A.baseRotY+Math.sin(q*Math.PI*2)*Math.exp(-q*2.8)*.09*it,V.rotation.z=Math.sin(q*Math.PI*2.5)*Math.exp(-q*2.6)*.08,V.scale.set(tt*yt,tt*Rt,tt*yt)}else{let gt=Math.sin(q*Math.PI)*Math.exp(-q*2.2)*.16,Rt=1+Math.sin(q*Math.PI*2.5)*Math.exp(-q*2.9)*.14,yt=1/Math.sqrt(Rt);V.position.y=A.baseY+gt,V.rotation.x=Math.sin(q*Math.PI*2)*Math.exp(-q*3)*.05,V.rotation.y=A.baseRotY+Math.sin(q*Math.PI*2)*Math.exp(-q*2.6)*.16*it,V.rotation.z=Math.sin(q*Math.PI*3)*Math.exp(-q*2.7)*.11*it,V.scale.set(tt*yt,tt*Rt,tt*yt)}return!0}function S(A,P,L=0,V=1){if(!A||!A.group)return;A.group.position.set(P[0],P[1],P[2]),A.group.rotation.y=L,V!==1&&A.group.scale.setScalar(V),p.add(A.group),A.anim&&H.push(A.anim);let q=Ht(A.group,P[1],L,V,A.group.userData.milestoneDay,A.group.userData.prop);Y.push(q)}function X(){let A=`${E.totalDays}|${E.avatar}|${E.shields}`;if(A===D)return;for(D=A;p.children.length;){let kt=p.children[0];p.remove(kt),co(kt)}H=[],Y=[];let P=E.totalDays,L=P>=4;G=xh(c,L),G.setShields(E.shields),typeof G.setSky=="function"&&G.setSky(E.sky),p.add(G.group),H.push(G.anim);let V=_h(P),q;E.avatar==="jack"?q=wi(c,"jack",V):E.avatar==="jackie"?q=wi(c,"jackie",V):q=as(c,V),L?S(q,[0,0,1.92],0,E.avatar==="crab"?.94:.74):S(q,[0,.025,.35],0,E.avatar==="crab"?1.12:.88);let it=0,tt=-.35,gt=0;P>=4&&(S(He(4,c),[it,gt,tt],.008,1),gt+=1.25),P>=6&&(S(He(6,c),[it,gt,tt],-.016,1),gt+=1.15),P>=9&&(S(He(9,c),[it,gt,tt],.014,1),gt+=1.1),P>=12&&(S(He(12,c),[it,gt,tt],-.012,1),gt+=1.1);let Rt=P>=14?Math.min(3,Math.floor((P-14)/8)):0;for(let kt=0;kt<Rt;kt++)S(Ac(15+kt*8,c),[it,gt,tt],kt%2?-.01:.012,1),gt+=1.05;P>=14&&S(He(14,c),[it,gt,tt],.008,1);let yt=(kt,Zt,Qt,Ue=.9,ie=-.22)=>{S(kt,[Math.cos(Qt)*Zt,ie,Math.sin(Qt)*Zt],Math.PI/2-Qt,Ue)};if(P>=1&&S(He(1,c),L?[-1.68,0,1.62]:[-1.48,0,.72],.36,L?.88:.98),P>=2&&S(He(2,c),L?[1.82,0,1.48]:[1.52,0,.64],-.46,L?.78:.88),P>=3&&S(He(3,c),L?[2.56,0,.06]:[1.72,0,-.95],-.9,L?.78:.84),P>=5&&S(He(5,c),[-2.38,0,.36],.92,.82),P>=7&&yt(He(7,c),5.14,.68,.88),P>=8&&S(He(8,c),[-2.18,0,-1.2],-.52,.82),P>=10&&S(He(10,c),[-3.22,0,-.45],.52,.92),P>=11&&S(He(11,c),[-1.14,0,2.52],.28,.72),P>=13&&yt(He(13,c),5.18,2.46,.9),P>=18&&S(rn(18,c,{island:!0}),[Math.cos(.16)*5.16,-.22,Math.sin(.16)*5.16],0,.88),P>=21&&S(rn(21,c,{island:!0}),[0,0,-2.85],0,.9),P>=25&&S(rn(25,c,{island:!0}),[2.75,0,1.84],-.48,.78),P>=30&&S(rn(30,c,{island:!0}),[2.62,0,-1.42],-2.22,.78),P>=35&&S(rn(35,c,{island:!0}),[1.46,0,2.66],-.42,.72),P>=45&&S(rn(45,c,{island:!0}),[3.28,0,-.32],-.55,.88),P>=60&&yt(rn(60,c,{island:!0}),5.2,-.38,.9),P>=75&&S(rn(75,c,{island:!0}),[-2.18,-.05,-2.96],.35,.95),P>=90&&S(rn(90,c,{island:!0}),[2.18,-.05,-2.88],-.4,.92),P>=100&&S(rn(100,c,{island:!0}),[-.22,0,3.22],0,.74),P>=114){let kt=Math.min(4,Math.floor((P-100)/14)),Zt=[[-1.2,-3.28],[1.2,-3.28],[-3.25,-2.18],[3.25,-2.18]];for(let Qt=0;Qt<kt;Qt++)S(Cc(100+(Qt+1)*14,c),[Zt[Qt][0],0,Zt[Qt][1]],0,.76)}c.setNightFactor((Ce[E.sky]||Ce.day).nightFactor),s()}function j(A,P){for(;y.children.length;){let Zt=y.children[0];y.remove(Zt),co(Zt)}$=null,W=null;let L=null;if(A<=0){let Zt=_h(E.totalDays);E.avatar==="jack"?L=wi(c,"jack",Zt,{noShadow:!0}):E.avatar==="jackie"?L=wi(c,"jackie",Zt,{noShadow:!0}):L=as(c,Zt,{noShadow:!0})}else A<=14?L=He(A,c):L=rn(A,c,{island:!1});L||(L=as(c,null,{noShadow:!0}));let V=new ht;V.add(L.group),y.add(V);let q=Rg(L.group),it=new F,tt=new F;q.getSize(it),q.getCenter(tt);let gt=Math.max(it.x,it.y,it.z,.4),Rt=Ae.clamp(2.38/gt,.55,2.15),yt=A===7||A===13||A===18||A===60;v.boatPond.visible=yt,v.itemShadow.visible=!yt;let kt=yt?.175:.16;L.group.scale.multiplyScalar(Rt),L.group.position.set(-tt.x*Rt,-q.min.y*Rt+kt,-tt.z*Rt),P&&mh(L.group,c),v.lockRing.visible=!!P,W=Ht(V,0,0,1,A,L.group.userData.prop),$=L.anim||null,_t=Ft()?0:.45,c.setNightFactor((Ce[E.sky]||Ce.day).nightFactor),s()}function nt(){let A=lt(),P=Ae.clamp(Mt,A.minR,A.maxR),L=Ae.clamp(Z,cs,ls),V=Math.sin(L);a.position.set(P*V*Math.sin(ft),Bt+P*Math.cos(L),P*V*Math.cos(ft)),a.lookAt(0,Bt,0);let q=ft+.48,it=Math.max(.35,L*.72);g.position.set(14*Math.sin(it)*Math.sin(q),Bt+14*Math.cos(it),14*Math.sin(it)*Math.cos(q)),Math.abs(z)>.001?a.setViewOffset(dt,U,0,z*U*.55,dt,U):a.clearViewOffset(),a.updateProjectionMatrix()}function Q(){if(pt)return;let A=i.getBoundingClientRect();dt=Math.max(1,Math.round(A.width||window.innerWidth||800)),U=Math.max(1,Math.round(A.height||window.innerHeight||600));let P=e?1:Math.min(2,window.devicePixelRatio||1);n.setPixelRatio(P),n.setSize(dt,U,!1),a.aspect=dt/U;let L=lt();ut=Ae.clamp(L.r*et,L.minR,L.maxR),nt()}let At=new Map,bt=new eo,Et=!1,jt=0,mt=0,Lt=0,Gt=0,Xt=0,Dt=0,ee=0,Yt=1,ae=!1,O=0,St=0;function K(A){if(!pt){try{r.setPointerCapture(A.pointerId)}catch{}if(At.set(A.pointerId,{x:A.clientX,y:A.clientY}),At.size===1)Et=!0,jt=Xt=A.clientX,mt=Dt=A.clientY,Lt=0,Gt=performance.now(),Ot=0,$t=0;else if(At.size===2){Et=!1;let P=[...At.values()];ee=Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y)||1,Yt=et}}}function st(A){if(pt||!At.has(A.pointerId))return;if(At.set(A.pointerId,{x:A.clientX,y:A.clientY}),At.size===2){let tt=[...At.values()],gt=Math.hypot(tt[0].x-tt[1].x,tt[0].y-tt[1].y)||1,Rt=ee/gt;et=Ae.clamp(Yt*Rt,.62,1.5);let yt=lt();ut=Ae.clamp(yt.r*et,yt.minR,yt.maxR);return}if(!Et)return;let P=A.clientX-Xt,L=A.clientY-Dt;Xt=A.clientX,Dt=A.clientY,Lt+=Math.hypot(P,L);let V=Math.PI*1.45/Math.max(320,Math.min(dt,U)),q=-P*V,it=-L*V*.72;if(Nt+=q,ot=Ae.clamp(ot+it,cs,ls),ft+=q*.55,Z=Ae.clamp(Z+it*.55,cs,ls),Ot=Ae.clamp(q*22,-6.5,6.5),$t=Ae.clamp(it*16,-4,4),nt(),Ye(),!ae&&Lt>6&&(ae=!0,typeof t.onFirstDrag=="function"))try{t.onFirstDrag()}catch{}if(O+=Math.abs(q),O>=.24&&(O=0,typeof t.onOrbitTick=="function"))try{t.onOrbitTick()}catch{}}function Ct(A,P){let L=r.getBoundingClientRect(),V=new xt((A-L.left)/Math.max(1,L.width)*2-1,-((P-L.top)/Math.max(1,L.height))*2+1);bt.setFromCamera(V,a);let q=R==="item"?y:p,it=bt.intersectObject(q,!0);for(let gt of it){let Rt=gt.object.userData.tapTarget,yt=gt.object.userData.milestoneDay,kt=gt.object.userData.prop;if(Rt||typeof yt=="number"){if(St=0,Rt&&It(Rt),typeof t.onTapProp=="function"&&typeof yt=="number")try{t.onTapProp({day:yt,prop:kt})}catch{}return}}let tt=performance.now();if(tt-St<310){St=0,Xe();return}if(St=tt,R==="island"&&typeof t.onTapProp=="function")try{t.onTapProp({day:null,prop:"pier"})}catch{}}function wt(A){if(pt)return;let P=Et&&At.size===1;At.delete(A.pointerId),At.size===0&&(Et=!1),P&&Lt<8&&performance.now()-Gt<420&&Ct(A.clientX,A.clientY)}function qt(A){if(pt)return;A.preventDefault();let P=Math.sign(A.deltaY)*.08;et=Ae.clamp(et+P,.62,1.5);let L=lt();ut=Ae.clamp(L.r*et,L.minR,L.maxR)}function de(A){A.preventDefault()}r.addEventListener("pointerdown",K),r.addEventListener("pointermove",st),r.addEventListener("pointerup",wt),r.addEventListener("pointercancel",wt),r.addEventListener("wheel",qt,{passive:!1}),r.addEventListener("webglcontextlost",de),window.addEventListener("resize",Q);function Re(A={}){if(pt)return;let P=E.totalDays,L=E.avatar;A.totalDays!=null&&(E.totalDays=Math.max(0,Math.floor(Number(A.totalDays)||0))),A.streak!=null&&(E.streak=Math.max(0,Math.floor(Number(A.streak)||0))),A.shields!=null&&(E.shields=Math.max(0,Math.floor(Number(A.shields)||0))),A.avatar&&(E.avatar=A.avatar),A.mood&&(E.mood=A.mood),A.sky&&Pt(A.sky),X(),R==="item"&&w===0&&(E.avatar!==L||E.totalDays!==P)&&j(0,!1);let V=lt();Ut=V.y,ut=Ae.clamp(V.r*et,V.minR,V.maxR),e&&(Bt=Ut,Mt=ut,Ye())}function se(A,P={}){if(pt)return;if(A==null){let q=R==="item";R="island",w=null,b=!1,p.visible=!0,M.visible=!1,m.setInspectLook(!1),et=1;let it=lt();Ut=it.y,ut=it.r,ot=it.phi,Nt=it.theta,s(),q&&(Bt=it.y,Mt=it.r,Z=it.phi,ft=it.theta,Ot=0,$t=0,nt(),Ye());return}let L=Math.max(0,Math.floor(Number(A)||0));R="item",w=L,b=!!P.locked,p.visible=!1,M.visible=!0,m.setInspectLook(!0),j(L,b),et=1;let V=lt();Ut=V.y,Bt=V.y,ut=V.r,Mt=V.r,ot=V.phi,Z=V.phi,Nt=V.theta,ft=V.theta,Ot=0,$t=0,nt(),Ye()}function Xe(){et=1;let A=lt();Nt=A.theta,ot=A.phi,ut=A.r,Ut=A.y,Ot=0,$t=0,e&&(ft=A.theta,Z=A.phi,Mt=A.r,Bt=A.y,nt(),Ye())}function on(A=0,P=0){Nt+=Number(A)||0,ot=Ae.clamp(ot+(Number(P)||0),cs,ls),ft+=(Number(A)||0)*(e?1:.45),Z=Ae.clamp(Z+(Number(P)||0)*(e?1:.45),cs,ls),nt(),Ye()}function Ws(A){rt=Ae.clamp(Number(A)||0,-.55,.55),e&&(z=rt,nt(),Ye())}function Xs(A){N.setProgress(A),Ye()}function Sn(A="yes"){ct=Ft()?0:.65;let P=R==="item"?1.5:Math.min(4.2,Bt+.9);C.spawn(A,P),Ye()}function hs(A){if(pt)return!1;if(R==="item")return W?(It(W),!0):!1;let P=Y.find(L=>L.day===A);return P?(It(P),!0):!1}function qs(){return{mode:R,inspectDay:w}}function Ys(){return{theta:Number(ft.toFixed(4)),phi:Number(Z.toFixed(4)),radius:Number(Mt.toFixed(4))}}function Ti(A=800,P=600){if(pt)return"";let L=dt,V=U,q=n.getPixelRatio(),it=z,tt=Math.max(64,Math.round(A)),gt=Math.max(64,Math.round(P));n.setPixelRatio(1),n.setSize(tt,gt,!1),a.aspect=tt/gt,z=0,a.clearViewOffset(),a.updateProjectionMatrix(),n.render(o,a);let Rt="";try{Rt=n.domElement.toDataURL("image/png")}catch{Rt=""}return n.setPixelRatio(q),n.setSize(L,V,!1),a.aspect=L/Math.max(1,V),z=it,nt(),e?Ye():n.render(o,a),Rt}let Se=0,Ie=0,si=performance.now(),bn=0;function Ye(){pt||!e||(Ie&&(clearTimeout(Ie),Ie=0),Se||(Se=requestAnimationFrame(wn)))}function wn(A){if(Se=0,pt)return;if(document.hidden){si=A;return}if(e&&i.closest("[inert]")){Ie=setTimeout(()=>{Ie=0,!pt&&!document.hidden&&!Se&&(Se=requestAnimationFrame(wn))},320);return}let P=Math.min(.05,Math.max(.001,(A-si)/1e3));si=A;let L=Ft();if(L||(bn+=P),!Et)if(Math.abs(Ot)>.001||Math.abs($t)>.001){Nt+=Ot*P,ot=Ae.clamp(ot+$t*P,cs,ls);let tt=Math.exp(-5.4*P);Ot*=tt,$t*=tt}else!L&&R==="item"&&!e&&(Nt+=P*.22);let V=1-Math.exp(-9.5*P);ft+=(Nt-ft)*V,Z+=(ot-Z)*V,Mt+=(ut-Mt)*V,Bt+=(Ut-Bt)*V,z+=(rt-z)*V;let q=1;if(ct>0){ct=Math.max(0,ct-P);let tt=1-ct/.65;q=1+Math.sin(tt*Math.PI*2)*(1-tt)*.07}p.scale.setScalar(q);let it=!1;if(R==="item"){if(_t>0){_t=Math.max(0,_t-P);let tt=1-_t/.45,gt=.55+.45*(1-Math.pow(1-tt,3))+Math.sin(tt*Math.PI)*.08;y.scale.setScalar(gt*q)}else y.scale.setScalar(q);$&&!L&&$(bn,P,{mood:E.mood}),I(W,P,L)&&(it=!0),v.lockRing.visible&&!L&&v.lockRing.scale.setScalar(1+Math.sin(bn*2.8)*.03)}else{if(!L){let tt={mood:E.mood};for(let gt=0;gt<H.length;gt++)H[gt](bn,P,tt)}for(let tt=0;tt<Y.length;tt++)I(Y[tt],P,L)&&(it=!0)}if(m.anim(bn,L),N.anim(bn,R==="item",E.totalDays>=4?1.92:.35),C.update(P),nt(),n.render(o,a),e){let tt=Et||ct>0||_t>0||it;Ie=setTimeout(()=>{Ie=0,!pt&&!document.hidden&&!Se&&(Se=requestAnimationFrame(wn))},tt?60:320)}else Se=requestAnimationFrame(wn)}function $s(){!document.hidden&&!pt&&!Se&&!Ie&&(si=performance.now(),Se=requestAnimationFrame(wn))}document.addEventListener("visibilitychange",$s);function T(){pt||(pt=!0,Se&&cancelAnimationFrame(Se),Se=0,Ie&&clearTimeout(Ie),Ie=0,document.removeEventListener("visibilitychange",$s),window.removeEventListener("resize",Q),r.removeEventListener("pointerdown",K),r.removeEventListener("pointermove",st),r.removeEventListener("pointerup",wt),r.removeEventListener("pointercancel",wt),r.removeEventListener("wheel",qt),r.removeEventListener("webglcontextlost",de),co(p),co(y),m.dispose(),C.dispose(),l&&Object.values(l).forEach(A=>A.dispose()),c.dispose(),n.dispose(),r.parentNode&&r.remove())}Pt(E.sky),X(),Q();let B=lt();return Ut=Bt=B.y,ut=Mt=B.r,ot=Z=B.phi,Nt=ft=B.theta,nt(),n.render(o,a),e?Ie=setTimeout(()=>{Ie=0,!pt&&!document.hidden&&!Se&&(Se=requestAnimationFrame(wn))},180):Se=requestAnimationFrame(wn),{setState:Re,inspectMilestone:se,getMode:qs,setFocusProgress:Xs,celebrate:Sn,pokeMilestone:hs,getCameraAngles:Ys,nudgeOrbit:on,resetCamera:Xe,setVerticalOffset:Ws,resize:Q,snapshot:Ti,dispose:T}}window.TFF_DAILY3D={isSupported:vh,mount:Ug};})();
